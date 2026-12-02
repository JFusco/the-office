import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { HOLDS } from '../../../../../server/office/config';
import { scheduledWork, type OfficeEntry } from '../../../../../server/scheduling/scheduled-work';
import { selectWork } from '../../../../../server/scheduling/scheduler';
import { enqueueRequest } from '../../../../../server/scheduling/requests';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';

afterEach(() => { delete HOLDS['GH-5']; delete HOLDS['GH-156']; vi.useRealTimers(); cleanupFakes(); });

test.each(['competing same-job claim', 'issue hold', 'PR hold'] as const)(
    '%s before selection restores the original Morgan decision and retiring it cannot rearm the episode', async reason => {
        const { x, resume, cardRequest } = await originalOwnershipStop(), job = x.job();
        const original = structuredClone(job), intent = await resume();
        expect(intent.status).toBe('completed');
        const key = reason === 'issue hold' ? job.key : 'GH-' + job.pr;
        const foreign = reason === 'competing same-job claim' && enqueueRequest(x.store, 'reconcile-review', job.key, 'competing');
        if (foreign) foreign.status = 'working'; else HOLDS[key] = 'Fixture hold';
        const claim = foreign && x.store.claimWork({ projectId: x.store.project.id, kind: 'reconciliation', id: foreign.id },
            'other-owner', foreign.action)!;
        x.store.save();
        const poll = async () => {
            scheduleStoppedCards(x.store);
            const context = await x.observe();
            const entry = { store: x.store, engine: context.engine, coordinator: context.coordinator } as OfficeEntry;
            const items = scheduledWork(entry, new Map([[x.store.project.id, x.store]]));
            const relevant = items.filter(item => [job.id, cardRequest().id].includes(item.work.id));
            const selected = selectWork(relevant, 0);
            if (selected) {
                expect(selected.work.id).toBe(cardRequest().id);
                await x.execute(cardRequest());
            }
        };
        const writes = x.f.state.mutations.length;
        await poll();
        if (claim) {
            expect(x.store.activeClaims()).toContainEqual(claim);
            x.store.finishClaim(claim.id, 'completed');
            foreign!.status = 'completed';
        } else delete HOLDS[key];
        x.store.save();
        x.reopen();
        await poll();
        expect(x.job()).toMatchObject({ status: 'blocked', stop: original.stop, detail: original.detail });
        expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + job.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.store.state.coordination!.requests!.filter(request => request.boardPreflightId === intent.boardPreflightId)).toHaveLength(1);
        expect(x.work).not.toHaveBeenCalled();
        expect(x.f.state.mutations).toHaveLength(writes);
    });

test.each(['ticket hold', 'return proof'] as const)('a disagreeing admission timestamp cannot replace the original decision at %s', async boundary => {
    const { x, resume, returnCard } = await originalOwnershipStop(), original = structuredClone(x.job());
    const admitted = await resume(), writes = x.f.state.mutations.length;
    admitted.boardBlockAdmission!.stop.at = '2026-12-02T17:00:09.000Z';
    x.store.save();
    if (boundary === 'ticket hold') {
        HOLDS[original.key] = 'Fixture hold';
        await x.observe();
    } else await returnCard();
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'blocked', stop: original.stop, detail: original.detail });
    expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open', role: 'pm' });
    delete HOLDS[original.key];
    await x.observe();
    expect(x.store.state.coordination!.requests!.filter(r => r.boardPreflightId === admitted.boardPreflightId)).toHaveLength(1);
    expect(x.job().status).toBe('blocked');
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(writes);
});

test('ownership appearing during the second admission timeline read preserves the original decision', async () => {
    const { x, resume } = await originalOwnershipStop(), old = structuredClone(x.job());
    const writes = x.f.state.mutations.length;
    let reads = 0;
    x.afterRead(query => {
        if (query.includes('timelineItems') && ++reads === 2) x.owner('owned');
    });
    const request = await resume();
    expect(reads).toBe(2);
    x.reopen();
    expect(x.request()).toMatchObject({ id: request.id, status: 'blocked', detail: expect.stringContaining('ownership') });
    expect(x.request().boardBlockAdmission).toBeUndefined();
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
    expect(x.job().baseBoardPreflight!.blockedContinuation).toBeUndefined();
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open', role: 'pm' });
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});
