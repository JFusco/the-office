import { expect, test } from 'vitest';
import { followupIndex, recoveryIndex } from '../../../server/knowledge/followup-index';
import type { BlockerFollowup } from '../../../src/shared';

test('follow-ups retain first matches by id and source independently, including newly observed rows', () => {
    const legacy = { id: 'legacy', source: { kind: 'job', id: 'a' } } as BlockerFollowup;
    const current = { ...legacy, id: 'job:a' };
    const index = followupIndex([legacy]);
    index.index(current);
    index.index({ ...current });
    expect(index.byId.get('job:a')).toBe(current);
    expect(index.bySource.get('job:a')).toBe(legacy);
    expect(index.bySource.has('ticket:a')).toBe(false);
});

test('recovery lookup matches whole colon-separated parts in saved order and refreshes each pass', () => {
    expect(recoveryIndex(null).size).toBe(0);
    expect(recoveryIndex(undefined).size).toBe(0);
    const row = { status: 'retrying' as const, attempts: 1, nextAt: '', detail: '' };
    const rows = { 'first:abc:tail': row, 'second:abc': row };
    expect(recoveryIndex(rows).get('abc')?.[0]).toBe('first:abc:tail');
    expect(recoveryIndex(rows).has('ab')).toBe(false);
    expect(recoveryIndex({ 'second:abc': row }).get('abc')?.[0]).toBe('second:abc');
});
