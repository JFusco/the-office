import { vi } from 'vitest';
import * as policy from '../../../../server/office/project-policy';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { BASE } from './fake-github';

export function laggingMerge(delivery: GitHubDelivery, pr: any, prior = BASE) {
    const merge = 'd'.repeat(40), branch = { sha: '9'.repeat(40) };
    Object.assign(pr, { merged_at: null, merged: false, mergeable: true, mergeable_state: 'clean', merge_commit_sha: merge });
    const testMerge = { sha: merge, parents: [{ sha: prior }, { sha: pr.head.sha }] };
    const ref = { ref: 'refs/pull/200/merge', object: { type: 'commit', sha: merge } };
    const advance = { status: 'ahead', ahead_by: 2, behind_by: 0 };
    const comparisons = new Map<string, Partial<typeof advance>>();
    vi.spyOn(policy, 'projectPolicy').mockReturnValue(policy.resolveProjectPolicy(delivery.store.project, { npmPublisher: 'push' }));
    const original = delivery.api.bind(delivery);
    const api = vi.spyOn(delivery, 'api').mockImplementation(async path => {
        if (path === 'commits/main') return { ...branch };
        if (path === 'git/commits/' + merge) return testMerge;
        if (path === 'git/ref/pull/200/merge') return ref;
        if (path.startsWith('compare/')) {
            const sha = path.slice(8, 48);
            return { ...advance, ...comparisons.get(path), base_commit: { sha }, merge_base_commit: { sha } };
        }
        return original(path);
    });
    return { testMerge, ref, branch, comparisons, api };
}
