import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { assignUnownedIssue, assignmentIntent } from '../../../server/github/assign-unowned-issue';
import { promoteBacklog } from '../../../server/delivery/intake/backlog-promotion';
import { GitHubDelivery } from '../../../server/delivery/pipeline/github-delivery';
import { Coordinator } from '../../../server/scheduling/coordination';
import { githubIssueInventory } from '../../../server/scheduling/github-issue-inventory';
import type { Execute } from '../../../server/delivery/board/project-graphql';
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
test.each(['prepared','uncertain'] as const)('a retained %s publisher intent prevents another claim or pickup', async status => {
    const x = fixture(), id = 'feature:older-assignment';
    x.f.store.putEffect({ id, work: { projectId: x.f.store.project.id, kind: 'feature', id: 'feature' }, attemptId: 'one',
        operation: 'feature-assign', target: x.f.store.project.repository, authorization: 'old-preview',
        payload: { key: 'GH-5', operation: { kind: 'assign', payload: { assignees: ['older'] } } }, expectedState: {}, status,
        createdAt: '', dispatchedAt: status === 'uncertain' ? 'sent' : '', verifiedAt: '', receipt: null, error: '', elapsedMs: null });
    x.setOwners(['seen']);
    await expect(x.assign()).rejects.toThrow('awaits reconciliation');
    expect(x.sends()).toBe(0);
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

test('a native closing PR appearing during the final assignment GET prevents both pickup writes', async () => {
    const f = fakeGitHub();
    f.state.issue.assignees = [];
    f.state.cards[0].status = 'backlog';
    const id = assignmentIntent(f.store, 5);
    const execute: Execute = async (program, args, options) => {
        if (args[1] === `repos/${f.store.project.repository}/issues/5` && f.store.getEffect(id)?.status === 'prepared')
            f.state.prs.push({ number: 119, state: 'open', body: 'Closes #5' });
        return f.execute(program, args, options);
    };
    const coordinator = new Coordinator(f.store, f.engine, execute);
    coordinator.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await expect(promoteBacklog(coordinator, new GitHubDelivery(f.store, f.engine, execute), issue)).rejects.toThrow('closing pull request');
    expect(f.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.state.mutations).toEqual([]);
    expect(coordinator.state.jobs).toEqual([]);
});
