import { afterEach, expect, test } from 'vitest';
import { registeredStatusEffect } from '../../../../server/delivery/board/read-status-effect';
import type { EffectIntent } from '../../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

function savedMove() {
    const { store, candidate } = fakeGitHub(), job = candidate();
    const target = { project: 'project', item: 'pr-card', field: 'status', option: 'review' };
    const operation = 'draft:' + job.head + ':in-review', key = operation + ':lane:pr-card';
    const stamp = store.clock.now().toISOString();
    const base: EffectIntent<typeof target & { head: string }> = {
        id: 'harness:' + job.id + ':' + key, work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        attemptId: job.id, operation: 'github-project-status', authorization: 'office-harness', target: 'project:pr-card',
        payload: { ...target, head: job.head }, expectedState: { key }, status: 'uncertain', createdAt: stamp,
        dispatchedAt: stamp, verifiedAt: '', receipt: null, error: 'Response lost', elapsedMs: null,
    };
    const retry = { ...base, id: base.id + ':retry-1' };
    return { store, base, retry, read: () => registeredStatusEffect(store, job, operation, target) };
}

test('only the sent, active attempt identifies a saved Status move', () => {
    const { store, base, retry, read } = savedMove();
    store.putEffect(base);
    expect(read()).toEqual(base);
    store.putEffect({ ...base, status: 'rejected', dispatchedAt: '' });
    expect(read()).toBeUndefined();
    store.putEffect(retry);
    expect(read()).toEqual(retry);
    store.putEffect({ ...base, status: 'verified', verifiedAt: base.dispatchedAt });
    expect(read).toThrow('no unambiguous verified Status revision');
});

test.each(['different target', 'different payload', 'missing base'])('refuses a sent move with %s', mismatch => {
    const { store, base, retry, read } = savedMove();
    if (mismatch === 'missing base') store.putEffect(retry);
    else if (mismatch === 'different target') store.putEffect({ ...base, target: 'project:other' });
    else store.putEffect({ ...base, payload: { ...base.payload, head: 'changed' } });
    expect(read).toThrow('no unambiguous verified Status revision');
});
