import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { pendingDeliveryChange } from '../../../server/conversations/pending-delivery-change';
import { MISSING_NATIVE_LINK, resumeLinkedDelivery } from '../../../server/delivery/intake/dependency-bots/resume-linked-delivery';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
import { pmQueueItems } from '../../../src/work/pm-queue';
import type { EffectIntent, TicketJob } from '../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';

afterEach(cleanupFakes);
const at = '2026-11-24T18:00:00Z';
function fixture(stage: TicketJob['stage'] = 'closeout') {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ stage, status: 'blocked', requestedAt: '2026-11-24T17:00:00Z', stop: { at, kind: 'uncertain-effect' },
        pr: 8, prUrl: 'https://github.com/' + store.project.repository + '/pull/8', detail: 'Original run stopped.' });
    const comment: EffectIntent = {
        id: 'harness:' + job.id + ':closeout-comment', work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        attemptId: job.id, operation: 'github-issue-comment', target: f.issueUrl, authorization: 'office-harness',
        payload: { issue: 5, marker: 'Office closeout ' + job.id }, expectedState: null,
        status: 'uncertain', createdAt: job.requestedAt, dispatchedAt: '2026-11-24T17:50:00Z',
        verifiedAt: '', elapsedMs: null, error: '', receipt: null,
    };
    const action = () => currentOutbox(store).find(row => row.id === 'ticket-job:' + job.id)!;
    const row = () => pmQueueItems({ ...store.state, teamQueue: [{ project: store.project.id, projectName: store.project.name,
        job, progress: deliveryProgress(store, new Date(at))(job) }] })[0];
    return { store, job, comment, action, row, calls: f.state.calls };
}

test('the Outbox and PM row name the original comment only for a pending dispatch to that exact issue', () => {
    const { store, job, comment, action, row, calls } = fixture();
    for (const patch of [{ attemptId: 'older' }, { target: comment.target + '0' }, { status: 'prepared' }, { dispatchedAt: '' },
        { dispatchedAt: '2026-11-24T18:01:00Z' }, { dispatchedAt: '2026-11-24T16:00:00Z' }, { verifiedAt: at },
        { work: { ...comment.work, id: 'other' } }, { operation: 'github-issue-close' },
        { payload: { issue: 5, marker: 'Office closeout other' } }]) {
        store.putEffect({ ...comment, ...patch } as EffectIntent);
        expect(pendingDeliveryChange(store)(job), JSON.stringify(patch)).toBeUndefined();
    }
    store.putEffect(comment);
    expect(action().title).toBe('GitHub hasn’t confirmed the comment on GH-5');
    expect(row()).toMatchObject({ group: 'stopped', detail: action().title + '. Original run stopped.', next: action().nextAction });
    expect(action().nextAction).toContain('won’t send it again');
    store.putEffect({ ...comment, id: 'harness:' + job.id + ':issue-close', operation: 'github-issue-close', payload: { issue: 5 } });
    expect(action().title).not.toContain('GitHub');
    expect(calls).toEqual([]);
});

test('an active retry ID requires a settled predecessor and the original operation binding', () => {
    const { store, job, comment, action, row, calls } = fixture();
    const retry = { ...comment, id: comment.id + ':retry-1' };
    store.putEffect(retry);
    expect(action().title).not.toContain('GitHub');
    store.putEffect({ ...comment, status: 'rejected' });
    expect(action().title).not.toContain('GitHub');
    store.putEffect({ ...comment, status: 'rejected', dispatchedAt: '' });
    for (const patch of [{ attemptId: 'another' }, { target: comment.target + '0' }, { status: 'verified' }]) {
        store.putEffect({ ...retry, ...patch } as EffectIntent);
        expect(action().title).not.toContain('GitHub');
    }
    store.putEffect(retry);
    expect(action().title).toBe('GitHub hasn’t confirmed the comment on GH-5');
    expect(row().detail).toContain(action().title);
    store.putEffect({ ...comment, id: 'harness:' + job.id + ':issue-close', operation: 'github-issue-close', payload: { issue: 5 } });
    expect(action().title).not.toContain('GitHub');
    expect(calls).toEqual([]);
});

test('a worker exit cannot imply a write, a scheduled check or an owner', () => {
    const { action, row, store, job, comment } = fixture('validate');
    job.detail = 'Effect unconfirmed; read back, never resent: The worker stopped during verification.';
    store.putEffect(comment);
    expect(action().title).toBe('GH-5 · The Office couldn’t finish checking this change');
    expect(row()).toMatchObject({ detail: action().title + '. The worker stopped during verification.', next: 'No one is assigned to check where the run stopped.' });
    expect(row().next).not.toMatch(/GitHub|Morgan|retry|\d\d:/);
    job.stop!.kind = 'authority';
    expect(action().title).toBe('GH-5 needs your decision');
});

test('a failed GitHub read names only a lookup for this exact job and revision', () => {
    const { job, action, row } = fixture('draft');
    job.detail = 'Error: GitHub returned HTTP 503 while reading the issue.';
    job.stop = { at, kind: 'transient', githubFailure: {
        invocation: 'i', failedAt: at, job: job.id, head: job.head, stage: job.stage,
        family: 'read', declaredReadOnly: true, process: 'spawned', providerDispatch: 'unknown',
    } };
    expect(action().title).toBe('GitHub lookup failed for GH-5');
    expect(row().detail).toBe(action().title + '. GitHub returned HTTP 503 while reading the issue.');
    job.stop.githubFailure!.head = 'other';
    expect(action().title).toBe('GH-5 delivery stopped at draft PR');
});

test('the link warning leaves the exact preflight failure available for automatic repair', () => {
    const { store, job, action } = fixture('draft');
    job.detail = MISSING_NATIVE_LINK;
    expect(action().title).toBe('PR #8 is missing its link to GH-5');
    expect(job.detail).toBe(MISSING_NATIVE_LINK);
    resumeLinkedDelivery(store, job, job.head);
    expect(job.status).toBe('queued');
});

test('a stopped review without a board move needs no dispatch lookup', () => {
    const { store, job } = fixture('review');
    const read = vi.spyOn(store.db, 'prepare');
    try {
        expect(pendingDeliveryChange(store)(job)).toBeUndefined();
        expect(read).not.toHaveBeenCalled();
    } finally {
        read.mockRestore();
    }
});

test.each(['draft', 'review'] as const)('the move to Ready during %s binds the card, field, option and original dispatch', stage => {
    const { job, store, action, comment } = fixture(stage);
    const fields = { head: job.head, project: 'board', item: 'card', field: 'lane', option: 'ready' };
    const id = 'harness:' + job.id + ':lane:card';
    const move = { ...comment, id, target: 'board:card', operation: 'github-project-status', payload: fields };
    job.boardUpdates = [{ ...fields, stage: job.stage, status: 'uncertain', target: 'Ready', uncertainEffect: id, at, detail: '' }];
    store.putEffect(move);
    expect(action().title).toBe('GitHub hasn’t confirmed the move to Ready for GH-5');
    store.putEffect({ ...move, payload: { ...fields, option: 'block' } });
    expect(action().title).not.toContain('GitHub');
});

test('the saved PR number and head must match the attempt to mark it ready for review', () => {
    const { job, store, action, comment } = fixture('prepare-pr');
    const ready = { ...comment, id: 'harness:' + job.id + ':pr-ready:' + job.head, target: job.prUrl,
        operation: 'github-pr-ready', payload: { pr: job.pr, head: job.head } };
    store.putEffect(ready);
    expect(action().title).toBe('GitHub hasn’t confirmed whether PR #8 is ready for review');
    job.stop!.kind = 'authority';
    expect(action().title).toBe('GH-5 needs your decision');
    job.stop!.kind = 'uncertain-effect';
    store.putEffect({ ...ready, payload: { ...ready.payload, head: 'stale' } });
    expect(action().title).not.toContain('GitHub');
});
