import type { StatementSync } from 'node:sqlite';
import type { Store } from '../store/store';
import { mailboxRefreshProof } from '../../src/work/github-mailbox';
import { workKey, type HarnessRequest } from '../../src/contracts/work';

/** Idempotent provider reads with no reconciliation value once completed. */
const READ_OPERATIONS = new Set(['refresh', 'poll', 'observe-dependencies']);
export const RETAINED_PER_ACTION = 25;

/**
 * Keeps only the most recent completed read operations per action. Without this the
 * persisted state grows by one record per minute per project, and every save and
 * snapshot re-serializes all of them on the event loop.
 */
export function pruneCompletedReads(requests: HarnessRequest[], retained = RETAINED_PER_ACTION,
    protectedByClaim: (request: HarnessRequest) => boolean = () => false): number {
    const seen = new Map<string, number>(), keep: HarnessRequest[] = [];
    for (let index = requests.length - 1; index >= 0; index--) {
        const request = requests[index];
        if (READ_OPERATIONS.has(request.action) && request.status === 'completed') {
            const count = seen.get(request.action) || 0;
            seen.set(request.action, count + 1);
            if (count >= retained && !protectedByClaim(request)) continue;
        }
        keep.push(request);
    }
    const removed = requests.length - keep.length;
    if (removed) requests.splice(0, requests.length, ...keep.reverse());
    return removed;
}

/**
 * The handler saves its result before the scheduler closes its claim. A restart in between leaves
 * the claim interrupted, so restore still needs the request to account for its admission.
 * Only consult the partial index when a read would otherwise be discarded.
 */
export function pruneStoredReads(store: Store, requests: HarnessRequest[]): number {
    let unfinished: StatementSync | undefined;
    const mailboxInventoryRequest = store.state.intake.error && (mailboxRefreshProof(store.state, requests, store.clock.now().getTime())
        ?? store.state.github?.inventoryOrigin?.requestId);
    const recovery = store.state.it?.recoveries?.['project-progress'];
    const original = recovery?.requestId && !recovery.providerRefresh
        ? requests.find(request => request.id === recovery.requestId && request.action === 'refresh') : undefined;
    const removed = pruneCompletedReads(requests, RETAINED_PER_ACTION, request => {
        // The mailbox can still carry the error this saved inventory replaced.
        if (request.id === mailboxInventoryRequest && request.observation?.outcome === 'fresh') return true;
        unfinished ??= store.db.prepare("SELECT 1 FROM work_claims WHERE work_key=? AND status <> 'completed' LIMIT 1");
        return !!unfinished.get(workKey({ projectId: store.project.id, kind: 'reconciliation', id: request.id }));
    });
    if (recovery && original?.providerRefresh && !requests.includes(original)) {
        const { project, provider, repository } = original.providerRefresh;
        recovery.providerRefresh = { project, provider, repository };
    }
    return removed;
}
