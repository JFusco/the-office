import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test.each(['competing inventory during prepared return', 'skipped return', 'wrong actor after return',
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

test.each(['different episode', 'missing admitted event', 'human edit during final ownership refresh'] as const)(
    '%s refuses a fresh issue return before dispatch', async reason => {
        const { x, resume, returnCard } = await originalOwnershipStop();
        expect((await resume()).status).toBe('completed');
        const old = structuredClone(x.job()), marker = x.job().baseBoardPreflight!.blockedContinuation!;
        const id = 'harness:' + old.id + ':stopped-card:' + old.stoppedCard!.id + ':return';
        const writes = x.f.state.mutations.length;
        if (reason === 'different episode') { marker.episode = 'different-card'; x.owner('owned'); }
        if (reason === 'missing admitted event') marker.blockEvent = '';
        let refreshes = 0;
        if (reason === 'human edit during final ownership refresh') {
            x.refresh.mockImplementation(async () => {
                if (x.store.getEffect(id)?.status === 'prepared' && ++refreshes === 2) {
                    const original = x.changes.at(-1)!;
                    x.changes.push({ ...original, id: 'human-out', previousStatus: original.status, status: 'Ready' },
                        { ...original, id: 'human-back', previousStatus: 'Ready' });
                }
                return {};
            });
        }
        await returnCard();
        if (reason === 'human edit during final ownership refresh') expect(refreshes).toBeGreaterThanOrEqual(2);
        expect(x.store.getEffect(id)?.dispatchedAt || '').toBe('');
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.issue.status).toBe('block');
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
