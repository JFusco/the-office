import { isDeepStrictEqual } from 'node:util';
import { Effects } from '../../store/effects';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { NOT_LANDED_SETTLE_MS } from '../harness/resend-not-landed';
import { statusRevision } from '../stopped-card/status-revision';
import type { PromotionBefore, PromotionTarget } from './backlog-promotion-ledger';

/**
 * Settles a triage Ready promotion whose write failed with no receipt, once the card is read back unmoved. A Status
 * single-select write is absolute, so a write that landed leaves neither the saved Backlog option nor the revision
 * read before it. The read waits ten minutes after dispatch, so a write still in flight is not raced. Nothing is sent
 * again: the settled intent keeps its placement, and only a person's new placement is promoted. Anything else,
 * a failed read included, leaves the promotion uncertain.
 */
export async function settleReceiptlessPromotion(store: Store, execute: Execute, id: string): Promise<void> {
    const effect = store.getEffect<PromotionTarget>(id), before = effect?.expectedState as PromotionBefore | undefined;
    if (effect?.status !== 'uncertain' || effect.receipt !== null || !effect.dispatchedAt || before?.generation === undefined) return;
    const { item, field, beforeRevision } = effect.payload, dispatched = Date.parse(effect.dispatchedAt);
    if (!(store.clock.now().getTime() - dispatched >= NOT_LANDED_SETTLE_MS)) return;
    try {
        // A Backlog edit in the dispatch second could not be told apart from a landed write followed by a return.
        if (!(Math.floor(Date.parse(JSON.parse(beforeRevision)[1]) / 1000) < Math.floor(dispatched / 1000))) return;
        const current = await statusRevision(store, execute, item, field);
        if (current.option !== before.option || current.revision !== beforeRevision) return;
        store.transaction(() => {
            if (isDeepStrictEqual(store.getEffect(id), effect)) new Effects(store).notLanded(id,
                `the card still shows Backlog at the revision read before the write. Original response: ${effect.error}`);
        });
    } catch { /* Uncertain as before. */ }
}
