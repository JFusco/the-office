import { observeAutomationMerge } from '../../../../../server/delivery/readiness/automation-merge';
import { projectOutbox } from '../../../../../server/conversations/outbox';
import { passingResult } from '../../support/marker-records';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, HEAD, BASE } from '../../support/fake-github';
import { legacyMismatch } from '../../../../../server/delivery/readiness/major-upgrades/candidate-proof';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import * as lane from '../../../../../server/delivery/stopped-card/status-revision';
import { recheckMajorValidation } from '../../../../../server/delivery/readiness/major-upgrades/validation-recheck';
import { stopped } from './stopped-major';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function validation(detail = legacyMismatch) {
    const f = stopped(), { store, job, live } = f;
    live.first = live.tip;
    job.stage = 'validate';
    job.detail = detail;
    const route = { project: 'board', item: 'item', field: 'field', block: 'b', source: 's' };
    job.stoppedCard = { id: 'validation', phase: 'commented', reason: detail, repository: store.project.repository,
        stop: stoppedAt(job), stage: 'validate', route };
    const at = store.clock.now().toISOString();
    const key = 'stopped-card:validation:block';
    const effect = { id: 'harness:' + job.id + ':' + key, work: { kind: 'delivery' as const, id: job.id, projectId: store.project.id },
        attemptId: job.id, operation: 'github-project-status', authorization: 'office-harness',
        target: 'board:item', payload: { project: 'board', item: 'item', field: 'field', option: 'b' },
        expectedState: { key }, status: 'verified' as const, createdAt: at, dispatchedAt: at, verifiedAt: at,
        receipt: { item: 'item', option: 'b', revision: 'old' }, error: '', elapsedMs: null };
    store.putEffect(effect);
    const revision = vi.spyOn(lane, 'statusRevision').mockResolvedValue({ option: 'b', revision: 'old' });
    return { ...f, effect, revision, observe: () => recheckMajorValidation(f.delivery, job) };
}

test.each([legacyMismatch, 'Error: Major upgrade mismatch. target parent expected current tip'])('restores only validation from %s', async detail => {
    const f = validation(detail);
    const before = structuredClone(f.job.stoppedCard);
    await f.observe();
    expect(f.job).toMatchObject({ stage: 'validate', status: 'queued', stoppedCard: before, head: HEAD });
    expect(f.job.mergeAttempt).toBeUndefined();
    await f.observe();
    expect(f.live.reads).toBe(1);
    expect(f.revision).toHaveBeenCalledTimes(1);
    expect(f.store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(f.state.mutations).toEqual([]);
});

test.each(['head', 'target', 'unavailable', 'parents', 'link', 'checks', 'human', 'revision', 'uncertain', 'claim',
    'ticket claim', 'late ticket claim', 'running worker', 'stopping worker', 'other failure', 'unrelated card', 'live target',
    'pause', 'earlier major', 'missing receipt', 'owner unavailable'])('retains the validation stop on %s', async mode => {
    const f = validation(), { store, job, pr, live } = f;
    if (mode === 'head') pr.head.sha = 'a'.repeat(39) + '1';
    if (mode === 'target') pr.base.ref = 'other';
    if (mode === 'unavailable') live.unavailable = true;
    if (mode === 'parents') live.first = BASE;
    if (mode === 'link') f.delivery.verifyPR = async () => { throw Error('PR is not natively linked to this exact project issue'); };
    if (mode === 'checks') live.pending = true;
    if (mode === 'human') job.stoppedCard!.humanMoved = true;
    if (mode === 'revision') f.revision.mockResolvedValue({ option: 'b', revision: 'different' });
    if (mode === 'uncertain') store.putEffect({ ...f.effect, id: 'unknown', status: 'uncertain' });
    if (mode === 'claim') store.claimWork(f.effect.work, 'other', 'validate', 'delivery');
    const ticketWork = { ...f.effect.work, id: 'ticket:' + job.key };
    if (mode === 'ticket claim') expect(store.claimWork(ticketWork, 'other', 'validate', 'delivery')).toBeTruthy();
    if (mode === 'late ticket claim') f.revision.mockImplementationOnce(async () => {
        expect(store.claimWork(ticketWork, 'other', 'validate', 'delivery')).toBeTruthy();
        return { option: 'b', revision: 'old' };
    });
    if (mode === 'running worker' || mode === 'stopping worker')
        (store.state.workLog ??= []).push({ requestId: job.id, stage: 'github-implement',
            status: mode === 'running worker' ? 'running' : 'stopping' } as NonNullable<typeof store.state.workLog>[number]);
    if (mode === 'other failure') job.detail = 'QA regression failed';
    if (mode === 'unrelated card') job.stoppedCard!.reason = 'Unrelated QA failure';
    if (mode === 'live target') f.delivery.verifyPR = async () => { throw Error('PR repository or target does not match this project'); };
    if (mode === 'pause') store.state.paused = true;
    if (mode === 'earlier major') store.state.coordination!.adoptions!.unshift({ ...store.state.coordination!.adoptions![0], pr: 199, issue: 4 });
    if (mode === 'missing receipt') store.putEffect({ ...f.effect, receipt: null });
    if (mode === 'owner unavailable') {
        job.admittedAssignees = ['JFusco'];
        f.state.fail = (_program, args) => args[1]?.endsWith('/issues/5');
    }
    await f.observe();
    await f.observe();
    expect(job).toMatchObject({ stage: 'validate', status: 'blocked', head: HEAD });
    expect(job.stoppedCard?.validation).toBeUndefined();
    if (mode === 'live target') expect(job.detail).toContain('Target or repository changed');
    if (mode === 'parents') expect(job.detail).toContain('target parent');
    if (mode === 'unavailable') expect(job.detail).toContain('unavailable');
    if (mode === 'link') expect(job.detail).toContain('Missing native issue link');
    if (mode === 'owner unavailable') expect(job.detail).toContain('Admitted issue ownership changed or unavailable');
    expect(live.reads).toBeLessThanOrEqual(1);
    expect(f.state.mutations).toEqual([]);
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
});

test('persists the validation delay and original stop across restart', async () => {
    const f = validation();
    f.live.first = BASE;
    await f.observe();
    const reopened = f.reopen(), job = reopened.delivery.jobs[0];
    f.inject(reopened.delivery);
    f.live.first = f.live.tip;
    await recheckMajorValidation(reopened.delivery, job);
    expect(job.stop?.majorCheck?.reason).toBe(legacyMismatch);
    expect(f.live.reads).toBe(1);
    job.stop!.majorCheck!.nextAt = '2000-01-01T00:00:00Z';
    await recheckMajorValidation(reopened.delivery, job);
    expect(job.status).toBe('queued');
    expect(f.live.reads).toBe(2);
    expect(reopened.store.db.prepare('SELECT count(*) AS n FROM effects').get()).toMatchObject({ n: 1 });
});

test.each(['unchanged', 'moved'])('a second mismatch requires an %s return revision', async mode => {
    const f = validation(), { job, effect, store } = f;
    job.stoppedCard!.phase = 'released';
    job.stop!.at = store.clock.now().toISOString();
    job.detail = 'Error: Major upgrade mismatch. target parent changed again';
    f.revision.mockResolvedValue({ option: 's', revision: 'returned' });
    await f.observe();
    expect(job.status).toBe('blocked');
    const key = 'stopped-card:validation:return';
    store.putEffect({ ...effect, id: 'harness:' + job.id + ':' + key, payload: { ...effect.payload, option: 's' },
        expectedState: { key }, receipt: { item: 'item', option: 's', revision: 'returned' } });
    if (mode === 'moved') f.revision.mockResolvedValue({ option: 's', revision: 'changed' });
    await f.observe();
    if (mode === 'moved') {
        expect(job.stoppedCard?.humanMoved).toBe(true);
        scheduleStoppedCards(store);
        expect(job.stoppedCard?.phase).toBe('released');
        expect(store.state.coordination?.requests ?? []).toHaveLength(0);
        return;
    }
    expect(job).toMatchObject({ status: 'queued', stage: 'validate', stoppedCard: { phase: 'released' } });
    expect(f.state.mutations).toEqual([]);
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
});

test.each(['commented', 'released'])('admission checks the issue owner with a %s card', async phase => {
    const f = validation(), { job, store, effect } = f;
    job.admittedAssignees = ['JFusco', 'original-owner'];
    f.state.issue.assignees = [{ login: 'new-owner' }];
    if (phase === 'released') {
        job.stoppedCard!.phase = 'released';
        const key = 'stopped-card:validation:return';
        store.putEffect({ ...effect, id: 'harness:' + job.id + ':' + key, payload: { ...effect.payload, option: 's' },
            expectedState: { key }, receipt: { item: 'item', option: 's', revision: 'returned' } });
        f.revision.mockResolvedValue({ option: 's', revision: 'returned' });
    }
    await f.observe();
    expect(job.status).toBe('blocked');
    expect(job.detail).toContain('Admitted issue ownership changed');
    expect(job.stoppedCard?.validation).toBeUndefined();
    expect(f.revision).not.toHaveBeenCalled();
    job.stop!.majorCheck!.nextAt = '2000-01-01T00:00:00Z';
    f.state.issue.assignees.push({ login: 'original-owner' });
    await f.observe();
    expect(job).toMatchObject({ stage: 'validate', status: 'queued', stoppedCard: { phase, validation: { head: HEAD } } });
    expect(f.state.mutations).toEqual([]);
});

test.each(['step', 'worker'])('major QA %s history retains normal card scheduling after a later stop', async mode => {
    const f = validation(), { job, store } = f;
    job.stoppedCard!.phase = 'released';
    job.stoppedCard!.stop = JSON.stringify(['validate', HEAD, 'older']);
    if (mode === 'step') job.steps.push({ stage: 'major-checks', result: passingResult(HEAD) });
    else (store.state.workLog ??= []).push({ stage: 'github-major-checks', requestId: job.id, status: 'completed' } as NonNullable<typeof store.state.workLog>[number]);
    await f.observe();
    scheduleStoppedCards(store);
    expect(job.stoppedCard?.phase).toBe('pending');
    expect(job.status).toBe('blocked');
});

test('operator preparation withdraws automatic validation without changing the human decision', async () => {
    const f = validation(), card = f.job.stoppedCard!;
    card.validation = { head: HEAD, merge: f.pr.merge_commit_sha, adoption: 'adopt' };
    card.humanMoved = true;
    card.automationReturn = { event: 'back', block: 'old', revision: 'auto' };
    new Coordinator(f.store, f.engine, f.execute).preparePR(f.job.key);
    expect(f.job.stage).toBe('prepare-pr');
    expect(card.validation).toBeUndefined();
    expect(card.automationReturn).toBeUndefined();
    expect(card.humanMoved).toBe(true);
    Object.assign(f.job, { stage: 'merge', status: 'watching' });
    await observeAutomationMerge(f.delivery, f.job, f.pr);
    expect(f.job.status).toBe('queued');
    expect(f.state.mutations).toEqual([]);
});

test('bot qualification outage is distinguished from a changed head', async () => {
    const f = validation();
    f.delivery.execute = async () => { throw Error('offline'); };
    await f.observe();
    expect(f.job.detail).toContain('verification unavailable');
    expect(f.job.status).toBe('blocked');
});

test.each([
    ['Error: Major upgrade read unavailable for target main', false],
    ['Error: Major upgrade mismatch.', true],
])('schedules the right card after automatic validation stops with %s', async (detail, repeated) => {
    const f = validation(), { job, store } = f;
    await f.delivery.observe();
    expect(job.status).toBe('queued');
    const card = job.stoppedCard!;
    expect(card.validation?.head).toBe(HEAD);
    job.status = 'blocked';
    card.phase = 'released';
    job.stop = { kind: 'unclassified', at: store.clock.now().toISOString() };
    job.detail = detail;
    store.save();
    scheduleStoppedCards(store);
    scheduleStoppedCards(store);
    const expectedCard = job.stoppedCard!;
    expect(expectedCard.phase).toBe(repeated ? 'released' : 'pending');
    expect(expectedCard === card).toBe(repeated);
    expect(store.state.coordination?.requests ?? []).toHaveLength(repeated ? 0 : 1);
    const reopened = f.reopen(), current = reopened.delivery.jobs[0];
    scheduleStoppedCards(reopened.store);
    expect(current.stoppedCard).toEqual(expectedCard);
    expect(reopened.store.state.coordination?.requests ?? []).toEqual(repeated ? [] : [
        expect.objectContaining({ action: 'reconcile-stopped-card', head: expectedCard.id, status: 'queued' }),
    ]);
    if (!repeated) {
        expect(current.stoppedCard?.reason).toBe(detail);
        expect(current.stoppedCard?.validation).toBeUndefined();
        return;
    }
    f.inject(reopened.delivery);
    await recheckMajorValidation(reopened.delivery, current);
    expect(current.status).toBe('blocked');
    expect(f.live.reads).toBe(1);
    current.stoppedCard!.validation!.nextAt = '2000-01-01T00:00:00Z';
    reopened.store.state.coordination!.adoptions![0].id = 'different';
    await recheckMajorValidation(reopened.delivery, current);
    expect(current.stoppedCard?.validation?.adoption).toBe('adopt');
    expect(current.status).toBe('blocked');
});

function staleParent({ job, pr, live, delivery }: ReturnType<typeof validation>) {
    live.first = BASE;
    job.prUrl = 'https://github.com/' + delivery.store.project.repository + '/pull/200';
    Object.assign(pr, { html_url: job.prUrl, merged_at: null, updated_at: '2026-12-28T00:00:00Z',
        merged: false, mergeable_state: 'clean' });
    const api = delivery.api;
    delivery.api = async path => {
        if (path === 'compare/' + BASE + '...' + live.tip) return { status: 'ahead',
            base_commit: { sha: BASE }, merge_base_commit: { sha: BASE }, ahead_by: 1, behind_by: 0 };
        if (path === 'git/ref/pull/200/merge') return { ref: 'refs/pull/200/merge', object: { type: 'commit', sha: pr.merge_commit_sha } };
        if (path === 'pulls/200') return pr;
        return api(path);
    };
}

test('a proven stale parent goes to bot observation without granting validation or sending a write', async () => {
    const f = validation(), { job, state, observe } = f;
    staleParent(f);
    job.stoppedCard!.validation = { head: HEAD, merge: '0'.repeat(40), adoption: 'adopt', nextAt: '2000-01-01' };
    await observe();
    expect(job.status, job.detail).toBe('watching');
    expect(job.stage).toBe('merge');
    expect(job.stoppedCard?.validation).toBeUndefined();
    expect(state.mutations).toEqual([]);
});

test.each(['same', 'later human', 'moves during refresh', 'review resumed', 'offline'])('major merge rechecks the saved automatic return (%s)', async mode => {
    const f = validation(), { job, store, delivery, pr, revision, state } = f;
    const card = job.stoppedCard!;
    card.phase = 'released';
    card.automationReturn = { event: 'bot', block: 'old', revision: 'auto' };
    if (mode === 'review resumed') card.humanMoved = true;
    const originalStop = card.stop;
    Object.assign(job, { stage: 'merge', status: 'watching' });
    delete job.stop;
    staleParent(f);
    revision.mockResolvedValue({ option: 's', revision: mode === 'same' ? 'auto' : 'later' });
    if (mode === 'moves during refresh') revision.mockResolvedValueOnce({ option: 's', revision: 'auto' });
    if (mode === 'offline') revision.mockRejectedValue(Error('offline'));
    await observeAutomationMerge(delivery, job, pr);
    const moved = mode === 'review resumed' || mode === 'later human' || mode === 'moves during refresh';
    expect(job.status).toBe(moved ? 'blocked' : mode === 'same' ? 'queued' : 'watching');
    expect(revision).toHaveBeenCalledTimes(mode === 'review resumed' ? 0 : mode === 'same' || mode === 'moves during refresh' ? 2 : 1);
    if (moved) {
        expect(job.detail).toMatch(/A person changed.*Operator preparation is required/);
        expect(job.stop).toMatchObject({ kind: 'unclassified', at: expect.any(String) });
        expect(card.humanMoved).toBe(true);
        expect(card.stop).toBe(stoppedAt(job));
        expect(card.stop).not.toBe(originalStop);
        expect(projectOutbox(store.state)).toContainEqual(expect.objectContaining({ id: 'ticket-job:' + job.id, status: 'open' }));
    } else expect(card.humanMoved).toBeUndefined();
    await scheduleStoppedCards(store);
    expect(job.stoppedCard).toBe(card);
    expect(card.phase).toBe('released');
    expect(store.state.coordination!.adoptions![0].redos ?? []).toHaveLength(mode === 'same' ? 1 : 0);
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(state.mutations).toEqual([]);
    if (moved) {
        const saved = f.reopen().delivery.jobs[0];
        expect(saved.stoppedCard).toEqual(card);
        expect(saved.stop).toEqual(job.stop);
    }
});

test.each(['unchanged', 'moved', 'missing proof'])('prepared major stale refresh with %s return evidence', async mode => {
    const f = validation(), { job, store, engine, execute, delivery, pr, revision, state } = f;
    const card = job.stoppedCard!;
    card.phase = 'released';
    card.validation = { head: HEAD, merge: pr.merge_commit_sha, adoption: 'adopt' };
    if (mode !== 'missing proof') card.automationReturn = { event: 'bot', block: 'old', revision: 'auto' };
    const proof = card.automationReturn;
    new Coordinator(store, engine, execute).preparePR(job.key);
    expect(card.validation).toBeUndefined();
    expect(card.automationReturn).toBe(proof);
    Object.assign(job, { stage: 'merge', status: 'watching' });
    staleParent(f);
    revision.mockResolvedValue({ option: 's', revision: mode === 'moved' ? 'later' : 'auto' });
    const observe = observeAutomationMerge(delivery, job, pr);
    if (mode === 'missing proof') await expect(observe).rejects.toThrow('A verified original lane receipt is required');
    else await observe;
    expect(job.status).toBe(mode === 'unchanged' ? 'queued' : mode === 'moved' ? 'blocked' : 'watching');
    expect(card.humanMoved).toBe(mode === 'moved' ? true : undefined);
    expect(store.state.coordination!.adoptions![0].redos ?? []).toHaveLength(mode === 'unchanged' ? 1 : 0);
    expect(store.state.coordination?.requests ?? []).toHaveLength(0);
    expect(state.mutations).toEqual([]);
});

test('a later person move protects the card without replacing an interruption', async () => {
    const { job, delivery, pr, revision, state } = validation();
    job.stage = 'merge';
    job.status = 'interrupted';
    const prior = structuredClone(job.stop), detail = job.detail;
    Object.assign(job.stoppedCard!, { phase: 'released', automationReturn: { event: 'bot', block: 'old', revision: 'auto' } });
    revision.mockResolvedValue({ option: 's', revision: 'changed' });
    await observeAutomationMerge(delivery, job, pr);
    expect(job.stoppedCard?.humanMoved).toBe(true);
    expect(job.status).toBe('interrupted');
    expect(job.detail).toBe(detail);
    expect(job.stop).toEqual(prior);
    expect(state.mutations).toEqual([]);
});
