import { afterEach, expect, test, vi } from 'vitest';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../../support/fake-github';
import { externalMajor, guardMajorTurn, settleMajors, verifyMajorTurn } from '../../../../../server/delivery/intake/dependency-bots/settle-major';
import { admitMajor, majorTurn } from '../../../../../server/delivery/intake/dependency-bots/major-lane';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../../server/delivery/intake/dependency-bots/pin-courier';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { noticeState } from '../../../../../server/conversations/notifications';
import { retireUnstartedDelivery } from '../../../../../server/delivery/recovery/retire-unstarted-delivery';
import { checkboxArgs } from '../../../../../server/delivery/repairs/bot-redo/pin-courier-rebase';
import { HOLDS } from '../../../../../server/office/config';
import { redoBase } from '../../../../../server/delivery/repairs/bot-redo/ledger';
import type { DependabotAdoption, EffectIntent, TicketJob } from '../../../../../src/shared';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });
const at = '2026-12-20T12:00:00Z', repo = { full_name: REPOSITORY };
const bot = { login: 'pin-courier[bot]', id: 351979519 };
const merge = 'e'.repeat(40), closeAgain = '2026-12-20T12:04:00Z';
function setup(withJob = true) {
    // The fake reserves #5 for the successor's newly created issue. The original tracker is #6.
    const f = fakeGitHub(5, { onDisk: true });
    const { store, delivery } = f;
    const a: DependabotAdoption = { id: 'original', pr: 10, issue: 6, url: `https://github.com/${REPOSITORY}/pull/10`,
        status: 'adopted', bot: 'pin-courier', majorBranch: 'renovate/office-major-first', title: '', at, detail: '' };
    const c = store.state.coordination!;
    c.enabled = true;
    c.adoptions = [a];
    const job = withJob ? f.candidate({ key: 'GH-6', status: 'blocked', stage: 'lead-pr', branch: a.majorBranch,
        pr: a.pr, prUrl: a.url, head: HEAD, worktree: '', existingPR: true, detail: 'Prior QA failure.' }) : undefined;
    if (job) job.admission = { kind: 'linked-pr', projectId: store.project.id, jobId: job.id, key: job.key, reference: a.url, at };
    const pull = { number: 10, html_url: a.url, node_id: 'pr-10', user: bot, head: { sha: BASE, ref: a.majorBranch, repo },
        base: { ref: 'main', repo }, state: 'closed', closed_at: at, merged: false, merged_at: null, merged_by: null };
    const tracker = { number: 6, node_id: 'tracker-6', html_url: `https://github.com/${REPOSITORY}/issues/6`,
        state: 'closed', closed_at: at, user: { login: 'JFusco' }, assignees: [{ login: 'JFusco' }], body: '<!-- office-pin-courier-pr:10 -->' };
    const events = [{ id: 55, event: 'closed', created_at: at, actor: { login: 'JFusco', type: 'User' } }];
    const execute = vi.fn(async (program: string, args: string[], options?: any) => {
        const endpoint = args[1]?.split(REPOSITORY + '/')[1];
        if (endpoint === 'pulls/10') return JSON.stringify(pull);
        if (endpoint === 'issues/6') return JSON.stringify(tracker);
        if (endpoint?.startsWith('issues/10/events')) return JSON.stringify([events]);
        if (endpoint?.includes('/commits?')) return JSON.stringify([[{ sha: HEAD, author: bot, committer: { login: 'web-flow' },
            commit: { message: 'Office-Update-Type: major', verification: { verified: true } } }]]);
        return f.execute(program, args, options);
    });
    Object.assign(delivery, { execute });
    const stores = () => new Map([[store.project.id, store]]);
    const read = () => settleMajors(delivery, stores);
    return { f, store, delivery, stores, a, pull, tracker, events, job, execute, read };
}

function nextPull(f: ReturnType<typeof fakeGitHub>, number = 11) {
    f.state.prs.push({ number, html_url: `https://github.com/${REPOSITORY}/pull/${number}`, state: 'open',
        draft: false, user: bot, title: 'chore(deps): upgrade', body: '', head: { sha: HEAD, ref: 'renovate/office-major-' + number, repo },
        base: { ref: 'main', sha: BASE, repo } });
    f.state.cards = f.state.cards.filter(card => card.number !== 5);
    Object.assign(f.state.issue, { title: '', body: '', assignees: [] });
}

function mockLanding(fixture: ReturnType<typeof setup>, passing: () => boolean = () => true) {
    const { a, pull, tracker, execute } = fixture;
    Object.assign(pull, { merged: true, merged_at: pull.closed_at, merge_commit_sha: merge, merged_by: { login: 'JFusco', type: 'User' } });
    Object.assign(tracker, { state_reason: 'completed' });
    const original = execute.getMockImplementation()!;
    execute.mockImplementation(async (bin, args, options) => {
        const endpoint = args[1]?.split(REPOSITORY + '/')[1];
        if (args[1] === 'graphql' && options?.input?.includes('timelineItems')) {
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, issue: { number: tracker.number, id: tracker.node_id,
                state: 'CLOSED', stateReason: 'COMPLETED', closedAt: tracker.closed_at, timelineItems: { nodes: [{
                    __typename: 'ClosedEvent', id: 'landing', createdAt: tracker.closed_at, closer: { __typename: 'PullRequest',
                        number: a.pr, id: pull.node_id, repository: { nameWithOwner: REPOSITORY }, merged: true, mergedAt: pull.merged_at,
                        baseRefName: 'main', headRefName: a.majorBranch, headRefOid: pull.head.sha, mergeCommit: { oid: merge } },
                }] } } } } });
        }
        if (endpoint === 'commits/main') return JSON.stringify({ sha: merge });
        if (endpoint === 'git/commits/' + merge) return JSON.stringify({ sha: merge, tree: { sha: BASE } });
        if (endpoint?.startsWith('actions/runs?head_sha=' + merge))
            return JSON.stringify({ total_count: 1, workflow_runs: [{ id: 1, head_sha: merge, head_branch: 'main', event: 'push',
                status: 'completed', conclusion: passing() ? 'success' : 'failure' }] });
        return original(bin, args, options);
    });
}

test.each([true, false])('a verified decline frees one successor across restart, with job %s', async withJob => {
    const { f, store, a, read, execute, job } = setup(withJob);
    await read();
    await read();
    expect(a.majorSettlement?.proof, a.majorFollowup).toMatchObject({ outcome: 'declined', head: BASE, event: '55' });
    expect(execute.mock.calls.every(([, args, options]) => options.readOnly && !args[1].includes('/actions'))).toBe(true);
    if (job) expect(job).toMatchObject({ status: 'cancelled', head: HEAD, detail: 'Prior QA failure.', steps: [] });
    const { store: reopened, delivery } = f.reopen();
    Object.assign(delivery, { execute });
    const history = reopened.state.coordination!.adoptions!;
    expect(history[0].majorSettlement).toEqual(a.majorSettlement);
    const stores = () => new Map([[reopened.project.id, reopened]]);
    for (const number of [12, 11]) nextPull(f, number);
    const poll = () => adoptDependencyBot(reopened, execute, delivery.jobs, reopened.state.coordination!.pickup!, pinCourier,
        undefined, undefined, undefined, { delivery, stores });
    await poll();
    const writes = f.state.calls.filter(call => /POST|PATCH/.test(call));
    await poll();
    expect(history.map(r => [r.pr, r.status]), history[1]?.detail).toEqual([[10, 'withdrawn'], [11, 'adopted']]);
    expect(history[0].majorSettlement?.successor).toBe(history[1].id);
    expect(f.state.calls.filter(call => /POST|PATCH/.test(call))).toEqual(writes);
    expect(store.state.coordination?.adoptions?.[0].majorSettlement?.proof.landing).toBeUndefined();
});

test('an earlier refusal cannot jump the queue or displace the active owner after requalification', () => {
    const { a, delivery } = setup();
    const earlier = { ...a, id: 'earlier', pr: 4, issue: 0, status: 'refused' as const };
    const records = [earlier, a];
    expect(majorTurn(records, delivery.jobs, 4)).toBe(false);
    expect(majorTurn(records, delivery.jobs, 10)).toBe(true);
    admitMajor(records, a);
    a.status = 'refused';
    expect(majorTurn(records, delivery.jobs, 4)).toBe(false);
    a.status = 'withdrawn';
    expect(majorTurn(records, delivery.jobs, 4)).toBe(true);
    admitMajor(records, earlier, HEAD);
    expect(earlier.majorAdmission!.order).toBeGreaterThan(a.majorAdmission!.order);
});

test.each(['actor', 'reopened', 'ambiguous', 'tracker', 'unavailable', 'late hold', 'worker', 'write', 'retry', 'cleanup'])(
    '%s retains the matching reservation', async scenario => {
        const { store, job, a, events, tracker, execute, read } = setup();
        if (scenario === 'actor') events[0].actor.login = 'another';
        if (scenario === 'reopened') events.push({ ...events[0], event: 'reopened' });
        if (scenario === 'ambiguous') events.push({ ...events[0], id: 56 });
        if (scenario === 'tracker') tracker.state = 'open';
        if (scenario === 'unavailable') execute.mockRejectedValueOnce(new Error('not available'));
        if (scenario === 'late hold') {
            const run = execute.getMockImplementation()!;
            execute.mockImplementation(async (...args) => {
                if (execute.mock.calls.length === 6) store.state.paused = true;
                return run(...args);
            });
        }
        if (scenario === 'worker') store.state.workLog = [{ requestId: job!.id, status: 'running' } as never];
        if (scenario === 'write') store.putEffect({ id: 'adopt-write', operation: 'github-pr-body', status: 'uncertain',
            target: a.url, attemptId: a.id, work: { projectId: store.project.id, kind: 'delivery', id: a.id }, dispatchedAt: at } as EffectIntent);
        if (scenario === 'retry') store.state.coordination!.requests = [{ key: 'GH-6', status: 'queued' } as never];
        if (scenario === 'cleanup') job!.candidateCleanup = { at, detail: 'pending', status: 'pending' };
        await read();
        expect(a.majorSettlement).toBeUndefined();
        expect(majorTurn([a], [job!], 11)).toBe(false);
        expect(job!.status).toBe('blocked');
    });

test('a local parent link still needs this job before the legacy field migrates to a prerequisite', async () => {
    const { a, delivery, job, read } = setup();
    const child = { id: 'child', key: 'GH-7', pr: 8, dependsOnPR: a.pr, status: 'queued' } as TicketJob;
    delivery.jobs.push(child);
    await read();
    expect(a.majorSettlement).toBeUndefined();
    expect(job!.status).toBe('blocked');
    expect(a.majorFollowup).toMatch(/depends/);
    child.status = 'cancelled';
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe('declined');
});

test.each(['id', 'key'] as const)('a prerequisite by %s in another project preserves the job', async field => {
    const { a, job, delivery, stores } = setup();
    const other = fakeGitHub().store;
    other.state.coordination!.jobs = [{ id: 'other', status: 'queued', prerequisites: [{ condition: 'job-completed',
        target: { kind: 'delivery', id: job![field], projectId: delivery.store.project.id } }] } as TicketJob];
    await settleMajors(delivery, () => stores().set('other', other));
    expect(a.majorFollowup).toMatch(/depends/);
    expect(job!.status).toBe('blocked');
});

function replacedJob() {
    const fixture = setup();
    const old = structuredClone(fixture.job!);
    old.id = 'earlier-delivery';
    old.status = 'cancelled';
    if (old.admission) old.admission.jobId = old.id;
    fixture.delivery.jobs.unshift(old);
    return { ...fixture, old };
}

test.each(['claim', 'worker', 'write', 'board', 'receipt', 'merge', 'dependent', 'cleanup'])(
    'an earlier handoff retains the reservation until its %s settles', async scenario => {
        const { a, job, old, store, delivery, stores } = replacedJob();
        const other = fakeGitHub().store;
        const read = () => settleMajors(delivery, () => stores().set('other', other));
        const work = { projectId: store.project.id, kind: 'delivery' as const, id: old.id };
        const claim = scenario === 'claim' && store.claimWork(work, 'old', 'lead-pr', 'delivery');
        if (scenario === 'worker') store.state.workLog = [{ requestId: old.id, status: 'stopping' } as never];
        const effect = { id: 'old-write', operation: 'github-pr-body', status: 'uncertain', work, dispatchedAt: at } as EffectIntent;
        if (scenario === 'write') store.putEffect(effect);
        if (scenario === 'board') old.boardUpdates = [{ status: 'pending' } as never];
        if (scenario === 'receipt') old.steps.push({ stage: 'prepare-pr', result: { receipts: [{ uncertain: true }] } } as never);
        if (scenario === 'merge') old.mergeAttempt = { at } as never;
        if (scenario === 'dependent') other.state.coordination!.jobs = [{ id: 'dependent', status: 'queued',
            prerequisites: [{ condition: 'job-completed', target: work }] } as TicketJob];
        if (scenario === 'cleanup') old.candidateCleanup = { at, detail: 'pending', status: 'pending' };
        await read();
        expect(a.majorSettlement).toBeUndefined();
        expect(job!.status).toBe('blocked');
        expect(a.majorFollowup).toBeTruthy();
        if (claim) store.finishClaim(claim.id, 'completed');
        if (scenario === 'write') store.putEffect({ ...effect, status: 'verified' });
        store.state.workLog = [];
        other.state.coordination!.jobs = [];
        old.steps = [];
        old.boardUpdates = [];
        delete old.mergeAttempt;
        delete old.candidateCleanup;
        await read();
        expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('declined');
        expect(a.majorSettlement?.jobId).toBe(job!.id);
    });

test.each(['claim', 'history'])('a change to the earlier %s during verification needs a fresh observation', async scenario => {
    const { a, old, store, read, execute } = replacedJob();
    const run = execute.getMockImplementation()!;
    execute.mockImplementation(async (...args) => {
        if (execute.mock.calls.length === 6) {
            if (scenario === 'history') old.updatedAt = '2026-12-29T00:00:00Z';
            else {
                const work = { projectId: store.project.id, kind: 'delivery' as const, id: old.id };
                const claim = store.claimWork(work, 'intervening', 'lead-pr', 'delivery')!;
                store.finishClaim(claim.id, 'completed');
            }
        }
        return run(...args);
    });
    await read();
    expect(a.majorSettlement).toBeUndefined();
    await read();
    expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('declined');
});

test('a reopen after settlement stops admission without discarding the original receipt', async () => {
    const { a, pull, delivery, stores, read } = setup(false);
    await read();
    const original = structuredClone(a.majorSettlement);
    pull.state = 'open';
    expect(await verifyMajorTurn({ delivery, stores }, [a])).toBe(false);
    expect(a.majorSettlement).toEqual(original);
    expect(a.majorFollowup).toContain('changed');
});

test.each(['blocked', 'refused', 'withdrawn', 'adopted'] as const)('an earlier edit leaving a %s adoption preserves its own exit', async status => {
    const { a, job, read } = setup();
    a.status = status;
    await read();
    expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('declined');
    expect(job!.status).toBe('cancelled');
    expect(a.majorSettlement?.successor).toBe(status === 'withdrawn' ? 'previously-withdrawn' : undefined);
});

test('open inventory needs no extra reads and late reopening preserves the successor', async () => {
    const { delivery, stores, a, read, store, execute } = setup();
    const inventory = { read: async () => [{ number: 10 }], invalidate() {} };
    await settleMajors(delivery, stores, inventory);
    expect(execute).not.toHaveBeenCalled();
    await read();
    const later = { ...a, majorSettlement: undefined, id: 'next', pr: 12, issue: 9, status: 'adopted' as const };
    a.majorSettlement!.successor = later.id;
    store.state.coordination!.adoptions!.push(later);
    const before = structuredClone(later);
    inventory.read = async () => [{ number: 10 }, { number: 12 }];
    await settleMajors(delivery, stores, inventory);
    await settleMajors(delivery, stores, inventory);
    expect(later).toEqual(before);
    expect(a.majorFollowup).toMatch(/reopened/);
    expect(a.majorSettlement!.successor).toBe('next');
    expect(store.state.outbox.filter(x => x.id === 'major-followup:original')).toHaveLength(1);
});

test('a claim taken and released during final verification invalidates that assessment', async () => {
    const { store, job, a, execute, read } = setup();
    const run = execute.getMockImplementation()!;
    execute.mockImplementation(async (...args) => {
        if (execute.mock.calls.length === 6) {
            const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job!.id }, 'intervening', 'lead-pr', 'delivery')!;
            store.finishClaim(claim.id, 'completed');
        }
        return run(...args);
    });
    await read();
    expect(a.majorSettlement).toBeUndefined();
    expect(job!.status).toBe('blocked');
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe('declined');
});

test('failed receipt persistence rolls back the job and slot together', async () => {
    const { job, a, store, read } = setup();
    const save = vi.spyOn(store, 'save').mockImplementationOnce(() => { throw Error('disk full'); });
    await read();
    expect(a.majorSettlement).toBeUndefined();
    expect(job!.status).toBe('blocked');
    expect(a.status).toBe('adopted');
    save.mockRestore();
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe('declined');
});

test('an unsent body change is no write and accounting and notice ownership survive restart', async () => {
    const { f, job, a, store, read } = setup();
    store.putEffect({ id: 'prior', operation: 'github-pr-body', status: 'rejected', target: a.url, attemptId: a.id,
        work: { projectId: store.project.id, kind: 'delivery', id: a.id } } as EffectIntent);
    const c = store.state.coordination!;
    const day = { key: job!.key, id: 'day', status: 'pending', revision: 1, seconds: 90 };
    const notice = { key: job!.key, id: 'notice', deliveryId: job!.id, status: 'queued', prUrl: a.url };
    c.time = { enabled: true, githubField: false, entries: [day] } as typeof c.time;
    c.notices = { entries: [notice] } as typeof c.notices;
    await read();
    expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('declined');
    const saved = f.reopen().store.state.coordination!;
    expect(saved.time?.entries).toEqual([day]);
    expect(saved.notices?.entries).toEqual([notice]);
});

test.each(['PR reclosure', 'owner merge', 'tracker reclosure'] as const)('refreshes the original proof after %s', async change => {
    const fixture = setup(false);
    const { a, pull, tracker, events, delivery, stores, read, f, store, execute } = fixture;
    await read();
    const first = structuredClone(a.majorSettlement!.proof);
    if (change === 'tracker reclosure') tracker.state = 'open';
    else pull.state = 'open';
    expect(await verifyMajorTurn({ delivery, stores }, [a])).toBe(false);
    expect(a.majorSettlement!.proof).toEqual(first);
    pull.state = 'closed';
    tracker.state = 'closed';
    tracker.closed_at = closeAgain;
    if (change !== 'tracker reclosure') {
        pull.closed_at = closeAgain;
        events.push({ ...events[0], id: 56, event: 'reopened', created_at: '2026-12-20T12:03:00Z' },
            { ...events[0], id: 57, created_at: closeAgain });
    }
    if (change === 'owner merge') mockLanding(fixture);
    await read();
    expect(a.majorFollowup).toBeUndefined();
    expect(a.majorSettlement).toMatchObject({ priorProofs: [first], proof: { trackerClosedAt: closeAgain,
        outcome: change === 'owner merge' ? 'merged' : 'declined', event: change === 'owner merge' ? 'landing' : change === 'PR reclosure' ? '57' : '55' } });
    nextPull(f);
    for (let i = 0; i < 2; i++)
        await adoptDependencyBot(store, execute, delivery.jobs, store.state.coordination!.pickup!, pinCourier,
            undefined, undefined, undefined, { delivery, stores });
    expect(store.state.coordination!.adoptions).toHaveLength(2);
    expect(a.majorSettlement!.successor).toBe(store.state.coordination!.adoptions![1].id);
});

test.each(['watching', 'cancelled', 'unadmitted assignee'] as const)('reads the original tracker owners on a %s handoff', async status => {
    const { a, job, tracker, read, delivery, stores } = setup();
    job!.status = status === 'cancelled' ? 'cancelled' : 'watching';
    job!.admittedAssignees = ['earlier-owner'];
    tracker.assignees = [{ login: status === 'unadmitted assignee' ? 'other' : 'earlier-owner' }];
    await read();
    if (status === 'unadmitted assignee') {
        expect(a.majorSettlement).toBeUndefined();
        expect(a.majorFollowup).toContain('tracker');
    } else {
        expect(a.majorSettlement?.proof.outcome).toBe('declined');
        expect(await verifyMajorTurn({ delivery, stores }, [a])).toBe(true);
    }
});

test('a withdrawn major with a live job keeps one current follow-up until settlement', async () => {
    const { a, job, events, read, store } = setup();
    a.status = 'withdrawn';
    job!.status = 'watching';
    events[0].actor.login = 'another';
    await read();
    await read();
    const items = () => store.state.outbox.filter(item => item.id === 'major-followup:original' && item.status === 'watching');
    expect(items()).toEqual([expect.objectContaining({ detail: expect.stringContaining('attributed') })]);
    events[0].actor.login = 'JFusco';
    await read();
    expect(items()).toEqual([]);
});

test.each(['exact', 'no settlement', 'wrong Effect', 'wrong head', 'wrong adoption'] as const)('checks %s redo evidence without rewriting the Effect', async binding => {
    const { a, job, store, delivery, stores, read } = setup();
    const effect: EffectIntent = { id: redoBase(store, a.pr, HEAD), operation: 'github-pr-body', target: a.url, status: 'uncertain',
        createdAt: at, dispatchedAt: at, attemptId: job!.id, work: { projectId: store.project.id, kind: 'delivery', id: job!.id },
        payload: { sha: HEAD, project: store.project.id, repository: REPOSITORY, pr: a.pr, issue: a.issue, adoption: a.id,
            bot: a.bot, branch: a.majorBranch } } as EffectIntent;
    a.redos = [{ sha: HEAD, pr: a.pr, issue: a.issue, bot: 'pin-courier', branch: a.majorBranch!, effectId: effect.id,
        issueUrl: `https://github.com/${REPOSITORY}/issues/${a.issue}`, firstSeenAt: at,
        ...(binding !== 'no settlement' && { settled: { effectId: binding === 'wrong Effect' ? 'other' : effect.id, project: store.project.id, repository: REPOSITORY,
            pr: a.pr, adoption: binding === 'wrong adoption' ? 'other' : a.id, bot: 'pin-courier',
            sha: binding === 'wrong head' ? BASE : HEAD, replacement: BASE, at, cause: 'unknown' as const, evidence: 'Qualified replacement.' } }) }];
    store.putEffect(effect);
    const before = store.getEffect(effect.id);
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe(binding === 'exact' ? 'declined' : undefined);
    if (binding === 'exact') expect(await verifyMajorTurn({ delivery, stores }, [a])).toBe(true);
    expect(store.getEffect(effect.id)).toEqual(before);
});

test.each(['declined', 'merged', 'missing', 'wrong job', 'prepared', 'dispatched'] as const)('routes a merge intent with %s evidence', async scenario => {
    const fixture = setup();
    const { a, job, store, read, pull } = fixture;
    job!.status = 'watching';
    job!.mergeIntentId = 'original-merge';
    if (scenario !== 'missing') store.putEffect({ id: job!.mergeIntentId, operation: 'github-merge',
        status: scenario === 'prepared' ? 'prepared' : 'rejected', dispatchedAt: scenario === 'dispatched' ? at : '',
        target: a.url, attemptId: job!.id, work: { projectId: store.project.id, kind: 'delivery', id: scenario === 'wrong job' ? 'other' : job!.id },
        payload: { sha: job!.head, method: 'squash' } } as EffectIntent);
    if (scenario === 'merged') {
        mockLanding(fixture);
        expect(pull.merged).toBe(true);
    }
    const before = store.getEffect(job!.mergeIntentId);
    const allowed = scenario === 'declined' || scenario === 'merged';
    expect(!!externalMajor(store, job!)).toBe(allowed);
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe(allowed ? scenario : undefined);
    expect(store.getEffect(job!.mergeIntentId)).toEqual(before);
});

test.each([10, 0])('distinguishes an external read-back for PR %s from a tracker-only receipt', async prId => {
    const { a, job, read } = setup();
    job!.status = 'cancelled';
    job!.steps.push({ stage: 'external-delivery-readback', result: { prId, receipts: [{ verified: true, uncertain: false,
        action: 'external-delivery-readback', target: `https://github.com/${REPOSITORY}/issues/6` }] } } as never);
    await read();
    if (prId) {
        expect(a.majorSettlement).toBeUndefined();
        expect(a.majorFollowup).toContain('verified external merge conflicts');
    } else expect(a.majorSettlement?.proof.outcome).toBe('declined');
});

test.each(['reactivated', 'replacement', 'new owner of adoption-only receipt'] as const)('keeps the receipt held for a %s handoff', async scenario => {
    const { a, job, delivery, stores, read, store } = setup(scenario !== 'new owner of adoption-only receipt');
    await read();
    const context = { delivery, stores };
    expect(await verifyMajorTurn(context, [a])).toBe(true);
    const guard = guardMajorTurn(context, [a], 11);
    const live = scenario === 'reactivated' ? job! : { ...job, id: 'replacement', admission: undefined, key: 'GH-6',
        pr: a.pr, prUrl: a.url, existingPR: true, branch: a.majorBranch, head: HEAD, steps: [] } as TicketJob;
    live.status = 'watching';
    if (live !== job) delivery.jobs.push(live);
    expect(guard).toThrow(/owner changed/);
    expect(await verifyMajorTurn(context, [a])).toBe(false);
    expect(a.majorFollowup).toContain('ownership changed');
    expect(live.status).toBe('watching');
    expect(store.state.outbox.some(item => item.id === 'major-followup:original' && item.status === 'watching')).toBe(true);
});

test.each(['hold', 'pickup disabled', 'authority disabled', 'save failure'] as const)('a successor can retry after %s during admission', async scenario => {
    const { a, store, f, delivery, stores, read, execute } = setup(false);
    await read();
    nextPull(f);
    const initial = execute.getMockImplementation()!;
    let changed = false;
    const save = store.save.bind(store);
    const spy = vi.spyOn(store, 'save').mockImplementation(() => {
        if (scenario === 'save failure' && !changed && a.majorSettlement?.successor) {
            changed = true;
            throw Error('synthetic saved admission failure');
        }
        return save();
    });
    execute.mockImplementation(async (bin, args, options) => {
        if (scenario !== 'save failure' && !changed && args[1]?.includes('pulls/11/commits?')) {
            changed = true;
            if (scenario === 'hold') HOLDS['GH-11'] = 'Waiting for owner';
            if (scenario === 'pickup disabled') store.state.coordination!.pickup = { enabled: false, status: 'Ready' };
            if (scenario === 'authority disabled') store.state.coordination!.enabled = false;
        }
        return initial(bin, args, options);
    });
    const adopt = (d: typeof delivery) => adoptDependencyBot(d.store, execute, d.jobs, d.store.state.coordination!.pickup!, pinCourier,
        undefined, undefined, undefined, { delivery: d, stores: () => new Map([[d.store.project.id, d.store]]) });
    try {
        await adopt(delivery);
        expect(changed).toBe(true);
        expect(a.majorSettlement!.successor).toBeUndefined();
        expect(store.state.coordination!.adoptions!.find(row => row.pr === 11)?.majorAdmission).toBeUndefined();
        if (scenario !== 'save failure') expect(f.state.mutations).toEqual([]);
    } finally { delete HOLDS['GH-11']; spy.mockRestore(); }
    const { store: reopened, delivery: later } = f.reopen();
    Object.assign(later, { execute });
    expect(reopened.state.coordination!.adoptions![0].majorSettlement!.successor).toBeUndefined();
    expect(reopened.state.coordination!.adoptions![1]?.majorAdmission).toBeUndefined();
    reopened.state.coordination!.enabled = true;
    reopened.state.coordination!.pickup = { enabled: true, status: 'Ready' };
    const writes = f.state.mutations.length;
    await adopt(later);
    const [older, next] = reopened.state.coordination!.adoptions!;
    expect(next.status, older.majorFollowup || next.detail).toBe('adopted');
    expect(older.majorSettlement!.successor).toBe(next.id);
    if (scenario === 'save failure') expect(f.state.mutations).toHaveLength(writes);
});

test.each(['adoption claim', 'tracker claim', 'effect', 'unrelated claim'] as const)('an adoption-only snapshot tracks %s during the final read', async scenario => {
    const { a, store, read, execute } = setup(false);
    const run = execute.getMockImplementation()!;
    execute.mockImplementation(async (...args) => {
        if (execute.mock.calls.length === 6) {
            const work = { projectId: store.project.id, kind: 'delivery' as const, id: a.id };
            if (scenario === 'effect') store.putEffect({ id: 'verified-body', status: 'verified', operation: 'github-pr-body',
                work, attemptId: a.id, target: a.url } as EffectIntent);
            else {
                const claim = store.claimWork(scenario === 'tracker claim' ? { ...work, kind: 'issue', id: String(a.issue) } :
                    scenario === 'unrelated claim' ? { ...work, id: 'unrelated' } : work, 'intervening', 'read')!;
                store.finishClaim(claim.id, 'completed');
            }
        }
        return run(...args);
    });
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe(scenario === 'unrelated claim' ? 'declined' : undefined);
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe('declined');
});

test('a later close by the owner needs a separate closure episode', async () => {
    const { a, store, events, read } = setup();
    const owner = { ...events[0], id: 56, created_at: '2026-12-20T12:00:01Z' };
    events[0].actor = { login: 'another', type: 'User' };
    events.push(owner);
    await read();
    expect(a.majorSettlement).toBeUndefined();
    expect(store.state.outbox.filter(item => item.detail.includes('could not be attributed'))).toHaveLength(1);
    events[0].created_at = '2026-12-20T11:00:00Z';
    events.splice(1, 0, { ...events[0], id: 57, event: 'reopened', created_at: '2026-12-20T11:30:00Z' });
    await read();
    expect(a.majorSettlement?.proof.event).toBe('56');
});

test.each(['declined', 'merged'] as const)('full polls preserve the %s outcome and admit one successor across restart', async outcome => {
    const fixture = setup();
    const { f, a, pull, tracker, store, execute, job } = fixture;
    const makeCoordinator = (currentStore: typeof store, engine: typeof f.engine) => {
        const coordinator = new Coordinator(currentStore, engine, execute as never);
        coordinator.activate();
        coordinator.readAssignments = async () => [];
        return coordinator;
    };
    const coordinator = makeCoordinator(store, f.engine);
    const c = coordinator.state;
    c.merges = { enabled: false } as typeof c.merges;
    const day = { key: job!.key, id: 'original-time', status: 'pending', revision: 1, seconds: 90 };
    const notice = { key: job!.key, id: 'original-notice', deliveryId: job!.id, status: 'queued', prUrl: a.url };
    c.time = { enabled: true, githubField: false, entries: [day] } as typeof c.time;
    noticeState(store).entries.push(notice as NonNullable<typeof c.notices>['entries'][number]);
    job!.candidateCleanup = { status: 'done', at, detail: 'Historical cleanup kept the original branch.', keptRemote: true };
    const cleanup = structuredClone(job!.candidateCleanup);
    Object.assign(pull, { state: 'open', closed_at: null, draft: false, body: 'Closes #6' });
    tracker.state = 'open';
    f.state.prs.push(pull);
    await coordinator.poll();
    expect(c.listener.error).toBe('');
    expect(a.status).toBe('blocked');
    expect(a.majorAdmission).toBeDefined();
    expect(a.majorSettlement).toBeUndefined();
    pull.state = 'closed';
    pull.closed_at = at;
    tracker.state = 'closed';
    nextPull(f);
    const cardAdd = `harness:${a.id}:card:${a.issue}`;
    if (outcome === 'declined') {
        store.putEffect({ id: cardAdd, work: { projectId: store.project.id, kind: 'delivery', id: a.id }, attemptId: a.id,
            operation: 'github-project-add', target: `project:issue-${a.issue}`, authorization: 'office-harness',
            payload: { issue: a.issue }, expectedState: { key: `card:${a.issue}` }, status: 'uncertain', createdAt: at,
            dispatchedAt: at, receipt: null } as EffectIntent);
        f.state.cards.push({ id: 'original-card', kind: 'Issue', number: a.issue, status: 'review' });
    }
    let passing = false;
    if (outcome === 'merged') {
        mockLanding(fixture, () => passing);
        await coordinator.poll();
        expect(f.state.prs.filter(pr => pr.state === 'open').map(pr => pr.number)).toEqual([11]);
        expect(a.majorSettlement).toBeUndefined();
        expect(a.majorFollowup).toContain('failed');
        passing = true;
    }
    await coordinator.poll();
    expect(c.listener.error).toBe('');
    expect(a.majorSettlement?.proof, a.majorFollowup).toMatchObject({ outcome, head: BASE });
    expect(a.majorSettlement?.proof.landing?.status).toBe(outcome === 'merged' ? 'passed' : undefined);
    if (outcome === 'declined') expect(store.getEffect(cardAdd)).toMatchObject({ status: 'verified', receipt: { id: 'original-card' } });
    expect(f.state.mutations).toEqual([]);
    const { store: reopened, engine } = f.reopen();
    const again = makeCoordinator(reopened, engine);
    await again.poll();
    const writes = structuredClone(f.state.mutations);
    await again.poll();
    expect(again.state.listener.error).toBe('');
    const [original, successor] = again.state.adoptions!;
    expect(again.state.adoptions!.map(r => [r.pr, r.status])).toEqual([[10, 'withdrawn'], [11, 'adopted']]);
    expect(original.majorSettlement!.successor).toBe(successor.id);
    expect(again.state.jobs!.find(row => row.id === job!.id)).toMatchObject({ status: 'cancelled', candidateCleanup: cleanup });
    expect(reopened.state.events.filter(event => event.kind === 'major-upgrade-settled')).toHaveLength(1);
    expect(again.state.time?.entries).toEqual([day]);
    expect(again.state.notices?.entries).toEqual([notice]);
    expect(writes.map(write => write.method)).toEqual(['POST', 'POST', 'PATCH', 'GRAPHQL', 'GRAPHQL']);
    expect(f.state.mutations).toEqual(writes);
});

test.each(['key', 'id'] as const)('an unstarted handoff stays reserved for a dependent by %s and verifies after restart', async field => {
    const { a, job, delivery, stores, f, execute, tracker } = setup();
    Object.assign(job!, { status: 'queued', stage: 'prepare-pr', head: '', branch: '', candidateBase: undefined });
    const child: TicketJob = { id: 'dependent', key: 'GH-7', status: 'queued', stage: 'implement', steps: [],
        pr: 0, prUrl: '', requestedAt: at, detail: '', worktree: '', branch: '', head: '',
        prerequisites: [{ condition: 'job-completed', target: { projectId: delivery.store.project.id, kind: 'delivery', id: job![field] }, evidence: 'original handoff', observedAt: at }],
    };
    delivery.jobs.push(child);
    await delivery.observe();
    expect(job!.status).toBe('queued');
    expect(a.majorFollowup).toContain('depends');
    job!.status = 'working';
    expect(await retireUnstartedDelivery(delivery, job!, tracker)).toBe(false);
    job!.status = 'queued';
    child.status = 'cancelled';
    await delivery.observe();
    expect(job!.status).toBe('cancelled');
    expect(a.majorSettlement?.jobId).toBe(job!.id);
    const { delivery: later, store } = f.reopen();
    Object.assign(later, { execute });
    const original = store.state.coordination!.adoptions![0];
    expect(await verifyMajorTurn({ delivery: later, stores: () => stores().set(store.project.id, store) }, [original])).toBe(true);
    later.jobs[0].branch = 'renovate/different';
    const context = { delivery: later, stores: () => stores().set(store.project.id, store) };
    expect(await verifyMajorTurn(context, [original])).toBe(false);
    later.jobs[0].branch = a.majorBranch!;
    nextPull(f);
    await adoptDependencyBot(store, execute, later.jobs, store.state.coordination!.pickup!, pinCourier, undefined, undefined, undefined, context);
    const records = store.state.coordination!.adoptions!;
    expect(records.map(record => record.status)).toEqual(['withdrawn', 'adopted']);
    expect(original.majorSettlement!.successor).toBe(records[1].id);
});

test('retiring a declined major resolves its obsolete merge approval and preserves unrelated approval and history', async () => {
    const { a, store, job, pull, read, delivery } = setup();
    job!.status = 'watching';
    job!.mergeApprovalRequired = true;
    job!.reviewContext = { head: job!.head, issueUpdatedAt: '', prUpdatedAt: '', baseSha: '', target: 'main', step: 0 };
    job!.steps.push({ stage: 'lead-pr', result: { outcome: 'passed', commit: job!.head, receipts: [] } } as never);
    const review = structuredClone(job!.steps);
    const other = { ...job!, id: 'other-approval', key: 'GH-22', pr: 22, prUrl: '', branch: 'unrelated' };
    delivery.jobs.push(other);
    store.emit('fixture', 'Approvals pending');
    expect(store.state.outbox.find(item => item.id === 'merge-approval:' + job!.id)?.status).toBe('open');
    pull.state = 'open';
    await read();
    expect(job!.mergeApprovalRequired).toBe(true);
    pull.state = 'closed';
    await read();
    expect(a.majorSettlement?.proof.outcome).toBe('declined');
    expect(job!.mergeApprovalRequired).toBeUndefined();
    expect(job!.steps).toEqual(review);
    expect(store.state.outbox.find(item => item.id === 'merge-approval:' + job!.id)?.status).toBe('resolved');
    expect(other.mergeApprovalRequired).toBe(true);
});

test.each(['exact', 'mismatched', 'active executor'] as const)('a closed major observes %s redo evidence without resending', async scenario => {
    const { a, store, job, pull, tracker, delivery, f, execute } = setup();
    const original = execute.getMockImplementation()!;
    execute.mockImplementation(async (bin, args, options) => {
        if (args[0] === 'pr' && args[1] === 'view' && args[2] === String(a.pr))
            return JSON.stringify({ closingIssuesReferences: [{ url: tracker.html_url }] });
        return original(bin, args, options);
    });
    const body = 'Closes #6\n- [x] <!-- rebase-check -->Rebase';
    Object.assign(pull, { body: scenario === 'mismatched' ? body + ' edited' : body });
    Object.assign(job!, { stage: 'merge', status: 'watching', head: BASE });
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job!.id };
    const id = redoBase(store, a.pr, BASE);
    store.putEffect({ id, target: a.url, work, attemptId: job!.id, operation: 'github-pr-body', authorization: 'office-harness',
        status: 'uncertain', createdAt: at, dispatchedAt: at, receipt: null, payload: {
            project: store.project.id, repository: REPOSITORY, pr: a.pr, issue: a.issue, adoption: a.id, sha: BASE,
            branch: a.majorBranch, bot: 'pin-courier', target: 'main', route: 'renovate-checkbox', args: checkboxArgs(REPOSITORY, a.pr, body),
        } } as EffectIntent);
    if (scenario === 'active executor') store.claimWork(work, 'executor', 'merge');
    await delivery.observe();
    expect(store.getEffect(id)?.status).toBe(scenario === 'exact' ? 'verified' : 'uncertain');
    if (scenario !== 'active executor') expect(job!.stop?.botRedo?.cause).toContain('closed without merge');
    expect(job!.mergeCommit).toBeUndefined();
    expect(a.majorSettlement).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
});

test.each(['blocked', 'refused'] as const)('an earlier %s handoff keeps its admission position when requalified', async status => {
    const { a, job, store, f, pull, tracker, execute, delivery, stores } = setup();
    a.status = status;
    pull.state = 'open';
    pull.head.sha = HEAD;
    Object.assign(pull, { body: 'Closes #6', draft: false });
    tracker.state = 'open';
    f.state.prs.push(pull);
    f.state.cards.push({ id: 'original-card', kind: 'Issue', number: a.issue, status: 'review' });
    const next = { ...a, id: 'later', pr: 12, issue: 7, url: `https://github.com/${REPOSITORY}/pull/12`,
        majorBranch: 'renovate/office-major-later', status: 'adopted' as const };
    const all = store.state.coordination!.adoptions!;
    all.unshift({ ...a, id: 'dependabot', bot: undefined, pr: 21, issue: 8, majorBranch: undefined });
    all.push(next);
    await adoptDependencyBot(store, execute, delivery.jobs, store.state.coordination!.pickup!, pinCourier,
        undefined, undefined, undefined, { delivery, stores });
    expect(a.status, a.detail).toBe('adopted');
    expect([a.majorAdmission!.order, next.majorAdmission!.order]).toEqual([1, 2]);
    expect(majorTurn(all, [job!], next.pr)).toBe(false);
    const saved = f.reopen();
    expect(saved.store.state.coordination!.adoptions![1].majorAdmission?.order).toBe(1);
    expect(majorTurn(saved.store.state.coordination!.adoptions!, saved.delivery.jobs, next.pr)).toBe(false);
});
