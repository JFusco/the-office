import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('merge cannot take the green-only shortcut even after a bot redo', async () => {
    const f = majorFixture();
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    expect(await f.gate()).toBe(true);
    expect(f.job.stage).toBe('validate');
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    await f.step();
    expect(f.job.stage).toBe('merge');
    expect(f.job.steps.map(s => s.stage)).toEqual(['major-checks', 'major-review']);
    expect(await f.gate(true)).toBe(false);
    f.pr.head.sha = f.job.head = 'd'.repeat(40);
    f.pr.merge_commit_sha = 'e'.repeat(40);
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    await f.gate();
    expect(f.job.stage).toBe('validate');
});

test('a changed base or linked issue requires new evidence at dispatch', async () => {
    const f = majorFixture();
    await f.gate(); await f.step(); await f.step();
    f.live.issue = 'later';
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    f.live.issue = '2026-12-26';
    f.live.base = 'd'.repeat(40);
    await expect(f.gate(true)).rejects.toThrow(/stale/);
});
