import { isDeepStrictEqual } from 'node:util';
import { boardPreflightEvent } from './board-preflight-event';
import { verifyRepairCandidate } from '../repairs/delivery-repairs';
import { readBoardPreflightCards, readBoardPreflightPR, readBoardPreflightRevisions, readBoardPreflightTarget } from './board-preflight-provider';
import type { BaseBoardPreflight } from '../../../src/contracts/base-board-preflight';
import type { BoardUpdate, TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

type Move = Pick<BoardUpdate, 'at' | 'project' | 'field' | 'item' | 'option'>;

export async function observeBaseBoardPreflight(delivery: GitHubDelivery, job: TicketJob, move: Move, stopAt: string) {
    const head = () => readBoardPreflightPR(delivery, job).then(pr => readBoardPreflightTarget(delivery, pr));
    const target = await head();
    const board = await readBoardPreflightCards(delivery, job);
    const card = board.cards.find(card => card.id === move.item);
    if (move.project !== board.field.projectId || move.field !== board.field.fieldId || move.option !== board.option.id || !card)
        throw new Error('Original board item, project, field or intended lane changed');
    const cards = await readBoardPreflightRevisions(delivery, board);
    const observed = cards.find(value => value.item === move.item)!;
    if (observed.option !== move.option) throw new Error('Original board transition remains uncertain at a different option');
    const event = await boardPreflightEvent(delivery, card, move, stopAt, board.option.name, observed.revision);
    if (target !== await head()) throw new Error('The base-update target head changed during the board read');
    await verifyRepairCandidate(delivery.store.project, job, delivery.execute);
    return { target, cards, event };
}

export async function proveBaseBoardPreflight(delivery: GitHubDelivery, job: TicketJob, move: BoardUpdate, stopAt: string,
    requestId: string, commits: string[], ownerGuard: () => Promise<void>, assertCurrent: () => void): Promise<BaseBoardPreflight> {
    const first = await observeBaseBoardPreflight(delivery, job, move, stopAt);
    assertCurrent();
    for (const commit of commits) {
        await delivery.execute('git', ['merge-base', '--is-ancestor', commit, job.head], { cwd: job.worktree, readOnly: true, timeout: 10000 });
        assertCurrent();
    }
    const dispatchSecond = Math.floor(Date.parse(move.at) / 1000);
    if (first.cards.some(card => card.item !== move.item &&
        Math.floor(Date.parse(JSON.parse(card.revision)[1]) / 1000) >= dispatchSecond))
        throw new Error('The original sibling card was changed after the stopped board dispatch');
    await ownerGuard();
    const final = await observeBaseBoardPreflight(delivery, job, move, stopAt);
    assertCurrent();
    if (!isDeepStrictEqual(first, final)) throw new Error('Original target head or board Status revision changed during read-back');
    const { repository, target: targetRef } = delivery.store.project;
    const { key, pr, branch, worktree, head } = job;
    return { ...final, repository, key, pr, branch, worktree, head, targetRef,
        project: move.project, field: move.field, option: move.option, movedItem: move.item,
        dispatchAt: move.at, stopAt, stepCount: job.steps.length, requestId };
}
