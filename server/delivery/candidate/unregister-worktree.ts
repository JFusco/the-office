import { existsSync, lstatSync, realpathSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import type { command } from '../../workers/process';
import { moveAside, moveBack, purgeRemoved } from './move-aside';

/** Git lists physical paths even if a parent of the repository is an alias. The sibling itself must be real. */
export function registrationPath(worktree: string) {
    const parent = dirname(worktree);
    if (lstatSync(parent, { throwIfNoEntry: false })?.isSymbolicLink() ||
        lstatSync(worktree, { throwIfNoEntry: false })?.isSymbolicLink()) throw Error('Linked candidate location changed');
    return resolve(realpathSync(dirname(parent)), basename(parent), basename(worktree));
}

/** Unregister just this verified checkout. A repository-wide prune would include unrelated missing checkouts. */
export async function unregisterWorktree(execute: typeof command, repo: string, worktree: string,
    registered: () => Promise<string[][]>, guard: () => void, interrupted: boolean) {
    const path = registrationPath(worktree);
    const direct = !existsSync(worktree) || existsSync(resolve(worktree, '.gitmodules'));
    guard();
    const aside = direct ? undefined : moveAside(worktree);
    try {
        await execute('git', ['worktree', 'remove', ...(direct && interrupted ? ['--force'] : []), '--', path],
            { cwd: repo, timeout: 10 * 60 * 1000 });
        if ((await registered()).some(block => block[0] === 'worktree ' + path))
            throw Error('Candidate stayed registered after removal');
    } catch (error) {
        if (!aside) throw error;
        moveBack(aside, worktree);
        throw Error(String(error) + '; restored in place');
    }
    purgeRemoved(execute, repo, aside);
    if (existsSync(worktree)) throw Error('Candidate path remains after removal');
}
