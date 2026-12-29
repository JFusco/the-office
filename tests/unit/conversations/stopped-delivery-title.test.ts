import { expect, test } from 'vitest';
import { stoppedDeliveryTitle } from '../../../server/conversations/stopped-delivery-title';

const job = (extra: Record<string, unknown> = {}) => ({ key: 'GH-7', stage: 'draft', ...extra }) as Parameters<typeof stoppedDeliveryTitle>[0];

test('a stopped delivery is titled by the cause the harness recorded, never by its wording', () => {
    expect(stoppedDeliveryTitle(job({ stop: { kind: 'uncertain-effect' } }))).toBe('GH-7 delivery stopped at draft PR');
    for (const kind of ['hold', 'authority', 'release-marker'])
        expect(stoppedDeliveryTitle(job({ stop: { kind } })), kind).toBe('GH-7 needs your decision');
    expect(stoppedDeliveryTitle(job({ parked: { published: true } }))).toBe('GH-7 needs your decision');
    // A park waiting on a release, a pause, a stop of no recorded cause and none at all name the stage.
    for (const extra of [{ parked: { published: true, release: {} } }, { stop: { kind: 'paused' } }, { stop: { kind: 'transient' } }, {}])
        expect(stoppedDeliveryTitle(job(extra))).toBe('GH-7 delivery stopped at draft PR');
    expect(stoppedDeliveryTitle(job({ stage: 'lead-pr', detail: 'Decision needed: choose' }))).toBe('GH-7 delivery stopped at Sam’s PR review');
});
