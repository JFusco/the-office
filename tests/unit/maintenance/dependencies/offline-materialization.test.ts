import { lstatSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dependencyHash, hashFields } from '../../../../server/maintenance/dependencies/dependency-policy';
import { materializeDependencies, verifyMaterialization, type DependencyMaterializationPolicy } from '../../../../server/maintenance/dependencies/materialize-dependencies';
import type { command } from '../../../../server/workers/process';
import { supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>;
beforeEach(() => { f = supplyFixture(); });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

const nativeBody = 'synthetic approved private build entry';
const nativeOutput = 'ordinary private build artifact';
const setup = (execute: typeof command, policy = f.runPolicy) =>
    materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot);

function nativePolicy(): DependencyMaterializationPolicy {
    const qualification = { ...f.runPolicy.qualification, role: 'native-lifecycle' as const };
    return { ...f.runPolicy, requiredNative: [f.pkg.key], native: { qualification, permit: {
        key: f.pkg.key, integrity: f.integrity, packageDirectory: 'fixture', entry: 'index.js', entryDigest: dependencyHash(nativeBody),
        output: 'result.txt', consumer: { checkId: 'consume-native', argument: '@native/result.txt' }, outputDigest: dependencyHash(nativeOutput), toolchainDigest: hashFields(qualification),
        expiresAt: '2030-01-03T10:00:30.000Z',
    } } };
}

it('uses the pinned offline install with local output, copied store, no credential environment and no lifecycle by default', async () => {
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, _args, options) => {
        writeFixture(resolve(options?.cwd ?? '', 'node_modules', 'fixture', 'index.js'), nativeBody);
        return 'ordinary pinned install';
    });
    const receipt = await setup(execute);
    expect(receipt.native).toBeUndefined();
    expect(execute).toHaveBeenCalledTimes(1);
    const [program, args, options] = execute.mock.calls[0];
    expect(program).toBe('sandbox-exec');
    expect(args).toEqual(expect.arrayContaining(['install', '--offline', '--frozen-lockfile', '--frozen-store', '--ignore-scripts', '--package-import-method=copy']));
    expect(args[1]).toContain('(deny network*)');
    expect(args[1]).not.toContain(f.bundle.root);
    expect(options?.cwd).toBe(f.workspace);
    expect(Object.keys(options?.replaceEnv ?? {}).sort()).toEqual(['CI', 'GIT_ALLOW_PROTOCOL', 'GIT_CONFIG_GLOBAL', 'GIT_CONFIG_NOSYSTEM', 'HOME',
        'LC_ALL', 'PATH', 'TMPDIR', 'npm_config_globalconfig', 'npm_config_offline', 'npm_config_userconfig'].sort());
    verifyMaterialization(receipt, f.runPolicy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority);
    writeFixture(resolve(f.workspace, 'node_modules', 'fixture', 'index.js'), 'changed');
    expect(() => verifyMaterialization(receipt, f.runPolicy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority))
        .toThrowError(expect.objectContaining({ code: 'integrity' }));
});

it('preflights a separately approved native permit before installing and verifies exactly one declared output', async () => {
    const policy = nativePolicy();
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args) => {
        if (args.includes('install')) writeFixture(resolve(f.workspace, 'node_modules', 'fixture', 'index.js'), nativeBody);
        else writeFixture(args[4], nativeOutput);
        return 'ordinary fixture operation';
    });
    const receipt = await setup(execute, policy);
    expect(receipt.native).toMatchObject({ key: f.pkg.key, digest: dependencyHash(nativeOutput) });
    expect(execute).toHaveBeenCalledTimes(2);
    const nativeArgs = execute.mock.calls[1][1];
    expect(nativeArgs.slice(3)).toEqual([resolve(f.workspace, 'node_modules', 'fixture', 'index.js'),
        resolve(f.privateRoot, 'dependency-materialization', 'native', 'result.txt')]);
    expect(nativeArgs[1]).toContain('(deny network*)');
    expect(nativeArgs[1]).not.toContain('(allow file-read-data (literal "/")');
    expect(nativeArgs[1]).not.toContain('/System/Library/OpenSSL/openssl.cnf');
    // A legacy permit keeps its original confinement and recovery receipt shape.
    verifyMaterialization(receipt, policy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority);
});

it('refuses a native requirement without its separately qualified permit before any dispatch', async () => {
    const execute = vi.fn<typeof command>();
    await expect(setup(execute, { ...f.runPolicy, requiredNative: [f.pkg.key] })).rejects.toMatchObject({ code: 'lifecycle' });
    expect(execute).not.toHaveBeenCalled();
    expect(lstatSync(resolve(f.privateRoot, 'dependency-materialization'), { throwIfNoEntry: false })).toBeUndefined();
});

it('withholds a native result after permit expiry even when the bounded command succeeded', async () => {
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args) => {
        if (args.includes('install')) writeFixture(resolve(f.workspace, 'node_modules', 'fixture', 'index.js'), nativeBody);
        else {
            writeFixture(args[4], nativeOutput);
            f.setTime('2030-01-03T10:00:30.000Z');
        }
        return 'ordinary fixture operation';
    });
    await expect(setup(execute, nativePolicy())).rejects.toMatchObject({ code: 'lifecycle' });
    expect(execute).toHaveBeenCalledTimes(2);
});

it('holds after an unsuccessful bounded install without retrying an incomplete destination', async () => {
    const execute = vi.fn<typeof command>().mockRejectedValue(new Error('fixture command ended'));
    await expect(setup(execute)).rejects.toMatchObject({ code: 'materialization' });
    await expect(setup(execute)).rejects.toMatchObject({ code: 'materialization' });
    expect(execute).toHaveBeenCalledTimes(1);
});
