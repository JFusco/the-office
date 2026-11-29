import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { psRendering } from '../../../../server/maintenance/publication/clone-process-scan';
import { HUSKY_HOOKS_PATH, provisionHuskyDispatchers } from '../../../../server/maintenance/publication/editor-hooks';
import { EditorHookWatch, settleEditorClone } from '../../../../server/maintenance/publication/editor-settlement';
import { MaintenanceStop } from '../../../../server/maintenance/publication/maintenance-stop';
import { detachedHook, sleeper } from './support/detached-hook';
import type { MaintenancePublicationCandidate } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const sha = (text: string) => createHash('sha256').update(text).digest('hex');
const scratch = (prefix: string) => { const dir = realpathSync(mkdtempSync(resolve(tmpdir(), prefix))); cleanup.push(() => rmSync(dir, { recursive: true, force: true })); return dir; };
const PROGRAM = sleeper(1), BASE = 'b'.repeat(40);
const FAST = { interval: 2, settleInterval: 2, deadline: 5000 };

interface Host { pgid: number; args: string; cwd: string }
/**
 * A scripted host behind the injected runner. `timeline[n]` changes the process table just before the nth `ps`
 * read (from 1); the committed `post-commit` is `hook`.
 */
function host(root: string, hook: string | undefined, timeline: Record<number, (table: Map<number, Host>) => void>, failing: { ps?: number[]; cwd?: number[] } = {}) {
    const table = new Map<number, Host>([[1, { pgid: 1, args: '/sbin/launchd', cwd: '/' }]]);
    let reads = 0, cwdReads = 0;
    const execute = (async (program: string, args: string[]) => {
        if (program === 'git' && args.includes('ls-tree')) return hook === undefined ? '' : `100755 blob ${'c'.repeat(40)}\t.husky/post-commit\0`;
        if (program === 'git' && args.includes('cat-file')) return hook;
        if (program === 'ps') {
            reads++;
            timeline[reads]?.(table);
            if (failing.ps?.includes(reads)) throw new Error('ps exited 1');
            return [...table].map(([pid, row]) => `${String(pid).padStart(5)} ${String(row.pgid).padStart(5)} ${row.args}`).join('\n') + '\n';
        }
        if (program === 'lsof' && args.includes('-p')) {
            cwdReads++;
            const pid = Number(args[args.indexOf('-p') + 1]), row = table.get(pid);
            if (!row || failing.cwd?.includes(cwdReads)) throw new Error('lsof exited 1');
            return `p${pid}\nfcwd\nn${row.cwd}\n`;
        }
        if (program === 'lsof') return [...table].map(([pid, row]) => `p${pid}\nfcwd\nn${row.cwd}`).join('\n') + '\n';
        throw new Error(`unexpected ${program} ${args.join(' ')}`);
    }) as unknown as typeof command;
    return { execute, table, reads: () => reads };
}
const clone = () => { const root = scratch('office-settle-'), worktree = resolve(root, 'repo'); mkdirSync(worktree); return { root, worktree, base: BASE }; };
const detached = (worktree: string, program = PROGRAM, extra: Partial<Host> = {}): Host => ({ pgid: 500, args: `/usr/bin/python3 -c ${psRendering(program)}`, cwd: worktree, ...extra });

test('a committed hook program seen running in the clone and then gone, through the whole window, is completed', async () => {
    const editor = clone();
    const h = host(editor.root, detachedHook(PROGRAM), { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    watch.returned();
    const settlement = await watch.settle();
    expect(settlement).toMatchObject({ outcome: 'completed', settled: true, window: 'whole', failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0, reasons: [],
        payloads: [{ hook: 'post-commit', sha256: sha(PROGRAM) }] });
    expect(settlement.observations).toEqual([expect.objectContaining({ hook: 'post-commit', payloadSha256: sha(PROGRAM), pid: 500, pgid: 500, argsSha256: sha(detached(editor.worktree).args), goneBy: expect.any(String) })]);
});

test('nothing seen is not-observed, even beside a worker-written marker claiming the hook completed', async () => {
    const editor = clone();
    mkdirSync(resolve(editor.worktree, 'graphify-out'));
    writeFileSync(resolve(editor.worktree, 'graphify-out', 'hook-completed'), 'post-commit completed\n');
    const h = host(editor.root, detachedHook(PROGRAM), {});
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    watch.returned();
    expect(await watch.settle()).toMatchObject({ outcome: 'not-observed', settled: true, window: 'whole', observations: [], reasons: [] });
});

test('the same program elsewhere, outside its own session, or with more after it, is not this clone\'s hook', async () => {
    const editor = clone(), other = scratch('office-settle-other-');
    const h = host(editor.root, detachedHook(PROGRAM), { 1: t => {
        t.set(600, detached(other, PROGRAM, { pgid: 600 }));
        t.set(601, { ...detached(editor.worktree), pgid: 77 });
        t.set(602, { ...detached(editor.worktree), pgid: 602, args: `${detached(editor.worktree).args} extra` });
    }, 2: t => { t.delete(601); t.delete(602); } });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    watch.returned();
    // The other checkout's run is still going and does not hold this clone.
    expect(await watch.settle()).toMatchObject({ outcome: 'not-observed', settled: true, observations: [], reasons: [] });
});

test('a watch that began after the editor launched is inconclusive, even when it sees the program end', async () => {
    const editor = clone();
    const h = host(editor.root, detachedHook(PROGRAM), { 1: t => t.set(500, detached(editor.worktree)), 2: t => t.delete(500) });
    const settlement = await new EditorHookWatch(h.execute, editor, FAST).settle();
    expect(settlement).toMatchObject({ outcome: 'inconclusive', settled: true, window: 'partial', observations: [expect.objectContaining({ pid: 500, goneBy: expect.any(String) })] });
    expect(settlement.reasons.join(' ')).toMatch(/began after the editor launched/);
});

test('a scan that cannot be read, or a cwd read that fails, leaves completion inconclusive', async () => {
    const editor = clone();
    const h = host(editor.root, detachedHook(PROGRAM), { 2: t => t.set(500, detached(editor.worktree)), 4: t => t.delete(500) }, { ps: [1] });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    watch.returned();
    expect(await watch.settle()).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1, reasons: [expect.stringMatching(/1 of \d+ scans could not be read/)] });
    const flaky = host(editor.root, detachedHook(PROGRAM), { 1: t => t.set(500, detached(editor.worktree)), 3: t => t.delete(500) }, { cwd: [1] });
    const second = new EditorHookWatch(flaky.execute, editor, FAST);
    await second.start();
    second.returned();
    expect(await second.settle()).toMatchObject({ outcome: 'inconclusive', settled: true, failedScans: 1 });
});

test('a holder no committed program explains, once gone, settles the clone but credits nothing', async () => {
    const editor = clone();
    const h = host(editor.root, detachedHook(PROGRAM), { 2: t => t.set(700, { pgid: 700, args: '/bin/sleep 30', cwd: resolve(editor.worktree, 'src') }), 4: t => t.delete(700) });
    const watch = new EditorHookWatch(h.execute, editor, FAST);
    await watch.start();
    watch.returned();
    expect(await watch.settle()).toMatchObject({ outcome: 'inconclusive', settled: true, unrecognizedHolders: 1, observations: [] });
});

test('a hook program the harness cannot take literally is inconclusive; a candidate with no detached hook is not-observed', async () => {
    const editor = clone();
    const unreadable = host(editor.root, detachedHook('\nprint("x")\n'), {});
    const watch = new EditorHookWatch(unreadable.execute, editor, FAST);
    await watch.start(); watch.returned();
    expect(await watch.settle()).toMatchObject({ outcome: 'inconclusive', payloads: [{ hook: 'post-commit', sha256: '', unreadable: expect.any(String) }] });
    const none = host(editor.root, undefined, {});
    const plain = new EditorHookWatch(none.execute, editor, FAST);
    await plain.start(); plain.returned();
    expect(await plain.settle()).toMatchObject({ outcome: 'not-observed', payloads: [], reasons: [] });
});

test('a clone still in use at the deadline is recorded, read back, and stops the handback, keeping the clone', async () => {
    const editor = clone(), data = scratch('office-settle-store-');
    const h = host(editor.root, detachedHook(PROGRAM), { 1: t => t.set(500, detached(editor.worktree)) });
    const path = resolve(data, 'office.sqlite'), project = projectById('cms-field-vocabulary');
    const store = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => store.close());
    const progress = { index: 0, key: 'k', editor: { ...editor, identity: 'i', gitDir: resolve(editor.worktree, '.git'), branch: 'b', source: { gitCommonDir: '/g', worktree: '/w' }, configSha256: '', hooksSha256: '', verified: true, at: '' } } as MaintenancePublicationCandidate;
    store.state.maintenance = { runs: [{ id: 'run-1', steps: [], publication: { version: 1, candidates: [progress], evidence: [] } } as any], lastDaily: '', lastWeekly: '', ledger: '' };
    const watch = new EditorHookWatch(h.execute, progress.editor!, { ...FAST, deadline: 30 });
    await watch.start(); watch.returned();
    const stop = await settleEditorClone(store, progress, watch).then(() => undefined, error => error);
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(stop).toMatchObject({ kind: 'authority', message: expect.stringMatching(/still in use after the editor returned.*preserve it for reconciliation/) });
    const reopened = new Store(path, project, resolve(data, 'data'));
    cleanup.push(() => reopened.close());
    const saved = (reopened.state.maintenance!.runs[0] as any).publication.candidates[0].editor.settlements;
    expect(saved).toEqual([expect.objectContaining({ outcome: 'timed-out', settled: false, holdersAtEnd: 1, observations: [expect.objectContaining({ pid: 500, hook: 'post-commit' })] })]);
    expect(saved[0].observations[0].goneBy).toBeUndefined();
});

test('an imported or unverified clone is not settled again', async () => {
    const editor = clone();
    const h = host(editor.root, undefined, {});
    const store = { save: () => { throw new Error('nothing to save'); } } as unknown as Store;
    for (const record of [{ verified: true, imported: 'a'.repeat(40) }, { verified: false }])
        expect(await settleEditorClone(store, { index: 0, key: 'k', editor: { ...editor, ...record } } as any, new EditorHookWatch(h.execute, editor, FAST))).toBeUndefined();
    expect(h.reads()).toBe(0);
});

/** The real host: Husky's dispatcher runs the committed post-commit, which starts its program detached; ps and lsof see it. */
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
    expect(Date.parse(seen.goneBy!)).toBeGreaterThanOrEqual(Date.parse(seen.firstSeen));
}, 30000);
