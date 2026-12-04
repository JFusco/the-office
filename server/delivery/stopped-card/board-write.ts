import { hasStatusWriteReceipt, verifyStatusWrite, writeStatusWithReceipt } from '../board/status-write-receipt';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { statusRevision } from './status-revision';
import { isDeepStrictEqual } from 'node:util';
import { setCardStatus, type Execute } from '../board/project-graphql';
import { activeEffectId, harnessEffect } from '../harness/effect';
import type { Store } from '../../store/store';
import type { BoardUpdate, TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

type Route = NonNullable<StoppedCard['route']>;
const operationKey = (card: StoppedCard, returning: boolean) => `stopped-card:${card.id}:${returning ? 'return' : 'block'}`;
export function priorMove(store: Store, job: TicketJob, card: StoppedCard, returning: boolean) {
    return store.getEffect(activeEffectId(store, `harness:${job.id}:${operationKey(card, returning)}`));
}

/** A different unsettled write needs this exact field intact for its own read-back. */
export function assertFieldSettled(store: Store, route: Pick<Route, 'project' | 'item' | 'field'>, ownId: string, provedUpdate?: BoardUpdate) {
    const uncertain = store.state.coordination?.jobs?.some(job => job.boardUpdates?.some(update =>
        update !== provedUpdate && update.item === route.item && update.field === route.field && update.status !== 'verified'));
    const effect = store.db.prepare(`SELECT 1 FROM effects WHERE id != ? AND status IN ('prepared','dispatching','uncertain')
        AND json_extract(body,'$.operation') IN ('github-project-status','lesson-issue-lane') AND json_extract(body,'$.target') IN (?, ?)
        AND COALESCE(json_extract(body,'$.payload.field'), ?) = ? LIMIT 1`).get(ownId, `${route.project}:${route.item}`, route.item, route.field, route.field);
    if (uncertain || effect) throw new Error('An earlier write to this card needs read-back before another board move');
}

/** A dispatched move reads only its original item and field, even if the board configuration changed. */
export async function writeBoard(store: Store, execute: Execute, job: TicketJob, card: StoppedCard, route: Route,
    returning: boolean, preflight: () => Promise<void>, claim?: () => string | undefined, assertEpisode?: () => void) {
    const option = returning ? route.source : route.block, key = operationKey(card, returning);
    const target = `${route.project}:${route.item}`, payload = { project: route.project, item: route.item, field: route.field, option };
    const prior = priorMove(store, job, card, returning);
    if (prior && (prior.operation !== 'github-project-status' || prior.target !== target || !isDeepStrictEqual(prior.payload, payload) ||
        prior.work.kind !== 'delivery' || prior.work.projectId !== store.project.id || prior.work.id !== job.id || prior.attemptId !== job.id ||
        prior.authorization !== 'office-harness' || !isDeepStrictEqual(prior.expectedState, { key })))
        throw new Error('The stopped card differs from its original board intent');
    const assertCurrent = () => {
        if (protectedAlertOriginal(store, job)) throw new Error('Covered original keeps its stopped card.');
    };
    if (returning && job.freshTarget?.phase === 'return-card' && job.freshTarget.card.id === card.id) {
        const id = 'harness:' + job.id + ':' + key;
        if (prior && prior.id !== id) throw new Error('The stopped card return differs from its original Effect');
        if (prior?.status === 'verified') return;
        const verify = async (receipt: unknown) => {
            const matches = hasStatusWriteReceipt(receipt, payload, id) && await verifyStatusWrite(store, execute, payload, receipt);
            assertEpisode?.();
            return matches;
        };
        const read = async () => {
            const receipt = store.getEffect(id)?.receipt;
            return await verify(receipt) ? receipt : null;
        };
        await harnessEffect(store,job,{key,originalId:id,operation:'github-project-status',target,payload,board:route.project,field:route.field,assertCurrent,claim,
            guard:async()=>{ await preflight(); assertFieldSettled(store,route,id); },
            dispatch:()=>writeStatusWithReceipt(store,execute,payload,id),
            verify,
            readBack:read});
        return;
    }
    if (prior?.status === 'verified') return;
    const read = async () => {
        const value = await statusRevision(store, execute, route.item, route.field);
        assertEpisode?.();
        return value.option === option ? { item: route.item, option, revision: value.revision } : null;
    };
    await harnessEffect(store, job, { key, operation: 'github-project-status', target, payload, board: route.project, field: route.field,
        assertCurrent,
        claim,
        guard: async () => {
            await preflight();
            assertFieldSettled(store, route, activeEffectId(store, `harness:${job.id}:${key}`));
        },
        dispatch: async () => { await setCardStatus(store, execute, route.project, route.item, route.field, option); return read(); },
        readBack: read });
}
