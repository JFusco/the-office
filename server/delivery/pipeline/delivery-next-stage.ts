import type { TicketJob } from '../../../src/shared';
import { scopeRepairResumeNextStage } from '../recovery/scope-repair/scope-repair-resume';
import { nextJobStage } from './approach';

export function deliveryNextStage(job: TicketJob): TicketJob['stage'] {
    const resumed = scopeRepairResumeNextStage(job); if (resumed) return resumed;
    if (job.implementationContinuation?.phase === 'acceptance' && ['review', 'validate'].includes(job.stage)) return job.stage === 'review' ? 'validate' : 'draft';
    return nextJobStage(job);
}
