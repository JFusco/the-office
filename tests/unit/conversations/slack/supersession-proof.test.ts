import { expect, test } from 'vitest';
import { boundReplacementRequest, supersedingDelivery } from '../../../../server/conversations/slack/supersession-proof';
import { supersedeSlackDelivery } from '../../../../server/conversations/slack/supersede-delivery';
import { supersessionFixture } from './fixture';

test('a newer verified message alone cannot hide the original warning; explicit proof can', () => {
    const f = supersessionFixture(); try {
        expect(supersedingDelivery(f.store.state, f.delivery)).toBeUndefined();
        supersedeSlackDelivery(f.store, f.input); expect(supersedingDelivery(f.store.state, f.delivery)?.id).toBe('replacement');
        expect(f.delivery.status).toBe('uncertain');
    } finally { f.close(); }
});
test.each(['recipient', 'workspace', 'type', 'status', 'text', 'receipt', 'context', 'project', 'source', 'missing', 'missing-reason', 'invalid-time'])('live proof rejects changed %s evidence', change => {
    const f = supersessionFixture(); try {
        supersedeSlackDelivery(f.store, f.input);
        if (change === 'recipient') f.replacement.targetId = 'UOTHER';
        if (change === 'workspace') f.replacement.workspaceId = 'TOTHER';
        if (change === 'type') f.replacement.targetType = 'channel';
        if (change === 'status') f.replacement.status = 'uncertain';
        if (change === 'text') f.replacement.text = 'Edited after verification';
        if (change === 'receipt') f.replacement.permalink = 'https://fixture.slack.com/archives/D123/p0';
        if (change === 'context') f.human.ticket = 'GH-999';
        if (change === 'project') f.store.state.project!.id = 'other';
        if (change === 'source') f.delivery.text = 'Changed source';
        if (change === 'missing') f.store.state.slackDeliveries = [f.delivery];
        if (change === 'missing-reason') delete (f.delivery.supersededBy as any).reason;
        if (change === 'invalid-time') f.delivery.supersededBy!.at = 'not-a-date';
        expect(supersedingDelivery(f.store.state, f.delivery)).toBeUndefined();
    } finally { f.close(); }
});

test('an Overseer proof holds only while the replacement request names its original; an operator proof keeps its historical rules', () => {
    const f = supersessionFixture(); try {
        const actor = { kind: 'overseer' as const, incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'a'.repeat(64) };
        supersedeSlackDelivery(f.store, f.input);
        expect(supersedingDelivery(f.store.state, f.delivery)?.id).toBe('replacement');
        // The same proof written by the Overseer needs the explicit binding to stand.
        f.delivery.supersededBy = { ...f.delivery.supersededBy!, actor };
        expect(supersedingDelivery(f.store.state, f.delivery)).toBeUndefined();
        f.human.slackReplacement = { originalDeliveryId: 'delivery', reason: 'bound' };
        expect(supersedingDelivery(f.store.state, f.delivery)?.id).toBe('replacement');
        expect(boundReplacementRequest(f.store.state, f.delivery, f.replacement)?.id).toBe(f.human.id);
        f.human.slackReplacement = { originalDeliveryId: 'another', reason: 'bound elsewhere' };
        expect(supersedingDelivery(f.store.state, f.delivery)).toBeUndefined();
        delete f.delivery.supersededBy!.actor;
        expect(supersedingDelivery(f.store.state, f.delivery)?.id).toBe('replacement');
    } finally { f.close(); }
});
