import { assertHandbackObject, currentHandback, orderedHandback, stageAcceptedIntent } from '../acceptance/handback';
import { acceptedRecoveryHead, authorizeEditorImport } from '../acceptance/import-authorization';
import { createHash, randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { MaintenanceStop } from './maintenance-stop';
import { assertCandidateGitDirectories } from './worker-interval';
import { acceptedEditorResult } from './editor-acceptance';
import { gitEnvironment } from './clone-git-environment';
import { provisionGraphifyPreview, verifyGraphifyPreview } from './disposable-graphify-preview';
import { identityFile, isRecordedRoot, ownsRoot } from './clone-root';
import { HUSKY_HOOKS_PATH, huskyDispatchersDigest, huskyInitPresent, provisionHuskyDispatchers } from './editor-hooks';
import { assertAccounted, assertQuietForRemoval, recoveryWatch, settleEditorClone } from './editor-settlement';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import { CLONE_REDIRECTS, type MaintenanceCandidateBinding } from '../../workers/maintenance-launch';
import type { MaintenanceEditorClone, MaintenanceEditorSettlement, MaintenancePublicationCandidate, MaintenanceRun } from '../../../src/shared';

type Execute = typeof command;
type Candidate = NonNullable<MaintenancePublicationCandidate['candidate']>;

/**
 * The editor's standalone private clone (#612; docs/maintenance-launch-qualification.md). The harness makes it from the
 * owned candidate at its base before the editor starts, with its own objects (no alternates, no hardlinks), no remote and
 * a configuration it writes itself, so the editor has no writable or credential-bearing link to the real repository.
 * After the editor returns, the harness verifies the clone and hands back exactly the owned branch's new head with a
 * compare-and-swap from the base. Every step is recorded first, so a restart resumes it without repeating a write.
 */

const SHA = /^[0-9a-f]{40}$/;
/**
 * What the handback records with its own first save: the clone's settlement, and `accept`, which publishes the
 * group's proposal position. Recovery reads a saved position as an accepted result.
 */
export interface HandbackRecord { run?: MaintenanceRun; position?: number; recovering?: boolean; settlement?: MaintenanceEditorSettlement; accept?: () => void; keepClone?: boolean }
const ZERO = '0'.repeat(40);

export { gitEnvironment };
const git = async (execute: Execute, cwd: string, args: string[], protocol?: 'file') =>
    (await execute('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, timeout: 120000, replaceEnv: gitEnvironment({ protocol }) })).trim();
/**
 * The object a ref names when the read shows exactly that ref, direct: one line naming it, with no symbolic target.
 * Otherwise '' (missing, symbolic, or only descendants of the pattern match).
 */
const directRef = async (execute: Execute, cwd: string, ref: string) => {
    const lines = (await git(execute, cwd, ['for-each-ref', '--format=%(refname) %(objectname) %(symref)', ref])).split('\n').map(line => line.trim()).filter(Boolean);
    if (lines.length !== 1) return '';
    const [name, object, symref] = lines[0].split(' ');
    return name === ref && !symref && SHA.test(object) ? object : '';
};
/** `execute` for a check shared with other callers, given the same replacement environment. */
const hardened = (execute: Execute): Execute => ((program, args, options = {}) => execute(program, args, { ...options, replaceEnv: gitEnvironment() })) as Execute;

/** The only keys the private configuration carries: Git's own repository facts, the candidate's hooks path and the author. */
export const CLONE_CONFIG_KEYS: readonly string[] = Object.freeze(['core.repositoryformatversion', 'core.filemode', 'core.bare', 'core.logallrefupdates',
    'core.ignorecase', 'core.precomposeunicode', 'core.hookspath', 'user.name', 'user.email']);

const digest = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const inside = (path: string, root: string) => { const suffix = relative(root, path); return !!suffix && !suffix.startsWith(`..${sep}`) && suffix !== '..' && !isAbsolute(suffix); };

/** A digest of the clone's `.git/hooks` folder (names, modes and bytes), or of its absence. */
function hooksDigest(gitDir: string): string {
    const hooks = resolve(gitDir, 'hooks');
    const stat = lstatSync(hooks, { throwIfNoEntry: false });
    if (!stat) return digest('absent');
    if (!stat.isDirectory() || stat.isSymbolicLink()) return digest('not a directory');
    return digest(readdirSync(hooks).sort().map(name => {
        const entry = lstatSync(resolve(hooks, name));
        return `${name}\n${entry.mode.toString(8)}\n${entry.isFile() ? digest(readFileSync(resolve(hooks, name))) : 'not a file'}`;
    }).join('\n'));
}

/** Every directory and file of the object store is a plain directory or a regular, singly linked file. */
function plainObjectStore(objects: string): string | undefined {
    const walk = (dir: string): string | undefined => {
        for (const name of readdirSync(dir)) {
            const path = resolve(dir, name), stat = lstatSync(path);
            if (stat.isSymbolicLink()) return `${relative(objects, path)} is a link`;
            if (stat.isDirectory()) { const found = walk(path); if (found) return found; }
            else if (!stat.isFile() || stat.nlink !== 1) return `${relative(objects, path)} is not a private regular file`;
        }
    };
    return walk(objects);
}

/** A configuration value is safe to copy only when it cannot name another repository, a program or a credential. */
function safeValue(key: string, value: string): boolean {
    if (/[\n\r\0]/.test(value)) return false;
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
    parent = editorCloneRoot(), home = process.env.HOME, watchVersion: 1 | 2 = 1): Promise<MaintenanceCandidateBinding> {
    const candidate = progress.candidate;
    if (!candidate) throw new Error('The editor clone needs the harness-prepared candidate');
    if (progress.editor?.verified) {
        if ((progress.editor.watchVersion ?? 1) !== watchVersion)
            throw new MaintenanceStop('authority', 'The selected watch differs from the watch recorded when the editor clone was created');
        return verifyEditorClone(execute, progress.editor, candidate, { atBase: true, home });
    }
    if (progress.editor) {
        // An intent without a verified clone: anything it left is preserved for reconciliation, never reused.
        if (lstatSync(progress.editor.root, { throwIfNoEntry: false }))
            throw new MaintenanceStop('authority', `The editor clone ${progress.editor.root} was started but never verified; preserve it for reconciliation`);
    }
    mkdirSync(parent, { recursive: true, mode: 0o700 });
    // The root is named and recorded before it exists, then created exclusively.
    const root = resolve(realpathSync(parent), `editor-${randomUUID()}`), worktree = resolve(root, 'repo'), gitDir = resolve(worktree, '.git');
    progress.editor = { root, identity: randomUUID(), worktree, gitDir, branch: candidate.branch, base: candidate.base, source: { gitCommonDir: candidate.gitCommonDir, worktree: candidate.worktree },
        configSha256: '', hooksSha256: '', verified: false, watchVersion, at: store.clock.now().toISOString() };
    assertCurrent();
    store.save();
    mkdirSync(root, { mode: 0o700 });
    // The clone's identity, in its root: outside the editor's writable roots, checked before any removal.
    writeFileSync(identityFile(progress.editor), progress.editor.identity, { mode: 0o600, flag: 'wx' });
    await git(execute, root, ['clone', '--template=', '--no-hardlinks', '--no-tags', '--single-branch', '--no-recurse-submodules', '--branch', candidate.branch, '--',
        `file://${candidate.gitCommonDir}`, worktree], 'file');
    // Git's own repository facts from the clone, then the hooks path and author the real candidate declares.
    const facts: Record<string, string> = {};
    for (const line of (await git(execute, worktree, ['config', '--file', resolve(gitDir, 'config'), '--list'])).split('\n').filter(Boolean)) {
        const [key, ...rest] = line.split('='); if (key.startsWith('core.')) facts[key.toLowerCase()] = rest.join('=');
    }
    for (const key of ['core.hookspath', 'user.name', 'user.email']) {
        // `--default` tells an unset key (empty) from a failed read (an error, which stops the run).
        const value = (await execute('git', ['config', '--get', '--default=', key], { cwd: candidate.worktree, timeout: 30000, replaceEnv: gitEnvironment({ globalConfig: true }) })).trim();
        if (value && !safeValue(key, value)) throw new MaintenanceStop('authority', `The candidate's ${key} cannot be copied into the editor clone; reconcile it`);
        if (value) facts[key] = value;
    }
    // Rewritten through Git's own writer, which quotes every value; only the allowed keys.
    rmSync(resolve(gitDir, 'config'));
    for (const key of CLONE_CONFIG_KEYS) if (facts[key] !== undefined) await git(execute, worktree, ['config', '--file', resolve(gitDir, 'config'), key, facts[key]]);
    // The baseline is read only from a regular, singly linked file, as verification requires.
    const config = resolve(gitDir, 'config'), written = lstatSync(config, { throwIfNoEntry: false });
    if (!written?.isFile() || written.nlink !== 1) throw new MaintenanceStop('authority', `The editor clone ${root} has no private configuration file; preserve it for reconciliation`);
    // A candidate on Husky's hooks path gets Husky's own dispatchers, since Husky's installer cannot write them here.
    const husky = facts['core.hookspath'] === HUSKY_HOOKS_PATH;
    let graphifyPreview: MaintenanceEditorClone['graphifyPreview'];
    if (husky) {
        if (huskyInitPresent(home)) throw new MaintenanceStop('authority', `The editor clone ${root} would run every hook after a Husky init.sh in the service's home (or no home is known); preserve it for reconciliation`);
        try {
            const preview = await provisionGraphifyPreview(execute, store.project, progress.editor);
            provisionHuskyDispatchers(worktree, preview?.stubs);
            graphifyPreview = preview?.binding;
        }
        catch (error) { throw new MaintenanceStop('authority', `The editor clone ${root} could not take Husky's dispatchers (${String(error).slice(0, 160)}); preserve it for reconciliation`); }
    }
    const next: MaintenanceEditorClone = { ...progress.editor, ...(graphifyPreview ? { graphifyPreview } : {}), configSha256: digest(readFileSync(config)), hooksSha256: hooksDigest(gitDir), ...(husky ? { huskySha256: huskyDispatchersDigest(worktree) } : {}) };
    const binding = await verifyEditorClone(execute, next, candidate, { atBase: true, home });
    assertCurrent();
    progress.editor = { ...next, verified: true };
    store.save();
    return binding;
}

/**
 * The clone is exactly what was recorded: plain directories and private object files with no link or redirection, the
 * harness's configuration, hooks and any Husky dispatchers (with no Husky init.sh in `home`), no replacement refs, on
 * the owned branch, apart from the real candidate. With
 * `atBase`, its owned branch is still at the candidate's base (before the editor). Any failure is an `authority` stop.
 */
export async function verifyEditorClone(execute: Execute, editor: MaintenanceEditorClone, candidate: Pick<Candidate, 'branch' | 'base' | 'gitCommonDir' | 'worktree'>,
    options: { atBase: boolean; home?: string }): Promise<MaintenanceCandidateBinding> {
    const stop = (detail: string): never => { throw new MaintenanceStop('authority', `The editor clone ${editor.root} ${detail}; preserve it for reconciliation`); };
    try {
        if (editor.branch !== candidate.branch || editor.base !== candidate.base || editor.source.gitCommonDir !== candidate.gitCommonDir || editor.source.worktree !== candidate.worktree)
            stop('belongs to another candidate');
        const real = (path: string) => { try { return realpathSync(path); } catch { return ''; } };
        for (const [path, kind] of [[editor.root, 'root'], [editor.worktree, 'working tree'], [editor.gitDir, '.git'], [resolve(editor.gitDir, 'objects'), 'objects']] as const) {
            const stat = lstatSync(path, { throwIfNoEntry: false });
            if (!stat?.isDirectory() || stat.isSymbolicLink() || real(path) !== path) stop(`has no plain ${kind} directory`);
        }
        if (editor.gitDir !== resolve(editor.worktree, '.git') || !inside(editor.worktree, editor.root)) stop('is not laid out as recorded');
        if (!ownsRoot(editor)) stop('does not carry its recorded identity');
        for (const outside of [candidate.gitCommonDir, candidate.worktree]) if (inside(editor.root, outside) || inside(outside, editor.root) || editor.root === outside) stop('overlaps the real candidate');
        for (const name of CLONE_REDIRECTS) if (lstatSync(resolve(editor.gitDir, name), { throwIfNoEntry: false })) stop(`has ${name}`);
        const objects = plainObjectStore(resolve(editor.gitDir, 'objects'));
        if (objects) stop(`object store: ${objects}`);
        const config = resolve(editor.gitDir, 'config'), stat = lstatSync(config, { throwIfNoEntry: false });
        if (!stat?.isFile() || stat.nlink !== 1) stop('has no private configuration file');
        if (digest(readFileSync(config)) !== editor.configSha256) stop('configuration changed');
        if (hooksDigest(editor.gitDir) !== editor.hooksSha256) stop('hooks changed');
        if (!verifyGraphifyPreview(editor)) stop('protected Graphify preview hooks changed');
        if (editor.huskySha256 !== undefined) {
            if (huskyDispatchersDigest(editor.worktree) !== editor.huskySha256) stop('Husky dispatchers changed');
            if (huskyInitPresent('home' in options ? options.home : process.env.HOME)) stop('would run every hook after a Husky init.sh in the service\'s home');
        } else if (options.atBase && await git(execute, editor.worktree, ['config', '--file', config, '--get', '--default=', 'core.hookspath']) === HUSKY_HOOKS_PATH) {
            // Made before the harness wrote Husky's dispatchers: an editor launched in it would run no committed hook.
            stop('selects Husky\'s hooks path but was made before its dispatchers were bound; reconcile it before an editor launches');
        }
        const keys = (await git(execute, editor.worktree, ['config', '--file', config, '--name-only', '--list'])).split('\n').filter(Boolean).map(key => key.toLowerCase());
        if (keys.some(key => !CLONE_CONFIG_KEYS.includes(key))) stop('configuration carries a key the harness does not write');
        if (await git(execute, editor.worktree, ['for-each-ref', '--format=%(refname)', 'refs/replace'])) stop('has replacement refs');
        if (await git(execute, editor.worktree, ['symbolic-ref', '--no-recurse', 'HEAD']) !== `refs/heads/${editor.branch}`) stop('is not on the owned branch');
        // The owned branch itself is a direct ref, as the real candidate's must be.
        if (!await directRef(execute, editor.worktree, `refs/heads/${editor.branch}`)) stop('has its owned branch missing or symbolic');
        if (options.atBase && await git(execute, editor.worktree, ['rev-parse', '--verify', `refs/heads/${editor.branch}^{commit}`]) !== editor.base) stop('owned branch is not at the candidate base');
    } catch (error) {
        if (error instanceof MaintenanceStop) throw error;
        stop(`could not be verified (${String(error).slice(0, 300)})`);
    }
    return { worktree: editor.worktree, branch: editor.branch, gitDir: editor.gitDir, gitCommonDir: editor.gitDir };
}

/**
 * Removes the recorded clone only when the path is still that clone for this candidate. It must be recorded for the
 * candidate's current branch and real repository and laid out as recorded. The root, its `repo` and that `repo/.git`
 * must each be a plain directory at its own physical path, and the root must hold its identity marker. A replaced or
 * mismatched directory, at any of those levels, is preserved.
 */
function removeClone(editor: MaintenanceEditorClone, candidate: Pick<Candidate, 'branch' | 'gitCommonDir' | 'worktree'>): void {
    if (!lstatSync(editor.root, { throwIfNoEntry: false })) return;
    if (editor.branch !== candidate.branch || editor.source.gitCommonDir !== candidate.gitCommonDir || editor.source.worktree !== candidate.worktree) return;
    if (editor.worktree !== resolve(editor.root, 'repo') || editor.gitDir !== resolve(editor.worktree, '.git')) return;
    for (const path of [editor.root, editor.worktree, editor.gitDir]) {
        const stat = lstatSync(path, { throwIfNoEntry: false });
        let real = ''; try { real = realpathSync(path); } catch { return; }
        if (!stat?.isDirectory() || stat.isSymbolicLink() || real !== path) return;
    }
    if (!ownsRoot(editor)) return;
    rmSync(editor.root, { recursive: true, force: true });
}

/**
 * Hands the editor's work back. The clone is verified again; its owned head `H` is the head the editor reported, complete
 * on its own objects and descending from the base `B` as committed. The real candidate's worktree is on the owned branch
 * directly, which is still at `B` (or already at `H` after an interrupted handback). `H` alone is fetched, held by a
 * create-only harness ref, checked again in the real repository, and the owned branch moves from `B` to `H` by
 * compare-and-swap without following any symbolic ref; the working tree follows by a two-tree update. A refused swap
 * removes only this attempt's holding ref (fetched objects are content-addressed and stay unreferenced). `imported` is
 * saved before the clone is removed.
 */
export async function importEditorHead(store: Store, execute: Execute, progress: MaintenancePublicationCandidate, expected: string, assertOwner: () => void,
    record: HandbackRecord = {}): Promise<string> {
    const editor = progress.editor, candidate = progress.candidate;
    if (!editor?.verified || !candidate) throw new MaintenanceStop('authority', 'The editor result has no verified private clone to hand back; reconcile it');
    const stop = (detail: string): never => { throw new MaintenanceStop('authority', `The editor handback ${detail}; preserve both repositories for reconciliation`); };
    const ownedRef = `refs/heads/${candidate.branch}`, holding = `refs/office/editor/${candidate.branch}`;
    const real = (args: string[], protocol?: 'file') => git(execute, candidate.worktree, args, protocol);
    const refValue = async (ref: string) => (await real(['for-each-ref', '--format=%(objectname) %(symref)', ref])).trim();
    // The worktree's HEAD names the owned branch itself, not through another symbolic ref.
    const attached = async () => await real(['symbolic-ref', '--no-recurse', 'HEAD']).catch(() => '') === ownedRef;
    const v2 = await authorizeEditorImport(store, execute, progress, expected, record, {
        attached, ref: () => directRef(execute, candidate.worktree, ownedRef), git: real, hardened: hardened(execute),
    });
    const assertCurrent = () => { assertOwner(); if (v2) currentHandback(store, progress, v2, !!record.recovering); };
    if (v2) assertCurrent();
    if (editor.imported) {
        if (v2) await assertHandbackObject(execute, candidate.worktree, v2);
        if (editor.imported !== expected) stop(`was recorded at ${editor.imported}, not the editor's reported head ${expected}`);
        if (await real(['rev-parse', '--verify', `${ownedRef}^{commit}`]) !== editor.imported) stop(`was recorded at ${editor.imported} but the owned branch moved`);
        assertCurrent();
        // Left in place when the caller found its root no longer the clone's: a later quiet scan decides its removal.
        if (!record.keepClone) {
            if (editor.watchVersion === 2 && lstatSync(editor.root, { throwIfNoEntry: false })) {
                await assertQuietForRemoval(store, execute, editor);
                assertCurrent();
            }
            removeClone(editor, candidate);
        }
        return editor.imported;
    }
    await verifyEditorClone(execute, editor, candidate, { atBase: false });
    const head = await git(execute, editor.worktree, ['rev-parse', '--verify', `refs/heads/${candidate.branch}^{commit}`]).catch(() => '');
    if (!SHA.test(head)) stop('found no owned head in the clone');
    if (head !== expected) stop(`found the clone at ${head}, not the editor's reported head ${expected}`);
    if (editor.importing && editor.importing !== head) stop(`was interrupted at ${editor.importing}, but the clone now holds ${head}`);
    if (v2) await assertHandbackObject(execute, editor.worktree, v2);
    await git(execute, editor.worktree, ['fsck', '--connectivity-only', '--no-progress']).catch(() => stop('found the clone incomplete'));
    await git(execute, editor.worktree, ['merge-base', '--is-ancestor', editor.base, head]).catch(() => stop(`found ${head} not descending from the base ${editor.base}`));
    await assertCandidateGitDirectories(hardened(execute), { worktree: candidate.worktree, gitDir: candidate.gitDir, gitCommonDir: candidate.gitCommonDir });
    // The bound worktree is on the owned branch itself, and that branch is a direct ref.
    if (!await attached()) stop('found the real candidate not on the owned branch');
    const current = await directRef(execute, candidate.worktree, ownedRef);
    if (!current) stop('found the owned branch missing or symbolic');
    if (current !== editor.base && !(editor.importing === head && current === head)) stop(`found the owned branch at ${current}, not the base`);
    // The clone's settlement and the group's proposal position are recorded with the handback's first saved record,
    // synchronously before it, and never sooner: a save anywhere else in between cannot publish either.
    let unrecorded = true;
    const recordWithIntent = () => {
        if (!unrecorded) return;
        unrecorded = false;
        if (record.settlement && !editor.settlements?.includes(record.settlement)) editor.settlements = [...(editor.settlements || []), record.settlement];
        if (v2) { stageAcceptedIntent(store, v2); progress.proposalStep = v2.attempt.step; }
        record.accept?.();
    };
    // A save that fails leaves the record exactly as it was before this save staged anything: every field the save
    // added is removed, every field it changed is restored, the position included.
    const staged = () => {
        const editorBefore = { ...editor }, hadPosition = Object.prototype.hasOwnProperty.call(progress, 'proposalStep'), position = progress.proposalStep, wasUnrecorded = unrecorded;
        const verdict = v2?.attempt.verdict, admitted = v2?.attempt.admitted;
        return () => {
            if (v2) { v2.attempt.verdict = verdict; v2.attempt.admitted = admitted; }
            for (const key of Object.keys(editor) as (keyof MaintenanceEditorClone)[]) if (!(key in editorBefore)) delete editor[key];
            Object.assign(editor, editorBefore);
            if (hadPosition) progress.proposalStep = position; else delete progress.proposalStep;
            unrecorded = wasUnrecorded;
        };
    };
    if (current === editor.base) {
        if (await real(['status', '--porcelain=v1', '--untracked-files=all'])) stop('found the real candidate not clean');
        assertCurrent();
        const unstage = staged();
        recordWithIntent();
        editor.importing = head;
        try { store.save(); } catch (error) { unstage(); throw error; }
        const held = await refValue(holding);
        if (held && held !== head) stop(`found ${holding} already at ${held}`);
        // A handback refused once its holding ref exists removes that ref at its value under current authority, or says why not.
        // The cleanup outcome comes first, so it survives any shortened report of the stop.
        const release = async (reason: string): Promise<never> => {
            try { assertCurrent(); } catch (error) { return stop(`kept ${holding} at ${head} because authority changed (${String(error).slice(0, 160)}); it ${reason}`); }
            const left = await real(['update-ref', '-d', '--no-deref', holding, head]).then(() => '', error => String(error).slice(0, 160));
            if (!left) return stop(reason);
            // The compare-and-delete was refused: report what exactly this ref holds now, read back (a ref below its name is
            // not it), not the value expected.
            const now = await real(['for-each-ref', '--format=%(refname) %(objectname)', holding])
                .then(rows => rows.split('\n').map(row => row.trim().split(' ')).find(([name]) => name === holding)?.[1])
                .then(value => value ? `kept ${holding} at ${value}` : `found ${holding} already removed`, () => `left ${holding} unconfirmed`);
            return stop(`${now}; the compare-and-delete was refused (${left}); it ${reason}`);
        };
        if (!held) {
            assertCurrent();
            // Exactly the validated head's objects, by ID: no tags, submodules, FETCH_HEAD, commit-graph or automatic maintenance.
            await real(['fetch', '--no-tags', '--no-write-fetch-head', '--no-recurse-submodules', '--no-auto-maintenance', '--no-write-commit-graph', `file://${v2?.proof.quarantineGitDir ?? editor.gitDir}`, head], 'file');
            if (await real(['cat-file', '-t', head]).catch(() => '') !== 'commit') stop('could not fetch the clone\'s head');
            assertCurrent();
            await real(['update-ref', '--no-deref', holding, head, ZERO]);
        }
        // Checked again in the real repository, which holds no editor-written replacement or graft.
        if (!await real(['merge-base', '--is-ancestor', editor.base, holding]).then(() => true, () => false)) await release(`found ${head} not descending from the base in the real repository`);
        if (editor.watchVersion === 2) await assertQuietForRemoval(store, execute, editor);
        if (!await attached()) await release('found the real candidate no longer on the owned branch');
        try { assertCurrent(); } catch (error) { stop(`kept ${holding} at ${head} because authority changed before the swap (${String(error).slice(0, 160)})`); }
        if (v2) await assertHandbackObject(execute, candidate.worktree, v2);
        const swap = () => real(['update-ref', '--no-deref', '-m', 'maintenance editor handback', ownedRef, head, editor.base]);
        const refused = await (v2 ? orderedHandback(store, v2, assertCurrent, swap) : swap()).then(() => '', error => String(error).slice(0, 200));
        if (refused) await release(`could not move the owned branch from the base (${refused})`);
    }
    // The working tree follows the branch: from the base tree when the index still holds it (a read-only comparison),
    // already done after an interruption.
    const differs = await real(['diff-index', '--cached', '--raw', editor.base, '--']).catch(error => stop(`could not compare the real index with the base (${String(error).slice(0, 160)})`));
    if (!differs) {
        if (!await attached()) stop('found the real candidate no longer on the owned branch');
        assertCurrent();
        await real(['read-tree', '-u', '-m', editor.base, head]);
    }
    if (!await attached() || await real(['rev-parse', 'HEAD']) !== head || await real(['status', '--porcelain=v1', '--untracked-files=all']))
        stop('left the real candidate other than clean on the owned branch at the handed-back head');
    if (await refValue(holding)) { assertCurrent(); await real(['update-ref', '-d', '--no-deref', holding, head]); }
    assertCurrent();
    const unstage = staged();
    recordWithIntent();
    editor.imported = head;
    delete editor.importing;
    try { store.save(); } catch (error) { unstage(); throw error; }
    assertCurrent();
    if (editor.watchVersion === 2) {
        await assertQuietForRemoval(store, execute, editor);
        assertCurrent();
    }
    removeClone(editor, candidate);
    return head;
}

/**
 * The head a deliberate recovery may hand back for this clone. An `importing` head or a recorded proposal position
 * means the group already accepted the result. Otherwise an interruption came before the group recorded it: the one
 * saved versioned result naming this clone qualifies only if it passes the normal path's gates
 * (`editor-acceptance.ts`). A refused or incomplete result hands back nothing, and the real branch stays at the base.
 */
function recoverableHead(run: MaintenanceRun, progress: MaintenancePublicationCandidate, editor: MaintenanceEditorClone): string | undefined {
    if (run.publicationVersion === 2 || progress.acceptance) return acceptedRecoveryHead(run, progress);
    if (editor.importing) return editor.importing;
    if (progress.proposalStep !== undefined) return run.steps[progress.proposalStep]?.result.candidates[0]?.head || undefined;
    // Every saved result naming the clone counts before any gate, so two of them are ambiguous rather than filtered.
    // A malformed saved collection names nothing; a malformed element does not hide a later one that names the clone.
    const matching = run.steps.flatMap((step, index) => step.stage === 'proposal' && step.publicationVersion === 1 && Array.isArray(step.result?.candidates)
        && step.result.candidates.some(built => built?.worktree === editor.worktree) ? [index] : []);
    if (matching.length > 1) throw new Error('more than one saved editor result names its clone');
    if (!matching.length) return undefined;
    const [index] = matching, retained = (run.publication?.evidence || []).filter(entry => entry.step === index);
    const accepted = acceptedEditorResult(progress, run.steps[index], retained);
    return 'head' in accepted ? accepted.head : undefined;
}

/**
 * Deliberate recovery of a run whose editor returned but whose handback or its cleanup did not finish, under the
 * run's own recovery authority. The handback runs to completion for a head the group accepted (`recoverableHead`). A clone
 * already imported is removed only while the owned branch still reads back at that head and the directory is provably
 * still the recorded clone. A clone without such a result is left for the worker read-back. Returns what still holds
 * it, if anything.
 */
export async function settleEditorHandbacks(store: Store, run: MaintenanceRun, execute: Execute, assertAuthority: () => void): Promise<string[]> {
    const remaining: string[] = [];
    for (const progress of run.publication?.candidates || []) {
        const editor = progress.editor;
        if (!editor?.verified) continue;
        try {
            // One scan under recovery, following the programs earlier settlements saw running wherever they now work: a
            // clone still in use is left for a later recovery, never handed back or removed.
            // Imported: only the cleanup can be left, through the completed-import replay, which reads the owned branch back first.
            if (editor.imported) {
                // An absent root, or one that is no longer this clone's, is never removed: nothing is left to settle.
                const keepClone = !lstatSync(editor.root, { throwIfNoEntry: false }) || !isRecordedRoot(editor);
                if (keepClone && run.publicationVersion !== 2 && !progress.acceptance) continue;
                if (!keepClone && editor.watchVersion !== 2) await assertQuietForRemoval(store, execute, editor);
                await importEditorHead(store, execute, progress, editor.imported, assertAuthority, { run, recovering: true, keepClone });
                if (keepClone && lstatSync(editor.root, { throwIfNoEntry: false }) && run.publicationVersion === 2)
                    throw new MaintenanceStop('authority', 'The directory at the v2 editor root was replaced; preserve it for reconciliation');
                continue;
            }
            const ledger = progress.acceptance;
            const attempt = ledger?.attempts.find(a => a.id === ledger.currentAttempt);
            // No returned head exists for this position. The recovery path checks the original supply request and worker history.
            if (run.publicationVersion === 2 && attempt?.baseSupply?.state === 'waiting' &&
                !attempt.head && !attempt.admitted && !editor.importing) continue;
            const expected = recoverableHead(run, progress, editor);
            if (!expected) continue;
            // Without a saved whole-window settlement, a restart leaves what its watch saw unknown: held for reconciliation.
            assertAccounted(editor);
            const settlement = await settleEditorClone(store, progress, recoveryWatch(store, execute, editor));
            await importEditorHead(store, execute, progress, expected, assertAuthority, { run, recovering: true, settlement });
        } catch (error) { remaining.push(`${progress.key}: ${String(error).slice(0, 300)}`); }
    }
    return remaining;
}
