import type { WorkTime } from '../../src/shared';

/**
 * Whether a notice's last run is a recipient lookup that may be run again: one that was interrupted, blocked,
 * finished or failed. A failure the runner recorded as an effect of unknown outcome (output past its limit,
 * subprocesses left behind), or a failed run with no recorded failure, is not accepted.
 *
 * The directory client exposes only reads. Historical PM workers also used this stage and had
 * connected tools, so both the caller and the sender still check for a durable delivery record.
 */
export function lookupSentNothing(work: Pick<WorkTime, 'stage' | 'status' | 'failure'>): boolean {
    if (work.stage !== 'slack-recipient' || work.failure?.category === 'uncertain-effect' || work.failure?.code) return false;
    if (work.status === 'failed') return !!work.failure;
    return ['interrupted', 'completed', 'blocked'].includes(work.status);
}
