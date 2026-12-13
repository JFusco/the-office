import { expect, test } from 'vitest';
import { base, branch, head, merged, providerFixture, tree } from './trial-provider-fixture';

test('draft admission and lost-response recovery refuse changed heads and competing PRs', async () => {
    const f = await providerFixture('draft');
    const ref = f.data['git/ref/heads/' + branch];
    ref.object.sha = base;
    await expect(f.qualify()).rejects.toThrow();
    ref.object.sha = head;
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    for (const change of [{ user: { ...f.actor, login: 'operator' } }, { draft: false }, { title: 'other' },
        { head: { ...f.pull.head, sha: base } }, { base: { ...f.pull.base, ref: 'release' } }]) {
        f.data['pulls/13'] = { ...f.pull, ...change };
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    }
    f.data['pulls/13'] = f.pull;
    f.data['pulls?state=all&head=' + encodeURIComponent('JFusco:' + branch) + '&per_page=100'][0].push({ number: 14 });
    await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    expect(f.writes).toHaveLength(1);
});

test('ready requires the event actor even if the bot authored the PR', async () => {
    const f = await providerFixture('ready');
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    for (const rows of [[], [f.event, f.event], [{ ...f.event, actor: { ...f.actor, id: 2 } }],
        [{ ...f.event, created_at: '2026-11-20T00:00:00Z' }], [f.event, { ...f.event, event: 'convert_to_draft' }],
        [f.event, { ...f.event, id: 35, created_at: undefined }],
        [f.event, { ...f.event, id: 35, created_at: '2026-11-20' }],
        [f.event, { ...f.event, id: 35, event: 'convert_to_draft', created_at: 'invalid' }]]) {
        f.data['issues/13/timeline?per_page=100'] = [rows];
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
        expect(f.store.getEffect(f.id)?.status).toBe('uncertain');
    }
    f.data['issues/13/timeline?per_page=100'] = [[f.event]];
    await expect(f.trial.reconcile(f.id)).resolves.toMatchObject({ status: 'verified' });
    expect(f.writes).toHaveLength(1);
});

test('merge requires the merging actor and a two-parent commit on the approved base and head', async () => {
    const f = await providerFixture('merge');
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    f.pull.merged_by = { ...f.actor, id: 42 };
    await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    f.pull.merged_by = f.actor;
    const result = f.data['commits/' + merged];
    for (const sha of [undefined, 'f'.repeat(40)]) {
        result.commit.tree.sha = sha;
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
        expect(f.store.getEffect(f.id)?.status).toBe('uncertain');
    }
    result.commit.tree.sha = tree;
    for (const parents of [[base], [head, base], [merged, head], [base, 'd'.repeat(40)]]) {
        result.parents = parents.map(sha => ({ sha }));
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    }
    result.parents = [{ sha: base }, { sha: head }];
    await expect(f.trial.reconcile(f.id)).resolves.toMatchObject({ status: 'verified' });
    expect(f.writes).toHaveLength(1);
});
