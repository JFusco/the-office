import { stopped } from './stopped-major';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { observeAutomationMerge } from '../../../../../server/delivery/readiness/automation-merge';
import { rememberMajorStop } from '../../../../../server/delivery/readiness/major-upgrades/recheck';
import { legacyMismatch } from '../../../../../server/delivery/readiness/major-upgrades/candidate-proof';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(cleanupFakes);

test('a paused released card does not repeat before polling, across restart, or after a read outage', async () => {
    const f = stopped(), { store, job, pr, live } = f;
    store.state.paused = true;
    scheduleStoppedCards(store);
    store.state.paused = false;
    scheduleStoppedCards(store);
    expect(job.stoppedCard?.id).toBe('previous');
    rememberMajorStop(job);
    live.unavailable = true;
    await observeAutomationMerge(f.delivery, job, pr);
    expect(job.detail).toContain('unavailable');
    scheduleStoppedCards(store);
    store.save();
    const reopened = f.reopen(), current = reopened.delivery.jobs[0];
    f.inject(reopened.delivery);
    live.unavailable = false;
    await observeAutomationMerge(reopened.delivery, current, pr);
    expect(live.reads).toBe(1);
    current.stop!.majorCheck!.nextAt = '2000-01-01T00:00:00Z';
    await observeAutomationMerge(reopened.delivery, current, pr);
    expect(current.detail).toContain('target parent expected ' + live.tip);
    for (let i = 0; i < 3; i++) {
        await observeAutomationMerge(reopened.delivery, current, pr);
        scheduleStoppedCards(reopened.store);
    }
    expect(live.reads).toBe(2);
    expect(current).toMatchObject({ status: 'blocked', stoppedCard: { id: 'previous', phase: 'released' } });
    expect(reopened.store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(reopened.store.db.prepare('SELECT count(*) AS n FROM effects').get()).toMatchObject({ n: 0 });
    live.first = live.tip;
    pr.merge_commit_sha = 'e'.repeat(40);
    await observeAutomationMerge(reopened.delivery, current, pr);
    expect(current).toMatchObject({ status: 'queued', stage: 'merge', head: HEAD });
    expect(current.mergeAttempt).toBeUndefined();
});

test('an unrelated reason or a different head still admits a fresh card', () => {
    for (const change of ['reason', 'head']) {
        const { store, job } = stopped();
        if (change === 'head') job.head = 'e'.repeat(40);
        else job.detail = 'Unrelated new hold';
        scheduleStoppedCards(store);
        expect(job.stoppedCard?.phase).toBe('pending');
    }
});

test('a current card awaiting read-back is never suppressed', () => {
    const { store, job } = stopped();
    job.stoppedCard!.phase = 'moved';
    scheduleStoppedCards(store);
    expect(store.state.coordination!.requests).toContainEqual(expect.objectContaining({ head: 'previous' }));
});

test('a mid-read pause cannot queue the candidate', async () => {
    const { store, job, delivery, pr, live } = stopped(), api = delivery.api;
    live.first = live.tip;
    delivery.api = async path => { if (path === 'commits/main') store.state.paused = true; return api(path); };
    await observeAutomationMerge(delivery, job, pr);
    expect(job.status).toBe('blocked');
});

test('missing merge identities share a delay and a real replacement can progress immediately', async () => {
    const { job, pr, live, delivery } = stopped();
    live.first = live.tip;
    await observeAutomationMerge(delivery, job, { ...pr, merge_commit_sha: null });
    const check = job.stop!.majorCheck;
    await observeAutomationMerge(delivery, job, { ...pr, merge_commit_sha: undefined });
    expect(job.stop!.majorCheck).toBe(check);
    expect(job.status).toBe('blocked');
    await observeAutomationMerge(delivery, job, pr);
    expect(job.status).toBe('queued');
});

test('pending checks and a lost link keep the released legacy card quiet', async () => {
    const { store, job, live, delivery } = stopped();
    live.pending = true;
    await delivery.observe();
    expect(job.status).toBe('blocked');
    expect(job.detail).toContain('still running');
    delivery.verifyPR = async () => { throw Error('PR is not natively linked to this exact project issue'); };
    await delivery.observe();
    scheduleStoppedCards(store);
    expect(job.detail).toContain('not natively linked');
    expect(job.stoppedCard?.id).toBe('previous');
    expect(store.state.coordination!.requests ?? []).toHaveLength(0);
});
