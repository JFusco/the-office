import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { assignUnownedIssue, assignmentIntent } from '../../../server/github/assign-unowned-issue';
afterEach(cleanupFakes);

function fixture() {
    const f = fakeGitHub(5, { onDisk: true });
    let owners: string[] = [], sends = 0, drop = false;
    const execute = async (_program: string, args: string[], options?: { input?: string }) => {
        if (args.includes('POST')) {
            sends++;
            expect(args[1]).toBe(`repos/${f.store.project.repository}/issues/5/assignees`);
            if (!drop) owners.push(...JSON.parse(options?.input || '{}').assignees);
            return '{}';
        }
        return JSON.stringify({ ...f.state.issue, assignees: owners.map(login => ({ login })) });
    };
    return { f, assign: () => assignUnownedIssue(f.store, execute, 5, () => {}),
        setOwners: (value: string[]) => { owners = value; }, sends: () => sends, lose: () => { drop = true; } };
}
test('an existing human needs no write and an empty issue gets the human selected at dispatch', async () => {
    const x = fixture();
    x.setOwners(['current', 'other']);
    expect(await x.assign()).toEqual(['current', 'other']);
    expect(x.sends()).toBe(0);
    x.setOwners([]); x.f.store.state.coordination!.humanDefaultAssignee = 'new-owner';
    expect(await x.assign()).toEqual(['new-owner']);
    expect(x.sends()).toBe(1);
});
test('a prepared assignment is rejected unsent when a human has already taken the issue', async () => {
    const x = fixture();
    const id = assignmentIntent(x.f.store, 5);
    x.f.store.putEffect({ id, work: { projectId: x.f.store.project.id, kind: 'issue', id: '5' }, attemptId: id,
        operation: 'github-issue-assign', target: x.f.issueUrl, authorization: 'office-harness', payload: { assignees: ['original'] },
        expectedState: { assignees: [] }, status: 'prepared', createdAt: '', dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null });
    x.setOwners(['other']);
    expect(await x.assign()).toEqual(['other']);
    expect(x.f.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(x.sends()).toBe(0);
});

test('an uncertain assignment remains bound to the original human across a changed default', async () => {
    const x = fixture();
    x.lose(); await expect(x.assign()).rejects.toThrow();
    expect(x.f.store.getEffect(assignmentIntent(x.f.store, 5))?.status).toBe('uncertain');
    x.f.store.state.coordination!.humanDefaultAssignee = 'changed';
    x.setOwners(['changed']); await expect(x.assign()).rejects.toThrow();
    x.setOwners(['JFusco','changed']); expect(await x.assign()).toEqual(['JFusco','changed']);
    x.setOwners([]); await expect(x.assign()).rejects.toThrow();
    expect(x.sends()).toBe(1);
});
