import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { recoverNative } from '../../../server/maintenance/recover-native';
import { advanceRecovery, type RecoveryActions } from '../../../server/overlord/advance-recovery';
import { recoveryCases } from '../../../server/overlord/recovery-cases';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { subjectKey } from '../../../src/contracts/incidents';
import { workKey, type WorkTime } from '../../../src/shared';

let store: Store, root: string;
afterEach(() => { store.close(); rmSync(root, { force: true, recursive: true }); });
function fixture() {
    root = mkdtempSync(resolve(tmpdir(), 'office-native-'));
    store = new Store(':memory:', { ...projectById('brain'), repo: root }, root);
    const native = { id: '80fed070-89d6-4701-abe2-9d561d2a98fc', authorId: '1d0f3ad9-0821-448c-8728-5af40b95669c',
        slotDate: '2026-11-01', phase: 'completed', completedAt: '2026-11-01T22:30:00Z', outcome: 'published',
        reportSha256: 'a'.repeat(64), prs: [{ number: 50, headSha: 'b'.repeat(40), mergeCommit: 'c'.repeat(40) }] };
    const point: any = { id: 'point', date: native.slotDate, runId: 'run', status: 'interrupted', detail: 'stopped' };
    const coverage = { originalWorkId: 'original', nativeSha256: 'd'.repeat(64), completeNativeExecution: true,
        asyncCommandsComplete: true, delegatedTasksComplete: true, allAttemptedEffectsKnown: true, freshProviderDispositions: true,
        calls: [{ verified: true, uncertain: false }], receipts: [{ verified: true, uncertain: false }] };
    const run: any = { id: point.runId, checkpointId: point.id, nativeRunId: native.id, stage: 'brain-maintenance',
        endedAt: '2026-11-01T23:01:00Z', status: 'reconciled', steps: [{ stage: 'maintenance-readback', at: '2026-11-01T23:30:00Z',
            result: { outcome: 'passed', coverage, receipts: [] } }] };
    store.state.coordination = { ...coordination(), enabled: true, checkpoints: [point] };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    const owner = store.claimWork({ projectId: store.project.id, kind: 'maintenance', id: run.id }, 'scheduler', run.stage)!;
    store.finishClaim(owner.id, 'completed');
    const worker = { id: 'original', claimId: owner.id, lane: 'delivery', role: 'pm', requestId: run.id, sessionId: native.authorId,
        stage: run.stage, status: 'blocked', startedAt: '2026-11-01T22:00:00Z', endedAt: '2026-11-01T23:00:00Z' } as WorkTime;
    store.state.workLog = [worker];
    const gate: any = { attempts: { [point.date]: 1 }, completed: { [point.date]: native } };
    mkdirSync(resolve(root, '.state'));
    const save = () => writeFileSync(resolve(root, '.state/nightly.json'), JSON.stringify(gate));
    save();
    let authorized = true;
    const git = vi.fn(async (_cmd: string, args: string[]) => args[0] === 'ls-remote' ? 'e'.repeat(40) + '\trefs/heads/main\n' : '');
    const check = () => recoverNative(store, run.id, () => authorized, git as any);
    return { run, point, gate, native, coverage, save, check, git, owner, revoke: () => { authorized = false; } };
}

test('records one official completion for an exact reconciled slot and leaves another checkpoint untouched', async () => {
    const { run, point, check, git } = fixture();
    const sibling = { ...point, id: 'other', runId: 'elsewhere' };
    store.state.coordination!.checkpoints.push(sibling);
    store.state.maintenance!.runs.push({ ...run, id: sibling.runId, checkpointId: sibling.id, status: 'completed', stage: 'brain-completed' });
    const before = structuredClone(run.steps);
    expect(await check()).toMatchObject({ state: 'verified', proof: expect.stringMatching(/^[0-9a-f]{64}$/) });
    expect(point.status).toBe('completed');
    expect(sibling.status).toBe('interrupted');
    expect(run.status).toBe('reconciled');
    expect(run.steps.slice(0, -1)).toEqual(before);
    expect(run.steps.at(-1).result.receipts[0].action).toBe('checkpoint-completion-readback');
    expect(git.mock.calls.map(([cmd, args]) => [cmd, args[0]])).toEqual(['ls-remote', 'worktree', 'for-each-ref', 'merge-base'].map(s => ['git', s]));
    await check();
    expect(run.steps).toHaveLength(2);
    expect(git).toHaveBeenCalledTimes(4);
});

test('restoring the original native slot reopens a hold without replaying maintenance', async () => {
    const { run, point, git, gate, native, save } = fixture();
    rmSync(resolve(root, '.state/nightly.json'));
    const work = { projectId: store.project.id, kind: 'checkpoint' as const, id: point.id };
    const stage = 'checkpoint';
    const subjects = new Map([[subjectKey(work), { id: 'incident', digest: 'episode', stage }]]);
    const read = () => point.status === 'interrupted'
        ? recoveryCases(store, [{ work, stage, eligibility: { state: 'blocked' } } as never], subjects) : [];
    const check = vi.fn<RecoveryActions['native']>((s, id, current, commit) => recoverNative(s, id, current, git as any, commit));
    const wake = () => advanceRecovery(store, 'release', read, { native: check, reader: vi.fn(), source: vi.fn() });
    const before = read()[0];
    expect(before).toMatchObject({ route: 'native', id: run.id });
    expect(await wake()).toMatchObject([{ state: 'held', key: before.key }]);
    const [held] = caseHistory(store);
    await wake();

    gate.completed = { '2026-11-02': { ...native, slotDate: '2026-11-02' } };
    save();
    await wake();
    gate.completed[point.date] = { ...native, authorId: '1d0f3ad9-0821-448c-8728-5af40b95669d' };
    save();
    await wake();
    expect(check).toHaveBeenCalledTimes(1);
    expect(git).not.toHaveBeenCalled();
    expect(caseHistory(store)).toEqual([held]);

    const original = structuredClone(run.steps);
    gate.completed[point.date] = native;
    save();
    const restored = read()[0];
    expect(restored.key).toBe(before.key);
    expect(restored.evidence).not.toBe(before.evidence);
    expect(await wake()).toMatchObject([{ state: 'verified', key: before.key }]);
    await wake();
    expect(check).toHaveBeenCalledTimes(2);
    expect(caseHistory(store)).toMatchObject([{ key: before.key, state: 'verified', attempt: 1 }]);
    expect(point.status).toBe('completed');
    expect(run.steps.slice(0, -1)).toEqual(original);
    expect(git.mock.calls.map(([cmd, args]) => [cmd, args[0]])).toEqual(
        ['ls-remote', 'worktree', 'for-each-ref', 'merge-base'].map(action => ['git', action]));
});

test('a failed native install with exhausted reads is a hold, never evidence that external actions did not happen', async () => {
    const { run, point, gate, native, coverage, check, git, save } = fixture();
    run.status = 'blocked';
    run.steps[0].result.outcome = 'blocked';
    coverage.asyncCommandsComplete = false;
    run.readbackRetry = { attempts: 3, exhausted: true, history: [] };
    delete gate.completed[point.date];
    gate.lastFailure = { id: native.id, at: native.completedAt, reason: 'private diagnostic' };
    save();
    const before = structuredClone(store.state), result = await check();
    expect(result.state).toBe('held');
    expect(result.reason).toContain('Joe');
    expect(result.reason).toContain('detached task completion');
    expect(result.reason).not.toContain('private diagnostic');
    expect(result.reason.length).toBeLessThanOrEqual(160);
    expect(store.state).toEqual(before);
    expect(git).not.toHaveBeenCalled();
    run.readbackRetry.exhausted = false;
    expect((await check()).state).toBe('waiting');
    expect(git).not.toHaveBeenCalled();
});

test.each(['claim', 'swapped-owner', 'duplicate', 'conflict', 'active', 'disabled', 'coverage', 'effect', 'checkpoint-effect', 'active-reader',
    'native-change', 'lost-authority', 'unstable-run', 'cleanup'])('refuses stale or incomplete %s evidence', async scenario => {
    const { run, point, native, gate, coverage, check, git, save, owner, revoke } = fixture();
    if (scenario === 'claim') store.db.prepare('DELETE FROM work_claims WHERE id=?').run(owner.id);
    if (scenario === 'swapped-owner') native.authorId = '1d0f3ad9-0821-448c-8728-5af40b95669d';
    if (scenario === 'duplicate') store.state.coordination!.checkpoints.push({ ...point });
    if (scenario === 'conflict') point.repairResume = {};
    if (scenario === 'active') gate.active = native;
    if (scenario === 'disabled') store.state.coordination!.enabled = false;
    if (scenario === 'coverage') coverage.allAttemptedEffectsKnown = false;
    if (scenario.endsWith('effect')) store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('write',
        workKey(scenario === 'effect' ? owner.work : { ...owner.work, kind: 'checkpoint', id: point.id }), 'uncertain', '{}');
    if (scenario === 'active-reader') store.claimWork({ ...owner.work, kind: 'reconciliation', id: 'recovery:' + run.id }, 'other', 'read');
    const duringRead = ['native-change', 'lost-authority', 'unstable-run', 'cleanup'].includes(scenario);
    if (duringRead) git.mockImplementationOnce(async () => {
        if (scenario === 'native-change') { gate.active = native; save(); }
        if (scenario === 'lost-authority') revoke();
        if (scenario === 'unstable-run') run.error = 'changed';
        return scenario === 'cleanup' ? '' : 'e'.repeat(40) + '\trefs/heads/main\n';
    });
    save();
    expect((await check()).state).toBe(scenario === 'active' ? 'waiting' : 'held');
    expect(point.status).toBe('interrupted');
    expect(run.steps).toHaveLength(1);
    if (!duringRead) expect(git).not.toHaveBeenCalled();
});

test('a failed Overlord journal entry rolls back the official receipt, checkpoint and events together', async () => {
    const { run, point, git } = fixture(), before = structuredClone(store.state);
    await expect(recoverNative(store, run.id, () => true, git as any, result => {
        expect(store.db.isTransaction).toBe(true);
        expect(result).toMatchObject({ state: 'verified', proof: expect.stringMatching(/^[0-9a-f]{64}$/) });
        expect(point.status).toBe('completed');
        store.emit('synthetic', 'synthetic', 'pm');
        throw Error('journal failed');
    })).rejects.toThrow('journal failed');
    expect(store.state).toEqual(before);
});
