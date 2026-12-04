import { afterEach, expect, test } from 'vitest';
import { dependabotTrackerEffects } from '../../../../../server/delivery/intake/dependency-bots/dependabot-tracker-effects';
import { cleanupFakes } from '../../support/fake-github';
import { dependabotTrackerFixture, TRACKER_HEAD } from '../../support/dependabot-tracker-fixture';

afterEach(cleanupFakes);

test('uses the exact card receipt even though the other card verified later', () => {
    const f = dependabotTrackerFixture();
    expect(dependabotTrackerEffects(f.store, f.adoption, f.boardValue.item, TRACKER_HEAD)).toMatchObject({
        dispatched: Date.parse(f.cardReceipt.dispatchedAt), verified: Date.parse(f.cardReceipt.verifiedAt), writer: f.cardReceipt.writer,
    });
});

test.each(['missing writer', 'wrong card', 'late PR link', 'late card verification', 'duplicate dispatch', 'unsettled dispatch'])('fails closed for a %s', reason => {
    const f = dependabotTrackerFixture();
    if (reason === 'missing writer') f.cardReceipt.writer = undefined;
    if (reason === 'wrong card') f.cardReceipt.target = 'other-card';
    if (reason === 'late PR link') f.linkReceipt.verifiedAt = f.at('29.098');
    if (reason === 'late card verification') f.cardReceipt.verifiedAt = f.at('39.098');
    if (reason === 'duplicate dispatch' || reason === 'unsettled dispatch') f.store.putEffect({ ...f.cardReceipt,
        id: `${f.cardReceipt.id}:retry-1`, status: reason === 'duplicate dispatch' ? 'verified' : 'uncertain' });
    f.store.putEffect(f.cardReceipt);
    f.store.putEffect(f.linkReceipt);
    expect(dependabotTrackerEffects(f.store, f.adoption, f.boardValue.item, TRACKER_HEAD)).toBeUndefined();
});
