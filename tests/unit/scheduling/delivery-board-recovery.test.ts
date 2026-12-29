import { afterEach, expect, test, vi } from 'vitest';
import { blockedBoardId } from '../../../server/delivery/recovery/board-block-history';
import { deliveryProgress } from '../../../server/scheduling/delivery-progress';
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
    x.request().boardPreflightId = 'another-board-attempt';
    expect(read().request).toBeUndefined();
});

test('a request for a different stopped-board episode cannot take over the card', async () => {
    const { x } = await originalOwnershipStop();
    await x.observe();
    const request = x.request();
    expect(request.boardPreflightId).toBeTruthy();
    expect(request.boardPreflightId).toBe(blockedBoardId(x.job()));
    const read = () => deliveryProgress(x.store, x.store.clock.now())(x.job());
    expect(read()).toMatchObject({ state: 'queued', request: request.id });
    request.boardPreflightId = 'another-episode';
    expect(read().request).toBeUndefined();
});
