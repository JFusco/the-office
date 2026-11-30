import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../../harness/effect';
import { laneEffectKey } from '../../board/lane-effect';
import { resolveLane } from '../../board/move-lane';
import { projectCards, statusField, type Execute } from '../../board/project-graphql';
import { hasStatusWriteReceipt, type StatusTarget } from '../../board/status-write-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import { draftLaneReceipt } from './facts';

function finalMove(store: Store, job: TicketJob, operation: string, target: StatusTarget) {
    const key = laneEffectKey({ id: operation }, target.item), base = `harness:${job.id}:${key}`;
    const attempts = store.db.prepare(`SELECT id FROM effects WHERE id = ? OR instr(id, ?) = 1`)
        .all(base, base + ':retry-') as { id: string }[];
    const sent = attempts.map(entry => store.getEffect(entry.id))
        .filter(effect => effect && (effect.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(effect.status)));
    if (!sent.length) return;
    const effect = sent[0]!;
    if (sent.length !== 1 || effect.id !== activeEffectId(store, base) || effect.status !== 'verified' || !effect.dispatchedAt ||
        effect.work.kind !== 'delivery' || effect.work.projectId !== store.project.id || effect.work.id !== job.id ||
        effect.attemptId !== job.id || effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status' ||
        effect.target !== `${target.project}:${target.item}` || !isDeepStrictEqual(effect.expectedState, { key }) ||
        !isDeepStrictEqual(effect.payload, { ...target, head: job.head }) || !hasStatusWriteReceipt(effect.receipt, target, effect.id))
        throw new Error('The original In review move has no unambiguous verified Status revision; it will not be resent');
    return effect.receipt;
}

/** Before advancing, recognize only the still-current return or this draft's verified final Status revision. */
export async function recoveredReviewLane(store: Store, job: TicketJob, execute: Execute, guard: () => void, finished = false) {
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
    const receipt = finalMove(store, job, id, target);
    if (!receipt) {
        assertFieldSettled(store, route, '');
        if (live.option !== source || live.revision !== revision) throw new Error('A person changed the stopped issue card');
        if (finished && source !== option) throw new Error('The approved issue card has no verified In review move');
        return { id, target };
    }
    if (source === option || live.option !== option || live.revision !== receipt.revision || live.revision === revision)
        throw new Error('A person changed the stopped issue card after the original In review move');
    const pending = job.boardUpdates?.filter(update => update.status === 'pending' && update.readBack === undefined && update.stage === 'draft' &&
        update.head === head && update.project === target.project && update.item === target.item &&
        update.field === target.field && update.option === target.option) ?? [];
    if (pending.length > 1) throw new Error('The original pending In review row is ambiguous');
    const [update] = pending;
    assertFieldSettled(store, route, '', update);
    if (update) store.transaction(() => {
        guard();
        update.status = 'verified';
        update.detail = `${name} verified at the original mutation revision.`;
    });
    return { id, target };
}
