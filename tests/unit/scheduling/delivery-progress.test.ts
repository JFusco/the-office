import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { reconcileReadRetries } from '../../../server/scheduling/read-retries';
import type { Store } from '../../../server/store/store';
import { deliveryQuestion, outboxSummary } from '../../../src/conversations/outbox-summary';
import type { StageResult, WorkTime } from '../../../src/shared';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { ticketProgress } from '../../../src/work/timeline/ticket-progress';
import { STOPPED, transientDraft, update } from '../delivery/attempts/retry-fixture';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../delivery/support/fake-github';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function views(store: Store) {
    const teamQueue = deliveryTeamQueue(store, []);
    const outbox = writerOutbox(store, store.state, teamQueue);
    const snapshot = { ...store.state, teamQueue, outbox };
    const row = pmQueueItems(snapshot)[0], { job, progress } = teamQueue[0];
    const action = outbox.find(a => a.id === 'ticket-job:' + job.id)!;
    expect(action.delivery).toEqual(progress);
    expect(ticketProgress(snapshot, store.project.id, job.key, row)).toMatchObject(progress!);
    if (row) expect(row.phase).toBe(progress!.phase);
    return { progress, action, row, count: outboxSummary(snapshot).count, message: deliveryQuestion(snapshot, action) };
}

test('a question and its single answer cannot own delivery, bind another stop or clear a decision', async () => {
    const f = fakeGitHub(5, { onDisk: true }), { store, engine } = f;
    const job = f.candidate({ status: 'blocked', stage: 'validate', detail: 'Review the QA decision.', stop: { kind: 'authority', at: STOPPED } });
    const read = () => views(store);
    const chat = new Conversations(store, engine, f.root);
    const followup = vi.spyOn(engine.agents, 'followup').mockResolvedValue({ handoffProject: '', pickupChange: null, reply: 'QA is waiting.',
        notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [] });
    const { action } = read();
    const input = { id: crypto.randomUUID(), ticket: job.key, actionId: action.id, role: 'pm', body: 'Which stage stopped?', deliveryVisit: action.delivery!.visit };
    const question = chat.enqueue(input);
    expect(chat.enqueue(input)).toBe(question);
    expect(read()).toMatchObject({ message: 'Question queued', count: 1, row: { group: 'stopped' } });
    await chat.pump();
    expect(followup).toHaveBeenCalledOnce();
    expect(read()).toMatchObject({ message: 'Reply received', count: 1, progress: { decision: true } });
    job.stop!.at = '2026-11-24T18:02:00Z';
    expect(read().message).toBe('');
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('Delivery changed');
    expect(chat.enqueue(input)).toBe(question);
    job.stop!.at = STOPPED;
    job.head = BASE;
    expect(read().message).toBe('');
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('Delivery changed');
    store.save();
    expect(views(f.reopen().store)).toMatchObject({ message: '', count: 1, progress: { decision: true } });
    expect(f.state.calls).toEqual([]);
});

test('automatic recovery stays visible without decisions after restart, through a failed assignment and exhaustion', () => {
    const { f, job } = transientDraft(fakeGitHub(5, { onDisk: true }));
    f.store.state.paused = false;
    reconcileReadRetries(f.store, new Date());
    expect(job.retry!.nextAt).toBeTruthy();
    const before = views(f.store);
    expect(before).toMatchObject({ count: 0, row: { group: 'waiting' }, action: { status: 'watching' } });
    f.store.save();
    const { store } = f.reopen(), saved = store.state.coordination!.jobs![0];
    expect(views(store).progress).toEqual(before.progress);
    reconcileReadRetries(store, new Date(Date.parse(saved.retry!.nextAt) + 1000));
    expect(views(store).row.group).toBe('queued');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: saved.id }, 'scheduler', saved.stage)!;
    saved.status = 'working';
    const run = { id: 'worker', ticket: saved.key, claimId: claim.id, lane: 'delivery', stage: 'github-draft',
        requestId: saved.id, role: 'developer', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [run];
    expect(views(store)).toMatchObject({ progress: { state: 'working' }, row: { group: 'active' }, count: 0 });
    run.status = 'failed';
    expect(views(store).progress).toMatchObject({ state: 'blocked', operation: 'The worker attempt failed.' });
    store.finishClaim(claim.id, 'interrupted');
    saved.status = 'blocked';
    saved.retry!.exhausted = true;
    expect(views(store)).toMatchObject({ progress: { state: 'blocked' }, row: { group: 'stopped' }, count: 0 });
    expect(f.state.calls).toEqual([]);
});

test('a verified board move cannot finish QA and only verified closeout can finish delivery', () => {
    const f = fakeGitHub();
    const job = f.candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'unclassified', at: STOPPED }, detail: 'QA failed',
        boardUpdates: [update({ at: STOPPED, stage: 'validate' })] });
    f.store.emit('fixture-stop', job.detail, 'qa', job.key);
    expect(views(f.store)).toMatchObject({ count: 0, progress: { state: 'blocked', operation: expect.stringContaining('Board move verified') } });
    delete job.stop;
    job.stage = 'draft';
    job.status = 'queued';
    job.steps.push({ stage: 'validate', result: { outcome: 'passed', commit: HEAD, evidence: [{ commit: HEAD }] } as StageResult });
    expect(views(f.store).progress).toMatchObject({ state: 'queued', operation: 'The previous stage passed on this revision.' });
    job.status = 'completed';
    job.stage = 'closeout';
    job.mergeCommit = BASE;
    const result = { outcome: 'passed', commit: HEAD, receipts: ['issue-comment', 'issue-close', 'board-status'].map(action => ({
        id: action, action, verified: true, uncertain: false,
    })) } as StageResult;
    job.steps.push({ stage: 'closeout', result });
    expect(views(f.store).progress?.state).toBe('blocked');
    result.commit = BASE;
    expect(views(f.store)).toMatchObject({ progress: { state: 'passed' }, action: { status: 'resolved' }, count: 0 });
    expect(f.state.calls).toEqual([]);
});

test('a writer wait and its matching adoption share one action without changing stored history', () => {
    const f = fakeGitHub(), { store } = f;
    const url = 'https://github.com/' + REPOSITORY + '/pull/3';
    const job = f.candidate({ status: 'queued', pr: 3, existingPR: true, prUrl: url, branch: 'renovate/office-major-example' });
    store.state.coordination!.adoptions = [{ id: 'adoption', bot: 'pin-courier', majorBranch: job.branch, status: 'blocked',
        pr: 3, issue: 5, title: '', url, detail: 'Waiting for the original PR.', at: STOPPED }];
    const before = structuredClone(store.state);
    const team = deliveryTeamQueue(store, [{ stage: job.stage, work: { kind: 'delivery', projectId: store.project.id, id: job.id },
        eligibility: { state: 'waiting', owner: 'Alex', reason: 'No eligible writer', writerQuotaWait: true, nextCheckAt: '2099-01-01T00:00:00Z' } }]);
    const current = () => writerOutbox(store, store.state, team).filter(item => item.status !== 'resolved');
    expect(current()).toMatchObject([{ id: 'ticket-job:' + job.id, detail: expect.stringContaining('PR #3 holds the major upgrade slot'), status: 'watching' }]);
    expect(store.state).toEqual(before);
    expect(pmQueueItems({ ...store.state, teamQueue: team })[0].detail).not.toContain('PR #3 holds the major upgrade slot');
    store.state.coordination!.adoptions![0].issue = 8;
    expect(current()).toHaveLength(2);
    expect(f.state.calls).toEqual([]);
});
