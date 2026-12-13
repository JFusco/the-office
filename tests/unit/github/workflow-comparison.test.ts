import { expect, test } from 'vitest';
import { workflowComparison } from '../../../server/github/workflow-comparison';

test('a workflow binds to one repository, its main comparison and the exact candidate', () => {
    const repo = { id: 8, full_name: 'Example/Repo' };
    const base = { sha: 'a'.repeat(40), ref: 'main', repo }, head = { sha: 'b'.repeat(40), ref: 'candidate', repo };
    const pr = { number: 8, head, base };
    const run = { repository: repo, head_repository: repo, head_sha: head.sha, head_branch: head.ref,
        pull_requests: [pr], event: 'pull_request', path: 'check.yml' };
    expect(workflowComparison(run)).toEqual({ slug: 'example/repo', repository: 8, pr: 8, base: base.sha, path: 'check.yml' });
    for (const invalid of [{ repository: { ...repo, id: 7 } }, { head_repository: { id: 9 } },
        { head_sha: base.sha }, { pull_requests: [pr, pr] }, { event: 'workflow_dispatch' },
        { pull_requests: [{ ...pr, base: { ...base, ref: 'other' } }] }])
        expect(workflowComparison({ ...run, ...invalid })).toBeUndefined();
});
