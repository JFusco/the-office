import { afterEach, expect, test, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, linkSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { CLONE_CONFIG_KEYS, gitEnvironment, importEditorHead, prepareEditorClone, settleEditorHandbacks, verifyEditorClone } from '../../../../server/maintenance/publication/editor-clone';
import { MaintenanceStop } from '../../../../server/maintenance/publication/maintenance-stop';
import { HUSKY_RUNNER, huskyDispatchersDigest } from '../../../../server/maintenance/publication/editor-hooks';
import { EditorHookWatch } from '../../../../server/maintenance/publication/editor-settlement';
import { seedGraphifyProject } from './support/graphify-preview-project';
import { detachedHook, sleeper } from './support/detached-hook';
import type { MaintenanceEditorSettlement, MaintenancePublicationCandidate } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => { cleanup.splice(0).forEach(fn => fn()); vi.unstubAllEnvs(); });

// Synthetic repositories only, in an environment built from scratch: no inherited repository selector, and no system
// or global configuration, so nothing of the operator's is read.
// HOME is the fixture's own empty home, for these calls and (stubbed) for the module's one read of the candidate's
// configuration, so no real user or global Git configuration is ever read.
const HOME = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-editor-home-')));
const ENV = { PATH: process.env.PATH!, HOME, TMPDIR: process.env.TMPDIR || '/tmp', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, env: ENV, encoding: 'utf8' }).trim();
const BRANCH = 'codex/1-restore-x';

/** A synthetic real repository with a linked candidate worktree on its owned branch at the base, and a private parent for clones. */
function fixture(options: { onDisk?: boolean } = {}) {
    vi.stubEnv('HOME', HOME);
    const root = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-editor-clone-')));
    cleanup.push(() => rmSync(root, { recursive: true, force: true }));
    const repo = resolve(root, 'repo'), parent = resolve(root, 'clones');
    mkdirSync(repo); mkdirSync(parent, { mode: 0o700 });
    git(repo, 'init', '-q', '--template=', '-b', 'main');
    git(repo, 'config', 'user.name', 'Office Fixture'); git(repo, 'config', 'user.email', 'fixture@example.invalid');
    git(repo, 'config', 'core.hooksPath', '.husky/_');
    writeFileSync(resolve(repo, 'README.md'), 'base\n');
    git(repo, 'add', 'README.md'); git(repo, 'commit', '-q', '-m', 'base');
    git(repo, 'branch', 'other');
    const worktree = resolve(root, 'candidate');
    git(repo, 'worktree', 'add', '-q', '-b', BRANCH, worktree, 'main');
    const base = git(worktree, 'rev-parse', 'HEAD'), common = realpathSync(resolve(repo, '.git'));
    const gitDir = realpathSync(git(worktree, 'rev-parse', '--absolute-git-dir'));
    const storePath = options.onDisk ? resolve(root, 'office.sqlite') : ':memory:';
    const store = new Store(storePath, projectById('cms-field-vocabulary'), resolve(root, 'data'));
    store.state.paused = false;
    cleanup.push(() => store.close());
    const progress = { index: 0, key: 'k', candidate: { branch: BRANCH, worktree: realpathSync(worktree), base, gitDir, gitCommonDir: common, hooks: {} as any, createdBy: 'maintenance', at: '' } } as MaintenancePublicationCandidate;
    const refs = () => git(repo, 'for-each-ref', '--format=%(refname) %(objectname)');
    /** A connection opened on the store file as it is, with no save from this one first. */
    const reopen = () => { const opened = new Store(storePath, projectById('cms-field-vocabulary'), resolve(root, 'data')); cleanup.push(() => opened.close()); return opened; };
    return { root, repo, parent, worktree: realpathSync(worktree), base, common, store, progress, refs, reopen };
}
const current = () => undefined;
/**
 * Authority lost at the nth check of a base handback. The checks come, in order, before: the intent (1), the fetch (2),
 * the holding ref (3), the compare-and-swap (4), the working tree update (5), the holding-ref deletion (6), the
 * `imported` record (7) and the clone removal (8).
 */
const lostAt = (n: number) => { let calls = 0; return () => { if (++calls === n) throw new Error('Maintenance authority changed before the editor handback'); }; };
/** The handback's error, which must be a typed stop. */
const stopOf = async (pending: Promise<unknown>) => { try { await pending; } catch (error) { return error as Error; } throw new Error('the handback was not refused'); };
/** The real command, with one interception on the real candidate's own Git commands. */
const intercepting = (worktree: string, around: (args: string[], run: () => Promise<string>) => Promise<string>) =>
    ((program: string, args: string[], options?: any) => program === 'git' && options?.cwd === worktree ? around(args, () => command(program, args, options)) : command(program, args, options)) as typeof command;
const HOLDING = `refs/office/editor/${BRANCH}`, OWNED = `refs/heads/${BRANCH}`;
/**
 * The clone's own watch accounted for, as the handback's intent save or a stop save leaves it in production: a
 * settled whole-window settlement. Recovery tests about other gates start from it.
 */
const account = (editor: NonNullable<MaintenancePublicationCandidate['editor']>) => {
    editor.settlements = [...(editor.settlements || []), { outcome: 'not-observed', settled: true, window: 'whole', coverage: 'complete', payloads: [], observations: [], scans: 2, failedScans: 0,
        unrecognizedHolders: 0, holdersAtEnd: 0, startedAt: '', returnedAt: '', endedAt: '', reasons: [] }];
};
/** A benign commit by the editor in its clone: one file, on the owned branch. */
const editorCommit = (clone: string, text = 'restored x\n') => {
    writeFileSync(resolve(clone, 'x.md'), text);
    git(clone, 'add', 'x.md'); git(clone, '-c', 'user.name=Editor', '-c', 'user.email=editor@example.invalid', 'commit', '-q', '-m', 'fix: restore x');
    return git(clone, 'rev-parse', 'HEAD');
};

test('the clone has its own objects, no alternates, no remote and only the harness configuration; the real repository is untouched', async () => {
    const f = fixture(), before = f.refs();
    const binding = await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!;
    expect(editor).toMatchObject({ verified: true, branch: BRANCH, base: f.base, source: { gitCommonDir: f.common, worktree: f.worktree } });
    expect(binding).toEqual({ worktree: editor.worktree, branch: BRANCH, gitDir: editor.gitDir, gitCommonDir: editor.gitDir });
    expect(existsSync(resolve(editor.gitDir, 'objects', 'info', 'alternates'))).toBe(false);
    expect(git(editor.worktree, 'remote')).toBe('');
    const keys = git(editor.worktree, 'config', '--file', resolve(editor.gitDir, 'config'), '--name-only', '--list').split('\n');
    expect(keys.every(key => CLONE_CONFIG_KEYS.includes(key.toLowerCase()))).toBe(true);
    expect(git(editor.worktree, 'config', '--file', resolve(editor.gitDir, 'config'), 'core.hooksPath')).toBe('.husky/_');
    expect(git(editor.worktree, 'config', '--file', resolve(editor.gitDir, 'config'), 'user.email')).toBe('fixture@example.invalid');
    // Standalone objects: no object file of the clone is a hardlink into the real store.
    const objects = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? objects(resolve(dir, entry.name)) : [resolve(dir, entry.name)]);
    expect(objects(resolve(editor.gitDir, 'objects')).every(file => lstatSync(file).nlink === 1)).toBe(true);
    expect(git(editor.worktree, 'rev-parse', `refs/heads/${BRANCH}`)).toBe(f.base);
    expect(f.refs()).toBe(before);
});

test('the handback moves exactly the owned branch from the base to the editor head; other refs and the clone\'s extra refs never arrive', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    git(editor.worktree, 'branch', 'clone-only');
    const other = git(f.repo, 'rev-parse', 'refs/heads/other');
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(git(f.worktree, 'rev-parse', `refs/heads/${BRANCH}`)).toBe(head);
    expect(git(f.worktree, 'status', '--porcelain=v1', '--untracked-files=all')).toBe('');
    expect(git(f.repo, 'rev-parse', 'refs/heads/other')).toBe(other);
    expect(git(f.repo, 'for-each-ref', '--format=%(refname)', 'refs/heads/clone-only', 'refs/office')).toBe('');
    expect(f.progress.editor).toMatchObject({ imported: head });
    expect(f.progress.editor!.importing).toBeUndefined();
    expect(existsSync(editor.root)).toBe(false);
    // Read back again: the recorded head still holds, and nothing is written twice.
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
});

test.each([
    ['a configuration key the harness does not write', (clone: string) => appendFileSync(resolve(clone, '.git', 'config'), '[include]\n\tpath = /etc/elsewhere\n')],
    ['object alternates', (clone: string) => { mkdirSync(resolve(clone, '.git', 'objects', 'info'), { recursive: true }); writeFileSync(resolve(clone, '.git', 'objects', 'info', 'alternates'), '/elsewhere/objects\n'); }],
    ['a head that does not descend from the base', (clone: string) => { git(clone, 'checkout', '-q', '--orphan', 'tmp'); git(clone, '-c', 'user.name=E', '-c', 'user.email=e@x.invalid', 'commit', '-q', '--allow-empty', '-m', 'orphan'); git(clone, 'branch', '-f', BRANCH, 'tmp'); git(clone, 'checkout', '-q', BRANCH); }],
] as const)('%s stops the handback with authority before any write to the real repository', async (_name, tamper) => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!;
    editorCommit(editor.worktree);
    tamper(editor.worktree);
    const head = git(editor.worktree, 'rev-parse', `refs/heads/${BRANCH}`), before = f.refs();
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toBeInstanceOf(MaintenanceStop);
    expect(f.refs()).toBe(before);
    expect(f.progress.editor!.imported).toBeUndefined();
    expect(existsSync(editor.root)).toBe(true);
});

test('a real owned branch that moved, or an editor head other than the clone\'s, stops with authority and writes nothing', async () => {
    const moved = fixture();
    await prepareEditorClone(moved.store, command, moved.progress, current, moved.parent);
    const head = editorCommit(moved.progress.editor!.worktree);
    writeFileSync(resolve(moved.worktree, 'y.md'), 'y\n'); git(moved.worktree, 'add', 'y.md'); git(moved.worktree, '-c', 'user.name=O', '-c', 'user.email=o@x.invalid', 'commit', '-q', '-m', 'elsewhere');
    const before = moved.refs();
    await expect(importEditorHead(moved.store, command, moved.progress, head, current)).rejects.toThrow(/not the base/);
    expect(moved.refs()).toBe(before);
    const other = fixture();
    await prepareEditorClone(other.store, command, other.progress, current, other.parent);
    editorCommit(other.progress.editor!.worktree);
    const untouched = other.refs();
    await expect(importEditorHead(other.store, command, other.progress, 'f'.repeat(40), current)).rejects.toThrow(/not the editor's reported head/);
    expect(other.refs()).toBe(untouched);
});

test('an interrupted handback resumes once: after the intent, after the compare-and-swap, and after the working tree update', async () => {
    for (const interrupt of ['intent', 'swap', 'tree'] as const) {
        const f = fixture();
        await prepareEditorClone(f.store, command, f.progress, current, f.parent);
        const editor = f.progress.editor!, head = editorCommit(editor.worktree);
        editor.importing = head;
        if (interrupt !== 'intent') {
            git(f.worktree, 'fetch', '--no-tags', `file://${editor.gitDir}`, `+refs/heads/${BRANCH}:refs/office/editor/${BRANCH}`);
            git(f.worktree, 'update-ref', `refs/heads/${BRANCH}`, head, f.base);
        }
        if (interrupt === 'tree') git(f.worktree, 'read-tree', '-u', '-m', f.base, head);
        await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
        expect([interrupt, git(f.worktree, 'rev-parse', 'HEAD'), git(f.worktree, 'status', '--porcelain=v1', '--untracked-files=all')]).toEqual([interrupt, head, '']);
        expect(f.progress.editor).toMatchObject({ imported: head });
    }
});

test('before launch: a clone left unverified, a clone not at the base, or one whose configuration changed is refused', async () => {
    const unverified = fixture();
    await prepareEditorClone(unverified.store, command, unverified.progress, current, unverified.parent);
    unverified.progress.editor!.verified = false;
    await expect(prepareEditorClone(unverified.store, command, unverified.progress, current, unverified.parent)).rejects.toThrow(/never verified/);
    const ahead = fixture();
    await prepareEditorClone(ahead.store, command, ahead.progress, current, ahead.parent);
    editorCommit(ahead.progress.editor!.worktree);
    await expect(prepareEditorClone(ahead.store, command, ahead.progress, current, ahead.parent)).rejects.toThrow(/not at the candidate base/);
    const changed = fixture();
    await prepareEditorClone(changed.store, command, changed.progress, current, changed.parent);
    appendFileSync(resolve(changed.progress.editor!.gitDir, 'config'), '[credential]\n\thelper = store\n');
    await expect(verifyEditorClone(command, changed.progress.editor!, changed.progress.candidate!, { atBase: true })).rejects.toThrow(/configuration changed/);
});

test('every harness Git command gets a complete environment: no inherited selector, commits as made, no protocol but file when asked', () => {
    const environment = gitEnvironment({}, { PATH: '/bin', GIT_DIR: '/elsewhere', GIT_ALTERNATE_OBJECT_DIRECTORIES: '/x', GIT_REPLACE_REF_BASE: 'refs/x' });
    expect(environment).toMatchObject({ PATH: '/bin', GIT_NO_REPLACE_OBJECTS: '1', GIT_GRAFT_FILE: '/dev/null', GIT_NO_LAZY_FETCH: '1', GIT_ALLOW_PROTOCOL: '', GIT_OPTIONAL_LOCKS: '0', GIT_CONFIG_GLOBAL: '/dev/null' });
    for (const name of ['GIT_DIR', 'GIT_ALTERNATE_OBJECT_DIRECTORIES', 'GIT_REPLACE_REF_BASE']) expect(environment).not.toHaveProperty(name);
    expect(gitEnvironment({ protocol: 'file' }, {}).GIT_ALLOW_PROTOCOL).toBe('file');
    expect(gitEnvironment({ globalConfig: true }, {})).not.toHaveProperty('GIT_CONFIG_GLOBAL');
});

test.each([
    ['commondir', (gitDir: string) => writeFileSync(resolve(gitDir, 'commondir'), '../elsewhere\n')],
    ['gitdir', (gitDir: string) => writeFileSync(resolve(gitDir, 'gitdir'), '/elsewhere/.git\n')],
    ['config.worktree', (gitDir: string) => writeFileSync(resolve(gitDir, 'config.worktree'), '[core]\n')],
    ['info/grafts', (gitDir: string) => { mkdirSync(resolve(gitDir, 'info'), { recursive: true }); writeFileSync(resolve(gitDir, 'info', 'grafts'), 'x\n'); }],
    ['a linked object file', (gitDir: string) => { const pack = readdirSync(resolve(gitDir, 'objects', 'pack'))[0]; linkSync(resolve(gitDir, 'objects', 'pack', pack), resolve(gitDir, 'objects', 'pack', `copy-${pack}`)); }],
] as const)('%s in the clone stops before launch and at the handback, with nothing written to the real repository', async (_name, tamper) => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    git(editor.worktree, 'repack', '-q', '-a', '-d');
    tamper(editor.gitDir);
    const before = f.refs();
    await expect(verifyEditorClone(command, editor, f.progress.candidate!, { atBase: false })).rejects.toBeInstanceOf(MaintenanceStop);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toBeInstanceOf(MaintenanceStop);
    expect(f.refs()).toBe(before);
});

test('a replacement ref that fakes the ancestry is refused: the clone reads commits as made', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!;
    // A head on an unrelated root, and a replacement that would give it the base as parent.
    git(editor.worktree, 'checkout', '-q', '--orphan', 'tmp');
    const head = (() => { git(editor.worktree, '-c', 'user.name=E', '-c', 'user.email=e@x.invalid', 'commit', '-q', '--allow-empty', '-m', 'unrelated'); return git(editor.worktree, 'rev-parse', 'HEAD'); })();
    git(editor.worktree, 'branch', '-f', BRANCH, head); git(editor.worktree, 'checkout', '-q', BRANCH);
    const fake = git(editor.worktree, '-c', 'user.name=E', '-c', 'user.email=e@x.invalid', 'commit-tree', `${head}^{tree}`, '-p', f.base, '-m', 'unrelated');
    git(editor.worktree, 'replace', head, fake);
    const before = f.refs();
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toThrow(/replacement refs|not descending/);
    expect(f.refs()).toBe(before);
});

test('the real candidate checked out on another branch, or a symbolic owned ref, stops before any write', async () => {
    const other = fixture();
    await prepareEditorClone(other.store, command, other.progress, current, other.parent);
    const head = editorCommit(other.progress.editor!.worktree);
    git(other.worktree, 'checkout', '-q', '-b', 'elsewhere');
    const before = other.refs();
    await expect(importEditorHead(other.store, command, other.progress, head, current)).rejects.toThrow(/not on the owned branch/);
    expect(other.refs()).toBe(before);
    const symbolic = fixture();
    await prepareEditorClone(symbolic.store, command, symbolic.progress, current, symbolic.parent);
    const tip = editorCommit(symbolic.progress.editor!.worktree);
    git(symbolic.worktree, 'checkout', '-q', '--detach');
    git(symbolic.worktree, 'branch', '-q', '-f', 'target', symbolic.base);
    git(symbolic.worktree, 'update-ref', '-d', `refs/heads/${BRANCH}`);
    git(symbolic.worktree, 'symbolic-ref', `refs/heads/${BRANCH}`, 'refs/heads/target');
    git(symbolic.worktree, 'symbolic-ref', 'HEAD', `refs/heads/${BRANCH}`);
    // Git resolves HEAD through the symbolic owned ref, so either check refuses it; neither writes.
    const symbolicBefore = symbolic.refs();
    await expect(importEditorHead(symbolic.store, command, symbolic.progress, tip, current)).rejects.toThrow(/not on the owned branch|missing or symbolic/);
    expect(git(symbolic.repo, 'rev-parse', 'refs/heads/target')).toBe(symbolic.base);
    expect(symbolic.refs()).toBe(symbolicBefore);
});

test('a holding ref at another head stops the handback; the swap never runs and the owned branch stays at the base', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    git(f.repo, 'update-ref', `refs/office/editor/${BRANCH}`, f.base);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toThrow(/already at/);
    expect(git(f.worktree, 'rev-parse', `refs/heads/${BRANCH}`)).toBe(f.base);
});

test('a failed save of the completed handback keeps the clone and leaves the record resumable', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    const save = f.store.save.bind(f.store);
    let calls = 0;
    f.store.save = () => { if (++calls === 2) throw new Error('disk full'); save(); };
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toThrow(/disk full/);
    expect(f.progress.editor!.imported).toBeUndefined();
    expect(existsSync(editor.root)).toBe(true);
    f.store.save = save;
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(existsSync(editor.root)).toBe(false);
});

test('deliberate recovery completes an unfinished handback for the saved editor head, and reports one it cannot finish', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    f.progress.proposalStep = 0;
    account(f.progress.editor!);
    await expect(settleEditorHandbacks(f.store, run, command, current)).resolves.toEqual([]);
    expect(f.progress.editor).toMatchObject({ imported: head });
    expect(git(f.worktree, 'rev-parse', 'HEAD')).toBe(head);
    const blocked = fixture();
    await prepareEditorClone(blocked.store, command, blocked.progress, current, blocked.parent);
    const tip = editorCommit(blocked.progress.editor!.worktree);
    appendFileSync(resolve(blocked.progress.editor!.gitDir, 'config'), '[include]\n\tpath = /x\n');
    blocked.progress.proposalStep = 0;
    account(blocked.progress.editor!);
    const stopped = { id: 'run-2', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head: tip }] } }], publication: { version: 1, candidates: [blocked.progress], evidence: [] } } as any;
    expect(await settleEditorHandbacks(blocked.store, stopped, command, current)).toEqual([expect.stringMatching(/configuration changed/)]);
    expect(git(blocked.worktree, 'rev-parse', `refs/heads/${BRANCH}`)).toBe(blocked.base);
});

test('cleanup rechecks authority: a refusal at the last step keeps the clone with imported saved, and a retry removes only that clone', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    await expect(importEditorHead(f.store, command, f.progress, head, lostAt(8))).rejects.toThrow(/authority changed/);
    expect(f.progress.editor).toMatchObject({ imported: head });
    expect(existsSync(editor.root)).toBe(true);
    // A replay under lost authority removes nothing either.
    await expect(importEditorHead(f.store, command, f.progress, head, () => { throw new Error('paused'); })).rejects.toThrow(/paused/);
    expect(existsSync(editor.root)).toBe(true);
    // A replaced identity marker means the directory is no longer this clone: it is preserved.
    writeFileSync(resolve(editor.root, 'office-editor-clone'), 'someone else');
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(existsSync(editor.root)).toBe(true);
    writeFileSync(resolve(editor.root, 'office-editor-clone'), editor.identity);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(existsSync(editor.root)).toBe(false);
});

test('a clone whose identity marker is missing or replaced is refused before the handback writes anything', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree), before = f.refs();
    rmSync(resolve(editor.root, 'office-editor-clone'));
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toThrow(/recorded identity/);
    expect(f.refs()).toBe(before);
});

/** Writes `count` loose blobs whose IDs begin with `prefix` into the repository, as an automatic gc counts them. */
const seedLoose = (repo: string, prefix: string, count: number) => {
    const ids: string[] = [];
    for (let n = 0; ids.length < count; n++) {
        const text = `seed ${n}\n`;
        if (!createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0${text}`).digest('hex').startsWith(prefix)) continue;
        ids.push(execFileSync('git', ['hash-object', '-w', '--stdin'], { cwd: repo, env: ENV, input: text, encoding: 'utf8' }).trim());
    }
    return ids;
};

test('the handback fetch writes no commit-graph and runs no automatic maintenance in the real repository', async () => {
    const f = fixture();
    // Both triggers are armed and observable at once: a commit-graph after any fetch, and an automatic gc in the
    // foreground. With gc.auto=1, gc needs more than one loose object in objects/17, which are seeded. That gc would
    // repack the repository's loose base objects into a new pack.
    for (const [key, value] of [['fetch.writeCommitGraph', 'true'], ['gc.auto', '1'], ['gc.autoDetach', 'false'], ['maintenance.auto', 'true'], ['maintenance.autoDetach', 'false']])
        git(f.repo, 'config', key, value);
    seedLoose(f.repo, '17', 2);
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    for (let n = 0; n < 3; n++) editorCommit(f.progress.editor!.worktree, `restored x ${n}\n`);
    const head = git(f.progress.editor!.worktree, 'rev-parse', 'HEAD');
    const packs = () => readdirSync(resolve(f.common, 'objects', 'pack')).sort().join(',');
    const before = packs(), looseBase = resolve(f.common, 'objects', f.base.slice(0, 2), f.base.slice(2));
    expect(existsSync(looseBase)).toBe(true);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(existsSync(resolve(f.common, 'objects', 'info', 'commit-graph'))).toBe(false);
    expect(existsSync(resolve(f.common, 'objects', 'info', 'commit-graphs'))).toBe(false);
    expect(packs()).toBe(before);
    expect(existsSync(looseBase)).toBe(true);
});

test('a fetch that leaves the head missing is an authority stop, with no holding ref and the owned branch at the base', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    const unfetched = intercepting(f.worktree, (args, run) => args.includes('fetch') ? Promise.resolve('') : run());
    const stop = await stopOf(importEditorHead(f.store, unfetched, f.progress, head, current));
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(stop.message).toMatch(/could not fetch the clone's head/);
    expect(git(f.repo, 'for-each-ref', '--format=%(refname)', 'refs/office')).toBe('');
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
});

test.each([
    ['the real ancestry check', (args: string[]) => args.includes('merge-base') && args.includes(HOLDING), 4],
    ['the compare-and-swap', (args: string[]) => args.includes('update-ref') && args.includes(OWNED) && !args.includes('-d'), 5],
] as const)('a handback refused at %s after its holding ref exists removes that ref under current authority, or keeps it and says so', async (_name, refused, release) => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    const failing = intercepting(f.worktree, (args, run) => refused(args) ? Promise.reject(new Error('refused by the repository')) : run());
    const stop = await stopOf(importEditorHead(f.store, failing, f.progress, head, current));
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(git(f.repo, 'for-each-ref', '--format=%(refname)', 'refs/office')).toBe('');
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    // Authority lost at that point: the holding ref is not touched, and the stop names it.
    const g = fixture();
    await prepareEditorClone(g.store, command, g.progress, current, g.parent);
    const tip = editorCommit(g.progress.editor!.worktree);
    const kept = await stopOf(importEditorHead(g.store, intercepting(g.worktree, (args, run) => refused(args) ? Promise.reject(new Error('refused by the repository')) : run()), g.progress, tip, lostAt(release)));
    expect(kept).toBeInstanceOf(MaintenanceStop);
    expect(kept.message).toMatch(new RegExp(`kept ${HOLDING} at ${tip} because authority changed`));
    expect(git(g.repo, 'rev-parse', HOLDING)).toBe(tip);
    expect(git(g.worktree, 'rev-parse', OWNED)).toBe(g.base);
});

test.each([2, 3, 4, 5, 6, 7])('authority lost at check %i stops before that write, and a retry under authority completes the handback once', async at => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    const stop = await stopOf(importEditorHead(f.store, command, f.progress, head, lostAt(at)));
    expect(stop.message).toMatch(/authority changed/);
    // Lost right before the swap, with the holding ref in place: the stop names the ref it keeps.
    if (at === 4) expect(stop.message).toMatch(new RegExp(`kept ${HOLDING} at ${head} because authority changed before the swap`));
    const has = (id: string) => { try { git(f.repo, 'cat-file', '-e', id); return true; } catch { return false; } };
    const holding = () => git(f.repo, 'for-each-ref', '--format=%(objectname)', HOLDING);
    // Exactly the writes before that check landed.
    expect([at, has(head), holding(), git(f.worktree, 'rev-parse', OWNED)]).toEqual([at, at > 2, at > 3 && at < 7 ? head : '', at > 4 ? head : f.base]);
    expect(git(f.worktree, 'write-tree')).toBe(git(f.repo, 'rev-parse', `${at > 5 ? head : f.base}^{tree}`));
    expect(f.progress.editor!.imported).toBeUndefined();
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect([holding(), git(f.worktree, 'rev-parse', 'HEAD'), git(f.worktree, 'status', '--porcelain=v1', '--untracked-files=all')]).toEqual(['', head, '']);
    expect(f.progress.editor).toMatchObject({ imported: head });
    expect(existsSync(editor.root)).toBe(false);
});

test('a HEAD that names the owned branch through an alias, or a worktree moved to another branch after the swap, never gets the editor tree', async () => {
    const alias = fixture();
    await prepareEditorClone(alias.store, command, alias.progress, current, alias.parent);
    const head = editorCommit(alias.progress.editor!.worktree);
    git(alias.worktree, 'symbolic-ref', 'refs/heads/alias', OWNED);
    git(alias.worktree, 'symbolic-ref', 'HEAD', 'refs/heads/alias');
    const before = alias.refs();
    await expect(importEditorHead(alias.store, command, alias.progress, head, current)).rejects.toThrow(/not on the owned branch/);
    expect(alias.refs()).toBe(before);
    const moved = fixture();
    await prepareEditorClone(moved.store, command, moved.progress, current, moved.parent);
    const tip = editorCommit(moved.progress.editor!.worktree);
    // Another actor attaches the worktree to another branch right after the swap.
    const switching = intercepting(moved.worktree, async (args, run) => {
        const out = await run();
        if (args.includes('update-ref') && args.includes(OWNED) && !args.includes('-d')) git(moved.worktree, 'symbolic-ref', 'HEAD', 'refs/heads/other');
        return out;
    });
    await expect(importEditorHead(moved.store, switching, moved.progress, tip, current)).rejects.toThrow(/no longer on the owned branch/);
    expect(git(moved.repo, 'rev-parse', 'refs/heads/other')).toBe(moved.base);
    expect(git(moved.worktree, 'write-tree')).toBe(git(moved.repo, 'rev-parse', `${moved.base}^{tree}`));
    expect(existsSync(resolve(moved.worktree, 'x.md'))).toBe(false);
});

test('the handback fetches exactly the validated head: a later commit on the clone\'s branch never reaches the real repository', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    let later = '';
    const advancing = intercepting(f.worktree, (args, run) => { if (args.includes('fetch') && !later) later = editorCommit(editor.worktree, 'later\n'); return run(); });
    await expect(importEditorHead(f.store, advancing, f.progress, head, current)).resolves.toBe(head);
    expect(later).toMatch(/^[0-9a-f]{40}$/);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(head);
    expect(() => git(f.repo, 'cat-file', '-e', later)).toThrow();
});

test('the configuration baseline is read only from a regular private file', async () => {
    const f = fixture();
    const elsewhere = resolve(f.root, 'elsewhere'); mkdirSync(elsewhere);
    // The last configuration write is replaced by a link to a directory before the baseline is read.
    const linking = ((program: string, args: string[], options?: any) => command(program, args, options).then(out => {
        if (args.includes('--file') && args.includes('user.email') && !args.includes('--list')) { const file = args[args.indexOf('--file') + 1]; rmSync(file); symlinkSync(elsewhere, file); }
        return out;
    })) as typeof command;
    const stop = await stopOf(prepareEditorClone(f.store, linking, f.progress, current, f.parent));
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(stop.message).toMatch(/no private configuration file/);
    expect(f.progress.editor!.verified).toBe(false);
});

test('recovery finishes a cleanup left after the import through the completed-import replay: only under authority, only with the owned branch read back, and never for a replaced repo or .git', async () => {
    const left = async () => {
        const f = fixture();
        await prepareEditorClone(f.store, command, f.progress, current, f.parent);
        const head = editorCommit(f.progress.editor!.worktree);
        await expect(importEditorHead(f.store, command, f.progress, head, lostAt(8))).rejects.toThrow(/authority changed/);
        expect(f.progress.editor).toMatchObject({ imported: head });
        account(f.progress.editor!);
        const run = { id: 'run-1', steps: [], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
        return { f, head, editor: f.progress.editor!, run };
    };
    const done = await left();
    await expect(settleEditorHandbacks(done.f.store, done.run, command, () => { throw new Error('paused'); })).resolves.toEqual([expect.stringMatching(/paused/)]);
    expect(existsSync(done.editor.root)).toBe(true);
    // With the owned branch at the recorded head, the clone is removed and nothing else is written.
    const writes: string[] = [];
    const watching = intercepting(done.f.worktree, (args, run) => { if (['fetch', 'update-ref', 'read-tree'].some(op => args.includes(op))) writes.push(args.join(' ')); return run(); });
    await expect(settleEditorHandbacks(done.f.store, done.run, watching, current)).resolves.toEqual([]);
    expect(existsSync(done.editor.root)).toBe(false);
    expect(writes).toEqual([]);
    // An owned branch that moved since the import is reported, and the clone is kept for reconciliation.
    const moved = await left();
    git(moved.f.worktree, 'update-ref', OWNED, moved.f.base, moved.head);
    await expect(settleEditorHandbacks(moved.f.store, moved.run, command, current)).resolves.toEqual([expect.stringMatching(/owned branch moved/)]);
    expect(existsSync(moved.editor.root)).toBe(true);
    for (const replaced of ['worktree', 'gitDir'] as const) {
        const { f, editor, run } = await left();
        const elsewhere = resolve(f.root, `elsewhere-${replaced}`);
        renameSync(editor[replaced], elsewhere); symlinkSync(elsewhere, editor[replaced]);
        await expect(settleEditorHandbacks(f.store, run, command, current)).resolves.toEqual([]);
        expect([replaced, existsSync(editor.root), existsSync(elsewhere)]).toEqual([replaced, true, true]);
    }
});

test('two saved editor results naming the clone, one only as its second candidate, are ambiguous: nothing is handed back', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    account(f.progress.editor!);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    f.progress.issue = { number: 1, url: '', nodeId: '', title: '', effectId: '', adopted: false, at: '' };
    const built = { issue: 1, worktree: editor.worktree, branch: BRANCH, head, summary: 's', approach: null };
    const result = (candidates: unknown[]) => ({ outcome: 'passed', summary: 's', ledger: '', blocker: '', receipts: [], checks: [], approach: null, candidates });
    // The first would pass every gate on its own, with its retention record; the second names the clone only at index 1.
    const run = { id: 'run-1', steps: [
        { role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: result([built]) },
        { role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: result([{ ...built, worktree: f.worktree }, built]) },
    ], publication: { version: 1, candidates: [f.progress], evidence: [{ step: 0, stage: 'proposal', workerId: 'w', issue: 1, branch: BRANCH, head, checks: [] }] } } as any;
    await expect(settleEditorHandbacks(f.store, run, command, current)).resolves.toEqual([expect.stringMatching(/more than one saved editor result/)]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    expect(git(f.repo, 'for-each-ref', '--format=%(refname)', 'refs/office')).toBe('');
    // Alone, the first result is handed back.
    run.steps.pop();
    await expect(settleEditorHandbacks(f.store, run, command, current)).resolves.toEqual([]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(head);
});

test('a resumed handback compares the index with the base read-only: no tree object is written before authority is checked', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    // Interrupted after the swap, before the tree update; then a change is staged in the real candidate.
    await expect(importEditorHead(f.store, command, f.progress, head, lostAt(5))).rejects.toThrow(/authority changed/);
    writeFileSync(resolve(f.worktree, 'staged.md'), 'staged\n'); git(f.worktree, 'add', 'staged.md');
    const loose = () => git(f.repo, 'count-objects', '-v').split('\n').find(line => line.startsWith('count:'));
    const before = loose();
    await expect(importEditorHead(f.store, command, f.progress, head, () => { throw new Error('Maintenance authority changed before the editor handback'); })).rejects.toBeInstanceOf(MaintenanceStop);
    expect(loose()).toBe(before);
    expect(f.progress.editor!.imported).toBeUndefined();
});

test('a clone whose HEAD names the owned branch but whose owned branch is symbolic is refused at verification, before any handback write', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    git(editor.worktree, 'branch', '-q', 'target', head);
    git(editor.worktree, 'update-ref', '-d', OWNED);
    git(editor.worktree, 'symbolic-ref', OWNED, 'refs/heads/target');
    const before = f.refs();
    await expect(verifyEditorClone(command, editor, f.progress.candidate!, { atBase: false })).rejects.toThrow(/owned branch missing or symbolic/);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).rejects.toThrow(/owned branch missing or symbolic/);
    expect(f.refs()).toBe(before);
});

test('a worktree detached at the handed-back head after the tree update is not declared done: imported stays unset and the clone and holding ref are kept', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    const detaching = intercepting(f.worktree, async (args, run) => { const out = await run(); if (args.includes('read-tree')) git(f.worktree, 'checkout', '-q', '--detach'); return out; });
    await expect(importEditorHead(f.store, detaching, f.progress, head, current)).rejects.toThrow(/other than clean on the owned branch/);
    expect(f.progress.editor!.imported).toBeUndefined();
    expect(git(f.repo, 'rev-parse', HOLDING)).toBe(head);
    expect(existsSync(editor.root)).toBe(true);
});

test('a refused swap whose holding ref cannot be removed reports the cleanup failure first, so recovery\'s shortened report keeps it', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    account(f.progress.editor!);
    const head = editorCommit(f.progress.editor!.worktree);
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    const failing = intercepting(f.worktree, (args, run) => {
        if (args.includes('update-ref') && args.includes(OWNED)) return Promise.reject(new Error(`refused: ${'x'.repeat(500)}`));
        if (args.includes('update-ref') && args.includes('-d')) return Promise.reject(new Error('cannot lock ref'));
        return run();
    });
    const [remaining] = await settleEditorHandbacks(f.store, run, failing, current);
    expect(remaining).toMatch(new RegExp(`kept ${HOLDING} at ${head}; the compare-and-delete was refused \\(Error: cannot lock ref\\)`));
    expect(git(f.repo, 'rev-parse', HOLDING)).toBe(head);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
});

test('a malformed saved collection names nothing, and a malformed element does not hide a later candidate that names the clone', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    account(f.progress.editor!);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    f.progress.issue = { number: 1, url: '', nodeId: '', title: '', effectId: '', adopted: false, at: '' };
    const built = { issue: 1, worktree: editor.worktree, branch: BRANCH, head, summary: 's', approach: null };
    const result = (candidates: unknown) => ({ outcome: 'passed', summary: 's', ledger: '', blocker: '', receipts: [], checks: [], approach: null, candidates });
    const proposal = (candidates: unknown) => ({ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: result(candidates) });
    const retained = [{ step: 0, stage: 'proposal', workerId: 'w', issue: 1, branch: BRANCH, head, checks: [] }];
    // A second, malformed collection does not stop the one retained result from being handed back.
    const unique = { id: 'run-1', steps: [proposal([built]), proposal({ worktree: editor.worktree })], publication: { version: 1, candidates: [f.progress], evidence: retained } } as any;
    // A null element before the clone still counts its step: two results, ambiguous, nothing handed back.
    const ambiguous = { id: 'run-1', steps: [proposal([built]), proposal([null, built])], publication: { version: 1, candidates: [f.progress], evidence: retained } } as any;
    await expect(settleEditorHandbacks(f.store, ambiguous, command, current)).resolves.toEqual([expect.stringMatching(/more than one saved editor result/)]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    await expect(settleEditorHandbacks(f.store, unique, command, current)).resolves.toEqual([]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(head);
});

test('verification needs the exact owned branch: a missing branch is refused even when a ref below its name exists', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    git(editor.worktree, 'update-ref', '-d', OWNED);
    git(editor.worktree, 'update-ref', `${OWNED}/below`, head);
    const before = f.refs();
    await expect(verifyEditorClone(command, editor, f.progress.candidate!, { atBase: false })).rejects.toThrow(/owned branch missing or symbolic/);
    expect(f.refs()).toBe(before);
});

test('a failed comparison of the real index with the base is a stop, not a differing index: imported stays unset and the clone and holding ref are kept', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const editor = f.progress.editor!, head = editorCommit(editor.worktree);
    // Interrupted after the tree update, before the holding ref is deleted: a resume would otherwise finish cleanly.
    await expect(importEditorHead(f.store, command, f.progress, head, lostAt(6))).rejects.toThrow(/authority changed/);
    const unreadable = intercepting(f.worktree, (args, run) => args.includes('diff-index') ? Promise.reject(new Error('fatal: bad object')) : run());
    const stop = await stopOf(importEditorHead(f.store, unreadable, f.progress, head, current));
    expect(stop).toBeInstanceOf(MaintenanceStop);
    expect(stop.message).toMatch(/could not compare the real index with the base/);
    expect(f.progress.editor!.imported).toBeUndefined();
    expect(git(f.repo, 'rev-parse', HOLDING)).toBe(head);
    expect(existsSync(editor.root)).toBe(true);
});

test('a refused compare-and-delete reports what the holding ref holds now, read back, and leaves the newer value in place', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    account(f.progress.editor!);
    const head = editorCommit(f.progress.editor!.worktree);
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    // The swap is refused; before the release's delete, another actor moves the holding ref.
    const moving = intercepting(f.worktree, (args, run) => {
        if (args.includes('update-ref') && args.includes(OWNED)) return Promise.reject(new Error(`refused: ${'x'.repeat(500)}`));
        if (args.includes('update-ref') && args.includes('-d')) git(f.worktree, 'update-ref', HOLDING, f.base, head);
        return run();
    });
    const [remaining] = await settleEditorHandbacks(f.store, run, moving, current);
    expect(remaining).toMatch(new RegExp(`kept ${HOLDING} at ${f.base}; the compare-and-delete was refused`));
    expect(git(f.repo, 'rev-parse', HOLDING)).toBe(f.base);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    // The exact ref removed and only a ref below its name left: reported as removed, never under the other ref's value.
    const g = fixture();
    await prepareEditorClone(g.store, command, g.progress, current, g.parent);
    account(g.progress.editor!);
    const tip = editorCommit(g.progress.editor!.worktree);
    g.progress.proposalStep = 0;
    const stopped = { id: 'run-2', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head: tip }] } }], publication: { version: 1, candidates: [g.progress], evidence: [] } } as any;
    const replacing = intercepting(g.worktree, (args, run) => {
        if (args.includes('update-ref') && args.includes(OWNED)) return Promise.reject(new Error('refused'));
        if (args.includes('update-ref') && args.includes('-d')) { git(g.worktree, 'update-ref', '-d', HOLDING); git(g.worktree, 'update-ref', `${HOLDING}/below`, g.base); }
        return run();
    });
    const [removed] = await settleEditorHandbacks(g.store, stopped, replacing, current);
    expect(removed).toMatch(new RegExp(`found ${HOLDING} already removed; the compare-and-delete was refused`));
    expect(removed).not.toMatch(/which could not be removed/);
});

test('a candidate on Husky\'s hooks path gets the pinned dispatchers bound in the clone record, and its committed hooks run on the editor\'s commit', async () => {
    const f = fixture();
    // The authored hook, committed at the candidate's base: it refuses every commit.
    mkdirSync(resolve(f.worktree, '.husky'));
    writeFileSync(resolve(f.worktree, '.husky', 'pre-commit'), '#!/bin/sh\necho "refused by the authored pre-commit" >&2\nexit 1\n', { mode: 0o755 });
    git(f.worktree, 'add', '.husky'); git(f.worktree, 'commit', '-q', '--no-verify', '-m', 'hooks');
    f.progress.candidate!.base = git(f.worktree, 'rev-parse', 'HEAD');
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const editor = f.progress.editor!;
    expect(editor.huskySha256).toBe(huskyDispatchersDigest(editor.worktree));
    expect(readFileSync(resolve(editor.worktree, '.husky', '_', 'h'), 'utf8')).toBe(HUSKY_RUNNER);
    // Ignored by Husky's own .gitignore: the clone stays clean for the editor.
    expect(git(editor.worktree, 'status', '--porcelain=v1', '--untracked-files=all')).toBe('');
    let refusal = '';
    try { editorCommit(editor.worktree); } catch (error) { refusal = String((error as { stderr?: string }).stderr); }
    expect(refusal).toMatch(/refused by the authored pre-commit/);
    expect(git(editor.worktree, 'rev-parse', 'HEAD')).toBe(f.progress.candidate!.base);
});

test('the recorded disposable preview hands back a normal commit without a rebuilt map only after settlement', async () => {
    const f = fixture();
    seedGraphifyProject(f.worktree);
    writeFileSync(resolve(f.worktree, '.husky/pre-commit'), 'test -z "$GRAPHIFY_SKIP_HOOK" && test -f x.md\n');
    git(f.worktree, 'add', '.'); git(f.worktree, 'commit', '-qm', 'add project hooks');
    f.progress.candidate!.base = git(f.worktree, 'rev-parse', 'HEAD');
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const editor = f.progress.editor!;
    expect(editor.graphifyPreview?.hooks).toEqual(['post-commit', 'post-checkout']);
    const head = editorCommit(editor.worktree);
    expect(git(editor.worktree, 'diff', '--name-only', editor.base, head)).toBe('x.md');
    expect(existsSync(resolve(editor.worktree, 'graphify-out/graph.json'))).toBe(false);
    rmSync(resolve(editor.worktree, 'graphify-out'), { recursive: true });
    expect(existsSync(resolve(editor.worktree, 'graphify-out'))).toBe(false);
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    expect(await settleEditorHandbacks(f.store, run, command, current)).toEqual([expect.stringMatching(/its own watch did not settle it/)]);
    expect(git(f.worktree, 'rev-parse', 'HEAD')).toBe(editor.base);
    account(editor);
    await expect(importEditorHead(f.store, command, f.progress, head, current)).resolves.toBe(head);
    expect(git(f.worktree, 'rev-parse', 'HEAD')).toBe(head);
    expect(readFileSync(resolve(f.worktree, 'graphify-out/graph.html'), 'utf8')).toBe('<p>Published fixture snapshot</p>\n');
    expect(existsSync(editor.root)).toBe(false);
});

test('a changed dispatcher is refused at verification, and a Husky init.sh in the service\'s home stops the clone before the editor', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const editor = f.progress.editor!;
    writeFileSync(resolve(editor.worktree, '.husky', '_', 'pre-commit'), '#!/usr/bin/env sh\nexit 0\n');
    await expect(verifyEditorClone(command, editor, f.progress.candidate!, { atBase: true, home: HOME })).rejects.toThrow(/Husky dispatchers changed/);
    const g = fixture(), home = realpathSync(mkdtempSync(resolve(tmpdir(), 'office-editor-husky-home-')));
    cleanup.push(() => rmSync(home, { recursive: true, force: true }));
    mkdirSync(resolve(home, '.config', 'husky'), { recursive: true });
    writeFileSync(resolve(home, '.config', 'husky', 'init.sh'), 'export HUSKY=0\n');
    await expect(prepareEditorClone(g.store, command, g.progress, current, g.parent, home)).rejects.toThrow(/Husky init\.sh/);
    expect(g.progress.editor?.verified).toBe(false);
    // Present after a verified clone was made: refused at the next verification.
    const h = fixture();
    await prepareEditorClone(h.store, command, h.progress, current, h.parent, HOME);
    await expect(verifyEditorClone(command, h.progress.editor!, h.progress.candidate!, { atBase: true, home })).rejects.toThrow(/Husky init\.sh/);
});

test('a candidate on any other hooks path gets no dispatchers and no binding', async () => {
    const f = fixture();
    git(f.repo, 'config', 'core.hooksPath', '.githooks');
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    expect(f.progress.editor!.huskySha256).toBeUndefined();
    expect(existsSync(resolve(f.progress.editor!.worktree, '.husky'))).toBe(false);
});

test('a verified clone made before Husky\'s dispatchers were bound cannot launch an editor; a clone on another hooks path still can', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    // A record saved by the previous build: its clone selects .husky/_ but holds no dispatcher binding.
    delete f.progress.editor!.huskySha256;
    await expect(prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME)).rejects.toThrow(/made before its dispatchers were bound/);
    const g = fixture();
    git(g.repo, 'config', 'core.hooksPath', '.githooks');
    await prepareEditorClone(g.store, command, g.progress, current, g.parent, HOME);
    await expect(prepareEditorClone(g.store, command, g.progress, current, g.parent, HOME)).resolves.toMatchObject({ worktree: g.progress.editor!.worktree });
});

/**
 * The real command, with this host's process reads replaced: a process an earlier settlement saw running (`tracked`)
 * is still alive while `alive()`, but works outside the clone, so the working-directory inventory shows nothing there.
 */
const tracking = (alive: () => boolean, inner: typeof command = command) => ((program: string, args: string[], options?: any) => {
    if (program === 'ps') return Promise.resolve(`    1     1 Ss   Sun Nov 29 08:00:00 2026\n${alive() ? ' 4242  4242 Ss   Sun Nov 29 08:00:07 2026\n' : ''}`);
    if (program === 'lsof') return Promise.resolve(`p1\nfcwd\nn/\n${alive() ? 'p4242\nfcwd\nn/elsewhere\n' : ''}`);
    return inner(program, args, options);
}) as typeof command;
const unresolved = (editor: NonNullable<MaintenancePublicationCandidate['editor']>) => {
    editor.settlements = [{ outcome: 'timed-out', settled: false, window: 'whole', coverage: 'complete', payloads: [], observations: [{ hook: 'post-commit', payloadSha256: 'p', pid: 4242, pgid: 4242,
        processStart: 'Sun Nov 29 08:00:07 2026', argsSha256: 'a', firstSeen: '', lastSeen: '' }], scans: 9, failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0,
        startedAt: '', returnedAt: '', endedAt: '', reasons: ['not settled'] }];
};

test('recovery keeps a clone while a program an earlier settlement saw running is still alive elsewhere, both before the import and before cleanup', async () => {
    // A pending handback: the owned branch and the clone are left alone until the tracked program is gone.
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const head = editorCommit(f.progress.editor!.worktree);
    unresolved(f.progress.editor!);
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    let alive = true;
    expect(await settleEditorHandbacks(f.store, run, tracking(() => alive), current)).toEqual([expect.stringMatching(/still in use after the editor returned/)]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    expect(existsSync(f.progress.editor!.root)).toBe(true);
    expect(f.progress.editor!.importing).toBeUndefined();
    alive = false;
    expect(await settleEditorHandbacks(f.store, run, tracking(() => alive), current)).toEqual([]);
    expect(f.progress.editor).toMatchObject({ imported: head });
    // Recovery's evidence stays partial: it credits nothing.
    expect(f.progress.editor!.settlements!.at(-1)).toMatchObject({ window: 'partial', settled: true, outcome: 'inconclusive', observations: [expect.objectContaining({ pid: 4242, goneBy: expect.any(String) })] });
    // A pending cleanup after the import: the clone is kept until the tracked program is gone, and the import is not repeated.
    const g = fixture({ onDisk: true });
    await prepareEditorClone(g.store, command, g.progress, current, g.parent, HOME);
    const tip = editorCommit(g.progress.editor!.worktree);
    await expect(importEditorHead(g.store, command, g.progress, tip, lostAt(8))).rejects.toThrow(/authority changed/);
    unresolved(g.progress.editor!);
    const cleanupRun = { id: 'run-2', steps: [], publication: { version: 1, candidates: [g.progress], evidence: [] } } as any;
    g.store.state.maintenance = { runs: [cleanupRun], lastDaily: '', lastWeekly: '', ledger: '' };
    let running = true;
    const writes: string[] = [];
    const watched = intercepting(g.worktree, (args, next) => { if (['fetch', 'update-ref', 'read-tree'].some(op => args.includes(op))) writes.push(args.join(' ')); return next(); });
    expect(await settleEditorHandbacks(g.store, cleanupRun, tracking(() => running, watched), current)).toEqual([expect.stringMatching(/still in use.*removal waits for a later recovery/)]);
    expect(existsSync(g.progress.editor!.root)).toBe(true);
    // Why the removal waits is saved: a partial, one-scan record that still follows the program.
    const why = (g.reopen().state.maintenance!.runs[0] as any).publication.candidates[0].editor.settlements.at(-1);
    expect(why).toMatchObject({ window: 'partial', settled: false, outcome: 'timed-out', scans: 1, observations: [expect.objectContaining({ pid: 4242 })] });
    expect(why.observations[0].goneBy).toBeUndefined();
    running = false;
    expect(await settleEditorHandbacks(g.store, cleanupRun, tracking(() => running, watched), current)).toEqual([]);
    expect(existsSync(g.progress.editor!.root)).toBe(false);
    expect(writes).toEqual([]);
});


test('a program the launch watch linked holds the clone after a restart until its watch is accounted for, then is followed from its checkpoint', async () => {
    const f = fixture();
    mkdirSync(resolve(f.worktree, '.husky'));
    const program = sleeper(30);
    writeFileSync(resolve(f.worktree, '.husky', 'post-commit'), detachedHook(program), { mode: 0o755 });
    git(f.worktree, 'add', '.husky'); git(f.worktree, 'commit', '-q', '--no-verify', '-m', 'hooks');
    f.progress.candidate!.base = git(f.worktree, 'rev-parse', 'HEAD');
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const editor = f.progress.editor!;
    // The host: process 4242 runs the committed program, first in the clone, then elsewhere, then not at all.
    let where: string | undefined = editor.worktree;
    const host = ((program_: string, args: string[], options?: any) => {
        if (program_ === 'ps') return Promise.resolve(`    1     1 Ss   Sun Nov 29 08:00:00 2026\n${where ? ' 4242  4242 Ss   Sun Nov 29 08:00:07 2026\n' : ''}`);
        if (program_ === 'lsof') return Promise.resolve(`p1\nfcwd\nn/\n${where ? `p4242\nfcwd\nn${where}\n` : ''}`);
        if (program_ === '/usr/bin/perl') return Promise.resolve(Buffer.from(args[3], 'hex').toString('utf8') === program ? 'match 0' : 'none');
        return command(program_, args, options);
    }) as typeof command;
    const watch = new EditorHookWatch(host, editor, { interval: 2, settleInterval: 2, deadline: 50 });
    await watch.start();
    for (let tries = 0; tries < 400 && !existsSync(resolve(editor.root, 'office-editor-watch.log')); tries++) await new Promise(done => setTimeout(done, 5));
    // The editor's commit, made with hooks off here: the synthetic process 4242 stands for its detached program.
    writeFileSync(resolve(editor.worktree, 'x.md'), 'restored x\n');
    git(editor.worktree, 'add', 'x.md'); git(editor.worktree, '-c', 'core.hooksPath=/dev/null', '-c', 'user.name=Editor', '-c', 'user.email=editor@example.invalid', 'commit', '-q', '-m', 'fix: restore x');
    const head = git(editor.worktree, 'rev-parse', 'HEAD');
    // The service dies here: the editor result is saved, no settlement ever was. The program moves out of the clone.
    expect(editor.settlements).toBeUndefined();
    where = '/elsewhere';
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    try {
        // Nothing saved accounts for the watch the restart lost: held, on every recovery, before any scan.
        // (This test's launch watch keeps running, so the program stays alive here: its end would be checkpointed.)
        expect(await settleEditorHandbacks(f.store, run, host, current)).toEqual([expect.stringMatching(/held for reconciliation/)]);
        expect(await settleEditorHandbacks(f.store, run, host, current)).toEqual([expect.stringMatching(/held for reconciliation/)]);
        expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.progress.candidate!.base);
        expect(existsSync(editor.root)).toBe(true);
        // Once the watch's stop record accounts for it, recovery follows the checkpointed program until it ends.
        account(editor);
        expect(await settleEditorHandbacks(f.store, run, host, current)).toEqual([expect.stringMatching(/still in use after the editor returned/)]);
        expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.progress.candidate!.base);
        where = undefined;
        expect(await settleEditorHandbacks(f.store, run, host, current)).toEqual([]);
        expect(f.progress.editor).toMatchObject({ imported: head });
    } finally { watch.returned(); await watch.settle(); }
});

test('a failed first handback save leaves no position, settlement or intent; a failed resumed save keeps its earlier intent resumable', async () => {
    const settlement: MaintenanceEditorSettlement = { outcome: 'not-observed', settled: true, window: 'whole', coverage: 'complete', payloads: [], observations: [], scans: 2, failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0,
        startedAt: '', returnedAt: '', endedAt: '', reasons: [] };
    const failingOnce = (store: Store) => { const save = store.save.bind(store); let fail = true; store.save = () => { if (fail) { fail = false; throw new Error('disk full'); } save(); }; };
    // The base path: its first save is the intent.
    const f = fixture({ onDisk: true });
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const head = editorCommit(f.progress.editor!.worktree);
    const run = { id: 'run-1', steps: [], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    f.store.save();
    failingOnce(f.store);
    await expect(importEditorHead(f.store, command, f.progress, head, current, { settlement: { ...settlement }, accept: () => { f.progress.proposalStep = 0; } })).rejects.toThrow(/disk full/);
    f.store.save(); // an ordinary save, as any other work would make
    const saved = (f.reopen().state.maintenance!.runs[0] as any).publication.candidates[0];
    expect(saved.proposalStep).toBeUndefined();
    expect(saved.editor.settlements).toBeUndefined();
    expect(saved.editor.importing).toBeUndefined();
    expect(saved.editor.imported).toBeUndefined();
    // The resumed path: an earlier attempt saved the intent and moved the branch; its first save now is `imported`.
    const g = fixture({ onDisk: true });
    await prepareEditorClone(g.store, command, g.progress, current, g.parent, HOME);
    const tip = editorCommit(g.progress.editor!.worktree);
    await expect(importEditorHead(g.store, command, g.progress, tip, lostAt(5))).rejects.toThrow(/authority changed/);
    expect(g.progress.editor).toMatchObject({ importing: tip });
    const resumed = { id: 'run-2', steps: [], publication: { version: 1, candidates: [g.progress], evidence: [] } } as any;
    g.store.state.maintenance = { runs: [resumed], lastDaily: '', lastWeekly: '', ledger: '' };
    g.store.save();
    failingOnce(g.store);
    await expect(importEditorHead(g.store, command, g.progress, tip, current, { settlement: { ...settlement }, accept: () => { g.progress.proposalStep = 0; } })).rejects.toThrow(/disk full/);
    g.store.save();
    const kept = (g.reopen().state.maintenance!.runs[0] as any).publication.candidates[0];
    expect(kept.proposalStep).toBeUndefined();
    expect(kept.editor.settlements).toBeUndefined();
    expect(kept.editor).toMatchObject({ importing: tip });
    expect(kept.editor.imported).toBeUndefined();
    // And it still resumes.
    await expect(importEditorHead(g.store, command, g.progress, tip, current)).resolves.toBe(tip);
});

test('cleanup of an imported clone whose root is no longer the recorded clone neither blocks recovery nor removes the directory', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent, HOME);
    const head = editorCommit(f.progress.editor!.worktree);
    await expect(importEditorHead(f.store, command, f.progress, head, lostAt(8))).rejects.toThrow(/authority changed/);
    writeFileSync(resolve(f.progress.editor!.root, 'office-editor-clone'), 'another clone');
    const run = { id: 'run-1', steps: [], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    const writes: string[] = [];
    const watching = intercepting(f.worktree, (args, next) => { if (['fetch', 'update-ref', 'read-tree'].some(op => args.includes(op))) writes.push(args.join(' ')); return next(); });
    expect(await settleEditorHandbacks(f.store, run, watching, current)).toEqual([]);
    expect(existsSync(f.progress.editor!.root)).toBe(true);
    expect(writes).toEqual([]);
});

test('after a restart, a clone its own watch never accounted for is held: no handback, no removal; a clone made before the watch keeps its handling', async () => {
    // Pending handback, unaccounted: held, the owned branch at the base, the clone kept, nothing fetched or moved.
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    expect(f.progress.editor!.watchVersion).toBe(1);
    const head = editorCommit(f.progress.editor!.worktree);
    f.progress.proposalStep = 0;
    const run = { id: 'run-1', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head }] } }], publication: { version: 1, candidates: [f.progress], evidence: [] } } as any;
    const writes: string[] = [];
    const watching = intercepting(f.worktree, (args, next) => { if (['fetch', 'update-ref', 'read-tree'].some(op => args.includes(op))) writes.push(args.join(' ')); return next(); });
    expect(await settleEditorHandbacks(f.store, run, watching, current)).toEqual([expect.stringMatching(/held for reconciliation.*its own watch did not settle it/)]);
    expect(git(f.worktree, 'rev-parse', OWNED)).toBe(f.base);
    expect(existsSync(f.progress.editor!.root)).toBe(true);
    expect(f.progress.editor!.settlements).toBeUndefined();
    expect(writes).toEqual([]);
    // A whole-window record whose coverage was incomplete is no account either: what it missed may still run.
    f.progress.editor!.settlements = [{ outcome: 'timed-out', settled: false, window: 'whole', coverage: 'incomplete', payloads: [], observations: [], scans: 9, failedScans: 2, unrecognizedHolders: 0,
        holdersAtEnd: 0, startedAt: '', returnedAt: '', endedAt: '', reasons: ['2 of 9 scans could not be read'] }];
    expect(await settleEditorHandbacks(f.store, run, watching, current)).toEqual([expect.stringMatching(/held for reconciliation/)]);
    // A partial recovery record is no account of the watch: still held.
    f.progress.editor!.settlements = [{ outcome: 'inconclusive', settled: true, window: 'partial', coverage: 'incomplete', payloads: [], observations: [], scans: 1, failedScans: 0, unrecognizedHolders: 0,
        holdersAtEnd: 0, startedAt: '', returnedAt: '', endedAt: '', reasons: [] }];
    expect(await settleEditorHandbacks(f.store, run, watching, current)).toEqual([expect.stringMatching(/held for reconciliation/)]);
    // Pending removal after the import, unaccounted: the clone is kept.
    const g = fixture();
    await prepareEditorClone(g.store, command, g.progress, current, g.parent);
    const tip = editorCommit(g.progress.editor!.worktree);
    await expect(importEditorHead(g.store, command, g.progress, tip, lostAt(8))).rejects.toThrow(/authority changed/);
    const cleanup = { id: 'run-2', steps: [], publication: { version: 1, candidates: [g.progress], evidence: [] } } as any;
    expect(await settleEditorHandbacks(g.store, cleanup, command, current)).toEqual([expect.stringMatching(/held for reconciliation/)]);
    expect(existsSync(g.progress.editor!.root)).toBe(true);
    // A clone made before the watch existed (no marker) keeps its historical, one-scan handling.
    const h = fixture();
    await prepareEditorClone(h.store, command, h.progress, current, h.parent);
    delete h.progress.editor!.watchVersion;
    const old = editorCommit(h.progress.editor!.worktree);
    h.progress.proposalStep = 0;
    const historical = { id: 'run-3', steps: [{ role: 'developer', stage: 'proposal', at: '', publicationVersion: 1, result: { candidates: [{ head: old }] } }], publication: { version: 1, candidates: [h.progress], evidence: [] } } as any;
    expect(await settleEditorHandbacks(h.store, historical, command, current)).toEqual([]);
    expect(h.progress.editor).toMatchObject({ imported: old });
});

test('an imported replay told to keep the clone reads the owned branch back and leaves the clone in place', async () => {
    const f = fixture();
    await prepareEditorClone(f.store, command, f.progress, current, f.parent);
    const head = editorCommit(f.progress.editor!.worktree);
    await expect(importEditorHead(f.store, command, f.progress, head, lostAt(8))).rejects.toThrow(/authority changed/);
    await expect(importEditorHead(f.store, command, f.progress, head, current, { keepClone: true })).resolves.toBe(head);
    expect(existsSync(f.progress.editor!.root)).toBe(true);
    // The read-back still guards it: a moved owned branch is refused.
    git(f.worktree, 'update-ref', OWNED, f.base, head);
    await expect(importEditorHead(f.store, command, f.progress, head, current, { keepClone: true })).rejects.toThrow(/owned branch moved/);
});
