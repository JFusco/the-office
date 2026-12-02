import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { protectedAlertOriginal } from '../../../../../server/delivery/closeout/covered-alert/protect-original';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('persisted recognition binds the exact original stop and session', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    expect(protectedAlertOriginal(f.store, f.job)).toBe(true);
    f.work.sessionId = 'other';
    expect(protectedAlertOriginal(f.store, f.job)).toBe(false);
});
