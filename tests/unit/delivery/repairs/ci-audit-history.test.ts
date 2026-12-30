import { expect, test, vi } from 'vitest';
import { rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { instructionRead } from '../../../fixtures/ci-repair';
import { setup } from '../../../fixtures/ci-diagnosis';
import { mergeRetry } from '../../../fixtures/merge-retry';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { verifyMergeActions } from '../../../../server/delivery/closeout/closeout';
import { reconcileCIDiagnosis } from '../../../../server/delivery/repairs/reconcile-ci-diagnosis';

const otherCalls = (calls: { bin: string; args: string[] }[]) => calls.filter(call => !instructionRead(call));

test.each(['passed', 'blocked', 'external'] as const)('an older %s audit without input bindings never clears the original attempt', async verdict => {
    const f = setup();
    if (verdict === 'blocked') f.audit.outcome = 'blocked';
    if (verdict === 'external') f.audit.calls[0].classification = 'external';
    f.putWorker('ci-recovery-original-readback', true, f.audit);
    const reconcile = claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    if (verdict === 'passed') await expect(reconcile).rejects.toThrow('Retained CI audit diagnostic input or log-cache evidence changed or is missing');
    else await expect(reconcile).resolves.toBe(false);
    expect(f.runs()).toBe(0);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
});

test('two historical reviews remain in conflict through restart and loss of the writer and a reader', async () => {
    const f = setup(true);
    f.putWorker('ci-recovery-original-readback', true, f.audit);
    const other = structuredClone(f.audit);
    other.calls[0].classification = 'unknown';
    const second = f.putWorker('ci-recovery-original-readback', true, other);
    const check = () => claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    await expect(check()).rejects.toThrow('disagree');
    await expect(check()).rejects.toThrow('disagree');
    expect(f.runs()).toBe(0);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    f.store.state.workLog = f.store.state.workLog!.filter(w => w.id !== f.original.id && w.id !== second.id);
    f.job.status = 'blocked';
    const { store, delivery } = f.reopen();
    const job = delivery.jobs.find(j => j.id === f.job.id)!;
    expect(store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all()).toHaveLength(2);
    await expect(claimedDelivery(store, job, () => reconcileCIDiagnosis(delivery, job, f.roots))).rejects.toThrow('disagree');
    job.stage = 'closeout';
    const { calls } = mergeRetry({ ...f, store, delivery });
    const close = () => claimedDelivery(store, job, () => verifyMergeActions(delivery, job));
    await expect(close()).rejects.toThrow('disagree');
    const repair = { ...job, id: crypto.randomUUID(), key: 'GH-600', status: 'completed' as const };
    delivery.jobs.push(repair);
    job.ciFollowupKey = repair.key;
    await expect(close()).rejects.toThrow('disagree');
    expect(calls).toEqual([]);
    expect(job.ciRecoveryNoWriteProof).toBeUndefined();
    expect(otherCalls(f.calls)).toEqual([]);
});

test.each([false, true])('a completed follow-up imports historical readers on first closeout with disagreement=%s', async disagree => {
    const f = setup(true);
    f.useNativeFixture();
    const first = f.putWorker('ci-recovery-original-readback', true, f.audit);
    const second = f.putWorker('ci-recovery-original-readback', true, {
        ...f.audit, calls: f.audit.calls.map(call => ({ ...call, classification: disagree ? 'unknown' : call.classification })),
    });
    const repair = { ...f.job, id: crypto.randomUUID(), key: 'GH-600', status: 'completed' as const };
    f.delivery.jobs.push(repair);
    Object.assign(f.job, { stage: 'closeout', ciFollowupKey: repair.key });
    const rows = (store = f.store) => store.db.prepare('SELECT reader FROM ci_diagnosis_audits ORDER BY reader').all();
    expect(rows()).toEqual([]);
    const close = claimedDelivery(f.store, f.job, () => verifyMergeActions(f.delivery, f.job));
    if (disagree) await expect(close).rejects.toThrow('disagree');
    else await expect(close).resolves.toContain('repair GH-600 merged');
    const readers = [first.id, second.id].sort().map(reader => ({ reader }));
    expect(rows()).toEqual(readers);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    if (disagree) {
        const { store, delivery } = f.reopen();
        const job = delivery.jobs.find(j => j.id === f.job.id)!;
        store.state.workLog = store.state.workLog!.filter(w => w.id !== second.id);
        const dispatch = vi.spyOn(delivery.engine.agents, 'run').mockRejectedValue(new Error('Unexpected audit dispatch'));
        await expect(claimedDelivery(store, job, () => verifyMergeActions(delivery, job))).rejects.toThrow('disagree');
        expect(rows(store)).toEqual(readers);
        expect(dispatch).not.toHaveBeenCalled();
    }
    expect(f.runs()).toBe(0);
    expect(f.calls).toEqual([]);
});

test.each([
    ['closeout', false], ['closeout', true], ['ci-recovery', false], ['ci-recovery', true],
] as const)('%s checks an unsealed legacy checkpoint with a later disagreement=%s', async (stage, disagree) => {
    const f = setup(true);
    f.useNativeFixture();
    await claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots));
    const saved = structuredClone(f.job.ciRecoveryNoWriteProof)!;
    f.store.db.exec('DELETE FROM ci_diagnosis_audits'); // Import the historical proof and readers on recheck.
    writeFileSync(resolve(f.root, 'sessions', f.original.id, 'completed-output.json'), '{}');
    const readers = [saved.readerWorkerId];
    if (disagree) {
        const later = f.putWorker('ci-recovery-original-readback', true, { ...f.audit, outcome: 'blocked' });
        readers.push(later.id);
    }
    f.job.stage = stage;
    const recheck = async () => stage === 'closeout' ? verifyMergeActions(f.delivery, f.job) : reconcileCIDiagnosis(f.delivery, f.job, f.roots);
    await expect(claimedDelivery(f.store, f.job, recheck)).rejects.toThrow(disagree ? 'disagree' : 'checkpoint');
    expect(f.job.ciRecoveryNoWriteProof).toEqual(saved);
    expect(f.runs()).toBe(1);
    expect(otherCalls(f.calls)).toEqual([]);
    const { store } = f.reopen();
    expect(store.db.prepare('SELECT reader FROM ci_diagnosis_audits ORDER BY reader').all())
        .toEqual(readers.sort().map(reader => ({ reader })));
});

test('an observed unsealed legacy checkpoint stays refused after file removal and restart', async () => {
    const f = setup(true);
    const path = resolve(f.root, 'sessions', f.original.id, 'completed-output.json');
    writeFileSync(path,
        JSON.stringify({ outcome: 'needs-human', issue: 0, summary: 'Provider download failure; no writes', receipts: [] }));
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).rejects.toThrow('checkpoint');
    expect(f.runs()).toBe(0);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    rmSync(path);
    const { store, delivery } = f.reopen();
    const job = delivery.jobs.find(j => j.id === f.job.id)!;
    const dispatch = vi.spyOn(delivery.engine.agents, 'run').mockRejectedValue(new Error('Unexpected audit dispatch'));
    await expect(claimedDelivery(store, job, () => reconcileCIDiagnosis(delivery, job, f.roots))).rejects.toThrow('checkpoint');
    expect(dispatch).not.toHaveBeenCalled();
    expect(job.ciRecoveryNoWriteProof).toBeUndefined();
});

test('an incomplete audit is retained on first refusal and still blocks a favorable reader after restart', async () => {
    const f = setup(true);
    const pass = structuredClone(f.audit);
    Object.assign(f.audit, { outcome: 'blocked', completeNativeExecution: false, noExternalWrites: false });
    await expect(claimedDelivery(f.store, f.job, () => reconcileCIDiagnosis(f.delivery, f.job, f.roots))).rejects.toThrow('audit identity');
    const reader = f.store.state.workLog!.find(w => w.stage === 'ci-recovery-original-readback')!;
    expect(f.store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all()).toEqual([{ reader: reader.id }]);
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    f.store.state.workLog = f.store.state.workLog!.filter(w => w.id !== reader.id);
    f.putWorker('ci-recovery-original-readback', true, pass);
    const { store, delivery } = f.reopen();
    const job = delivery.jobs.find(j => j.id === f.job.id)!;
    const dispatch = vi.spyOn(delivery.engine.agents, 'run').mockRejectedValue(new Error('Unexpected audit dispatch'));
    await expect(claimedDelivery(store, job, () => reconcileCIDiagnosis(delivery, job, f.roots))).rejects.toThrow('disagree');
    expect(store.db.prepare('SELECT reader FROM ci_diagnosis_audits').all()).toHaveLength(2);
    expect(dispatch).not.toHaveBeenCalled();
    expect(job.ciRecoveryNoWriteProof).toBeUndefined();
});
