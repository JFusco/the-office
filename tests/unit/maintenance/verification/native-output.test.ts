import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import type { SupplyEvidence } from '../../../../server/maintenance/dependencies/proposal-supply';
import { runVerificationCommand, type VerificationPaths } from '../../../../server/maintenance/verification/confinement';
import { bindVerificationNativeInput } from '../../../../server/maintenance/verification/native-output';
import type { MaintenanceVerificationPolicy } from '../../../../server/maintenance/verification/policy';
import type { spawnCommand } from '../../../../server/workers/spawn-command';

let root: string, paths: VerificationPaths & { supply: string }, artifact: string, policy: MaintenanceVerificationPolicy, supply: SupplyEvidence;
const body = 'inert deterministic native output\n';
const sha = dependencyHash('synthetic pin');
beforeEach(() => {
    root = mkdtempSync(resolve(realpathSync(tmpdir()), 'office-native-consumer-'));
    paths = { project: resolve(root, 'project'), scratch: resolve(root, 'scratch'), home: resolve(root, 'home'), supply: resolve(root, 'supply'),
        message: resolve(root, 'message'), npmUserConfig: resolve(root, 'user'), npmGlobalConfig: resolve(root, 'global') };
    const directory = resolve(paths.supply, 'dependency-materialization', 'native');
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    artifact = resolve(directory, 'result.txt');
    writeFileSync(artifact, body, { mode: 0o400 });
    const step = (id: string, args: string[]) => ({ id, program: '/fixture/check', args, timeoutMs: 100 });
    policy = { version: 1, base: '1'.repeat(40), git: { path: '/fixture/git', sha256: sha }, sandbox: { path: '/fixture/sandbox', sha256: sha },
        executables: [{ path: '/fixture/check', sha256: sha }], trustedFiles: [], readRoots: [], baselineFiles: [], dependencyExecutables: [],
        commitMessage: step('message', []), lintStaged: step('lint', []), checks: [step('consumer', ['@native/result.txt'])] };
    supply = { acceptancePolicyDigest: sha, policyDigest: sha, inputsDigest: sha, bundleDigest: sha, indexDigest: sha,
        metadataDigest: sha, contentDigest: sha, materializationPolicyDigest: sha, expiresAt: '2099-01-01T00:00:00.000Z',
        materializationProof: { modulesDigest: sha, outputDigest: sha, isolationDigest: sha,
            native: { key: 'fixture@1.0.0', relativeOutput: 'result.txt', consumer: { checkId: 'consumer', argument: '@native/result.txt' },
                digest: dependencyHash(body), outputDigest: sha, isolationDigest: sha },
        },
    };
});
afterEach(() => { rmSync(root, { recursive: true, force: true }); });

it('feeds the exact private native artifact to its one inert reviewed validation, read-only and non-executable', async () => {
    const input = bindVerificationNativeInput(policy, supply, paths);
    const execute = vi.fn<typeof spawnCommand>().mockImplementation(async (_program, args) => {
        const profile = args[1], read = profile.match(/\(allow file-read\*[^\n]*?\(allow file-write\*/)?.[0];
        const writes = profile.slice(profile.indexOf('(allow file-write*'));
        expect(read).toContain(`(literal "${artifact}")`);
        expect(writes).not.toContain(artifact);
        expect(args.slice(3)).toEqual([artifact]);
        expect(readFileSync(args[3], 'utf8')).toBe(body);
        return 'Inert native artifact consumed';
    });
    expect(await runVerificationCommand(execute, policy, policy.checks[0], paths, [], undefined, input))
        .toMatchObject({ stdout: 'Inert native artifact consumed' });
    expect(execute).toHaveBeenCalledTimes(1);
});

it('holds a missing, reused, or misbound consumer before any native check is dispatched', () => {
    const original = policy.checks[0];
    policy.checks = [{ ...original, id: 'different-check' }];
    expect(() => bindVerificationNativeInput(policy, supply, paths)).toThrow(/no exact read-only verification consumer/);
    policy.checks = [{ ...original, args: ['@native/result.txt', '@native/result.txt'] }];
    expect(() => bindVerificationNativeInput(policy, supply, paths)).toThrow(/no exact read-only verification consumer/);
    policy.checks = [original];
    delete supply.materializationProof.native;
    expect(() => bindVerificationNativeInput(policy, supply, paths)).toThrow(/no exact read-only verification consumer/);
});

it('withholds verification credit if the expected output changes before command settlement', async () => {
    const input = bindVerificationNativeInput(policy, supply, paths);
    const execute = vi.fn<typeof spawnCommand>().mockImplementation(async () => {
        rmSync(artifact);
        writeFileSync(artifact, 'changed', { mode: 0o400 });
        return 'The synthetic command otherwise succeeded';
    });
    await expect(runVerificationCommand(execute, policy, policy.checks[0], paths, [], undefined, input)).rejects
        .toThrow(/no exact read-only verification consumer/);
    expect(execute).toHaveBeenCalledTimes(1);
});
