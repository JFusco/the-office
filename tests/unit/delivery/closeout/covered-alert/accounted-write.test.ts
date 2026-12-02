import { basename, dirname, resolve } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { claimedDelivery, registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import { harnessCloseout } from '../../../../../server/delivery/closeout/closeout';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import { promoteReady } from '../../../../../server/delivery/publication/ready-pr';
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

test('accounts for an owner from ordinary draft publication and promotion through closeout', async () => {
    const f = providerFixture(), { owner, store, delivery, record, job } = f;
    const mergedHead = owner.head, publishedHead = '7'.repeat(40);
    owner.head = publishedHead;
    f.state.local.head = publishedHead;
    owner.branch = 'codex/111-cover-alert';
    owner.worktree = resolve(dirname(store.project.repo), basename(store.project.repo) + '-worktrees', '111-cover-alert');
    mkdirSync(owner.worktree, { recursive: true });
    const root = f.artifactRoot(owner);
    writeFileSync(resolve(root, 'pr.json'), JSON.stringify({ title: 'fix: Cover the alert', body: 'Closes #' + f.ownerIssue.number }));
    f.state.local.branch = owner.branch;
    const prNumber = owner.pr, prUrl = owner.prUrl, mergedAt = f.pr.merged_at, mergeCommit = owner.mergeCommit;
    Object.assign(owner, { stage: 'draft', status: 'queued', pr: 0, prUrl: '', mergeCommit: undefined });
    f.state.prs.length = 0;
    const prCard = { id: 'pull-card', kind: 'PullRequest', number: prNumber, status: 'progress' };
    f.state.cards.push(prCard);
    f.state.cards.find(card => card.id === 'owner-card')!.status = 'progress';
    f.ownerIssue.state = 'open';
    delivery.execute = async (program, args, options) => {
        const raw = await f.execute(program, args, options);
        if (program !== 'gh' || args[0] !== 'pr') return raw;
        if (args[1] === 'create') {
            // The synthetic provider allocates 200. The original worker already observed this fixture's PR number.
            Object.assign(f.pr, f.state.prs[0], { number: prNumber, html_url: prUrl, merged: false });
            f.state.prs[0] = f.pr;
            return prUrl;
        }
        if (args[1] === 'list') return JSON.stringify(JSON.parse(raw).map((p: { number: number }) =>
            p.number === prNumber ? { ...p, closingIssuesReferences: [{ url: f.ownerIssue.html_url }] } : p));
        return raw;
    };
    registerDeliveryFixture(store, owner);
    const draftStage = await claimedDelivery(store, owner, () => harnessDraft(delivery, owner, root));
    expect(draftStage).toMatchObject({ outcome: 'passed', prId: prNumber, commit: publishedHead });
    owner.steps.push({ stage: 'draft', result: draftStage });
    expect(f.state.calls.filter(call => call.startsWith('git push'))).toHaveLength(1);
    expect(f.state.calls.filter(call => call.startsWith('gh pr create'))).toHaveLength(1);
    expect(f.state.cards.slice(1).map(card => card.status)).toEqual(['review', 'review']);
    Object.assign(owner, { pr: prNumber, prUrl, stage: 'prepare-pr' });
    expect(await claimedDelivery(store, owner, () => promoteReady(store, delivery.execute, delivery.jobs, owner))).toBe('promoted');
    // The provider rebased the same owned branch before merge. Its earlier Office Effects
    // are attributable to the completed draft at the old head.
    f.pr.head.sha = mergedHead;
    owner.head = mergedHead;
    f.state.local.head = mergedHead;
    f.state.remote[owner.branch] = mergedHead;
    Object.assign(f.pr, { state: 'closed', merged: true, merged_at: mergedAt, merge_commit_sha: mergeCommit });
    Object.assign(owner, { stage: 'closeout', status: 'completed', mergeCommit });
    f.state.runs.push({
        name: 'Quality', head_sha: owner.mergeCommit, event: 'push', head_branch: 'main', status: 'completed', conclusion: 'success'
    });
    expect((await claimedDelivery(store, owner, () => harnessCloseout(delivery, owner, root))).outcome).toBe('passed');
    f.state.local.branch = job.branch;
    expect(f.ownerIssue.state).toBe('closed');
    expect(f.state.cards.slice(1).map(card => card.status)).toEqual(['done', 'done']);
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();

    const subjects = await coveredSubjects(delivery, job, record, owner);
    const collected = () => coveredEffects(store, record, job, owner, '', subjects);
    const savedReceipts = draftStage.receipts;
    draftStage.receipts = [];
    expect(collected).toThrow(/historical Effect/);
    draftStage.receipts = savedReceipts;
    const lane = collected().find(e => e.id.includes(':closeout:') && e.target.endsWith(':pull-card'))!;
    const draftMoves = collected().filter(e => e.id.includes(':draft:'));
    expect(draftMoves.map(e => e.target)).toEqual(['project:owner-card', 'project:pull-card']);
    const ready = collected().find(e => e.operation === 'github-pr-ready')!;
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
    for (const draft of draftMoves) {
        for (const change of [{ item: 'foreign-card' }, { field: 'foreign-field' }, { option: 'foreign-option' }, { head: '9'.repeat(40) }]) {
            await pending({ ...draft, payload: { ...(draft.payload as object), ...change } });
        }
        await pending({ ...draft, status: 'uncertain' });
        store.putEffect(draft);
    }
    await pending({ ...ready, target: prUrl + '9' });
    await pending({ ...ready, payload: { pr: prNumber + 1, head: owner.head } });
    await pending({ ...ready, payload: { pr: prNumber, head: '9'.repeat(40) } });
    await pending({ ...ready, status: 'uncertain' });
    store.putEffect(ready);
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
