import { afterEach, expect, test, vi } from 'vitest';
import { readdirSync, rmdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { checkoutHistoryRunner, localHistoryComplete, offlineGit } from '../../../../../server/delivery/closeout/covered-alert/local-history';
import { candidateStatusSandbox } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';
import { realHistoryFixture } from './git-history-fixture';
import { providerFixture } from './provider-fixture';
import { assertProtectedStatus, branchStatus, shortStatus, traceStatus } from './checkout-status-fixture';

vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    return { ...fs, readdirSync: vi.fn(fs.readdirSync) };
});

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

test.each(['present', 'missing'] as const)('a loose store without a pack directory handles a locally %s target', async target => {
    const f = realHistoryFixture({ shape: 'merge', stale: target === 'missing' ? 'merge-missing' : undefined });
    rmdirSync(resolve(f.repo, '.git', 'objects', 'pack'));
    const before = f.snapshot();
    const targetProbes: string[] = [];
    f.delivery.execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (program === 'git' && options?.cwd === f.repo && args[1]?.startsWith('--batch-check=') &&
            options.input === f.graph.target + '\n') targetProbes.push(result.trimEnd());
        return result;
    };
    await f.poll();
    expect(targetProbes).toContain(f.graph.target + (target === 'missing' ? ' missing' : ' commit'));
    expect(f.downloads).toHaveLength(target === 'missing' ? 1 : 0);
    expect(f.writes).toEqual(['note', 'close']);
    expect(f.snapshot()).toEqual(before);
});

test('an unreadable pack directory refuses local proof', async () => {
    const f = providerFixture(), runner = offlineGit(f.execute);
    const denied = Object.assign(new Error('Synthetic unreadable pack directory'), { code: 'EACCES' });
    vi.mocked(readdirSync).mockImplementationOnce(() => { throw denied; });
    await expect(localHistoryComplete((args, options) => runner('git', args, { ...options, cwd: f.repo }),
        f.repo, f.store.project.repository)).rejects.toBe(denied);
    expect(readdirSync).toHaveBeenLastCalledWith(resolve(f.repo, '.git', 'objects', 'pack'));
});

test('a missing object directory refuses local proof even when its pack directory is absent', async () => {
    const f = providerFixture(), runner = offlineGit(f.execute);
    const pack = resolve(f.repo, '.git', 'objects', 'pack');
    rmdirSync(pack);
    rmdirSync(dirname(pack));
    await expect(localHistoryComplete((args, options) => runner('git', args, { ...options, cwd: f.repo }),
        f.repo, f.store.project.repository)).rejects.toMatchObject({ code: 'ENOENT' });
});

test('both porcelain calls deny transports and locks while explicit remote and PR reads retain their routes', async () => {
    vi.stubEnv('GIT_CONFIG_KEY_0', 'core.worktree');
    const visits: string[] = [];
    const runner = checkoutHistoryRunner(async (program, args, options = {}) => {
        visits.push(args[0] === 'config' ? 'config' : args.at(-1)!);
        if (args[0] === 'config') {
            expect(options.env?.GIT_ALLOW_PROTOCOL).toBe('');
            expect(options.env?.GIT_OPTIONAL_LOCKS).toBe('0');
            expect(options.envRemove).toContain('GIT_CONFIG_KEY_0');
            expect(options.envRemove).toContain('GIT_DIR');
        } else if (program === candidateStatusSandbox) {
            assertProtectedStatus(program, args);
            expect(options).toMatchObject({ readOnly: true, replaceEnv: {
                GIT_ALLOW_PROTOCOL: '', GIT_OPTIONAL_LOCKS: '0', GIT_TRACE2_EVENT: '2',
            } });
            expect(options.replaceEnv).not.toHaveProperty('GIT_CONFIG_KEY_0');
            expect(options.replaceEnv).not.toHaveProperty('GIT_DIR');
            traceStatus(args, options);
        } else expect(options.env?.GIT_ALLOW_PROTOCOL).toBeUndefined();
        return '';
    });
    await runner('git', shortStatus, { cwd: process.cwd() });
    await runner('git', branchStatus, { cwd: process.cwd() });
    await runner('git', ['ls-remote', '--heads', 'origin']);
    await runner('gh', ['pr', 'list']);
    expect(visits).toEqual(['config', '--porcelain', 'config', '--ignore-submodules=none', 'origin', 'list']);
});

test.each(['clean', 'process'] as const)('neither porcelain call dispatches with an applicable %s filter', async filter => {
    const reads = vi.fn(async (_program: string, args: string[]) => {
        if (args[0] === 'config') return 'filter.fixture.' + filter + '\nfixture-value\0';
        if (args[0] === 'ls-files') return 'tracked\0';
        if (args[0] === 'check-attr') return 'tracked\0filter\0fixture\0';
        throw new Error('Unexpected command execution');
    });
    const runner = checkoutHistoryRunner(reads);
    for (const args of [shortStatus, branchStatus])
        await expect(runner('git', args, { cwd: process.cwd() })).rejects.toThrow(/external clean or process filter/);
    expect(reads.mock.calls.map(([, args]) => args[0])).toEqual([
        'config', 'ls-files', 'check-attr', 'config', 'ls-files', 'check-attr',
    ]);
});

test('a filter configured for other paths does not replace candidate status', async () => {
    const runner = checkoutHistoryRunner(async (program, args, options) => {
        if (args[0] === 'config') return 'filter.fixture.clean\nfixture-value\0';
        if (args[0] === 'ls-files') return 'tracked\npath\0';
        if (args[0] === 'check-attr') {
            expect(options?.input).toBe('tracked\npath\0');
            return 'tracked\npath\0filter\0unspecified\0';
        }
        expect(assertProtectedStatus(program, args)).toEqual(shortStatus);
        traceStatus(args, options);
        return ' M tracked';
    });
    await expect(runner('git', shortStatus, { cwd: process.cwd() })).resolves.toBe(' M tracked');
});
