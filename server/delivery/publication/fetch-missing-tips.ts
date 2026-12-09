import { hasCommit, isSha, originalGit, type Execute } from './original-git';
import type { ObservedTips } from './release-marker-refusal';

/**
 * Fetch each observed remote tip this repository lacks, by its exact commit, so the release-marker check can decide
 * locally (#1478). The Office merges through the provider, so a moved target exists only on the remote until
 * something fetches it. It changes no ref, worktree or FETCH_HEAD. A failed fetch is swallowed: the check then finds
 * the tip still missing and stops as incomplete coverage, as it would have without this.
 */
export async function fetchMissingTips(execute: Execute, cwd: string, tips: ObservedTips): Promise<void> {
    const git = originalGit(execute, cwd);
    for (const tip of new Set([tips.target, tips.published])) {
        if (!isSha(tip) || await hasCommit(git, tip)) continue;
        // Not `originalGit`: it disables every transport.
        await execute('git', ['fetch', '--quiet', '--no-tags', '--no-recurse-submodules', '--no-write-fetch-head', '--no-auto-maintenance', 'origin', tip], { cwd, timeout: 120000, readOnly: true })
            .catch(() => undefined);
    }
}
