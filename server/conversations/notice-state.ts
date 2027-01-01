import type { Store } from '../store/store';

export function noticeState(store: Store) {
    return store.state.coordination!.notices ??= {
        policy: { enabled: false, recipients: 'both', workspace: 'Verndale', mappings: '', enabledAt: '' },
        entries: [],
    };
}

/** Apply confirmed deliveries to existing notices without initializing notice state. */
export function reconcileNoticeConfirmations(store: Store) {
    let changed = false;
    for (const notice of store.state.coordination?.notices?.entries || []) {
        if (!['uncertain', 'working', 'blocked'].includes(notice.status))
            continue;
        const delivery = store.state.slackDeliveries?.find(delivery => delivery.requestId === notice.id && delivery.status === 'confirmed');
        if (delivery) {
            notice.status = 'sent';
            notice.detail = delivery.permalink;
            changed = true;
        }
    }
    if (changed)
        store.emit('notices-reconciled', 'Merge notification delivery verified; no message resent.', 'pm');
}
