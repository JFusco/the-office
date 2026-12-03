import { afterEach, expect, test } from 'vitest';
import { existsSync, lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { spawnCommand } from '../../../../../server/workers/spawn-command';
import { HistoryBudget, historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';
import { pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { scratchHistory } from '../../../../../server/delivery/closeout/covered-alert/fetch-history';
import { localUploadPack, realHistoryFixture } from './git-history-fixture';
import { providerFixture } from './provider-fixture';

afterEach(cleanupFakes);

test('the production HTTPS fetch and private git wrapper are blocked before any live spawn', async () => {
    const f = providerFixture(), pin = await pinHistory(f.store, f.execute, f.record);
    let fetch: {
        program: string; args: string[]; cwd: string; executableMode: number; rootMode: number;
        protocol?: string; globalConfig?: string; host?: string; script: string;
    } | undefined, spawned = false, preSpawnError: unknown;
    const budget = new HistoryBudget(async (program, args, options) => {
        if (!args.includes('fetch')) return spawnCommand(program, args, options);
        fetch = {
            program, args, cwd: options!.cwd!, script: readFileSync(program, 'utf8'), executableMode: lstatSync(program).mode & 0o777,
            rootMode: lstatSync(dirname(program)).mode & 0o777, protocol: options?.replaceEnv?.GIT_ALLOW_PROTOCOL,
            globalConfig: options?.replaceEnv?.GIT_CONFIG_GLOBAL, host: options?.replaceEnv?.GH_HOST,
        };
        try { return await spawnCommand(program, args, { ...options, onSpawn: () => { spawned = true; } }); }
        catch (error) { preSpawnError = error; throw error; }
    });
    const root = budget.root();
    try {
        await expect(scratchHistory(budget, pin)).rejects.toThrow(/could not be fetched/);
        expect(fetch).toMatchObject({
            program: join(root, 'git'), cwd: join(root, 'repo.git'), executableMode: 0o700, rootMode: 0o700,
            protocol: 'https', globalConfig: '/dev/null', host: 'github.com',
            args: expect.arrayContaining(['https://github.com/' + f.store.project.repository + '.git',
                'refs/heads/main:refs/office/target', '--keep', 'http.followRedirects=false']),
        });
        expect(basename(fetch!.program)).toBe('git');
        expect(fetch!.script).toContain('ulimit -f 65536 || exit 125');
        expect(fetch!.script).toContain('exec /usr/bin/git "$@"');
        expect(String(preSpawnError)).toMatch(/blocked under unit tests/);
        expect(spawned).toBe(false);
    } finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});

test('the native receiver rejects a file beyond its inherited file cap', async () => {
    const f = realHistoryFixture({ stale: 'merge-missing', payloadBytes: 32 * 1024 });
    const pin = await pinHistory(f.store, f.execute, f.record);
    const budget = new HistoryBudget(localUploadPack(f.graph.origin), { ...historyLimits, fetchFile: 4 * 1024 });
    const root = budget.root();
    try { await expect(scratchHistory(budget, pin)).rejects.toThrow(/file limit/); }
    finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});

test('the retained aggregate includes temporary files and indexes even after a failed fetch', async () => {
    const f = providerFixture(), pin = await pinHistory(f.store, f.execute, f.record);
    const budget = new HistoryBudget(async (program, args, options) => {
        if (!args.includes('fetch')) return spawnCommand(program, args, options);
        const cwd = options!.cwd!;
        writeFileSync(join(cwd, 'fixture.pack'), Buffer.alloc(4000));
        writeFileSync(join(cwd, 'fixture.idx'), Buffer.alloc(4000));
        writeFileSync(join(dirname(cwd), 'pending-output'), Buffer.alloc(4000));
        throw new Error('Synthetic fetch exit');
    }, { ...historyLimits, fetchFile: 5000, scratch: 11_000 });
    const root = budget.root();
    try { await expect(scratchHistory(budget, pin)).rejects.toThrow(/aggregate limit/); }
    finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});

test.each(['unavailable target', 'moved target', 'unavailable head', 'moved head'] as const)(
    'an %s refuses rather than using another ref, and cleans its scratch', async fault => {
        const f = realHistoryFixture({ shape: 'rebase', stale: 'merge-missing' });
        const ref = fault.endsWith('target') ? 'refs/heads/main' : 'refs/pull/' + f.owner.pr + '/head';
        f.git(fault.startsWith('unavailable') ? ['update-ref', '-d', ref] : ['update-ref', ref, f.graph.start], f.graph.origin);
        await expect(f.poll()).rejects.toThrow(/required ref could not be fetched|fetched ref differs/);
        expect(f.writes).toHaveLength(0);
        expect(f.downloads.length).toBeGreaterThan(0);
        expect(f.downloads.every(call => !existsSync(call.cwd))).toBe(true);
    }
);

test('a retained private ref with the right reported OID still requires a direct commit-type object', async () => {
    const f = realHistoryFixture({ stale: 'merge-missing' });
    const pin = await pinHistory(f.store, f.execute, f.record);
    const local = localUploadPack(f.graph.origin);
    const budget = new HistoryBudget((program, args, options) =>
        args.includes('--batch-check=%(objectname) %(objecttype)') ? Promise.resolve(pin.oid + ' tag\n')
            : local(program, args, options));
    const root = budget.root();
    try { await expect(scratchHistory(budget, pin)).rejects.toThrow(/verified as a commit/); }
    finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});
