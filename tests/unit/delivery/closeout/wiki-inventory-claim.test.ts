import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../support/fake-github';
import { TIP, wikiInventoryFixture } from '../support/wiki-inventory';

afterEach(cleanupFakes);

test.each(['target', 'attempt'])('a changed %s after admission cannot close the PR', async mode => {
    const f = await wikiInventoryFixture(); await f.mismatch();
    f.pr.base.sha = TIP; await f.observe();
    expect(f.job.status).toBe('queued');
    const baseline = f.state.mutations.length;
    if (mode === 'target') f.state.targetTip = '9'.repeat(40);
    else f.state.runs[0].run_attempt = 2;
    await f.pump();
    expect(f.wait()?.attempt).toBe(1);
    expect(f.wait()?.admitted).toBeUndefined();
    if (mode === 'target') expect(f.wait()).toMatchObject({ base: TIP, target: f.state.targetTip });
    expect(f.job.status).toBe('watching');
    expect(f.job.supersededWikiClose).toBeUndefined();
    expect(f.state.mutations).toHaveLength(baseline);
});

test.each(['success', 'failure'])('a displaced claimed read (%s) preserves the new job disposition', async mode => {
    const f = await wikiInventoryFixture(); await f.mismatch(); f.pr.base.sha = TIP; await f.observe();
    const writes = f.state.mutations.length;
    f.state.fail = (_p, args) => {
        if (args[1]?.includes('/git/trees/')) {
            f.job.status = 'cancelled'; f.job.detail = 'Retired by its new owner';
            return mode === 'failure' ? 'Provider unavailable' : false;
        }
        return false;
    };
    await f.pump();
    expect(f.job).toMatchObject({ status: 'cancelled', detail: 'Retired by its new owner' });
    expect(f.state.mutations).toHaveLength(writes);
});
