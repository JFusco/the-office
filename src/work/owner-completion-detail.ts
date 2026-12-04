import { officeTime } from '../contracts/office-time';
import type { TicketJob } from '../shared';

/** Keep the original failure intact. A provider observation only explains the same stopped implementation. */
export function ownerCompletionDetail(job: TicketJob) {
    const wait = job.ownerCompletionWait;
    return wait && job.stage === 'implement' && ['blocked','interrupted'].includes(job.status) && wait.stopAt === job.stop?.at
        ? `Owner completion awaits proof. ${wait.detail}\nOriginal stop: ${job.stop.kind} at ${officeTime(job.stop.at, 'second')}.` : job.detail;
}
