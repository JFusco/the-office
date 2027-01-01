import { afterEach, expect, test, vi } from 'vitest';
import { activeEffectId } from '../../../../server/delivery/harness/active-effect-id';
import { activeEffectId as harnessId } from '../../../../server/delivery/harness/effect';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { saveEffect } from '../support/marker-records';

afterEach(cleanupFakes);

const base = 'harness:job:draft:head:in-review:lane:card';
const first = base + ':retry-1', second = base + ':retry-2';
const dispatched = '2026-12-31T00:00:00Z';

test('the harness and read-only recovery share attempt selection', () => {
    expect(harnessId).toBe(activeEffectId);
});

test('a missing base or first gap wins over a later saved suffix', () => {
    const { store } = fakeGitHub();
    const job = { id: 'job' };
    saveEffect(store, job, second, 'github-project-status', 'verified', dispatched);
    expect(activeEffectId(store, base)).toBe(base);
    saveEffect(store, job, base, 'github-project-status', 'rejected');
    expect(activeEffectId(store, base)).toBe(first);
    saveEffect(store, job, first, 'github-project-status', 'rejected');
    const read = vi.spyOn(store, 'getEffect'), write = vi.spyOn(store, 'putEffect');
    expect(activeEffectId(store, base)).toBe(second);
    expect(read.mock.calls).toEqual([[base], [first], [second]]);
    expect(write).not.toHaveBeenCalled();
});

test.each(['prepared', 'dispatching', 'uncertain', 'verified', 'rejected'] as const)(
    '%s keeps the current attempt until a dispatched rejection is proven not landed', status => {
        const { store } = fakeGitHub();
        saveEffect(store, { id: 'job' }, base, 'github-project-status', status, status === 'prepared' ? '' : dispatched);
        expect(activeEffectId(store, base)).toBe(base);
        if (status === 'rejected') {
            store.putEffect({ ...store.getEffect(base)!, notLandedAt: '2026-12-31T00:11:00Z' });
            expect(activeEffectId(store, base)).toBe(first);
        }
    });
