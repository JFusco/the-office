import { isDeepStrictEqual } from 'node:util';
import type { BasePreflightRead, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { LaneOperation } from '../board/lane-effect';
import { basePreflightLaneId } from '../board/base-preflight-status';
import { registeredStatusEffect } from '../board/read-status-effect';
import { hasStatusWriteReceipt } from '../board/status-write-receipt';
import { readBoardPreflightCards, readBoardPreflightRevisions } from '../recovery/board-preflight-provider';
import { statusRevision } from '../stopped-card/status-revision';

export const basePreflightLane = (claim: string): LaneOperation =>
    ({ id: basePreflightLaneId(claim), retainIntent: true, captureStatusReceipt: true });

/** A board row that only observed an existing lane is not evidence of a settled write. */
export function settledBasePreflightWrite(store: Store, job: TicketJob, claim: string, item: string) {
    const moves = job.boardUpdates?.filter(update => update.stage === 'update-base' && update.head === job.head &&
        update.item === item && update.target.trim().toLowerCase() === 'in progress' && update.status === 'verified' &&
        !update.readBack && update.uncertainEffect?.startsWith(`harness:${job.id}:${basePreflightLaneId(claim)}:lane:`));
    if (moves?.length !== 1) return;
    const { project, field, option, uncertainEffect, at: updateAt } = moves[0];
    const target = { project, field, item, option };
    try {
        const operation = basePreflightLaneId(claim);
        const effect = registeredStatusEffect(store, job, operation, target, 'In progress');
        if (effect && effect.id === uncertainEffect && effect.status === 'verified' && effect.verifiedAt &&
            hasStatusWriteReceipt(effect.receipt, target, effect.id))
            return { ...target, operation, effect: effect.id, updateAt, revision: effect.receipt.revision };
    }
    catch { /* Changed or ambiguous Effect is not a settled move for this retry. */ }
}

/** The retry keeps the settled issue card read-only and binds any first PR card dispatch to its observed revision. */
export async function resumeBasePreflightBoard(delivery: GitHubDelivery, job: TicketJob, proof: BasePreflightRead) {
    const { store, execute } = delivery, settled = proof.settledBoard!, sibling = proof.item!;
    const read = async () => {
        const board = await readBoardPreflightCards(delivery, job);
        const { field, option, cards } = board;
        if (field.projectId !== settled.project || field.fieldId !== settled.field || option.id !== settled.option ||
            cards.length !== 2 || !cards.some(card => card.kind === 'Issue' && card.id === settled.item) ||
            !cards.some(card => card.kind === 'PullRequest' && card.id === sibling))
            throw new Error('Base-update board card, field or lane changed');
        const current = await readBoardPreflightRevisions(delivery, board);
        const issue = current.find(card => card.item === settled.item);
        if (issue?.option !== settled.option || issue.revision !== settled.revision)
            throw new Error('The settled issue card Status revision changed; preserve its current lane');
        return current.find(card => card.item === sibling)!;
    };
    const atReentry = await read();
    let before: typeof atReentry | undefined;
    const priorOperation = basePreflightLane(proof.claim);
    const siblingTarget = { project: settled.project, field: settled.field, option: settled.option, item: sibling };
    if (registeredStatusEffect(store, job, priorOperation.id, siblingTarget, 'In progress'))
        throw new Error('The original PR card write requires reconciliation');
    const verify = async (final: boolean) => {
        if (!before) throw new Error('The original PR card requires a claimed Status read before dispatch');
        const current = await read();
        let expected = before;
        if (final && before.option !== settled.option) {
            const effect = registeredStatusEffect(store, job, priorOperation.id, siblingTarget, 'In progress');
            if (effect?.status !== 'verified' || !hasStatusWriteReceipt(effect.receipt, siblingTarget, effect.id))
                throw new Error('The PR card move needs its own verified Status receipt');
            expected = { item: sibling, option: effect.receipt.option, revision: effect.receipt.revision };
        }
        if (!isDeepStrictEqual(current, expected))
            throw new Error('The PR card Status revision changed');
    };
    const operation: LaneOperation = {
        ...priorOperation,
        settledCard: settled.item,
        boundCard: siblingTarget,
        async readCardStatus(card, _cards, field, readOption) {
            if (card.id !== sibling) return readOption();
            const current = await statusRevision(store, execute, sibling, field.fieldId);
            if (current.option !== atReentry.option || current.revision !== atReentry.revision)
                throw new Error('The PR card Status revision changed');
            before = { item: sibling, option: atReentry.option, revision: current.revision };
            return before.option;
        },
        beforeCardWrite: async item => {
            if (item !== sibling) throw new Error('This retry can only move its original PR card');
            await verify(false);
        },
    };
    return { operation, verifyWorker: () => verify(true) };
}

export type BasePreflightBoardRetry = Awaited<ReturnType<typeof resumeBasePreflightBoard>>;
