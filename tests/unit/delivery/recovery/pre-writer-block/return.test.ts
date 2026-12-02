import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';
import { workKey, type RepairWait, type WorkClaim } from '../../../../../src/shared';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test.each(['competing inventory during prepared return', 'skipped return', 'wrong actor after return', 'wrong saved return writer',
    'sibling revision after return', 'target advance after return', 'release without verified return'] as const)(
    '%s preserves the original decision and never admits a writer', async reason => {
        const { x, resume, returnCard } = await originalOwnershipStop();
        const original = structuredClone(x.job());
        expect((await resume()).status).toBe('completed');
        const effectId = 'harness:' + original.id + ':stopped-card:' + original.stoppedCard!.id + ':return';
        const graphWrites = () => x.f.state.mutations.filter(m => m.method === 'GRAPHQL').length;
        const previous = graphWrites();
        let sawPrepared = false;
        if (reason === 'competing inventory during prepared return') {
            x.refresh.mockImplementation(async () => {
                if (x.store.getEffect(effectId)?.status === 'prepared') {
                    sawPrepared = true;
                    x.owner('owned');
                }
                return {};
            });
        }
        if (reason === 'skipped return') x.issue.editedAt = '2026-12-02T17:05:00Z';
        if (reason === 'release without verified return') {
            x.job().stoppedCard!.phase = 'released';
            x.store.save();
        } else await returnCard();
        const stoppedAtReturn = reason === 'competing inventory during prepared return' || reason === 'skipped return';
        if (reason === 'competing inventory during prepared return') {
            expect(sawPrepared).toBe(true);
            expect(x.store.getEffect(effectId)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
        }
        if (!stoppedAtReturn) {
            if (reason === 'sibling revision after return') x.pr.editedAt = '2026-12-02T17:30:00Z';
            if (reason === 'wrong actor after return') x.changes.at(-1)!.actor = { login: 'different-user' };
            if (reason === 'wrong saved return writer') {
                const effect = x.store.getEffect(effectId)!;
                expect(effect.status).toBe('verified');
                effect.writer!.login = 'office-fixture[bot]';
                x.store.putEffect(effect);
            }
            if (reason === 'target advance after return') x.advanceTarget();
            await x.runStage();
        }
        x.reopen();
        await x.observe();
        expect(x.job()).toMatchObject({ status: 'blocked', stage: 'update-base', id: original.id, detail: original.detail,
            stop: original.stop, repairCycle: original.repairCycle, steps: original.steps, stoppedCard: { id: original.stoppedCard!.id } });
        expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.work).not.toHaveBeenCalled();
        expect(graphWrites()).toBe(previous + (stoppedAtReturn || reason === 'release without verified return' ? 0 : 1));
    });

test('a dispatched return with a lost reply is read back after restart while Morgan keeps the stop', async () => {
    const { x, resume, returnCard, loseReturn } = await originalOwnershipStop();
    const old = structuredClone(x.job()), id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
    expect((await resume()).status).toBe('completed');
    loseReturn();
    await returnCard();
    expect(x.store.getEffect(id)).toMatchObject({ status: 'uncertain', dispatchedAt: expect.stringMatching(/Z$/) });
    expect(x.issue.status).toBe('progress');
    const writes = x.f.state.mutations.length;
    x.reopen();
    vi.setSystemTime(new Date('2026-12-02T17:11:00Z'));
    await returnCard();
    x.reopen();
    expect(x.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { item: x.issue.id, option: 'progress' } });
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop, detail: old.detail });
    expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + old.id)).toMatchObject({ status: 'open' });
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test('another local requeue cannot write a fresh return for a refused episode', async () => {
    const { x, resume, returnCard } = await originalOwnershipStop();
    const old = structuredClone(x.job()), writes = x.f.state.mutations.length;
    expect((await resume()).status).toBe('completed');
    x.owner('owned');
    await returnCard();
    expect(x.job()).toMatchObject({ status: 'blocked', stop: old.stop });
    x.owner('clear');
    x.job().status = 'queued';
    x.store.save();
    x.reopen();
    vi.setSystemTime(new Date('2026-12-02T17:11:00Z'));
    await returnCard();
    expect(x.job()).toMatchObject({ status: 'blocked', detail: old.detail, stop: old.stop });
    expect(x.issue.status).toBe('block');
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test.each(['different episode', 'missing continuation', 'missing admitted event', 'human edit during final ownership refresh',
    'human leaves issue in Ready'] as const)(
    '%s refuses a fresh issue return before dispatch', async reason => {
        const { x, resume, returnCard } = await originalOwnershipStop();
        expect((await resume()).status).toBe('completed');
        const old = structuredClone(x.job()), marker = x.job().baseBoardPreflight!.blockedContinuation!;
        const id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
        const writes = x.f.state.mutations.length;
        if (reason === 'different episode') { marker.episode = 'different-card'; x.owner('owned'); }
        if (reason === 'missing continuation') {
            delete x.job().baseBoardPreflight!.blockedContinuation;
            x.owner('owned');
        }
        if (reason === 'missing admitted event') marker.blockEvent = '';
        let refreshes = 0;
        const humanEdit = reason === 'human edit during final ownership refresh' || reason === 'human leaves issue in Ready';
        if (humanEdit) {
            x.refresh.mockImplementation(async () => {
                if (x.store.getEffect(id)?.status === 'prepared' && ++refreshes === 2) {
                    const original = x.changes.at(-1)!;
                    x.changes.push({ ...original, id: 'human-out', previousStatus: original.status, status: 'Ready' });
                    if (reason === 'human leaves issue in Ready') {
                        x.issue.status = 'ready';
                        x.issue.editedAt = x.store.clock.now().toISOString();
                        x.changes.at(-1)!.createdAt = x.issue.editedAt;
                    } else x.changes.push({ ...original, id: 'human-back', previousStatus: 'Ready' });
                }
                return {};
            });
        }
        await returnCard();
        if (humanEdit) {
            expect(refreshes).toBe(2);
            expect(x.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
        }
        expect(x.store.getEffect(id)?.dispatchedAt || '').toBe('');
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.issue.status).toBe(reason === 'human leaves issue in Ready' ? 'ready' : 'block');
        expect(x.work).not.toHaveBeenCalled();
    });

test('missing work history at return leaves a durable decision after the request retry delay', async () => {
    const { x, resume, returnCard, cardRequest } = await originalOwnershipStop();
    expect((await resume()).status).toBe('completed');
    const writes = x.f.state.mutations.length, log = x.store.state.workLog;
    x.store.state.workLog = undefined;
    await returnCard();
    x.reopen();
    const reason = cardRequest().detail;
    expect(cardRequest().status).toBe('blocked');
    expect(x.job()).toMatchObject({ status: 'blocked', detail: reason, baseBoardPreflight: { blockedContinuation: { refusal: reason } } });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + x.job().id)).toMatchObject({ status: 'open' });
    x.store.state.workLog = log;
    vi.setSystemTime(new Date(Date.parse(cardRequest().stop!.at) + 61_000));
    await x.observe();
    scheduleStoppedCards(x.store);
    expect(cardRequest().status).toBe('blocked');
    expect(x.job().status).toBe('blocked');
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test('a failed restoration leaves a still-owned delivery with a visible stop', async () => {
    const { x, resume, returnCard } = await originalOwnershipStop();
    expect((await resume()).status).toBe('completed');
    await returnCard();
    // The ordinary stop handler must keep the job actionable when history cannot prove the old episode.
    x.store.state.workLog = undefined;
    await x.runStage();
    expect(x.job().status).toBe('blocked');
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + x.job().id)).toMatchObject({ status: 'open' });
    expect(x.work).not.toHaveBeenCalled();
});

test('a return that lost its claim preserves the new owner’s queued decision', async () => {
    const { x, resume, returnCard, cardRequest } = await originalOwnershipStop();
    expect((await resume()).status).toBe('completed');
    const writes = x.f.state.mutations.length;
    x.refresh.mockImplementationOnce(async () => {
        const claim = x.store.activeClaims().find(c => c.work.id === cardRequest().id)!;
        x.store.finishClaim(claim.id, 'interrupted');
        x.job().detail = 'Awaiting the replacement decision';
        x.store.save();
        return {};
    });
    await returnCard();
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'queued', detail: 'Awaiting the replacement decision' });
    expect(x.job().baseBoardPreflight!.blockedContinuation!.refusal).toBeUndefined();
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test.each([
    ['preflight', 'before return'], ['preflight', 'before writer'], ['blocked continuation', 'before return'],
] as const)('losing the %s %s reports the persisted refusal to Morgan', async (missing, phase) => {
    const { x, resume, returnCard } = await originalOwnershipStop(), original = structuredClone(x.job());
    const request = await resume();
    expect(request.status).toBe('completed');
    if (phase === 'before writer') await returnCard();
    const writes = x.f.state.mutations.length;
    if (missing === 'preflight') delete x.job().baseBoardPreflight;
    else delete x.job().baseBoardPreflight!.blockedContinuation;
    x.owner('owned');
    x.store.save();
    x.reopen();
    if (phase === 'before return') await returnCard();
    else await x.runStage();
    x.reopen();
    const episode = request.boardPreflightId!;
    const saved = x.store.state.coordination!.requests!.find(r => r.id === request.id)!;
    expect(saved.boardBlockRefusal).toContain('original unspent pre-writer proof');
    const before = structuredClone(x.store.state.it!.recoveries[episode]);
    const wait = { issue: { repository: 'example/fixture', number: 99 } } as RepairWait;
    const held = await x.observe(work => work.id === original.id ? wait : null);
    expect(held.current.has(episode)).toBe(true);
    expect(held.it.recoveries[episode]).toEqual(before);
    expect(held.followUps).toContainEqual(expect.objectContaining({ id: episode, routine: true }));
    const poll = await x.observe();
    expect(poll.current.has(episode)).toBe(true);
    expect(poll.it.recoveries[episode]).toMatchObject({ status: 'needs-human', attempts: 1, requestId: request.id, detail: saved.boardBlockRefusal });
    expect(poll.followUps).toContainEqual({ id: episode, owner: 'Morgan', detail: saved.boardBlockRefusal });
    expect(x.job()).toMatchObject({ id: original.id, status: 'blocked', stop: original.stop, detail: original.detail });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open', role: 'pm' });
    expect(x.store.state.coordination!.requests!.filter(r => r.boardPreflightId === request.boardPreflightId)).toHaveLength(1);
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

test.each(['before return', 'before writer'] as const)('a contradictory admission episode %s restores the original decision', async phase => {
    const { x, resume, returnCard } = await originalOwnershipStop(), original = structuredClone(x.job());
    const request = await resume();
    expect(request.status).toBe('completed');
    if (phase === 'before writer') {
        await returnCard();
        expect(x.job().stoppedCard!.phase).toBe('released');
    }
    const writes = x.f.state.mutations.length;
    request.boardBlockAdmission!.episode = 'different-card';
    if (phase === 'before return') await returnCard();
    else await x.runStage();
    x.reopen();
    expect(x.job()).toMatchObject({ status: 'blocked', detail: original.detail, stop: original.stop });
    expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open' });
    expect(x.f.state.mutations).toHaveLength(writes);
    expect(x.work).not.toHaveBeenCalled();
});

const retiredClaimFaults = ['digest only', 'missing ID, one row', 'missing ID, two rows', 'missing row',
    'other request', 'wrong indexed work', 'wrong body ID', 'wrong lane', 'wrong stage', 'wrong chronology'];

test.each(retiredClaimFaults.flatMap(fault => ['before return', 'before writer'].map(phase => ({ phase, fault }))))(
    '$fault in the retired admission claim $phase preserves the original decision', async ({ phase, fault }) => {
        const { x, resume, returnCard } = await originalOwnershipStop(), old = structuredClone(x.job());
        const request = await resume(), binding = request.boardBlockAdmission!, id = binding.claim!;
        const effectId = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
        if (phase === 'before writer') {
            await returnCard();
            expect(x.store.getEffect(effectId)?.status).toBe('verified');
        }
        const previous = x.store.getEffect(effectId), writes = x.f.state.mutations.length;
        const ref = { kind: 'reconciliation' as const, projectId: x.store.project.id, id: request.id };
        const db = x.store.db;
        if (fault === 'digest only') delete request.boardBlockAdmission;
        else if (fault.startsWith('missing ID')) {
            if (fault === 'missing ID, two rows') {
                const extra = x.store.claimWork(ref, 'schedule', request.action)!;
                x.store.finishClaim(extra.id, 'completed');
            }
            delete binding.claim;
        } else if (fault === 'missing row') db.prepare('DELETE FROM work_claims WHERE id=?').run(id);
        else if (fault === 'other request') {
            const prior = workKey({ ...ref, id: x.job().baseBoardPreflight!.requestId });
            binding.claim = String(db.prepare('SELECT id FROM work_claims WHERE work_key=?').get(prior)!.id);
        } else if (fault === 'wrong indexed work') db.prepare('UPDATE work_claims SET work_key=? WHERE id=?').run('another-request', id);
        else {
            const claim: WorkClaim = JSON.parse(String(db.prepare('SELECT body FROM work_claims WHERE id=?').get(id)!.body));
            if (fault === 'wrong body ID') claim.id = 'another-claim';
            if (fault === 'wrong lane') claim.lane = 'operations';
            if (fault === 'wrong stage') claim.stage = 'reconcile-review';
            if (fault === 'wrong chronology') claim.endedAt = old.stop!.at;
            db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify(claim), id);
        }
        x.store.save();
        x.reopen();
        if (phase === 'before return') await returnCard();
        else await x.runStage();
        x.reopen();
        expect(x.job(), fault).toMatchObject({ status: 'blocked', detail: old.detail, stop: old.stop });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + old.id), fault).toMatchObject({ status: 'open', role: 'pm' });
        expect(x.store.getEffect(effectId), fault).toEqual(previous);
        expect(x.f.state.mutations, fault).toHaveLength(writes);
        expect(x.work, fault).not.toHaveBeenCalled();
    });

test.each(['prepared return', 'writer reservation'] as const)(
    'a competing cached owner appearing during the final timeline read refuses the %s', async boundary => {
        const { x, resume, returnCard } = await originalOwnershipStop(), original = structuredClone(x.job());
        const request = await resume();
        const effectId = 'harness:' + original.id + ':stopped-card:' + original.stoppedCard!.id + ':return';
        if (boundary === 'writer reservation') {
            await returnCard();
            expect(x.store.getEffect(effectId)?.status).toBe('verified');
        }
        const writes = x.f.state.mutations.length;
        let finalRead = false, writerReads = 0;
        x.afterRead(query => {
            if (!query.includes('timelineItems')) return;
            if (boundary === 'prepared return' ? x.store.getEffect(effectId)?.status !== 'prepared' : ++writerReads !== 2) return;
            finalRead = true;
            x.owner('owned');
        });
        if (boundary === 'prepared return') await returnCard();
        else await x.runStage();
        expect(finalRead).toBe(true);
        x.reopen();
        expect(x.job()).toMatchObject({ status: 'blocked', detail: original.detail, stop: original.stop });
        expect(currentOutbox(x.store).find(i => i.id === 'ticket-job:' + original.id)?.status).toBe('open');
        expect(x.store.state.coordination!.requests!.find(r => r.id === request.id)?.boardBlockWriterClaim).toBeUndefined();
        if (boundary === 'prepared return') expect(x.store.getEffect(effectId)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.work).not.toHaveBeenCalled();
    });
