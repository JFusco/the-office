import { lstatSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { currentWriteCredential, withWriteCredential } from '../github/identity/write-credential-scope';
import { AS_COMMITTED } from '../release/release-floor';
import { repairUpdates } from '../release/repair-tip';
import type { Follow } from './follow-repair';
import { generatedUpdates } from './generated-updates';
import { positive, sha, type TrialGitHub, web } from './trial-github';

/** Validate the candidate's own complete Git history. Fetch never changes its checkout.
 * A remote read cannot authorize an earlier tip when new work landed during inspection. */
export async function repairMain(github: TrialGitHub, row: Follow, main: string, current: () => boolean) {
    const { cwd, execute } = github, { pr, merge, candidate } = row;
    if (!current() || !sha(main) || !merge || !sha(merge) || !positive(pr) || !candidate) return false;
    if (main === merge) return true;
    try {
        if (currentWriteCredential() || realpathSync(cwd) !== cwd || !lstatSync(join(cwd, '.git')).isDirectory() ||
            lstatSync(join(cwd, '.git/objects/info/alternates'), { throwIfNoEntry: false })) return false;
        const git = async (...args: string[]) => (await execute('git', args, { cwd, env: AS_COMMITTED, readOnly: true, timeout: 30000 })).trim();
        if (![web, web + '.git'].includes(await git('remote', 'get-url', '--all', 'origin')) ||
            await git('rev-parse', 'HEAD') !== candidate.head || await git('branch', '--show-current') !== candidate.branch ||
            await git('status', '--porcelain') !== '' || !current()) return false;
        await withWriteCredential(operatorRollbackCredential(), () => execute('git', ['fetch', 'origin', 'main'], {
            cwd, timeout: 120000, env: { ...AS_COMMITTED, GIT_ALLOW_PROTOCOL: 'https', GIT_TERMINAL_PROMPT: '0' },
        }));
        if (await git('rev-parse', '--verify', 'FETCH_HEAD^{commit}') !== main || !current()) return false;
        const updates = await repairUpdates(execute, cwd, merge, main);
        if (!updates?.length) return false;
        await generatedUpdates(github, { pr, merge, head: candidate.head, branch: candidate.branch }, updates);
        return await git('rev-parse', '--verify', 'refs/remotes/origin/main^{commit}') === main &&
            await github.branchHead('main') === main && current();
    } catch { return false; }
}
