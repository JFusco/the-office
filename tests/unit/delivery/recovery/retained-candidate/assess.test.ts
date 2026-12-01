import { afterEach, expect, test, vi } from 'vitest';
import { assess, interrupted } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('reopened assessment separates the failed original writer and its local merge from the verified earlier push', async () => {
    const f = await interrupted(), {store, delivery} = f.reopen();
    const job = delivery.jobs.find(j => j.id === f.job.id)!;
    const before = structuredClone(job), model = vi.spyOn(delivery.engine.agents, 'run');
    const claims = () => store.db.prepare('SELECT COUNT(*) n FROM work_claims').get();
    const count = claims(), mutations = f.state.mutations.filter(m => m.method !== 'GET').length;
    const read = () => assess(store, job, f.head, f.execute);
    const result = await read();
    expect(result, result.reason).toMatchObject({ route: 'original-writer', published: {head: job.head, pr: 192},
        retained: {head: f.head, parents: [job.head, f.state.targetTip]}, owner: 'JFusco',
        writer: {id: store.state.workLog!.at(-1)!.id, status: 'failed', provider: 'codex', requestedModel: 'gpt-6-astra',
            observedModel: null, claim: job.staleDraftRefresh!.writerClaim}});
    expect(result.reason).toContain('Sam');
    expect(await read()).toEqual(result);
    f.state.targetTip = 'e'.repeat(40);
    expect(await read()).toMatchObject({route: 'parked', retained: result.retained, writer: result.writer, published: result.published,
        target: result.target, currentRefs: {target: f.state.targetTip}});
    expect(job).toEqual(before);
    expect(claims()).toEqual(count);
    expect(model).not.toHaveBeenCalled();
    expect(f.state.mutations.filter(m => m.method !== 'GET')).toHaveLength(mutations);
    expect(f.calls()).toBe(0);
});

test('current ownership, competing claims and checkout changes each park an assessment', async () => {
    const f = await interrupted(), read = () => assess(f.store, f.job, f.head, f.execute);
    f.setOwner('new-owner');
    expect(await read()).toMatchObject({route: 'parked', reason: expect.stringMatching(/owner/)});
    f.setOwner('JFusco');
    const claim = f.store.claimWork({projectId: f.store.project.id, kind: 'delivery', id: f.job.id},'another writer','update-base','delivery')!;
    expect(await read()).toMatchObject({route: 'parked', reason: expect.stringMatching(/held/)});
    f.store.finishClaim(claim.id, 'completed');
    f.commit({'new.md':'later edit'}, 'docs: later candidate');
    expect(await read()).toMatchObject({route: 'parked', reason: expect.stringMatching(/changed/)});
});
