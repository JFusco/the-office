import { priorMove } from './board-write';
import { stoppedAt, stoppedCardEligible } from './eligible';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

export const REFUSAL_RETRY_MS = 60_000;
export const HELD_REFUSAL_RETRY_MS = 10 * 60_000;

/**
 * How long a blocked stopped-card request waits before it is queued again. While the job's own unverified
 * move of that card holds the Block for the same stop and no Block was sent, every claim is refused by the
 * field guard, so it waits ten minutes; any change returns it to a minute. A retry interval, never a veto:
 * the claim is still the one that reads the card. The saved card and job are checked first; the field
 * guard's Effects query never runs here. A failed store read takes the ordinary minute, so the scheduler
 * loop goes on and the claim meets the error itself.
 */
export function refusalWait(store: Store, job: TicketJob, card: StoppedCard): number {
    const route = card.route;
    if (card.phase !== 'pending' || !route || card.stop !== stoppedAt(job) ||
        !job.boardUpdates?.some(update => update.status !== 'verified' && update.item === route.item && update.field === route.field))
        return REFUSAL_RETRY_MS;
    try {
        return stoppedCardEligible(store, job) && !priorMove(store, job, card, false)?.dispatchedAt ? HELD_REFUSAL_RETRY_MS : REFUSAL_RETRY_MS;
    } catch {
        return REFUSAL_RETRY_MS;
    }
}
