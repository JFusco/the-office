import type { GitHubRun } from '../../src/shared';

export const positiveProviderId = (value: unknown): value is number =>
    typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
const commit = (value: unknown) => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);

/** Preserve a provider comparison only when the workflow and both sides of the PR agree on repository and head. */
export function workflowComparison(run: any): GitHubRun['comparison'] {
    const repo = run?.repository, prs = run?.pull_requests;
    if (run?.event !== 'pull_request' || !positiveProviderId(repo?.id) || typeof repo.full_name !== 'string' ||
        !/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(repo.full_name) || typeof run.path !== 'string' ||
        !Array.isArray(prs) || prs.length !== 1 || run.head_repository?.id !== repo.id) return;
    const [pr] = prs;
    if (!positiveProviderId(pr?.number) || pr.head?.repo?.id !== repo.id || pr.base?.repo?.id !== repo.id ||
        !commit(pr.base.sha) || !commit(pr.head.sha) || pr.head.sha !== run.head_sha ||
        !pr.head.ref || pr.head.ref !== run.head_branch || pr.base.ref !== 'main') return;
    return { repository: repo.id, slug: repo.full_name.toLowerCase(), pr: pr.number, base: pr.base.sha, path: run.path };
}
