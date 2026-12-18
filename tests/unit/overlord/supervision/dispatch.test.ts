import { afterEach, expect, test, vi } from 'vitest';
import { stoppedQuotaWriterFixture, quotaBaseSalvage } from '../../workers/quota/writer-evidence-fixture';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { executeRequest } from '../../../../server/scheduling/requests';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { Coordinator } from '../../../../server/scheduling/coordination';
import { completedWriter } from '../../../../server/overlord/supervision/writer';
import { MAX_BASE_UPDATES } from '../../../../server/delivery/repairs/refresh-conflicted';
import { conflictRefreshesUsed } from '../../../../server/delivery/repairs/conflict-refresh-budget';
import { recoverCompletedQuota } from '../../../../server/delivery/attempts/quota/recover-completed';
import { markAwaitingRepair } from '../../incidents/repair/mark-fixture';
import { repairFreeze } from '../../../../server/incidents/repair/repair-freeze';
import { freezeReads } from '../../../../server/incidents/repair/freeze-reads';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });

test.each(['base','recover'] as const)('supervised %s read reaches the original worker through the scheduler', async stage => {
    const f = await stoppedQuotaWriterFixture(stage);
    const execute = stage === 'base' ? quotaBaseSalvage(f) : f.delivery.execute;
    if (stage === 'base') vi.spyOn(GitHubDelivery.prototype, 'verifyPR').mockImplementation(async () => structuredClone(f.pr));
    const coordinator = { execute, sessionBridge: f.delivery.sessionBridge } as unknown as Coordinator;
    f.request.status = 'queued';
    f.request.supervisedWriter = completedWriter(f.store, f.job);
    expect(f.request.supervisedWriter?.worker).toBe(f.worker.id);
    await withAssignment(f.claim, 'delivery', () => executeRequest(f.store, f.engine, coordinator, f.request));
    expect(f.request.status, f.request.detail).toBe('completed');
    expect(f.job.steps.at(-1)?.workerId).toBe(f.worker.id);
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(f.job.stage).toBe(stage === 'base' ? 'update-base' : 'review');
    expect(f.runWorker).not.toHaveBeenCalled();
});

test('a missing original refuses key-only recovery and sends no request to a writer', async () => {
    const f = await stoppedQuotaWriterFixture('base');
    const fallback = vi.spyOn(GitHubDelivery.prototype, 'reconcileBaseUpdate');
    f.request.status = 'queued';
    f.request.supervisedWriter = completedWriter(f.store, f.job);
    expect(f.request.supervisedWriter?.worker).toBe(f.worker.id);
    f.store.state.workLog = [];
    const coordinator = { execute: f.delivery.execute, sessionBridge: f.delivery.sessionBridge } as unknown as Coordinator;
    await withAssignment(f.claim, 'delivery', () => executeRequest(f.store, f.engine, coordinator, f.request));
    expect(f.request.status).toBe('blocked');
    expect(fallback).not.toHaveBeenCalled();
    expect(f.runWorker).not.toHaveBeenCalled();
});

test('recovered settings reach ordinary base reconciliation when the refresh budget is spent', async () => {
    const f = await stoppedQuotaWriterFixture('base');
    f.job.steps.push(...Array.from({ length: MAX_BASE_UPDATES - 1 }, () => ({
        stage: 'update-base' as const, result: { ...f.result, commit: f.job.head },
    })));
    const execute = quotaBaseSalvage(f);
    vi.spyOn(GitHubDelivery.prototype, 'verifyPR').mockImplementation(async () => structuredClone(f.pr));
    const fallback = vi.spyOn(GitHubDelivery.prototype, 'reconcileBaseUpdate');
    const coordinator = { execute, sessionBridge: f.delivery.sessionBridge } as unknown as Coordinator;
    f.request.status = 'queued';
    f.request.supervisedWriter = completedWriter(f.store, f.job);
    expect(f.request.supervisedWriter).toMatchObject({ recovery: 'settings', worker: f.worker.id });
    await withAssignment(f.claim, 'delivery', () => executeRequest(f.store, f.engine, coordinator, f.request));
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(conflictRefreshesUsed(f.job)).toBe(MAX_BASE_UPDATES);
    expect(f.request.status, f.request.detail).toBe('completed');
    expect(fallback).toHaveBeenCalledExactlyOnceWith(f.job.key);
    expect(f.runWorker).not.toHaveBeenCalled();
});

test('an effective repair freeze admitted after binding refuses a sealed stale-base dispatch', async () => {
    const f = await stoppedQuotaWriterFixture('base');
    await expect(withAssignment(f.claim, 'delivery', () => recoverCompletedQuota(f.delivery, f.request))).resolves.toBe(true);
    const execute = quotaBaseSalvage(f);
    vi.spyOn(GitHubDelivery.prototype, 'verifyPR').mockImplementation(async () => structuredClone(f.pr));
    const fallback = vi.spyOn(GitHubDelivery.prototype, 'reconcileBaseUpdate');
    const coordinator = { execute, sessionBridge: f.delivery.sessionBridge } as unknown as Coordinator;
    f.request.status = 'queued';
    f.request.supervisedWriter = completedWriter(f.store, f.job);
    expect(f.request.supervisedWriter).toMatchObject({ recovery: 'stale-base', worker: f.worker.id });
    const now = f.store.clock.now(), work = { kind: 'delivery' as const, id: f.job.id };
    markAwaitingRepair(f.store.state, f.store.project.id, work, f.job.stage, { since: now.toISOString(), progressAt: now.toISOString() });
    expect(repairFreeze(f.store.state, work, now, freezeReads(f.store, now))).toBeTruthy();
    const before = structuredClone(f.job);
    await withAssignment(f.claim, 'delivery', () => executeRequest(f.store, f.engine, coordinator, f.request));
    expect(f.request.status).toBe('blocked');
    expect(f.request.detail).toContain('Awaiting harness repair');
    expect(f.job).toEqual(before);
    expect(f.state.local.head).toBe(f.result.commit);
    expect(execute).not.toHaveBeenCalled();
    expect(fallback).not.toHaveBeenCalled();
    expect(f.runWorker).not.toHaveBeenCalled();
});
