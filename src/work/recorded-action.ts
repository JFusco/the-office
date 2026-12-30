import { officeTime } from '../contracts/office-time';
import type { WriterRecoveryView } from '../contracts/writer-restart';
import type { AssignmentReview, MaintenanceRun, OfficeSnapshot, PickupPolicy, TicketJob } from '../shared';
import { deliveryRepairProjection } from './delivery-repair-projection';
import { retryNext, retryPlan } from './retry-label';
import { parkedProviderWait, readinessWait } from './work-summary';

/**
 * What a structured upstream wait without a saved instruction does next: no approval or reply is asked of anyone.
 * It names the lane a card move resumes from (`resume.ts`) only while pickup is on and the lane is known.
 */
export function upstreamRecheck(pickup?: PickupPolicy) {
    const card = pickup?.enabled ? `The card stays in Block until deliberately moved to ${pickup.status}` : 'The card stays in Block';
    return `Morgan rechecks current upstream evidence. ${card}; no approval or reply is requested.`;
}
const at = (iso: string) => officeTime(iso, 'second');

/**
 * The next action the Office recorded for a delivery, or empty when none is recorded; never invented.
 * In order: the readiness next step, a planned retry, the writer recovery, a published park instruction, the repair next.
 * An unpublished park's instruction is not offered: moving the card cannot resume it. `pickup` is the job's project
 * pickup (`parkPickup`), omitted when unknown.
 */
export function deliveryAction(job: TicketJob, writer?: WriterRecoveryView, pickup?: PickupPolicy): string {
    if (job.status === 'watching' && !job.mergeCommit) return readinessWait(job).next;
    const retry = job.retry?.nextAt ? retryNext(job.retry, at) : '';
    if (retry) return retry;
    if (writer?.next) return writer.next;
    if (job.parked?.published) return job.parked.instruction || (parkedProviderWait(job) ? upstreamRecheck(pickup) : '');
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

/**
 * A stopped maintenance run's read-back action. Show the running read or the pending retry,
 * using its recorded time while still ahead.
 */
export function maintenanceAction(run: Pick<MaintenanceRun, 'id' | 'readbackRetry'>, workLog: OfficeSnapshot['workLog'], now = Date.now()): string {
    const retry = run.readbackRetry, plan = retryPlan(retry);
    if (!retry || plan?.kind !== 'counted') return '';
    if (workLog?.some(work => ['running', 'stopping'].includes(work.status) && work.stage === 'maintenance-readback' && work.requestId === run.id))
        return 'The Office is checking the original maintenance run.';
    if (!Number.isFinite(Date.parse(retry.nextAt))) return '';
    const when = Date.parse(retry.nextAt) > now ? `at ${at(retry.nextAt)}` : 'on its next pass';
    // The count is saved before the read starts and survives an interruption.
    const attempt = plan.attempt <= plan.limit ? ` (attempt ${plan.attempt}/${plan.limit})` : '';
    return `The Office checks the original run ${when}${attempt}. No approval needed.`;
}
