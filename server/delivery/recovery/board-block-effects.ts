import { isDeepStrictEqual } from 'node:util';
import { workKey, type EffectIntent, type TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { activeEffectId } from '../harness/effect';
import { savedAuthor } from '../../github/identity/office-authors';
import { laneEffectKey } from '../board/lane-effect';
import { hasStatusWriteReceipt, type StatusTarget } from '../board/status-write-receipt';
import { assertFieldSettled } from '../stopped-card/board-write';
import { remainingBoardCard, resumedBoardOperation } from './board-preflight-sibling';

export function revisionTime(revision: string) {
    const pair: unknown = JSON.parse(revision);
    if (!Array.isArray(pair) || pair.length !== 2 || typeof pair[0] !== 'string' || !pair[0] ||
        typeof pair[1] !== 'string' || !Number.isFinite(Date.parse(pair[1])))
        throw new Error('The complete board Status revision is required');
    return Date.parse(pair[1]);
}

/** Compare the durable intent (including its indexed identity) independently of the provider receipt. */
export function intent(store: Store, job: TicketJob, key: string, target: StatusTarget, sibling = false) {
    const base = `harness:${job.id}:${key}`, id = activeEffectId(store, base);
    const rows = store.db.prepare('SELECT id,work_key,status,body FROM effects WHERE id=? OR instr(id,?)=1')
        .all(base, base + ':retry-') as { id: string; work_key: string; status: string; body: string }[];
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    let found: EffectIntent | undefined;
    for (const row of rows) {
        const effect: EffectIntent = JSON.parse(row.body);
        if (effect.id !== row.id || row.work_key !== workKey(work) || row.status !== effect.status ||
            !isDeepStrictEqual(effect.work, work) || effect.attemptId !== job.id || effect.authorization !== 'office-harness' ||
            effect.operation !== 'github-project-status' || effect.target !== `${target.project}:${target.item}` ||
            !isDeepStrictEqual(effect.expectedState, { key }) || !isDeepStrictEqual(effect.payload, sibling ? { ...target, head: job.head } : target))
            throw new Error('The original board Effect envelope changed');
        if (effect.id === id) found = effect;
        else if (effect.status !== 'rejected' || effect.dispatchedAt)
            throw new Error('More than one attempt owns the original board Effect');
    }
    return found;
}

export function receipt(effect: EffectIntent | undefined, target: StatusTarget, sibling = false) {
    const value = effect?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (effect?.status !== 'verified' || !effect.dispatchedAt || !effect.verifiedAt || value?.item !== target.item ||
        value.option !== target.option || !value.revision || sibling && !hasStatusWriteReceipt(value, target, effect.id))
        throw new Error('An exact dispatched and verified board Status receipt is required');
    const edited = Math.floor(revisionTime(value.revision) / 1000);
    if (!(Date.parse(effect.dispatchedAt) <= Date.parse(effect.verifiedAt) &&
        Math.floor(Date.parse(effect.dispatchedAt) / 1000) <= edited && edited <= Math.floor(Date.parse(effect.verifiedAt) / 1000)))
        throw new Error('Board Status revision is outside its original Effect interval');
    return { id: effect.id, revision: value.revision, at: effect.dispatchedAt, verifiedAt: effect.verifiedAt };
}

export type BlockReadPhase = 'blocked' | 'returning' | 'returned';

/** Each board move owns its own operation, item and receipt format. The sibling carries the mutation echo. */
export function blockEffects(store: Store, job: TicketJob, phase: BlockReadPhase) {
    const proof = job.baseBoardPreflight!, card = job.stoppedCard!, route = card.route!;
    const sibling = remainingBoardCard(proof);
    if (!sibling || sibling.item === route.item) throw new Error('The original PR sibling is required');
    const issue = { project: route.project, item: route.item, field: route.field };
    const blockTarget = { ...issue, option: route.block }, returnTarget = { ...issue, option: route.source };
    const key = `stopped-card:${card.id}`;
    const blocking = intent(store, job, key + ':block', blockTarget);
    const block = receipt(blocking, blockTarget);
    const moved = receipt(intent(store, job, laneEffectKey({ id: resumedBoardOperation(proof) }, sibling.item), sibling, true), sibling, true);
    const returning = intent(store, job, key + ':return', returnTarget);
    const returned = phase === 'returned' ? receipt(returning, returnTarget) : undefined;
    const own = phase === 'returning' && returning?.status === 'prepared' && !returning.dispatchedAt ? returning.id : '';
    if (phase !== 'returned' && returning && returning.id !== own)
        throw new Error('The stopped-card return already has an intent');
    for (const row of store.db.prepare('SELECT id,status,body FROM effects WHERE work_key=? OR json_extract(body,\'$.attemptId\')=?')
        .all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id }), job.id) as { id:string; status:string; body:string }[]) {
        const effect: EffectIntent = JSON.parse(row.body);
        if (row.status !== effect.status || row.id !== effect.id || row.id !== own && effect.status !== 'verified' &&
            !(effect.status === 'rejected' && !effect.dispatchedAt)) throw new Error('An original delivery Effect remains unsettled');
    }
    assertFieldSettled(store, route, own);
    assertFieldSettled(store, { ...route, item: sibling.item }, '');
    return { block, sibling: moved, returned, blockAuthor: savedAuthor(blocking), returnAuthor: savedAuthor(returning) };
}
