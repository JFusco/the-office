import { afterEach, expect, test, vi } from 'vitest';
import * as dispatcher from '../../../server/scheduling/requests';
import { deterministicActions, enqueueCloseoutReconciliation, enqueueRequest } from '../../../server/scheduling/enqueue-request';
import { admissionCursor, admissionsSince } from '../../../server/store/admission-journal';
import { deliveryVisit } from '../../../src/contracts/ticket-progress';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';

afterEach(() => {
    vi.restoreAllMocks();
    cleanupFakes();
});

test('historical deterministic operations cannot be newly admitted', () => {
    const { store } = fakeGitHub();
    const cursor = admissionCursor(store.db);
    for (const action of ['reconcile-time', 'retire-incomplete-history']) {
        expect(deterministicActions.has(action)).toBe(true);
        expect(() => enqueueRequest(store, action)).toThrow('Unknown harness operation');
    }
    expect(admissionCursor(store.db)).toBe(cursor);
});

test('lesson requests use the operations lane and deduplicate only the same revision and coverage', () => {
    const { store } = fakeGitHub();
    const queue = (revision: number, coverage: string) =>
        enqueueRequest(store, 'file-lesson-issue', 'lesson', '', 'delivery', undefined, undefined, revision, coverage);
    const first = queue(1, 'first');
    expect(first).toMatchObject({ lane: 'operations', lessonRepository: store.project.repository });
    expect(queue(1, 'first')).toBe(first);
    expect(queue(2, 'first').id).not.toBe(first.id);
    expect(queue(1, 'second').id).not.toBe(first.id);
});

test('closeout admission commits its delivery visit, journal entry and event once across retry and restart', () => {
    const fixture = fakeGitHub(5, { onDisk: true });
    const { store } = fixture;
    const job = fixture.candidate({ stage: 'closeout', status: 'blocked' });
    store.save();
    const visit = deliveryVisit(store.project.id, job);
    const cursor = admissionCursor(store.db);
    const listener = vi.fn();
    store.listeners.add(listener);
    const admit = () => enqueueRequest(store, 'reconcile-closeout', job.key);
    const save = store.save.bind(store);
    vi.spyOn(store, 'save').mockImplementationOnce(() => {
        save();
        throw new Error('Interrupted admission');
    });
    expect(admit).toThrow('Interrupted admission');
    expect(store.state.coordination?.requests ?? []).toEqual([]);
    expect(admissionsSince(store.db, cursor)).toEqual([]);
    expect(listener).not.toHaveBeenCalled();

    const request = admit();
    expect(admit()).toBe(request);
    expect(request).toMatchObject({ lane: 'delivery', deliveryVisit: { visit, id: request.id } });
    expect(listener).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ kind: 'operation-queued' }));

    const reopened = fixture.reopen().store;
    expect(enqueueRequest(reopened, 'reconcile-closeout', job.key)).toEqual(request);
    expect(admissionsSince(reopened.db, cursor)).toEqual([
        expect.objectContaining({ kind: 'request', ref: request.id, at: request.requestedAt }),
    ]);
    expect(reopened.replay(0).filter(event => event.kind === 'operation-queued')).toHaveLength(1);
    expect(fixture.state.calls).toEqual([]);
});

test('existing callers share the same admission functions and deterministic action set', () => {
    expect(dispatcher.enqueueRequest).toBe(enqueueRequest);
    expect(dispatcher.enqueueCloseoutReconciliation).toBe(enqueueCloseoutReconciliation);
    expect(dispatcher.deterministicActions).toBe(deterministicActions);
});
