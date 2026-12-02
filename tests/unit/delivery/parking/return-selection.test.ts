import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { returnSelection } from '../../../../server/delivery/parking/return-selection';
afterEach(cleanupFakes);
test('a later park or a new stop cannot inherit an earlier return read', () => {
    const f = fakeGitHub(),
        job = f.candidate({ status: 'blocked', parked: { published: true } as any });
    const s = returnSelection(f.store, job);
    expect(s.current()).toBe(true);
    job.parked = { ...job.parked! };
    expect(s.current()).toBe(false);
    const next = returnSelection(f.store, job);
    job.stop = { at: new Date().toISOString() } as any;
    expect(next.assertCurrent).toThrow();
});
