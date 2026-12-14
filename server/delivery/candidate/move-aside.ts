import { lstatSync, mkdirSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import type { command } from '../../workers/process';

export function removedRoot(repo: string): string {
    return resolve(dirname(repo), basename(repo) + '-worktrees', '.office-removed');
}

function directory(path: string) {
    return lstatSync(path, { throwIfNoEntry: false })?.isDirectory();
}

export function candidateDirectoryIdentity(worktree: string): string | undefined {
    const stat = lstatSync(worktree, { bigint: true, throwIfNoEntry: false });
    if (!stat) return;
    if (!stat.isDirectory()) throw Error('Candidate location changed; preserved');
    return stat.dev + '.' + stat.ino;
}

export function assertCandidateDirectory(worktree: string, identity: string | undefined) {
    if (candidateDirectoryIdentity(worktree) !== identity)
        throw Error('Candidate location changed during cleanup; preserved');
}

// Never walk upward or recursively delete a shared parent. rmdir arbitrates concurrent creation.
function trim(root: string) {
    if (!directory(dirname(root))) return;
    for (const path of [root, dirname(root)]) {
        try { rmdirSync(path); } catch { /* missing, busy or still in use */ }
    }
}

/** Keep the inspected identity in the staged name. Only a confirmed unregister makes this tree disposable. */
export function moveAside(worktree: string, identity: string): string {
    const root = resolve(dirname(worktree), '.office-removed');
    if (!directory(dirname(worktree))) throw Error('Candidate location changed; preserved');
    mkdirSync(root, { recursive: true, mode: 0o700 });
    if (!directory(root)) throw Error('Unsafe candidate disposal directory');
    const aside = resolve(root, basename(worktree) + '.' + identity);
    if (lstatSync(aside, { throwIfNoEntry: false })) throw Error('Candidate disposal path already occupied');
    assertCandidateDirectory(worktree, identity);
    renameSync(worktree, aside);
    return aside;
}

export function moveBack(aside: string, worktree: string, identity: string): void {
    if (lstatSync(worktree, { throwIfNoEntry: false })) throw Error('Candidate path reoccupied during removal');
    assertCandidateDirectory(aside, identity);
    renameSync(aside, worktree);
    trim(dirname(aside));
}

const purging = new Set<string>();

function purgeDisposal(execute: typeof command, path: string) {
    const entry = basename(path);
    if (purging.has(path) || !/^\d+-[\w.-]+\.\d+\.\d+\.removed$/.test(entry)) return;
    const stat = lstatSync(path, { bigint: true, throwIfNoEntry: false });
    if (!stat?.isDirectory() || !entry.endsWith('.' + stat.dev + '.' + stat.ino + '.removed')) return;
    purging.add(path);
    void execute('rm', ['-rf', '--', path], { timeout: 30 * 60 * 1000 })
        .catch(() => { /* retry on the next background poll */ })
        .finally(() => { purging.delete(path); trim(dirname(path)); });
}

export function purgeConfirmedRemoval(execute: typeof command, aside: string, identity: string) {
    const root = dirname(aside), confirmed = aside + '.removed';
    if (!directory(dirname(root)) || !directory(root)) throw Error('Unsafe candidate disposal directory');
    if (lstatSync(confirmed, { throwIfNoEntry: false })) throw Error('Confirmed candidate disposal path already occupied');
    assertCandidateDirectory(aside, identity);
    renameSync(aside, confirmed);
    purgeDisposal(execute, confirmed);
}

/** The background poll retries confirmed disposals. Unconfirmed moves and foreign entries stay in place. */
export function purgeRemoved(execute: typeof command, repo: string): void {
    const root = removedRoot(repo);
    try {
        if (!directory(dirname(root))) return;
        if (directory(root)) for (const entry of readdirSync(root)) purgeDisposal(execute, resolve(root, entry));
        trim(root);
    } catch { /* recheck on the next background poll */ }
}
