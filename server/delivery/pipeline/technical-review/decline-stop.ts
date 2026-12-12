import type { TicketJob } from '../../../../src/shared';
import { stopReason } from '../stop-reason';

/**
 * A technical review decision that leaves its job blocked records the stop every blocked stage records, classified from
 * the job's own detail as the review's refusal (`run-review.ts`) classifies its own. The stop is dated at the decision,
 * which is also the job's `updatedAt`, so the stopped-card identity and the incident episode read the same as before
 * the stop existed. Its date is what lets a person's later card return rerun the review (`requeue-returned.ts`). A
 * decision that queues or parks the job records nothing.
 */
export function recordDeclineStop(job: TicketJob, paused: boolean, at: string): void {
    if (job.status !== 'blocked') return;
    // The decision's own timestamp, kept as written, so the stop and `updatedAt` cannot differ.
    job.stop = { ...stopReason(new Error(job.detail), paused, new Date(at)), at };
}
