import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { MaintenanceStop } from './maintenance-stop';
import { assertCandidateGitDirectories } from './worker-interval';
import { GIT_HARDENING } from '../../workers/maintenance-environment';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { MaintenanceCandidateBinding } from '../../workers/maintenance-launch';
import type { MaintenanceEditorClone, MaintenancePublicationCandidate } from '../../../src/shared';

type Execute = typeof command;
type Candidate = NonNullable<MaintenancePublicationCandidate['candidate']>;

/**
 * The editor's standalone private clone (#612; docs/maintenance-launch-qualification.md). The harness makes it from the
 * owned candidate at its base before the editor starts, with its own objects (no alternates, no hardlinks), no remote and
 * a configuration it writes itself, so the editor has no writable or credential-bearing link to the real repository.
 * After the editor returns, the harness verifies the clone and hands back exactly the owned branch's new head with a
 * compare-and-swap from the base. Every step is recorded first, so a restart resumes it without repeating a write.
 */

/** Every harness Git command here: no hooks, no system or global configuration, no credential helper, askpass or prompt. */
const HARDENED = { ...GIT_HARDENING, GIT_CONFIG_GLOBAL: '/dev/null' };
const SHA = /^[0-9a-f]{40}$/;
const git = async (execute: Execute, cwd: string, ...args: string[]) =>
    (await execute('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, timeout: 120000, env: HARDENED })).trim();

/** The only keys the private configuration carries: Git's own repository facts, the candidate's hooks path and the author. */
export const CLONE_CONFIG_KEYS: readonly string[] = Object.freeze(['core.repositoryformatversion', 'core.filemode', 'core.bare', 'core.logallrefupdates',
    'core.ignorecase', 'core.precomposeunicode', 'core.hookspath', 'user.name', 'user.email']);

const digest = (text: string) => createHash('sha256').update(text).digest('hex');
const inside = (path: string, root: string) => { const suffix = relative(root, path); return !!suffix && !suffix.startsWith(`..${sep}`) && suffix !== '..' && !isAbsolute(suffix); };

/** A digest of the clone's `hooks` folder listing, or of its absence. */
function hooksDigest(gitDir: string): string {
    const hooks = resolve(gitDir, 'hooks');
    const stat = lstatSync(hooks, { throwIfNoEntry: false });
    if (!stat) return digest('absent');
    if (!stat.isDirectory() || stat.isSymbolicLink()) return digest('not a directory');
    return digest(readdirSync(hooks).sort().map(name => `${name}\n${digest(readFileSync(resolve(hooks, name)).toString('base64'))}`).join('\n'));
}

/** The configuration the harness writes: only allowed keys, a relative hooks path, no remote or helper of any kind. */
function cloneConfig(facts: Record<string, string>): string {
    const core = ['repositoryformatversion', 'filemode', 'bare', 'logallrefupdates', 'ignorecase', 'precomposeunicode']
        .filter(key => facts[`core.${key}`] !== undefined).map(key => `\t${key} = ${facts[`core.${key}`]}`);
    if (facts['core.hookspath']) core.push(`\thooksPath = ${facts['core.hookspath']}`);
    const user = ['name', 'email'].filter(key => facts[`user.${key}`]).map(key => `\t${key} = ${facts[`user.${key}`]}`);
    return [`[core]`, ...core, ...(user.length ? ['[user]', ...user] : [])].join('\n') + '\n';
}

/** A configuration value is safe to copy only when it cannot name another repository, a program or a credential. */
function safeValue(key: string, value: string): boolean {
    if (/[\n\r"\\]/.test(value)) return false;
    if (key === 'core.hookspath') return !isAbsolute(value) && !value.split(/[\\/]/).includes('..') && !value.startsWith('~');
    return true;
}

/** Where every editor clone of this host lives, outside Office data and every checkout. */
export const editorCloneRoot = (root = resolve(tmpdir(), 'office-maintenance')) => root;

/**
 * The editor's private clone for this candidate: reused when its verified record still matches, refused when an
 * unverified intent left anything behind, otherwise made now. Returns the clone's binding.
 */
export async function prepareEditorClone(store: Store, execute: Execute, progress: MaintenancePublicationCandidate, assertCurrent: () => void,
    parent = editorCloneRoot()): Promise<MaintenanceCandidateBinding> {
    const candidate = progress.candidate;
    if (!candidate) throw new Error('The editor clone needs the harness-prepared candidate');
    if (progress.editor?.verified) return verifyEditorClone(execute, progress.editor, candidate, { atBase: true });
    if (progress.editor) {
        // An intent without a verified clone: anything it left is preserved for reconciliation, never reused.
        if (lstatSync(progress.editor.root, { throwIfNoEntry: false }) && readdirSync(progress.editor.root).length)
            throw new MaintenanceStop('authority', `The editor clone ${progress.editor.root} was started but never verified; preserve it for reconciliation`);
        rmSync(progress.editor.root, { recursive: true, force: true });
    }
    mkdirSync(parent, { recursive: true, mode: 0o700 });
    const root = realpathSync(mkdtempSync(resolve(parent, 'editor-')));
    const worktree = resolve(root, 'repo'), gitDir = resolve(worktree, '.git');
    progress.editor = { root, worktree, gitDir, branch: candidate.branch, base: candidate.base, source: { gitCommonDir: candidate.gitCommonDir, worktree: candidate.worktree },
        configSha256: '', hooksSha256: '', verified: false, at: store.clock.now().toISOString() };
    assertCurrent();
    store.save();
    await git(execute, root, 'clone', '--template=', '--no-hardlinks', '--no-tags', '--single-branch', '--branch', candidate.branch, '--', `file://${candidate.gitCommonDir}`, worktree);
    // Git's own repository facts from the clone, and the hooks path and author the real candidate declares; nothing else.
    const facts: Record<string, string> = {};
    for (const line of (await git(execute, worktree, 'config', '--file', resolve(gitDir, 'config'), '--list')).split('\n').filter(Boolean)) {
        const [key, ...rest] = line.split('='); if (key.startsWith('core.')) facts[key.toLowerCase()] = rest.join('=');
    }
    for (const key of ['core.hookspath', 'user.name', 'user.email']) {
        const value = (await execute('git', ['config', '--get', key], { cwd: candidate.worktree, timeout: 30000 }).catch(() => '')).trim();
        if (value && !safeValue(key, value)) throw new MaintenanceStop('authority', `The candidate's ${key} cannot be copied into the editor clone; reconcile it`);
        if (value) facts[key] = value;
    }
    for (const key of Object.keys(facts)) if (!CLONE_CONFIG_KEYS.includes(key)) delete facts[key];
    const config = cloneConfig(facts);
    writeFileSync(resolve(gitDir, 'config'), config, { mode: 0o600 });
    progress.editor = { ...progress.editor, configSha256: digest(config), hooksSha256: hooksDigest(gitDir), verified: true };
    const binding = await verifyEditorClone(execute, progress.editor, candidate, { atBase: true });
    assertCurrent();
    store.save();
    return binding;
}

/**
 * The clone is exactly what was recorded: its own `.git` directory with no alternates or links, the harness's
 * configuration and hooks, on the owned branch, the real candidate it hands back to unchanged. With `atBase`, its owned
 * branch is still at the candidate's base (before the editor). Throws an `authority` stop otherwise.
 */
export async function verifyEditorClone(execute: Execute, editor: MaintenanceEditorClone, candidate: Pick<Candidate, 'branch' | 'base' | 'gitCommonDir' | 'worktree'>,
    options: { atBase: boolean }): Promise<MaintenanceCandidateBinding> {
    const stop = (detail: string): never => { throw new MaintenanceStop('authority', `The editor clone ${editor.root} ${detail}; preserve it for reconciliation`); };
    if (editor.branch !== candidate.branch || editor.base !== candidate.base || editor.source.gitCommonDir !== candidate.gitCommonDir || editor.source.worktree !== candidate.worktree)
        stop('belongs to another candidate');
    const real = (path: string) => { try { return realpathSync(path); } catch { return ''; } };
    for (const [path, kind] of [[editor.root, 'root'], [editor.worktree, 'working tree'], [editor.gitDir, '.git'], [resolve(editor.gitDir, 'objects'), 'objects']] as const) {
        const stat = lstatSync(path, { throwIfNoEntry: false });
        if (!stat?.isDirectory() || stat.isSymbolicLink() || real(path) !== path) stop(`has no plain ${kind} directory`);
    }
    if (editor.gitDir !== resolve(editor.worktree, '.git') || !inside(editor.worktree, editor.root)) stop('is not laid out as recorded');
    for (const outside of [candidate.gitCommonDir, candidate.worktree]) if (inside(editor.root, outside) || inside(outside, editor.root) || editor.root === outside) stop('overlaps the real candidate');
    for (const name of ['alternates', 'http-alternates']) if (lstatSync(resolve(editor.gitDir, 'objects', 'info', name), { throwIfNoEntry: false })) stop('has object alternates');
    let config = '';
    try { config = readFileSync(resolve(editor.gitDir, 'config'), 'utf8'); } catch { stop('has no configuration'); }
    if (digest(config) !== editor.configSha256) stop('configuration changed');
    if (hooksDigest(editor.gitDir) !== editor.hooksSha256) stop('hooks changed');
    const keys = (await git(execute, editor.worktree, 'config', '--file', resolve(editor.gitDir, 'config'), '--name-only', '--list')).split('\n').filter(Boolean).map(key => key.toLowerCase());
    if (keys.some(key => !CLONE_CONFIG_KEYS.includes(key))) stop('configuration carries a key the harness does not write');
    if (await git(execute, editor.worktree, 'symbolic-ref', 'HEAD') !== `refs/heads/${editor.branch}`) stop('is not on the owned branch');
    if (options.atBase && await git(execute, editor.worktree, 'rev-parse', `refs/heads/${editor.branch}`) !== editor.base) stop('owned branch is not at the candidate base');
    return { worktree: editor.worktree, branch: editor.branch, gitDir: editor.gitDir, gitCommonDir: editor.gitDir };
}

/**
 * Hands the editor's work back: the clone is verified again, its owned head `H` is complete on its own objects and
 * descends from the base `B`, and the real candidate's owned branch is still at `B` (or already at `H` after an
 * interrupted handback). `H` alone is fetched into a harness-only ref, the owned branch moves from `B` to `H` by
 * compare-and-swap, and the working tree follows by a two-tree update. The clone is removed once `imported` is saved.
 */
export async function importEditorHead(store: Store, execute: Execute, progress: MaintenancePublicationCandidate, expected: string, assertCurrent: () => void): Promise<string> {
    const editor = progress.editor, candidate = progress.candidate;
    if (!editor?.verified || !candidate) throw new MaintenanceStop('authority', 'The editor result has no verified private clone to hand back; reconcile it');
    const realBinding = { worktree: candidate.worktree, gitDir: candidate.gitDir, gitCommonDir: candidate.gitCommonDir };
    const stop = (detail: string): never => { throw new MaintenanceStop('authority', `The editor handback ${detail}; preserve both repositories for reconciliation`); };
    const ownedRef = `refs/heads/${candidate.branch}`, holding = `refs/office/editor/${candidate.branch}`;
    if (editor.imported) {
        if (editor.imported !== expected) stop(`was recorded at ${editor.imported}, not the editor's reported head ${expected}`);
        if (await git(execute, candidate.worktree, 'rev-parse', ownedRef) !== editor.imported) stop(`was recorded at ${editor.imported} but the owned branch moved`);
        rmSync(editor.root, { recursive: true, force: true });
        return editor.imported;
    }
    await verifyEditorClone(execute, editor, candidate, { atBase: false });
    const head = await git(execute, editor.worktree, 'rev-parse', ownedRef);
    if (!SHA.test(head)) stop('found no owned head in the clone');
    if (head !== expected) stop(`found the clone at ${head}, not the editor's reported head ${expected}`);
    if (editor.importing && editor.importing !== head) stop(`was interrupted at ${editor.importing}, but the clone now holds ${head}`);
    await git(execute, editor.worktree, 'fsck', '--connectivity-only', '--no-progress').catch(() => stop('found the clone incomplete'));
    await git(execute, editor.worktree, 'merge-base', '--is-ancestor', editor.base, head).catch(() => stop(`found ${head} not descending from the base ${editor.base}`));
    await assertCandidateGitDirectories(execute, realBinding);
    const current = await git(execute, candidate.worktree, 'rev-parse', ownedRef);
    if (current !== editor.base && !(editor.importing === head && current === head)) stop(`found the owned branch at ${current}, not the base`);
    if (current === editor.base) {
        if (await git(execute, candidate.worktree, 'status', '--porcelain=v1', '--untracked-files=all')) stop('found the real candidate not clean');
        editor.importing = head;
        assertCurrent();
        store.save();
        await git(execute, candidate.worktree, 'fetch', '--no-tags', '--no-write-fetch-head', `file://${editor.gitDir}`, `+${ownedRef}:${holding}`);
        if (await git(execute, candidate.worktree, 'rev-parse', holding) !== head) stop('fetched a head other than the clone\'s');
        assertCurrent();
        await git(execute, candidate.worktree, 'update-ref', '-m', 'maintenance editor handback', ownedRef, head, editor.base);
    }
    // The working tree follows the branch: from the base tree when it is still there, already done after an interruption.
    if (await git(execute, candidate.worktree, 'write-tree') === await git(execute, candidate.worktree, 'rev-parse', `${editor.base}^{tree}`))
        await git(execute, candidate.worktree, 'read-tree', '-u', '-m', editor.base, head);
    if (await git(execute, candidate.worktree, 'rev-parse', 'HEAD') !== head || await git(execute, candidate.worktree, 'status', '--porcelain=v1', '--untracked-files=all'))
        stop('left the real candidate other than clean at the handed-back head');
    await git(execute, candidate.worktree, 'update-ref', '-d', holding).catch(() => undefined);
    editor.imported = head;
    delete editor.importing;
    store.save();
    rmSync(editor.root, { recursive: true, force: true });
    return head;
}
