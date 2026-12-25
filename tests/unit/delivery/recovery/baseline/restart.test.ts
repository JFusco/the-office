import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { restartStoppedWriters } from '../../../../../server/delivery/attempts/restart-stopped-writers';
import { writer } from './writer';
import { checkOutcome } from './outcome';

beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-01T15:00:00Z')); });
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); cleanupFakes(); });

test('05 the recovery ref contains tracked and new files before reset', async () => {
    const x = writer();
    await x.sweep();
    expect(x.alive).toHaveBeenCalledWith(98765);
    const copy = ['edited', 'new', x.abandoned];
    expect(x.job.writerRestarts?.[0].ref).toBe(x.ref);
    expect(x.git('status', '--porcelain')).toBe('');
    checkOutcome({ ...x.outcome(), atReset: x.beforeReset, after: x.saved() },
        { status: 'queued', accepted: x.accepted, head: x.accepted, restarts: 1, claims: 0, effects: 0, pushes: 0,
            workers: ['run-1'], atReset: [copy], after: copy }, 'atReset', []);
});

function held(x: ReturnType<typeof writer>, accepted = x.accepted, restarts = 0) {
    expect(x.writes).toEqual([]);
    expect(x.retained()).toEqual(['edited', 'new', x.abandoned]);
    expect(x.git('branch', '--show-current')).toBe(x.branch);
    expect(x.git('for-each-ref', x.ref)).toBe('');
    return { accepted, head: x.abandoned, status: 'blocked' as const, claims: 0, restarts, effects: 0, pushes: 0, workers: ['run-1'] };
}

test('06 a nested repository prevents salvage and leaves the checkout intact', async () => {
    const x = writer();
    mkdirSync(resolve(x.job.worktree!, 'nested'));
    x.git('init', '-q', '--template=', 'nested');
    await x.sweep();
    expect(x.job.writerRestartDeclined?.reason).toContain('nested repository');
    expect(x.git('-C', 'nested', 'rev-parse', '--show-prefix')).toBe('');
    checkOutcome(x.outcome(), held(x), 'head', x.accepted);
});

test('07 a dead writer restarts from the accepted commit and spends exactly one attempt across reopen', async () => {
    const x = writer(false);
    await x.sweep();
    const { delivery, store } = x.f.reopen();
    const job = delivery.jobs.find(row => row.id === x.job.id)!;
    await restartStoppedWriters(delivery);
    expect(job.writerRestarts).toMatchObject([{ workId: 'run-1', stage: 'update-base', accepted: x.accepted,
        abandoned: x.abandoned, ref: x.ref }]);
    checkOutcome({ status: job.status, jobHead: job.head, stage: job.stage, head: x.git('rev-parse', 'HEAD'), retained: x.git('rev-parse', x.ref),
        debits: job.writerRestarts?.length, workers: store.state.workLog?.map(w => w.id),
        claims: store.activeClaims().length, effects: x.f.state.mutations.length, pushes: x.pushes() },
        { status: 'queued', jobHead: x.accepted, stage: 'update-base', head: x.accepted, retained: x.abandoned,
            debits: 1, workers: ['run-1'], claims: 0, effects: 0, pushes: 0 },
        'debits', 2);
});

test('08 a surviving process group prevents both cleanup and replacement', async () => {
    const x = writer();
    x.alive.mockReturnValue(true);
    await x.sweep();
    expect(x.alive).toHaveBeenCalledWith(98765);
    checkOutcome(x.outcome(), held(x), 'status', 'queued');
});

test('09 exhausting three restarts preserves all prior attempts', async () => {
    const x = writer();
    const history = [1, 2, 3].map(n => ({ workId: 'old-' + n, stage: x.job.stage, at: new Date(Date.now() - n * 1000000).toISOString(),
        accepted: x.accepted, abandoned: x.abandoned, ref: 'refs/office/salvage/' + x.job.id + '/old-' + n }));
    x.job.writerRestarts = structuredClone(history);
    x.f.store.save();
    await x.sweep();
    checkOutcome({ ...x.outcome(), history: x.job.writerRestarts }, { ...held(x, x.accepted, 3), history }, 'restarts', 4);
});

test('10 a changed accepted revision invalidates a planned restart and forces fresh checks', async () => {
    const x = writer(), delivery = x.f.delivery, execute = delivery.execute;
    const changed = 'c'.repeat(40);
    let reads = 0;
    delivery.execute = async (program, args, options) => {
        const answer = await execute(program, args, options);
        if (program === 'git' && args[0] === 'ls-remote' && ++reads === 1) x.job.head = changed;
        return answer;
    };
    await x.sweep();
    expect(reads).toBe(1);
    expect(x.job.writerRestartDeclined).toBeUndefined();
    expect(x.outcome()).toEqual(held(x, changed));
    await x.sweep();
    expect(reads).toBe(2);
    expect(x.job.writerRestartDeclined?.reason).toContain('remote branch is not at the accepted head');
    checkOutcome(x.outcome(), held(x, changed), 'accepted', x.accepted);
});
