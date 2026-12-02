import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { officeCapacity } from '../../../../../server/office/projects';
import { Offices } from '../../../../../server/scheduling/offices';
import { scheduledWork, type OfficeEntry } from '../../../../../server/scheduling/scheduled-work';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { STARTUP_WAIT_REASON } from '../../../../../server/scheduling/inventory-startup-wait';
import { initializeLanes } from '../../../../fixtures/scheduler';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';
import type { RepairWait } from '../../../../../src/shared';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });
type Fixture = Awaited<ReturnType<typeof originalOwnershipStop>>;

function entry({ x }: Fixture) {
    return { store: x.store, engine: x.engine, coordinator: x.coordinator, conversations: {} } as OfficeEntry;
}

/** The real pump and delivery scheduler operate on this job. Other desk queues are empty. */
async function pump(f: Fixture) {
    const office = Object.create(Offices.prototype) as Offices;
    office.capacity = officeCapacity();
    initializeLanes(office);
    const e = entry(f);
    office.entries = new Map([[e.store.project.id, e as ReturnType<Offices['get']>]]);
    office.projection = (project, lane) => lane === 'delivery'
        ? scheduledWork(project, new Map([[e.store.project.id, e.store]])).filter(item =>
            item.work.id === f.x.job().id || item.work.id === f.cardRequest().id) : [];
    await office.pump();
}

test('the unfenced pump preserves a competing claim that arrived since the last IT poll', async () => {
    const f = await originalOwnershipStop(), { x } = f;
    const old = structuredClone(x.job());
    expect((await f.resume()).status).toBe('completed');
    scheduleStoppedCards(x.store);
    const foreign = enqueueRequest(x.store, 'reconcile-review', old.key, 'competing');
    foreign.status = 'working';
    const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: foreign.id }, 'other-owner', foreign.action)!;
    x.store.save();
    const writes = x.f.state.mutations.length;
    await pump(f);
    expect(x.store.activeClaims()).toContainEqual(claim);
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
    expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
    x.store.finishClaim(claim.id, 'completed');
    foreign.status = 'completed';
    x.store.save();
    x.reopen();
    await pump(f);
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.job().status).toBe('blocked');
});

test.each(['known worker', 'unresolved subject'] as const)('restart preserves the competing claim decision, %s', async subject => {
    const f = await originalOwnershipStop(), { x } = f;
    const old = structuredClone(x.job());
    expect((await f.resume()).status).toBe('completed');
    scheduleStoppedCards(x.store);
    const foreign = enqueueRequest(x.store, 'reconcile-review', old.key, subject === 'known worker' ? x.prior[0].id : 'competing');
    foreign.status = 'working';
    const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: foreign.id }, 'other-owner', foreign.action)!;
    x.store.save();
    const writes = x.f.state.mutations.length;
    x.reopen();
    x.store.recover();
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
    expect(x.store.state.coordination!.requests!.find(r => r.id === foreign.id)?.status).toBe('interrupted');
    expect(x.store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(claim.id)?.status).toBe('interrupted');
    await pump(f);
    expect(x.job().status).toBe('blocked');
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test('queued time reconciliation leaves the same-ticket return and writer eligible', async () => {
    const { x, resume, expectOneReturnAndWriter } = await originalOwnershipStop();
    expect((await resume()).status).toBe('completed');
    const accounting = enqueueRequest(x.store, 'reconcile-time', x.job().key);
    await expectOneReturnAndWriter();
    expect(accounting).toMatchObject({ status: 'queued', lane: 'operations' });
});

test('restart interrupts same-ticket accounting and preserves the admitted delivery', async () => {
    const { x, resume, expectOneReturnAndWriter } = await originalOwnershipStop();
    const admission = await resume();
    expect(admission.status).toBe('completed');
    const accounting = enqueueRequest(x.store, 'reconcile-time', x.job().key);
    accounting.status = 'working';
    const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: accounting.id },
        'accounting', accounting.action, accounting.lane)!;
    x.store.save();
    x.reopen();
    x.store.recover();
    x.reopen();
    expect(x.store.state.coordination!.requests!.find(r => r.id === accounting.id)?.status).toBe('interrupted');
    expect(x.store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(claim.id)?.status).toBe('interrupted');
    expect(x.job().status).toBe('queued');
    expect(x.job().baseBoardPreflight!.blockedContinuation!.refusal).toBeUndefined();
    expect(x.store.state.coordination!.requests!.find(r => r.id === admission.id)!.boardBlockRefusal).toBeUndefined();
    await expectOneReturnAndWriter();
});

test('first-complete inventory waits for the bound return while ordinary stopped-card work keeps its eligibility', async () => {
    const f = await originalOwnershipStop(), { x } = f;
    const original = f.cardRequest();
    original.status = 'queued';
    const eligibility = () => scheduledWork(entry(f), new Map([[x.store.project.id, x.store]]))
        .find(item => item.work.id === original.id)!.eligibility;
    x.sessionBridge.firstCompleteAt = '';
    expect(eligibility().reason).not.toBe(STARTUP_WAIT_REASON);
    original.status = 'completed';
    x.sessionBridge.firstCompleteAt = x.store.clock.now().toISOString();
    expect((await f.resume()).status).toBe('completed');
    scheduleStoppedCards(x.store);
    x.reopen();
    x.sessionBridge.firstCompleteAt = '';
    expect(eligibility()).toMatchObject({ state: 'waiting', reason: STARTUP_WAIT_REASON });
    expect(x.job().baseBoardPreflight?.blockedContinuation?.refusal).toBeUndefined();
    x.sessionBridge.firstCompleteAt = x.store.clock.now().toISOString();
    expect(eligibility().state).toBe('runnable');
});

test('the bound queued request has a scheduler owner and a repair wait keeps its ledger untouched', async () => {
    const { x } = await originalOwnershipStop();
    await x.observe();
    const request = x.request(), id = request.boardPreflightId!;
    x.reopen();
    expect((await x.observe()).followUps.filter(f => f.id === id && f.owner === 'Morgan')).toHaveLength(0);
    x.timelineIncomplete(true);
    await x.execute();
    const before = structuredClone(x.store.state.it!.recoveries[id]);
    const wait = { issue: { repository: 'example/fixture', number: 99 } } as RepairWait;
    const held = await x.observe(work => work.id === x.job().id ? wait : null);
    expect(x.store.state.it!.recoveries[id]).toEqual(before);
    expect(held.followUps).toContainEqual(expect.objectContaining({ id, routine: true }));
    expect((await x.observe()).followUps).toContainEqual(expect.objectContaining({ id, owner: 'Morgan' }));
});

test.each(['only original admission', 'unrelated accounting', 'same-job competitor'] as const)(
    'poll before admission claim retirement preserves the exact owner: %s', async situation => {
        const f = await originalOwnershipStop(), { x } = f, original = structuredClone(x.job());
        await x.observe();
        const admission = x.request();
        const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: admission.id },
            'scheduler', admission.action, 'delivery')!;
        await withAssignment(claim, 'delivery', () => executeRequest(x.store, x.engine, x.coordinator, admission));
        expect(admission.status).toBe('completed');
        expect(admission.boardBlockAdmission?.claim).toBe(claim.id);
        const other = situation === 'only original admission' ? undefined : situation === 'unrelated accounting'
            ? enqueueRequest(x.store, 'reconcile-time', original.key) : enqueueRequest(x.store, 'reconcile-review', original.key, 'competing');
        if (other) other.status = 'working';
        const active = other && x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: other.id },
            'other-owner', other.action, other.lane)!;
        x.store.save();
        const writes = x.f.state.mutations.length;
        await x.observe();
        expect(x.store.activeClaims()).toContainEqual(claim);
        if (other && active) {
            expect(x.store.activeClaims()).toContainEqual(active);
            x.store.finishClaim(active.id, 'completed');
            other.status = 'completed';
        }
        x.store.finishClaim(claim.id, 'completed');
        x.store.save();
        x.reopen();
        if (situation === 'same-job competitor') {
            expect(x.job()).toMatchObject({ status: 'blocked', stop: original.stop, detail: original.detail });
            expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + original.id)?.status).toBe('open');
            await pump(f);
            expect(x.work).not.toHaveBeenCalled();
            expect(x.f.state.mutations).toHaveLength(writes);
        } else {
            expect(x.job().status).toBe('queued');
            expect(x.job().baseBoardPreflight!.blockedContinuation!.refusal).toBeUndefined();
            await f.expectOneReturnAndWriter();
        }
    });

test.each(['working', 'completed'] as const)('a distinct claim reaches the pump while the return claim is still %s', async state => {
    const f = await originalOwnershipStop(), { x } = f, old = structuredClone(x.job());
    await f.resume();
    scheduleStoppedCards(x.store);
    const request = f.cardRequest();
    const claim = x.store.claimWork({ kind: 'reconciliation', projectId: x.store.project.id, id: request.id }, 'scheduler', request.action)!;
    if (state === 'completed') {
        await withAssignment(claim, 'delivery', () => executeRequest(x.store, x.engine, x.coordinator, request));
        expect(request.status).toBe('completed');
        expect(x.job().stoppedCard?.phase).toBe('released');
    } else request.status = 'working';
    const rival = enqueueRequest(x.store, 'reconcile-review', old.key, x.prior[0].id);
    rival.status = 'working';
    const other = x.store.claimWork({ kind: 'reconciliation', projectId: x.store.project.id, id: rival.id }, 'other', rival.action)!;
    x.store.save();
    const writes = x.f.state.mutations.length;
    await pump(f);
    expect(x.store.activeClaims()).toEqual(expect.arrayContaining([claim, other]));
    if (state === 'working') {
        expect(x.job().status).toBe('queued');
        expect(x.job().baseBoardPreflight!.blockedContinuation!.refusal).toBeUndefined();
        expect(request.status).toBe('working');
    } else {
        expect(x.job()).toMatchObject({ status: 'blocked', detail: old.detail, stop: old.stop });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
        x.store.finishClaim(claim.id, 'completed');
        x.store.finishClaim(other.id, 'completed');
        rival.status = 'completed';
        x.store.save();
        x.reopen();
        await pump(f);
        expect(x.job().status).toBe('blocked');
    }
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test('ownership appearing after the return Effect verifies spends the episode before card release', async () => {
    const f = await originalOwnershipStop(), { x } = f, old = structuredClone(x.job());
    await f.resume();
    const id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
    const writes = x.f.state.mutations.length;
    let changed = false;
    x.afterRead(query => {
        if (query.includes('timelineItems') && x.store.getEffect(id)?.status === 'verified') {
            x.owner('owned');
            changed = true;
        }
    });
    await f.returnCard();
    expect(changed).toBe(true);
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail, stoppedCard: { phase: 'commented' } });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
    const effect = x.store.getEffect(id);
    expect(effect).toMatchObject({ status: 'verified', receipt: { item: x.issue.id, option: 'progress' } });
    x.store.recover();
    async function retryReceipt() {
        vi.setSystemTime(new Date(Date.parse(f.cardRequest().stop!.at) + 61_000));
        scheduleStoppedCards(x.store);
        expect(f.cardRequest().status).toBe('queued');
        await pump(f);
        x.reopen();
        expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.store.getEffect(id)).toEqual(effect);
        expect(x.f.state.mutations).toHaveLength(writes + 1);
        expect(x.work).not.toHaveBeenCalled();
    }
    await retryReceipt();
    expect(f.cardRequest().status).toBe('blocked');
    expect(x.job().stoppedCard?.phase).toBe('commented');
    x.owner('clear');
    await x.observe();
    await retryReceipt();
    expect(f.cardRequest().status).toBe('completed');
    expect(x.job().stoppedCard?.phase).toBe('released');
});

test.each(['missing ID', 'other claim', 'changed binding', 'competing owner', 'original claim'] as const)(
    'a spent return with a lost reply is read back after restart with %s', async situation => {
        const f = await originalOwnershipStop(), { x } = f, old = structuredClone(x.job());
        const admission = await f.resume(), binding = admission.boardBlockAdmission!;
        const id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
        const writes = x.f.state.mutations.length;
        f.loseReturn();
        await f.returnCard();
        const dispatched = x.store.getEffect(id)!;
        expect(dispatched.status).toBe('uncertain');
        expect(dispatched.dispatchedAt).toBeTruthy();
        const refusal = admission.boardBlockRefusal;
        expect(refusal).toBeTruthy();
        if (situation === 'missing ID') delete binding.claim;
        if (situation === 'other claim') binding.claim = x.job().baseBoardPreflight!.blockedContinuation!.claim;
        if (situation === 'changed binding') binding.dispatchAt = old.stop!.at;
        x.store.save();
        x.reopen();
        x.store.recover();
        if (situation === 'competing owner') x.owner('owned');
        vi.setSystemTime(new Date(Date.parse(f.cardRequest().stop!.at) + 61_000));
        scheduleStoppedCards(x.store);
        expect(f.cardRequest().status).toBe('queued');
        await pump(f);
        x.reopen();
        const authorized = situation === 'original claim';
        expect(f.cardRequest().status).toBe(authorized ? 'completed' : 'blocked');
        expect(x.job().stoppedCard?.phase).toBe(authorized ? 'released' : 'commented');
        expect(x.job().status).toBe('blocked');
        expect(x.job().stop).toEqual(old.stop);
        expect(x.job().detail).toBe(old.detail);
        expect(x.store.state.coordination!.requests!.find(r => r.id === admission.id)?.boardBlockRefusal).toBe(refusal);
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.store.getEffect(id)).toMatchObject({ status: 'verified', dispatchedAt: dispatched.dispatchedAt,
            receipt: { item: x.issue.id, option: 'progress' } });
        expect(x.f.state.mutations).toHaveLength(writes + 1);
        expect(x.work).not.toHaveBeenCalled();
    });

test.each([
    { hasId: true, previousClaim: false }, { hasId: true, previousClaim: true },
    { hasId: false, previousClaim: false }, { hasId: false, previousClaim: true },
])('pump after admission claim retirement, saved ID=$hasId, previous claim=$previousClaim', async ({ hasId, previousClaim }) => {
    const f = await originalOwnershipStop(), { x } = f, old = structuredClone(x.job());
    await x.observe();
    const request = x.request(), ref = { kind: 'reconciliation' as const, projectId: x.store.project.id, id: request.id };
    if (previousClaim) {
        const prior = x.store.claimWork(ref, 'schedule', request.action)!;
        x.store.finishClaim(prior.id, 'completed');
    }
    await x.execute(request);
    expect(request.boardBlockAdmission?.claim).toBeTruthy();
    expect(x.store.activeClaims()).toHaveLength(0);
    if (!hasId) delete request.boardBlockAdmission!.claim;
    x.store.save();
    x.reopen();
    const writes = x.f.state.mutations.length;
    scheduleStoppedCards(x.store);
    await pump(f);
    x.reopen();
    if (hasId) {
        expect(x.job().stoppedCard?.phase).toBe('released');
        await x.runStage();
        expect(x.work).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(writes + 1);
    } else {
        expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.work).not.toHaveBeenCalled();
    }
});
