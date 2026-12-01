import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { command } from '../../../../server/workers/process';
import type { MaintenanceEditorSettlement } from '../../../../src/shared';
import type { ProcessWitness } from '../../../../server/maintenance/publication/process-generation';
import { SampledEditorWatch } from '../../../../server/maintenance/publication/sampled-editor-watch';
import { readSampledJournal } from '../../../../server/maintenance/publication/sampled-watch-journal';
import { detachedHook } from './support/detached-hook';

// Fake timer advances drive the cadence. The leader-fence suite exercises the actual fresh loop turn.
vi.mock('node:timers/promises', async importOriginal => ({
    ...await importOriginal<typeof import('node:timers/promises')>(), setImmediate: async () => {},
}));

const roots: string[] = [];
beforeEach(() => { vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date', 'performance'] }); });
afterEach(() => {
    vi.clearAllTimers(); vi.useRealTimers();
    for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function fixture() {
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'office-sampled-editor-')));
    roots.push(root);
    const worktree = join(root, 'repo'), binding = { attemptId: 'attempt-1', cloneId: 'clone-1', policyDigest: 'a'.repeat(64) };
    mkdirSync(worktree, { mode: 0o700 });
    writeFileSync(join(root, 'office-editor-clone'), binding.cloneId, { mode: 0o600 });
    const editor = { root, worktree, identity: binding.cloneId, base: 'b'.repeat(40), sampledWatch: binding };
    const key = '42@0000000000000001', calls: string[] = [], commands: string[] = [];
    const host = {
        tick: 0, deadline: 0, selected: false, holding: false, exited: false, selector: true,
        notice: (_name: string): void | Promise<void> => {}, malformed: '', unreadable: false, failClose: false, leaderState: 'Ss',
    };
    const notice = async (name: string) => { calls.push(name); await host.notice(name); };
    const execute = (async (program: string, args: string[]) => {
        commands.push(program + ' ' + args.join(' '));
        if (program === 'git' && args.includes('ls-tree')) return '100755 blob ' + 'a'.repeat(40) + '\t.husky/post-commit\0';
        if (program === 'git' && args.includes('cat-file')) return host.unreadable ? 'something start_new_session' : detachedHook('print(1)');
        if (program === '/bin/ps') {
            await notice('leader');
            return '91 91 ' + host.leaderState + '\n';
        }
        if (program === 'ps') {
            await notice('ps');
            return host.malformed === 'ps' ? 'broken' : '1 1 S Sun Nov 29 08:00:00 2026\n42 42 S Sun Nov 29 08:00:02 2026\n';
        }
        if (program === 'lsof') {
            const kind = host.selector ? 'select' : 'cwd';
            host.selector = !host.selector;
            const holder = kind === 'select' ? host.selected : host.holding;
            await notice(kind);
            if (host.malformed === kind) return 'p1\nfcwd\n';
            return 'p1\nfcwd\nn/\n' + (holder ? 'p42\nfcwd\nn' + root + '\n' : '');
        }
        throw new Error('Unexpected command');
    }) as typeof command;
    const factory = (): ProcessWitness => {
        const active = new Set<number>();
        let armed = new Set<number>();
        return {
            async arm(pids) { await notice('arm'); armed = new Set([...pids, ...active]); },
            async observe(pids) {
                await notice('observe');
                if (pids.some(pid => !armed.has(pid))) throw new Error('Unarmed PID');
                const ended = host.exited && active.delete(42) ? [key] : [];
                for (const pid of pids) active.add(pid);
                return { holders: pids.map(() => key), ended };
            },
            async close() { await notice('close'); if (host.failClose) throw new Error('Lost observer'); },
        };
    };
    const watch = (prior?: MaintenanceEditorSettlement) => new SampledEditorWatch(execute, editor,
        { interval: 100, settleInterval: 50, deadline: host.deadline, tick: () => performance.now() + host.tick, uid: 501 }, factory, prior);
    return { root, binding, editor, execute, host, calls, commands, watch };
}

const worker = 'fixture-worker';
const spawn = (watch: SampledEditorWatch) => watch.native.spawned(worker, 91);
const exit = (watch: SampledEditorWatch) => watch.native.exited(worker, 91, 0, null);
function complete(watch: SampledEditorWatch, success = true) {
    exit(watch);
    watch.native.drained(worker, 91, true);
    watch.returned(success);
}

test('an absent qualified witness factory refuses without a host read', () => {
    const f = fixture();
    expect(() => new SampledEditorWatch(f.execute, f.editor)).toThrow(/qualified process witness/);
    expect(f.commands).toEqual([]);
});

test('start waits for the full baseline before the provider can enter; a quiet return records no hook attribution', async () => {
    const { watch, host, calls, commands } = fixture(), w = watch();
    let release!: () => void, entered!: () => void, admitted = false;
    const atObserve = new Promise<void>(resolve => { entered = resolve; });
    host.notice = name => { if (name === 'observe') { entered(); return new Promise<void>(resolve => { release = resolve; }); } };
    const start = w.start().then(() => { admitted = true; });
    await atObserve;
    expect(admitted).toBe(false);
    host.notice = () => {}; release();
    await start;
    expect(calls).toEqual(['select', 'arm', 'ps', 'cwd', 'ps', 'observe']);
    spawn(w); await vi.advanceTimersByTimeAsync(100); complete(w);
    const receipt = await w.settle();
    expect(receipt).toMatchObject({ window: 'whole', coverage: 'complete', settled: true, outcome: 'not-observed',
        observations: [], payloads: [{ hook: 'post-commit', sha256: expect.stringMatching(/^[a-f0-9]{64}$/) }],
        sampledWatch: { version: 2, possibleHolders: 0, remainingHolders: 0 }, failedScans: 0, scans: 3 });
    expect(commands.filter(line => line.startsWith('ps '))).toEqual(Array(6).fill('ps -A -o pid=,pgid=,state=,lstart='));
    expect(commands.some(line => line.startsWith('/usr/bin/perl'))).toBe(false);
});

test.each(['select', 'cwd', 'ps', 'unarmed', 'unreadable', 'witness'] as const)('a failed %s baseline aborts before dispatch', async fault => {
    const { watch, host } = fixture();
    host.malformed = fault;
    if (fault === 'unarmed') host.holding = true;
    if (fault === 'unreadable') host.unreadable = true;
    if (fault === 'witness') host.notice = name => { if (name === 'observe') throw new Error('Generation unavailable'); };
    await expect(watch().start()).rejects.toThrow(/baseline/);
    expect(vi.getTimerCount()).toBe(0);
});

test.each([true, false])('a process moving outside the clone remains an obligation until its witnessed exit (%s)', async exited => {
    const f = fixture(), w = f.watch();
    await w.start(); spawn(w);
    f.host.selected = f.host.holding = true;
    await vi.advanceTimersByTimeAsync(100);
    f.host.selected = f.host.holding = false;
    f.host.exited = exited;
    complete(w);
    const receipt = await w.settle();
    expect(receipt).toMatchObject({ settled: exited, sampledWatch: { possibleHolders: 1, remainingHolders: exited ? 0 : 1 } });
    expect(receipt.observations).toEqual([]);
});

test.each(['selector', 'authoritative', 'overlap', 'previously seen'] as const)('a post-return %s holder permanently invalidates the watch', async which => {
    const f = fixture(), w = f.watch();
    await w.start();
    spawn(w); await vi.advanceTimersByTimeAsync(100);
    if (which === 'previously seen') {
        f.host.selected = f.host.holding = true;
        await vi.advanceTimersByTimeAsync(100);
    }
    f.host.selected = true;
    f.host.holding = which !== 'selector';
    if (which === 'overlap') {
        f.host.notice = name => {
            if (name !== 'cwd') return;
            complete(w);
            f.host.selected = f.host.holding = false;
            f.host.notice = () => {};
        };
        await vi.advanceTimersByTimeAsync(100);
    } else complete(w);
    const receipt = await w.settle();
    expect(receipt).toMatchObject({ settled: false, coverage: 'incomplete', unrecognizedHolders: 1 });
    expect(readSampledJournal(f.root, f.binding).unknown).toBe(true);
});

test.each(['failed', 'missing', 'late', 'lost witness'] as const)('a %s terminal observation cannot release the clone', async fault => {
    const f = fixture();
    f.host.deadline = 500;
    const w = f.watch();
    await w.start();
    spawn(w); await vi.advanceTimersByTimeAsync(100);
    if (fault === 'failed') complete(w, false);
    if (fault === 'late') {
        f.host.notice = stage => { if (stage === 'observe') f.host.tick = 501; };
        complete(w);
    }
    if (fault === 'lost witness') { f.host.failClose = true; complete(w); }
    const receipt = await w.settle();
    expect(receipt).toMatchObject({ settled: false, coverage: 'incomplete' });
});

test('a second live settlement performs a fresh guard and a restarted watch retains the partial scope', async () => {
    const f = fixture(), live = f.watch();
    await live.start(); spawn(live); await vi.advanceTimersByTimeAsync(100); complete(live);
    const first = await live.settle(), next = await live.settle();
    expect(next.window).toBe('whole');
    expect(next.sampledWatch?.journalSha256).not.toBe(first.sampledWatch?.journalSha256);
    const partial = await f.watch(next).settle();
    expect(partial).toMatchObject({ window: 'partial', coverage: 'incomplete', settled: true, scans: 5 });
    expect((await f.watch(partial).settle())).toMatchObject({ window: 'partial', coverage: 'incomplete', settled: true, scans: 6 });
    expect(await f.watch(first).settle()).toMatchObject({ window: 'partial', settled: false });
});

test('a holder appearing during a guard permanently consumes the old receipt and cannot borrow a generation from the earlier observer', async () => {
    const f = fixture(), live = f.watch();
    f.host.selected = f.host.holding = true;
    await live.start();
    f.host.selected = f.host.holding = false; f.host.exited = true;
    spawn(live); await vi.advanceTimersByTimeAsync(100); complete(live);
    const prior = await live.settle();
    expect(prior).toMatchObject({ settled: true, sampledWatch: { possibleHolders: 1, remainingHolders: 0 } });
    f.host.selected = f.host.holding = true;
    const guard = await f.watch(prior).settle();
    expect(guard).toMatchObject({ settled: false, window: 'partial' });
    expect(readSampledJournal(f.root, f.binding)).toMatchObject({ possibleHolders: 1, unknown: true });
    expect((await f.watch(prior).settle()).settled).toBe(false);
});

test('preparation alone cannot supply running coverage for an editor that exits between samples', async () => {
    const f = fixture(), w = f.watch();
    await w.start();
    await vi.advanceTimersByTimeAsync(300);
    spawn(w); complete(w);
    expect(await w.settle()).toMatchObject({ settled: false, coverage: 'incomplete' });
    expect(readSampledJournal(f.root, f.binding)).toMatchObject({
        baselineComplete: true, cleanReturned: true, nativeComplete: true, nativeWorkerId: worker, completedRunningSamples: 0,
    });
});

test('an empty bracket spanning native exit cannot pass under an earlier successful working observation', async () => {
    const f = fixture(), w = f.watch();
    await w.start(); spawn(w);
    await vi.advanceTimersByTimeAsync(100);
    f.host.notice = stage => {
        if (stage === 'observe') { f.host.notice = () => {}; exit(w); }
    };
    await vi.advanceTimersByTimeAsync(100);
    w.native.drained(worker, 91, true);
    w.returned(true);
    expect(await w.settle()).toMatchObject({ settled: false, unrecognizedHolders: 0, failedScans: 1 });
    expect(readSampledJournal(f.root, f.binding)).toMatchObject({ completedRunningSamples: 1, failedSamples: 1, nativeComplete: true });
});

test('a post-exit sighting during group drainage is retained even after all later samples are clear', async () => {
    const f = fixture(), w = f.watch();
    await w.start(); spawn(w); await vi.advanceTimersByTimeAsync(100);
    f.host.selected = true;
    exit(w);
    await vi.advanceTimersByTimeAsync(100);
    f.host.selected = false;
    w.native.drained(worker, 91, true);
    await vi.advanceTimersByTimeAsync(100);
    w.returned(true);
    expect(await w.settle()).toMatchObject({ settled: false, unrecognizedHolders: 1 });
    expect(readSampledJournal(f.root, f.binding)).toMatchObject({ unknown: true, nativeComplete: true });
});

test.each([true, false])('a delayed timer uses measured continuity without treating two seconds as a hard limit (%s)', async withinGap => {
    const f = fixture(), w = f.watch();
    await w.start(); spawn(w);
    await vi.advanceTimersByTimeAsync(100);
    f.host.tick += withinGap ? 15_000 : 33_000;
    await vi.advanceTimersByTimeAsync(100);
    complete(w);
    expect(await w.settle()).toMatchObject({ settled: withinGap });
    expect(readSampledJournal(f.root, f.binding).coverageWithinBounds).toBe(withinGap);
});

test.each(['long bracket within budget', 'read over budget', 'bracket over budget'] as const)('enforces separate read and bracket bounds (%s)', async mode => {
    const f = fixture(), w = f.watch();
    await w.start(); spawn(w);
    f.host.notice = () => { f.host.tick += mode === 'read over budget' ? 10_001 : mode === 'bracket over budget' ? 6_000 : 2_500; };
    await vi.advanceTimersByTimeAsync(100);
    f.host.notice = () => {};
    complete(w);
    const result = await w.settle();
    expect(result.settled).toBe(mode === 'long bracket within budget');
    expect(readSampledJournal(f.root, f.binding).failedSamples === 0).toBe(mode === 'long bracket within budget');
});

test.each(['missing spawn', 'worker changed', 'PID changed', 'nonzero exit', 'signal', 'unclean drain', 'missing drain'] as const)(
    'a mismatched or missing native boundary survives read-back (%s)', async fault => {
        const f = fixture(), w = f.watch();
        await w.start();
        if (fault !== 'missing spawn') spawn(w);
        await vi.advanceTimersByTimeAsync(100);
        w.native.exited(fault === 'worker changed' ? 'other-worker' : worker, fault === 'PID changed' ? 92 : 91,
            fault === 'nonzero exit' ? 1 : fault === 'signal' ? null : 0, fault === 'signal' ? 'SIGTERM' : null);
        if (fault !== 'missing drain') w.native.drained(worker, 91, fault !== 'unclean drain');
        w.returned(true);
        expect((await w.settle()).settled).toBe(false);
        expect(readSampledJournal(f.root, f.binding).nativeComplete).toBe(false);
    });

test.each([true, false])('a late native exit callback cannot certify a running bracket (holder=%s)', async holder => {
    const f = fixture(), watch = f.watch();
    await watch.start(); spawn(watch);
    await vi.advanceTimersByTimeAsync(100);
    f.host.selected = f.host.holding = holder;
    f.host.leaderState = 'SEs';
    await vi.advanceTimersByTimeAsync(100);
    f.host.selected = f.host.holding = false;
    f.host.exited = true;
    complete(watch);
    expect(await watch.settle()).toMatchObject({ settled: false, failedScans: 1, unrecognizedHolders: holder ? 1 : 0 });
    expect(readSampledJournal(f.root, f.binding)).toMatchObject({ completedRunningSamples: 1, failedSamples: 1, unknown: holder });
});
