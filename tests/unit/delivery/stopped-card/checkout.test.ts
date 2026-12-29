import { afterEach, expect, test, vi } from 'vitest';
import { executeRequest } from '../../../../server/scheduling/requests';
import { admissionCursor } from '../../../../server/store/admission-journal';
import { SessionBridge } from '../../../../server/workers/session-bridge';
import type { Coordinator } from '../../../../server/scheduling/coordination';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { withAssignment } from '../../../../server/workers/assignment-context';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { checkoutFixture } from '../support/checkout-fixture';
import { cleanupFakes } from '../support/fake-github';

afterEach(cleanupFakes);

function stopped() {
    const f = checkoutFixture(true);
    const job = f.candidate({ status: 'blocked', stage: 'implement', detail: 'Writer needs a decision.',
        stop: { kind: 'unclassified', at: f.store.clock.now().toISOString() } });
    f.state.cards[0].status = 'review';
    f.inventory.refs.add(job.branch);
    const schedule = () => scheduleStoppedCards(f.store, f.delivery);
    return { ...f, job, schedule };
}

async function run(delivery: GitHubDelivery, afterClaim?: () => void, coordinator?: Coordinator) {
    const { store } = delivery;
    const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card')!;
    if (!coordinator) request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        afterClaim?.();
        await withAssignment(claim, 'delivery', () => coordinator
            ? executeRequest(store, delivery.engine, coordinator, request) : runStoppedCardRequest(delivery, request));
        if (!coordinator) request.status = 'completed';
    } catch (error) { request.status = 'blocked'; throw error; }
    finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test.each(['reserved', 'unavailable', 'uncertain', 'owned'])('the tick withholds a stopped card for %s ownership and rechecks on release', async reason => {
    const f = stopped();
    if (reason === 'reserved') f.reserve();
    else if (reason === 'unavailable') f.inventory.unavailable = true;
    else f.inventory.session = reason;
    await f.office.tick();
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
    expect(f.store.state.events.some(event => event.kind === 'checkout-held')).toBe(true);
    expect(f.job.detail).toBe('Writer needs a decision.');
    f.inventory.refs.delete('codex/5-private-investigation');
    f.inventory.unavailable = false;
    f.inventory.session = 'clear';
    f.inventory.refs.add('codex/55-other-ticket');
    await f.office.tick();
    expect(f.job.stoppedCard?.phase).toBe('pending');
    await run(f.delivery);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.comments[0].body).not.toMatch(/private|secret|codex\//);
    expect(f.inventory.refs.has(f.job.branch)).toBe(true);
});

test('an existing PR keeps its separate ownership rules', async () => {
    const f = stopped();
    Object.assign(f.job, { existingPR: true, pr: 123, prUrl: 'https://github.com/' + f.store.project.repository + '/pull/123' });
    f.reserve();
    await f.schedule();
    await run(f.delivery);
    expect(f.inventory.reads).toBe(0);
    expect(f.state.comments).toHaveLength(1);
});

test.each(['after-claim', 'final-preflight', 'between-writes'])('a reservation %s stops every unsent action', async when => {
    const f = stopped();
    await f.schedule();
    const before = f.inventory.reads;
    f.inventory.before = () => {
        if (when === 'final-preflight' && f.inventory.reads === before + 2 ||
            when === 'between-writes' && f.state.cards[0].status === 'block') f.reserve();
    };
    await run(f.delivery, () => { if (when === 'after-claim') f.reserve(); });
    const writes = structuredClone(f.state.mutations);
    expect(writes.map(m => m.method)).toEqual(when === 'between-writes' ? ['GRAPHQL'] : []);
    expect(f.state.comments).toEqual([]);
    expect(f.inventory.refs.size).toBe(2);
    await f.schedule();
    expect(f.store.state.coordination!.requests![0].status).toBe('completed');
    expect(f.state.mutations).toEqual(writes);
    if (when === 'between-writes') {
        expect(f.job.stoppedCard?.commentWithheld).toBe(true);
        expect(f.job.stoppedCard?.phase).toBe('commented');
        await expectGuardedReturn(f.delivery, f);
    }
});

async function expectGuardedReturn(delivery: GitHubDelivery, f: ReturnType<typeof stopped>) {
    const { store } = delivery, job = delivery.jobs.find(row => row.id === f.job.id)!;
    const request = store.state.coordination!.requests![0];
    const writes = f.state.mutations.length;
    job.status = 'queued';
    store.save();
    await scheduleStoppedCards(store, delivery);
    expect(request.status).toBe('completed');
    expect(f.state.mutations).toHaveLength(writes);
    f.inventory.before = () => {};
    f.inventory.refs.delete('codex/5-private-investigation');
    await scheduleStoppedCards(store, delivery);
    expect(request.status).toBe('queued');
    await run(delivery);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
    expect(f.state.comments).toEqual([]);
    expect(job.stoppedCard?.phase).toBe('released');
}

test.each(['session unavailable', 'session uncertain', 'expired session', 'Git failure'])(
    'a %s after Block delays the comment until ownership can be read', async failure => {
        const f = stopped();
        await f.schedule();
        f.inventory.before = () => {
            if (f.state.cards[0].status !== 'block') return;
            if (failure === 'Git failure') f.inventory.unavailable = true;
            else f.inventory.session = failure === 'expired session' ? 'expired' : failure.slice('session '.length);
        };
        await run(f.delivery);
        expect(f.state.mutations.map(m => m.method)).toEqual(['GRAPHQL']);
        expect(f.job.stoppedCard?.phase).toBe('moved');
        expect(f.job.stoppedCard?.commentWithheld).toBeUndefined();
        expect(f.state.comments).toEqual([]);
        await f.schedule();
        expect(f.store.state.coordination!.requests![0].status).toBe('completed');

        f.inventory.before = () => {};
        f.inventory.session = 'clear';
        f.inventory.unavailable = false;
        await f.schedule();
        await run(f.delivery);
        expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
        expect(f.state.comments).toHaveLength(1);
    });

test.each(['another owner', 'own writer via handler', 'own writer via request'])(
    'stopped-card checkout ownership uses the delivery job identity: %s', async subject => {
        const f = stopped(), bridge = new SessionBridge(() => [f.store]);
        bridge.current = {
            observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 45_000).toISOString(),
            complete: true, sources: [], sessions: [{
                id: 'finished-writer', provider: 'office', cwd: f.job.worktree, title: f.job.key,
                branch: f.job.branch, status: 'active', source: 'fixture', project: f.store.project.id,
                ticket: f.job.key, requestId: f.job.id,
            }],
        };
        vi.spyOn(bridge, 'refresh').mockResolvedValue(bridge.current);
        f.delivery.sessionBridge = f.office.sessionBridge = bridge;
        await f.schedule();
        expect(f.job.stoppedCard?.phase).toBe('pending');
        await run(f.delivery, () => {
            if (subject === 'another owner') bridge.current.sessions[0].requestId = 'other-delivery';
        }, subject === 'own writer via handler' ? undefined : f.office);
        const held = subject === 'another owner';
        expect(f.store.state.events.some(event => event.kind === 'checkout-held')).toBe(held);
        expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(held ? 0 : 1);
        expect(f.state.comments).toHaveLength(held ? 0 : 1);
    });

test.each([true, false])('a card return is queued only if the job survives its checkout read (cancelled: %s)', async cancelled => {
    const f = stopped();
    await f.schedule();
    await run(f.delivery);
    expect(f.job.stoppedCard?.phase).toBe('commented');
    const request = f.store.state.coordination!.requests![0];
    expect(request.status).toBe('completed');
    const cursor = admissionCursor(f.store.db), writes = structuredClone(f.state.mutations);
    f.job.status = 'queued';
    f.inventory.before = () => { if (cancelled) f.job.status = 'cancelled'; };

    await f.schedule();

    expect(request.status).toBe(cancelled ? 'completed' : 'queued');
    expect(f.store.state.coordination!.requests).toEqual([request]);
    expect(admissionCursor(f.store.db)).toEqual(cursor);
    expect(f.state.mutations).toEqual(writes);
    if (!cancelled) {
        await run(f.delivery);
        expect(f.state.cards[0].status).toBe('review');
    }
});

test.each(['block', 'comment'])('a lost %s response is read under its original intent across restart without another write', async operation => {
    const f = stopped();
    await f.schedule();
    f.state.loseResponse = (_, args) => operation === 'block' ? args[1] === 'graphql' : args.includes('POST');
    await expect(run(f.delivery)).rejects.toThrow();
    const id = 'harness:' + f.job.id + ':stopped-card:' + f.job.stoppedCard!.id + ':' + operation;
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    f.state.loseResponse = () => false;
    const writes = structuredClone(f.state.mutations);
    f.reserve();
    await f.schedule();
    const { store, delivery } = f.reopen();
    delivery.execute = f.execute;
    delivery.sessionBridge = f.bridge;
    expect(store.state.coordination!.requests![0].status).toBe('queued');
    await run(delivery);
    expect(store.getEffect(id)?.status).toBe('verified');
    for (let n = 0; n < 3; ++n) await scheduleStoppedCards(store, delivery);
    expect(f.state.mutations).toEqual(writes);
    if (operation === 'block') {
        const job = delivery.jobs.find(row => row.id === f.job.id)!;
        expect(job.stoppedCard).toMatchObject({ phase: 'commented', commentWithheld: true });
        await expectGuardedReturn(delivery, f);
    } else {
        f.inventory.refs.delete('codex/5-private-investigation');
        await scheduleStoppedCards(store, delivery);
        expect(store.state.coordination!.requests![0].status).toBe('completed');
        expect(f.state.mutations).toEqual(writes);
    }
    expect(f.state.comments).toHaveLength(operation === 'block' ? 0 : 1);
    expect(f.state.calls.some(c => /git (worktree remove|reset|branch -D)/.test(c))).toBe(false);
});
