import { afterEach, expect, test } from 'vitest';
import { assignMaintenanceIssue } from '../../../../server/maintenance/publication/assign-maintenance-issue';
import { runEffects } from '../../../../server/maintenance/publication/reconcile-publication';
import { cleanupFakes } from './support/fake-maintenance-github';
import { proposalFixture } from './support/proposal-fixture';

afterEach(cleanupFakes);

const dashboardBody = 'This issue lists Renovate updates and detected dependencies.\n## Detected dependencies';
const author = { login: 'pin-courier[bot]', id: 351979519, node_id: 'BOT_kgDOFPrH_w', type: 'Bot' };

function assignmentFixture(body: string) {
    const f = proposalFixture({}, true);
    const issue = f.addIssue({ title: 'Dependencies', body, extra: { user: { ...author } } });
    const bound = { number: issue.number, url: issue.html_url, nodeId: issue.node_id };
    const assign = () => {
        const ctx = f.ctx();
        return f.claimed(ctx.run, 'maintenance', () =>
            assignMaintenanceIssue(f.store, ctx.execute, ctx.owner('cms-k', issue.number), bound, 'OriginalHuman', author.login));
    };
    return { f, issue, bound, assign };
}

test('dashboard controls refuse a fresh maintenance assignment before its Effect is created', async () => {
    const { f, assign } = assignmentFixture(dashboardBody);
    await expect(assign()).rejects.toThrow(/dashboard controls/);
    expect(runEffects(f.store, f.run.id)).toEqual([]);
    expect(f.state.writes).toEqual([]);
});

test('a dashboard classified after an uncertain assignment reads back only its original issue and human', async () => {
    const { f, issue, bound, assign } = assignmentFixture('One routine dependency update.');
    f.state.faults['issue-assign'] = 'lost';
    await expect(assign()).rejects.toThrow(/502/);
    f.reopen();
    const [effect] = runEffects(f.store, f.run.id);
    expect(effect).toMatchObject({ status: 'uncertain', work: { kind: 'maintenance', id: f.run.id },
        payload: { assignees: ['OriginalHuman'] }, expectedState: { nodeId: bound.nodeId, createAuthor: author.login } });

    f.store.state.coordination!.humanDefaultAssignee = 'ChangedHuman';
    issue.body = dashboardBody;
    issue.node_id = 'I_replacement';
    await expect(assign()).rejects.toThrow(/identity or create writer changed/);
    expect(f.store.getEffect(effect.id)).toEqual(effect);
    issue.node_id = bound.nodeId;
    await expect(assign()).resolves.toEqual(['OriginalHuman']);
    expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'verified', receipt: { assignees: ['OriginalHuman'] } });
    expect(f.state.assignmentPosts).toEqual([{ number: bound.number, assignees: ['OriginalHuman'] }]);
});
