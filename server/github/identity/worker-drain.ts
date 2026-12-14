import type { Store } from '../../store/store';
import { WRITE_INVENTORY } from './write-inventory';
import { MUTATIONS, type WriteOperation } from './write-operations';

/** The delivery stages whose model workers are `gated` publishers of the route (`write-inventory.ts`). */
export function gatedStages(operation: WriteOperation): string[] {
    return [...new Set(WRITE_INVENTORY.filter(entry => entry.scope === 'gated' && entry.stage && MUTATIONS[entry.mutation].operation === operation)
        .map(entry => entry.stage!))];
}

/** Worker statuses that end a run. Anything else, including a status this build does not know, is still running. */
const ENDED = new Set(['completed', 'failed', 'blocked', 'interrupted']);

/**
 * Why promotion cannot rely on the worker gate yet, or undefined. Promotion is reached only under an `office-app`
 * entry, which the gate already treats as requested, so no gated worker starts in this process; this checks the ones
 * started before it. A gated worker whose run has not ended must drain first. A stopping claim of delivery work means
 * processes not yet observed gone (`server/scheduling/stopping-claims.ts`), so coverage is uncertain. Synchronous: it
 * runs inside the promotion transaction.
 */
export function workerDrainRefusal(store: Store, operation: WriteOperation): string | undefined {
    const stages = new Set(gatedStages(operation).map(stage => `github-${stage}`));
    if (!stages.size) return;
    const running = (store.state.workLog ?? []).find(work => stages.has(work.stage) && !ENDED.has(work.status));
    if (running) return `a ${running.stage} worker has not ended; it must drain before this route is promoted`;
    if (store.activeClaims().some(claim => claim.status === 'stopping' && claim.work.kind === 'delivery'))
        return 'worker coverage is uncertain: a stopped delivery worker has processes not yet observed gone';
}
