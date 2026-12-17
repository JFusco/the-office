import { describe, expect, test } from 'vitest';
import { correlatedBuild } from '../../../server/jira-azure/azure';
import type { AzureBuild, AzurePR } from '../../../src/shared';

const policy = { name: 'Build', status: 'approved', buildId: 9 };
const pr: AzurePR = {
    id: 3, title: 'Synthetic test', draft: false, status: 'active', url: '',
    source: 'refs/heads/test', target: 'refs/heads/staging',
    commit: 'a'.repeat(40), mergeCommit: 'b'.repeat(40), policies: [policy],
};
const build: AzureBuild = {
    id: 9, name: 'shell-ci', status: 'completed', result: 'succeeded',
    commit: pr.mergeCommit, branch: 'refs/pull/3/merge', url: '', stages: [],
};

describe('Azure policy build correlation', () => {
    test('only the policy-linked build counts, even when other runs share the branch or merge commit', () => {
        const unrelated = [
            { ...build, id: 12, branch: pr.target },
            { ...build, id: 11, branch: 'refs/pull/4/merge' },
            { ...build, id: 10 },
        ];
        expect(correlatedBuild(pr, unrelated)).toBeUndefined();
        expect(correlatedBuild(pr, [...unrelated, build])).toEqual(build);
    });

    test('requires a known PR head and the current merge commit', () => {
        expect(correlatedBuild({ ...pr, commit: '' }, [build])).toBeUndefined();
        expect(correlatedBuild({ ...pr, mergeCommit: '' }, [{ ...build, commit: '' }])).toBeUndefined();
        expect(correlatedBuild({ ...pr, mergeCommit: 'c'.repeat(40) }, [build])).toBeUndefined();
        expect(correlatedBuild(pr, [{ ...build, commit: pr.commit }])).toBeUndefined();
    });

    test('requires completed success from the linked run', () => {
        expect(correlatedBuild(pr, [{ ...build, status: 'inProgress' }])).toBeUndefined();
        expect(correlatedBuild(pr, [{ ...build, result: 'failed' }, { ...build, id: 8 }])).toBeUndefined();
    });

    test('requires a positive build ID and approval of every blocking policy', () => {
        const review = { name: 'Review', status: 'running', buildId: 0 };
        expect(correlatedBuild({ ...pr, policies: [] }, [build])).toBeUndefined();
        expect(correlatedBuild({ ...pr, policies: [{ ...policy, buildId: 0 }] }, [{ ...build, id: 0 }])).toBeUndefined();
        expect(correlatedBuild({ ...pr, policies: [{ ...policy, status: 'running' }] }, [build])).toBeUndefined();
        expect(correlatedBuild({ ...pr, policies: [policy, review] }, [build])).toBeUndefined();
        expect(correlatedBuild({ ...pr, policies: [policy, { ...review, status: 'approved' }] }, [build])).toEqual(build);
    });
});
