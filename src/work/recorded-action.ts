import { officeTime } from '../contracts/office-time';
import type { WriterRecoveryView } from '../contracts/writer-restart';
import type { AssignmentReview, MaintenanceRun, TicketJob } from '../shared';
import { deliveryRepairProjection } from './delivery-repair-projection';
import { retryNext } from './retry-label';
import { parkedProviderWait, readinessWait } from './work-summary';

/** What a structured upstream wait without a saved instruction does next: no approval or reply is asked of anyone. */
export const UPSTREAM_RECHECK = 'Morgan rechecks current upstream evidence. The card stays in Block until deliberately moved to Ready; no approval or reply is requested.';
const at = (iso: string) => officeTime(iso, 'second');

/**
 * The next action the Office recorded for a delivery, or empty when none is recorded; never invented.
 * In order: the readiness next step, a planned retry, the writer recovery, a published park instruction, the repair next.
 * An unpublished park's instruction is not offered: moving the card cannot resume it.
 */
export function deliveryAction(job: TicketJob, writer?: WriterRecoveryView): string {
    if (job.status === 'watching' && !job.mergeCommit) return readinessWait(job).next;
    const retry = job.retry?.nextAt ? retryNext(job.retry, at) : '';
    if (retry) return retry;
    if (writer?.next) return writer.next;
    if (job.parked?.published) return job.parked.instruction || (parkedProviderWait(job) ? UPSTREAM_RECHECK : '');
    const repair = deliveryRepairProjection(job);
    // Source-configuration continuations carry their own read-back or retry.
    if (repair && 'retryAt' in repair) return repair.next || '';
    if ((job.status === 'blocked' || job.status === 'interrupted') && job.repairCycle?.phase !== 'diagnosis') return '';
    return repair?.next || '';
}

/** An intake review's planned read retry, or empty. */
export function intakeAction(review: Pick<AssignmentReview, 'retry'>): string {
    const retry = review.retry;
    return retry?.nextAt ? `Morgan will retry this read at ${at(retry.nextAt)} (attempt ${retry.attempts + 1}/3). No approval needed.` : '';
}

/** A stopped maintenance run's pending read-back retry, or empty. */
export function maintenanceAction(run: Pick<MaintenanceRun, 'readbackRetry'>): string {
    return run.readbackRetry?.nextAt ? retryNext(run.readbackRetry, at) : '';
}
