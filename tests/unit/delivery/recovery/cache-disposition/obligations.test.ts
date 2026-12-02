import { afterEach, expect, test, vi } from 'vitest';
import { fixture } from './fixture';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { deliveryTeamQueue } from '../../../../../server/scheduling/delivery-team-queue';
import { jobFingerprint } from '../../../../../server/delivery/recovery/cache-disposition/original';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import type { BoardUpdate, TeamMessage, TicketJob } from '../../../../../src/shared';

afterEach(() => vi.restoreAllMocks());
const exact = { project:'project', item:'item', field:'field' };
type Fixture = Awaited<ReturnType<typeof fixture>>['f'];
function terminal(f: Fixture, update: Partial<BoardUpdate>, status: TicketJob['status'] = 'completed') {
    const other = { ...f.job, id:'another-job', key:'GH-99', pr:99, status,
        boardUpdates:[{ ...exact, status:'uncertain', ...update } as BoardUpdate] };
    f.store.state.coordination!.jobs!.push(other);
    return other;
}
function cost(f: Fixture, key: string, status: 'blocked' | 'posting' | 'uncertain' = 'blocked') {
    const co = f.store.state.coordination!;
    co.time ??= { entries:[], publications:[] } as never;
    co.time!.cost = { githubField:true, entries:[{ key, status, ...(status === 'blocked' && { needsDecision:'outside-edit' }) } as never], baselines:{} };
    return co.time!.cost.entries[0];
}
function visible(f: Fixture) {
    const pm = pmQueueItems({ ...f.store.state, teamQueue:deliveryTeamQueue(f.store,[]) });
    return [!pm.some(row => row.id === 'delivery:' + f.job.id), currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id)?.status];
}

function preparedBoardEffect(f: Fixture, field: string, target = exact.project + ':' + exact.item, payload: object = { ...exact, field, option:'ready' }) {
    const effect = {
        id:'board-effect', work:{ projectId:f.store.project.id, kind:'delivery', id:'another-job' },
        attemptId:'another-job', operation:'github-project-status', target, payload, status:'prepared',
    };
    f.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
        .run(effect.id, f.store.project.id + ':delivery:another-job', effect.status, JSON.stringify(effect));
    return () => f.store.db.prepare('DELETE FROM effects WHERE id=?').run(effect.id);
}

test('a prepared Status Effect alone blocks application and restores both follow-ups', async () => {
    const { f, apply, approve } = await fixture(); approve();
    f.store.state.coordination!.jobs!.push({ ...f.job, id:'another-job', key:'GH-99', pr:99, status:'completed', boardUpdates:[] });
    const clear = preparedBoardEffect(f, exact.field);
    await expect(apply()).rejects.toThrow('unsettled Status');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    expect(visible(f)).toEqual([false,'open']);

    clear();
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    preparedBoardEffect(f, exact.field);
    expect(visible(f)).toEqual([false,'open']);
});

test('a prepared Status Effect sharing the head restores follow-up only on the exact card', async () => {
    const { f, apply, approve, binding } = await fixture();
    f.job.head = 'a'.repeat(40);
    binding.jobDigest = jobFingerprint(f.job);
    approve();
    f.store.state.coordination!.jobs!.push({ ...f.job, id:'another-job', key:'GH-99', pr:99, status:'completed', boardUpdates:[] });
    const prepare = (item: string) => preparedBoardEffect(f, exact.field, exact.project + ':' + item, {
        ...exact, item, option:'ready', head:f.job.head,
    });

    const clear = prepare('other-item');
    await apply();
    f.reopen(false);
    expect(visible(f)).toEqual([true,'resolved']);

    clear();
    prepare(exact.item);
    f.reopen(false);
    expect(visible(f)).toEqual([false,'open']);
});

test('a board card alias alone leaves an Effect for another field outside this decision', async () => {
    const { f, apply, approve, binding } = await fixture();
    f.job.boardUpdates = [{ ...exact, option:'done', target:'Done', status:'verified',
        stage:f.job.stage, head:f.job.head, at:f.job.requestedAt, detail:'Verified' }];
    binding.jobDigest = jobFingerprint(f.job);
    approve();
    preparedBoardEffect(f, 'other-field');
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
});

test('a separate projected ticket alert blocks application and restores both follow-ups on its first read', async () => {
    const { f, apply, approve } = await fixture(); approve();
    const message: TeamMessage = {
        id:'failed-conversation', requestId:'conversation', from:'human', to:'pm', ticket:f.job.key,
        actionId:'', body:'Check this ticket', status:'failed', createdAt:f.job.requestedAt, sessionId:'',
        recheck:false, error:'Reply interrupted', recipients:['pm'], receipts:[],
    };
    const checkAlert = () => {
        const id = 'message:' + message.id;
        expect(f.store.state.outbox.some(a => a.id === id)).toBe(false);
        expect(currentOutbox(f.store).find(a => a.id === id)?.status).toBe('open');
        expect(visible(f)).toEqual([false,'open']);
    };
    f.store.state.messages.push(message);
    await expect(apply()).rejects.toThrow('separate ticket alert');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    checkAlert();

    f.store.state.messages.pop();
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    f.store.state.messages.push(message);
    checkAlert();
});

test.each(['running','stopping'] as const)('a %s claim for the exact issue blocks application and restores both follow-ups', async status => {
    const { f, apply, approve } = await fixture(); approve();
    const claim = (id: string) => {
        const owner = f.store.claimWork({ projectId:f.store.project.id, kind:'issue', id }, 'owner', 'review')!;
        f.store.finishClaim(owner.id, status);
        return owner;
    };
    const original = claim('39');
    await expect(apply()).rejects.toThrow('related claim is active');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    expect(visible(f)).toEqual([false,'open']);

    f.store.finishClaim(original.id, 'completed');
    claim('99');
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    claim('39');
    expect(visible(f)).toEqual([false,'open']);
});

test.each(['posting','uncertain'] as const)('a cost entry in %s blocks application and restores both follow-ups without an Effect', async status => {
    const { f, apply, approve } = await fixture(); approve();
    const entry = cost(f, f.job.key, status), before = structuredClone(entry);
    await expect(apply()).rejects.toThrow('cost needs reconciliation');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    expect(entry).toEqual(before);
    expect(visible(f)).toEqual([false,'open']);

    entry.key = 'GH-99';
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    entry.key = f.job.key;
    expect(visible(f)).toEqual([false,'open']);
    expect(entry).toEqual(before);
    expect(f.store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
});

test.each(['cancelled','completed'] as const)('a %s job can own an unsettled write to this exact field at commit', async status => {
    const {f,apply,approve,owner} = await fixture(); approve();
    owner.mockImplementationOnce(async () => ({complete:true,fresh:true,ownership:{status:'clear'}}))
        .mockImplementationOnce(async () => ({complete:true,fresh:true,ownership:{status:'clear'}}))
        .mockImplementationOnce(async () => {
            terminal(f,{status:'pending'},status);
            return {complete:true,fresh:true,ownership:{status:'clear'}};
        });
    await expect(apply()).rejects.toThrow('unsettled Status');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined(); expect(visible(f)).toEqual([false,'open']);
});

test('board scope and cost controls use the same predicate at admission and after settlement', async () => {
    const {f,apply,approve} = await fixture(); approve();
    terminal(f,{project:'other'}); terminal(f,{item:'other'}); terminal(f,{field:'other'}); terminal(f,{status:'verified'});
    const entry = cost(f,'GH-99'); await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    entry.key = 'GH-39'; expect(visible(f)).toEqual([false,'open']); expect(entry.needsDecision).toBe('outside-edit');
    entry.key = 'GH-99'; expect(visible(f)).toEqual([true,'resolved']);
    terminal(f,{},'cancelled'); expect(visible(f)).toEqual([false,'open']);
});

test('a ticket-specific cost decision, hours uncertainty or merge notice blocks admission without changing its record', async () => {
    const {f,apply,approve} = await fixture(); approve();
    const entry = cost(f,'GH-39'), before = structuredClone(entry);
    await expect(apply()).rejects.toThrow('outside-edit'); expect(entry).toEqual(before);
    entry.key = 'GH-99';
    const co = f.store.state.coordination!;
    co.time!.entries.push({key:'GH-39',status:'posting'} as never);
    await expect(apply()).rejects.toThrow('hours');
    co.time!.entries.length = 0;
    co.notices = {entries:[{id:'notice',key:'GH-39',prUrl:f.job.prUrl,mergeCommit:f.job.mergeCommit,status:'working'}]} as never;
    await expect(apply()).rejects.toThrow('merge notice');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
});

test.each(['project:item','item'])('the legacy option-only Status write to %s remains with its owner', async target => {
    const { f, apply, approve } = await fixture(); approve();
    const clear = preparedBoardEffect(f, '', target, {option:'ready'});
    await expect(apply()).rejects.toThrow('unsettled Status');
    expect(visible(f)).toEqual([false,'open']);
    clear();
    const unrelated = preparedBoardEffect(f,'','project:other-item',{option:'ready'});
    await apply();
    expect(visible(f)).toEqual([true,'resolved']);
    unrelated();
    const differentField = preparedBoardEffect(f,'','item',{field:'another-field',option:'ready'});
    expect(visible(f)).toEqual([true,'resolved']);
    differentField();
    const differentBoard = preparedBoardEffect(f,'','another-project:item',{option:'ready'});
    expect(visible(f)).toEqual([true,'resolved']);
    differentBoard();
    preparedBoardEffect(f,'',target,{option:'ready'}); expect(visible(f)).toEqual([false,'open']);
});

test('a saved alert already resolved by current evidence does not block the decision', async () => {
    const { f, apply, approve } = await fixture(); approve();
    const stale = {...currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id)!,id:'message:old-question'};
    f.store.state.outbox.push(stale);
    expect(stale.status).toBe('open');
    expect(currentOutbox(f.store).find(a => a.id === stale.id)?.status).toBe('resolved');
    await apply(); expect(visible(f)).toEqual([true,'resolved']);
});
