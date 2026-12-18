import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { latestWriterRun } from '../restart-writer';

/**
 * Whether the automatic quota guard (see reconcile.ts) covers the job's latest writer run and refuses it
 * for good: the run is not a Claude run, as with a Codex quota-fallback writer, or its saved
 * refusal is not replay-safe. Both are identities of the run itself (see original.ts), so no
 * automatic restart or adoption of it is coming, inside the ordinary six hours or after them.
 */
export function unreplayableQuotaWriter(store: Pick<Store, 'state'>, job: TicketJob): boolean {
    if (!['implement', 'update-base'].includes(job.stage)) return false;
    const work = latestWriterRun(store, job);
    if (!work?.quotaRefusal && !work?.quotaWriter) return false;
    return work.provider !== 'claude' || work.quotaRefusal?.replaySafe !== true;
}
