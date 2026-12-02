import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, HEAD } from '../../support/fake-github';
import { landedFix } from '../../../../../server/delivery/closeout/covered-alert/landed-fix';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('reads exact merged delta and current target with the provider-fixed advisory', async () => {
    const f = providerFixture(),
        read = (cited = HEAD) => landedFix(f.delivery, f.record, f.owner, cited, false);
    expect((await read()).versions).toEqual({ before: ['1.0.0'], landed: ['2.0.0'], current: ['2.0.0'] });
    await expect(read('9'.repeat(40))).rejects.toThrow(/cited/);
    f.state.notAncestor = true;
    await expect(read()).rejects.toThrow();
    f.state.notAncestor = false;
    f.pr.base.ref = 'other';
    await expect(read()).rejects.toThrow();
});
