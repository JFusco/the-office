import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { candidateStatusAvailable, protectedCheckoutStatus } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';
import { spawnCommand } from '../../../../../server/workers/spawn-command';
import { realHistoryFixture, syntheticGit } from './git-history-fixture';
import { assertProtectedStatus, branchStatus, shortStatus, traceStatus } from './checkout-status-fixture';

afterEach(cleanupFakes);

test('rejects other commands before dispatch and suppresses private launch diagnostics', async () => {
    const execute = vi.fn(async () => { throw new Error('private command details'); });
    const options = { cwd: process.cwd() };
    await expect(protectedCheckoutStatus(execute, ['status', '--ignored'], options)).rejects.toThrow(/supported inspection scope/);
    expect(execute).not.toHaveBeenCalled();
    const result = protectedCheckoutStatus(execute, shortStatus, options);
    await expect(result).rejects.toThrow(/Protected candidate status was unavailable/);
    await expect(result).rejects.not.toThrow(/private command details/);
});

test('rejects missing and over-limit evidence even when status reports clean', async () => {
    const options = { cwd: process.cwd() };
    await expect(protectedCheckoutStatus(async () => '', shortStatus, options)).rejects.toThrow(/helper-free cleanliness/);
    await expect(protectedCheckoutStatus(async (program, args, command) => {
        assertProtectedStatus(program, args);
        command?.onOutput?.('stderr', 'x'.repeat(128 * 1024));
        traceStatus(args, command);
        return '';
    }, shortStatus, options)).rejects.toThrow(/exceeded its inspection limit/);
});

test.runIf(!candidateStatusAvailable())('an unsupported installation cannot dispatch native status', async () => {
    await expect(protectedCheckoutStatus(spawnCommand, shortStatus, { cwd: process.cwd() }))
        .rejects.toThrow(/Protected candidate status was unavailable/);
});

test.runIf(candidateStatusAvailable())('native status preserves both forms and the linked index for clean, dirty and untracked files', async () => {
    const f = realHistoryFixture({ realCandidate: true });
    const { path, index, file } = f.candidate!;
    const options = { cwd: path };
    const originalIndex = readFileSync(index);
    await expect(protectedCheckoutStatus(f.execute, shortStatus, options)).resolves.toBe('');
    await expect(protectedCheckoutStatus(f.execute, branchStatus, options))
        .resolves.toBe('# branch.oid ' + f.graph.start + '\0# branch.head ' + f.job.branch + '\0');
    writeFileSync(file, 'changed');
    writeFileSync(resolve(path, 'untracked.txt'), 'untracked');
    const short = await protectedCheckoutStatus(f.execute, shortStatus, options);
    expect(short).toContain(' M pnpm-lock.yaml');
    expect(short).toContain('?? untracked.txt');
    const branch = await protectedCheckoutStatus(f.execute, branchStatus, options);
    expect(branch).toContain(' pnpm-lock.yaml\0');
    expect(branch).toContain('? untracked.txt\0');
    expect(readFileSync(index)).toEqual(originalIndex);
});

test.runIf(candidateStatusAvailable())('an initialized submodule requiring its own status leaves cleanliness unknown', async () => {
    const f = realHistoryFixture({ realCandidate: true });
    const { path, index } = f.candidate!;
    const submodule = resolve(path, 'nested');
    mkdirSync(submodule);
    syntheticGit(submodule, ['init', '--initial-branch=main']);
    writeFileSync(resolve(submodule, 'tracked.txt'), 'tracked');
    syntheticGit(submodule, ['add', 'tracked.txt']);
    syntheticGit(submodule, ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-m', 'Fixture']);
    const head = syntheticGit(submodule, ['rev-parse', 'HEAD']);
    writeFileSync(resolve(path, '.gitmodules'), '[submodule "nested"]\n\tpath = nested\n\turl = ./fixture\n');
    syntheticGit(path, ['add', '.gitmodules']);
    syntheticGit(path, ['update-index', '--add', '--cacheinfo', '160000,' + head + ',nested']);
    syntheticGit(path, ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-m', 'Add fixture gitlink']);
    const originalIndex = readFileSync(index);
    await expect(protectedCheckoutStatus(f.execute, branchStatus, { cwd: path }))
        .rejects.toThrow(/attempted a subprocess|Protected candidate status was unavailable/);
    expect(readFileSync(index)).toEqual(originalIndex);
});
