import { digest } from '../../../store/readback-evidence';
import { deliveryInputSha256 } from '../../../github/github-context';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

export function refreshRequirements(store: Store, job: TicketJob) {
    return digest({ input: deliveryInputSha256(store, job.key), approach: job.approach,
        prerequisites: job.prerequisites, repairReason: job.repairReason, authorization: job.mergeAuthorization });
}

export function refreshStatus(job: TicketJob) {
    return job.publishedTargets?.length ? 'integrating-published' : 'resuming-draft';
}

export function refreshStage(job: TicketJob) {
    return !!job.staleDraftRefresh && !job.staleDraftRefresh.completedAt && !job.staleDraftRefresh.failure &&
        (job.stage === 'update-base' || job.stage === 'review');
}

/** A released grant stays in a status no prior scheduler can execute until Sam passes the reviewed merge. */
export function claimedRefresh(job: TicketJob, id: string) {
    const adopted = job.publishedTargets?.at(-1)?.readbackClaim;
    const original = job.stage === 'update-base' ? job.staleDraftRefresh?.writerClaim : job.staleDraftRefresh?.reviewClaim;
    return refreshStage(job) && job.status === refreshStatus(job) &&
        (original === id || adopted?.current === id && adopted.stage === job.stage && adopted.original === original);
}
