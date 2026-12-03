import { currentOutbox } from '../../conversations/current-outbox';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import { checkpointDispositionReceipt, dispositionAction, savedCheckpointAlert } from './receipt';

/** Retain an alert change before ordinary projection can normalize the old row. */
export function refreshStoredOutbox(store: Store) {
    const next = currentOutbox(store);
    for (const request of store.state.coordination?.requests ?? []) {
        const binding = request.checkpointDisposition;
        if (request.action !== dispositionAction || !binding?.intent || request.checkpointDispositionRefusal ||
            !['queued', 'working', 'blocked', 'interrupted'].includes(request.status)) continue;
        const checkpoint = store.state.coordination?.checkpoints.find(row => row.id === binding.intent.checkpointId);
        if (checkpoint && checkpointDispositionReceipt(store.state, checkpoint, request)) continue;
        const saved = savedCheckpointAlert(store.state, binding.intent.actionId);
        const projected = savedCheckpointAlert({ ...store.state, outbox: next }, binding.intent.actionId);
        if (!saved || !projected || [saved, projected].some(row => canonicalDigest(row) !== binding.alertSha256))
            request.checkpointDispositionRefusal = 'The original saved checkpoint alert changed before disposition';
    }
    store.state.outbox = next;
}
