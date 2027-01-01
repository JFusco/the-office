import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../../support/fake-github';
import { prepareMajorSource } from '../../../../../server/delivery/readiness/major-upgrades/sources';
afterEach(cleanupFakes);

test('the private fetch must resolve to the exact test merge before extracting any archive', async () => {
    const f = fakeGitHub(), execute = vi.fn(async (_program: string, args: string[]) => args.includes('refs/heads/accepted-base') ? BASE : 'different');
    await expect(prepareMajorSource(execute, f.root, f.store.project, 7,
        { base: BASE, head: HEAD, after: 'c'.repeat(40), candidate: 'test' }, 'qa')).rejects.toThrow(/moved/);
    expect(execute).toHaveBeenCalledTimes(4);
    expect(execute).toHaveBeenCalledWith('/usr/bin/git', expect.arrayContaining(['refs/heads/main:refs/heads/accepted-base', 'refs/pull/7/merge:refs/heads/test-merge']),
        expect.objectContaining({ replaceEnv: expect.objectContaining({ GIT_TERMINAL_PROMPT: '0' }) }));
});

test('a repository outside the configured board owner is rejected before git runs', async () => {
    const f = fakeGitHub(), execute = vi.fn(async () => '');
    const project = { ...f.store.project, repository: 'different-owner/example' };
    await expect(prepareMajorSource(execute, f.root, project, 7,
        { base: BASE, head: HEAD, after: 'c'.repeat(40), candidate: 'test' }, 'qa')).rejects.toThrow(/Invalid public major source/);
    expect(execute).not.toHaveBeenCalled();
});
