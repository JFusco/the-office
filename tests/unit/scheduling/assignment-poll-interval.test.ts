import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { Engine } from '../../../server/scheduling/engine';
import { Coordinator, coordination } from '../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../server/delivery/pipeline/github-delivery';
import { savePickup } from '../../../server/delivery/intake/pickup';
import { BACKLOG_PROMOTION } from '../../../server/delivery/intake/backlog-promotion-ledger';
import { IDLE_POLL_INTERVAL_MS, POLL_INTERVAL_MS, idleForPolling, nextPollDelay, type PollFacts } from '../../../server/scheduling/assignment-poll-interval';
import { nothingInFlight } from '../../../server/scheduling/nothing-in-flight';
import type { AssignedIssue, AssignmentReview, EffectIntent, TicketJob } from '../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => { vi.restoreAllMocks(); cleanup.splice(0).forEach(fn => fn()); });
const READ = '2026-12-13T12:00:00.000Z', BEFORE = '2026-12-13T11:59:00.000Z', AFTER = '2026-12-13T12:00:05.000Z';

function saved() {
    const c = coordination();
    c.enabled = true;
    c.listener.lastCheckedAt = READ;
    return { github: { status: 'idle', observedAt: READ, error: '', issues: [], prs: [], runs: [] }, coordination: c, tickets: [], maintenance: undefined } as any as PollFacts['state'];
}
function facts(state = saved(), over: Partial<PollFacts> = {}): PollFacts {
    return { state, pickup: { enabled: true, status: 'Ready' }, handsOff: true, held: () => false,
        underWay: { adoption: () => false, alert: () => false }, intakeWritePending: false, promotionUnread: false, cleanupDue: () => false, ...over };
}
const job = (status: TicketJob['status'], key = 'GH-1') => ({ id: key + status, key, status } as TicketJob);
const review = (status: AssignmentReview['status'], key = 'GH-1') => ({ id: key + status, key, status } as AssignmentReview);
const card = (key: string, extra: Partial<AssignedIssue> = {}) => ({ key, status: 'open', pickupStatus: 'Ready', ...extra } as AssignedIssue);
const idle = (state: PollFacts['state'], over: Partial<PollFacts> = {}) => idleForPolling(facts(state, over));

test('an empty GitHub project is idle; the refresh rule is its first condition', () => {
    expect(idle(saved())).toBe(true);
    const open = saved(); open.github!.prs = [{ number: 9, state: 'open' } as any];
    expect(nothingInFlight(open)).toBe(false);
    expect(idle(open)).toBe(false);
    const closed = saved(); closed.github!.prs = [{ number: 9, state: 'closed' } as any];
    expect(idle(closed)).toBe(true);
});

test.each(['queued', 'working', 'blocked', 'interrupted'] as const)('an unfinished %s job (a park or stopped work included) keeps 60 s', status => {
    const state = saved(); state.coordination!.jobs = [job(status)];
    expect(nothingInFlight(state)).toBe(false);
    expect(idle(state)).toBe(false);
});

test.each(['completed', 'cancelled'] as const)('a %s job leaves the project idle', status => {
    const state = saved(); state.coordination!.jobs = [job(status)];
    expect(idle(state)).toBe(true);
});

test.each([
    ['queued', false], ['working', false], ['blocked', false], ['interrupted', false],
    ['held', true], ['ready', true], ['owned', true], ['cancelled', true],
] as const)('the latest intake review %s: idle %s', (status, expected) => {
    const state = saved(); state.coordination!.listener.reviews = [review(status)];
    expect(idle(state)).toBe(expected);
});

test('an earlier blocked review a later one superseded is history', () => {
    const state = saved(); state.coordination!.listener.reviews = [review('blocked'), review('cancelled')];
    expect(idle(state)).toBe(true);
});

test('the legacy route keeps 60 s for an orphaned Ready review whose card is still eligible', () => {
    const state = saved(), c = state.coordination!;
    c.listener.reviews = [review('ready')];
    c.listener.assigned = [card('GH-1')];
    expect(idle(state, { handsOff: false })).toBe(false);
    c.jobs = [job('completed')];
    expect(idle(state, { handsOff: false })).toBe(true);
    c.jobs = [];
    c.listener.assigned = [card('GH-1', { pickupStatus: 'Backlog' })];
    expect(idle(state, { handsOff: false })).toBe(true);
    c.listener.assigned = [card('GH-1')];
    expect(idle(state, { handsOff: true })).toBe(true);
    c.triage = { enabled: true, generation: 1, assignee: 'JFusco' } as any;
    expect(idle(state, { handsOff: false })).toBe(true);
});

test('a Ready card credited to a verified promotion waits for its handoff unless held or owned', () => {
    const state = saved(), c = state.coordination!;
    c.listener.assigned = [card('GH-1', { observedBacklogPromotion: BACKLOG_PROMOTION + 'x' })];
    expect(idle(state)).toBe(false);
    expect(idle(state, { held: () => true })).toBe(true);
    c.jobs = [job('completed')];
    expect(idle(state)).toBe(true);
    expect(idle(saved(), { promotionUnread: true })).toBe(false);
    expect(idle(saved(), { intakeWritePending: true })).toBe(false);
});

test('bot adoption: under way or settled since the last read without a job keeps 60 s', () => {
    const state = saved(), c = state.coordination!;
    c.adoptions = [{ id: 'a', pr: 7, issue: 8, status: 'adopted', at: BEFORE } as any];
    expect(idle(state)).toBe(true);
    expect(idle(state, { underWay: { adoption: () => true, alert: () => false } })).toBe(false);
    c.adoptions[0].at = AFTER;
    expect(idle(state)).toBe(false);
    c.jobs = [job('completed', 'GH-8')];
    expect(idle(state)).toBe(true);
    c.jobs = [];
    c.adoptions[0].status = 'withdrawn';
    expect(idle(state)).toBe(true);
});

test.each([
    [{ status: 'tracking' }, false], [{ status: 'blocked' }, false], [{ status: 'tracked' }, false],
    [{ status: 'tracked', covered: {} }, true], [{ status: 'resolved' }, true],
] as const)('alert record %o: idle %s', (record, expected) => {
    const state = saved();
    state.coordination!.alertIssues = [{ id: 'r', alert: 1, package: 'p', issue: 3, detail: '', at: BEFORE, ...record } as any];
    expect(idle(state)).toBe(expected);
    // The alert step runs only with background authority on a hands-off project.
    expect(idle(state, { handsOff: false })).toBe(true);
});

test('a tracked alert whose issue has a job is settled; an alert attempt under way is not', () => {
    const state = saved(), c = state.coordination!;
    c.alertIssues = [{ id: 'r', alert: 1, package: 'p', issue: 3, status: 'tracked', detail: '', at: BEFORE } as any];
    c.jobs = [job('completed', 'GH-3')];
    expect(idle(state)).toBe(true);
    expect(idle(state, { underWay: { adoption: () => false, alert: () => true } })).toBe(false);
});

test('a candidate cleanup the poll retries keeps 60 s on a hands-off project with background authority', () => {
    const state = saved();
    expect(idle(state, { cleanupDue: () => true })).toBe(true);
    state.coordination!.jobs = [job('completed')];
    expect(idle(state, { cleanupDue: () => true })).toBe(false);
    expect(idle(state, { cleanupDue: () => true, handsOff: false })).toBe(true);
});

test('runtime-only triage with nothing in motion is idle, and its dormant records do not hold the interval', () => {
    const state = saved(), c = state.coordination!;
    c.triage = { enabled: true, generation: 1, assignee: 'JFusco' } as any;
    c.backgroundActivatedAt = null;
    expect(idle(state)).toBe(true);
    c.adoptions = [{ id: 'a', pr: 7, issue: 8, status: 'adopting', at: BEFORE } as any];
    expect(idle(state, { underWay: { adoption: () => true, alert: () => false }, cleanupDue: () => true })).toBe(true);
});

test('an outstanding Brain repair-assignment follow-up keeps 60 s', () => {
    const state = saved();
    const run = { status: 'reconciled', blockerFollowup: { status: 'blocked', assignment: { id: 'e', lane: 'Ready' }, detail: '' } };
    state.maintenance = { runs: [run] } as any;
    expect(idle(state)).toBe(false);
    run.blockerFollowup.status = 'completed';
    expect(idle(state)).toBe(true);
});

function store(project = 'brain') {
    const root = mkdtempSync(join(tmpdir(), 'office-poll-interval-'));
    const s = new Store(':memory:', projectById(project), root);
    cleanup.push(() => { try { s.close(); } catch { /* closed by the test */ } rmSync(root, { recursive: true, force: true }); });
    s.state.coordination = coordination();
    s.state.coordination.enabled = true;
    s.state.coordination.listener.lastCheckedAt = READ;
    s.state.github = { status: 'idle', observedAt: READ, error: '', issues: [], prs: [], runs: [] } as any;
    return s;
}
function effect(s: Store, id: string, operation: string, status: EffectIntent['status'], extra: Partial<EffectIntent> = {}) {
    s.putEffect({ id, work: { projectId: s.project.id, kind: 'issue', id: '4' }, attemptId: id, operation, target: 't', authorization: 'office-harness',
        payload: {}, expectedState: {}, status, createdAt: BEFORE, dispatchedAt: status === 'prepared' ? '' : BEFORE, verifiedAt: '', receipt: null, error: '', elapsedMs: null, ...extra });
}

test('only a completed GitHub poll on an idle project waits 120 s; failed, held and Jira/Azure polls keep 60 s', () => {
    const s = store();
    expect(nextPollDelay(s, 'completed')).toBe(IDLE_POLL_INTERVAL_MS);
    expect(nextPollDelay(s, 'failed')).toBe(POLL_INTERVAL_MS);
    expect(nextPollDelay(s, 'held')).toBe(POLL_INTERVAL_MS);
    expect(nextPollDelay(store('cec'), 'completed')).toBe(POLL_INTERVAL_MS);
});

test('Effects the poll reconciles keep 60 s; other unsettled Effects do not', () => {
    const promotion = BACKLOG_PROMOTION + 'brain:JFusco/brain:GH-4';
    for (const status of ['prepared', 'dispatching', 'uncertain'] as const) {
        const s = store();
        effect(s, promotion, 'github-project-status', status);
        expect(nextPollDelay(s, 'completed')).toBe(POLL_INTERVAL_MS);
    }
    const verified = (at: string) => { const s = store(); effect(s, promotion, 'github-project-status', 'verified', { verifiedAt: at }); return nextPollDelay(s, 'completed'); };
    expect(verified(BEFORE)).toBe(IDLE_POLL_INTERVAL_MS);
    expect(verified(AFTER)).toBe(POLL_INTERVAL_MS);
    const assign = (id: string, status: EffectIntent['status']) => { const s = store(); effect(s, id, 'github-issue-assign', status); return nextPollDelay(s, 'completed'); };
    expect(assign('assign-unowned:JFusco/brain:4', 'uncertain')).toBe(POLL_INTERVAL_MS);
    expect(assign('assign-unowned:JFusco/brain:4', 'prepared')).toBe(IDLE_POLL_INTERVAL_MS);
    expect(assign(`assign-unowned:JFusco/brain:4:${promotion}:triage:1:${'a'.repeat(64)}`, 'prepared')).toBe(POLL_INTERVAL_MS);
    expect(assign('assign-unowned:JFusco/brain:4', 'rejected')).toBe(IDLE_POLL_INTERVAL_MS);
    for (const operation of ['github-issue-comment', 'board-field', 'maintenance-completion-slack']) {
        const s = store();
        effect(s, 'unrelated', operation, 'uncertain');
        expect(nextPollDelay(s, 'completed')).toBe(IDLE_POLL_INTERVAL_MS);
    }
    const s = store();
    s.state.coordination!.adoptions = [{ id: 'adoption-1', pr: 7, issue: 8, status: 'refused', at: BEFORE } as any];
    effect(s, 'pr-body', 'github-pr-body', 'uncertain', { attemptId: 'adoption-1' });
    expect(nextPollDelay(s, 'completed')).toBe(POLL_INTERVAL_MS);
});

test('a rule that cannot be read keeps 60 s', () => {
    const s = store();
    s.close();
    expect(nextPollDelay(s, 'completed')).toBe(POLL_INTERVAL_MS);
});

function coordinator() {
    const s = store();
    const c = new Coordinator(s, new Engine(s), async (program: string, args: string[]) => { throw new Error(`unexpected ${program} ${args.join(' ')}`); });
    c.activate(new Date(READ));
    // Runtime-only triage: the poll reads assignments and runs no background reads, so no provider is needed.
    c.state.triage = { enabled: false, generation: 1, assignee: 'JFusco' } as any;
    c.state.backgroundActivatedAt = null;
    vi.spyOn(GitHubDelivery.prototype, 'observe').mockResolvedValue(undefined);
    vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockResolvedValue(undefined);
    let now = Date.parse(AFTER);
    s.clock = { now: () => new Date(now), monotonic: () => now };
    return { s, c, at: (ms: number) => { now = ms; } };
}

test('the poll sets the next check 120 s out on an idle project, 60 s otherwise and after a failure', async () => {
    const { s, c } = coordinator(), end = Date.parse(AFTER);
    c.readAssignments = async () => [];
    await c.poll(new Date(end));
    expect(c.state.listener.error).toBe('');
    expect(c.state.listener.nextCheckAt).toBe(new Date(end + IDLE_POLL_INTERVAL_MS).toISOString());
    s.state.github!.prs = [{ number: 9, state: 'open' } as any];
    await c.poll(new Date(end));
    expect(c.state.listener.nextCheckAt).toBe(new Date(end + POLL_INTERVAL_MS).toISOString());
    s.state.github!.prs = [];
    c.readAssignments = async () => { throw new Error('read failed'); };
    await c.poll(new Date(end));
    expect(c.state.listener.error).toContain('read failed');
    expect(c.state.listener.nextCheckAt).toBe(new Date(end + POLL_INTERVAL_MS).toISOString());
});

test('a pickup change made while a poll runs still forces the next poll, which the next tick enqueues', async () => {
    for (const entry of ['', '2026-12-13T12:00:00.000Z']) {
        const { c } = coordinator();
        c.state.listener.nextCheckAt = entry;
        let release!: () => void;
        c.readAssignments = () => new Promise(resolve => { release = () => resolve([]); });
        const running = c.poll(new Date(AFTER));
        await vi.waitFor(() => expect(release).toBeDefined());
        expect(c.state.listener.nextCheckAt).not.toBe('');
        savePickup(c.store, { enabled: true, status: 'Ready' });
        expect(c.state.listener.nextCheckAt).toBe('');
        release();
        await running;
        expect(c.state.listener.nextCheckAt).toBe('');
        await c.tick(new Date(AFTER));
        expect(c.state.requests!.filter(request => request.action === 'poll' && request.status === 'queued')).toHaveLength(1);
    }
});

test('a Jira/Azure settings change during a poll keeps the 60 s next check it had before', async () => {
    const s = store('cec');
    const c = new Coordinator(s, new Engine(s), async (program: string, args: string[]) => { throw new Error(`unexpected ${program} ${args.join(' ')}`); });
    c.activate(new Date(READ));
    const end = Date.parse(AFTER);
    s.clock = { now: () => new Date(end), monotonic: () => end };
    let release!: () => void;
    c.readAssignments = () => new Promise(resolve => { release = () => resolve([]); });
    const running = c.poll(new Date(AFTER));
    await vi.waitFor(() => expect(release).toBeDefined());
    c.state.listener.nextCheckAt = '';
    release();
    await running;
    expect(c.state.listener.nextCheckAt).toBe(new Date(end + POLL_INTERVAL_MS).toISOString());
});

test('after an idle poll, a pickup change clears the 120 s wait and the next tick polls', async () => {
    const { c } = coordinator();
    c.readAssignments = async () => [];
    await c.poll(new Date(AFTER));
    await c.tick(new Date(Date.parse(AFTER) + 30_000));
    expect(c.state.requests!.filter(request => request.action === 'poll')).toHaveLength(0);
    savePickup(c.store, { enabled: true, status: 'Ready' });
    await c.tick(new Date(Date.parse(AFTER) + 30_000));
    expect(c.state.requests!.filter(request => request.action === 'poll')).toHaveLength(1);
});
