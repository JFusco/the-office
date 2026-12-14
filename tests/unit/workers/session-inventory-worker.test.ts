import { EventEmitter, once } from 'node:events';
import { mkdtempSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { Worker } from 'node:worker_threads';
import { afterEach, expect, test, vi } from 'vitest';
import { SessionBridge, scanSessions } from '../../../server/workers/session-bridge';
import { inventoryWorker } from '../../../server/workers/session-inventory-worker';

class Background extends EventEmitter {
    postMessage = vi.fn();
    terminate = vi.fn();
    ref = vi.fn();
    unref = vi.fn();
}

function setup() {
    const threads: Background[] = [];
    const scan = inventoryWorker(() => {
        const worker = new Background();
        threads.push(worker);
        return worker as unknown as Worker;
    });
    const store = { project: { id: 'abc', repo: '/abc', repository: 'demo/abc', provider: 'github', extra: () => 1 },
        state: { workLog: [] as any[] } };
    const bridge = SessionBridge.forOffice(() => [store as any], scan);
    return { bridge, store, threads };
}
const clear = () => ({ coverageComplete: true, sessions: new Map(), commons: new Map(), sources: [] });
afterEach(() => vi.useRealTimers());

test('the real inventory thread starts and returns a cloned scan', async () => {
    const testRoot = process.env.OFFICE_DATA_ROOT!;
    const emptyPath = mkdtempSync(join(testRoot, 'empty-path-'));
    // Node can resolve the OS home from the fork even inside a worker with its own environment.
    vi.stubEnv('HOME', testRoot);
    try {
        expect(homedir()).toBe(testRoot);
        const thread = new Worker(new URL('../../../server/workers/session-inventory-worker.ts', import.meta.url), {
            execArgv: ['--import', 'tsx'], workerData: 'office-session-inventory',
            env: { HOME: testRoot, PATH: emptyPath, TMPDIR: testRoot, OFFICE_DATA_ROOT: testRoot, VITEST: process.env.VITEST }
        });
        try {
            const options = { signal: AbortSignal.timeout(20_000) };
            thread.postMessage({ projects: [], workers: new Set() });
            const reply = await Promise.race([
                once(thread, 'message', options).then(([scan]) => scan as Awaited<ReturnType<typeof scanSessions>> | null),
                once(thread, 'exit', options).then(([code]) => { throw new Error(`Inventory thread exited ${code}`); })
            ]);
            expect(reply).not.toBeNull();
            expect(reply?.coverageComplete).toBe(false);
            expect(reply?.sources.map(({ name, ok }) => ({ name, ok }))).toEqual([
                { name: 'Codex live runtime', ok: false },
                { name: 'Claude live sessions', ok: false },
                { name: 'Codex desktop/CLI session identities', ok: false }
            ]);
            expect(reply?.sessions).toEqual(new Map());
            expect(reply?.commons).toEqual(new Map());
            expect(thread.threadId).toBeGreaterThan(0);
        } finally { await thread.terminate(); }
    } finally { vi.unstubAllEnvs(); }
});

test('one request covers every loaded session and preserves ownership across linked checkouts', async () => {
    const { bridge, store, threads } = setup();
    store.state.workLog.push({ status: 'running', role: 'knowledge', processId: 81 });
    const both = Promise.all([bridge.refresh(), bridge.refresh()]);
    const worker = threads[0];
    expect(worker.postMessage).toHaveBeenCalledTimes(1);
    const request = structuredClone(worker.postMessage.mock.calls[0][0]);
    expect(request).toEqual({ projects: [{ id: 'abc', repo: '/abc', repository: 'demo/abc', provider: 'github' }], workers: new Set([81]) });
    const sessions = Array.from({ length: 22 }, (_, i) => ({
        id: String(i), provider: 'codex' as const, status: 'active' as const, source: 'fixture',
        cwd: '/linked', branch: 'codex/' + (i + 1) + '-work', title: ''
    }));
    const result = await scanSessions(request.projects, request.workers,
        async program => program === 'claude' ? '[]' : '/abc/.git',
        async () => sessions, async () => Object.assign([], { unaccounted: [] }), async list => list, async list => list);
    store.state.workLog.push({ status: 'running', role: 'implement', sessionId: 'office', ticket: 'GH-97', requestId: 'r' });
    worker.emit('message', structuredClone(result));
    await both;
    for (const key of ['GH-22', 'GH-97'])
        expect(bridge.forProject(store as any, key)).toMatchObject({ complete: true, ownership: { status: 'owned' } });
    expect(bridge.current.sessions).toHaveLength(23);
    expect(worker.unref).toHaveBeenCalled();
    const next = bridge.refresh();
    expect(threads).toHaveLength(1);
    worker.emit('message', clear());
    await next;
    expect(bridge.current.sessions).toHaveLength(1);
});

test('a delayed answer gets no extra time and cannot clear a ticket', async () => {
    vi.useFakeTimers();
    const { bridge, store, threads } = setup();
    const read = bridge.refresh();
    vi.advanceTimersByTime(45001);
    threads[0].emit('message', clear());
    await read;
    expect(bridge.forProject(store as any, 'GH-7')).toMatchObject({ fresh: false, complete: false, ownership: { status: 'unavailable' } });
});

test.each([
    ['exit', 1, 'exit 1'],
    ['error', new Error('private fixture detail'), 'worker error'],
    ['timeout', null, 'no answer within 120000 ms'],
    ['message', null, 'the scan failed or its result could not be posted']
] as const)('a worker %s fails closed and late replies cannot answer a new refresh', async (event, payload, reason) => {
    vi.useFakeTimers();
    const { bridge, store, threads } = setup();
    const read = bridge.refresh();
    if (event === 'timeout') vi.advanceTimersByTime(120000);
    else threads[0].emit(event, payload);
    await read;
    expect(bridge.current.sources[0].detail).toBe(`The inventory worker could not complete (${reason}). Ownership remains unverified.`);
    expect(bridge.forProject(store as any, 'GH-7')).toMatchObject({ complete: false, ownership: { status: 'unavailable' } });
    expect(bridge.firstCompleteAt).toBe('');
    const second = bridge.refresh();
    threads[0].emit('message', clear());
    threads[0].emit('error', new Error('late'));
    threads[1].emit('message', { ...clear(), coverageComplete: false });
    expect((await second).complete).toBe(false);
});
