import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, HEAD, BASE } from '../../support/fake-github';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { observeAutomationMerge } from '../../../../../server/delivery/readiness/automation-merge';
import { rememberMajorStop } from '../../../../../server/delivery/readiness/major-upgrades/recheck';
import { legacyMismatch } from '../../../../../server/delivery/readiness/major-upgrades/candidate-proof';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(cleanupFakes);

function stopped() {
    const f = fakeGitHub(5, { onDisk: true }), { store } = f, branch = 'renovate/office-major-vite-10.x';
    const job = f.candidate({ existingPR: true, pr: 200, stage: 'merge', status: 'blocked', branch, detail: legacyMismatch,
        stop: { kind: 'unclassified', at: '2026-12-27T18:10:00Z' } });
    job.stoppedCard = { id: 'previous', phase: 'released', reason: job.detail, stage: job.stage,
        repository: store.project.repository, stop: stoppedAt(job) };
    job.stop!.at = '2026-12-27T18:13:00Z';
    store.state.coordination!.merges = { enabled: true, authorizedAt: store.clock.now().toISOString() };
    store.state.coordination!.adoptions = [{ id: 'adopt', bot: 'pin-courier', issue: 5, pr: job.pr,
        status: 'adopted', majorBranch: branch, title: '', url: '', detail: '', at: '' }];
    const user = { id: 351979519, login: 'pin-courier[bot]' }, repo = { full_name: store.project.repository };
    const pr = { number: job.pr, state: 'open', draft: false, mergeable: true, merge_commit_sha: 'c'.repeat(40),
        user, head: { sha: HEAD, ref: branch, repo }, base: { ref: 'main', sha: BASE, repo } };
    const live = { first: BASE, tip: 'd'.repeat(40), reads: 0, unavailable: false, pending: false };
    function inject(delivery: GitHubDelivery) {
        delivery.execute = async (program, args) => {
            if (program !== 'gh' || !args[1].includes('/pulls/200/commits')) throw Error('unexpected command');
            return JSON.stringify([[{ sha: pr.head.sha, author: user, committer: { login: 'web-flow' },
                commit: { message: 'upgrade\n\nOffice-Update-Type: major', verification: { verified: true } } }]]);
        };
        delivery.api = async path => {
            if (path.includes('/check-runs')) return { total_count: 1, check_runs: [
                { id: 1, head_sha: pr.head.sha, status: live.pending ? 'in_progress' : 'completed', conclusion: live.pending ? null : 'success' }] };
            if (path.endsWith('/status')) return { sha: pr.head.sha, state: 'pending', total_count: 0, statuses: [] };
            if (path === 'issues/5') return f.state.issue;
            if (path === 'commits/main') { live.reads++; if (live.unavailable) throw Error('offline'); return { sha: live.tip }; }
            if (path === 'git/commits/' + pr.merge_commit_sha)
                return { sha: pr.merge_commit_sha, parents: [{ sha: live.first }, { sha: pr.head.sha }] };
            throw Error(path);
        };
        delivery.verifyPR = async () => pr;
    }
    inject(f.delivery);
    return { ...f, job, pr, live, inject };
}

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
