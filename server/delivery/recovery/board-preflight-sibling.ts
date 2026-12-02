import { isDeepStrictEqual } from 'node:util';
import { laneEffectKey } from '../board/lane-effect';
import { activeEffectId } from '../harness/effect';
import { hasStatusWriteReceipt } from '../board/status-write-receipt';
import { readStatusEffect } from '../board/read-status-effect';
import { assertNoBoardPreflightWriter } from './board-preflight-history';
import { observeBaseBoardPreflight } from './board-preflight-proof';
import type { BaseBoardPreflight } from '../../../src/contracts/base-board-preflight';
import type { BoardUpdate, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { GitHubDelivery } from '../pipeline/github-delivery';

export const resumedBoardOperation = (proof: BaseBoardPreflight) => `base-board-preflight:${proof.requestId}`;

export function remainingBoardCard(proof: BaseBoardPreflight) {
    const card = proof.cards.find(card => card.item !== proof.movedItem && card.option !== proof.option);
    return card && { item: card.item, project: proof.project, field: proof.field, option: proof.option };
}

/** An interrupted sibling move is eligible only with its own correlated mutation reply still saved. */
export function siblingBoardPreflight(store: Store, job: TicketJob, pending: BoardUpdate[]) {
    const proof = job.baseBoardPreflight;
    if (!proof || proof.acceptedHead || proof.head !== job.head || proof.stepCount !== job.steps.length || pending.length !== 1) return;
    const target = remainingBoardCard(proof);
    if (!target) return;
    const operation = resumedBoardOperation(proof), key = laneEffectKey({ id: operation }, target.item);
    const id = activeEffectId(store, `harness:${job.id}:${key}`), effect = store.getEffect(id);
    const move = pending[0];
    if (!effect?.dispatchedAt || !['dispatching', 'uncertain', 'verified'].includes(effect.status) ||
        !hasStatusWriteReceipt(effect.receipt, target, id) || move.readBack || move.uncertainEffect && move.uncertainEffect !== id ||
        move.stage !== 'update-base' || move.head !== job.head || move.item !== target.item ||
        move.project !== target.project || move.field !== target.field || move.option !== target.option)
        return;
    assertNoBoardPreflightWriter(store, job, proof.dispatchAt);
    return { id, operation, proof, target, revision: effect.receipt.revision };
}

export async function reconcileSiblingBoardPreflight(delivery: GitHubDelivery, job: TicketJob,
    sibling: NonNullable<ReturnType<typeof siblingBoardPreflight>>, ownerGuard: () => Promise<void>, assertCurrent: () => void) {
    const { proof, target } = sibling;
    const original = { project: proof.project, item: proof.movedItem, field: proof.field, option: proof.option, at: proof.dispatchAt };
    const expected = proof.cards.map(card => card.item === target.item
        ? { item: card.item, option: target.option, revision: sibling.revision } : card);
    const verify = async () => {
        await ownerGuard();
        const current = await observeBaseBoardPreflight(delivery, job, original, proof.stopAt);
        assertCurrent();
        if (current.target !== proof.target || current.event !== proof.event || !isDeepStrictEqual(current.cards, expected))
            throw new Error('The recovered board Status revision or target changed during sibling read-back');
    };
    await verify();
    if (!await readStatusEffect(delivery.store, job, sibling.operation, target, delivery.execute, verify, 'In progress'))
        throw new Error('The original sibling board Effect is unavailable');
    await verify();
}
