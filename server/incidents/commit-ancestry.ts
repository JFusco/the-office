import type { command } from '../workers/process';
import { OFFICE_REPOSITORY, readGitHub } from './office-repository';

/**
 * Whether `commit` is in the history of `ref` (a branch or another commit of the Office's
 * repository), as GitHub's compare reports it. Only a positive answer is believed and only a plain
 * negative one is taken as no; anything else is refused.
 */
export async function inHistoryOf(commit: string, ref: string, execute: typeof command): Promise<boolean> {
    // `ref` compared against the commit: ahead or identical means the commit is in its history.
    const { status } = await readGitHub<{ status?: unknown }>(execute, ['api', `repos/${OFFICE_REPOSITORY}/compare/${commit}...${ref}`]);
    if (status === 'ahead' || status === 'identical') return true;
    if (status === 'behind' || status === 'diverged') return false;
    throw new Error(`GitHub did not say how ${ref} compares with ${commit}`);
}

/** A later activation needs an affirmative comparison of these exact objects. Keep
 * large file patches out of the command result and reject truncated or swapped tips. */
export async function displayDescendant(merge: string, release: string, execute: typeof command) {
    const reply = await readGitHub<{ status?: string; base?: string; common?: string; tip?: string;
        ahead?: number; behind?: number }>(execute, [
        'api', `repos/${OFFICE_REPOSITORY}/compare/${merge}...${release}`, '--jq',
        '{status, base: .base_commit.sha, common: .merge_base_commit.sha, tip: .commits[-1].sha, ahead: .ahead_by, behind: .behind_by}',
    ]);
    if (reply.status === 'behind' || reply.status === 'diverged') return false;
    if (reply.status !== 'ahead' || reply.base !== merge || reply.common !== merge ||
        reply.tip !== release || reply.behind !== 0 || !Number.isSafeInteger(reply.ahead) || !(reply.ahead! > 0))
        throw Error('The later Office release could not be confirmed against the merged repair.');
    return true;
}
