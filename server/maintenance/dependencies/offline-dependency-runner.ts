import { arch, hostname, platform, release } from 'node:os';
import { dirname } from 'node:path';
import type { command } from '../../workers/process';
import { canonicalDependencyJSON, dependencyHash, hashFields, sha256Pattern, supplyWait } from './dependency-policy';
import { plainDirectory, protectedBytes } from './protected-files';

export interface PinnedSupplyFile { path: string; sha256: string }
export interface OfflineDependencyQualification {
    version: 1;
    role: 'materialize' | 'native-lifecycle';
    policyDigest: string;
    host: { hostname: string; os: string; arch: string; release: string; node: string };
    expiresAt: string;
    sandbox: PinnedSupplyFile;
    node: PinnedSupplyFile;
    pnpm: PinnedSupplyFile;
    /** Full reviewed runtime/OS read and executable closures; no home, real repositories or ambient caches. */
    readRoots: string[];
    executables: PinnedSupplyFile[];
    toolFiles: PinnedSupplyFile[];
    controlReceipt: string;
    controlScope: 'default-deny-offline-no-credentials';
}

export const pinnedSupplyFile = (file: PinnedSupplyFile) => {
    if (!sha256Pattern.test(file.sha256) || dependencyHash(protectedBytes(file.path, 128 * 1024 * 1024)) !== file.sha256)
        return supplyWait('policy', 'An offline dependency tool differs from its approved exact pin');
    return file.path;
};

export function checkOfflineQualification(value: OfflineDependencyQualification, role: OfflineDependencyQualification['role'],
    policyDigest: string, now: number, readToolBytes = true) {
    const host = { hostname: hostname(), os: platform(), arch: arch(), release: release(), node: process.version.slice(1) };
    if (value.version !== 1 || value.role !== role || value.policyDigest !== policyDigest || !value.host ||
        !Object.entries(host).every(([key, part]) => value.host[key as keyof typeof host] === part) ||
        !(now < Date.parse(value.expiresAt)) || value.controlScope !== 'default-deny-offline-no-credentials' ||
        !sha256Pattern.test(value.controlReceipt) || !Array.isArray(value.readRoots) || !Array.isArray(value.executables) ||
        !Array.isArray(value.toolFiles) || !value.sandbox || !value.node || !value.pnpm)
        return supplyWait('policy', 'The exact offline dependency confinement has no current qualification');
    for (const root of value.readRoots) plainDirectory(root);
    if (readToolBytes) {
        for (const file of [value.sandbox, value.node, value.pnpm, ...value.executables, ...value.toolFiles]) pinnedSupplyFile(file);
    }
}

const clauses = (kind: 'literal' | 'subpath', paths: readonly string[]) => paths.map(path => `(${kind} ${JSON.stringify(path)})`).join(' ');

interface OfflineDependencyCommand {
    cwd: string; command: readonly string[]; read: string[]; write: string[];
    home: string; tmp: string; config: string; globalConfig: string;
}

export function stockMaterializeCommand(pnpm: string, store: string, cache: string) {
    return [pnpm, 'install', '--offline', '--frozen-lockfile', '--frozen-store',
        '--ignore-scripts', '--package-import-method=copy', `--store-dir=${store}`, `--cache-dir=${cache}`];
}
export const nativeLifecycleCommand = (entry: string, output: string) => [entry, output];

function offlinePlan(qualification: OfflineDependencyQualification, request: OfflineDependencyCommand) {
    const filePaths = [qualification.node, qualification.pnpm, ...qualification.executables, ...qualification.toolFiles].map(file => file.path);
    const profile = [
        '(version 1)', '(deny default)', '(deny network*)', '(allow process-fork)', '(allow sysctl-read)',
        `(allow process-exec ${clauses('literal', [qualification.node.path, ...qualification.executables.map(file => file.path)])})`,
        `(allow file-read* ${clauses('subpath', [...qualification.readRoots, ...request.read, ...request.write])} ${clauses('literal', [...filePaths, request.config, request.globalConfig, '/dev/null'])})`,
        `(allow file-write* ${clauses('subpath', request.write)} (literal "/dev/null"))`,
    ].join('\n');
    const replaceEnv = {
        HOME: request.home, TMPDIR: request.tmp, PATH: [...new Set([dirname(qualification.node.path), ...qualification.executables.map(file => dirname(file.path))])].join(':'),
        LC_ALL: 'C', CI: 'true', npm_config_userconfig: request.config, npm_config_globalconfig: request.globalConfig,
        npm_config_offline: 'true', GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: '',
    };
    return { args: ['-p', profile, qualification.node.path, ...request.command],
        options: { executablePath: qualification.sandbox.path, cwd: request.cwd, replaceEnv, timeout: 120_000 } };
}

/** File and runtime pins plus the exact shared command/profile/environment constructor, parameterized by private roots. */
export function offlineRuntimeClosureDigest(qualification: OfflineDependencyQualification, capability: unknown): string {
    const { controlReceipt: _receipt, ...pins } = qualification;
    const materialize = qualification.role === 'materialize';
    const home = '/fixture/home', tmp = '/fixture/tmp', modules = '/fixture/node_modules', output = '/fixture/output';
    const store = '/fixture/store', cache = '/fixture/cache';
    const plan = offlinePlan(qualification, {
        cwd: materialize ? '/fixture/workspace' : `${modules}/package`, home, tmp,
        config: '/fixture/pinned.npmrc', globalConfig: '/fixture/empty.npmrc',
        read: materialize ? [store, cache] : [modules], write: [materialize ? '/fixture/workspace' : output, home, tmp],
        command: materialize ? stockMaterializeCommand(qualification.pnpm.path, store, cache)
            : nativeLifecycleCommand(`${modules}/package/entry.js`, `${output}/receipt`),
    });
    return dependencyHash(canonicalDependencyJSON([pins, capability, 'sandbox-exec', plan]));
}

/** No inherited sockets/config/credentials. Use the stock sandbox profile only when the exact role is qualified. */
export async function runOfflineDependencyCommand(execute: typeof command, qualification: OfflineDependencyQualification, request: OfflineDependencyCommand) {
    const plan = offlinePlan(qualification, request);
    try {
        const output = await execute('sandbox-exec', plan.args, plan.options);
        return { outputDigest: dependencyHash(output), isolationDigest: hashFields([qualification, plan]) };
    } catch {
        return supplyWait(qualification.role === 'native-lifecycle' ? 'lifecycle' : 'materialization',
            'The qualified bounded offline operation did not complete successfully');
    }
}
