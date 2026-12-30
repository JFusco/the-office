import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes } from '../../support/fake-github';
import { assertAutomationEffects } from '../../../../../server/delivery/readiness/automation-effects';
import { teamReviewedHead } from '../../../../../server/delivery/readiness/team-review';
import { scheduleStoppedCards, waitingForCard } from '../../../../../server/delivery/stopped-card/schedule';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { boardReview, commentedRefusalReview, refusalReview } from './fixture';

afterEach(() => { vi.unstubAllEnvs(); vi.useRealTimers(); vi.restoreAllMocks(); cleanupFakes(); });

test.each(['approved-refusal', 'missed-board'])('keeps the entire %s citation and queues only a fresh review once', async kind => {
    const fixture = kind === 'approved-refusal' ? await refusalReview() : await boardReview(r => { r.outcome = 'passed'; });
    const { f, store, job, result, reviewer, run, reconcile, mutations } = fixture;
    const before = structuredClone({ result, stop: job.stop, detail: job.detail });
    expect(() => assertAutomationEffects(store, job)).toThrow();
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(job).toMatchObject({ status: 'queued', stage: 'lead-pr' });
    expect(job.reviewContext).toBeUndefined();
    expect(job.reviewInputSha256).toBeUndefined();
    expect(job.steps.at(-1)).toMatchObject({ stage: 'lead-pr', result: { outcome: 'blocked', receipts: [] },
        reviewCitation: { reviewer: reviewer.id, request: request.id, settlement: { kind }, original: before.result,
            stop: before.stop, detail: before.detail } });
    expect(job.steps.at(-1)!.reviewCitation!.original).toEqual(before.result);
    expect(() => assertAutomationEffects(store, job)).not.toThrow();
    expect(await reconcile()).toBe(request);
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
    const reopened = f.reopen();
    expect(reopened.delivery.jobs[0].steps.at(-1)!.reviewCitation!.original).toEqual(before.result);
});

test('GitHub can calculate mergeability and update unrelated repository metadata during a read', async () => {
    const { f, sessions, job, pr, reconcile, run, mutations } = await refusalReview();
    Object.assign(pr, { mergeable: null, mergeable_state: 'unknown', merge_commit_sha: null });
    sessions.beforeFinal = () => {
        Object.assign(pr, { mergeable: true, mergeable_state: 'clean', merge_commit_sha: '7'.repeat(40) });
        Object.assign(pr.head.repo, { open_issues_count: 42 });
    };
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(job).toMatchObject({ status: 'queued', stage: 'lead-pr' });
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});

test.each(['target tip', 'recorded PR base', 'PR update timestamp'])('a stable newer %s allows a fresh review', async change => {
    const { f, store, job, pr, reconcile, run, mutations } = await refusalReview();
    if (change === 'target tip') f.state.targetTip = '8'.repeat(40);
    if (change === 'recorded PR base') pr.base.sha = '9'.repeat(40);
    if (change === 'PR update timestamp') pr.updated_at = new Date(store.clock.now().getTime() + 1000).toISOString();
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(job).toMatchObject({ status: 'queued', stage: 'lead-pr' });
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});

test.each(['transcript', 'owner', 'incomplete', 'held', 'issue', 'dirty', 'target', 'result', 'active', 'inputs', 'race', 'mismatch', 'changed issue', 'comment race', 'stale PR', 'late owner', 'late dirty checkout', 'late second PR', 'late base change', 'late PR update'])(
    'an unavailable or changed %s cannot queue a fresh review', async fault => {
        const { f, store, job, file, pr, reconcile, sessions, reviewer, run, dir, mutations } = await refusalReview();
        if (fault === 'transcript') appendFileSync(file, '\n{"type":"cost-state"}');
        if (fault === 'owner') sessions.status = 'owned';
        if (fault === 'incomplete') sessions.complete = false;
        if (fault === 'held') store.state.paused = true;
        if (fault === 'issue') f.state.issue.assignees = [];
        if (fault === 'dirty') f.state.local.dirty = true;
        if (fault === 'target') sessions.beforeFinal = () => { f.state.targetTip = '8'.repeat(40); };
        if (fault === 'result') appendFileSync(resolve(dir, 'result.json'), ' ');
        if (fault === 'active') store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'other', 'lead-pr');
        if (fault === 'inputs') job.reviewInputSha256 = '8'.repeat(64);
        if (fault === 'race') sessions.beforeFinal = () => { appendFileSync(file, '\n{"type":"cost-state"}'); };
        if (fault === 'changed issue') f.state.issue.updated_at = '2026-12-25T12:00:00Z';
        if (fault === 'comment race') sessions.beforeFinal = () => { f.state.issue.body = 'Different instructions'; };
        if (fault === 'stale PR') f.state.prs[0].head.sha = 'f'.repeat(40);
        if (fault === 'late owner') sessions.beforeFinal = () => { sessions.status = 'owned'; };
        if (fault === 'late dirty checkout') sessions.beforeFinal = () => { f.state.local.dirty = true; };
        if (fault === 'late second PR') sessions.beforeFinal = () => {
            const number = pr.number + 1;
            f.state.nativeLinks[number] = true;
            f.state.prs.push({ ...pr, number, html_url: pr.html_url.replace(/\d+$/, String(number)),
                head: { ...pr.head, ref: 'other-branch' } });
        };
        if (fault === 'late base change') sessions.beforeFinal = () => { pr.base.sha = 'a'.repeat(40); };
        if (fault === 'late PR update') sessions.beforeFinal = () => {
            pr.updated_at = new Date(store.clock.now().getTime() + 1000).toISOString();
        };
        if (fault === 'mismatch') reviewer.requestId = 'other';
        const before = structuredClone(job);
        const request = await reconcile();
        expect(request.status).not.toBe('completed');
        expect(job).toEqual(before);
        expect(run).not.toHaveBeenCalled();
        expect(f.state.mutations).toEqual(mutations);
    });

test('the commented Lead stop stays with the scheduler for its normal card return', async () => {
    const { f, store, job, reconcile, run, mutations } = await commentedRefusalReview();
    const card = structuredClone(job.stoppedCard!);
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(job.stoppedCard).toEqual(card);
    expect(waitingForCard(job)).toBe(true);
    await scheduleStoppedCards(store);
    expect(store.state.coordination!.requests).toContainEqual(expect.objectContaining({
        action: 'reconcile-stopped-card', key: job.key, head: card.id, status: 'queued',
    }));
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});

test.each([
    ['edited stop comment', /edited or its edit history/],
    ['late card revision', /changed the stopped issue card/],
] as const)('%s leaves the commented Lead stop intact', async (fault, reason) => {
    const { f, job, board, reconcile, sessions, run, mutations } = await commentedRefusalReview();
    if (fault === 'edited stop comment') sessions.commentEdited = true;
    if (fault === 'late card revision') sessions.beforeFinal = () => {
        board.editedAt = new Date(Date.parse(board.editedAt!) + 1000).toISOString();
    };
    const before = structuredClone(job);
    const request = await reconcile();
    expect(request).toMatchObject({ status: 'blocked', detail: expect.stringMatching(reason) });
    expect(job).toEqual(before);
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});

test('preparing a team-reviewed head after reconciliation still requires a fresh Lead pass', async () => {
    const { f, store, job, pr, result, reconcile, run, mutations } = await refusalReview();
    const fresh = { ...structuredClone(result), outcome: 'passed' as const, summary: 'New Lead verdict', blocker: '', receipts: [] };
    job.steps.splice(job.steps.length - 1, 0, { stage: 'review', result: { ...fresh, summary: 'Team review' } });
    job.reviewContext!.step++;
    job.mergeAuthorization = { head: job.head, at: store.clock.now().toISOString() };
    f.state.cards[0].status = 'review';
    pr.title = 'fix(sources): restore release scans';
    expect(teamReviewedHead(store, job)?.commit).toBe(job.head);
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(f.state.mutations).toEqual(mutations);
    new Coordinator(store, f.engine, f.execute).preparePR(job.key);
    await claimedDelivery(store, job, () => f.delivery.step(job));
    expect(job, job.detail).toMatchObject({ stage: 'lead-pr', status: 'queued' });
    expect(job.mergeIntentId).toBeUndefined();
    expect(run).not.toHaveBeenCalled();
    expect(await reconcile()).toBe(request);

    const assess = vi.fn().mockResolvedValue(fresh);
    f.engine.agents.run = assess;
    await claimedDelivery(store, job, () => f.delivery.step(job));
    expect(assess).toHaveBeenCalledExactlyOnceWith('lead', expect.anything(), expect.anything(),
        expect.objectContaining({ stage: 'github-lead-pr', readOnly: true }));
    expect(job.steps.at(-1)).toMatchObject({ stage: 'lead-pr', result: { outcome: 'passed', commit: job.head } });
    expect(job, job.detail).toMatchObject({ stage: 'merge', status: 'queued' });
    expect(job.mergeIntentId).toBeUndefined();
});

test('even a transport-complete result marked passed still requires a new independent run', async () => {
    const { f, store, job, run, reconcile, mutations } = await boardReview(r => { r.outcome = 'passed'; });
    expect((await reconcile('')).status).toBe('blocked');
    expect(job.status).toBe('blocked');
    expect((await reconcile()).status).toBe('completed');
    expect(f.state.mutations).toEqual(mutations);
    await claimedDelivery(store, job, () => f.delivery.step(job));
    expect(run, job.detail).toHaveBeenCalledExactlyOnceWith('lead', expect.anything(), expect.anything(),
        expect.objectContaining({ stage: 'github-lead-pr', readOnly: true }));
    expect(job.status).toBe('blocked');
    expect(job.mergeIntentId).toBeUndefined();
});
