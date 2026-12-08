import { readFinalMove } from './read-final-move';
import { isDeepStrictEqual } from 'node:util';
import { resolveLane } from '../../board/move-lane';
import { projectCards, statusField, type Execute } from '../../board/project-graphql';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';

/** Before advancing, recognize only the still-current return or this draft's verified final Status revision. */
export async function recoveredReviewLane(store: Store, job: TicketJob, execute: Execute, guard: () => void, finished = false, creditRow = true, beforeSettlement?: () => Promise<void>) {
    const original = draftLaneReceipt(store, job, true), route = { ...original.route };
    const { option: source, revision } = original, head = job.head;
    if (!store.project.githubProject) throw new Error('The approved issue card has no configured project board');
    const field = await statusField(store, execute);
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) }]);
    if (field.projectId !== route.project || field.fieldId !== route.field || cards.length !== 1 || cards[0].id !== route.item)
        throw new Error('The approved issue card or Status field changed');
    const { id: option, name } = resolveLane(field, 'In review');
    const target = { project: route.project, item: route.item, field: route.field, option };
    const id = `draft:${head}:in-review`;
    const live = await statusRevision(store, execute, route.item, route.field);
    const current = draftLaneReceipt(store, job, true);
    if (job.head !== head || !isDeepStrictEqual(current, { route, option: source, revision }))
        throw new Error('The original lane receipt or candidate changed during read-back');
    const receipt = await readFinalMove(store, job, id, target, execute, beforeSettlement);
    if (!receipt) {
        assertFieldSettled(store, route, '');
        if (live.option !== source || live.revision !== revision) throw new Error('A person changed the stopped issue card');
        if (finished && source !== option) throw new Error('The approved issue card has no verified In review move');
        return { id, target };
    }
    if (source === option || live.option !== option || live.revision !== receipt.revision || live.revision === revision)
        throw new Error('A person changed the stopped issue card after the original In review move');
    const pending = job.boardUpdates?.filter(update => (update.status === 'pending' || update.status === 'uncertain' && update.uncertainEffect === receipt.mutation) && update.readBack === undefined && update.stage === 'draft' &&
        update.head === head && update.project === target.project && update.item === target.item &&
        update.field === target.field && update.option === target.option) ?? [];
    if (pending.length > 1) throw new Error('The original pending In review row is ambiguous');
    const [update] = pending;
    assertFieldSettled(store, route, '', update);
    if (update && creditRow) store.transaction(() => {
        guard();
        update.status = 'verified';
        update.detail = `${name} verified at the original mutation revision.`;
    });
    return { id, target };
}
