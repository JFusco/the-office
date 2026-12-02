import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { TIP, wikiInventoryFixture } from '../../support/wiki-inventory';

afterEach(cleanupFakes);

test('a second job cannot consume or overwrite the original job’s wait', async () => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    const originalWait = structuredClone(f.wait());
    const other = { ...f.job, id: 'other-job' };
    f.delivery.jobs.push(other);
    f.job.mergeApprovalRequired = true;
    f.pr.base.sha = TIP; await f.observe();
    expect(other.status).toBe('watching'); expect(f.wait()).toEqual(originalWait);
});

test('a delayed observation cannot queue a job its owner cancelled', async () => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    const wait = structuredClone(f.wait()); f.pr.base.sha = TIP;
    f.state.fail = (_p, args) => {
        if (args[1]?.includes('/git/ref/heads/')) { f.job.status = 'cancelled'; f.job.detail = 'Cancelled by owner'; }
        return false;
    };
    await f.observe();
    expect(f.job).toMatchObject({ status: 'cancelled', detail: 'Cancelled by owner' });
    expect(f.wait()).toEqual(wait);
});
