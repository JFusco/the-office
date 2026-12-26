import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../../support/fake-github';
import { materializePair } from '../../../../../server/delivery/readiness/major-upgrades/sources';
afterEach(cleanupFakes);

test('the private fetch must resolve to the exact test merge before extracting any archive', async () => {
    const f = fakeGitHub(), execute = vi.fn(async () => 'different');
    await expect(materializePair(execute, f.root, f.store.project.repository, 7,
        { base: BASE, head: HEAD, after: 'c'.repeat(40), candidate: 'test' })).rejects.toThrow(/moved/);
    expect(execute).toHaveBeenCalledTimes(3);
    expect(execute).toHaveBeenCalledWith('/usr/bin/git', expect.arrayContaining([BASE, 'refs/pull/7/merge:refs/heads/test-merge']),
        expect.objectContaining({ replaceEnv: expect.objectContaining({ GIT_TERMINAL_PROMPT: '0' }) }));
});
