import { existsSync, lstatSync, mkdirSync, readdirSync, renameSync, rmdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import type { command } from '../../workers/process';

export function removedRoot(repo: string): string {
    return resolve(dirname(repo), basename(repo) + '-worktrees', '.office-removed');
}

function directory(path: string) {
    return lstatSync(path, { throwIfNoEntry: false })?.isDirectory();
}

// Never walk upward or recursively delete a shared parent. rmdir arbitrates concurrent creation.
function trim(root: string) {
    if (!directory(dirname(root))) return;
    for (const path of [root, dirname(root)]) {
        try { rmdirSync(path); } catch { /* missing, busy or still in use */ }
    }
}

/** Keep the original identity in the staged name. Only a confirmed unregister makes this tree disposable. */
export function moveAside(worktree: string): string {
    const root = resolve(dirname(worktree), '.office-removed'), stat = lstatSync(worktree);
    if (!directory(dirname(worktree)) || !stat.isDirectory()) throw Error('Candidate location changed');
    mkdirSync(root, { recursive: true, mode: 0o700 });
    if (!directory(root)) throw Error('Unsafe candidate disposal directory');
    const aside = resolve(root, basename(worktree) + '.' + stat.dev + '.' + stat.ino);
    if (lstatSync(aside, { throwIfNoEntry: false })) throw Error('Candidate disposal path already occupied');
    renameSync(worktree, aside);
    return aside;
}

export function moveBack(aside: string, worktree: string): void {
    if (existsSync(worktree)) throw Error('Candidate path reoccupied during removal');
    renameSync(aside, worktree);
    trim(dirname(aside));
}

const purging = new Set<string>();

/** Only the exact directory marked after Git read-back is retried. A failed restore or foreign file stays put. */
export function purgeRemoved(execute: typeof command, repo: string, confirmed?: string): void {
    const root = removedRoot(repo);
    if (confirmed) renameSync(confirmed, confirmed + '.removed');
    try {
        if (!directory(dirname(root))) return;
        if (directory(root)) for (const entry of readdirSync(root)) {
            const path = resolve(root, entry);
            if (purging.has(path) || !/^\d+-[\w.-]+\.\d+\.\d+\.removed$/.test(entry)) continue;
            const stat = lstatSync(path);
            if (!stat.isDirectory() || !entry.endsWith('.' + stat.dev + '.' + stat.ino + '.removed')) continue;
            purging.add(path);
            void execute('rm', ['-rf', '--', path], { timeout: 30 * 60 * 1000 })
                .catch(() => { /* retry on the next poll */ })
                .finally(() => { purging.delete(path); trim(root); });
        }
        trim(root);
    } catch { /* recheck the same directory on the next poll */ }
}
