import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('first lead slot waits for hosted checks before starting QA', async () => {
    const f = majorFixture();
    f.job.stage = 'lead-pr';
    await f.step();
    expect(f.job).toMatchObject({ status: 'watching', stage: 'merge', steps: [] });
    expect(f.store.state.workLog ?? []).toHaveLength(0);
});

test.each(['qa', 'lead'])('a blocked %s decision cannot become a passed step', async role => {
    const f = majorFixture();
    await f.gate();
    if (role === 'lead') await f.step();
    f.live.refuse = true;
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('Migration required');
    await expect(f.gate(true)).rejects.toThrow(/stale/);
});
