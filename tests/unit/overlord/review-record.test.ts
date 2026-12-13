import { expect, test } from 'vitest';
import { digest as receiptDigest, sha } from '../../../server/store/readback-evidence';
import { digest } from '../../../server/overlord/repair-case';
import { reviewRecord } from '../../../server/overlord/review-record';

test('correlates the exact native result even when parsed verdict fields have a different order', () => {
    const head = 'b'.repeat(40), id = digest(['claim', 'approve', head]), fingerprint = digest('target');
    const result = { reason: 'private free text', fingerprint, approved: true, displayOnly: true };
    const comparison = { control: 'original', observed: 'actual', expected: 'expected' };
    const record = reviewRecord({ head, id, fingerprint, comparison, sessions: new Set() }, { session: 'private session', result });
    expect(record).toEqual({ decisionId: id, head, fingerprint, sessionHash: sha('private session'), outcome: 'approved',
        result: receiptDigest(result), comparison: digest(comparison) });
    expect(JSON.stringify(record)).not.toContain('private');
    expect(() => reviewRecord({ head, id, fingerprint, sessions: new Set() },
        { session: 'reader', result: { ...result, approved: 'false' } })).toThrow();
});
