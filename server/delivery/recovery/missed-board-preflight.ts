import { isDeepStrictEqual } from 'node:util';
import { assertBoardAdmissionClaim } from './board-block-history';
import { assertBlockedBoardWork } from './board-block-proof';
import { currentAssignment } from '../../workers/assignment-context';
import { Effects } from '../../store/effects';
import { digest } from '../../store/readback-evidence';
import { verifyRepairCandidate } from '../repairs/delivery-repairs';
import { priorMove } from '../stopped-card/board-write';
import { stoppedAt, stoppedCardEligible } from '../stopped-card/eligible';
import { resolveLane } from '../board/move-lane';
import { readBoardPreflightCards, readBoardPreflightPR } from './board-preflight-provider';
import { verifyConflictTarget } from './conflict-target';
import { previousBoardStatus } from './missed-board-history';
import type { BaseBoardPreflight } from '../../../src/contracts/base-board-preflight';
import type { BoardUpdate, EffectIntent, HarnessRequest, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

/** Only this operator-bound conflict can use an independently verified descendant of the PR's recorded base. */
export async function missedBoardTarget(delivery: GitHubDelivery, job: TicketJob, target: string) {
    const pr = await readBoardPreflightPR(delivery, job), { project } = delivery.store;
    const ref = await delivery.api('git/ref/heads/' + encodeURIComponent(project.target));
    if (!/^[a-f0-9]{40}$/.test(target) || ref.ref !== 'refs/heads/' + project.target ||
        ref.object?.type !== 'commit' || ref.object.sha !== target || pr.draft !== false || pr.mergeable !== false ||
        pr.base?.repo?.full_name !== project.repository) throw Error('Original conflict or selected target changed');
    await verifyConflictTarget(delivery, job, pr, target);
    return target;
}

/** No board mutations. Re-establish both surviving revisions at each handoff. */
export async function observeMissedBoard(delivery: GitHubDelivery, job: TicketJob, move: BoardUpdate, target: string) {
    await missedBoardTarget(delivery, job, target);
    const { cards, field, option } = await readBoardPreflightCards(delivery, job);
    const issue = cards.find(card => card.kind === 'Issue'), pull = cards.find(card => card.kind === 'PullRequest');
    const review = resolveLane(field, 'In review'), block = resolveLane(field, 'Block');
    const route = job.stoppedCard?.route;
    if (!issue || !pull || issue.id !== move.item || !route || route.item !== issue.id || route.source !== review.id ||
        route.block !== block.id || route.project !== field.projectId || route.field !== field.fieldId ||
        move.project !== field.projectId || move.field !== field.fieldId || move.option !== option.id)
        throw Error('The stopped issue, PR, or configured lanes changed');
    const history = [await previousBoardStatus(delivery, job, move, issue, review),
        await previousBoardStatus(delivery, job, move, pull, block)];
    if (history[0].event === history[1].event) throw Error('Both cards require distinct Status events');
    await verifyRepairCandidate(delivery.store.project, job, delivery.execute);
    await missedBoardTarget(delivery, job, target);
    return { cards: history.map(h => h.card), event: digest(history) };
}

export async function settleMissedBoard(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest, move: BoardUpdate,
    effect: EffectIntent, commits: string[], guard: () => void, ownerGuard: () => Promise<void>) {
    const { store } = delivery, selection = request.boardMiss!, card = job.stoppedCard;
    const start = Date.parse(effect.dispatchedAt);
    if (request.lane !== 'delivery' || request.boardMissSettlement || request.boardPreflightId !== selection.preflight ||
        selection.effect !== effect.id || move.uncertainEffect !== effect.id || job.baseBoardPreflight || !commits.length ||
        !card || card.phase !== 'pending' || card.humanMoved || card.stop !== stoppedAt(job) || card.stage !== 'update-base' ||
        card.repository !== store.project.repository || !stoppedCardEligible(store, job) ||
        priorMove(store, job, card, false)?.dispatchedAt || priorMove(store, job, card, true)?.dispatchedAt ||
        effect.status !== 'uncertain' || effect.receipt !== null || effect.notLandedAt || effect.freshReviewConflict ||
        !/\bHTTP 499\b/.test(effect.error) || !(Date.parse(move.at) <= start && start + 600000 <= store.clock.now().getTime()) ||
        job.boardUpdates?.at(-1) !== move)
        throw Error('An exact settled, receiptless pre-writer failure and pending issue stop are required');
    const { target } = selection;
    const first = await observeMissedBoard(delivery, job, move, target);
    guard();
    for (const commit of commits) {
        await delivery.execute('git', ['merge-base', '--is-ancestor', commit, job.head],
            { cwd: job.worktree, timeout: 10000, readOnly: true });
        guard();
    }
    await ownerGuard();
    const final = await observeMissedBoard(delivery, job, move, target);
    if (!isDeepStrictEqual(first, final)) throw Error('Previous Status revisions changed during read-back');
    await ownerGuard();
    const detail = 'Original In progress move never landed. Both cards retained. Original conflict writer queued without repeating the move.';
    store.transition('board-preflight-reconciled', job.key + ': ' + detail, () => {
        guard();
        assertBlockedBoardWork(store, job);
        const claim = currentAssignment()?.claim.id;
        assertBoardAdmissionClaim(store, job, request, claim, job.stop!.at);
        if (priorMove(store, job, card, false)?.dispatchedAt || priorMove(store, job, card, true)?.dispatchedAt ||
            !stoppedCardEligible(store, job) || !isDeepStrictEqual(store.getEffect(effect.id), effect))
            throw Error('Original board dispatch or episode changed');
        new Effects(store).notLanded(effect.id, detail + ' ' + effect.error);
        const settled = store.getEffect(effect.id)!;
        const proof: BaseBoardPreflight = {
            ...final, target, repository: store.project.repository, targetRef: store.project.target,
            key: job.key, pr: job.pr, head: job.head, branch: job.branch, worktree: job.worktree,
            project: move.project, field: move.field, option: move.option, movedItem: move.item, dispatchAt: move.at,
            stopAt: job.stop!.at, stepCount: job.steps.length, requestId: request.id,
            missed: { claim: claim!, update: move, episode: card.id, settledAt: settled.notLandedAt!, sourceError: effect.error },
        };
        request.boardMissSettlement = { effectDigest: digest(settled), proofDigest: digest(proof) };
        // Transfer this unresolved observation into its permanent disposition. Never label the attempted move verified.
        job.boardUpdates!.pop();
        job.baseBoardPreflight = proof;
        card.phase = 'released';
        request.status = 'completed';
        request.detail = detail;
        job.status = 'queued';
        job.detail = detail;
    }, 'pm', job.key);
}
