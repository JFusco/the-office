import { randomUUID } from 'node:crypto';
import type { Store } from '../../store/store';
import { holdReason } from '../../office/project-holds';
import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { hasUncertainEffects, type GitHubDelivery } from '../pipeline/github-delivery';
import { harnessDelivers } from '../harness/scope';
import { currentAssignment } from '../../workers/assignment-context';
import { validStaleProof } from './stale-description-proof';
import { savedMetadataReview } from './metadata-review-proof';
import { dispatchedMetadataEffect } from './metadata-effect';
import { assertAttestedSelection, attestedPredecessor, currentAttestedRecheck } from './attested-metadata-state';
import { supersededMetadataPublication } from './superseded-metadata-publication';
import type { TicketJob } from '../../../src/shared';
import type { PRMetadataRepair, StaleDescriptionProof } from '../../../src/contracts/pr-metadata';

/** Verified metadata on an older source head remains history, never a new attempt or source acceptance. */
export function metadataAppliesToHead(store: Store, job: TicketJob): boolean {
    const r = job.prMetadataRepair;
    if (r?.correction && r.binding.head !== job.head && settledEarlierMetadataRepair(store, job, r)) return false;
    return !!r && (r.binding.head === job.head || !['review', 'done'].includes(r.phase) || dispatchedMetadataEffect(store, job, r)?.status !== 'verified');
}

/** One handoff per job and exact head. Only a settled publication can move to history. */
export function metadataAdmissionRefusal(store: Store, job: TicketJob): string | undefined {
    const prior = job.prMetadataRepair;
    const history = job.prMetadataRepairHistory ?? [];
    if (!Array.isArray(history)) return 'metadata repair history is invalid';
    if (!prior) return history.length ? 'metadata repair history has no current binding' : undefined;
    if (prior.binding?.head === job.head || prior.refresh?.previous.head === job.head) return 'a metadata repair is already bound';
    if (history.some(repair => repair?.binding?.head === job.head || repair?.refresh?.previous.head === job.head)) return 'a metadata repair already ran for this head';
    const completed = [...history, prior];
    if (completed.some((repair, index) => !settledEarlierMetadataRepair(store, job, repair, completed[index + 1])))
        return 'a prior metadata repair lacks verified publication or independent review';
    const heads = completed.flatMap(repair => repair.refresh ? [repair.binding.head, repair.refresh.previous.head] : [repair.binding.head]);
    if (new Set(heads).size !== heads.length) return 'metadata repair history repeats a bound head';
}

function settledEarlierMetadataRepair(store: Store, job: TicketJob, repair: PRMetadataRepair, successor?: PRMetadataRepair): boolean {
    const binding = repair?.binding;
    const exact = !!binding && binding.projectId === store.project.id && binding.repository === store.project.repository && binding.jobId === job.id &&
        binding.key === job.key && binding.pr === job.pr && binding.url === job.prUrl && binding.branch === job.branch &&
        binding.base === store.project.target && /^[a-f0-9]{40}$/.test(binding.head) && digest(binding) === repair.bindingSha256;
    if (!exact) return false;
    if (repair.correction) {
        const c = repair.correction;
        return repair.origin === 'lead-pr' && !repair.original && !binding.attestation && !binding.publishedPark &&
            c.jobId === job.id && c.repairId === repair.id && /^[a-f0-9]{64}$/.test(c.contentSha256) &&
            /^[a-f0-9]{64}$/.test(c.scopeSha256) && repair.assessment?.outcome === 'repair' &&
            ![binding.beforeSha256, repair.assessment.proposalSha256].includes(c.contentSha256) &&
            !store.getEffect('harness:' + job.id + ':pr-metadata:' + repair.id) && !!savedMetadataReview(job, repair);
    }
    const effect = dispatchedMetadataEffect(store, job, repair);
    if (effect?.status !== 'verified') return false;
    if (savedMetadataReview(job, repair)) return true;
    if (successor) {
        const source = successor.binding?.staleDescription?.source;
        return !!successor.binding?.attestation && digest(successor.binding) === successor.bindingSha256 &&
            source?.kind === 'effect' && source.effectId === effect.id && successor.binding.staleDescription?.head === binding.head &&
            supersededMetadataPublication(store, job, repair, effect, successor.binding.head);
    }
    const selected = currentAttestedRecheck(job);
    return !!selected && !selected.consumedBy && attestedPredecessor(store, job, repair, selected);
}

/** A stale own-description proof joins the binding before its digest; without one the binding is byte-for-byte the earlier shape. */
export function bindMetadata(delivery: GitHubDelivery, job: TicketJob, pr: any, findingIds: string[], origin: PRMetadataRepair['origin'], stale?: StaleDescriptionProof, publishedPark?: PRMetadataRepair['binding']['publishedPark'], attestation?: PRMetadataRepair['binding']['attestation']): PRMetadataRepair {
    const alreadyBound = origin === 'lead-pr' ? metadataAdmissionRefusal(delivery.store, job) : job.prMetadataRepair;
    if (!harnessDelivers(delivery.store, job) || alreadyBound || !findingIds.length || new Set(findingIds).size !== findingIds.length ||
        pr.number !== job.pr || pr.html_url !== job.prUrl || pr.state !== 'open' || pr.merged_at || pr.head?.sha !== job.head || pr.head?.ref !== job.branch ||
        pr.head?.repo?.full_name !== delivery.store.project.repository || pr.base?.repo?.full_name !== delivery.store.project.repository ||
        pr.base?.ref !== delivery.store.project.target || typeof pr.title !== 'string' || typeof pr.body !== 'string')
        throw new Error('Exact ordinary published-PR metadata admission is required');
    const before = { title: pr.title, body: pr.body };
    const binding: PRMetadataRepair['binding'] = {
        projectId: delivery.store.project.id, repository: delivery.store.project.repository, jobId: job.id, key: job.key,
        pr: job.pr, url: job.prUrl, head: job.head, branch: job.branch, base: pr.base.ref, worktree: job.worktree,
        inputSha256: deliveryInputSha256(delivery.store, job.key), findingIds: [...findingIds], before, beforeSha256: digest(before),
        ...(stale ? { staleDescription: structuredClone(stale) } : {}),
        ...(publishedPark ? { publishedPark: structuredClone(publishedPark) } : {}),
        ...(attestation ? { attestation: structuredClone(attestation) } : {}),
    };
    if (!validStaleProof(binding) || stale && origin !== 'lead-pr') throw new Error('Exact stale-description proof is required');
    return { id: randomUUID(), origin, phase: 'assessment', binding, bindingSha256: digest(binding) };
}

export function assertMetadataBinding(delivery: GitHubDelivery, job: TicketJob, repair = job.prMetadataRepair, mode: 'retained' | 'admission' = 'retained', admissionPark?: NonNullable<TicketJob['parked']>): asserts repair is PRMetadataRepair {
    const { store } = delivery, b = repair?.binding;
    const claim = currentAssignment()?.claim, claimId = claim?.id;
    const mergeIntent = job.mergeIntentId ? store.getEffect<Record<string, unknown>>(job.mergeIntentId) : undefined;
    const ownPreparedMerge = repair?.phase === 'done' && job.stage === 'merge' && claim?.work.kind === 'delivery' && claim.work.id === job.id && claim.stage === 'merge' &&
        !!mergeIntent && ['prepared', 'rejected'].includes(mergeIntent.status) && mergeIntent.operation === 'github-merge' && mergeIntent.work.projectId === store.project.id && mergeIntent.work.kind === 'delivery' && mergeIntent.work.id === job.id && mergeIntent.payload.sha === job.head && !mergeIntent.dispatchedAt;
    const admitting = mode === 'admission';
    if (!repair || !b || (admitting ? (job.parked ?? undefined) !== admissionPark || !!metadataAdmissionRefusal(store, job) || repair.origin !== 'lead-pr' || repair.phase !== 'assessment' || !!repair.assessmentStartedAt || job.stage !== 'lead-pr' : job.prMetadataRepair !== repair) ||
        delivery.jobs.filter(j => j.id === job.id).length !== 1 || delivery.jobs.find(j => j.id === job.id) !== job ||
        !harnessDelivers(store, job) || digest(b) !== repair.bindingSha256 || b.projectId !== store.project.id || b.repository !== store.project.repository || b.jobId !== job.id || b.key !== job.key ||
        b.pr !== job.pr || b.url !== job.prUrl || b.head !== job.head || b.branch !== job.branch || b.base !== store.project.target || b.worktree !== job.worktree ||
        !/^[a-f0-9]{40}$/.test(b.head) || b.url !== `https://github.com/${b.repository}/pull/${b.pr}` || digest(b.before) !== b.beforeSha256 ||
        !validStaleProof(b) || !!b.staleDescription && repair.origin !== 'lead-pr' ||
        (!dispatchedMetadataEffect(store, job, repair) && deliveryInputSha256(store, job.key) !== b.inputSha256) || store.state.paused || store.state.draining || !store.state.coordination?.enabled ||
        holdReason(store.project, job.key) || holdReason(store.project, `GH-${job.pr}`) || job.prerequisites?.length || job.mergeAttempt || job.mergeCommit || job.mergeIntentId && !ownPreparedMerge || job.mergeApprovalRequired ||
        job.boardUpdates?.some(u => u.status !== 'verified') || job.steps.some(s => hasUncertainEffects(s.stage, s.result)) ||
        store.activeClaims().some(c => c.work.kind === 'delivery' && c.work.id === job.id && c.id !== claimId) ||
        store.state.workLog?.some(w => w.requestId === job.id && ['running', 'stopping'].includes(w.status) &&
            !(w.stage === 'github-pr-metadata-assessment' && w.claimId === claimId)))
        throw new Error('Bound PR metadata identity, source gates, inputs or controls changed');
    if (repair.refresh) {
        const { previous, previousSha256, updateSha256 } = repair.refresh;
        const update = job.steps[(repair.publishedAfterStep ?? -2) + 1];
        if (!repair.correction || previous.head === job.head || digest(previous) !== previousSha256 ||
            digest({ ...previous, head: job.head }) !== repair.bindingSha256 || update?.stage !== 'update-base' ||
            update.result.commit !== job.head || digest(update) !== updateSha256)
            throw Error('Conflict correction evidence changed');
    }
    if (b.attestation) assertAttestedSelection(store, job, repair);
}


/** Persist an admitted assessment on the ordinary delivery lane. The caller owns the admission transaction. */
export function queueMetadataAssessment(job: TicketJob, repair: PRMetadataRepair, detail: string): void {
    if (job.prMetadataRepair) (job.prMetadataRepairHistory ??= []).push(job.prMetadataRepair);
    job.prMetadataRepair = repair;
    delete job.reviewContext;
    delete job.reviewInputSha256;
    delete job.lastPRFingerprint;
    job.stage = 'prepare-pr';
    job.status = 'queued';
    job.detail = detail;
}
