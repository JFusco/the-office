import { afterEach, expect, test } from 'vitest';
import { deliveryEvidence } from '../../../server/scheduling/delivery-evidence';
import { enqueueRequest } from '../../../server/scheduling/requests';
import type { WorkTime } from '../../../src/shared';
import { cleanupFakes, fakeGitHub, BASE } from '../delivery/support/fake-github';
import { STOPPED, update } from '../delivery/attempts/retry-fixture';

afterEach(cleanupFakes);

test('one claim accepts one assignment for this project, stage, stop, head and request', () => {
    const f = fakeGitHub(), { store } = f;
    const job = f.candidate({ status: 'queued', stage: 'validate', stop: { kind: 'transient', at: STOPPED } });
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const claim = store.claimWork(work, 'scheduler', job.stage)!;
    expect(store.claimWork(work, 'other', job.stage)).toBeNull();
    const read = () => deliveryEvidence(store)(job);
    expect(read()).toMatchObject({ claimed: true, accepted: false });
    const run = { id: 'worker', ticket: job.key, claimId: claim.id, lane: 'delivery', stage: 'github-validate',
        requestId: job.id, role: 'qa', status: 'running', startedAt: claim.claimedAt, endedAt: '' } as WorkTime;
    store.state.workLog = [run];
    job.status = 'working';
    delete job.stop; // startWorking clears this before worker dispatch.
    expect(read()).toMatchObject({ accepted: true, visit: claim.deliveryVisit });
    for (const patch of [{ claimId: 'different' }, { stage: 'github-review' }, { requestId: 'other' }, { ticket: 'GH-2' }]) {
        store.state.workLog = [{ ...run, ...patch }];
        expect(read().accepted).toBeFalsy();
    }
    store.state.workLog = [run];
    run.processId = 123;
    expect(read().operation).toBe('Operation started.');
    run.status = 'failed';
    expect(read()).toMatchObject({ accepted: false, operation: 'The worker attempt failed.' });
    run.status = 'running';
    job.head = BASE;
    expect(read().accepted).toBeFalsy();
    job.stop = { kind: 'transient', at: '2026-11-24T18:01:00Z' };
    store.finishClaim(claim.id, 'interrupted');
    expect(read().accepted).toBeFalsy();
    expect(f.state.calls).toEqual([]);
});

test('a saved request is about one stop, never a later failure, a completed refresh or a different revision', () => {
    const f = fakeGitHub(5, { onDisk: true }), { store } = f;
    const job = f.candidate({ status: 'blocked', stage: 'validate', stop: { kind: 'unclassified', at: STOPPED } });
    store.state.workLog = [{ id: 'original', requestId: job.id, ticket: job.key, stage: 'github-validate', status: 'failed' } as WorkTime];
    const request = enqueueRequest(store, 'reconcile-validation', job.key, 'original');
    expect(enqueueRequest(store, 'reconcile-validation', job.key, 'original')).toBe(request);
    expect(deliveryEvidence(store)(job).request).toBe(request);
    const id = request.id;
    request.id = 'different-request';
    expect(deliveryEvidence(store)(job).request).toBeUndefined();
    request.id = id;
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id }, 'scheduler', request.action)!;
    request.status = 'working';
    store.state.workLog!.push({ id: 'reader', claimId: claim.id, requestId: job.id, ticket: job.key,
        startedAt: claim.claimedAt, stage: 'validation-readback', status: 'running', role: 'qa', lane: 'delivery' } as WorkTime);
    expect(deliveryEvidence(store)(job)).toMatchObject({ accepted: true, worker: { id: 'reader' } });
    store.state.workLog!.at(-1)!.status = 'failed';
    store.finishClaim(claim.id, 'completed');
    request.status = 'blocked';
    job.boardUpdates = [update({ stage: 'validate', at: STOPPED })];
    enqueueRequest(store, 'refresh').status = 'completed';
    store.save();
    const reopened = f.reopen().store;
    const saved = reopened.state.coordination!.jobs![0];
    const read = () => deliveryEvidence(reopened)(saved);
    expect(read()).toMatchObject({ request: { id: request.id }, operation: 'Recovery attempt blocked.' });
    saved.stop!.at = '2026-11-24T18:01:00Z';
    expect(read().request).toBeUndefined();
    expect(read().operation).toBe('');
    saved.stop!.at = STOPPED;
    saved.head = BASE;
    expect(read().request).toBeUndefined();
    expect(f.state.calls).toEqual([]);
});
