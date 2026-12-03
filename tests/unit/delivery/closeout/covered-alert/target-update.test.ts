import { expect, test } from 'vitest';
import { targetUpdate } from '../../../../../server/delivery/closeout/covered-alert/target-update';

const merge = 'a'.repeat(40), before = 'b'.repeat(40), time = '2026-11-01T10:00:00Z';
const activity = { id: 12, before, after: merge, ref: 'refs/heads/release/main', timestamp: time,
    activity_type: 'pr_merge', actor: { login: 'merge-fixture' } };
const now = Date.parse('2026-11-02T11:00:00Z');
const match = (response: unknown) => targetUpdate(async () => response, 'release/main', merge, 'merge-fixture', time, now);

test('selects a single exact activity from a bounded page covering the merge timestamp', async () => {
    const read = async (path: string) => {
        expect(path).toBe('activity?activity_type=pr_merge&ref=refs%2Fheads%2Frelease%2Fmain&time_period=week&direction=desc&per_page=100');
        return [{ ...activity, id: 13, after: 'c'.repeat(40) }, activity];
    };
    await expect(targetUpdate(read, 'release/main', merge, 'merge-fixture', time, now)).resolves.toEqual({
        before, id: 12, timestamp: time,
    });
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
