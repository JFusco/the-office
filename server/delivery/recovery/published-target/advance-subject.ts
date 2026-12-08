import { digest } from '../../../store/readback-evidence';
import { assessDeliveryEligibility, incompleteDeliveryWriters } from '../../harness/delivery-authority';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { retainedEpisode } from '../retained-candidate/episode';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { ReleaseIdentity } from '../../../office/release-identity';
import type { PublishedTargetAdvance } from '../../../../src/contracts/published-target';

/** Only the named, terminated original writer may remain unread while Morgan records evidence. */
export function advanceSubject(store: Store, job: TicketJob, input: PublishedTargetAdvance, serving: ReleaseIdentity) {
    if (!job.publishedTargets?.at(-1)?.failedCandidate)
        throw new Error('Missing original failed-candidate receipt from a supported bound writer.');
    const { episode, saved, writer, accepted, stableFailure } = retainedEpisode(store, job, input.retained);
    if (serving.status !== 'verified' || serving.commit !== input.release) throw new Error('The serving release changed.');
    if (!stableFailure || episode.id !== input.episode || episode.supersededAt || episode.input.published !== input.published ||
        episode.input.target !== input.admittedTarget || saved.failure!.at !== input.failureAt || saved.failure!.uncertainIntent ||
        !writer.failure || writer.result || accepted || saved.reviewClaim || writer.info.id !== input.worker ||
        writer.info.claim !== input.claim || writer.info.status === 'completed')
        throw new Error('The failed unpublished writer, retired claim, or original target changed.');
    const field = failedWriterOwnership(store, job, input.worker, episode.input.revision);
    const immutable = digest(writer.native);
    const first = episode.observations?.[0];
    if (first && (first.input.retained !== input.retained || first.input.worker !== input.worker ||
        first.input.claim !== input.claim || first.input.failureAt !== input.failureAt ||
        first.writer.session !== writer.info.session || first.writer.fingerprint !== immutable))
        throw new Error('The original retained head or failed writer differs from the first observation.');
    return { episode, failure: stableFailure, writer: { id: input.worker, claim: input.claim, session: writer.info.session!,
        provider: writer.info.provider, fingerprint: immutable }, field,
        fingerprint: digest([{ ...job, publishedTargets: job.publishedTargets?.map(({ observations: _observations, ...grant }) => grant) },
            store.project, serving, writer.fingerprint]) };
}

/** Capture and later observation set aside only this original writer's readback blocker. */
export function failedWriterOwnership(store: Store, job: TicketJob, worker: string, revisionAtAdmission: string) {
    const incomplete = incompleteDeliveryWriters(store, job);
    if (incomplete.length !== 1 || incomplete[0].id !== worker)
        throw new Error('The original failed writer is no longer the sole incomplete writer.');
    const jobs = store.state.coordination?.jobs ?? [];
    if (job.parked || job.prMetadataRepair || job.repairCycle || job.mergeAttempt || job.mergeApprovalRequired ||
        job.prerequisites?.length || job.dependsOnPR || job.boardUpdates?.some(b => b.status !== 'verified') ||
        jobs.some(other => other !== job && (other.key === job.key && other.status !== 'cancelled' ||
            !['completed', 'cancelled'].includes(other.status) &&
            (other.worktree === job.worktree || other.branch === job.branch || other.pr === job.pr))) ||
        store.state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status)))
        throw new Error('The stopped delivery has a competing owner or an unsettled decision.');
    const blockers = assessDeliveryEligibility(store, job).blockers.filter(b => b !== 'Original incomplete worker needs readback');
    const now = store.clock.now();
    if (blockers.length || repairFreeze(store.state, {kind: 'delivery', id: job.id}, now, freezeReads(store, now)))
        throw new Error('Delivery is held: ' + (blockers.join(', ') || 'repair wait'));
    const { route, revision, option } = draftLaneReceipt(store, job, true);
    if (revision !== revisionAtAdmission) throw new Error('The original returned issue revision changed.');
    assertFieldSettled(store, route, '');
    return { item: route.item, field: route.field, option, revision };
}
