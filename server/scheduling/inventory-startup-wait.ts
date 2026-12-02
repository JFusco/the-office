import { priorMove } from '../delivery/stopped-card/board-write';
import { attributedRequest } from '../delivery/recovery/attributed-writer/original';
import { boardPreflightCandidate } from '../delivery/recovery/board-preflight';
import type { Store } from '../store/store';
import type { SessionBridge } from '../workers/session-bridge';
import type { HarnessRequest, WorkEligibility } from '../../src/shared';

/** Request kinds whose handlers always read the shared session inventory (server/scheduling/requests.ts). */
const ALWAYS: ReadonlySet<string> = new Set(['resume-discovery', 'reconcile-implementation', 'reconcile-validation', 'adopt-candidate', 'reconcile-scope-repair', 'cleanup-merged-candidate']);
/** Kinds that read it only for the exact original worker their head names; without a head they reconcile a saved result. */
const HEADED: ReadonlySet<string> = new Set(['reconcile-preparation', 'reconcile-closeout']);
export const STARTUP_WAIT_REASON = 'Waiting for the first complete session inventory since the Office started';

/** Whether this form of the request reads the shared inventory when its handler runs. */
function readsInventory(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head' | 'boardPreflightId'>): boolean {
    if (attributedRequest(store.project.id,request)) return true;
    if (ALWAYS.has(request.action)) return true;
    if (HEADED.has(request.action)) return !!request.head;
    if (request.action === 'reconcile-stopped-card') {
        const job = store.state.coordination?.jobs?.find(j => j.key === request.key && j.status === 'queued' &&
            j.stage === 'update-base' && j.stoppedCard?.id === request.head);
        const saved = job?.baseBoardPreflight?.blockedContinuation;
        if (!job || !saved || job.baseBoardPreflight?.acceptedHead || saved.refusal || saved.writerClaim ||
            saved.episode !== request.head || job.stoppedCard?.phase !== 'commented') return false;
        try { return !priorMove(store, job, job.stoppedCard, true)?.dispatchedAt; }
        catch { return true; }
    }
    if (request.action !== 'reconcile-base-update' || !request.head) return false;
    if (request.boardPreflightId) return true;
    // The board-preflight read-back also uses ownership, only for the original commit it admitted.
    const job = store.state.coordination?.jobs?.find(job => job.key === request.key && job.status !== 'cancelled');
    if (!job || job.head !== request.head) return false;
    try { return boardPreflightCandidate(store, job)?.head === request.head; }
    // A failed local read holds only this request; once the inventory has been complete, its handler owns the error.
    catch { return true; }
}

/**
 * A queued request that reads the shared session inventory waits until that inventory has been complete once since the
 * Office started, so a cold read after a restart cannot spend it. Its handler's own ownership check is unchanged, and
 * nothing waits without a bridge.
 */
export function inventoryStartupWait(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head' | 'status' | 'boardPreflightId'>, bridge?: Pick<SessionBridge, 'firstCompleteAt'>): WorkEligibility | null {
    if (request.status !== 'queued' || bridge?.firstCompleteAt !== '' || !readsInventory(store, request)) return null;
    return { state: 'waiting', reason: STARTUP_WAIT_REASON, owner: 'Office', nextCheckAt: null };
}
