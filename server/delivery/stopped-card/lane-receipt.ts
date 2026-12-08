import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { Execute } from '../publication/original-git';
import { priorMove, assertFieldSettled } from './board-write';
import { statusRevision } from './status-revision';

/** The original Block or return receipt remains bound even after the admitted final issue move. */
export function draftLaneReceipt(store: Store, job: TicketJob, returned: boolean) {
    const card = job.stoppedCard, route = card?.route;
    if (!card || !route || card.humanMoved || card.repository !== store.project.repository ||
        (returned ? card.phase !== 'released' : card.phase !== 'commented' || priorMove(store, job, card, true)))
        throw new Error('The stopped card or its original return changed');
    const option = returned ? route.source : route.block;
    const move = priorMove(store, job, card, returned);
    const receipt = move?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (move?.status !== 'verified' || !move.dispatchedAt || move.operation !== 'github-project-status' ||
        move.work.projectId !== store.project.id || move.work.id !== job.id || move.work.kind !== 'delivery' ||
        move.attemptId !== job.id || move.target !== route.project + ':' + route.item ||
        !isDeepStrictEqual(move.payload, { project: route.project, item: route.item, field: route.field, option }) ||
        receipt?.item !== route.item || receipt.option !== option || !receipt.revision)
        throw new Error('A verified original lane receipt is required');
    return { route, option, revision: receipt.revision };
}

/** The board may have gone out of and back into the original lane between Office polls. */
export async function assertDraftLane(store: Store, job: TicketJob, execute: Execute, returned: boolean, ownId = ''): Promise<void> {
    const { route, option, revision } = draftLaneReceipt(store, job, returned);
    assertFieldSettled(store, route, ownId);
    const live = await statusRevision(store, execute, route.item, route.field);
    if (live.option !== option || live.revision !== revision) throw new Error('A person changed the stopped issue card');
}
