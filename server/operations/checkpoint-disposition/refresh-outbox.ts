import { currentOutbox } from '../../conversations/current-outbox';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { HumanAction } from '../../../src/shared';
import type { Store } from '../../store/store';
import { checkpointAlertRefreshEvidence, dispositionAction, savedCheckpointAlert } from './receipt';

/** Retain an alert change before ordinary projection can normalize the old row. */
export function refreshStoredOutbox(store: Store) {
    const committed = new Set<string>();
    const retainedAlerts = new Map<string, HumanAction>();
    const latchedAlerts = new Set<string>();
    for (const checkpoint of store.state.coordination?.checkpoints ?? []) {
        if (!checkpoint.disposition) continue;
        const evidence = checkpointAlertRefreshEvidence(store.state, checkpoint);
        if (!evidence) continue;
        committed.add(evidence.requestId);
        if (evidence.matches) continue;
        if (evidence.request) {
            evidence.request.checkpointDispositionAlertMismatch = true;
            if (evidence.alert?.checkpointDispositionUnboundAlertSha256) latchedAlerts.add(evidence.alert.id);
        } else if (evidence.alert) retainedAlerts.set(evidence.alert.id, evidence.alert);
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
    store.state.outbox = retainedAlerts.size || latchedAlerts.size ? next.map(action => {
        const saved = retainedAlerts.get(action.id);
        if (saved) return saved.status === action.status ? saved : {
            ...saved, status: action.status,
            checkpointDispositionUnboundAlertSha256: saved.checkpointDispositionUnboundAlertSha256 ?? canonicalDigest(saved),
        };
        if (!latchedAlerts.has(action.id)) return action;
        const { checkpointDispositionUnboundAlertSha256: _latched, ...projected } = action;
        return projected;
    }) : next;
}
