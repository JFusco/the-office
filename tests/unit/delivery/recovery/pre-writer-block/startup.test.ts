import { resolve } from 'node:path';
import { Store } from '../../../../../server/store/store';
import { Engine } from '../../../../../server/scheduling/engine';
import { executeRequest } from '../../../../../server/scheduling/requests';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { startWorking } from '../../../../../server/delivery/publication/marker-correction-task';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test.each([
    { hasId: true, previousClaim: false }, { hasId: true, previousClaim: true },
    { hasId: false, previousClaim: false }, { hasId: false, previousClaim: true },
])('restart between admission and claim retirement, saved ID=$hasId, previous claim=$previousClaim',
    async ({ hasId, previousClaim }) => {
        const { x, expectOneReturnAndWriter, cardRequest } = await originalOwnershipStop(), old = structuredClone(x.job());
        await x.observe();
        const request = x.request();
        const ref = { kind: 'reconciliation' as const, projectId: x.store.project.id, id: request.id };
        if (previousClaim) {
            const prior = x.store.claimWork(ref, 'schedule', request.action)!;
            x.store.finishClaim(prior.id, 'completed');
        }
        const claim = x.store.claimWork(ref, 'schedule', request.action)!;
        await withAssignment(claim, 'delivery', () => executeRequest(x.store, x.engine, x.coordinator, request));
        expect(request.boardBlockAdmission?.claim).toBe(claim.id);
        if (!hasId) delete request.boardBlockAdmission!.claim;
        x.store.save();
        const writes = x.f.state.mutations.length;
        x.reopen();
        expect(x.request()).toMatchObject({ id: request.id, status: 'completed' });
        expect(x.job().status).toBe('queued');
        expect(x.store.activeClaims()).toContainEqual(claim);
        x.store.recover();
        x.reopen();
        expect(x.store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(claim.id)?.status).toBe('interrupted');
        expect(x.request()).toMatchObject({ id: request.id, status: 'completed' });
        if (hasId) {
            expect(x.job().status).toBe('queued');
            await expectOneReturnAndWriter();
        } else {
            expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
            expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
            await x.observe();
            scheduleStoppedCards(x.store);
            expect(cardRequest().status).toBe('completed');
            expect(x.job().baseBoardPreflight!.blockedContinuation!.refusal).toBeTruthy();
            expect(x.store.getEffect('harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return')).toBeFalsy();
            expect(x.f.state.mutations).toHaveLength(writes);
            expect(x.work).not.toHaveBeenCalled();
        }
    });

test.each([false, true])('service process exits after the delivery starts working, worker recorded=%s', async started => {
    const { x, resume, returnCard } = await originalOwnershipStop(), old = structuredClone(x.job());
    expect((await resume()).status).toBe('completed');
    await returnCard();
    const job = x.job(), claim = x.store.claimWork({ kind: 'delivery', projectId: x.store.project.id, id: job.id },
        'original-fixture-scheduler', 'update-base')!;
    await withAssignment(claim, 'delivery', async () => startWorking(x.store, job, () =>
        x.store.emit('github-delivery-stage', job.key + ' · update-base', 'pm', job.key)));
    if (started) {
        x.store.state.workLog!.push({ ...x.prior[0], id: 'running-original-writer', claimId: claim.id, status: 'running',
            startedAt: x.store.clock.now().toISOString(), lastHeartbeatAt: x.store.clock.now().toISOString(), endedAt: '' });
        x.store.save();
    }
    const writes = x.f.state.mutations.length;
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'working', stage: 'update-base' });
    expect(x.job().stop).toBeUndefined();
    x.store.recover();
    await x.observe();
    x.reopen();
    if (started) {
        expect(x.job().status).toBe('interrupted');
        expect(x.store.state.workLog!.find(row => row.id === 'running-original-writer')?.status).toBe('interrupted');
    } else {
        expect(x.job()).toMatchObject({ status: 'blocked', detail: old.detail, stop: old.stop,
            stoppedCard: { id: old.stoppedCard!.id, phase: 'released' } });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
    }
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(writes);
});

test('a process exits at return dispatch before a catch or a local receipt', async () => {
    const f = await originalOwnershipStop(), { x } = f;
    const old = structuredClone(x.job()), id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
    expect((await f.resume()).status).toBe('completed');
    const snapshot = resolve(x.f.root, 'crash-at-dispatch.sqlite');
    f.onReturnDispatch(() => {
        expect(x.store.getEffect(id)?.status).toBe('dispatching');
        expect(f.cardRequest().status).toBe('working');
        x.store.db.prepare('VACUUM INTO ?').run(snapshot);
    });
    await f.returnCard();
    const restarted = new Store(snapshot, x.store.project, x.store.dataRoot);
    try {
        const job = () => restarted.state.coordination!.jobs!.find(j => j.id === old.id)!;
        expect(job().status).toBe('queued');
        expect(job().baseBoardPreflight!.blockedContinuation!.refusal).toBeUndefined();
        const mutations = x.f.state.mutations.length;
        restarted.recover();
        expect(job()).toMatchObject({ status: 'blocked', detail: old.detail, stop: old.stop });
        expect(currentOutbox(restarted).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(restarted.getEffect(id)?.dispatchedAt).toBeTruthy();
        vi.setSystemTime(new Date('2026-12-02T17:12:00Z'));
        scheduleStoppedCards(restarted);
        const r = restarted.state.coordination!.requests!.find(r => r.id === f.cardRequest().id)!;
        const claim = restarted.claimWork({ kind: 'reconciliation', id: r.id, projectId: restarted.project.id }, 'fixture', r.action)!;
        await withAssignment(claim, 'delivery', () => executeRequest(restarted, new Engine(restarted), x.coordinator, r));
        restarted.finishClaim(claim.id, 'completed');
        expect(restarted.getEffect(id)?.status).toBe('verified');
        expect(job().status).toBe('blocked');
        expect(x.f.state.mutations).toHaveLength(mutations);
    } finally { restarted.close(); }
});
