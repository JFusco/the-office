import { createHash } from 'node:crypto';
import { chmodSync, linkSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { MaintenanceVerificationPolicy, VerificationCommand } from '../../../../server/maintenance/verification/policy';
import { hostProfileRules, installedRollupMap, installedRollupModule, validateHostControls } from '../../../../server/maintenance/verification/host-controls';
import { runVerificationCommand, type VerificationPaths } from '../../../../server/maintenance/verification/confinement';

const bytes = Buffer.alloc(64);
bytes.writeUInt32LE(0xfeedfacf, 0); bytes.writeUInt32LE(0x0100000c, 4); bytes.writeUInt32LE(6, 12);
const hash = (algorithm: string) => createHash(algorithm).update(bytes).digest('hex');
const pin = (path: string) => ({ path, sha256: hash('sha256') });
let project: string, file: string, step: VerificationCommand, policy: MaintenanceVerificationPolicy;
const pnpm = '/fixture/pinned/pnpm.mjs', node = '/fixture/bin/node', git = '/fixture/bin/git';
beforeEach(() => {
    project = mkdtempSync(resolve(realpathSync(tmpdir()), 'office-host-controls-'));
    file = resolve(project, installedRollupModule);
    mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, bytes, { mode: 0o600 });
    step = { id: 'types-build', program: node, args: [pnpm, 'run', 'types:build'], timeoutMs: 1_000,
        rollupMap: { sha256: hash('sha256'), sha512: hash('sha512'), size: bytes.length, archiveMode: 0o644, installedMode: 0o600,
            lockIntegrity: 'sha512-' + createHash('sha512').update('fixture archive').digest('base64') } };
    const other = { id: 'lint', program: node, args: [], timeoutMs: 100 };
    policy = { version: 1, base: 'a'.repeat(40), git: pin(git), sandbox: pin('/fixture/sandbox'), executables: [pin(node)],
        trustedFiles: [pin(pnpm)], baselineFiles: [pin('package.json')], readRoots: ['/fixture/tools'], dependencyExecutables: [],
        lintStaged: other, commitMessage: { ...other, id: 'commit' }, checks: [step, other] };
});
afterEach(() => rmSync(project, { recursive: true, force: true }));

it('the literal root listing requires a protected pin and the matching startup program', () => {
    expect(hostProfileRules(policy, { entrypoint: node })).toBe('');
    policy.startupDirectoryRead = { tools: [pin(git), pin(node)] };
    validateHostControls(policy);
    const allow = '(allow file-read-data (literal "/"))';
    for (const entrypoint of [node, git]) expect(hostProfileRules(policy, { entrypoint })).toBe(allow);
    expect(hostProfileRules(policy, { entrypoint: '/fixture/bin/unrelated' })).toBe('');
    expect(allow).not.toContain('subpath');
    policy.startupDirectoryRead.tools[0].sha256 = '0'.repeat(64);
    expect(() => validateHostControls(policy)).toThrow(/exact pinned/);
});

it('applies only to the authored build, never a combined verify chain or a neighboring module', () => {
    validateHostControls(policy);
    const dependencyRoot = resolve(project, 'node_modules'), phase = { entrypoint: node, dependencyRoot, stepId: step.id, mappedFile: file };
    const rules = hostProfileRules(policy, phase);
    expect(rules).toContain(`(deny file-map-executable (subpath "${dependencyRoot}"))`);
    expect(rules).toContain(`(allow file-map-executable (literal "${file}"))`);
    expect(rules).not.toContain('process-exec');
    expect(() => hostProfileRules(policy, { ...phase, mappedFile: file + '.other' })).toThrow();
    expect(() => hostProfileRules(policy, { ...phase, stepId: 'lint' })).toThrow();
    expect(() => hostProfileRules(policy, phase, [file])).toThrow();
    expect(hostProfileRules(policy, { entrypoint: git, dependencyRoot })).not.toContain('(allow file-map-executable');
    step.args[2] = 'verify:ci';
    expect(() => validateHostControls(policy)).toThrow(/types:build/);
});

it('binds the installed physical Mach-O bytes and mode and holds changed versions, aliases and extra links', () => {
    expect(installedRollupMap(project, step, installedRollupModule)).toBe(file);
    expect(() => installedRollupMap(project, step, installedRollupModule.replace('4.68.0', '4.68.1'))).toThrow();
    chmodSync(file, 0o644); expect(() => installedRollupMap(project, step, installedRollupModule)).toThrow();
    chmodSync(file, 0o600); const other = file + '.alias'; linkSync(file, other);
    expect(() => installedRollupMap(project, step, installedRollupModule)).toThrow(); rmSync(other);
    const altered = Buffer.from(bytes); altered.writeUInt32LE(7, 4); writeFileSync(file, altered);
    expect(() => installedRollupMap(project, step, installedRollupModule)).toThrow();
});

it('invokes the ordinary command with the measured file only in its build sandbox, while the other phase denies it', async () => {
    const paths: VerificationPaths = { project, scratch: resolve(project, '../scratch'), home: resolve(project, '../home'),
        message: resolve(project, 'message'), npmUserConfig: resolve(project, 'user'), npmGlobalConfig: resolve(project, 'global') };
    const exec = vi.fn(async (_program: string, _args: string[]) => 'fixture passed');
    await runVerificationCommand(exec, policy, step, paths, [], undefined, undefined, file);
    await runVerificationCommand(exec, policy, policy.checks[1], paths);
    const [build, other] = exec.mock.calls.map(call => call[1]);
    expect(build.slice(2)).toEqual([node, pnpm, 'run', 'types:build']);
    expect(build[1]).toContain(`(allow file-map-executable (literal "${file}"))`);
    expect(build[1].match(/\(allow process-exec[^\n]+?(?=\(allow file-read-metadata)/)?.[0]).not.toContain(file);
    expect(other[1]).not.toContain(`(allow file-map-executable (literal "${file}"))`);
});
