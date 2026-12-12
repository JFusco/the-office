import { expect, test } from 'vitest';
import { actions, providerFixture } from './trial-provider-fixture';

test('preflight refuses a conflicting issue even on a later page, missing labels or incomplete inventory', async () => {
    const f = await providerFixture('issue');
    const page = f.data.inventory[0], repository = page.data.repository;
    const first = { totalCount: 101, pageInfo: { hasNextPage: true, endCursor: 'next' },
        nodes: Array.from({ length: 100 }, (_, i) => ({ number: 100 + i, title: 'other' })) };
    f.data.inventory = [{ data: { repository: { ...repository, issues: first } } }];
    await expect(f.qualify()).rejects.toThrow();
    f.inventory.totalCount = 101;
    f.inventory.nodes.push(f.issue);
    f.data.inventory.push(page);
    await expect(f.qualify()).rejects.toThrow();
    f.inventory.nodes[0] = { number: 12, title: 'different' };
    await expect(f.provider.preState(f.action)).resolves.toMatchObject({ absent: true });
    f.data['labels?per_page=100'] = [[]];
    await expect(f.qualify()).rejects.toThrow();
    expect(f.writes).toEqual([]);
});

test('issue labels include a kind and an area, each exactly once', async () => {
    const f = await providerFixture('issue');
    for (const labels of [['bug'], ['area:ui'], ['bug', 'area:ui', 'bug']]) {
        await expect(f.provider.preState({ ...actions.issue, labels })).rejects.toThrow();
    }
    expect(f.writes).toEqual([]);
});

test('recovery requires one exact issue, actor, body and label set', async () => {
    const f = await providerFixture('issue');
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    f.inventory.nodes.push({ ...f.issue, number: 14 });
    f.inventory.totalCount++;
    await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    f.inventory.nodes.pop();
    f.inventory.totalCount--;
    for (const change of [{ user: { ...f.actor, id: 8 } }, { body: 'changed' }, { labels: [] }, { pull_request: {} },
        { created_at: '2026-11-20T12:00:00Z' }, { html_url: 'https://example.test/issues/12' }]) {
        f.data['issues/12'] = { ...f.issue, ...change };
        await expect(f.trial.reconcile(f.id)).rejects.toThrow();
    }
    expect(f.writes).toHaveLength(1);
    expect(f.store.getEffect(f.id)?.status).toBe('uncertain');
});
