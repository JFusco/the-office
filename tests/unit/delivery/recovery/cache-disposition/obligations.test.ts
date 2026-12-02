import { afterEach, expect, test, vi } from 'vitest';
import { fixture } from './fixture';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { deliveryTeamQueue } from '../../../../../server/scheduling/delivery-team-queue';
import type { BoardUpdate, TicketJob } from '../../../../../src/shared';

afterEach(() => vi.restoreAllMocks());
const exact = { project:'project', item:'item', field:'field' };
type Fixture = Awaited<ReturnType<typeof fixture>>['f'];
function terminal(f: Fixture, update: Partial<BoardUpdate>, status: TicketJob['status'] = 'completed') {
    const other = { ...f.job, id:'another-job', key:'GH-99', pr:99, status,
        boardUpdates:[{ ...exact, status:'uncertain', ...update } as BoardUpdate] };
    f.store.state.coordination!.jobs!.push(other);
    return other;
}
function cost(f: Fixture, key: string) {
    const co = f.store.state.coordination!;
    co.time ??= { entries:[], publications:[] } as never;
    co.time!.cost = { githubField:true, entries:[{ key, status:'blocked', needsDecision:'outside-edit' } as never], baselines:{} };
    return co.time!.cost.entries[0];
}
function visible(f: Fixture) {
    const row = deliveryTeamQueue(f.store,[]).find(row => row.job.id === f.job.id);
    return [!!row?.cacheInvestigationEnded,currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id)?.status];
}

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
