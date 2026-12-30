import type { BoardUpdate, HarnessRequest, TicketJob } from '../../src/shared';
import { hasOrdinaryLaneWrite } from '../delivery/board/base-preflight-status';
import { boardAttemptId, verifiedBoardAttemptId } from '../delivery/recovery/board-preflight';
import { resumedBoardOperation, siblingBoardPreflight } from '../delivery/recovery/board-preflight-sibling';
import type { Store } from '../store/store';

function firstMove(store: Store, job: TicketJob, moves: BoardUpdate[], id: string) {
    if (!moves.length || job.steps.some(step => step.stage === 'update-base')) return false;
    // A first read can cover both cards. A later move of just one card has its own admission.
    if (moves.length > 1 && boardAttemptId(job, moves) === id) return true;
    return moves.some(move => {
        if (!hasOrdinaryLaneWrite(job, move)) return boardAttemptId(job, [move]) === id;
        return verifiedBoardAttemptId(job, move) === id && store.getEffect(move.uncertainEffect!)?.status === 'verified';
    });
}

function siblingMove(store: Store, job: TicketJob, move: BoardUpdate, id: string) {
    try {
        const sibling = siblingBoardPreflight(store, job, [move]);
        return !!sibling && boardAttemptId(job, [move], sibling) === id && store.getEffect(sibling.id)?.status === 'verified';
    } catch {
        return false; // An intervening writer invalidates the earlier operation.
    }
}

/** The request is bound to this visit. Its read-back proves a board operation only. */
export function verifiedPreflightMove(store: Store, job: TicketJob, requests: HarnessRequest[]) {
    if (job.stage !== 'update-base' || job.status !== 'queued' || !job.head || !job.stop) return false;
    const proof = job.baseBoardPreflight;
    // The second card may stop on the same clock tick. Its own Effect supersedes the earlier card's request.
    const sibling = proof && job.boardUpdates?.some(move => move.head === job.head && move.stage === job.stage &&
        move.uncertainEffect?.startsWith('harness:' + job.id + ':' + resumedBoardOperation(proof) + ':lane:'));
    const matching = requests.filter(request => request.status === 'completed' && request.action === 'reconcile-base-update' &&
        request.head === job.head && request.key === job.key && request.boardPreflightId && !(sibling && request.id === proof?.requestId));
    const id = matching[0]?.boardPreflightId;
    if (!id || matching.length !== 1) return false;
    const moves = job.boardUpdates?.filter(move => move.status === 'verified' && move.stage === job.stage &&
        move.head === job.head && move.target.trim().toLowerCase() === 'in progress') ?? [];
    if (!proof) return firstMove(store, job, moves, id);
    if (proof.missed || proof.acceptedHead || proof.head !== job.head || proof.stepCount !== job.steps.length ||
        proof.repository !== store.project.repository || proof.key !== job.key || proof.pr !== job.pr ||
        proof.branch !== job.branch || proof.worktree !== job.worktree) return false;
    if (proof.requestId !== matching[0].id)
        return moves.some(move => siblingMove(store, job, move, id));
    return proof.stopAt === job.stop.at && moves.some(move => move.at === proof.dispatchAt && move.project === proof.project &&
        move.field === proof.field && move.item === proof.movedItem && move.option === proof.option &&
        id === verifiedBoardAttemptId(job, move));
}
