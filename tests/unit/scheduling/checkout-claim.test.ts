import { afterEach, expect, test, vi } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { DeploymentFence } from '../../../server/office/deployment-fence';
import { admissionCursor } from '../../../server/store/admission-journal';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { officeCapacity } from '../../../server/office/projects';
import { Conversations } from '../../../server/conversations/conversations';
import { cleanupFakes } from '../delivery/support/fake-github';
import { checkoutFixture } from '../delivery/support/checkout-fixture';

afterEach(cleanupFakes);

function queuedWriter(projectId?: string) {
    const f = checkoutFixture(), { office, store, engine } = f;
    if (projectId) store.project.id = projectId;
    const job = f.candidate({ stage: 'implement', status: 'queued' });
    const entry = { store, engine, conversations: new Conversations(store, engine, store.dataRoot), coordinator: office };
    const queue = () => ({ store, items: scheduledWork(entry, office.dependencyStores(), store.clock.now()).filter(row => row.work.kind === 'delivery') });
    const execution = vi.spyOn(office, 'pump').mockResolvedValue();
    return { ...f, job, queue, execution };
}

function pendingRead(inventory: ReturnType<typeof checkoutFixture>['inventory']) {
    let entered!: () => void, release!: () => void;
    const started = new Promise<void>(resolve => { entered = resolve; });
    const held = new Promise<void>(resolve => { release = resolve; });
    inventory.before = () => { entered(); return held; };
    return { started, release };
}

test.each([1, 2])('a deployment fence taken during the checkout read prevents a claim with capacity %s', async limit => {
    const f = queuedWriter(), capacity = officeCapacity(limit);
    const db = new DatabaseSync(':memory:'), fence = new DeploymentFence(db);
    try {
        const scheduler = new Scheduler(capacity, f.store.clock, 'delivery', () => fence.held());
        const read = pendingRead(f.inventory), cursor = admissionCursor(f.store.db);
        const claim = vi.spyOn(f.store, 'claimWork');
        const pumping = scheduler.pump([f.queue()]);
        await read.started;
        const token = 'checkout-test-deployment';
        fence.acquire(token, 'synthetic release');
        read.release();
        await pumping;

        expect(claim).not.toHaveBeenCalled();
        expect(f.execution).not.toHaveBeenCalled();
        expect(admissionCursor(f.store.db)).toEqual(cursor);
        expect(f.job.timing ?? []).toEqual([]);
        expect(capacity.lane).toBe('');
        expect(capacity.slots.size).toBe(0);

        fence.release(token);
        await scheduler.pump([f.queue()]);
        expect(claim).toHaveBeenCalledOnce();
        expect(f.execution).toHaveBeenCalledOnce();
    } finally { db.close(); }
});

test('a checkout refusal lets another project claim on the next pump before the wait expires', async () => {
    const first = queuedWriter(), second = queuedWriter('brain');
    const now = Date.now();
    let time = now;
    const clock = { now: () => new Date(time), monotonic: () => time };
    first.store.clock = second.store.clock = clock;
    const scheduler = new Scheduler(officeCapacity(2), clock);
    expect(second.queue().items[0].eligibility.state).toBe('runnable');
    first.reserve();

    await scheduler.pump([first.queue(), second.queue()]);
    expect(first.execution).not.toHaveBeenCalled();
    expect(second.execution).not.toHaveBeenCalled();
    time += 2_000;
    expect(first.queue().items[0].eligibility).toMatchObject({
        state: 'waiting', nextCheckAt: new Date(now + 10_000).toISOString(),
    });

    await scheduler.pump([first.queue(), second.queue()]);
    expect(first.execution).not.toHaveBeenCalled();
    expect(second.execution).toHaveBeenCalledOnce();
});

test.each([false, true])('slow refused checkouts yield to the other class, exclusive checkout=%s', async exclusive => {
    const first = queuedWriter(), second = queuedWriter('brain');
    first.delivery.enqueue('GH-6', 0, 'Ready', { kind: 'pickup', reference: 'fixture:GH-6:Ready' });
    const other = first.delivery.jobs.at(-1)!;
    Object.assign(other, { branch: 'codex/6-second-writer', worktree: first.job.worktree + '-second' });
    let time = Date.now();
    const clock = { now: () => new Date(time), monotonic: () => time };
    first.store.clock = second.store.clock = clock;
    first.inventory.unavailable = true;
    first.inventory.before = () => { time += 11_000; };
    const capacity = officeCapacity(3), scheduler = new Scheduler(capacity, clock);
    const claim = vi.spyOn(first.store, 'claimWork');
    const run = async () => {
        const a = first.queue(), b = second.queue();
        // Keep a fresh runnable item of the other class available on every tick.
        if (exclusive) for (const item of a.items) delete item.slot;
        else delete b.items[0].slot;
        await scheduler.pump([a, b]);
    };
    if (!exclusive) {
        for (let i = 0; i < 3; i++) await run();
        expect(second.execution).toHaveBeenCalledTimes(3);
        second.execution.mockClear();
    }
    for (let i = 1; i <= 3; i++) {
        await run();
        expect(first.inventory.reads).toBe(i);
        await run();
        expect(second.execution).toHaveBeenCalledTimes(i);
    }
    expect(claim).not.toHaveBeenCalled();
    expect(first.execution).not.toHaveBeenCalled();
    expect(capacity.slots.size).toBe(0);
    expect(first.store.db.prepare('SELECT * FROM queue_timings').all()).toEqual([]);
});

test.each([1, 2])('slow checkout refusals rotate to another project with capacity %s', async limit => {
    const first = queuedWriter(), second = queuedWriter('brain');
    first.delivery.enqueue('GH-6', 0, 'Ready', { kind: 'pickup', reference: 'fixture:GH-6:Ready' });
    const other = first.delivery.jobs.at(-1)!;
    Object.assign(other, { branch: 'codex/6-second-writer', worktree: first.job.worktree + '-second' });
    let time = Date.now();
    const clock = { now: () => new Date(time), monotonic: () => time };
    first.store.clock = second.store.clock = clock;
    first.inventory.unavailable = true;
    first.inventory.before = () => { time += 11_000; };
    const scheduler = new Scheduler(officeCapacity(limit), clock);
    const claim = vi.spyOn(first.store, 'claimWork');

    const firstQueue = first.queue();
    expect(firstQueue.items.map(item => item.eligibility)).toEqual([
        expect.objectContaining({ state: 'runnable' }), expect.objectContaining({ state: 'runnable' }),
    ]);
    await scheduler.pump([firstQueue, second.queue()]);
    expect(first.inventory.reads).toBe(1);
    await scheduler.pump([first.queue(), second.queue()]);
    expect(second.execution).toHaveBeenCalledOnce();
    expect(second.job.timing).toHaveLength(1);
    await scheduler.pump([first.queue(), second.queue()]);
    expect(first.inventory.reads).toBe(2);
    expect(first.queue().items.map(item => item.eligibility.state)).toEqual(['runnable', 'waiting']);
    expect(claim).not.toHaveBeenCalled();
    expect(first.execution).not.toHaveBeenCalled();
    expect(first.job.timing ?? []).toEqual([]);
    expect(other.timing ?? []).toEqual([]);
    expect(first.store.db.prepare('SELECT * FROM queue_timings').all()).toEqual([]);
});

test('a prerequisite that becomes invalid during the checkout read prevents the reserved writer claim', async () => {
    const f = queuedWriter(), capacity = officeCapacity(2);
    const scheduler = new Scheduler(capacity);
    const read = pendingRead(f.inventory), claim = vi.spyOn(f.store, 'claimWork');
    const pumping = scheduler.pump([f.queue()]);
    await read.started;
    f.job.prerequisites = [{
        target: { projectId: f.store.project.id, kind: 'delivery', id: 'missing' },
        condition: 'job-completed', evidence: 'Required delivery', observedAt: f.store.clock.now().toISOString(),
    }];
    expect(f.queue().items[0].eligibility).toMatchObject({ state: 'blocked', cause: 'dependency' });
    read.release();
    await pumping;

    expect(claim).not.toHaveBeenCalled();
    expect(f.execution).not.toHaveBeenCalled();
    expect(f.job.timing ?? []).toEqual([]);
    expect(capacity.slots.size).toBe(0);

    f.office.state.jobs!.push({ ...f.job, id: 'missing', key: 'GH-6', status: 'completed', prerequisites: [] });
    expect(f.queue().items[0].eligibility.state).toBe('runnable');
    await scheduler.pump([f.queue()]);
    expect(claim).toHaveBeenCalledOnce();
    expect(f.execution).toHaveBeenCalledOnce();
});

test.each(['registered', 'unavailable', 'ambiguous'])('the real scheduler declines a %s checkout before acquiring a writer claim', async reason => {
    const f = checkoutFixture(), { office, store, engine } = f;
    const job = f.candidate({ stage: 'implement', status: 'queued' });
    f.inventory.refs.add(job.branch);
    const entry = { store, engine, conversations: new Conversations(store, engine, store.dataRoot), coordinator: office };
    const queue = () => scheduledWork(entry, office.dependencyStores()).filter(row => row.work.id === job.id);
    const capacity = officeCapacity(), scheduler = new Scheduler(capacity);
    let now = Date.now();
    store.clock = { now: () => new Date(now), monotonic: () => now };
    const pump = vi.spyOn(office, 'pump').mockResolvedValue();
    const claim = vi.spyOn(store, 'claimWork');
    const selected = queue();
    expect(selected[0].eligibility.state).toBe('runnable');
    if (reason === 'registered') f.reserve();
    if (reason === 'unavailable') f.inventory.unavailable = true;
    if (reason === 'ambiguous') f.inventory.session = 'uncertain';
    await scheduler.pump([{ store, items: selected }]);
    expect(claim).not.toHaveBeenCalled();
    expect(pump).not.toHaveBeenCalled();
    expect(capacity.lane).toBe('');
    expect(queue()[0].eligibility.state).toBe('waiting');
    expect(job.status).toBe('queued');
    f.inventory.unavailable = false;
    f.inventory.session = 'clear';
    f.inventory.refs.delete('codex/5-private-investigation');
    now += 10_000;
    await scheduler.pump([{ store, items: queue() }]);
    expect(claim).toHaveBeenCalledOnce();
    expect(pump).toHaveBeenCalledOnce();
    expect(f.state.mutations).toEqual([]);
});

test('a changed job during the checkout read cannot inherit the reserved slot', async () => {
    const f = checkoutFixture(), { office, store, engine } = f;
    const job = f.candidate({ stage: 'implement', status: 'queued' });
    const entry = { store, engine, conversations: new Conversations(store, engine, store.dataRoot), coordinator: office };
    const scheduler = new Scheduler(officeCapacity(2));
    const claim = vi.spyOn(store, 'claimWork');
    f.inventory.before = () => { job.status = 'cancelled'; };
    await scheduler.pump([{ store, items: scheduledWork(entry, office.dependencyStores()).filter(row => row.work.id === job.id) }]);
    expect(claim).not.toHaveBeenCalled();
    expect(job.status).toBe('cancelled');
});
