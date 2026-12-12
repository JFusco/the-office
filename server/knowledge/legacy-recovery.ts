import { isDeepStrictEqual } from 'node:util';
import type { LearningOpportunity, PendingRetrospective } from '../../src/contracts/knowledge';
import { nativeDeliveryResolved } from '../it/native-delivery-resolved';
import { requiresVendorReadback } from '../maintenance/vendor-readback-action';
import type { Store } from '../store/store';
import { learningDigest } from './digest';
import { legacyRecoveryReport, separateDecision, type DirectReview } from './legacy-recovery-report';
import { maintenanceBlockedId, maintenanceKey } from './maintenance-triggers';
import { retiredId } from './retrospective-triggers';
import { legacyReviews } from './review-material';
import { retrospectiveClaims, sameSubject, writableReview } from './review-queue';

/** Reconstruct only the two owner decisions whose complete follow-up proof can still be checked. */
function ownerDecision(store: Store, observation: LearningOpportunity) {
    const { kind, id } = observation.subject;
    if (kind === 'job') {
        const job = store.state.coordination?.jobs?.find(row => row.id === id);
        if (job?.status !== 'cancelled' || job.key !== observation.key || !job.updatedAt ||
            job.decisions?.length || typeof job.detail !== 'string' ||
            !Array.isArray(job.steps) || !job.steps.every(step => Array.isArray(step?.result?.receipts) && step.result.receipts.every(Boolean)) ||
            !nativeDeliveryResolved(store, 'native-delivery:' + id)) return;
        const direct: DirectReview = { id: retiredId(job), trigger: 'retired', key: job.key, at: job.updatedAt,
            event: { stage: job.stage, head: job.mergeCommit || job.head || '', steps: job.steps.length, reason: job.detail.slice(0, 500) },
            detail: job.detail, pr: job.pr, approach: job.approach ?? null };
        return { direct, disposition: 'superseded', proof: { status: '', resolved: true } };
    }
    if (kind !== 'maintenance' || observation.key) return;
    const runs = store.state.maintenance?.runs ?? [];
    const matches = runs.filter(row => row.id === id), [run] = matches;
    if (matches.length !== 1 || run.status !== 'blocked' || !run.endedAt || typeof run.error !== 'string' || !run.error || run.decisions?.length || !Array.isArray(run.steps) ||
        requiresVendorReadback(store.state, run) || runs.some(other => other.supersedes?.includes(id))) return;
    const last = run.steps.at(-1)?.result;
    if (!last || last.blocker !== run.error || !Array.isArray(last.candidates) || run.steps.some(step => step?.result?.outcome !== 'blocked' ||
        !(Date.parse(step.at) <= Date.parse(observation.at)))) return;
    const direct: DirectReview = { id: maintenanceBlockedId(run), trigger: 'blocked', key: maintenanceKey(run), at: run.endedAt,
        event: { stage: run.stage, head: last.candidates.at(-1)?.head || '', steps: run.steps.length,
            reason: run.error.length > 500 ? run.error.slice(0, 500) + '…' : run.error },
        detail: run.error, pr: 0, approach: last.approach ?? null };
    return { direct, disposition: 'unresolved', proof: { status: run.status, error: run.error } };
}

/** A historical quiet-window batch has no material identity. Never infer one from its text or a consumed id. */
export function coveredRecovery(store: Store, batch: PendingRetrospective) {
    const { source, opportunities, eventIds } = batch, knowledge = store.state.knowledge!;
    if (batch.trigger !== 'learning' || batch.review || batch.attempts !== 0 || batch.frozen || batch.packetDigest ||
        batch.blockedBy || batch.omittedEvents || batch.lastError !== '' || !Array.isArray(opportunities) || opportunities.length !== 1 ||
        !Array.isArray(eventIds) || eventIds.length !== 1 || typeof source?.id !== 'string' || !source.id ||
        source.kind !== batch.subject || source.id !== batch.jobId || legacyReviews(source.kind)) return;
    const [event] = opportunities;
    if (!event || event.id !== eventIds[0] || event.origin !== 'work' || event.disposition !== 'accepted' || event.reviewKey ||
        event.stage !== 'recovery' || event.phaseBoundary !== false || typeof event.summary !== 'string' || !event.summary ||
        typeof event.at !== 'string' || typeof event.id !== 'string' || event.key !== batch.key ||
        event.at !== batch.createdAt || !isDeepStrictEqual(event.subject, source) || !knowledge.learningConsumed?.includes(event.id) ||
        batch.id !== 'learning:' + learningDigest([source, event.id]) || knowledge.consumed.includes(batch.id) ||
        Date.parse(batch.nextAt) !== Date.parse(event.at) + 30 * 60000 ||
        !isDeepStrictEqual(batch.event, { stage: event.stage, head: event.digest, steps: 0, reason: event.summary.slice(0, 500) })) return;

    const ref = source.kind + ':' + source.id;
    const episode = knowledge.reviewEpisodes?.[learningDigest([store.project.id, source.kind, source.id])];
    if (knowledge.reviewAliases?.[batch.id]?.length || knowledge.deferredObservations?.[ref]?.length ||
        episode && (episode.number !== 0 || episode.stopped !== false || episode.progress !== undefined)) return;
    const owner = ownerDecision(store, event);
    if (!owner) return;
    const { direct, disposition, proof } = owner;
    const fingerprint = learningDigest([disposition, proof, event.summary]);
    const result = { disposition, proof };
    const followups = knowledge.followups?.filter(item => item?.id === ref || isDeepStrictEqual(item?.source, source)) ?? [], [followup] = followups;
    const last = Array.isArray(followup?.history) && followup.history.at(-1);
    const evidence = (ref: string, value: unknown) => [{ kind: 'learning', ref, url: '', detail: JSON.stringify(value) }];
    if (followups.length !== 1 || followup.id !== ref || !last || followup.history.length < 2 || !isDeepStrictEqual(followup.source, source) ||
        followup.key !== batch.key || followup.fingerprint !== fingerprint || last.fingerprint !== fingerprint ||
        followup.disposition !== disposition || last.disposition !== disposition || last.detail !== event.summary ||
        last.at !== followup.updatedAt || !(Date.parse(direct.at) <= Date.parse(last.at) && Date.parse(last.at) <= Date.parse(event.at)) ||
        !isDeepStrictEqual(followup.evidence, evidence(ref, proof)) || !isDeepStrictEqual(event.evidence, evidence(event.id, result)) ||
        event.digest !== learningDigest(result) || event.id !== [ref, 'recovery', fingerprint, event.digest].join(':')) return;
    const report = legacyRecoveryReport(store, direct, event);
    if (!report) return;
    for (const other of knowledge.pending) {
        if (other === batch) continue;
        if (other.id === batch.id) return;
        if (!sameSubject(other, source)) continue;
        if (other.blockedBy || other.omittedEvents || !separateDecision(knowledge, other, other.createdAt, report, event) ||
            !Array.isArray(other.opportunities) || other.opportunities.length !== other.eventIds.length ||
            !other.opportunities.every((item, index) => item?.id === other.eventIds[index] &&
                item.reviewKey === other.review.keys[index] && isDeepStrictEqual(item.subject, source) &&
                item.origin === 'work' && item.disposition === 'accepted' &&
                Date.parse(item.at) >= Date.parse(other.createdAt))) return;
    }
    return report;
}

/** The maintenance owner saves the disposition together with the original batch and the accepted attempt it duplicates. */
export function reconcileCoveredRecoveries(store: Store) {
    const knowledge = store.state.knowledge!;
    if (!knowledge.enabled || store.state.paused || store.state.draining) return false;
    let claimed: Set<string> | undefined;
    const covered = new Set<PendingRetrospective>();
    for (const batch of knowledge.pending) {
        const report = coveredRecovery(store, batch);
        if (!report || !writableReview(batch, claimed ??= retrospectiveClaims(store)) || claimed.has(report.id)) continue;
        (knowledge.recoveryCoverage ??= []).push({ batch, reportId: report.id, attemptId: report.attemptId,
            reason: report.trigger === 'retired' ? 'same-retirement' : 'same-maintenance-stop' });
        knowledge.consumed.push(batch.id);
        covered.add(batch);
    }
    if (covered.size) knowledge.pending = knowledge.pending.filter(item => !covered.has(item));
    return covered.size > 0;
}
