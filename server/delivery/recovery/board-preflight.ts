import { settleMissedBoard } from './missed-board-preflight';
import { assertBoardAdmissionClaim, blockedBoardHistory, blockedBoardId } from './board-block-history';
import { assertBlockedBoardWork, blockedOwnerRefusal, proveBlockedBoard } from './board-block-proof';
import { holdReason } from '../../office/project-holds';
import { deliveryInputSha256 } from '../../github/github-context';
import { digest } from '../../store/readback-evidence';
import { currentAssignment } from '../../workers/assignment-context';
import { harnessDelivers } from '../harness/scope';
import { hasOrdinaryLaneWrite, ordinaryLaneWrite, reconcileOrdinaryLaneWrite } from '../board/base-preflight-status';
import { retiredStageClaim } from '../harness/retired-stage-claim';
import { cardStatus } from '../board/project-graphql';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { boardPreflightHistory } from './board-preflight-history';
import { proveBaseBoardPreflight } from './board-preflight-proof';
import { reconcileSiblingBoardPreflight, siblingBoardPreflight } from './board-preflight-sibling';
import { readBoardPreflightCards, readBoardPreflightPR, requireBoardPreflightOwner, type BoardPreflightOwnership } from './board-preflight-provider';
import type { Store } from '../../store/store';
import type { BaseBoardPreflight } from '../../../src/contracts/base-board-preflight';
import { workKey, type BoardUpdate, type HarnessRequest, type TicketJob } from '../../../src/shared';

const boardStop = (job: TicketJob) => job.stage === 'update-base' && job.status === 'blocked' &&
    (/^Error: Board transition needs read-back:/.test(job.detail) || job.stop?.kind === 'uncertain-effect' &&
        job.boardUpdates?.some(update => update.status === 'uncertain' && hasOrdinaryLaneWrite(job, update)));
const stoppedContinuation = (job: TicketJob) => job.stage === 'update-base' && ['blocked', 'interrupted'].includes(job.status) &&
    job.baseBoardPreflight && !job.baseBoardPreflight.acceptedHead;

const boardMoves = (job: TicketJob) => job.boardUpdates?.filter(update => update.status !== 'verified') || [];

export function boardAttemptId(job: TicketJob, pending: BoardUpdate[], sibling?: { id: string; revision: string }, savedStop?: { effect?: string }) {
    const moves = pending.map(({ project, item, field, option, head, at }) => ({ project, item, field, option, head, at }));
    const identity = sibling ? { moves, effect: sibling.id, revision: sibling.revision }
        : savedStop ? { moves, effect: savedStop.effect, stop: job.stop, stepCount: job.steps.length } : moves;
    return `board-preflight:${job.id}:${digest(identity)}`;
}

/** Read the identity of the recorded move without applying the admission controls. */
export function observedBoardAttemptId(store: Store, job: TicketJob) {
    const pending = boardMoves(job);
    if (!pending.length) return;
    try {
        const sibling = stoppedContinuation(job) ? siblingBoardPreflight(store, job, pending) : undefined;
        const effect = pending.length === 1 && hasOrdinaryLaneWrite(job, pending[0]) ? pending[0].uncertainEffect : undefined;
        const savedStop = effect || job.steps.some(step => step.stage === 'update-base') ? { effect } : undefined;
        return boardAttemptId(job, pending, sibling, savedStop);
    }
    catch { return undefined; }
}

// A later preflight proof is saved only for the single move with retained base-update history.
export function verifiedBoardAttemptId(job: TicketJob, move: BoardUpdate) {
    return boardAttemptId(job, [move], undefined, { effect: move.uncertainEffect });
}

function originalBoardPreflight(store: Store, job: TicketJob) {
    if (!harnessDelivers(store, job) || store.state.paused || store.state.draining || !store.state.coordination?.enabled || holdReason(store.project, job.key) || holdReason(store.project, `GH-${job.pr}`) ||
        !(boardStop(job) || stoppedContinuation(job)) || !job.pr || !/^[a-f0-9]{40}$/.test(job.head) || !job.branch || !job.worktree || job.parked ||
        job.mergeAttempt || job.mergeCommit || job.mergeIntentId || job.mergeApprovalRequired || job.prerequisites?.length ||
        job.steps.some(step => hasUncertainEffects(step.stage, step.result)))
        throw new Error('Original board preflight job, controls or saved effects are no longer eligible');
    if (store.state.workLog?.some(work => work.requestId === job.id && ['running', 'stopping'].includes(work.status)) ||
        store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id))
        throw new Error('A writer or delivery claim is active on the original board preflight job');
    const pending = boardMoves(job);
    const blockId = blockedBoardId(job);
    if (blockId && job.baseBoardPreflight?.blockedContinuation) throw new Error('The original pre-writer continuation was already spent');
    const block = blockId ? blockedBoardHistory(store, job, 'blocked') : undefined;
    if (block) assertBlockedBoardWork(store, job);
    const sibling = stoppedContinuation(job) ? siblingBoardPreflight(store, job, pending) : undefined;
    const ordinary = !block && !sibling && pending.length === 1 ? ordinaryLaneWrite(store, job, pending[0]) : undefined;
    if (ordinary) {
        const binding = job.retry?.binding;
        const claim = retiredStageClaim(store, job, 'update-base',
            binding?.mode === 'base-preflight' && binding.preflight?.claim === ordinary.claim ? binding.claim : ordinary.claim);
        const sent = Date.parse(ordinary.effect.dispatchedAt), stopped = Date.parse(job.stop?.at ?? '');
        if (job.stop?.kind !== 'uncertain-effect' ||
            !(Date.parse(claim.claimedAt) <= sent && sent <= stopped && stopped <= Date.parse(claim.endedAt)) ||
            store.state.workLog?.some(work => work.claimId === claim.id))
            throw new Error('The ordinary board Effect requires its retired pre-writer delivery claim');
    }
    if (!block && !sibling && (!boardStop(job) || !pending.length || pending.some(update => update.status !== 'uncertain' || update.stage !== 'update-base' || update.head !== job.head ||
        update.target.trim().toLowerCase() !== 'in progress' || update.uncertainEffect && update.uncertainEffect !== ordinary?.effect.id ||
        update.readBack || !Number.isFinite(Date.parse(update.at)))))
        throw new Error('The exact original uncertain board attempt is unavailable');
    const effects = (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[]).map(row => JSON.parse(row.body));
    if (effects.some(effect => effect.id !== sibling?.id && effect.id !== ordinary?.effect.id &&
        effect.status !== 'verified' && !(effect.status === 'rejected' && !effect.dispatchedAt)))
        throw new Error('An original external Effect remains unsettled');
    const commits = block || sibling ? [] : boardPreflightHistory(store, job, pending);
    const savedStop = ordinary || commits.length ? { effect: ordinary?.effect.id } : undefined;
    return { id: blockId ?? boardAttemptId(job, pending, sibling, savedStop), head: job.head, pending, commits, sibling, ordinary, block };
}

/** The original board stop can be read before the writer for that particular base update. */
export function boardPreflightCandidate(store: Store, job: TicketJob): { id: string; head: string } | undefined {
    try {
        const { id, head } = originalBoardPreflight(store, job);
        return { id, head };
    }
    catch { return undefined; }
}

/** Settle the original landed transitions by read-back, then queue the same update-base stage. */
export async function reconcileBoardPreflight(delivery: GitHubDelivery, request: HarnessRequest, ownership: BoardPreflightOwnership,
    currentOwner?: () => Awaited<ReturnType<BoardPreflightOwnership>>): Promise<boolean> {
    const { store } = delivery, jobs = delivery.jobs.filter(job => job.key === request.key && job.status !== 'cancelled'), [job] = jobs;
    if (request.status === 'completed') return false;
    if (!request.boardPreflightId && (!job || !(boardStop(job) || stoppedContinuation(job)) || request.head && !/^[a-f0-9]{40}$/.test(request.head))) return false;
    if (!job || jobs.length !== 1) throw new Error('Unique original board-preflight job is required');
    const admission = originalBoardPreflight(store, job);
    if (request.head !== admission.head) throw new Error('Original board-preflight head lease is required');
    if (request.boardPreflightId ? request.boardPreflightId !== admission.id :
        !!admission.block || !!admission.sibling || !!admission.ordinary || admission.commits.length > 0 || admission.pending.some(move => !(Date.parse(move.at) <= Date.parse(request.requestedAt))))
        throw new Error('Original board-preflight attempt changed or lacks an exact request binding');
    const registered = store.state.coordination?.requests?.find(current => current.id === request.id), claim = currentAssignment()?.claim;
    if (!registered || registered !== request || registered.status !== 'working' || registered.action !== 'reconcile-base-update' ||
        !claim || claim.status !== 'running' || claim.work.projectId !== store.project.id || claim.work.kind !== 'reconciliation' ||
        claim.work.id !== request.id || claim.stage !== registered.action)
        throw new Error('Original working board-preflight request and running reconciliation claim are required');
    const boundRequestCurrent = () => !admission.block || registered.lane === 'delivery' && currentAssignment()?.lane === 'delivery' &&
        claim.lane === 'delivery' && store.state.coordination?.requests?.filter(r => r.boardPreflightId === admission.id).length === 1;
    const requestJson = JSON.stringify(registered), claimJson = JSON.stringify(claim);
    const saved = JSON.stringify(job), project = JSON.stringify(store.project), inputs = deliveryInputSha256(store, job.key);
    const { pending, commits, sibling, ordinary } = admission;
    const assertCurrent = () => {
        if (!boundRequestCurrent() || store.state.coordination?.requests?.find(current => current.id === request.id) !== registered || JSON.stringify(registered) !== requestJson ||
            currentAssignment()?.claim !== claim || JSON.stringify(claim) !== claimJson || !store.activeClaims().some(current => current.id === claim.id && JSON.stringify(current) === claimJson))
            throw new Error('Original board-preflight request or reconciliation claim changed');
        if (delivery.jobs.filter(candidate => candidate.id === job.id).length !== 1 || delivery.jobs.find(candidate => candidate.id === job.id) !== job ||
            JSON.stringify(job) !== saved || JSON.stringify(store.project) !== project || deliveryInputSha256(store, job.key) !== inputs ||
            boardPreflightCandidate(store, job)?.id !== admission.id) throw new Error('Original pre-worker board attempt, identity or controls changed');
    };
    const ownerGuard = async () => {
        await requireBoardPreflightOwner(delivery, job, ownership);
        assertCurrent();
    };
    assertCurrent(); await ownerGuard();
    if (request.boardMiss) {
        if (!ordinary || currentAssignment()?.lane !== 'delivery' || claim.lane !== 'delivery')
            throw Error('Only the original ordinary board move is eligible for operator settlement');
        await settleMissedBoard(delivery, job, request, pending[0], ordinary.effect, commits, assertCurrent, ownerGuard);
        return true;
    }
    let proof: BaseBoardPreflight | undefined;
    const blocked = admission.block ? await proveBlockedBoard(delivery, job, 'blocked', ownership, assertCurrent) : undefined;
    if (blocked) {
        const repeat = await proveBlockedBoard(delivery, job, 'blocked', ownership, assertCurrent);
        if (JSON.stringify(repeat) !== JSON.stringify(blocked)) throw new Error('Original stopped board evidence changed during read-back');
    } else if (sibling) await reconcileSiblingBoardPreflight(delivery, job, sibling, ownerGuard, assertCurrent);
    else if (commits.length) proof = await proveBaseBoardPreflight(delivery, job, pending[0], job.stop!.at, request.id, commits, ownerGuard, assertCurrent);
    else await readFirstBoardPreflight(delivery, job, pending, ownerGuard, assertCurrent);
    if (ordinary) {
        await ownerGuard();
        if (!await reconcileOrdinaryLaneWrite(store, delivery.execute, job, pending[0], assertCurrent))
            throw new Error('The original base-update board Effect is unavailable');
    }
    const detail = blocked ? 'Morgan verified the original ownership stop. The stopped-card claim must prove its return before the original update-base writer.' : 'Original In progress board transition read back before this update-base writer started. Same stage queued with prior evidence and repair budget retained.';
    store.transition('board-preflight-reconciled', `${job.key}: ${detail}`, () => {
        assertCurrent();
        if (blocked) {
            assertBoardAdmissionClaim(store, job, request, claim.id, blocked.stop.at);
            const refusal = blockedOwnerRefusal(store, job, currentOwner?.());
            if (refusal) throw new Error(refusal);
        }
        for (const update of pending) {
            update.status = 'verified';
            update.detail = `Original board transition verified by read-back; no mutation repeated. Prior failure retained: ${update.detail}`;
        }
        if (proof) job.baseBoardPreflight = proof;
        if (blocked) {
            request.boardBlockAdmission = {
                job: job.id, episode: job.stoppedCard!.id, original: job.baseBoardPreflight!.requestId, claim: claim.id,
                pr: job.pr, branch: job.branch, worktree: job.worktree, stepCount: job.steps.length,
                dispatchAt: job.baseBoardPreflight!.dispatchAt, stop: structuredClone(blocked.stop), detail: blocked.detail,
            };
            job.baseBoardPreflight!.blockedContinuation = {
                id: admission.id, request: request.id, claim: blocked.claim, episode: job.stoppedCard!.id,
                stop: structuredClone(blocked.stop), detail: blocked.detail, history: blocked.history,
                blockEffect: blocked.block.id, siblingEffect: blocked.sibling.id, blockEvent: blocked.blockEvent,
            };
        }
        job.status = 'queued';
        job.detail = detail;
        request.status = 'completed';
        request.detail = detail;
    }, 'pm', job.key);
    return true;
}

async function readFirstBoardPreflight(delivery: GitHubDelivery, job: TicketJob, pending: NonNullable<TicketJob['boardUpdates']>,
    ownerGuard: () => Promise<void>, assertCurrent: () => void) {
    const { store, execute } = delivery;
    const providerGuard = async () => { await readBoardPreflightPR(delivery, job); assertCurrent(); };
    await providerGuard();
    const { field, option: progress, cards } = await readBoardPreflightCards(delivery, job);
    assertCurrent();
    const readBack = async () => {
        const issueCard = cards.find(card => card.kind === 'Issue')!;
        const issueStatus = await cardStatus(store, execute, issueCard.id, field.fieldId); assertCurrent();
        const issueLane = field.options.find(option => option.id === issueStatus)?.name.trim().toLowerCase();
        if (!issueLane || !['ready', 'in progress', 'in review'].includes(issueLane))
            throw new Error('Original issue card is in a human or unknown lane');
        for (const update of pending) {
            if (update.project !== field.projectId || update.field !== field.fieldId || update.option !== progress.id || !cards.some(card => card.id === update.item))
                throw new Error('Original board item, project, field or intended lane changed');
            const current = await cardStatus(store, execute, update.item, update.field); assertCurrent();
            if (current !== update.option) throw new Error('Original board transition remains uncertain; it will not be resent');
        }
    };
    await readBack(); await providerGuard(); await ownerGuard(); await readBack();
}
