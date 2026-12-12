import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { fakeBotPR, type Bot } from '../../support/fake-bot-pr';
import { retireBotClosedPRs } from '../../../../../server/delivery/intake/dependency-bots/retire-bot-closed-pr';
import type { EffectIntent, HarnessRequest } from '../../../../../src/shared';

afterEach(cleanupFakes);

const CLOSED_AT = '2026-12-12T00:11:00Z';
const ACCOUNT: Record<Bot, Record<string, unknown>> = {
    dependabot: { login: 'dependabot[bot]', id: 49699333, type: 'Bot' },
    'pin-courier': { login: 'pin-courier[bot]', id: 351979519, type: 'Bot' },
};

/** Adopted bot PR #200 for tracker #5, its job stopped at merge, closed unmerged by `closer`. */
function closedBy(bot: Bot, closer: Record<string, unknown> = ACCOUNT[bot]) {
    const f = fakeBotPR(bot);
    Object.assign(f.job, { status: 'blocked', detail: 'PR observation unavailable: Error: Automation PR waits for GitHub merge readiness' });
    Object.assign(f.pr, { state: 'closed', closed_at: CLOSED_AT });
    f.state.events[200] = [{ event: 'closed', created_at: CLOSED_AT, actor: closer }];
    return f;
}
const closeId = (f: ReturnType<typeof closedBy>) => `harness:${f.job.id}:bot-closed-tracker-close`;

function seedClose(f: ReturnType<typeof closedBy>, status: 'prepared' | 'verified') {
    const intent: EffectIntent = {
        id: closeId(f), work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id,
        operation: 'github-issue-close', target: f.issueUrl, authorization: 'office-harness',
        payload: { issue: f.adoption.issue, pr: f.job.pr, reason: 'not_planned' }, expectedState: { key: 'bot-closed-tracker-close' },
        status, createdAt: CLOSED_AT, dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null,
    };
    if (status === 'verified') Object.assign(intent, { dispatchedAt: CLOSED_AT, verifiedAt: CLOSED_AT, receipt: { closed: true } });
    f.store.putEffect(intent);
}

function afterTrackerRead(f: ReturnType<typeof closedBy>, change: (read: number) => void) {
    const api = f.delivery.api.bind(f.delivery);
    let reads = 0;
    f.delivery.api = async path => {
        const result = await api(path);
        if (path === `issues/${f.adoption.issue}`) change(++reads);
        return result;
    };
}

function trackerHistory(f: ReturnType<typeof closedBy>) {
    return JSON.parse(f.job.steps.at(-1)!.result.receipts![0].detail).tracker;
}

function untouched(f: ReturnType<typeof closedBy>) {
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
    expect(f.state.issue.state).toBe('open');
    expect(f.writes()).toEqual([]);
    expect(f.store.getEffect(closeId(f))).toBeUndefined();
}

test.each<Bot>(['dependabot', 'pin-courier'])('%s closing its own PR closes the open tracker as not planned, cancels the job and withdraws the adoption', async bot => {
    const f = closedBy(bot), steps = f.job.steps.length;
    await retireBotClosedPRs(f.delivery);
    expect(f.state.issue).toMatchObject({ state: 'closed', state_reason: 'not_planned' });
    expect(f.writes()).toHaveLength(1);
    expect(f.writes()[0]).toMatchObject({ method: 'PATCH', target: `repos/${f.store.project.repository}/issues/5` });
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'verified', operation: 'github-issue-close', target: f.issueUrl, receipt: { closed: true, stateReason: 'not_planned' } });
    expect(f.job.status).toBe('cancelled');
    expect(f.job.detail).toContain('PR #200 without merging it and tracker #5 is closed as not planned');
    expect(f.job.steps).toHaveLength(steps + 1);
    expect(f.job.steps.at(-1)).toMatchObject({ stage: 'source-lifecycle-readback', result: { outcome: 'passed', receipts: [{ id: `source-lifecycle:${f.job.id}`, target: f.issueUrl, verified: true }] } });
    expect(f.adoption.status).toBe('withdrawn');
});

test('a tracker already closed gets no write; the job is still cancelled and the adoption withdrawn', async () => {
    const f = closedBy('dependabot');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'not_planned' });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.store.getEffect(closeId(f))).toBeUndefined();
    expect(f.job.status).toBe('cancelled');
    expect(f.job.detail).toContain('tracker #5 is closed as not planned');
    expect(trackerHistory(f)).toEqual({ reason: 'not_planned' });
    expect(f.adoption.status).toBe('withdrawn');
});

test('PR observation settles a bot-closed PR instead of blocking it', async () => {
    const f = closedBy('dependabot');
    await f.observe();
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
    expect(f.state.issue.state).toBe('closed');
});

test('PR observation retires an unstarted prepare-pr job and withdraws its adoption without provider writes', async () => {
    const f = closedBy('dependabot');
    Object.assign(f.job, { stage: 'prepare-pr', head: '', branch: '', steps: [] });
    delete f.job.candidateBase;
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    await f.observe();
    expect(f.state.mutations).toEqual([]);
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
    expect(f.job.steps).toHaveLength(1);
    expect(trackerHistory(f)).toEqual({ reason: 'completed' });
});

test('a close attempt with a lost response is read back on the next poll, never sent again', async () => {
    const f = closedBy('dependabot');
    f.state.loseResponse = () => true;
    await retireBotClosedPRs(f.delivery);
    expect(f.store.getEffect(closeId(f))?.status).toBe('uncertain');
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
    f.state.loseResponse = () => false;
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toHaveLength(1);
    expect(f.store.getEffect(closeId(f))?.status).toBe('verified');
    expect(f.job.status).toBe('cancelled');
    expect(f.job.detail).toContain('is closed as not planned');
    expect(f.adoption.status).toBe('withdrawn');
});

test('an uncertain close requires the exact tracker and reason and is retained in later retirement history', async () => {
    const f = closedBy('dependabot');
    f.state.loseResponse = () => true;
    await retireBotClosedPRs(f.delivery);

    Object.assign(f.state.issue, { state_reason: 'completed' });
    await retireBotClosedPRs(f.delivery);
    Object.assign(f.state.issue, { html_url: `${f.issueUrl}-wrong`, state_reason: 'not_planned' });
    await retireBotClosedPRs(f.delivery);
    expect(f.store.getEffect(closeId(f))?.status).toBe('uncertain');
    expect(f.writes()).toHaveLength(1);
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');

    f.state.issue.html_url = f.issueUrl;
    afterTrackerRead(f, read => { if (read === 1) f.job.detail = 'Job changed while the close was being read back'; });
    await retireBotClosedPRs(f.delivery);
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'verified', receipt: { stateReason: 'not_planned' } });
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');

    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toHaveLength(1);
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
    expect(trackerHistory(f)).toEqual({ reason: 'not_planned', effectId: closeId(f) });
});

test('a reopened tracker with a verified close stays open across polls', async () => {
    const f = closedBy('dependabot');
    seedClose(f, 'verified');
    await retireBotClosedPRs(f.delivery);
    await retireBotClosedPRs(f.delivery);
    expect(f.state.issue.state).toBe('open');
    expect(f.writes()).toEqual([]);
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
    expect(f.job.steps).toEqual([]);
});

test('an already-closed tracker retires its matching undispatched preparation with the job', async () => {
    const f = closedBy('dependabot');
    seedClose(f, 'prepared');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'rejected', dispatchedAt: '', receipt: null });
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
    expect(trackerHistory(f)).toEqual({ reason: 'completed' });
});

test('a PR reopened during the first tracker read prevents a close', async () => {
    const f = closedBy('dependabot');
    afterTrackerRead(f, () => Object.assign(f.pr, { state: 'open', closed_at: null }));
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a tracker closed as completed between its first read and dispatch keeps its reason', async () => {
    const f = closedBy('dependabot');
    // Move just before the prepared intent's preflight tracker GET.
    const execute = f.delivery.execute;
    f.delivery.execute = async (...args) => {
        if (args[1][1] === `repos/${f.store.project.repository}/issues/${f.adoption.issue}` && f.store.getEffect(closeId(f))?.status === 'prepared') {
            Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
        }
        return execute(...args);
    };
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.state.issue).toMatchObject({ state: 'closed', state_reason: 'completed' });
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'rejected', dispatchedAt: '' });
});

test('a PR reopened during close read-back stays active after the close verifies', async () => {
    const f = closedBy('dependabot');
    afterTrackerRead(f, () => {
        if (f.writes().length) Object.assign(f.pr, { state: 'open', closed_at: null });
    });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toHaveLength(1);
    expect(f.store.getEffect(closeId(f))?.status).toBe('verified');
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
    expect(f.job.steps).toEqual([]);
});

test('a reopened PR still gets read-back of its original uncertain close', async () => {
    const f = closedBy('dependabot');
    f.state.loseResponse = () => true;
    await retireBotClosedPRs(f.delivery);
    expect(f.store.getEffect(closeId(f))?.status).toBe('uncertain');
    Object.assign(f.pr, { state: 'open', closed_at: null });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toHaveLength(1);
    expect(f.store.getEffect(closeId(f))?.status).toBe('verified');
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
    expect(f.job.steps).toEqual([]);
});

test.each([
    ['a person', { login: 'JFusco', id: 1, type: 'User' }],
    ['the bot login without a bot account type', { login: 'dependabot[bot]', id: 49699333, type: 'User' }],
])('a PR closed by %s is left untouched', async (_who, closer) => {
    const f = closedBy('dependabot', closer);
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a pin-courier PR closed by an account with its login but another id is left untouched', async () => {
    const f = closedBy('pin-courier', { login: 'pin-courier[bot]', id: 1, type: 'Bot' });
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a merged PR is left untouched', async () => {
    const f = closedBy('dependabot');
    Object.assign(f.pr, { merged: true, merged_at: CLOSED_AT, merge_commit_sha: 'f'.repeat(40) });
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test.each([
    ['open again', (f: ReturnType<typeof closedBy>) => Object.assign(f.pr, { state: 'open', closed_at: null })],
    ['reopened after the close read', (f: ReturnType<typeof closedBy>) => f.state.events[200].push({ event: 'reopened', created_at: '2026-12-12T00:12:00Z', actor: { login: 'JFusco', type: 'User' } })],
])('a reopened PR (%s) is left untouched', async (_when, reopen) => {
    const f = closedBy('dependabot');
    reopen(f);
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('two close events at the close time are not proof', async () => {
    const f = closedBy('dependabot');
    f.state.events[200].push({ event: 'closed', created_at: CLOSED_AT, actor: ACCOUNT.dependabot });
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a close event GitHub stamped a second after the PR closed still proves the bot closure', async () => {
    const f = closedBy('dependabot');
    f.state.events[200][0].created_at = '2026-12-12T00:11:01Z';
    await retireBotClosedPRs(f.delivery);
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
});

test('a close event far from the PR close time is not proof', async () => {
    const f = closedBy('dependabot');
    f.state.events[200][0].created_at = '2026-12-12T00:11:10Z';
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a PR a person closed and reopened before the bot closed it is left untouched', async () => {
    const f = closedBy('dependabot');
    f.state.events[200].unshift(
        { event: 'closed', created_at: '2026-12-12T00:05:00Z', actor: { login: 'JFusco', id: 1, type: 'User' } },
        { event: 'reopened', created_at: '2026-12-12T00:06:00Z', actor: { login: 'JFusco', id: 1, type: 'User' } });
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a tracker reopened during the final PR closure read is not settled', async () => {
    const f = closedBy('dependabot');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'not_planned' });
    let reads = 0;
    const execute = f.delivery.execute;
    f.delivery.execute = async (...args) => {
        if (args[1].some(arg => arg.includes('/issues/200/events')) && ++reads === 2) Object.assign(f.state.issue, { state: 'open', state_reason: 'reopened' });
        return execute(...args);
    };
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
});

test('a prepared close left by a restart is rejected unsent once the PR reopens', async () => {
    const f = closedBy('dependabot');
    seedClose(f, 'prepared');
    Object.assign(f.pr, { state: 'open', closed_at: null });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
});

test('a bot redo still open leaves the PR to the redo; one a replacement head settled does not', async () => {
    const f = closedBy('dependabot');
    const redo = { sha: '1'.repeat(40), pr: 200, issue: 5, bot: 'dependabot' as const, branch: f.pr.head.ref, issueUrl: f.issueUrl, firstSeenAt: CLOSED_AT };
    f.adoption.redos = [{ ...redo }];
    await retireBotClosedPRs(f.delivery);
    untouched(f);
    f.adoption.redos = [{ ...redo, settled: { effectId: '', project: f.store.project.id, repository: f.store.project.repository, pr: 200, adoption: f.adoption.id,
        bot: 'dependabot', sha: redo.sha, replacement: '2'.repeat(40), at: CLOSED_AT, evidence: 'replacement read back', cause: 'unknown' } }];
    // A redo request for another head that no settled redo owns still holds the PR.
    const orphan = `bot-redo:${f.store.project.id}:${f.store.project.repository}:200:${'3'.repeat(40)}`;
    f.store.putEffect({ id: orphan, work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id, operation: 'github-comment',
        target: f.pr.html_url, authorization: 'office-harness', payload: { pr: 200, sha: '3'.repeat(40) }, expectedState: {}, status: 'verified',
        createdAt: CLOSED_AT, dispatchedAt: CLOSED_AT, verifiedAt: CLOSED_AT, receipt: {}, error: '', elapsedMs: null });
    await retireBotClosedPRs(f.delivery);
    expect(f.job.status).toBe('blocked');
    expect(f.writes()).toEqual([]);
    f.store.db.prepare('DELETE FROM effects WHERE id=?').run(orphan);
    await retireBotClosedPRs(f.delivery);
    expect(f.job.status).toBe('cancelled');
    expect(f.adoption.status).toBe('withdrawn');
});

test.each([
    ['an uncertain saved receipt', (f: ReturnType<typeof closedBy>) => f.job.steps.push({ stage: 'prepare-pr', result: { outcome: 'passed', summary: '', commit: f.job.head, evidence: [], findings: [],
        receipts: [{ id: 'board', action: 'Move card', target: 'issue-card', verified: false, uncertain: true, detail: '' }],
        previewUrl: '', worktree: '', branch: f.job.branch, prId: 200, qaRunDir: '', paidRuns: 0, blocker: '' } })],
    ['an unverified board update', (f: ReturnType<typeof closedBy>) => { f.job.boardUpdates = [{ stage: 'prepare-pr', head: f.job.head, project: 'project', item: 'issue-card',
        field: 'status', option: 'review', target: 'In review', at: CLOSED_AT, status: 'uncertain', detail: '' }]; }],
])('a job with %s is left untouched', async (_what, change) => {
    const f = closedBy('dependabot');
    change(f);
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('an unsettled Effect of the job leaves it untouched', async () => {
    const f = closedBy('dependabot');
    f.store.putEffect({ id: `harness:${f.job.id}:card-status:issue-card`, work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id,
        operation: 'github-project-status', target: 'issue-card', authorization: 'office-harness', payload: { lane: 'Block' }, expectedState: { key: 'card-status:issue-card' },
        status: 'uncertain', createdAt: '2026-12-12T00:00:00Z', dispatchedAt: '2026-12-12T00:00:01Z', verifiedAt: '', receipt: null, error: 'lost', elapsedMs: null });
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('an active claim on the job leaves it untouched', async () => {
    const f = closedBy('dependabot');
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, 'owner', f.job.stage)!;
    await retireBotClosedPRs(f.delivery);
    untouched(f);
    f.store.finishClaim(claim.id, 'completed');
});

test('a stopping claim for a bound blocked reconciliation request holds the job', async () => {
    const f = closedBy('dependabot');
    f.job.stoppedCard = { id: 'card-stop', stop: CLOSED_AT, stage: f.job.stage, reason: f.job.detail,
        repository: f.store.project.repository, phase: 'pending' };
    const request: HarnessRequest = { id: 'card-request', key: f.job.key, action: 'reconcile-stopped-card', head: f.job.stoppedCard.id,
        status: 'blocked', lane: 'delivery', requestedAt: CLOSED_AT, detail: '' };
    f.store.state.coordination!.requests = [request];
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'owner', request.action)!;
    f.store.finishClaim(claim.id, 'stopping');
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a stopping claim for a same-ticket request no longer bound to the job holds it', async () => {
    const f = closedBy('dependabot');
    f.job.stoppedCard = { id: 'card-stop-2', stop: CLOSED_AT, stage: f.job.stage, reason: f.job.detail,
        repository: f.store.project.repository, phase: 'pending' };
    const request: HarnessRequest = { id: 'card-request', key: f.job.key, action: 'reconcile-stopped-card', head: 'card-stop-1',
        status: 'blocked', lane: 'delivery', requestedAt: CLOSED_AT, detail: '' };
    f.store.state.coordination!.requests = [request];
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'owner', request.action)!;
    f.store.finishClaim(claim.id, 'stopping');
    await retireBotClosedPRs(f.delivery);
    untouched(f);
});

test('a verified close whose tracker was later closed for another reason settles with the observed reason', async () => {
    const f = closedBy('dependabot');
    seedClose(f, 'verified');
    Object.assign(f.state.issue, { state: 'closed', state_reason: 'completed' });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.job.status).toBe('cancelled');
    expect(f.job.detail).toContain('tracker #5 is closed.');
    expect(trackerHistory(f)).toEqual({ reason: 'completed', effectId: closeId(f) });
    expect(f.adoption.status).toBe('withdrawn');
});

test('a competing claim after the preflight tracker read rejects dispatch', async () => {
    const f = closedBy('dependabot');
    afterTrackerRead(f, () => {
        if (f.store.getEffect(closeId(f))?.status === 'prepared') {
            f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, 'owner', f.job.stage);
        }
    });
    await retireBotClosedPRs(f.delivery);
    expect(f.writes()).toEqual([]);
    expect(f.state.issue.state).toBe('open');
    expect(f.store.getEffect(closeId(f))).toMatchObject({ status: 'rejected', dispatchedAt: '', writerRefusedAt: expect.any(String) });
    expect(f.job.status).toBe('blocked');
    expect(f.adoption.status).toBe('adopted');
});

test.each([
    ['a merge attempt', { mergeAttempt: { head: '1'.repeat(40), at: CLOSED_AT } }],
    ['a merge intent', { mergeIntentId: 'merge:intent' }],
    ['a queued job', { status: 'queued' }],
])('a job with %s is left untouched', async (_what, change) => {
    const f = closedBy('dependabot');
    Object.assign(f.job, change);
    const status = f.job.status;
    await retireBotClosedPRs(f.delivery);
    expect(f.job.status).toBe(status);
    expect(f.adoption.status).toBe('adopted');
    expect(f.writes()).toEqual([]);
});
