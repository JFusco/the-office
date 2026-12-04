import { expect, test } from 'vitest';
import { ciFixture } from '../../../fixtures/ci-repair';
import { deliveryEffectsSettled } from '../../../../server/delivery/recovery/delivery-effects-settled';
import { workKey } from '../../../../src/shared';

test('the recovery guard reads current receipt bodies by delivery work key', () => {
    const { store, job } = ciFixture();
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    const settled = () => deliveryEffectsSettled(store, job.id);
    expect(settled()).toBe(true);

    store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)')
        .run('legacy-intent', key, 'rejected', '{"status":"rejected","dispatchedAt":"sent","notLandedAt":"read back"}');
    expect(settled()).toBe(false);

    store.db.prepare('UPDATE effects SET body=? WHERE id=?')
        .run('{"status":"rejected","dispatchedAt":""}', 'legacy-intent');
    expect(settled()).toBe(true);
});
