import { existsSync, lstatSync, realpathSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import type { command } from '../../workers/process';
import { assertCandidateDirectory, moveAside, moveBack, purgeConfirmedRemoval } from './move-aside';

/** Git lists physical paths even if a parent of the repository is an alias. The sibling itself must be real. */
export function registrationPath(worktree: string) {
    const parent = dirname(worktree);
    if (lstatSync(parent, { throwIfNoEntry: false })?.isSymbolicLink() ||
        lstatSync(worktree, { throwIfNoEntry: false })?.isSymbolicLink()) throw Error('Linked candidate location changed');
    return resolve(realpathSync(dirname(parent)), basename(parent), basename(worktree));
}

/** Unregister just this verified checkout. A repository-wide prune would include unrelated missing checkouts. */
export async function unregisterWorktree(execute: typeof command, repo: string, worktree: string,
    registered: () => Promise<string[][]>, guard: () => void, interrupted: boolean, identity: string | undefined) {
    guard();
    const path = registrationPath(worktree);
    const staged = identity !== undefined && !existsSync(resolve(worktree, '.gitmodules'))
        ? { path: moveAside(worktree, identity), identity } : undefined;
    assertCandidateDirectory(worktree, staged ? undefined : identity);
    const failure = await execute('git', ['worktree', 'remove', ...(!staged && interrupted ? ['--force'] : []), '--', path],
        { cwd: repo, timeout: 10 * 60 * 1000 }).then(() => undefined, (error: unknown) => ({ error }));

    const entries = await registered().catch(() => registered()).catch((error: unknown) => {
        throw Error('Could not confirm candidate unregistration' + (staged ? '. Staged checkout preserved at ' + staged.path : '') + ': ' + String(error));
    });
    if (entries.some(block => block[0] === 'worktree ' + path)) {
        const reason = failure ? String(failure.error) : 'Candidate stayed registered after removal';
        if (!staged) throw Error(reason);
        moveBack(staged.path, worktree, staged.identity);
        throw Error(reason + '; restored in place');
    }
    assertCandidateDirectory(worktree, undefined);
    if (staged) purgeConfirmedRemoval(execute, staged.path, staged.identity);
}
