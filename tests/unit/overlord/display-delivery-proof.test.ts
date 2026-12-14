import { expect, test } from 'vitest';
import { verifiedDisplayDelivery } from '../../../server/overlord/display-delivery-proof';
import { withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import type { Follow } from '../../../server/overlord/follow-repair';
import { digest } from '../../../server/overlord/repair-case';
import { laterDisplay } from '../incidents/later-display-fixture';
import { displayDelivery } from './display-delivery-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';

test('confirmation needs both independent decisions, the approved candidate and every original verified publication', async () => {
    const f = laterDisplay(), { data } = await checkpointFixture();
    const result = await withFollowCheckpoint(data, true, async ({ store }) => {
        const row = displayDelivery(f, store);
        const accepted = (change?: Partial<Follow>) => verifiedDisplayDelivery({ ...row, ...change }, f.spec, store, diagnostic.repositoryId);
        expect(accepted()).toBe(true);
        expect(accepted({ issue: 40 })).toBe(false);
        expect(accepted({ candidate: { ...row.candidate!, testDigest: digest('other') } })).toBe(false);
        expect(accepted({ review: undefined })).toBe(false);
        expect(accepted({ reviews: { approve: row.reviews!.approve } })).toBe(false);
        for (const patch of [{ outcome: 'refused' as const }, { sessionHash: row.reviews!.approve!.sessionHash },
            { comparison: digest('another') }, { decisionId: digest('other claim') }])
            expect(accepted({ reviews: { ...row.reviews, preflight: { ...row.reviews!.preflight!, ...patch } } })).toBe(false);
        for (const id of Object.values(row.verified)) {
            const effect = store.getEffect(id)!;
            store.putEffect({ ...effect, status: 'uncertain' });
            expect(accepted()).toBe(false);
            store.putEffect({ ...effect, work: { ...effect.work, id: digest('other') } });
            expect(accepted()).toBe(false);
            store.putEffect(effect);
        }
        return accepted();
    });
    expect(result).toBe(true);
});
