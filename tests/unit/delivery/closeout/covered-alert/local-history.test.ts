import { afterEach, expect, test, vi } from 'vitest';
import { readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { checkoutHistoryRunner, localHistoryComplete, offlineGit } from '../../../../../server/delivery/closeout/covered-alert/local-history';
import { realHistoryFixture } from './git-history-fixture';

afterEach(() => { vi.unstubAllEnvs(); cleanupFakes(); });

test('a foreign origin with the exact commit objects is refused before acquisition', async () => {
    const f = realHistoryFixture();
    f.git(['remote', 'set-url', 'origin', 'https://github.com/fixture/foreign.git']);
    expect(f.git(['cat-file', '-t', f.graph.target])).toBe('commit');
    await expect(f.poll()).rejects.toThrow(/checkout root or origin is ambiguous/);
    expect(f.downloads).toHaveLength(0);
    expect(f.writes).toHaveLength(0);
});

test.each(['shallow', 'promisor config', 'promisor pack', 'partial clone filter'] as const)('recognized %s selects scratch even with all required commits locally', async mode => {
    const f = realHistoryFixture();
    if (mode === 'shallow') writeFileSync(resolve(f.repo, '.git/shallow'), f.graph.landing + '\n');
    if (mode === 'promisor config') f.git(['config', 'remote.origin.promisor', 'true']);
    if (mode === 'promisor pack') writeFileSync(resolve(f.repo, '.git/objects/pack', 'pack-fixture.promisor'), '');
    if (mode === 'partial clone filter') {
        f.git(['config', 'remote.origin.partialclonefilter', 'blob:none']);
        expect(readdirSync(resolve(f.repo, '.git/objects/pack')).some(name => name.endsWith('.promisor'))).toBe(false);
    }
    for (const oid of [f.graph.target, f.graph.landing, f.graph.head])
        expect(f.git(['-c', 'protocol.allow=never', 'cat-file', '-t', oid])).toBe('commit');
    const before = f.snapshot();
    let localProbes = 0;
    f.delivery.execute = (program, args, options) => {
        if (program === 'git' && options?.cwd === f.repo && args[0] === 'cat-file' && args[1]?.startsWith('--batch-check='))
            localProbes++;
        return f.execute(program, args, options);
    };
    await f.poll();
    expect(localProbes).toBe(0);
    expect(f.downloads).toHaveLength(1);
    expect(f.snapshot()).toEqual(before);
    expect(f.writes).toEqual(['note', 'close']);
});

test('multiple configured origin URLs are ambiguous, even if they name the same repository', async () => {
    const f = realHistoryFixture();
    f.git(['config', '--add', 'remote.origin.url', 'git@github.com:' + f.store.project.repository + '.git']);
    const runner = offlineGit(f.execute);
    await expect(localHistoryComplete((args, options) => runner('git', args, { ...options, cwd: f.repo }),
        f.repo, f.store.project.repository)).rejects.toThrow(/origin is ambiguous/);
    expect(f.downloads).toHaveLength(0);
});

test('both porcelain calls deny transports and locks while explicit remote and PR reads retain their routes', async () => {
    vi.stubEnv('GIT_CONFIG_KEY_0', 'core.worktree');
    const visits: string[] = [];
    const runner = checkoutHistoryRunner(async (program, args, options = {}) => {
        visits.push(args.at(-1)!);
        if (args.includes('status')) {
            expect(options.env?.GIT_ALLOW_PROTOCOL).toBe('');
            expect(options.env?.GIT_OPTIONAL_LOCKS).toBe('0');
            expect(options.envRemove).toContain('GIT_CONFIG_KEY_0');
            expect(options.envRemove).toContain('GIT_DIR');
            expect(args).toContain('core.fsmonitor=false');
        } else expect(options.env?.GIT_ALLOW_PROTOCOL).toBeUndefined();
        return '';
    });
    await runner('git', ['status', '--porcelain']);
    await runner('git', ['status', '--porcelain=v2']);
    await runner('git', ['ls-remote', '--heads', 'origin']);
    await runner('gh', ['pr', 'list']);
    expect(visits).toEqual(['--porcelain', '--porcelain=v2', 'origin', 'list']);
});
