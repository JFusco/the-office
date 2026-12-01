import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, BASE } from '../support/fake-github';
import { basePreflightFixture, HTTP499 } from '../support/base-preflight';

afterEach(cleanupFakes);

test('a due preflight retry survives restart and enters the ordinary writer once on the same job', async () => {
    const original = basePreflightFixture(), restarts = structuredClone(original.job.writerRestarts);
    await original.pump();
    expect(original.worker).not.toHaveBeenCalled();
    expect(original.job.stop?.basePreflight).toMatchObject({ kind: 'board', item: 'pr-card' });
    const stopped = original.reopen();
    const start = new Date();
    stopped.tick(start);
    const due = Date.parse(stopped.job.retry!.nextAt);
    expect(due - start.getTime()).toBe(30_000);
    stopped.tick(new Date(due - 1));
    expect(stopped.job.status).toBe('blocked');
    stopped.tick(new Date(due)); stopped.tick(new Date(due));
    expect(stopped.job.retry).toMatchObject({ attempts: 1, limit: 1 });
    const resumed = original.reopen();
    original.controls.failCard = false;
    await resumed.pump(); resumed.tick();
    expect(resumed.worker, resumed.job.detail).toHaveBeenCalledTimes(1);
    expect(resumed.worker.mock.calls[0]?.[3]).toMatchObject({ ticket: 'GH-33', requestId: original.job.id, stage: 'github-update-base', readOnly: false });
    expect(resumed.job.writerRestarts).toEqual(restarts);
    expect(resumed.store.state.coordination!.jobs).toHaveLength(1);
    expect(original.f.state.mutations).toEqual([]);
});

test.each(['claimed read', 'ordinary admission'] as const)('a second 499 in %s exhausts the allowance across reload', async phase => {
    const o = basePreflightFixture();
    await o.pump(); o.queue();
    if (phase === 'ordinary admission') {
        o.controls.failCard = false;
        let reads = 0;
        o.controls.before = ({ item }) => { if (item === 'pr-card' && ++reads === 2) throw new Error(HTTP499); };
    }
    await o.pump();
    const next = o.reopen();
    for (let i = 0; i < 3; i++) next.tick(new Date(Date.now() + (i + 1) * 3600_000));
    expect(next.job).toMatchObject({ status: 'blocked', retry: { attempts: 1, exhausted: true, nextAt: '' } });
    expect(next.job.detail).toContain(HTTP499);
    expect(next.job.detail).toContain('preflight read retry exhausted');
    expect(next.store.state.coordination!.jobs).toHaveLength(1);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['remote', 'pr-head', 'owner', 'local-head'] as const)('changed %s blocks ordinary work on re-entry', async change => {
    const o = basePreflightFixture();
    await o.pump(); o.queue(); o.controls.failCard = false;
    if (change === 'remote') o.f.state.remote[o.job.branch] = BASE;
    if (change === 'pr-head') o.f.state.prs[0].head.sha = BASE;
    if (change === 'owner') o.f.state.issue.assignees = [{ login: 'new-owner' }];
    if (change === 'local-head') o.f.state.local.head = BASE;
    await o.pump(); o.tick();
    expect(o.job.status).toBe('blocked');
    expect(o.job.retry?.nextAt).toBe('');
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['lane write', 'worker'] as const)('identity drift in ordinary admission stops the %s', async boundary => {
    const o = basePreflightFixture();
    await o.pump(); o.queue(); o.controls.failCard = false;
    if (boundary === 'lane write') o.f.state.cards[1].status = 'ready';
    let reads = 0;
    o.controls.before = ({ item }) => { if (item === 'pr-card' && ++reads === 2) o.job.admittedAssignees = ['changed']; };
    await o.pump();
    expect(o.job.status).toBe('blocked');
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});
