import { afterEach, expect, test, vi } from 'vitest';
import { appendFileSync } from 'node:fs';
import { assess, interrupted, failedWriter } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('only the sealed exact-head writer can hand off to independent review; a spent review claim stays spent', async () => {
    const f = await interrupted(true), {store, delivery} = f.reopen(), job = delivery.jobs.find(j => j.id === f.job.id)!;
    const read = () => assess(store, job, f.head, f.execute);
    const result = await read();
    expect(result, result.reason).toMatchObject({route: 'independent-review', reviewClaim: job.staleDraftRefresh!.reviewClaim,
        writer: {id: job.steps.at(-1)!.workerId, status: 'completed'}, retained: {head: f.head}});
    appendFileSync(job.staleDraftRefresh!.writerFiles!.at(-1)!.path, 'changed');
    expect(await read()).toMatchObject({route: 'parked', reason: expect.stringMatching(/evidence changed/)});
    expect(job.status).toBe('interrupted');
    expect(f.calls()).toBe(0);
});

test('a second ended writer discovered while checking the original owner keeps the sealed writer parked', async () => {
    const f = await interrupted(true);
    let inserted = false;
    const result = await assess(f.store, f.job, f.head, async (program, args, options) => {
        if (!inserted && program === 'gh') {
            const claim = f.store.claimWork({projectId: f.store.project.id, kind: 'delivery', id: f.job.id}, 'later', 'update-base', 'delivery')!;
            failedWriter(f.store, f.job, claim, 'Unresolved later writer');
            f.store.finishClaim(claim.id, 'completed');
            inserted = true;
        }
        return f.execute(program, args, options);
    });
    expect(inserted).toBe(true);
    expect(result).toMatchObject({route: 'parked', reason: expect.stringContaining('incomplete worker')});
    expect(f.calls()).toBe(0);
});
