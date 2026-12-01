import { expect, test } from 'vitest';
import { assertNoAmbiguousAttempt, latestWorker } from '../../../../server/maintenance/publication/versioned-stage';

test('an unstarted position with a spawned worker since the last saved step is ambiguous and goes to read-back', () => {
    const run: any = { id: 'r', requestedAt: '2026-11-28T00:00:00Z', steps: [{ stage: 'vendor-review', at: '2026-11-28T01:00:00Z' }] };
    const store: any = { state: { workLog: [{ id: 'w0', requestId: 'r', stage: 'proposal-review', processId: 4, startedAt: '2026-11-28T00:30:00Z' }] } };
    expect(() => assertNoAmbiguousAttempt(store, run, 'proposal-review')).not.toThrow();
    store.state.workLog.push({ id: 'w1', requestId: 'r', stage: 'proposal-review', startedAt: '2026-11-28T01:30:00Z' });
    expect(() => assertNoAmbiguousAttempt(store, run, 'proposal-review')).not.toThrow();
    store.state.workLog.push({ id: 'w2', requestId: 'r', stage: 'proposal-review', processId: 9, startedAt: '2026-11-28T01:40:00Z' });
    let stop: unknown;
    try { assertNoAmbiguousAttempt(store, run, 'proposal-review'); } catch (error) { stop = error; }
    expect(stop).toMatchObject({ kind: 'authority' });
    expect(latestWorker(store, run, 'proposal-review')).toBe('w2');
});

test('a versioned step replays a precomputed result without launching, and otherwise retains outputs only for a passed result', async () => {
    const { runVersionedStep } = await import('../../../../server/maintenance/publication/versioned-stage');
    const run: any = { id: 'r', requestedAt: '2026-11-28T00:00:00Z', steps: [] };
    const store: any = { state: { workLog: [] } };
    let launched = 0;
    const agents: any = { run: async () => { launched++; return { outcome: 'passed' }; } };
    const reroute: any = { outcome: 'reroute' };
    const replay = await runVersionedStep(store, agents, (async () => '') as any, run, { role: 'developer', stage: 'proposal', instructions: '', candidates: [] }, { launch: () => { throw new Error('never'); }, precomputed: reroute }, {} as any);
    expect(replay.result).toBe(reroute);
    expect(launched).toBe(0);
});

test('a clone watch starts right before the worker and is told when it returns, also when the worker fails', async () => {
    const { mkdirSync, mkdtempSync, rmSync, writeFileSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { resolve } = await import('node:path');
    const { Store } = await import('../../../../server/store/store');
    const { projectById } = await import('../../../../server/office/projects');
    const { launchVersionedStep } = await import('../../../../server/maintenance/publication/versioned-stage');
    const root = mkdtempSync(resolve(tmpdir(), 'office-versioned-watch-'));
    const store = new Store(':memory:', projectById('cms-field-vocabulary'), resolve(root, 'data'));
    store.state.maintenance = { runs: [], lastDaily: '', lastWeekly: '', ledger: '' };
    mkdirSync(resolve(store.dataRoot, 'handover'), { recursive: true });
    writeFileSync(resolve(store.dataRoot, 'handover', 'policies.json'), JSON.stringify([{ id: 'cms', prompt: 'p', memory: '' }]));
    const run: any = { id: 'r', requestedAt: '2026-11-28T00:00:00Z', steps: [] };
    try {
        const order: string[] = [];
        const native = { spawned: () => { order.push('spawned'); }, exited: () => { order.push('exited'); }, drained: () => { order.push('drained'); } };
        const watch = { native, start: async () => { order.push('start'); }, returned: (passed: boolean) => { order.push(passed ? 'passed' : 'failed'); } };
        const spec: any = { launch: () => ({ policy: { cwd: root }, readOnly: false, scratch: root }), watch };
        const input = { role: 'developer' as const, stage: 'proposal', instructions: '', candidates: [] };
        const agents: any = { run: async (_role: string, _task: string, _schema: unknown, opts: { maintenance: { nativeObserver: typeof native } }) => {
            const observer = opts.maintenance.nativeObserver;
            expect(observer).toBe(native);
            observer.spawned(); observer.exited(); observer.drained();
            order.push('result');
            return { outcome: 'passed' };
        } };
        await launchVersionedStep(store, agents, (async () => '') as any, run, input, spec, {} as any);
        expect(order).toEqual(['start', 'spawned', 'exited', 'drained', 'result', 'passed']);
        order.length = 0;
        const failing: any = { run: async () => { order.push('worker'); throw new Error('worker failed'); } };
        await expect(launchVersionedStep(store, failing, (async () => '') as any, run, input, spec, {} as any)).rejects.toThrow(/worker failed/);
        expect(order).toEqual(['start', 'worker', 'failed']);
    } finally { store.close(); rmSync(root, { recursive: true, force: true }); }
});
