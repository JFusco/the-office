import { expect, test } from 'vitest';
import { publicationEvidence } from '../../../server/overlord/automated-publication';
import { publicationFixture, branch } from './publication-fixture';
import { base, integration, tree } from './trial-provider-fixture';

test('merge evidence binds an exact clean candidate to the tested PR integration without a credential exchange or write', async () => {
    const { input, execute, remote, token } = await publicationFixture('merge');
    expect(await publicationEvidence(input, execute)).toEqual({ base, branch, testedCommit: integration, testedTree: tree });
    expect(remote.reads.filter(r => r.path.endsWith('/jobs?per_page=100'))).toHaveLength(3);
    expect(remote.writes).toEqual([]);
    expect(token).not.toHaveBeenCalled();
});

test.each(['head', 'dirty', 'ancestor', 'branch', 'main', 'bot', 'skipped-build', 'thread', 'wrong-pr', 'missing-tree', 'wrong-tree'])(
    'no merge evidence with stale or incomplete %s', async mode => {
        const { input, execute, remote, local } = await publicationFixture('merge');
        if (mode === 'head') local.head = 'd'.repeat(40);
        if (mode === 'dirty') local.status = ' M server/index.ts';
        if (mode === 'ancestor') local.base = '0'.repeat(40);
        if (mode === 'branch') local.branch = 'codex/12-unrelated';
        if (mode === 'main') remote.data['git/ref/heads/main'].object.sha = '1'.repeat(40);
        if (mode === 'bot') remote.pull.user = { ...remote.actor, id: 1 };
        if (mode === 'skipped-build') remote.jobs[0].jobs[1].conclusion = 'skipped';
        if (mode === 'thread') remote.graph.reviewThreads.nodes.push({ isResolved: false });
        if (mode === 'wrong-pr') remote.pull.number++;
        if (mode === 'missing-tree') delete remote.data['commits/' + integration].commit.tree;
        if (mode === 'wrong-tree') remote.data['commits/' + integration].commit.tree.sha = 'f'.repeat(40);
        await expect(publicationEvidence(input, execute)).rejects.toThrow();
        expect(remote.writes).toEqual([]);
    });
