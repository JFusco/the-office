import { clearHandoffOwner } from '../delivery/recovery/preparation/draft-handoff';
import { priorMove } from '../delivery/stopped-card/board-write';
import { historicalRepairRefusal } from '../delivery/pipeline/technical-review/assignment';
import { readReviewAttempt } from '../delivery/pipeline/technical-review/receipt-store';
import { savedStaleBaseWriter } from '../delivery/recovery/stale-base-update';
import { pendingQuotaBaseRecovery } from '../delivery/attempts/quota/recover-completed';
import { boardPreflightCandidate } from '../delivery/recovery/board-preflight';
import type { Store } from '../store/store';
import type { SessionBridge } from '../workers/session-bridge';
import type { HarnessRequest, WorkEligibility } from '../../src/shared';

/** Request kinds whose handlers always read the shared session inventory (server/scheduling/requests.ts). */
const ALWAYS: ReadonlySet<string> = new Set(['resume-discovery', 'reconcile-implementation', 'reconcile-validation', 'reconcile-scope-repair', 'cleanup-merged-candidate']);
/** Kinds that read it only for the exact original worker their head names; without a head they reconcile a saved result. */
const HEADED: ReadonlySet<string> = new Set(['reconcile-preparation', 'reconcile-closeout']);
export const STARTUP_WAIT_REASON = 'Waiting for the first complete session inventory since the Office started';

/** Whether this form of the request reads the shared inventory when its handler runs. */
function readsInventory(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head' | 'boardPreflightId'>): boolean {
    if (ALWAYS.has(request.action)) return true;
    if (HEADED.has(request.action)) return !!request.head;
    if (request.action === 'reconcile-review' && request.head)
        return !!store.state.coordination?.jobs?.some(job => job.key === request.key && job.stage === 'lead-pr' &&
            job.status === 'blocked' && job.stop?.kind === 'uncertain-effect' && job.steps.at(-1)?.stage === 'lead-pr');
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

function stoppedReviewRepair(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head'>): boolean {
    if (request.action !== 'reconcile-review' || !request.head) return false;
    const job = store.state.coordination?.jobs?.find(item => item.key === request.key &&
        item.stage === 'review' && item.status === 'blocked' && item.technicalReviewWriter);
    if (!job) return false;
    try {
        const attempt = readReviewAttempt(store.db, store.project.id, request.head);
        return attempt?.job === job.id && !attempt.recovery && attempt.decision?.reason === historicalRepairRefusal;
    } catch {
        return false; // The request handler owns malformed receipt errors.
    }
}

function stoppedBaseRefresh(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head' | 'wikiBase'>): boolean {
    if (request.action !== 'reconcile-base-update' || !request.head) return false;
    const jobs = store.state.coordination?.jobs?.filter(job => job.key === request.key && job.status !== 'cancelled') ?? [];
    return jobs.length === 1 && savedStaleBaseWriter(store, jobs[0], request.wikiBase?.selection)?.worker.id === request.head;
}

/**
 * A queued request that reads the shared session inventory waits until that inventory has been complete once since the
 * Office started. A saved review repair, stale base update or pending quota base recovery also needs clear ownership
 * before claim, including when the bridge is unavailable.
 */
export function inventoryStartupWait(store: Store, request: Pick<HarnessRequest, 'action' | 'key' | 'head' | 'status' | 'boardPreflightId'> &
    Partial<Pick<HarnessRequest, 'id'>>, bridge?: Pick<SessionBridge, 'firstCompleteAt'> & Partial<Pick<SessionBridge, 'forProject'>>): WorkEligibility | null {
    if (request.status !== 'queued') return null;
    if (request.action === 'reconcile-preparation' && request.head && store.state.coordination?.jobs?.some(job =>
        job.key === request.key && job.stage === 'draft' && job.status === 'blocked' && job.stoppedCard?.id === request.head) &&
        (!bridge?.firstCompleteAt || !clearHandoffOwner(store, request.key, bridge.forProject?.(store, request.key, request.id))))
        return { state: 'waiting', reason: 'Waiting for clear ownership before the draft check', owner: 'Office', nextCheckAt: null };
    const reviewRepair = stoppedReviewRepair(store, request), baseRefresh = pendingQuotaBaseRecovery(store, request) || stoppedBaseRefresh(store, request);
    if (reviewRepair || baseRefresh ? !bridge?.firstCompleteAt : bridge?.firstCompleteAt === '' && readsInventory(store, request))
        return { state: 'waiting', reason: STARTUP_WAIT_REASON, owner: 'Office', nextCheckAt: null };
    if (reviewRepair || baseRefresh) {
        const observed = bridge?.forProject?.(store, request.key, request.id);
        if (!observed?.complete || !observed.fresh || observed.ownership.status !== 'clear')
            return { state: 'waiting', reason: baseRefresh ? 'Waiting for clear ownership before continuing the saved base update' :
                'Waiting for clear candidate ownership before reconciling the saved review',
                owner: 'Office', nextCheckAt: null };
    }
    return null;
}
