import { afterEach, expect, test, vi } from 'vitest';
import { join } from 'node:path';
import { prepareEditorSupply } from '../../../../server/maintenance/acceptance/base-supply-wait';
import { openEditorAttempt } from '../../../../server/maintenance/acceptance/attempt';
import { DependencySupplyWait } from '../../../../server/maintenance/dependencies/dependency-policy';
import { prepareEditorClone } from '../../../../server/maintenance/publication/editor-clone';
import { reconcileVersionedRun } from '../../../../server/maintenance/publication/reconcile-run';
import { withAssignment } from '../../../../server/workers/assignment-context';
import type { Store } from '../../../../server/store/store';
import type { MaintenanceRun, WorkTime } from '../../../../src/shared';
import { handbackFixture } from './support/handback-fixture';

const supply = vi.hoisted(() => ({ prepare: vi.fn(), available: vi.fn(), policy: vi.fn() }));
vi.mock('../../../../server/maintenance/dependencies/proposal-supply', async original => ({
    ...await original<object>(), prepareEditorDependencies: supply.prepare, assertEditorSupplyAvailable: supply.available,
}));
vi.mock('../../../../server/maintenance/acceptance/policy', async original => ({ ...await original<object>(), assertAcceptancePolicy: supply.policy }));
const clean: (() => void)[] = [];
afterEach(() => { clean.splice(0).reverse().forEach(fn => fn()); vi.resetAllMocks(); });

test.each(['ready', 'worker existed', 'policy withdrawn'] as const)('a cold editor base wait resumes only its proven first assignment: %s', async outcome => {
    const f = handbackFixture(clean);
    await prepareEditorClone(f.store, f.execute, f.candidate, () => {}, join(f.root, 'clones'));
    const original = openEditorAttempt(f.store, f.run, f.candidate, 0);
    const requestId = 'a'.repeat(64), missing = new DependencySupplyWait('miss', 'cold fixture store', requestId);
    supply.prepare.mockRejectedValueOnce(missing);
    await expect(prepareEditorSupply(f.store, f.run, f.candidate, original, f.execute)).rejects.toThrow('before first launch');
    f.run.status = 'blocked'; f.run.stage = 'vendor-review'; f.store.save(); f.store.close();
    const store = f.reopen(), run = store.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    const attempt = candidate.acceptance!.attempts[0];
    expect(attempt.baseSupply).toMatchObject({ requestId, state: 'waiting' });
    const provider = vi.fn((): Promise<string> => { throw new Error('unexpected provider call'); });
    const reconcile = async (store: Store, run: MaintenanceRun) => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: 'recovery:' + run.id }, 'test-scheduler', 'maintenance-readback')!;
        try { return await withAssignment(claim, 'delivery', () => reconcileVersionedRun(store, run, provider)); }
        finally { store.finishClaim(claim.id, 'completed'); }
    };
    supply.available.mockImplementationOnce(() => { throw missing; });
    await reconcile(store, run);
    expect(run.status).toBe('blocked');
    expect(attempt.baseSupply!.state).toBe('waiting');
    if (outcome === 'worker existed') {
        (store.state.workLog ??= []).push({ id: 'other', requestId: run.id, stage: 'proposal', role: 'developer', processId: 341,
            startedAt: '2026-11-20T01:00:00Z', executionStatus: 'completed' } as WorkTime);
    }
    if (outcome === 'policy withdrawn') supply.policy.mockImplementation(() => { throw new Error('withdrawn'); });
    await reconcile(store, run);
    expect(provider).not.toHaveBeenCalled();
    expect(candidate.editor!.imported).toBeUndefined();
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
    expect(attempt.head).toBeUndefined();
    expect(run.steps).toHaveLength(0);
    expect(candidate.acceptance!.attempts).toHaveLength(1);
    if (outcome !== 'ready') {
        expect(run.status).toBe('blocked'); expect(attempt.baseSupply!.state).toBe('waiting');
        return;
    }
    expect(run.status).toBe('queued');
    const resumed = f.reopen(), next = resumed.state.maintenance!.runs[0], same = next.publication!.candidates[0];
    const rebound = openEditorAttempt(resumed, next, same, 0);
    expect(rebound.id).toBe(original.id);
    expect(rebound.baseSupply).toMatchObject({ requestId, state: 'queued' });
    expect(supply.available).toHaveBeenCalledWith(store, original.policyDigest, f.base, requestId);
    next.status = 'working';
    await prepareEditorSupply(resumed, next, same, rebound, f.execute);
    expect(rebound.baseSupply!.state).toBe('prepared');
    await expect(prepareEditorSupply(resumed, next, same, rebound, f.execute)).rejects.toThrow('original supply or dispatch read-back');
    expect(supply.prepare).toHaveBeenCalledTimes(2);
});
