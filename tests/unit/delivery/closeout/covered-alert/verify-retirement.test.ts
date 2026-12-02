import { afterEach, expect, test } from 'vitest';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { verifyRetirement } from '../../../../../server/delivery/closeout/covered-alert/verify-retirement';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('reconciliation re-reads persisted identity, PM, outbox and provider receipts without dispatch', async () => {
    const f = providerFixture();
    f.assess();
    await f.poll();
    f.reopen();
    const read = () => verifyRetirement(resolve(f.root, 'office.sqlite'), f.store.project, f.job.id, f.execute);
    expect(await read()).toMatchObject({ pm: 'delivery:' + f.job.id, outbox: 'ticket-job:' + f.job.id, closed: 302 });
    f.issue.state = 'open';
    await expect(read()).rejects.toThrow();
    expect(f.writes).toEqual(['note', 'close']);
});
