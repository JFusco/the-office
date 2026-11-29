import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { HUSKY_HOOKS_PATH, provisionHuskyDispatchers } from '../../../../server/maintenance/publication/editor-hooks';
import { EditorHookWatch, launchWatch, settleEditorClone, takeWatch, unresolvedObservations } from '../../../../server/maintenance/publication/editor-settlement';
import { MaintenanceStop } from '../../../../server/maintenance/publication/maintenance-stop';
import { detachedHook, sleeper } from './support/detached-hook';
import type { MaintenancePublicationCandidate } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const sha = (text: string) => createHash('sha256').update(text).digest('hex');
const scratch = (prefix: string) => { const dir = realpathSync(mkdtempSync(resolve(tmpdir(), prefix))); cleanup.push(() => rmSync(dir, { recursive: true, force: true })); return dir; };
const PROGRAM = sleeper(1), BASE = 'b'.repeat(40), PY = '/usr/bin/python3';
const FAST = { interval: 2, settleInterval: 2, deadline: 5000 };
const T = (second: number) => `Sun Nov 29 08:00:${String(second).padStart(2, '0')} 2026`;

interface Host { pgid: number; state: string; start: string; cwd: string; executable: string; argv: string[] }
/** The kernel argument record `perl` prints for a process. */
const record = (row: Host) => {
    const argc = Buffer.alloc(4); argc.writeInt32LE(row.argv.length);
    return Buffer.concat([argc, Buffer.from(`${row.executable}\0\0`), ...row.argv.map(arg => Buffer.from(`${arg}\0`))]).toString('hex');
};
/**
 * A scripted host behind the injected runner. Each scan reads the process table, the working-directory inventory, the
 * candidates' arguments, then the table again. `timeline[n]` changes the table just before scan n's first read (from
 * 1); `between[n]` just before its second. The committed hooks are `hooks` (name to text).
 */
function host(hooks: Record<string, string>, timeline: Record<number, (table: Map<number, Host>) => void>,
    options: { between?: Record<number, (table: Map<number, Host>) => void>; failScan?: number[]; failArgs?: number[]; holders?: (raw: string, scan: number) => string; slow?: Record<number, number> } = {}) {
    const table = new Map<number, Host>([[1, { pgid: 1, state: 'Ss', start: T(0), cwd: '/', executable: '/sbin/launchd', argv: ['/sbin/launchd'] }]]);
    // `stage`: where the current scan is. A table read after a complete inventory is the scan's second; any other starts the next scan.
    let scan = 0, stage: 'idle' | 'table' | 'inventory' = 'idle';
    const calls: string[] = [];
    const execute = (async (program: string, args: string[]) => {
        calls.push(program === 'git' ? `git ${args[2]}` : program);
        if (program === 'git' && args.includes('ls-tree')) return Object.keys(hooks).map((name, index) => `100755 blob ${String(index).repeat(40)}\t.husky/${name}\0`).join('');
        if (program === 'git' && args.includes('cat-file')) return Object.values(hooks)[Number(args.at(-1)![0])];
        if (program === 'ps') {
            if (stage === 'inventory') { options.between?.[scan]?.(table); stage = 'idle'; }
            else { scan++; stage = 'idle'; timeline[scan]?.(table); if (options.failScan?.includes(scan)) throw new Error('ps exited 1'); stage = 'table'; }
            return [...table].map(([pid, row]) => `${String(pid).padStart(5)} ${String(row.pgid).padStart(5)} ${row.state.padEnd(4)} ${row.start}`).join('\n') + '\n';
        }
        if (program === 'lsof') {
            const full = [...table].map(([pid, row]) => `p${pid}\nfcwd\nn${row.cwd}`).join('\n') + '\n', raw = options.holders ? options.holders(full, scan) : full;
            if (options.slow?.[scan]) await new Promise(done => setTimeout(done, options.slow![scan]));
            // An inventory missing a directory fails the scan before its second table read.
            const lines = raw.split('\n');
            stage = lines.filter(line => line[0] === 'p').length === lines.filter(line => line[0] === 'n').length ? 'inventory' : 'idle';
            return raw;
        }
        if (program === '/usr/bin/perl') {
            const row = table.get(Number(args.at(-1)));
            if (!row || options.failArgs?.includes(scan)) throw new Error('/usr/bin/perl exited 3');
            return record(row);
        }
        throw new Error(`unexpected ${program} ${args.join(' ')}`);
    }) as unknown as typeof command;
    return { execute, table, calls, scans: () => scan };
}
const clone = () => { const root = scratch('office-settle-'), worktree = resolve(root, 'repo'); mkdirSync(worktree); return { root, worktree, base: BASE, identity: `id-${root}` }; };
/** The committed program running detached in `cwd`, as the supported launcher starts it. */
const detached = (cwd: string, extra: Partial<Host> = {}): Host => ({ pgid: 500, state: 'Ss', start: T(1), cwd, executable: PY, argv: [PY, '-c', PROGRAM], ...extra });
const whole = async (watch: EditorHookWatch) => { await watch.start(); watch.returned(); return watch.settle(); };
const HOOKS = { 'post-commit': detachedHook(PROGRAM) };

test('a committed program seen running in the clone and then gone, through the whole window, is completed: it ran and ended, nothing more', async () => {
    const editor = clone();
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true, window: 'whole', failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0, reasons: [],
        payloads: [{ hook: 'post-commit', sha256: sha(PROGRAM) }] });
    expect(settlement.observations).toEqual([{ hook: 'post-commit', payloadSha256: sha(PROGRAM), pid: 500, pgid: 500, processStart: T(1), argsSha256: sha(JSON.stringify([PY, '-c', PROGRAM])),
        firstSeen: expect.any(String), lastSeen: expect.any(String), goneBy: expect.any(String) }]);
    expect(settlement).not.toHaveProperty('outputs');
});

test('nothing seen is not-observed, even beside a worker-written marker claiming the hook completed', async () => {
    const editor = clone();
    mkdirSync(resolve(editor.worktree, 'graphify-out'));
    writeFileSync(resolve(editor.worktree, 'graphify-out', 'hook-completed'), 'post-commit completed\n');
    const h = host(HOOKS, {});
    expect(await whole(new EditorHookWatch(h.execute, editor, FAST))).toMatchObject({ outcome: 'not-observed', settled: true, window: 'whole', observations: [], reasons: [] });
});

test('only exact arguments of a session leader in the clone link: elsewhere, a group without a session, other argument boundaries or another interpreter never do', async () => {
    const editor = clone(), other = scratch('office-settle-other-');
    const h = host(HOOKS, { 1: t => {
        t.set(600, detached(other, { pgid: 600 }));
        // Its own group, but not its own session.
        t.set(601, detached(editor.worktree, { pgid: 601, state: 'S' }));
        t.set(602, detached(editor.worktree, { pgid: 77 }));
        // The same displayed text, split into other arguments, or with one more.
        t.set(603, detached(editor.worktree, { pgid: 603, argv: [PY, '-c', ...PROGRAM.split(' ')] }));
        t.set(604, detached(editor.worktree, { pgid: 604, argv: [PY, '-c', PROGRAM, 'extra'] }));
        t.set(605, detached(editor.worktree, { pgid: 605, executable: '/bin/sh', argv: ['/bin/sh', '-c', PROGRAM] }));
    }, 2: t => { for (const pid of [601, 602, 603, 604, 605]) t.delete(pid); } });
    // The other checkout's run is still going and does not hold this clone.
    expect(await whole(new EditorHookWatch(h.execute, editor, FAST))).toMatchObject({ outcome: 'not-observed', settled: true, observations: [], reasons: [] });
});

test('a process id reused between the reads earns no credit, and a linked process is gone only when its instance is', async () => {
    const editor = clone();
    // Scan 1: the matching process is replaced by another under the same id before the second read.
    const replaced = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) },
        { between: { 1: t => t.set(500, detached(editor.worktree, { start: T(9), argv: ['/bin/sleep', '30'], executable: '/bin/sleep' })) } });
    expect(await whole(new EditorHookWatch(replaced.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', settled: true, observations: [], failedScans: 1 });
    // A linked instance that changes its displayed arguments is still running: it ends only when its instance does.
    let clock = 0;
    const now = () => new Date(Date.UTC(2026, 10, 29, 13, 0, clock++));
    const renamed = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 2: t => { t.get(500)!.argv = [PY, 'renamed']; }, 4: t => t.delete(500) });
    const settlement = await whole(new EditorHookWatch(renamed.execute, editor, { ...FAST, now }));
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true });
    expect(settlement.observations).toHaveLength(1);
    expect(Date.parse(settlement.observations[0].goneBy!)).toBeGreaterThan(Date.parse(settlement.observations[0].lastSeen));
    expect(renamed.scans()).toBe(4);
});

test('a watch that began after the editor launched reads nothing from the clone\'s Git and credits nothing, but still waits for quiet', async () => {
    const editor = clone();
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 2: t => t.delete(500) });
    const settlement = await new EditorHookWatch(h.execute, editor, FAST).settle();
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, window: 'partial', payloads: [], observations: [], unrecognizedHolders: 1 });
    expect(settlement.reasons.join(' ')).toMatch(/began after the editor launched/);
    expect(h.calls.filter(call => call.startsWith('git'))).toEqual([]);
});

test('an unreadable scan, an unread argument record of a live candidate, or an incomplete inventory certify nothing', async () => {
    const editor = clone();
    const failed = host(HOOKS, { 2: t => t.set(500, detached(editor.worktree)), 4: t => t.delete(500) }, { failScan: [1] });
    expect(await whole(new EditorHookWatch(failed.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1, reasons: [expect.stringMatching(/1 of \d+ scans could not be read/)] });
    const unread = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) }, { failArgs: [1] });
    expect(await whole(new EditorHookWatch(unread.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1 });
    // A holder with no directory in the inventory: no scan can settle until a complete inventory shows the clone quiet.
    const incomplete = host(HOOKS, {}, { holders: (raw, scan) => scan < 4 ? `${raw}p900\nfcwd\n` : raw });
    const settlement = await whole(new EditorHookWatch(incomplete.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 3 });
    const never = host(HOOKS, {}, { holders: raw => `${raw}p900\nfcwd\n` });
    expect(await whole(new EditorHookWatch(never.execute, editor, { ...FAST, deadline: 30 }))).toMatchObject({ outcome: 'timed-out', settled: false });
});

test('a holder no committed program explains, once gone, settles the clone but credits nothing', async () => {
    const editor = clone();
    const h = host(HOOKS, { 2: t => t.set(700, { pgid: 700, state: 'Ss', start: T(3), cwd: resolve(editor.worktree, 'src'), executable: '/bin/sleep', argv: ['/bin/sleep', '30'] }), 4: t => t.delete(700) });
    expect(await whole(new EditorHookWatch(h.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', settled: true, unrecognizedHolders: 1, observations: [] });
});

test('the same program committed in two hooks settles the clone with the hook unknown', async () => {
    const editor = clone();
    const h = host({ 'post-checkout': detachedHook(PROGRAM), 'post-commit': detachedHook(PROGRAM) }, { 1: t => t.set(500, detached(editor.worktree)), 2: t => t.delete(500) });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, observations: [expect.objectContaining({ hook: 'post-checkout|post-commit', ambiguous: true, goneBy: expect.any(String) })] });
    expect(settlement.reasons.join(' ')).toMatch(/which hook ran is not known/);
});

test('a hook program the harness cannot take literally is inconclusive; a candidate with no detached hook is not-observed', async () => {
    const editor = clone();
    const unreadable = host({ 'post-commit': detachedHook('\nprint("x")\n') }, {});
    expect(await whole(new EditorHookWatch(unreadable.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', payloads: [{ hook: 'post-commit', sha256: '', unreadable: expect.any(String) }] });
    const none = host({}, {});
    expect(await whole(new EditorHookWatch(none.execute, editor, FAST))).toMatchObject({ outcome: 'not-observed', payloads: [], reasons: [] });
});

test('a clear scan only after the deadline is a timeout; recovery\'s zero deadline is exactly one scan', async () => {
    const editor = clone();
    // The holder is gone at scan 3, but that scan's inventory answers only after the deadline: its clear result is late.
    const late = host(HOOKS, { 1: t => t.set(700, { pgid: 700, state: 'Ss', start: T(3), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] }), 3: t => t.delete(700) }, { slow: { 3: 80 } });
    const expired = await whole(new EditorHookWatch(late.execute, editor, { interval: 2, settleInterval: 500, deadline: 30 }));
    expect(expired).toMatchObject({ outcome: 'timed-out', settled: false, scans: 3 });
    const once = host(HOOKS, {});
    expect(await new EditorHookWatch(once.execute, editor, { ...FAST, deadline: 0 }).settle()).toMatchObject({ settled: true, scans: 1, window: 'partial' });
});

test('a seeded program from an earlier settlement keeps the clone until its instance ends, wherever it now works', async () => {
    const editor = clone(), elsewhere = scratch('office-settle-moved-');
    const seed = [{ hook: 'post-commit', payloadSha256: sha(PROGRAM), pid: 500, pgid: 500, processStart: T(1), argsSha256: '', firstSeen: '', lastSeen: '' }];
    const running = host(HOOKS, { 1: t => t.set(500, detached(elsewhere)) });
    expect(await new EditorHookWatch(running.execute, editor, { ...FAST, deadline: 0 }, seed).settle()).toMatchObject({ settled: false, outcome: 'timed-out', holdersAtEnd: 0 });
    const ended = host(HOOKS, {});
    expect(await new EditorHookWatch(ended.execute, editor, { ...FAST, deadline: 0 }, seed).settle()).toMatchObject({ settled: true, outcome: 'inconclusive', observations: [expect.objectContaining({ pid: 500, goneBy: expect.any(String) })] });
    // An id reused by another process is not the seeded instance.
    const reused = host(HOOKS, { 1: t => t.set(500, detached(elsewhere, { start: T(8) })) });
    expect(await new EditorHookWatch(reused.execute, editor, { ...FAST, deadline: 0 }, seed).settle()).toMatchObject({ settled: true });
});

test('a timed-out clone is recorded and read back, stops the handback and keeps the clone', async () => {
    const editor = clone(), data = scratch('office-settle-store-');
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) });
    const path = resolve(data, 'office.sqlite'), project = projectById('cms-field-vocabulary');
    const store = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => store.close());
    const progress = { index: 0, key: 'k', editor: { ...editor, gitDir: resolve(editor.worktree, '.git'), branch: 'b', source: { gitCommonDir: '/g', worktree: '/w' }, configSha256: '', hooksSha256: '', verified: true, at: '' } } as MaintenancePublicationCandidate;
    store.state.maintenance = { runs: [{ id: 'run-1', steps: [], publication: { version: 1, candidates: [progress], evidence: [] } } as any], lastDaily: '', lastWeekly: '', ledger: '' };
    const watch = new EditorHookWatch(h.execute, progress.editor!, { ...FAST, deadline: 30 });
    await watch.start(); watch.returned();
    const stop = await settleEditorClone(store, progress, watch).then(() => undefined, error => error);
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(stop).toMatchObject({ kind: 'authority', message: expect.stringMatching(/still in use after the editor returned.*preserve it for reconciliation/) });
    const reopened = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => reopened.close());
    const saved = (reopened.state.maintenance!.runs[0] as any).publication.candidates[0];
    expect(saved.proposalStep).toBeUndefined();
    expect(saved.editor.settlements).toEqual([expect.objectContaining({ outcome: 'timed-out', settled: false, holdersAtEnd: 1, observations: [expect.objectContaining({ pid: 500, hook: 'post-commit', processStart: T(1) })] })]);
    expect(saved.editor.settlements[0].observations[0].goneBy).toBeUndefined();
});

test('a settled clone\'s record is returned, not saved; an imported or unverified clone is not settled again', async () => {
    const editor = clone();
    const saves: string[] = [];
    const store = { save: () => { saves.push('save'); } } as unknown as Store;
    const settled = { index: 0, key: 'k', editor: { ...editor, verified: true } } as any;
    expect(await settleEditorClone(store, settled, new EditorHookWatch(host({}, {}).execute, editor, FAST))).toMatchObject({ settled: true });
    expect(settled.editor.settlements).toBeUndefined();
    expect(saves).toEqual([]);
    const h = host({}, {});
    for (const record of [{ verified: true, imported: 'a'.repeat(40) }, { verified: false }])
        expect(await settleEditorClone(store, { index: 0, key: 'k', editor: { ...editor, ...record } } as any, new EditorHookWatch(h.execute, editor, FAST))).toBeUndefined();
    expect(h.scans()).toBe(0);
});

test('a launch watch is held per service and clone, and taken once', () => {
    const one = {} as Store, two = {} as Store, editor = clone();
    const watch = launchWatch(one, host({}, {}).execute, editor, FAST);
    expect(takeWatch(two, editor)).toBeUndefined();
    expect(takeWatch(one, { identity: 'other' })).toBeUndefined();
    expect(takeWatch(one, editor)).toBe(watch);
    expect(takeWatch(one, editor)).toBeUndefined();
});

/** The real host: Husky's dispatcher runs the committed post-commit, which starts its program detached; ps, lsof and the argument record see it. */
test.runIf(process.platform === 'darwin')('a real commit in the clone dispatches the committed hook, whose detached program is seen running and then gone', async () => {
    const root = scratch('office-settle-real-'), worktree = resolve(root, 'repo');
    mkdirSync(worktree);
    const env = { PATH: process.env.PATH!, HOME: root, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
    const git = (...args: string[]) => execFileSync('git', args, { cwd: worktree, env, encoding: 'utf8' }).trim();
    git('init', '-q', '--template=', '-b', 'main');
    git('config', 'user.name', 'F'); git('config', 'user.email', 'f@example.invalid');
    mkdirSync(resolve(worktree, '.husky'));
    const program = sleeper(2);
    writeFileSync(resolve(worktree, '.husky', 'post-commit'), detachedHook(program), { mode: 0o755 });
    git('add', '.husky'); git('commit', '-q', '-m', 'hooks');
    const base = git('rev-parse', 'HEAD');
    git('config', 'core.hooksPath', HUSKY_HOOKS_PATH);
    provisionHuskyDispatchers(worktree);
    const watch = new EditorHookWatch(command, { root, worktree, base }, { interval: 50, settleInterval: 100, deadline: 20000 });
    await watch.start();
    writeFileSync(resolve(worktree, 'x.md'), 'x\n');
    git('add', 'x.md'); git('commit', '-q', '-m', 'fix: x');
    watch.returned();
    const settlement = await watch.settle();
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true, window: 'whole', failedScans: 0, unrecognizedHolders: 0, payloads: [{ hook: 'post-commit', sha256: sha(program) }] });
    expect(settlement.observations).toHaveLength(1);
    const [seen] = settlement.observations;
    expect(seen.pid).toBe(seen.pgid);
    expect(seen.processStart).toMatch(/\d{2}:\d{2}:\d{2} \d{4}$/);
    expect(Date.parse(seen.goneBy!)).toBeGreaterThanOrEqual(Date.parse(seen.firstSeen));
}, 30000);

test('the programs to follow are each instance once, as its latest settlement recorded it', () => {
    const seen = (extra: object) => ({ hook: 'post-commit', payloadSha256: 'p', pid: 500, pgid: 500, processStart: T(1), argsSha256: '', firstSeen: '', lastSeen: '', ...extra });
    const settlement = (observations: object[]) => ({ observations }) as any;
    expect(unresolvedObservations({ settlements: [settlement([seen({})]), settlement([seen({ lastSeen: 'later' })])] })).toEqual([seen({ lastSeen: 'later' })]);
    // Seen to end by a later settlement: not followed again. Another instance under the same id still is.
    expect(unresolvedObservations({ settlements: [settlement([seen({})]), settlement([seen({ goneBy: 'gone' }), seen({ processStart: T(5) })])] })).toEqual([seen({ processStart: T(5) })]);
    expect(unresolvedObservations({})).toEqual([]);
});
