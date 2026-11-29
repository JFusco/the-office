import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync, writeSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { HUSKY_HOOKS_PATH, provisionHuskyDispatchers } from '../../../../server/maintenance/publication/editor-hooks';
import { assertAccounted, checkpointedObservations, checkpointWrites, EditorHookWatch, launchWatch, settleEditorClone, takeWatch, unresolvedObservations, watchAccounted } from '../../../../server/maintenance/publication/editor-settlement';
import { MaintenanceStop } from '../../../../server/maintenance/publication/maintenance-stop';
import { detachedHook, sleeper } from './support/detached-hook';
import type { MaintenancePublicationCandidate } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const sha = (text: string) => createHash('sha256').update(text).digest('hex');
const scratch = (prefix: string) => { const dir = realpathSync(mkdtempSync(resolve(tmpdir(), prefix))); cleanup.push(() => rmSync(dir, { recursive: true, force: true })); return dir; };
const PROGRAM = sleeper(1), BASE = 'b'.repeat(40), PY = '/usr/bin/python3';
const FAST = { interval: 2, settleInterval: 2, deadline: 5000 };
/** A settling deadline on an injected monotonic clock that stands still until `cross()` moves it past the deadline. */
const deadlineClock = (deadline = 1000) => {
    let at = 0;
    return { timing: { interval: 2, settleInterval: 2, deadline, tick: () => at }, cross: () => { at = deadline + 1; } };
};
const T = (second: number) => `Sun Nov 29 08:00:${String(second).padStart(2, '0')} 2026`;

interface Host { pgid: number; state: string; start: string; cwd: string; executable: string; argv: string[] }
const hex = (text: string) => Buffer.from(text, 'utf8').toString('hex');
const PYTHON_NAME = /^python(\d+(\.\d+)*)?$/i;
/** What the helper prints for a process, given the committed programs: `none`, or the index of the one it runs. */
const helperAnswer = (row: Host, programs: string[]) => {
    if (row.argv.length !== 3 || row.argv[0] !== row.executable || row.argv[1] !== '-c' || !PYTHON_NAME.test(row.executable.split('/').pop()!)) return 'none';
    const index = programs.indexOf(row.argv[2]);
    return index < 0 ? 'none' : `match ${index}`;
};
/**
 * A scripted host behind the injected runner. Each scan reads the process table, the working-directory inventory, the
 * candidates' arguments, then the table again. `timeline[n]` changes the table just before scan n's first read (from
 * 1); `between[n]` just before its second. The committed hooks are `hooks` (name to text).
 */
function host(hooks: Record<string, string>, timeline: Record<number, (table: Map<number, Host>) => void>,
    options: { between?: Record<number, (table: Map<number, Host>) => void>; failScan?: number[]; failArgs?: number[]; holders?: (raw: string, scan: number) => string; slow?: Record<number, number>; slowArgs?: number; failArgsFor?: number[]; failFrom?: number; failSecond?: number[]; gate?: { scan: number; open: Promise<void> } } = {}) {
    const table = new Map<number, Host>([[1, { pgid: 1, state: 'Ss', start: T(0), cwd: '/', executable: '/sbin/launchd', argv: ['/sbin/launchd'] }]]);
    // `stage`: where the current scan is. A table read after a complete inventory is the scan's second; any other starts the next scan.
    let scan = 0, stage: 'idle' | 'table' | 'inventory' = 'idle';
    const calls: string[] = [];
    const execute = (async (program: string, args: string[]) => {
        calls.push(program === 'git' ? `git ${args[2]}` : program);
        if (program === 'git' && args.includes('ls-tree')) return Object.keys(hooks).map((name, index) => `100755 blob ${String(index).repeat(40)}\t.husky/${name}\0`).join('');
        if (program === 'git' && args.includes('cat-file')) return Object.values(hooks)[Number(args.at(-1)![0])];
        if (program === 'ps') {
            if (stage === 'inventory') { options.between?.[scan]?.(table); stage = 'idle'; if (options.failSecond?.includes(scan)) throw new Error('ps exited 1'); }
            else {
                scan++; stage = 'idle';
                if (options.gate?.scan === scan) await options.gate.open;
                timeline[scan]?.(table);
                if (options.failScan?.includes(scan) || (options.failFrom !== undefined && scan >= options.failFrom)) throw new Error('ps exited 1');
                stage = 'table';
            }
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
            if (options.slowArgs) await new Promise(done => setTimeout(done, options.slowArgs));
            const pid = Number(args[2]), row = table.get(pid), programs = args.slice(3).map(text => Buffer.from(text, 'hex').toString('utf8'));
            if (!row || options.failArgs?.includes(scan) || options.failArgsFor?.includes(pid)) throw new Error('/usr/bin/perl exited 3');
            return helperAnswer(row, programs);
        }
        throw new Error(`unexpected ${program} ${args.join(' ')}`);
    }) as unknown as typeof command;
    return { execute, table, calls, scans: () => scan };
}
/** A clone root as the harness makes it: a private directory with its identity marker and its `repo`. */
const clone = () => {
    const root = scratch('office-settle-'), worktree = resolve(root, 'repo'), identity = `id-${root}`;
    mkdirSync(worktree);
    writeFileSync(resolve(root, 'office-editor-clone'), identity, { mode: 0o600 });
    return { root, worktree, base: BASE, identity };
};
const LOG = 'office-editor-watch.log';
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
    expect(settlement.observations).toEqual([{ hook: 'post-commit', payloadSha256: sha(PROGRAM), pid: 500, pgid: 500, processStart: T(1), argsSha256: sha(JSON.stringify(['-c', PROGRAM])),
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
    }, 3: t => { for (const pid of [601, 602, 603, 604, 605]) t.delete(pid); } });
    // They are all seen during the editor's run (scans 1 and 2) and gone before any inventory after the return.
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    for (let tries = 0; tries < 400 && h.scans() < 3; tries++) await new Promise(done => setTimeout(done, 2));
    watch.returned();
    // The other checkout's run is still going and does not hold this clone.
    expect(await watch.settle()).toMatchObject({ outcome: 'not-observed', settled: true, observations: [], reasons: [] });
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
    // Long enough for one complete scan after the return, which records the holder before the deadline.
    const watch = new EditorHookWatch(h.execute, progress.editor!, { ...FAST, deadline: 200 });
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
    writeFileSync(resolve(root, 'office-editor-clone'), 'real-clone', { mode: 0o600 });
    const watch = new EditorHookWatch(command, { root, worktree, base, identity: 'real-clone' }, { interval: 50, settleInterval: 100, deadline: 20000 });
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

test('the programs to follow are each instance once, as last recorded; an instance any record saw end is not followed again', () => {
    const { root, identity } = clone();
    const seen = (extra: object) => ({ hook: 'post-commit', payloadSha256: 'p', pid: 500, pgid: 500, processStart: T(1), argsSha256: '', firstSeen: '', lastSeen: '', ...extra });
    const settlement = (observations: object[]) => ({ observations }) as any;
    expect(unresolvedObservations({ root, identity, settlements: [settlement([seen({})]), settlement([seen({ lastSeen: 'later' })])] })).toEqual([seen({ lastSeen: 'later' })]);
    // Seen to end by any record, in either order: not followed again. Another instance under the same id still is.
    expect(unresolvedObservations({ root, identity, settlements: [settlement([seen({})]), settlement([seen({ goneBy: 'gone' }), seen({ processStart: T(5) })])] })).toEqual([seen({ processStart: T(5) })]);
    expect(unresolvedObservations({ root, identity, settlements: [settlement([seen({ goneBy: 'gone' })]), settlement([seen({})])] })).toEqual([]);
    expect(unresolvedObservations({ root, identity })).toEqual([]);
});

test('each link and end is checkpointed in the clone root, and recovery follows the checkpoint before any settlement exists', async () => {
    const editor = clone();
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    const path = resolve(editor.root, LOG);
    for (let tries = 0; tries < 200 && !existsSync(path); tries++) await new Promise(done => setTimeout(done, 5));
    // A crash here: no settlement was ever recorded, only the watch's checkpoint.
    expect(unresolvedObservations({ ...editor })).toEqual([expect.objectContaining({ pid: 500, processStart: T(1), hook: 'post-commit' })]);
    expect(lstatSync(path).mode & 0o777).toBe(0o600);
    h.table.delete(500);
    watch.returned();
    expect(await watch.settle()).toMatchObject({ settled: true, outcome: 'completed' });
    expect(unresolvedObservations({ ...editor })).toEqual([]);
    // Appended, never rewritten: the link and its end, one line each.
    expect(readFileSync(path, 'utf8').trim().split('\n').map(line => JSON.parse(line).event)).toEqual(['linked', 'ended']);
    // A checkpoint that is not the watch's own file, ends mid-line, or holds a line not as the watch writes it, is refused.
    const valid = readFileSync(path, 'utf8');
    for (const [text, reason] of [
        [valid.slice(0, -5), /incomplete line/],
        [`${valid}{"event":"linked","pid":"x"}\n`, /malformed/],
        [`${valid}{"event":"ended","pid":600,"processStart":"","goneBy":"2026-11-29T13:00:00.000Z"}\n`, /malformed/],
        [`${valid}{"event":"ended","pid":600,"processStart":"${T(2)}","goneBy":"soon"}\n`, /malformed/],
        [`${valid}{"event":"moved","pid":600,"processStart":"${T(2)}"}\n`, /malformed/],
        // An empty file or a lone newline is a write cut short; a blank line inside is not the watch's.
        ['', /incomplete line/],
        ['\n', /malformed/],
        [valid.replace('\n', '\n\n'), /malformed/],
        // Dates and fields exactly as the watch writes them.
        [`${valid}{"event":"ended","pid":600,"processStart":"${T(2)}","goneBy":"2026-02-30T13:00:00.000Z"}\n`, /malformed/],
        [`${valid}{"event":"ended","pid":600,"processStart":"Sun Nov 29 25:00:00 2026","goneBy":"2026-11-29T13:00:00.000Z"}\n`, /malformed/],
        [`${valid.split('\n')[0].replace('"event":"linked"', '"event":"linked","extra":1')}\n`, /malformed/],
        [`${valid.split('\n')[0].replace(/"argsSha256":"[0-9a-f]{64}"/, '"argsSha256":"a"')}\n`, /malformed/],
        // A start that is no calendar date, or names the wrong weekday.
        [`${valid}{"event":"ended","pid":600,"processStart":"Sun Feb 31 08:00:00 2026","goneBy":"2026-11-29T13:00:00.000Z"}\n`, /malformed/],
        [`${valid}{"event":"ended","pid":600,"processStart":"Mon Nov 29 08:00:01 2026","goneBy":"2026-11-29T13:00:00.000Z"}\n`, /malformed/],
    ] as const) { writeFileSync(path, text); expect(() => checkpointedObservations(editor)).toThrow(reason); }
    // An end for an instance the store saved, with no link line, still loads, as does a correctly dated leap day.
    writeFileSync(path, `{"event":"ended","pid":600,"processStart":"${T(2)}","goneBy":"2026-11-29T13:00:00.000Z"}\n{"event":"ended","pid":601,"processStart":"Tue Feb 29 08:00:00 2028","goneBy":"2028-02-29T13:00:00.000Z"}\n`);
    expect(checkpointedObservations(editor)).toEqual([expect.objectContaining({ pid: 600, goneBy: '2026-11-29T13:00:00.000Z' }), expect.objectContaining({ pid: 601 })]);
    rmSync(path); symlinkSync('/dev/null', path);
    expect(() => checkpointedObservations(editor)).toThrow(/not a private regular file/);
});

test('a settlement that finished before the handback asked is scanned once more, and a clone in use again is not settled', async () => {
    const editor = clone();
    const h = host(HOOKS, {});
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start(); watch.returned();
    // The watch settles by itself, across the scheduler's yield.
    for (let tries = 0; tries < 200 && h.scans() < 2; tries++) await new Promise(done => setTimeout(done, 5));
    await new Promise(done => setTimeout(done, 20));
    const quiet = h.scans();
    h.table.set(700, { pgid: 700, state: 'Ss', start: T(3), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] });
    const settlement = await watch.settle();
    expect(settlement).toMatchObject({ settled: false, holdersAtEnd: 1 });
    expect(h.scans()).toBe(quiet + 1);
    expect(settlement.reasons.join(' ')).toMatch(/at the handback found the clone in use/);
});

test('an argument record that could not be read leaves the window inconclusive even when its process exits, and a holder unread at the deadline is counted', async () => {
    const editor = clone();
    // Scan 1: process 501's record cannot be read and it exits before the second table read; process 500 links and later ends.
    const h = host(HOOKS, { 1: t => { t.set(500, detached(editor.worktree)); t.set(501, detached(editor.worktree, { pgid: 501, start: T(2) })); }, 3: t => t.delete(500) },
        { between: { 1: t => t.delete(501) }, failArgsFor: [501] });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1 });
    expect(settlement.observations).toEqual([expect.objectContaining({ pid: 500, goneBy: expect.any(String) })]);
    // A holder whose record is never readable: the timeout still reports it working in the clone.
    const stuck = host(HOOKS, { 1: t => t.set(600, detached(editor.worktree, { pgid: 600 })) }, { failArgsFor: [600] });
    expect(await whole(new EditorHookWatch(stuck.execute, editor, { ...FAST, deadline: 20 }))).toMatchObject({ outcome: 'timed-out', settled: false, holdersAtEnd: 1 });
});

test('once the settling deadline passes during a scan, no further read starts', async () => {
    const editor = clone();
    const holders = (pid: number): Host => ({ pgid: pid, state: 'Ss', start: T(4), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] });
    // After the editor returns, three session leaders hold the clone, and each argument read takes 60 ms.
    const h = host(HOOKS, { 2: t => { t.set(701, holders(701)); t.set(702, holders(702)); t.set(703, holders(703)); } }, { slowArgs: 60 });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, { interval: 2, settleInterval: 2, deadline: 30 }));
    expect(settlement).toMatchObject({ outcome: 'timed-out', settled: false });
    expect(h.calls.filter(call => call === '/usr/bin/perl')).toHaveLength(1);
});

test('a holder that starts its session or the committed program after an earlier sample is linked then, and followed until it ends', async () => {
    const editor = clone();
    // Scan 1: a child in the clone, not yet leading its session. Scan 2: its own session, still the launcher's arguments.
    // Scan 3: the committed program, under the same id and start time.
    const h = host(HOOKS, {
        1: t => t.set(500, detached(editor.worktree, { pgid: 77, state: 'S', argv: [PY, '-c', 'import os, subprocess, sys'] })),
        2: t => { Object.assign(t.get(500)!, { pgid: 500, state: 'Ss' }); },
        3: t => { t.get(500)!.argv = [PY, '-c', PROGRAM]; },
        6: t => t.delete(500),
    });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    for (let tries = 0; tries < 400 && h.scans() < 4; tries++) await new Promise(done => setTimeout(done, 2));
    watch.returned();
    const settlement = await watch.settle();
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true, unrecognizedHolders: 0 });
    expect(settlement.observations).toEqual([expect.objectContaining({ pid: 500, processStart: T(1), goneBy: expect.any(String) })]);
});

test('a holder that starts between a scan\'s table read and its inventory is classified by the next scan, not counted unrecognized', async () => {
    const editor = clone();
    // After the editor returns, process 500 appears in scan 2's inventory and second table read only, then links in scan 3.
    const h = host(HOOKS, { 4: t => t.delete(500) }, { holders: (raw, scan) => scan === 2 ? `${raw}p500\nfcwd\nn${editor.worktree}\n` : raw,
        between: { 2: t => t.set(500, detached(editor.worktree)) } });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true, unrecognizedHolders: 0, observations: [expect.objectContaining({ pid: 500, goneBy: expect.any(String) })] });
});

test('a holder seen after the return and never linked is unrecognized, even when it showed in only one table read; one linked later is not', async () => {
    const editor = clone();
    const sleeper_ = (pid: number): Host => ({ pgid: pid, state: 'Ss', start: T(6), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] });
    // Scan 2 (after the return): a sleep process shows in the inventory and the second table read only, then is gone.
    const brief = host(HOOKS, { 3: t => t.delete(800) }, { holders: (raw, scan) => scan === 2 ? `${raw}p800\nfcwd\nn${editor.worktree}\n` : raw, between: { 2: t => t.set(800, sleeper_(800)) } });
    const shown = await whole(new EditorHookWatch(brief.execute, editor, FAST));
    expect(shown).toMatchObject({ outcome: 'inconclusive', unrecognizedHolders: 1 });
    // The launcher's child in both reads after the return, before its session and program, then linked: not unrecognized.
    const child = host(HOOKS, {
        2: t => t.set(500, detached(editor.worktree, { pgid: 77, state: 'S', argv: [PY, '-c', 'import os, subprocess, sys'] })),
        3: t => Object.assign(t.get(500)!, { pgid: 500, state: 'Ss', argv: [PY, '-c', PROGRAM] }),
        5: t => t.delete(500),
    });
    expect(await whole(new EditorHookWatch(child.execute, editor, FAST))).toMatchObject({ outcome: 'completed', unrecognizedHolders: 0 });
});

test('a holder whose id names another process in the second read fails that scan, even when it is already linked', async () => {
    const editor = clone();
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 4: t => t.delete(500) }, { between: { 2: t => { t.get(500)!.start = T(9); } } });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    for (let tries = 0; tries < 400 && h.scans() < 3; tries++) await new Promise(done => setTimeout(done, 2));
    watch.returned();
    expect(await watch.settle()).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1 });
});

test('a checkpoint that cannot be written records one reason, is retried before any host read, and a recovered write keeps the link', async () => {
    const editor = clone();
    chmodSync(editor.root, 0o500);
    cleanup.unshift(() => chmodSync(editor.root, 0o700));
    // From scan 4 on, no process-table read succeeds again.
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) }, { failFrom: 4 });
    const watch = new EditorHookWatch(h.execute, editor, { ...FAST, interval: 5, deadline: 50 });
    await watch.start();
    for (let tries = 0; tries < 400 && h.scans() < 3; tries++) await new Promise(done => setTimeout(done, 2));
    // Write access returns while every process-table read fails: the pending link is still written, first thing.
    chmodSync(editor.root, 0o700);
    for (let tries = 0; tries < 400 && !existsSync(resolve(editor.root, LOG)); tries++) await new Promise(done => setTimeout(done, 2));
    expect(checkpointedObservations(editor)).toEqual([expect.objectContaining({ pid: 500, processStart: T(1) })]);
    watch.returned();
    const settlement = await new Promise<Awaited<ReturnType<EditorHookWatch['settle']>>>(done => { void watch.settle().then(done); });
    expect(settlement.reasons.filter(reason => /could not be checkpointed/.test(reason))).toHaveLength(1);
});

test('a recovery watch writes no checkpoint into a directory that is no longer the recorded clone root, and its reader refuses it', async () => {
    const editor = clone();
    const seed = [{ hook: 'post-commit', payloadSha256: sha(PROGRAM), pid: 500, pgid: 500, processStart: T(1), argsSha256: '', firstSeen: '', lastSeen: '' }];
    // The recorded path now names another directory: no marker of this clone.
    rmSync(editor.root, { recursive: true, force: true });
    mkdirSync(resolve(editor.root, 'repo'), { recursive: true });
    const h = host(HOOKS, {});
    const settlement = await new EditorHookWatch(h.execute, editor, { ...FAST, deadline: 0 }, seed).settle();
    expect(settlement).toMatchObject({ settled: false });
    expect(settlement.reasons.join(' ')).toMatch(/no longer the recorded clone/);
    expect(existsSync(resolve(editor.root, LOG))).toBe(false);
    expect(() => checkpointedObservations(editor)).toThrow(/no longer the recorded clone/);
});

test('an end the checkpoint recorded survives later appends, so an older settlement cannot revive it', async () => {
    const editor = clone();
    const a = { hook: 'post-commit', payloadSha256: sha('p'), pid: 500, pgid: 500, processStart: T(1), argsSha256: sha('a'), firstSeen: '2026-11-29T13:00:00.000Z', lastSeen: '2026-11-29T13:00:00.000Z' };
    const b = { ...a, pid: 501, pgid: 501, processStart: T(2) };
    writeFileSync(resolve(editor.root, LOG), [{ event: 'linked', ...a }, { event: 'ended', pid: 500, processStart: T(1), goneBy: '2026-11-29T13:00:05.000Z' }, { event: 'linked', ...b }]
        .map(entry => `${JSON.stringify(entry)}\n`).join(''), { mode: 0o600 });
    const older = { settlements: [{ observations: [a] }] as any };
    expect(unresolvedObservations({ ...editor, ...older })).toEqual([expect.objectContaining({ pid: 501 })]);
    // Recovery sees B end and appends it; A's end is still there.
    const h = host(HOOKS, {});
    expect(await new EditorHookWatch(h.execute, editor, { ...FAST, deadline: 0 }, unresolvedObservations({ ...editor, ...older })).settle()).toMatchObject({ settled: true });
    expect(unresolvedObservations({ ...editor, ...older })).toEqual([]);
});

test('a scan whose inventory runs after the editor returned keeps its sightings, even when the scan began before the return', async () => {
    const editor = clone();
    let open!: () => void;
    const gate = { scan: 2, open: new Promise<void>(done => { open = done; }) };
    const brief = (pid: number): Host => ({ pgid: pid, state: 'S', start: T(6), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] });
    // Scan 1 links the hook program. Scan 2 starts before the return and its first read waits for it; a brief sleeper then
    // shows in its inventory and second read only, and is gone by scan 3.
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(800), 4: t => t.delete(500) },
        { gate, holders: (raw, scan) => scan === 2 ? `${raw}p800\nfcwd\nn${editor.worktree}\n` : raw, between: { 2: t => t.set(800, brief(800)) } });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    for (let tries = 0; tries < 400 && h.scans() < 2; tries++) await new Promise(done => setTimeout(done, 2));
    watch.returned();
    open();
    const settlement = await watch.settle();
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, unrecognizedHolders: 1, observations: [expect.objectContaining({ pid: 500, goneBy: expect.any(String) })] });
});

test('a sighting survives a failed second table read, and a holder the two reads disagree on stays unrecognized after a replacement links', async () => {
    const editor = clone();
    const brief = (pid: number, start = T(6)): Host => ({ pgid: pid, state: 'S', start, cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] });
    // After the return, scan 2's inventory sees a sleeper and its second table read fails; scan 3 is clear.
    const failing = host(HOOKS, { 2: t => t.set(800, brief(800)), 3: t => t.delete(800) }, { failSecond: [2] });
    expect(await whole(new EditorHookWatch(failing.execute, editor, FAST))).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1, unrecognizedHolders: 1 });
    // Scan 2: process 600 is a sleeper in the first read and another instance, running the committed program, in the second.
    const swapped = host(HOOKS, { 2: t => t.set(600, brief(600)), 4: t => t.delete(600) }, { between: { 2: t => t.set(600, detached(editor.worktree, { pgid: 600, start: T(9) })) } });
    const settlement = await whole(new EditorHookWatch(swapped.execute, editor, FAST));
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, unrecognizedHolders: 1, observations: [expect.objectContaining({ pid: 600, processStart: T(9) })] });
});

test('a partial checkpoint append is cut back, so the retried lines read whole', async () => {
    const editor = clone();
    const original = checkpointWrites.write;
    let first = true;
    checkpointWrites.write = (fd, data) => { if (first) { first = false; writeSync(fd, data, 0, Math.floor(data.length / 2)); throw new Error('no space left'); } original(fd, data); };
    try {
        const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) });
        const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
        expect(settlement).toMatchObject({ settled: true, failedScans: 1 });
        const lines = readFileSync(resolve(editor.root, LOG), 'utf8').trim().split('\n').map(line => JSON.parse(line));
        expect(lines.map(line => line.event)).toEqual(['linked', 'ended']);
        expect(checkpointedObservations(editor)).toEqual([expect.objectContaining({ pid: 500, goneBy: expect.any(String) })]);
    } finally { checkpointWrites.write = original; }
});

test('a batch that would fill the checkpoint is not appended: the earlier log still reads, and the stop record carries the new link', async () => {
    const editor = clone(), path = resolve(editor.root, LOG);
    const line = (pid: number) => `${JSON.stringify({ event: 'ended', pid, processStart: T(2), goneBy: '2026-11-29T13:00:00.000Z' })}\n`;
    const size = Buffer.byteLength(line(10000));
    writeFileSync(path, Array.from({ length: Math.floor((4 * 1024 * 1024 - 200) / size) }, (_, index) => line(10000 + index)).join(''), { mode: 0o600 });
    const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) });
    const settlement = await whole(new EditorHookWatch(h.execute, editor, { ...FAST, deadline: 40 }));
    expect(settlement).toMatchObject({ settled: false, outcome: 'timed-out', observations: [expect.objectContaining({ pid: 500 })] });
    expect(settlement.reasons.filter(reason => /checkpoint is full/.test(reason))).toHaveLength(1);
    expect(checkpointedObservations(editor).length).toBeGreaterThan(1000);
    expect(unresolvedObservations({ ...editor, settlements: [settlement] })).toEqual([expect.objectContaining({ pid: 500, processStart: T(1) })]);
});

test('a failed cut-back blocks every later append and settlement until it is finished, then the retried lines read whole once', async () => {
    const editor = clone();
    const write = checkpointWrites.write, truncate = checkpointWrites.truncate;
    let writes = 0, cuts = 0, cutFails = 1;
    checkpointWrites.write = (fd, data) => { if (writes++ === 0) { writeSync(fd, data, 0, 7); throw new Error('no space left'); } write(fd, data); };
    checkpointWrites.truncate = (fd, size) => { cuts++; if (cutFails-- > 0) throw new Error('cut-back failed'); truncate(fd, size); };
    try {
        const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 4: t => t.delete(500) });
        const settlement = await whole(new EditorHookWatch(h.execute, editor, FAST));
        expect(settlement).toMatchObject({ settled: true });
        expect(cuts).toBeGreaterThanOrEqual(2);
        const lines = readFileSync(resolve(editor.root, LOG), 'utf8').trim().split('\n').map(line => JSON.parse(line));
        expect(lines.map(line => `${line.event}:${line.pid}`)).toEqual(['linked:500', 'ended:500']);
        expect(checkpointedObservations(editor)).toEqual([expect.objectContaining({ pid: 500, goneBy: expect.any(String) })]);
        // A cut-back that never succeeds keeps the clone unsettled.
        cutFails = 1000; writes = 0;
        const stuck = clone();
        const g = host(HOOKS, { 1: t => t.set(500, detached(stuck.worktree)), 3: t => t.delete(500) });
        expect(await whole(new EditorHookWatch(g.execute, stuck, { ...FAST, deadline: 40 }))).toMatchObject({ settled: false, outcome: 'timed-out' });
    } finally { checkpointWrites.write = write; checkpointWrites.truncate = truncate; }
});

test('a cut-back after a failed append changes only the file it appended to, never a file that replaced it', async () => {
    const editor = clone(), path = resolve(editor.root, LOG), moved = resolve(editor.root, 'moved.log');
    const write = checkpointWrites.write;
    // The append fails part-way, after the checkpoint's name was given to another file; later appends fail too.
    checkpointWrites.write = (fd, data) => { writeSync(fd, data, 0, 5); renameSync(path, moved); writeFileSync(path, 'REPLACEMENT'); checkpointWrites.write = () => { throw new Error('no space left'); }; throw new Error('no space left'); };
    try {
        const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) });
        expect(await whole(new EditorHookWatch(h.execute, editor, { ...FAST, deadline: 30 }))).toMatchObject({ settled: false });
        expect(readFileSync(path, 'utf8')).toBe('REPLACEMENT');
        expect(readFileSync(moved, 'utf8')).toBe('');
    } finally { checkpointWrites.write = write; }
});

test('a cut-back owed to one file is never applied to another that took its name: the replacement is left whole and the clone unsettled', async () => {
    const editor = clone(), path = resolve(editor.root, LOG), moved = resolve(editor.root, 'moved.log');
    const write = checkpointWrites.write, truncate = checkpointWrites.truncate;
    let writes = 0, cuts = 0;
    checkpointWrites.write = (fd, data) => { if (writes++ === 0) { writeSync(fd, data, 0, 5); throw new Error('no space left'); } write(fd, data); };
    // The first cut-back fails; before it is retried, the checkpoint's name is given to another file.
    checkpointWrites.truncate = (fd, size) => { if (cuts++ === 0) { renameSync(path, moved); writeFileSync(path, 'REPLACEMENT\n'); throw new Error('cut-back failed'); } truncate(fd, size); };
    try {
        const h = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) });
        const settlement = await whole(new EditorHookWatch(h.execute, editor, { ...FAST, deadline: 40 }));
        expect(settlement).toMatchObject({ settled: false, coverage: 'incomplete' });
        expect(readFileSync(path, 'utf8')).toBe('REPLACEMENT\n');
        expect(cuts).toBe(1);
    } finally { checkpointWrites.write = write; checkpointWrites.truncate = truncate; }
});

test('coverage is complete only for a whole window with every hook and scan read, every link checkpointed and no unfollowed holder', async () => {
    const editor = clone();
    const clean = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) });
    expect(await whole(new EditorHookWatch(clean.execute, editor, FAST))).toMatchObject({ settled: true, coverage: 'complete' });
    // A stop record of a clean whole window, with a program still running, is complete too: recovery follows it.
    const passing = deadlineClock();
    const stopped = host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) }, { between: { 3: () => passing.cross() } });
    expect(await whole(new EditorHookWatch(stopped.execute, editor, passing.timing))).toMatchObject({ settled: false, coverage: 'complete' });
    const partial = host(HOOKS, {});
    expect(await new EditorHookWatch(partial.execute, editor, FAST).settle()).toMatchObject({ window: 'partial', coverage: 'incomplete' });
    const failed = host(HOOKS, {}, { failScan: [1] });
    expect(await whole(new EditorHookWatch(failed.execute, editor, FAST))).toMatchObject({ coverage: 'incomplete' });
    const stranger = host(HOOKS, { 2: t => t.set(700, { pgid: 700, state: 'S', start: T(3), cwd: editor.worktree, executable: '/bin/sleep', argv: ['/bin/sleep', '30'] }), 3: t => t.delete(700) });
    expect(await whole(new EditorHookWatch(stranger.execute, editor, FAST))).toMatchObject({ coverage: 'incomplete', unrecognizedHolders: 1 });
    const unreadable = host({ 'post-commit': detachedHook('\nprint("x")\n') }, {});
    expect(await whole(new EditorHookWatch(unreadable.execute, editor, FAST))).toMatchObject({ coverage: 'incomplete' });
});

test('a deadline that passes before a sample begins keeps complete coverage; one that cuts a begun sample short leaves it incomplete, and the saved record is held', async () => {
    const data = scratch('office-settle-store-'), path = resolve(data, 'office.sqlite'), project = projectById('cms-field-vocabulary');
    const store = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => store.close());
    const candidates: MaintenancePublicationCandidate[] = [];
    store.state.maintenance = { runs: [{ id: 'run-1', steps: [], publication: { version: 1, candidates, evidence: [] } } as any], lastDaily: '', lastWeekly: '', ledger: '' };
    // One watched clone, its program still running: the scenario moves the deadline clock past the deadline, and the
    // handback's settlement saves the stop record.
    const settle = async (scenario: (editor: ReturnType<typeof clone>, cross: () => void) => { h: ReturnType<typeof host>; now?: () => Date }) => {
        const editor = clone(), clock = deadlineClock(), { h, now } = scenario(editor, clock.cross);
        const progress = { index: candidates.length, key: `k${candidates.length}`, editor: { ...editor, gitDir: resolve(editor.worktree, '.git'), branch: 'b', source: { gitCommonDir: '/g', worktree: '/w' },
            configSha256: '', hooksSha256: '', verified: true, at: '', watchVersion: 1 as const } } as MaintenancePublicationCandidate;
        candidates.push(progress);
        const watch = new EditorHookWatch(h.execute, progress.editor!, { ...clock.timing, ...(now ? { now } : {}) });
        await watch.start(); watch.returned();
        expect(await settleEditorClone(store, progress, watch).then(() => undefined, error => error)).toMatchObject({ kind: 'authority', message: expect.stringMatching(/still in use after the editor returned/) });
        return h;
    };
    // Before a sample: scan 3 ends whole, and the clock passes as scan 4 begins, before its first host read.
    let armed = false;
    const before = await settle((editor, cross) => ({ h: host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) }, { between: { 3: () => { armed = true; } } }),
        now: () => { if (armed) cross(); return new Date(); } }));
    // During scan 3's first table read: its inventory never starts.
    const inventory = await settle((editor, cross) => ({ h: host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)), 3: () => cross() }) }));
    // During scan 3's inventory: its closing table read never starts.
    const closing = await settle((editor, cross) => ({ h: host(HOOKS, { 1: t => t.set(500, detached(editor.worktree)) }, { holders: (raw, scan) => { if (scan === 3) cross(); return raw; } }) }));
    expect(before.scans()).toBe(3);
    expect(inventory.calls.filter(call => call === 'lsof')).toHaveLength(2);
    expect(closing.calls.filter(call => call === 'ps')).toHaveLength(5);
    // The recovery gate reads the records a fresh connection loads.
    const reopened = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => reopened.close());
    const [ahead, ...cut] = (reopened.state.maintenance!.runs[0] as any).publication.candidates.map((saved: MaintenancePublicationCandidate) => saved.editor!);
    expect(ahead.settlements).toEqual([expect.objectContaining({ settled: false, outcome: 'timed-out', scans: 4, failedScans: 0, coverage: 'complete', observations: [expect.objectContaining({ pid: 500, processStart: T(1) })] })]);
    expect(ahead.settlements[0].observations[0].goneBy).toBeUndefined();
    expect(watchAccounted(ahead)).toBe(true);
    expect(() => assertAccounted(ahead)).not.toThrow();
    expect(cut).toHaveLength(2);
    for (const editor of cut) {
        expect(editor).toMatchObject({ watchVersion: 1 });
        expect(editor.settlements).toEqual([expect.objectContaining({ settled: false, outcome: 'timed-out', scans: 3, failedScans: 1, coverage: 'incomplete' })]);
        expect(watchAccounted(editor)).toBe(false);
        expect(() => assertAccounted(editor)).toThrow(/held for reconciliation, neither handed back nor removed automatically/);
    }
});
