import { basename, dirname, resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { claimedDelivery, registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import { harnessCloseout } from '../../../../../server/delivery/closeout/closeout';
import { coveredEffects } from '../../../../../server/delivery/closeout/covered-alert/effects';
import { coveredSubjects } from '../../../../../server/delivery/closeout/covered-alert/owner';
import { cleanupFakes } from '../../support/fake-github';
import { accountedWrite } from '../../../../../server/delivery/closeout/covered-alert/accounted-write';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('attributes issue creation, assignment and board writes to the saved original', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    const e: any = {
        work: { kind: 'delivery', id: f.record.id, projectId: f.store.project.id },
        attemptId: f.record.id,
        dispatchedAt: '2026-11-01T00:01:00Z',
        status: 'verified',
        operation: 'github-issue-create',
        target: f.store.project.repository + '#' + f.record.id,
        payload: { alert: f.record.alert },
        receipt: { url: f.issue.html_url, nodeId: f.issue.node_id, number: f.record.issue }
    };
    const check = () => accountedWrite(f.store, f.record, f.job, f.owner, e, []);
    expect(check()).toBe(true);
    e.receipt.nodeId = 'another';
    expect(check()).toBe(false);
    Object.assign(e, {
        operation: 'github-project-status',
        target: 'issue-card',
        expectedState: { key: 'card-status:issue-card' },
        payload: { lane: 'Ready' },
        receipt: { lane: 'Ready' }
    });
    expect(check()).toBe(true);
    e.target = 'owner-card';
    expect(check()).toBe(false);
    Object.assign(e, {
        operation: 'github-issue-assign',
        id: 'assignment',
        work: { kind: 'issue', id: String(f.record.issue), projectId: f.store.project.id },
        attemptId: 'assignment',
        target: f.issue.html_url,
        authorization: 'office-harness',
        payload: { assignees: ['JFusco'] },
        receipt: { assignees: ['JFusco'] }
    });
    expect(check()).toBe(true);
    e.receipt.assignees = ['other'];
    expect(check()).toBe(false);
});

test('accounts for the owner issue close, both Done moves, and remote branch removal', async () => {
    const f = providerFixture(), { owner, store, delivery, record, job } = f;
    owner.branch = 'codex/111-cover-alert';
    owner.worktree = resolve(dirname(store.project.repo), basename(store.project.repo) + '-worktrees', '111-cover-alert');
    f.pr.head.ref = owner.branch;
    f.state.remote[owner.branch] = owner.head;
    const prCard = { id: 'pull-card', kind: 'PullRequest', number: owner.pr, status: 'review' };
    f.state.cards.push(prCard);
    f.state.cards.find(card => card.id === 'owner-card')!.status = 'review';
    f.ownerIssue.state = 'open';
    f.state.runs.push({
        name: 'Quality', head_sha: owner.mergeCommit, event: 'push', head_branch: 'main', status: 'completed', conclusion: 'success'
    });
    registerDeliveryFixture(store, owner);
    expect((await claimedDelivery(store, owner, () => harnessCloseout(delivery, owner, f.root))).outcome).toBe('passed');
    expect(f.ownerIssue.state).toBe('closed');
    expect(f.state.cards.slice(1).map(card => card.status)).toEqual(['done', 'done']);
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();

    const subjects = await coveredSubjects(delivery, job, record, owner);
    const collected = () => coveredEffects(store, record, job, owner, '', subjects);
    const lane = collected().find(e => e.operation === 'github-project-status' && e.target.endsWith(':pull-card'))!;
    const close = collected().find(e => e.operation === 'github-issue-close')!;
    const removal = collected().find(e => e.operation === 'git-remote-branch-delete')!;
    expect(removal).toMatchObject({ target: 'refs/heads/' + owner.branch, receipt: { deleted: true } });
    const pending = async (effect: typeof lane) => {
        store.putEffect(effect);
        await expect(f.poll()).rejects.toThrow(/historical Effect|Unsettled subject Effect/);
        expect(f.writes).toEqual([]);
        expect(job.status).toBe('blocked');
    };
    for (const change of [{ item: 'foreign-card' }, { field: 'foreign-field' }, { option: 'foreign-option' }]) {
        await pending({ ...lane, payload: { ...(lane.payload as object), ...change } });
    }
    store.putEffect(lane);
    await pending({ ...close, target: f.issue.html_url });
    await pending({ ...close, status: 'uncertain' });
    store.putEffect(close);
    await pending({ ...removal, target: 'refs/heads/foreign' });
    await pending({ ...removal, expectedState: { key: 'remove-remote:foreign' } });
    await pending({ ...removal, status: 'uncertain' });
    store.putEffect(removal);
    await f.poll();
    expect(job.status).toBe('cancelled');
    expect(f.writes).toEqual(['note', 'close']);
});
