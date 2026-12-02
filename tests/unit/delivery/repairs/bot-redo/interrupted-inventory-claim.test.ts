import { afterEach, expect, test } from 'vitest';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { wikiInventoryClaim } from '../../../../../server/delivery/closeout/wiki-inventory-claim';
import { cleanupFakes } from '../../support/fake-github';
import { TIP, wikiInventoryFixture } from '../../support/wiki-inventory';

afterEach(cleanupFakes);

test.each(['owned', 'unbound', 'uncertain write', 'verified write', 'competing claim'])('restart of %s interrupted check', async mode => {
    const f = await wikiInventoryFixture(true); await f.mismatch();
    f.pr.base.sha = TIP; await f.observe();
    const work = { projectId: f.store.project.id, kind: 'delivery' as const, id: f.job.id };
    const claim = f.store.claimWork(work, 'fixture', 'merge')!;
    f.job.status = 'working';
    // Persist exactly the point the real step reaches before it starts its proof reads.
    if (mode !== 'unbound') withAssignment(claim, 'delivery', () => wikiInventoryClaim(f.delivery, f.job, f.adoption, f.redo()));
    if (mode.endsWith('write')) {
        const original = f.store.getEffect(f.redo().effectId!)!;
        f.store.putEffect({ ...original, id: 'other-write', operation: 'test-write', status: mode === 'verified write' ? 'verified' : 'uncertain' });
    }
    f.store.save(); f.restart();
    expect(f.job.status).toBe('interrupted');
    if (mode === 'competing claim') f.store.claimWork(work, 'other', 'merge');
    f.state.targetTip = '8'.repeat(40);
    const claims = f.claims(), writes = f.state.mutations.length;
    for (let poll = 0; poll < 2; poll++) {
        await f.observe();
        if (mode === 'owned') await f.pump();
        expect(f.job.status).toBe(mode === 'owned' ? 'watching' : 'interrupted');
        expect(f.claims()).toEqual(claims); expect(f.state.mutations).toHaveLength(writes);
        expect(f.wait()?.job).toBe(work.id);
    }
});
