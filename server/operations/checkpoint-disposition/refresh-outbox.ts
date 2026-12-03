import { currentOutbox } from '../../conversations/current-outbox';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import { checkpointReceiptAlertEvidence, dispositionAction, savedCheckpointAlert } from './receipt';

/** Retain an alert change before ordinary projection can normalize the old row. */
export function refreshStoredOutbox(store: Store) {
    const committed = new Set<string>();
    for (const checkpoint of store.state.coordination?.checkpoints ?? []) {
        if (!checkpoint.disposition) continue;
        const evidence = checkpointReceiptAlertEvidence(store.state, checkpoint);
        if (!evidence) continue;
        committed.add(evidence.request.id);
        if (!evidence.open) evidence.request.checkpointDispositionAlertMismatch = true;
    }
    const next = currentOutbox(store);
    for (const request of store.state.coordination?.requests ?? []) {
        const binding = request.checkpointDisposition;
        if (request.action !== dispositionAction || !binding?.intent || request.checkpointDispositionRefusal ||
            committed.has(request.id) || !['queued', 'working', 'blocked', 'interrupted'].includes(request.status)) continue;
        const saved = savedCheckpointAlert(store.state, binding.intent.actionId);
        const projected = savedCheckpointAlert({ ...store.state, outbox: next }, binding.intent.actionId);
        if (!saved || !projected || [saved, projected].some(row => canonicalDigest(row) !== binding.alertSha256))
            request.checkpointDispositionRefusal = 'The original saved checkpoint alert changed before disposition';
    }
    store.state.outbox = next;
}
