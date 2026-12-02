import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coverageRows } from '../../../../../server/delivery/closeout/covered-alert/projections';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('checks the original PM and stored outbox identity separately', () => {
    const f = providerFixture();
    expect(coverageRows(f.store, f.job, true, false)).toMatchObject({
        pm: 'delivery:' + f.job.id,
        outbox: 'ticket-job:' + f.job.id
    });
    f.store.state.outbox[0].id = 'other';
    expect(() => coverageRows(f.store, f.job, true, false)).toThrow();
});
