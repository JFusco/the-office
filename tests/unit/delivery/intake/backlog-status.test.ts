import { afterEach, expect, test } from 'vitest';
import { initialBacklogStatus } from '../../../../server/delivery/intake/backlog-status';
import { githubIssueInventory } from '../../../../server/scheduling/github-issue-inventory';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

test.each(['first placement', 'missing Status', 'returned', 're-added', 'bad pagination'] as const)('%s in live project history', async scenario => {
    const f = fakeGitHub(), { store, state } = f;
    state.cards[0].status = 'backlog';
    const original = state.backlogHistory(), [add, status] = original.nodes;
    if (scenario === 'missing Status') state.backlogHistory = () => ({ ...original, nodes: [add] });
    if (scenario === 'returned') state.backlogHistory = () => ({ ...original, nodes: [add, status,
        { ...status, id: 'ready', previousStatus: 'Backlog', status: 'Ready' },
        { ...status, id: 'returned', previousStatus: 'Ready' }] });
    if (scenario === 're-added') state.backlogHistory = () => ({ ...original, nodes: [add, status,
        { ...add, id: 'removed', __typename: 'RemovedFromProjectV2Event' }, { ...add, id: 'another-add' }] });
    if (scenario === 'bad pagination') state.backlogHistory = () => ({ ...original, pageInfo: { hasNextPage: true, endCursor: '' } });
    const [issue] = githubIssueInventory([[state.issue]], (await f.engine.github.board())!, store.project.repository);
    const read = initialBacklogStatus(store, f.execute, issue);
    if (scenario === 'first placement') await expect(read).resolves.toMatchObject({ owners: ['JFusco'], events: [add.id, status.id],
        target: { project: 'project', item: 'issue-card', field: 'status', option: 'ready' } });
    else await expect(read).rejects.toThrow(/history pagination|history does not prove/);
    expect(state.mutations).toEqual([]);
});

test('an authenticated scanner owns its marked issue on the registered source project', async () => {
    const f = fakeGitHub(5, { repository: 'JFusco/accessibility-standards' });
    f.store.project.id = 'accessibility-standards';
    f.state.cards[0].status = 'backlog';
    f.state.issue.body = `<!-- official-source:${'a'.repeat(64)} -->`;
    f.state.issue.user = { login: 'github-actions[bot]', id: 41898282 };
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await expect(initialBacklogStatus(f.store, f.execute, issue)).rejects.toThrow('scanner owns');
    f.state.issue.body = 'An ordinary issue without a source marker';
    await expect(initialBacklogStatus(f.store, f.execute, issue)).resolves.toMatchObject({ source: 'backlog' });
});
