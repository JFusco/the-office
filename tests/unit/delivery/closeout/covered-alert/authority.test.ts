import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coveredAuthority } from '../../../../../server/delivery/closeout/covered-alert/authority';
import type { AssignmentReview } from '../../../../../src/shared';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('owner recovery can be observed while original conflicts and holds protect retirement', () => {
    const f = providerFixture(),
        read = (observation = false) =>
            coveredAuthority(f.delivery, f.record, f.job, f.owner, f.context.stores, f.work.id, observation);
    (f.store.state.coordination!.requests ??= []).push({ key: f.owner.key, status: 'queued' } as any);
    expect(() => read(true)).not.toThrow();
    expect(() => read()).toThrow();
    f.store.state.coordination!.requests![0].key = f.job.key;
    expect(() => read(true)).toThrow();
});

test('the covering job needs its own current or attributable historical admission before either close', async () => {
    const f = providerFixture();
    f.assess();
    f.owner.admission = structuredClone(f.job.admission);
    await expect(f.poll()).rejects.toThrow(/Missing admission/);
    expect(f.writes).toEqual([]);
    expect(f.record.covered).toBeUndefined();
    f.store.state.coordination!.listener.reviews.push({
        id: 'covering-issue-review', key: f.owner.key, queuedAt: f.owner.requestedAt,
        status: 'owned', owner: f.owner.id, prNumber: f.owner.pr
    } as AssignmentReview);
    await f.poll();
    expect(f.job.status).toBe('cancelled');
    expect(f.writes).toEqual(['note', 'close']);
});
