import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { activeEffectId } from '../harness/effect';
import { assertCheckoutOwner, CheckoutHold, currentCheckoutOwner, recordCheckoutHold, type CheckoutSource } from '../candidate/checkout-ownership';
import { hasVerifiedWithheldBlock } from '../recovery/owner-completion/settled-writes';
import { priorMove } from './board-write';
import { retirePreparedStopComment } from './comment';

/** Preserve sent Effects for observation. A reservation after Block retires the unsent comment for this stop. */
export function holdStoppedCard(store: Store, job: TicketJob, error: CheckoutHold) {
    const card = job.stoppedCard;
    recordCheckoutHold(store, job.key, error);
    if (!card || card.phase === 'released') return false;
    const block = priorMove(store, job, card, false);
    const note = store.getEffect(activeEffectId(store, `harness:${job.id}:stopped-card:${card.id}:comment`));
    if (error.competing && block?.dispatchedAt && !note?.dispatchedAt && ['pending', 'moved'].includes(card.phase)) {
        store.transaction(() => {
            retirePreparedStopComment(store, job, card, error.message);
            card.commentWithheld = true;
            if (hasVerifiedWithheldBlock(store, job, card)) card.phase = 'commented';
        });
    }
    return [block, note, priorMove(store, job, card, true)].some(e => e?.dispatchedAt && ['uncertain', 'dispatching'].includes(e.status));
}

export async function mayScheduleCard(source: CheckoutSource, job: TicketJob) {
    const { store, execute } = source, previous = job.stoppedCard;
    try {
        await assertCheckoutOwner(store, execute, job, currentCheckoutOwner(source, job.key, job.id));
        return true;
    } catch (error) {
        if (!(error instanceof CheckoutHold)) throw error;
        if (job.stoppedCard === previous) return holdStoppedCard(store, job, error);
        return false;
    }
}
