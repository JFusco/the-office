import { isDeepStrictEqual } from 'node:util';
import { workKey, type DependabotWriterBinding, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { retiredStageClaim } from '../../recovery/published-target/retired-claim';

type ClaimStore = Pick<Store, 'db' | 'project' | 'state'>;

/** Include original delivery claims whose indexed work key disagrees with their retained identity. */
export function originalAlertClaimRows(store: Pick<Store, 'db' | 'project'>, job: TicketJob) {
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    return store.db.prepare(`SELECT id,work_key,body FROM work_claims
        WHERE work_key = ? OR CASE WHEN json_valid(body) THEN
            (json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.work.kind') = 'delivery'
                AND json_extract(body,'$.work.id') = ?)
            OR (json_type(body,'$.dependabotAdmissionOnly') IS NOT NULL
                AND (json_extract(body,'$.work.id') = ? OR json_extract(body,'$.dependabotAdmissionOnly.jobId') = ?))
        END ORDER BY rowid`).all(key, store.project.id, job.id, job.id, job.id) as { id: string; work_key: string; body: string }[];
}

function admissionMarker(binding: DependabotWriterBinding, claimId: string,
    disposition: 'fixed' | 'pending', decidedAt: string): NonNullable<WorkClaim['dependabotAdmissionOnly']> {
    const { projectId, repository, jobId, issue, trackingId, alert } = binding;
    return { projectId, repository, jobId, issue, trackingId, alert, claimId, disposition, decidedAt };
}

function hasDispatchEvidence(store: ClaimStore, claim: WorkClaim) {
    if (Object.hasOwn(claim, 'stoppingGroups') || Object.hasOwn(claim, 'stoppingObservationError') ||
        store.state.workLog?.some(work => work.claimId === claim.id || !work.claimId && work.requestId === claim.work.id)) return true;
    // An admission-only claim cannot own an Effect, including by an identity nested in a payload.
    return !!store.db.prepare(`SELECT 1 FROM effects e WHERE json_extract(e.body,'$.work.projectId') = ?
        AND (json_extract(e.body,'$.work.id') = ? OR json_extract(e.body,'$.attemptId') = ?
        OR json_extract(e.body,'$.target') = ? OR EXISTS (SELECT 1 FROM json_tree(e.body,'$.payload') WHERE atom = ?)
        OR EXISTS (SELECT 1 FROM json_tree(e.body,'$.expectedState') WHERE atom = ?)) LIMIT 1`)
        .get(store.project.id, claim.id, claim.id, claim.id, claim.id, claim.id);
}

/** Called inside the same transaction as the fixed/pending wait, before returning without dispatch. */
export function stampAlertAdmissionOnlyClaim(store: Store, job: TicketJob, claim: WorkClaim, binding: DependabotWriterBinding,
    disposition: 'fixed' | 'pending', now: Date) {
    if (!store.db.isTransaction || claim.work.id !== job.id || claim.work.projectId !== store.project.id ||
        claim.work.kind !== 'delivery' || claim.lane !== 'delivery' || claim.stage !== 'implement' || claim.status !== 'running' ||
        Object.hasOwn(claim, 'dependabotAdmissionOnly') || !isDeepStrictEqual(binding, job.dependabotWriterBinding) ||
        claim.endedAt !== '' || typeof claim.claimedAt !== 'string' ||
        !(now.getTime() >= Date.parse(claim.claimedAt)) || hasDispatchEvidence(store, claim))
        throw new Error('The original running alert admission claim is required.');
    const marker = admissionMarker(binding, claim.id, disposition, now.toISOString());
    const result = store.db.prepare(`UPDATE work_claims SET body=? WHERE id=? AND work_key=? AND status='running' AND body=?`)
        .run(JSON.stringify({ ...claim, dependabotAdmissionOnly: marker }), claim.id, workKey(claim.work), JSON.stringify(claim));
    if (result.changes !== 1) throw new Error('The running alert admission claim changed before the decision.');
}

/** Unmarked claims require ordinary worker proof. Contradictory marked claims cannot be used as either kind. */
export function verifiedAlertAdmissionOnlyClaim(store: ClaimStore, job: TicketJob, claimId: string): boolean {
    const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(claimId) as { body: string } | undefined;
    if (!row || !Object.hasOwn(JSON.parse(row.body), 'dependabotAdmissionOnly')) return false;
    const claim = retiredStageClaim(store, job, 'implement', claimId);
    const marker = claim.dependabotAdmissionOnly;
    const binding = job.dependabotWriterBinding;
    if (!marker || !binding || binding.jobId !== job.id || binding.projectId !== store.project.id ||
        binding.repository !== store.project.repository || !Number.isSafeInteger(binding.issue) || binding.issue <= 0 ||
        job.key !== 'GH-' + binding.issue || !Number.isSafeInteger(binding.alert) || binding.alert <= 0 ||
        binding.trackingId !== 'dependabot-alert-' + binding.alert ||
        !['fixed', 'pending'].includes(marker.disposition) || typeof marker.decidedAt !== 'string' ||
        typeof claim.claimedAt !== 'string' || typeof claim.endedAt !== 'string' ||
        !isDeepStrictEqual(marker, admissionMarker(binding, claimId, marker.disposition, marker.decidedAt)) ||
        !(Date.parse(claim.claimedAt) <= Date.parse(marker.decidedAt) && Date.parse(marker.decidedAt) <= Date.parse(claim.endedAt)) ||
        hasDispatchEvidence(store, claim))
        throw new Error('Contradictory no-dispatch evidence on the original alert admission claim.');
    return true;
}


/** Both the writer and generic cancellation yield to contradictory evidence on earlier admission claims. */
export function conflictingAlertAdmissionClaim(store: ClaimStore, job: TicketJob): boolean {
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    try {
        for (const row of originalAlertClaimRows(store, job)) {
            if (row.work_key !== key) return true;
            verifiedAlertAdmissionOnlyClaim(store, job, row.id);
        }
    } catch {
        return true;
    }
    return false;
}
