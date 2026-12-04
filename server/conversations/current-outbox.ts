import { vendorReadbackAction } from '../maintenance/vendor-readback-action';
import { vendorReadbackConversationHistory } from './vendor-readback-history';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { HumanAction, OfficeSnapshot } from '../../src/shared';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { deliveryRetryDecisions } from '../delivery/attempts/delivery-retry';
import type { Store } from '../store/store';
import { currentCacheDisposition } from '../delivery/recovery/cache-disposition/current';
import { projectOutbox, type BacklogPromotionAction, type WriterReads } from './outbox';
import { isDeepStrictEqual } from 'node:util';
import { BACKLOG_PROMOTION, promotionEffects } from '../delivery/intake/backlog-promotion-ledger';

/**
 * A project's outbox as it reads now, for every place it is saved or served, and for validating a reply to one of
 * its actions. One sampled time decides whether a repair wait is still in effect, what the project's prerequisites
 * read as and the current delivery retry decision of each job, and the project's current writes are read from its
 * own store. `state` is given when the caller serves a scoped copy of the project's state.
 */
export function currentOutbox(store: Pick<Store, 'db' | 'project' | 'state' | 'clock' | 'activeClaims'>, state: OfficeSnapshot = store.state,
    writerReads?: WriterReads, { suppressCacheFollowup = true, backlogPromotions }: {
        suppressCacheFollowup?: boolean;
        backlogPromotions?: BacklogPromotionAction[];
    } = {}): HumanAction[] {
    const at = store.clock.now();
    let effects: ReturnType<typeof unsettledEffects> | undefined;
    return projectOutbox(state, at, freezeReads(store, at), deliveryRetryDecisions(store, at), writerReads,
        message => !!vendorReadbackAction(state, message.actionId, message.id) &&
            vendorReadbackConversationHistory(state, message, effects ??= unsettledEffects(store)),
        suppressCacheFollowup ? job => {
            if (!store.state.workflowCacheDisposition || job.id !== store.state.workflowCacheDisposition.job) return;
            const original = store.state.coordination?.jobs?.find(j => j.id === job.id);
            return original && currentCacheDisposition(store, original)?.summary;
        } : undefined, backlogPromotions);
}

/** Intake refreshes promotion actions from Effects. Other transactions keep the saved projection. */
export function refreshBacklogPromotionOutbox(store: Store, attempted = promotionEffects(store, 'attempted')) {
    if (!attempted.length && !store.state.outbox?.some(action => action.status === 'open' && action.id.startsWith(BACKLOG_PROMOTION))) return;
    const backlogPromotions = attempted.filter(effect => !!effect.dispatchedAt).map(effect => ({
        id: effect.id, key: 'GH-' + effect.work.id, url: `https://github.com/${store.project.repository}/issues/${effect.work.id}`,
        detail: effect.error,
    }));
    const projection = currentOutbox(store, store.state, undefined, { backlogPromotions });
    if (!isDeepStrictEqual(store.state.outbox, projection))
        store.transaction(() => { store.state.outbox = projection; });
}
