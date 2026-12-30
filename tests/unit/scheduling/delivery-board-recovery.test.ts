import { afterEach, expect, test, vi } from 'vitest';
import { blockedBoardId } from '../../../server/delivery/recovery/board-block-history';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { pmQueueItems } from '../../../src/work/pm-queue';
import { cleanupFakes } from '../delivery/support/fake-github';
import { laterBoardPreflight } from '../delivery/support/later-board-preflight';
import { originalOwnershipStop } from '../delivery/support/original-ownership-stop';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test('a lost response moving to In progress shows the matching queued recovery across restart', async () => {
    const x = await laterBoardPreflight();
    expect(blockedBoardId(x.job())).toBeUndefined();
    await x.observe();
    const request = x.request();
    expect(request.boardPreflightId).toMatch(/^board-preflight:/);
    expect(request.deliveryVisit).toBeDefined();
    x.reopen();
    const read = () => deliveryProgress(x.store, x.store.clock.now())(x.job());
    expect(read()).toMatchObject({ state: 'queued', request: request.id });
    const move = x.job().boardUpdates!.at(-1)!;
    const at = move.at;
    move.at = '2026-12-01T16:35:54.000Z';
    expect(read().state).toBe('blocked');
    expect(read().request).toBeUndefined();
    move.at = at;
    expect(read()).toMatchObject({ state: 'queued', request: request.id });
    x.request().boardPreflightId = 'another-board-attempt';
    expect(read().request).toBeUndefined();
});

test('a request for a different stopped-board episode cannot take over the card', async () => {
    const { x } = await originalOwnershipStop();
    await x.observe();
    const request = x.request();
    expect(request.boardPreflightId).toBeTruthy();
    expect(request.boardPreflightId).toBe(blockedBoardId(x.job()));
    x.reopen();
    const read = () => deliveryProgress(x.store, x.store.clock.now())(x.job());
    expect(read()).toMatchObject({ state: 'queued', request: request.id });
    x.request().boardPreflightId = 'another-episode';
    expect(read().request).toBeUndefined();
});

test('the verified original board move remains visible while the next writer is queued', async () => {
    const x = await laterBoardPreflight();
    await x.observe();
    await x.execute();
    const operation = 'Board move verified. The delivery stage still needs verification.';
    const expectShown = () => {
        const { store } = x, job = x.job();
        expect(deliveryEvidence(store)(job)).toMatchObject({ operation, claimed: false, accepted: false });
        expect(job.status).toBe('queued');
        const teamQueue = deliveryTeamQueue(store, []);
        expect(teamQueue[0].progress).toMatchObject({ state: 'queued', operation });
        expect(teamQueue[0].progress?.request).toBeUndefined();
        expect(writerOutbox(store, store.state, teamQueue).find(item => item.id === 'ticket-job:' + job.id))
            .toMatchObject({ status: 'watching', delivery: { operation } });
        expect(pmQueueItems({ ...store.state, teamQueue }).find(row => row.key === job.key))
            .toMatchObject({ group: 'queued', detail: expect.stringContaining(operation) });
    };
    expectShown();
    x.reopen();
    expectShown();
    const job = x.job(), proof = job.baseBoardPreflight!;
    for (const field of ['requestId', 'dispatchAt', 'movedItem', 'stopAt', 'head'] as const) {
        const original = proof[field];
        proof[field] = 'different';
        expect(deliveryEvidence(x.store)(job).operation).toBe('');
        proof[field] = original;
    }
    x.request().status = 'blocked';
    expect(deliveryEvidence(x.store)(job).operation).toBe('');
    x.request().status = 'completed';
    job.boardUpdates!.at(-1)!.at = '2026-12-01T16:35:54.000Z';
    expect(deliveryEvidence(x.store)(job).operation).toBe('');
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(1);
});
