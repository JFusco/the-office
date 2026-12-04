import type { BoardUpdate, TicketJob } from '../../../src/shared';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import type { Store } from '../../store/store';
import { registeredStatusEffect } from './read-status-effect';
import { hasStatusWriteReceipt, verifyStatusWrite } from './status-write-receipt';
import { CARD_STATUS_QUERY, cardFieldValuesFrom, projectGraphql, type Execute } from './project-graphql';

const prefix = 'base-preflight:';
export const basePreflightLaneId = (claim: string) => prefix + claim;
export const hasOrdinaryLaneWrite = (job: Pick<TicketJob, 'id'>, update: BoardUpdate) =>
    update.uncertainEffect?.startsWith(`harness:${job.id}:${prefix}`) === true;

export function ordinaryLaneWrite(store: Store, job: TicketJob, update: BoardUpdate) {
    const id = update.uncertainEffect, suffix = ':lane:' + update.item;
    const jobPrefix = `harness:${job.id}:`, operationStart = jobPrefix + prefix;
    if (!id?.startsWith(operationStart)) return;
    const itemStart = id.lastIndexOf(suffix);
    const operation = id.slice(jobPrefix.length, itemStart);
    const claim = id.slice(operationStart.length, itemStart);
    const { project, item, field, option } = update;
    const target = { project, item, field, option };
    const effect = registeredStatusEffect(store, { ...job, head: update.head }, operation, target, 'In progress');
    if (!claim || itemStart < operationStart.length || !effect || effect.id !== id ||
        update.stage !== 'update-base' || update.target.trim().toLowerCase() !== 'in progress' || update.readBack)
        throw new Error('The original base-update board write needs read-back on its saved card');
    return { effect, claim, target };
}

/** Settle the original Effect by read-back. An option-only receipt grants no post-write retry proof. */
export async function reconcileOrdinaryLaneWrite(store: Store, execute: Execute, job: TicketJob, update: BoardUpdate,
    guard: () => void | Promise<void> = () => {}) {
    const saved = ordinaryLaneWrite(store, job, update);
    if (!saved) return false;
    const { effect, target } = saved, { item, field, option } = target;
    const { id, receipt } = effect;
    const read = async () => {
        await guard();
        if (hasStatusWriteReceipt(receipt, target, id)) {
            const verified = await verifyStatusWrite(store, execute, target, receipt);
            await guard();
            return { verified, receipt, requireUnchangedIntent: true };
        }
        const data = await projectGraphql(store, execute, CARD_STATUS_QUERY, { item });
        const { matches, unidentified } = cardFieldValuesFrom(data, item, field);
        await guard();
        return { verified: !unidentified && matches.length === 1 && matches[0].optionId === option,
            receipt: { item, option }, requireUnchangedIntent: true };
    };
    const verified = effect.status === 'verified' ? (await read()).verified : await reconcileGitHubWrite(store, id, read);
    if (!verified) throw new Error('Previous base-update board transition remains uncertain; it will not be resent');
    return true;
}
