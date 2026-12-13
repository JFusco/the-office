import { expect, test } from 'vitest';
import { base, head, integration, providerFixture, tree } from './trial-provider-fixture';

test('the successful run binds its tested integration and tree into the exact approved pre-state', async () => {
    const f = await providerFixture('merge');
    const tested = f.data['commits/' + integration];
    for (const sha of [undefined, '', 'missing']) {
        tested.commit.tree.sha = sha;
        await expect(f.trial.preview(f.id, f.action)).rejects.toThrow();
    }
    tested.commit.tree.sha = tree;
    const { beforeDigest } = await f.trial.preview(f.id, f.action);
    tested.commit.tree.sha = 'f'.repeat(40);
    await expect(f.trial.qualify(f.id, f.action, beforeDigest)).rejects.toThrow();
    expect(f.writes).toEqual([]);
    tested.commit.tree.sha = tree;
    await f.trial.qualify(f.id, f.action, beforeDigest);
    expect(f.store.getEffect(f.id)?.expectedState).toMatchObject({ before: {
        base, head, testedCommit: integration, testedTree: tree, qualityRun: 1, attempt: 1,
    } });
});

test('only full, successful Office checks on this head and base are sufficient', async () => {
    const f = await providerFixture('merge');
    for (const { jobs } of f.jobs) for (const job of jobs) {
        const previous = job.conclusion;
        job.conclusion = job.name === 'commitlint' ? 'failure' : 'skipped';
        await expect(f.qualify()).rejects.toThrow();
        job.conclusion = previous;
    }
    for (const job of [f.jobs[0].jobs[1], f.jobs[0].jobs[2]]) {
        const original = job.steps;
        const [step] = original;
        for (const steps of [[], [step, step], [{ ...step, conclusion: 'skipped' }],
            [{ ...step, name: step.name.replace('PR 13', 'PR 14') }],
            [{ ...step, name: step.name.replace(integration, 'e'.repeat(40)) }]]) {
            job.steps = steps;
            await expect(f.qualify()).rejects.toThrow();
        }
        job.steps = original;
    }
    const commit = f.data['commits/' + integration];
    for (const parents of [[head, base], [base, head, integration], ['e'.repeat(40), head], [base, 'e'.repeat(40)]]) {
        commit.parents = parents.map(sha => ({ sha }));
        await expect(f.qualify()).rejects.toThrow();
    }
    commit.parents = [{ sha: base }, { sha: head }];
    const run = f.runs[0];
    f.runs[0] = { ...run, pull_requests: [{ ...f.pull, base: { ...f.pull.base, sha: 'e'.repeat(40) } }] };
    await expect(f.qualify()).rejects.toThrow();
    f.runs[0] = { ...run, head_sha: 'e'.repeat(40) };
    await expect(f.qualify()).rejects.toThrow();
    f.runs[0] = run;
    f.runs.push({ ...run, id: 99, run_number: 3, status: 'queued' });
    f.data['actions/runs?event=pull_request&head_sha=' + head + '&per_page=100'].total_count++;
    await expect(f.qualify()).rejects.toThrow();
    expect(f.writes).toEqual([]);
});

test('approval cannot override provider flags, stale state, incomplete reviews, open threads or failed rollup', async () => {
    const f = await providerFixture('merge');
    const pageInfo = { hasNextPage: false };
    for (const fields of [
        { isDraft: true }, { reviewDecision: 'REVIEW_REQUIRED' }, { reviewDecision: 'CHANGES_REQUESTED' },
        { latestReviews: { nodes: [{ state: 'CHANGES_REQUESTED' }], pageInfo } },
        { reviewThreads: { nodes: [{ isResolved: false }], pageInfo } },
        { reviewThreads: { nodes: [], pageInfo: { hasNextPage: true } } },
        { mergeStateStatus: 'BLOCKED' }, { baseRefOid: head }, { autoMergeRequest: {} },
        { commits: { nodes: [{ commit: { oid: head, statusCheckRollup: { state: 'PENDING' } } }] } },
    ]) {
        f.data.graphql.data.repository.pullRequest = { ...f.graph, ...fields };
        await expect(f.qualify()).rejects.toThrow();
    }
    expect(f.writes).toEqual([]);
});
