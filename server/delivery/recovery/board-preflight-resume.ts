import { requireMissedProof, verifyMissedBoard } from './missed-board-settlement';
import { assertBoardContinuation } from './board-block-history';
import { blockedOwnerRefusal, proveBlockedBoard } from './board-block-proof';
import { currentAssignment } from '../../workers/assignment-context';
import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../harness/effect';
import { laneEffectKey, type LaneOperation } from '../board/lane-effect';
import { hasStatusWriteReceipt } from '../board/status-write-receipt';
import { statusRevision } from '../stopped-card/status-revision';
import { deliveryInputSha256 } from '../../github/github-context';
import { assertNoBoardPreflightWriter } from './board-preflight-history';
import { remainingBoardCard, resumedBoardOperation } from './board-preflight-sibling';
import { observeBaseBoardPreflight } from './board-preflight-proof';
import { requireBoardPreflightOwner } from './board-preflight-provider';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** Keep a read-back bound through ordinary lane processing and the handoff to the one source writer. */
export function resumedBoardPreflight(delivery: GitHubDelivery, job: TicketJob, guard: () => void) {
    const { store } = delivery, saved = job.baseBoardPreflight;
    const admitted = assertBoardContinuation(store, job);
    requireMissedProof(store, job);
    if (!saved || saved.acceptedHead || job.stage !== 'update-base') return;
    const receipt = structuredClone(saved);
    const inputs = deliveryInputSha256(store, job.key);
    const assertCurrent = () => {
        guard();
        if (!isDeepStrictEqual(job.baseBoardPreflight, receipt) || job.stage !== 'update-base' || job.steps.length !== receipt.stepCount ||
            job.key !== receipt.key || job.pr !== receipt.pr || job.branch !== receipt.branch || job.worktree !== receipt.worktree ||
            job.head !== receipt.head || store.project.repository !== receipt.repository || store.project.target !== receipt.targetRef ||
            deliveryInputSha256(store, job.key) !== inputs)
            throw new Error('The recovered board preflight evidence changed');
        assertNoBoardPreflightWriter(store, job, receipt.dispatchAt);
    };
    const move = { project: receipt.project, item: receipt.movedItem, field: receipt.field, option: receipt.option, at: receipt.dispatchAt };
    const operation: LaneOperation = {
        id: resumedBoardOperation(receipt),
        boundCard: remainingBoardCard(receipt),
        settledCard: receipt.movedItem,
        ...(receipt.blockedContinuation ? { settledCards: receipt.cards.map(card => card.item) } : {}),
        beforeCardWrite: async item => {
            if (item !== operation.boundCard?.item) throw new Error('A recovered or unbound board card cannot be moved again');
            await verify();
            const expected = receipt.cards.find(card => card.item === item);
            const current = await statusRevision(store, delivery.execute, item, receipt.field);
            assertCurrent();
            if (current.option !== expected?.option || current.revision !== expected?.revision)
                throw new Error('The sibling card Status revision changed before dispatch');
        },
    };
    function expectedCards() {
        const target = operation.boundCard;
        if (!target) return receipt.cards;
        const id = activeEffectId(store, `harness:${job.id}:${laneEffectKey(operation, target.item)}`);
        const effect = store.getEffect(id);
        if (!effect || effect.status === 'prepared') return receipt.cards;
        if (effect.status !== 'verified' || !hasStatusWriteReceipt(effect.receipt, target, id))
            throw new Error('The remaining card move needs its own verified Status receipt');
        const { revision } = effect.receipt;
        return receipt.cards.map(card => card.item === target.item ? { item: card.item, option: target.option, revision } : card);
    }
    async function verify(final = false) {
        assertCurrent();
        if (receipt.missed) return verifyMissedBoard(delivery, job, assertCurrent, final);
        const inventory = delivery.sessionBridge;
        if (receipt.blockedContinuation) {
            if (job.stoppedCard?.phase !== 'released') throw new Error('The stopped-card return is incomplete');
            await proveBlockedBoard(delivery, job, 'returned', async () => {
                await inventory?.refresh();
                return inventory?.forProject(store, job.key);
            }, assertCurrent);
            assertCurrent();
            if (final) store.transaction(() => {
                assertCurrent();
                if (!admitted || assertBoardContinuation(store, job) !== admitted)
                    throw new Error('The original admission changed before writer reservation');
                const refusal = blockedOwnerRefusal(store, job, inventory?.forProject(store, job.key));
                if (refusal) throw new Error(refusal);
                const claim = currentAssignment()?.claim;
                if (!claim || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.stage !== 'update-base')
                    throw new Error('The original writer requires its running update-base claim');
                admitted.boardBlockWriterClaim = claim.id;
                saved!.blockedContinuation!.writerClaim = claim.id;
                store.save();
            });
            return;
        }
        await requireBoardPreflightOwner(delivery, job, async () => {
            await inventory?.refresh();
            return inventory?.forProject(store, job.key);
        });
        assertCurrent();
        const current = await observeBaseBoardPreflight(delivery, job, move, receipt.stopAt);
        assertCurrent();
        if (current.target !== receipt.target) throw new Error('The recovered base-update target head changed');
        if (current.event !== receipt.event || !isDeepStrictEqual(current.cards, expectedCards()))
            throw new Error('The recovered board Status revision or card coverage changed');
        if (final && current.cards.some(card => card.option !== receipt.option))
            throw new Error('The original board preflight is incomplete');
        await requireBoardPreflightOwner(delivery, job, async () => inventory?.forProject(store, job.key));
        assertCurrent();
    }
    return { operation, target: receipt.target, verify, preserveCards: !!receipt.missed };
}
