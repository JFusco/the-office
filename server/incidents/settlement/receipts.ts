import type { SettlementActor } from '../../../src/contracts/stale-state';
import type { Store } from '../../store/store';

/** One record that carries an Overseer settlement receipt, active or kept in its history. */
export interface SettlementReceipt {
    projectId: string;
    kind: 'slack-delivery' | 'message' | 'maintenance' | 'investigation';
    id: string;
    actor: SettlementActor;
    /** Still the record's current disposition, rather than one kept in its history. */
    active: boolean;
}

/**
 * Every Overseer receipt in every configured project: active Slack supersessions and those kept in
 * their history, active and archived conversation resolutions, and retirement dispositions. Read
 * independently of what a proposal names, so an event's receipts are found wherever they were
 * written.
 */
export function settlementReceipts(stores: ReadonlyMap<string, Store>): SettlementReceipt[] {
    const found: SettlementReceipt[] = [];
    for (const [projectId, store] of stores) {
        const { state } = store, add = (kind: SettlementReceipt['kind'], id: string, actor: SettlementActor | undefined, active: boolean) => { if (actor) found.push({ projectId, kind, id, actor, active }); };
        for (const delivery of state.slackDeliveries ?? []) {
            add('slack-delivery', delivery.id, delivery.supersededBy?.actor, true);
            for (const earlier of delivery.supersessionHistory ?? []) add('slack-delivery', delivery.id, earlier.actor, false);
        }
        for (const message of state.messages) {
            add('message', message.id, message.resolvedBy?.actor, true);
            for (const earlier of message.resolutionHistory ?? []) add('message', message.id, earlier.actor, false);
        }
        for (const run of state.maintenance?.runs ?? []) add('maintenance', run.id, run.retirement?.actor, true);
        for (const entry of state.it?.investigations ?? []) add('investigation', entry.id, entry.retirement?.actor, true);
    }
    return found;
}
