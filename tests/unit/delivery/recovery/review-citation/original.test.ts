import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { refusalReview } from './fixture';

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); cleanupFakes(); });

test.each(['other receipt', 'other action', 'other target', 'older step', 'reviewer', 'head', 'paid', 'version', 'earlier receipt', 'other attempt'])(
    'the claimed review rejects an unrelated %s without rewriting its historical result', async fault => {
        const { f, store, job, run, reconcile, reviewer, mutations } = await refusalReview(result => {
            if (fault === 'other receipt') result.receipts.push({ ...result.receipts[0], id: 'extra' });
            if (fault === 'other action') result.receipts[0].action = 'write';
            if (fault === 'other target') result.receipts[0].target = jobOther;
            if (fault === 'head') result.commit = 'a'.repeat(40);
            if (fault === 'paid') result.paidRuns = 1;
        });
        if (fault === 'older step') job.reviewContext!.step = 0;
        if (fault === 'reviewer') reviewer.role = 'developer';
        if (fault === 'version') job.steps.at(-1)!.result.summary = 'Substituted';
        if (fault === 'earlier receipt') job.steps[0].result.receipts = [{ ...job.steps.at(-1)!.result.receipts[0] }];
        if (fault === 'other attempt') {
            const effect = store.getEffect('harness:' + job.id + ':stopped-card:card:block')!;
            store.putEffect({ ...effect, work: { ...effect.work, id: jobOther }, attemptId: reviewer.id,
                id: 'other', status: 'uncertain', payload: {}, target: 'different' });
        }
        const before = structuredClone(job.steps);
        expect((await reconcile()).status).toBe('blocked');
        expect(job.steps).toEqual(before);
        expect(job.status).toBe('blocked');
        expect(run).not.toHaveBeenCalled();
        expect(f.state.mutations).toEqual(mutations);
    });

const jobOther = 'different-job';

test.each(['item', 'project-qualified item', 'unrelated item'])('a differently owned status Effect targeting the %s', async targetKind => {
    const { f, store, job, reconcile, run, mutations } = await refusalReview();
    const route = job.stoppedCard!.route!;
    expect(job.boardUpdates?.some(update => update.item === route.item)).toBeFalsy();
    const block = store.getEffect('harness:' + job.id + ':stopped-card:card:block')!;
    const target = targetKind === 'item' ? route.item :
        route.project + ':' + (targetKind === 'project-qualified item' ? route.item : 'unrelated-card');
    store.putEffect({ ...block, id: 'other-card-write', work: { ...block.work, id: jobOther }, attemptId: jobOther,
        target, status: 'uncertain', payload: { field: route.field }, expectedState: {}, receipt: null, verifiedAt: '' });
    const before = structuredClone(job);
    const request = await reconcile();
    if (targetKind === 'unrelated item') {
        expect(request.status, request.detail).toBe('completed');
        expect(job).toMatchObject({ status: 'queued', stage: 'lead-pr' });
    } else {
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('Another related external operation') });
        expect(job).toEqual(before);
    }
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual(mutations);
});
