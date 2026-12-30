import { linkRepairPending } from '../repairs/bot-redo/link-wait';
import { assertCheckoutSession, type CurrentOwner } from '../candidate/checkout-ownership';
import { restoredLinkCard } from './eligible';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { statusRevision } from './status-revision';
import { isDeepStrictEqual } from 'node:util';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import { setCardStatus, type Execute } from '../board/project-graphql';
import { activeEffectId, harnessEffect } from '../harness/effect';
import { protectedPlanning } from '../pipeline/planning-reroute';
import type { Store } from '../../store/store';
import type { BoardUpdate, EffectIntent, TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';

type Route = NonNullable<StoppedCard['route']>;
const operationKey = (card: StoppedCard, returning: boolean) => `stopped-card:${card.id}:${returning ? 'return' : 'block'}`;
export function priorMove(store: Store, job: TicketJob, card: StoppedCard, returning: boolean) {
    return store.getEffect(activeEffectId(store, `harness:${job.id}:${operationKey(card, returning)}`));
}

function boardIntent(card: StoppedCard, route: Route, returning: boolean) {
    const { project, item, field } = route;
    return { key: operationKey(card, returning), target: `${project}:${item}`,
        payload: { project, item, field, option: returning ? route.source : route.block } };
}

function matchesBoardIntent(store: Store, job: TicketJob, effect: EffectIntent, { key, target, payload }: ReturnType<typeof boardIntent>) {
    return effect.operation === 'github-project-status' && effect.target === target && isDeepStrictEqual(effect.payload, payload) &&
        effect.work.kind === 'delivery' && effect.work.projectId === store.project.id && effect.work.id === job.id &&
        effect.attemptId === job.id && effect.authorization === 'office-harness' && isDeepStrictEqual(effect.expectedState, { key });
}

export function matchesDispatchedBlockIntent(store: Store, job: TicketJob, card: StoppedCard, effect: EffectIntent) {
    return !!effect.dispatchedAt && !!card.route && matchesBoardIntent(store, job, effect, boardIntent(card, card.route, false));
}

/** A recovered link can retire only the original, never-dispatched Block preparation. */
export function retirePreparedLinkMove(store: Store, job: TicketJob, card: StoppedCard) {
    const route = card.route;
    if (!route || !restoredLinkCard(store, job, card)) return;
    const id = activeEffectId(store, `harness:${job.id}:${operationKey(card, false)}`);
    if (store.getEffect(id)?.status !== 'prepared') return;
    store.updateEffect(id, 'prepared', current => {
        const payload = { project: route.project, item: route.item, field: route.field, option: route.block };
        if (current.id !== id || current.dispatchedAt || current.operation !== 'github-project-status' ||
            current.target !== route.project + ':' + route.item || !isDeepStrictEqual(current.payload, payload) ||
            current.work.projectId !== store.project.id || current.work.kind !== 'delivery' || current.work.id !== job.id ||
            current.attemptId !== job.id || current.authorization !== 'office-harness' ||
            !isDeepStrictEqual(current.expectedState, { key: operationKey(card, false) })) return;
        current.status = 'rejected';
        current.error = 'The link was restored before the card moved.';
    });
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
    returning: boolean, preflight: () => Promise<void>, claim?: () => string | undefined, assertEpisode?: () => void, owner?: CurrentOwner) {
    const intent = boardIntent(card, route, returning);
    const { key, target, payload } = intent, { option } = payload;
    const prior = priorMove(store, job, card, returning);
    if (prior && !matchesBoardIntent(store, job, prior, intent))
        throw new Error('The stopped card differs from its original board intent');
    const assertCurrent = () => {
        if (!returning && linkRepairPending(store.state, job, store.clock.now())) throw Error('The native link is being repaired.');
        if (protectedAlertOriginal(store, job)) throw new Error('Covered original keeps its stopped card.');
        if (protectedPlanning(job)) throw new Error('A planning handoff cannot move its stopped card.');
        assertCheckoutSession(store, job, owner);
    };
    if (prior?.status === 'verified') return;
    const read = async () => {
        const value = await statusRevision(store, execute, route.item, route.field);
        assertEpisode?.();
        return value.option === option ? { item: route.item, option, revision: value.revision } : null;
    };
    if (prior && ['dispatching', 'uncertain'].includes(prior.status)) {
        const verified = await reconcileGitHubWrite(store, prior.id, async intent => {
            const receipt = await read();
            return {
                verified: !!receipt && (intent.receipt == null || isDeepStrictEqual(intent.receipt, receipt)),
                receipt,
                requireUnchangedIntent: true,
            };
        });
        if (!verified) throw new Error(`github-project-status for ${target} is unverified after read-back; it will not be resent`);
        return;
    }
    await harnessEffect(store, job, { key, operation: 'github-project-status', target, payload, board: route.project, field: route.field,
        assertCurrent,
        claim: () => !returning && restoredLinkCard(store, job, card) ? 'The link was restored before the card moved.' : claim?.(),
        guard: async () => {
            await preflight();
            assertFieldSettled(store, route, activeEffectId(store, `harness:${job.id}:${key}`));
        },
        dispatch: async () => { await setCardStatus(store, execute, route.project, route.item, route.field, option); return read(); },
        readBack: read });
}
