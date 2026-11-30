import { afterEach, expect, test, vi } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../../delivery/support/fake-github';
import { assignableUsers, saveHumanAssignee } from '../../../../server/github/identity/assignable-users';
afterEach(cleanupFakes);

test('repository-bound complete options are read on demand, and save checks membership again', async () => {
    const f = fakeGitHub(5, { onDisk: true });
    let removed = false;
    const execute = vi.fn(async (_program: string, _args: string[], options?: { input?: string }) => {
        const { after } = JSON.parse(options?.input || '{}').variables;
        const logins = after ? (removed ? [] : ['alex']) : ['JFusco','office[bot]'];
        return JSON.stringify({ data: { repository: { nameWithOwner: f.store.project.repository, assignableUsers: {
            nodes: logins.map(login => ({ __typename: 'User', login })), pageInfo: { hasNextPage: !after, endCursor: after ? null : 'next' }
        } } } });
    });
    expect(await assignableUsers(f.store, execute, () => {})).toEqual({ selected: 'JFusco', logins: ['alex','JFusco'] });
    expect(await saveHumanAssignee(f.store, execute, 'ALEX', () => {})).toEqual({ selected: 'alex' });
    removed = true;
    await expect(saveHumanAssignee(f.store, execute, 'alex', () => {})).rejects.toThrow();
    await expect(saveHumanAssignee(f.store, execute, 'office[bot]', () => {})).rejects.toThrow();
    expect(f.store.state.coordination!.humanDefaultAssignee).toBe('alex');
    expect(execute).toHaveBeenCalledTimes(8);
    expect(f.reopen().store.state.coordination!.humanDefaultAssignee).toBe('alex');
});
