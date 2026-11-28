import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { CLONE_CONFIG_KEYS, importEditorHead, prepareEditorClone, verifyEditorClone } from '../../../../server/maintenance/publication/editor-clone';
import { MaintenanceStop } from '../../../../server/maintenance/publication/maintenance-stop';
import type { MaintenancePublicationCandidate } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));

// Synthetic repositories only: Git runs with no system or global configuration, so nothing of the operator's is read.
const ENV = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, env: ENV, encoding: 'utf8' }).trim();
const BRANCH = 'codex/1-restore-x';

/** A synthetic real repository with a linked candidate worktree on its owned branch at the base, and a private parent for clones. */
function fixture() {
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
    const store = new Store(':memory:', projectById('cms-field-vocabulary'), resolve(root, 'data'));
    store.state.paused = false;
    cleanup.push(() => store.close());
    const progress = { index: 0, key: 'k', candidate: { branch: BRANCH, worktree: realpathSync(worktree), base, gitDir, gitCommonDir: common, hooks: {} as any, createdBy: 'maintenance', at: '' } } as MaintenancePublicationCandidate;
    const refs = () => git(repo, 'for-each-ref', '--format=%(refname) %(objectname)');
    return { root, repo, parent, worktree: realpathSync(worktree), base, common, store, progress, refs };
}
const current = () => undefined;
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
