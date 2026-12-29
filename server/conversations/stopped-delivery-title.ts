import { DELIVERY_STAGE_NAMES } from '../../src/work/work-summary';
import { pairedQASummary } from '../delivery/readiness/major-upgrades/qa-stop';
import { stopCause } from '../scheduling/stop-cause';
import type { TicketJob } from '../../src/shared';

/**
 * The outbox title of a stopped delivery with no writer view, by the cause the harness recorded (`stop-cause.ts`):
 * a read-back only for a write of unknown outcome, a decision for a park, hold, missing authority or release-marker
 * stop, and otherwise the stage it stopped at. Says nothing about what comes next.
 */
export function stoppedDeliveryTitle(job: Pick<TicketJob, 'key' | 'stage' | 'parked' | 'stop'>): string {
    const cause = stopCause(job);
    if (cause === 'unconfirmed') return `Read back ${job.key} delivery`;
    if (cause === 'needs-decision') return `${job.key} needs your decision`;
    if (job.stop?.kind === 'local-qa' && job.stop.localQA) return `${job.key} · ${pairedQASummary(job.stop.localQA)}`;
    return `${job.key} delivery stopped at ${DELIVERY_STAGE_NAMES[job.stage] || job.stage}`;
}
