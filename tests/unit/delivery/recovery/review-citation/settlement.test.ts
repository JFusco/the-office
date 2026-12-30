import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { citedSettlement } from '../../../../../server/delivery/recovery/review-citation/settlement';
import { syncInvestigations } from '../../../../../server/it/investigations/ledger';
import { boardReview, refusalReview } from './fixture';

afterEach(() => { vi.unstubAllEnvs(); vi.useRealTimers(); vi.restoreAllMocks(); cleanupFakes(); });

test.each(['worker', 'board'])('the %s citation requires each exact producer field, never its detail or a substring', async kind => {
    const { store, job, reviewer, result } = kind === 'worker' ? await refusalReview() : await boardReview();
    const receipt = result.receipts[0];
    const read = (change = {}) => citedSettlement(store, job, reviewer, { ...receipt, ...change });
    expect(read({ detail: '' })).toBeDefined();
    if (kind === 'board') expect(read({ id: 'effect:' + receipt.id })).toBeDefined();
    for (const key of ['id', 'action', 'target'] as const)
        expect(read({ [key]: receipt[key] + '-another', detail: JSON.stringify(receipt) })).toBeUndefined();
    expect(read({ verified: true })).toBeUndefined();
});

test.each(['rejected', 'unconfirmed', 'subject', 'request', 'admission', 'writer', 'head', 'proof', 'target', 'other effect'])(
    'a missing or changed board %s leaves the original stop intact', async fault => {
        const { store, job, effect, original, run, reconcile, f, mutations } = await boardReview();
        if (fault === 'rejected') store.putEffect({ ...effect, status: 'uncertain' });
        if (fault === 'unconfirmed') store.putEffect({ ...effect, notLandedAt: undefined });
        if (fault === 'subject') store.putEffect({ ...effect, work: { ...effect.work, id: 'unrelated' } });
        if (fault === 'request') original.status = 'blocked';
        if (fault === 'admission') original.boardMiss!.effect = 'different';
        if (fault === 'writer') original.boardMissSettlement!.writer = 'other';
        if (fault === 'head') job.baseBoardPreflight!.acceptedHead = '7'.repeat(40);
        if (fault === 'proof') original.boardMissSettlement!.acceptedDigest = 'f'.repeat(64);
        if (fault === 'target') job.baseBoardPreflight!.targetRef = 'changed';
        if (fault === 'other effect') store.putEffect({ ...effect, id: 'other', status: 'uncertain' });
        const before = structuredClone(job.steps);
        expect((await reconcile()).status).toBe('blocked');
        expect(job.steps).toEqual(before);
        expect(job.status).toBe('blocked');
        expect(run).not.toHaveBeenCalled();
        expect(f.state.mutations).toEqual(mutations);
    });

test.each(['entry', 'resolution', 'source', 'decision', 'restart', 'another job', 'earlier writer'])(
    'a stale worker %s cannot be cited even when the later review is sealed', async fault => {
        const { store, job, entry, work, reviewer, result } = await refusalReview();
        if (fault === 'entry') entry.status = 'blocked';
        if (fault === 'resolution') entry.resolution!.receipt = 'worker:' + work.id;
        if (fault === 'source') entry.source.requestId = 'another-job';
        if (fault === 'decision') job.writerRestarts![0].quotaDecision!.proof = '8'.repeat(64);
        if (fault === 'restart') delete job.writerRestarts;
        if (fault === 'another job') job.id = 'another';
        if (fault === 'earlier writer') reviewer.startedAt = work.startedAt;
        expect(citedSettlement(store, job, reviewer, result.receipts[0])).toBeUndefined();
    });

test('a changed approval still cannot settle its citation after consecutive IT passes', async () => {
    const { f, store, job, entry, reconcile, run, mutations } = await refusalReview();
    const decision = job.writerRestarts![0].quotaDecision!, proof = decision.proof;
    decision.proof = '8'.repeat(64);
    const before = structuredClone(job);
    for (let pass = 0; pass < 2; pass++) {
        syncInvestigations(store);
        expect(entry.status).toBe('blocked');
        expect(entry.resolution).toBeUndefined();
    }
    expect((await reconcile()).status).toBe('blocked');
    expect(job).toEqual(before);

    decision.proof = proof;
    syncInvestigations(store);
    const request = await reconcile();
    expect(request.status, request.detail).toBe('completed');
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});
