import { expect, test } from 'vitest';
import { officeDate, officeTime } from '../../../src/contracts/office-time';

test.each([
    ['2026-12-03T20:45:31.000Z', 'Dec 3, 2026 at 3:45:31 PM EST'],
    ['2026-12-04T20:45:31.000Z', 'Dec 4, 2026 at 3:45:31 PM EST'],
    ['2026-07-04T02:15:05Z', 'Jul 3, 2026 at 10:15:05 PM EDT'],
    ['2026-11-01T05:30:00Z', 'Nov 1, 2026 at 1:30:00 AM EDT'],
    ['2026-11-01T06:30:00Z', 'Nov 1, 2026 at 1:30:00 AM EST'],
])('renders the exact local second for %s', (instant, label) => {
    expect(officeTime(instant, 'second')).toBe(label);
});

test('does not infer instants from calendar days, unzoned clocks, or missing values', () => {
    for (const value of ['2026-12-04', '2026-12-04T12:00:00', 'invalid', null])
        expect(officeTime(value)).toBe('Time unavailable');
    expect(officeTime('2026-12-02T20:49:55.922Z', 'exact')).toBe('Dec 2, 2026 at 3:49:55.922 PM EST');
    expect(officeTime('2026-07-04T02:15:05Z', 'day')).toBe('Jul 3, 2026');
});

test('formats calendar dates without changing their day or normalizing invalid history', () => {
    expect(officeDate('2026-11-01')).toBe('Nov 1, 2026');
    expect(officeDate('2026-02-30')).toBe('2026-02-30');
});
