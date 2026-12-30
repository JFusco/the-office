import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { assessDeliveryAuthority } from '../../../../../server/delivery/harness/delivery-authority';
import { createFeature } from '../../../../../server/features/commands';
import { featureGate } from '../../../../../server/features/enrollment-gate';
import { officeCapacity } from '../../../../../server/office/projects';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { Engine } from '../../../../../server/scheduling/engine';
import { Scheduler } from '../../../../../server/scheduling/scheduler';
import { scheduledWork, type OfficeEntry } from '../../../../../server/scheduling/scheduled-work';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { jiraStore, ticket, decision } from '../../../jira-azure/parking/fixtures';
import { cleanupFakes, fakeGitHub, HEAD } from '../../support/fake-github';
import { checkOutcome } from './outcome';

beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-12-01T15:00:00Z')); });
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); cleanupFakes(); });

function queue() {
    const { store, engine, delivery, state, candidate } = fakeGitHub();
    const job = candidate();
    const coordinator = new Coordinator(store, engine, delivery.execute);
    const entry = { store, engine, coordinator, conversations: {} } as OfficeEntry;
    const project = () => {
        const items = scheduledWork(entry, new Map([[store.project.id, store]]), store.clock.now())
            .filter(item => item.work.id === job.id);
        return [{ store, items }];
    };
    return { store, job, project, engine, state };
}

test('01 two schedulers contest one step while the first dispatch is pending', async () => {
    const { store, job, project, state } = queue();
    const items = project(), step = items[0].items[0], owners: string[] = [];
    expect(step.eligibility.state).toBe('runnable');
    let release!: () => void;
    const wait = new Promise<void>(resolve => { release = resolve; });
    let dispatched!: () => void;
    const started = new Promise<void>(resolve => { dispatched = resolve; });
    step.execute = async () => {
        owners.push(currentAssignment()!.claim.id);
        dispatched();
        if (owners.length === 1) await wait;
    };
    const first = new Scheduler(officeCapacity(), store.clock).pump(items);
    // The scheduler reserves a slot, then reads checkout ownership before claiming.
    await Promise.race([started, first]);
    const [owner] = store.activeClaims();
    try {
        expect(owner.work.id).toBe(job.id);
        await new Scheduler(officeCapacity(), store.clock).pump(items);
        expect(store.activeClaims()).toEqual([owner]);
    } finally { release(); await first; }
    expect({ head: job.head, steps: job.steps, writes: state.mutations }).toEqual({ head: HEAD, steps: [], writes: [] });
    checkOutcome({ owners, remaining: store.activeClaims().length, timings: job.timing?.length },
        { owners: [owner.id], remaining: 0, timings: 1 }, 'owners', [owner.id, 'second']);
});

test('02 an expired pipeline lease taken by another owner prevents stage launch', async () => {
    const { store, clock } = jiraStore(), engine = new Engine(store), task = ticket();
    store.state.tickets = [task];
    const launch = vi.fn(async () => decision(''));
    const transition = vi.spyOn(engine.agents, 'transition').mockRejectedValue(new Error('Stopped by transition probe'));
    const persistedAttempts = store.db.prepare('SELECT id FROM attempts');
    engine.agents.stage = launch;
    expect(store.claim(engine.owner)).toBe(true);
    clock.advance(89999);
    expect(store.claim('replacement')).toBe(false);
    clock.advance(1);
    expect(store.claim('replacement')).toBe(true);
    await engine.run(task.key);
    // Scheduled GitHub claims have no TTL. A stale in-memory assignment also loses authority once interrupted.
    const q = queue();
    q.job.status = 'working';
    const claim = q.store.claimWork({ kind: 'delivery', projectId: q.store.project.id, id: q.job.id }, 'first', q.job.stage)!;
    const assess = () => withAssignment(claim, 'delivery', () => assessDeliveryAuthority(q.store, q.job));
    expect(assess().authorized).toBe(true);
    q.store.finishClaim(claim.id, 'interrupted');
    expect(assess().blockers).toContain('Exact running delivery scheduler claim is required');
    checkOutcome({ stale: assess().authorized, launches: launch.mock.calls.length, transitions: transition.mock.calls.length,
        attempts: task.attempt, persistedAttempts: persistedAttempts.all().length, head: task.commit, reclaimed: store.claim(engine.owner) },
        { stale: false, launches: 0, transitions: 0, attempts: 0, persistedAttempts: 0, head: HEAD, reclaimed: false }, 'launches', 1);

    store.release('replacement');
    await engine.run(task.key);
    expect(transition).toHaveBeenCalledOnce();
    expect(launch).not.toHaveBeenCalled();
    expect(persistedAttempts.all()).toHaveLength(1);
});

test('03 a changed feature revision withdraws approval after selection and before the claim', async () => {
    const { store, job, project, state } = queue();
    const feature = createFeature(store, { action: 'create', requestId: 'plan', title: 'Fixture', intent: 'Test approval' });
    delete feature.progression;
    feature.publication.push({ id: 'item', key: job.key, url: '', approvalId: 'approved', verified: true, queued: false, effects: [], fence: false });
    feature.approvals.push({ id: 'approved', featureRevision: feature.revision, digest: 'approved',
        manifest: { items: [{ id: 'item', key: job.key, predecessor: '' }] } } as typeof feature.approvals[number]);
    const selected = project(), step = selected[0].items[0], launch = vi.fn(async () => {});
    step.execute = launch;
    expect(step.eligibility.state).toBe('runnable');
    expect(step.claimEligible!()).toBe(true);
    feature.revision++;
    await new Scheduler(officeCapacity(), store.clock).pump(selected);
    expect(featureGate(store, job.key).reason).toContain('requires approval');
    expect({ head: job.head, steps: job.steps, writes: state.mutations }).toEqual({ head: HEAD, steps: [], writes: [] });
    expect(store.activeClaims()).toEqual([]);
    checkOutcome({ launches: launch.mock.calls.length, claims: job.timing?.length ?? 0, next: project()[0].items[0].eligibility.state },
        { launches: 0, claims: 0, next: 'waiting' }, 'launches', 1);
});

test('04 cancellation while queued prevents worker launch from both stale and fresh selections', async () => {
    const { store, engine, state, job, project } = queue();
    const capacity = officeCapacity(), scheduler = new Scheduler(capacity, store.clock);
    const launch = vi.spyOn(engine.agents, 'run').mockRejectedValue(new Error('Unexpected launch'));
    const waiting = project();
    expect(waiting[0].items[0].eligibility.state).toBe('runnable');
    capacity.lane = 'busy';
    await scheduler.pump(waiting);
    expect(job.status).toBe('queued');
    job.status = 'cancelled';
    store.save();
    capacity.lane = '';
    await scheduler.pump(waiting);
    const fresh = project();
    await scheduler.pump(fresh);
    expect(job.head).toBe(HEAD);
    expect(store.state.workLog ?? []).toEqual([]);
    checkOutcome({ status: String(job.status), next: fresh[0].items[0].eligibility.state, launches: launch.mock.calls.length,
        steps: job.steps.length, writes: state.mutations.length, owners: store.activeClaims().length },
        { status: 'cancelled', next: 'terminal', launches: 0, steps: 0, writes: 0, owners: 0 }, 'launches', 1);
});
