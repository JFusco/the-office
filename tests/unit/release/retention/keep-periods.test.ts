import { expect, test } from 'vitest';
import { keepPeriods } from '../../../../server/release/retention/keep-periods';

const set = (operation: string, at: string, layout = 'A', deployed = true) => ({ operation, at, layout, deployed });

test('the newest five successful sets survive gaps and failures, irrespective of input order', () => {
    const history = Array.from({ length: 8 }, (_, n) => set('v' + n, '2020-01-0' + (n + 1) + 'T00:00:00Z'));
    history.push(set('failed', '2021-01-01T00:00:00Z', 'A', false), set('future', '2030-01-01T00:00:00Z'));
    const now = new Date('2026-12-12T16:00:00Z');
    const result = keepPeriods(history, now);
    expect(result).toEqual(keepPeriods(history.reverse(), now));
    expect([...result].filter(([, r]) => r.includes('latest')).map(([id]) => id)).toEqual(['v7', 'v6', 'v5', 'v4', 'v3']);
    expect(result.has('v2')).toBe(false);
    expect(result.get('failed')).toEqual(['deployment-unverified']);
    expect(result.get('future')).toEqual(['future']);
});

test('days and Monday weeks follow Eastern midnight across a DST change', () => {
    const retained = keepPeriods([
        set('saturday', '2026-03-08T04:59:00Z'), set('sunday', '2026-03-08T05:00:00Z'),
        set('later', '2026-03-09T03:59:00Z'), set('monday', '2026-03-09T04:00:00Z'),
        set('last-day', '2026-02-08T13:00:00Z'), set('too-old', '2026-02-07T13:00:00Z'),
        set('last-month', '2025-04-30T13:00:00Z'), set('outside', '2025-03-31T13:00:00Z'),
    ], new Date('2026-03-09T10:00:00Z'));
    expect(retained.get('saturday')).toContain('days');
    expect(retained.get('sunday')).not.toContain('days');
    for (const id of ['later', 'monday']) expect(retained.get(id)).toEqual(expect.arrayContaining(['days', 'weeks']));
    expect(retained.get('last-day')).toContain('days');
    expect(retained.get('too-old') || []).not.toContain('days');
    expect(retained.get('last-month')).toContain('months');
    expect(retained.has('outside')).toBe(false);
});

test('both sides of a transition and the last successful retired layout remain protected', () => {
    const history = Array.from({ length: 6 }, (_, n) => set('v' + n, '2020-01-0' + (n + 3) + 'T00:00:00Z', 'new'));
    history.push(set('failed', '2020-01-02T00:00:00Z', 'old', false), set('retired', '2020-01-01T00:00:00Z', 'old'));
    const result = keepPeriods(history, new Date('2026-12-12T16:00:00Z'));
    expect(result.get('v0')).toContain('layout-change');
    expect(result.get('failed')).toContain('layout-change');
    expect(result.get('retired')).toContain('last-of-layout');
});
