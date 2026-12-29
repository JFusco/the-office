import { afterEach, expect, test, vi } from 'vitest';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../../support/fake-github';
import { settleMajors, verifyMajorTurn } from '../../../../../server/delivery/intake/dependency-bots/settle-major';
import { admitMajor, majorTurn } from '../../../../../server/delivery/intake/dependency-bots/major-lane';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../../server/delivery/intake/dependency-bots/pin-courier';
import type { DependabotAdoption, EffectIntent, TicketJob } from '../../../../../src/shared';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });
const at = '2026-12-20T12:00:00Z', repo = { full_name: REPOSITORY };
const bot = { login: 'pin-courier[bot]', id: 351979519 };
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
    f.state.cards = [];
    Object.assign(f.state.issue, { title: '', body: '', assignees: [] });
    for (const number of [12, 11]) f.state.prs.push({ number, html_url: `https://github.com/${REPOSITORY}/pull/${number}`, state: 'open',
        draft: false, user: bot, title: 'chore(deps): upgrade', body: '', head: { sha: HEAD, ref: 'renovate/office-major-' + number, repo },
        base: { ref: 'main', sha: BASE, repo } });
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
    c.time = { enabled: true, githubField: true, entries: [day] } as typeof c.time;
    c.notices = { entries: [notice] } as typeof c.notices;
    await read();
    expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('declined');
    const saved = f.reopen().store.state.coordination!;
    expect(saved.time?.entries).toEqual([day]);
    expect(saved.notices?.entries).toEqual([notice]);
});
