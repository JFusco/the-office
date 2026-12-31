import type { Store } from '../../store/store';

/**
 * Classify Slack re-reads and historical claims persisted before external time logging retired.
 * Only exact IDs backed by saved records are unrelated to delivery.
 */
export function scheduledReconciliation(store: Store, id: string): boolean {
    const time = store.state.coordination?.time;
    return !!time?.publications?.some(p => id === `time-readback:${p.id}`) ||
        !!time?.entries.some(e => id.startsWith(`time-unsent:${e.id}:`) && /^(?:0|[1-9]\d*)$/.test(id.slice(`time-unsent:${e.id}:`.length))) ||
        !!store.state.slackDeliveries?.some(d => id === `slack-reread:${d.id}`);
}
