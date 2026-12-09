import type { Store } from '../../store/store';

/**
 * Recognises the scheduled reconciliation claims that hold no delivery (`server/scheduling/scheduled-work.ts`):
 * an hours read-back `time-readback:<publication id>`, an unsent day `time-unsent:<entry id>:<releases>` and a
 * Slack re-read `slack-reread:<delivery id>`. Only an exact id whose subject is saved matches.
 */
export function scheduledReconciliation(store: Store, id: string): boolean {
    const time = store.state.coordination?.time;
    return !!time?.publications?.some(p => id === `time-readback:${p.id}`) ||
        !!time?.entries.some(e => id.startsWith(`time-unsent:${e.id}:`) && /^(?:0|[1-9]\d*)$/.test(id.slice(`time-unsent:${e.id}:`.length))) ||
        !!store.state.slackDeliveries?.some(d => id === `slack-reread:${d.id}`);
}
