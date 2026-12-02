import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coveredAuthority } from '../../../../../server/delivery/closeout/covered-alert/authority';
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
