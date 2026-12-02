import { afterEach, expect, test, vi } from 'vitest';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { deliveryTeamQueue } from '../../../../../server/scheduling/delivery-team-queue';
import { fixture } from './fixture';
import { runId } from '../workflow-audit/fixture';

afterEach(() => vi.restoreAllMocks());
const alert = 'ticket-job:4b7bb706-8b6e-4315-8906-a99648cdc197';

function followups(f: Awaited<ReturnType<typeof fixture>>['f']) {
    const {store} = f, project = store.project.id;
    const pm = pmQueueItems({ ...store.state, teamQueue:deliveryTeamQueue(store,[]), pmQueue:[{project, projectName:'Accessibility', review:{
        key:f.job.key,id:'older',status:'blocked',queuedAt:f.job.requestedAt,detail:'Earlier intake',summary:'Existing issue',
    } as never}] });
    return {pm:pm.filter(r => r.key === f.job.key).map(r => r.id), action:currentOutbox(store).filter(a => a.id === alert).map(a => a.status)};
}

test('one atomic local disposition survives concurrent application, a lost response and restart', async () => {
    const {f, approve, apply, owner, execute} = await fixture(); approve();
    const original = structuredClone(f.job), originalWorkers = structuredClone(f.store.state.workLog);
    f.store.state.outbox = []; f.store.save();
    expect(f.store.state.outbox.some(a => a.id === alert)).toBe(false);
    expect(followups(f)).toEqual({pm:['delivery:' + f.job.id],action:['open']});
    const [a,b] = await Promise.all([apply(),apply()]);
    expect(a).toEqual(b); expect(a).toMatchObject({decisionBy:'Joe',appliedBy:'Avery',cache:'historical-cli-or-cache-root-unconfirmed'});
    expect(f.job).toEqual(original); expect(f.store.state.workLog).toEqual(originalWorkers);
    f.reopen(false);
    expect(f.store.state.outbox.filter(i => i.id === alert)).toMatchObject([{ status:'resolved', detail:a.summary }]);
    expect(f.store.state.events.filter(e => e.kind === 'workflow-cache-investigation-ended')).toHaveLength(1);
    expect(followups(f)).toEqual({pm:[],action:['resolved']});
    expect(f.job).toEqual({ ...original, prerequisites:[], timing:[] });
    expect(f.store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
    owner.mockClear().mockRejectedValue(new Error('offline')); execute.mockClear().mockRejectedValue(new Error('offline'));
    expect(await apply()).toEqual(a);
    f.job.parked = {published:true,reason:'New decision',stage:'ci-recovery',at:a.appliedAt} as never;
    f.job.detail = 'Decision needed on the board';
    expect(followups(f)).toEqual({pm:['delivery:' + f.job.id],action:['open']});
    expect(await apply()).toEqual(a); expect(owner).not.toHaveBeenCalled(); expect(execute).not.toHaveBeenCalled();
});

test('a failed commit leaves projected-only alert and PM follow-up active after reopen', async () => {
    const {f, approve, apply} = await fixture(); approve();
    f.store.state.outbox = []; f.store.save();
    expect(f.store.state.outbox).toEqual([]); expect(followups(f).action).toEqual(['open']);
    const emit = f.store.emit.bind(f.store);
    vi.spyOn(f.store,'emit').mockImplementation((...args) => { emit(...args); throw new Error('rollback'); });
    await expect(apply()).rejects.toThrow('rollback');
    f.reopen(false);
    expect(f.store.state.workflowCacheDisposition).toBeUndefined(); expect(f.store.state.outbox).toEqual([]);
    expect(f.store.state.events.some(e => e.kind === 'workflow-cache-investigation-ended')).toBe(false);
    expect(followups(f)).toEqual({pm:['delivery:' + f.job.id],action:['open']});
});

test.each(['delivery','field','project','item','done','issue','pull','merge'] as const)(
    'a saved receipt with invalid %s evidence cannot suppress follow-up or replay', async field => {
        const { f, approve, apply, execute, owner } = await fixture(); approve();
        const receipt = await apply();
        if (field === 'delivery') Reflect.deleteProperty(f.store.state.workflowCacheDisposition!, field);
        else if (field === 'field') Reflect.deleteProperty(f.store.state.workflowCacheDisposition!.delivery, field);
        else f.store.state.workflowCacheDisposition!.delivery[field] = {
            project:' ', item:'', done:'', issue:receipt.delivery.issue + '0',
            pull:receipt.delivery.pull + '0', merge:'0'.repeat(40),
        }[field];
        if (field === 'delivery' || field === 'field') {
            const { project, item, field: statusField, done } = receipt.delivery;
            f.store.state.coordination!.jobs!.push({
                ...f.job, id:'another-job', key:'GH-99', pr:99, status:'completed',
                boardUpdates:[{ project, item, field:statusField, option:done, target:'Done', status:'pending',
                    stage:f.job.stage, head:f.job.head, at:receipt.appliedAt, detail:'Awaiting read-back' }],
            });
        }
        f.store.save();
        f.reopen(false);
        expect(followups(f)).toEqual({pm:['delivery:' + f.job.id],action:['open']});
        execute.mockClear(); owner.mockClear();
        await expect(apply()).rejects.toThrow('conflicting historical disposition');
        expect(execute).not.toHaveBeenCalled(); expect(owner).not.toHaveBeenCalled();
    },
);

test('the separately identified successor cache keeps the exact two follow-ups open before provider reads', async () => {
    const {f,approve,apply,execute,owner} = await fixture([runId,46347855032]); approve();
    await expect(apply()).rejects.toThrow('Avery must validate the separate cache read for workflow run 46347855032');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    expect(followups(f)).toEqual({pm:['delivery:' + f.job.id],action:['open']});
    expect(execute).not.toHaveBeenCalled(); expect(owner).not.toHaveBeenCalled();
});

test('a successor cache discovered after settlement restores both follow-ups and preserves the receipt', async () => {
    const { f, approve, apply, binding, execute, owner } = await fixture();
    approve();
    const receipt = await apply();
    const savedReceipt = structuredClone(f.store.state.workflowCacheDisposition);
    expect(savedReceipt).toEqual(receipt);
    expect(followups(f)).toEqual({ pm: [], action: ['resolved'] });

    execute.mockClear();
    owner.mockClear();
    binding.cacheRuns = [...binding.cacheRuns, 46347855032];

    expect(followups(f)).toEqual({ pm: ['delivery:' + f.job.id], action: ['open'] });
    expect(f.store.state.workflowCacheDisposition).toEqual(savedReceipt);
    expect(execute).not.toHaveBeenCalled();
    expect(owner).not.toHaveBeenCalled();
});
