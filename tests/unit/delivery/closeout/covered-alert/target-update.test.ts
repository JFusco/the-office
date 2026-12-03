import { expect, test, vi } from 'vitest';
import { targetUpdate } from '../../../../../server/delivery/closeout/covered-alert/target-update';

const merge = 'a'.repeat(40), before = 'b'.repeat(40), time = '2026-11-01T10:00:00Z';
const activity = { id: 12, before, after: merge, ref: 'refs/heads/release/main', timestamp: time,
    activity_type: 'pr_merge', actor: { login: 'merge-fixture' } };
const now = Date.parse('2026-11-02T11:00:00Z');
const match = (response: unknown) => targetUpdate(async () => response, 'release/main', merge, 'merge-fixture', time, now);
const tied = { ...activity, id: 13, after: 'c'.repeat(40) };
const older = { ...activity, id: 14, after: 'd'.repeat(40), timestamp: '2026-11-01T09:59:59Z' };
const newer = Array.from({ length: 97 }, (_, index) => ({
    ...activity, id: 100 + index, after: (100 + index).toString(16).padStart(40, '0'), timestamp: '2026-11-01T10:00:01Z',
}));

test('selects a single exact activity from a bounded page covering the merge timestamp', async () => {
    const read = async (path: string) => {
        expect(path).toBe('activity?activity_type=pr_merge&ref=refs%2Fheads%2Frelease%2Fmain&time_period=week&direction=desc&per_page=100');
        return [{ ...activity, id: 13, after: 'c'.repeat(40) }, activity];
    };
    await expect(targetUpdate(read, 'release/main', merge, 'merge-fixture', time, now)).resolves.toEqual({
        before, id: 12, timestamp: time,
    });
});

test('accepts an ordered full page extending past the merge and its ties in one read', async () => {
    const read = vi.fn(async () => [...newer, activity, tied, older]);
    await expect(targetUpdate(read, 'release/main', merge, 'merge-fixture', time, now)).resolves.toEqual({
        before, id: 12, timestamp: time,
    });
    expect(read).toHaveBeenCalledTimes(1);
});

test.each([
    ['ends at the merge timestamp', [...newer, activity, tied, { ...older, timestamp: time }]],
    ['is out of order', [activity, ...newer, tied, older]],
    ['includes a conflicting actor for the landing', [...newer, activity, { ...tied, after: merge, actor: { login: 'other' } }, older]],
    ['includes a conflicting timestamp for the landing', [...newer, activity, tied, { ...older, after: merge }]],
    ['exceeds the requested limit', [...newer, activity, tied, older, { ...older, id: 15, after: 'e'.repeat(40) }]],
] as const)('refuses an activity response that %s', async (_reason, page) => {
    await expect(match(page)).rejects.toThrow(/actual target update/);
});

test.each([
    [], [activity, activity], [{ ...activity, ref: 'release/main' }], [{ ...activity, activity_type: 'push' }],
    [{ ...activity, timestamp: '2026-11-01T10:00:01Z' }], [{ ...activity, actor: { login: 'other' } }],
    [{ ...activity, before: 'b' }], Array.from({ length: 100 }, () => activity),
].map((page, index) => [index, page] as const))('refuses incomplete or contradictory activity page %s', async (_index, page) => {
    await expect(match(page)).rejects.toThrow(/actual target update/);
});

test('refuses inaccessible activity and skips the read outside supported timing', async () => {
    const read = async () => { throw new Error('Synthetic forbidden'); };
    await expect(targetUpdate(read, 'release/main', merge, 'merge-fixture', time, now)).rejects.toThrow(/actual target update/);
    let attempted = false;
    await expect(targetUpdate(async () => { attempted = true; return []; }, 'release/main', merge, 'merge-fixture',
        time, now + 366 * 86_400_000)).rejects.toThrow(/actual target update/);
    expect(attempted).toBe(false);
});
