import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { replayRetainedBattery } from '../../../../server/overseer/guest/retained-battery';

test('a copied score claim cannot identify the retained battery', () => {
    const bytes = Buffer.from(JSON.stringify({ issue: 808, version: 1, requirements: [{ key: 'BND-DEVICES', result: 'met' }] }));
    expect(replayRetainedBattery(bytes, 'codex')).toBeNull();
});

const receiptPath = process.env.OVERSEER_RETAINED_BATTERY;
test.skipIf(!receiptPath)('the original byte-pinned receipt refuses both readers and preserves its scores', () => {
    const bytes = readFileSync(receiptPath!);
    const raw = JSON.parse(bytes.toString('utf8'));
    for (const [provider, total, gaps] of [['claude', 18, 6], ['codex', 20, 8]] as const) {
        const replay = replayRetainedBattery(bytes, provider);
        expect(replay).toMatchObject({ eligible: false, reason: 'offline-battery', scores: raw.requirements });
        expect(replay!.scores).toHaveLength(24);
        expect(replay!.scores.filter(score => score.result === 'met')).toHaveLength(13);
        expect(replay!.requirements).toHaveLength(total);
        expect(replay!.requirements.filter(score => score.result === 'gap')).toHaveLength(gaps);
    }
    bytes[0] ^= 1;
    expect(replayRetainedBattery(bytes, 'claude')).toBeNull();
});
