import { arch, hostname, platform, release } from 'node:os';
import { basename, dirname, resolve } from 'node:path';
import type { command } from '../../workers/process';
import { canonicalDependencyJSON, dependencyHash, hashFields, sha256Pattern, supplyWait } from './dependency-policy';
import { pathsDisjoint, plainDirectory, protectedFileDigest } from './protected-files';
import { materializerAncestors, verifyMaterializerAncestors } from './materializer-ancestors';
import { materializerOpenSslConfig, materializerOpenSslRules, type stockMaterializerOpenSslConfig } from './materializer-openssl';
import { nativeLifecycleCommand, nativeLifecycleRequest, type NativeLifecycleBinding, type NativeLifecycleLaunch } from './native-lifecycle-request';
import { checkNativeLifecycleStartup, checkNativeStartupExpiry, nativeStartupMetadata, type NativeLifecycleStartup } from './native-lifecycle-startup';
import { checkNativeLifecycleDispatch, checkNativeLifecycleRecovery } from './native-lifecycle-entry';

export { nativeLifecycleCommand };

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
    /** Literal "/" names are visible to this stock install and its descendants. */
    startupDirectoryRead?: 'literal-root-names-process-tree';
    startupAncestorMetadata?: 'literal-physical-ancestors';
    startupOpenSslConfig?: typeof stockMaterializerOpenSslConfig;
    nativeLifecycleStartup?: NativeLifecycleStartup;
}

export const pinnedSupplyFile = (file: PinnedSupplyFile, node?: PinnedSupplyFile) => {
    const isNode = file.path === node?.path && file.sha256 === node.sha256;
    const limit = (isNode ? 256 : 128) * 1024 * 1024;
    if (!sha256Pattern.test(file.sha256) || protectedFileDigest(file.path, limit) !== file.sha256)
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
    if (value.startupDirectoryRead !== undefined && (value.startupDirectoryRead !== 'literal-root-names-process-tree' ||
        role !== 'materialize' || basename(value.node.path) !== 'node' || basename(value.pnpm.path) !== 'pnpm.mjs'))
        return supplyWait('policy', 'Root listing needs the explicitly qualified stock pnpm and Node materializer');
    if (value.startupAncestorMetadata !== undefined && (value.startupAncestorMetadata !== 'literal-physical-ancestors' ||
        !value.startupDirectoryRead || value.readRoots.length))
        return supplyWait('policy', 'Stock install ancestor metadata requires individually pinned tools without tool read subtrees');
    materializerOpenSslConfig(value, readToolBytes);
    checkNativeLifecycleStartup(value, readToolBytes);
    for (const root of value.readRoots) {
        if (resolve(root) === '/') return supplyWait('policy', 'The filesystem root cannot be a dependency read subtree');
        plainDirectory(root);
    }
    if (readToolBytes) {
        for (const file of [value.sandbox, value.node, value.pnpm, ...value.executables, ...value.toolFiles])
            pinnedSupplyFile(file, value.node);
    }
}

const clauses = (kind: 'literal' | 'subpath', paths: readonly string[]) => paths.map(path => `(${kind} ${JSON.stringify(path)})`).join(' ');

export interface OfflineDependencyCommand {
    cwd: string; command: readonly string[]; read: string[]; write: string[];
    home: string; tmp: string; config: string; globalConfig: string;
    nativeLifecycle?: NativeLifecycleLaunch;
}

export function stockMaterializeCommand(pnpm: string, store: string, cache: string) {
    return [pnpm, 'install', '--offline', '--frozen-lockfile', '--frozen-store',
        '--ignore-scripts', '--package-import-method=copy', `--store-dir=${store}`, `--cache-dir=${cache}`];
}

/** The install and its later read-back use the same workspace, private paths and stock argument order. */
export function materializeCommandRequest(qualification: OfflineDependencyQualification, workspace: string, session: string) {
    const home = resolve(session, 'home'), tmp = resolve(session, 'tmp');
    const store = resolve(session, 'store'), cache = resolve(session, 'cache');
    return { home, tmp, config: resolve(session, 'approved.npmrc'), globalConfig: resolve(session, 'empty.npmrc'),
        cwd: workspace, read: [store, cache], write: [workspace, home, tmp],
        command: stockMaterializeCommand(qualification.pnpm.path, store, cache) };
}

function offlinePlan(qualification: OfflineDependencyQualification, request: OfflineDependencyCommand, verifyPhysical = false) {
    const filePaths = [qualification.node, qualification.pnpm, ...qualification.executables, ...qualification.toolFiles].map(file => file.path);
    const listing = qualification.startupDirectoryRead;
    if (listing !== undefined && (listing !== 'literal-root-names-process-tree' || qualification.role !== 'materialize' ||
        request.read.length !== 2 || hashFields(request.command) !== hashFields(stockMaterializeCommand(qualification.pnpm.path, request.read[0], request.read[1]))))
        return supplyWait('policy', 'The startup listing requires the exact stock offline install');
    const openSslConfig = materializerOpenSslConfig(qualification);
    if (openSslConfig) {
        if (request.read.length !== 2 || hashFields(request.command) !== hashFields(stockMaterializeCommand(qualification.pnpm.path, request.read[0], request.read[1])) ||
            [...request.read, ...request.write].some(path => !pathsDisjoint(path, openSslConfig)) ||
            [request.config, request.globalConfig].includes(openSslConfig))
            return supplyWait('policy', 'OpenSSL configuration is limited to the exact stock offline install');
        if (verifyPhysical) {
            materializerOpenSslConfig(qualification, true);
            pinnedSupplyFile(qualification.node, qualification.node);
            pinnedSupplyFile(qualification.pnpm);
        }
    }
    const files = [...filePaths, request.config, request.globalConfig, '/dev/null'];
    const native = checkNativeLifecycleStartup(qualification);
    const ancestors = native ? nativeStartupMetadata(native, request, files) : qualification.startupAncestorMetadata ?
        materializerAncestors([...request.read, ...request.write], files) : [];
    if (qualification.startupAncestorMetadata && (!listing || qualification.readRoots.length ||
        qualification.startupAncestorMetadata !== 'literal-physical-ancestors'))
        return supplyWait('policy', 'Ancestor metadata cannot accompany read subtrees for host tools');
    if (verifyPhysical) {
        if (native) {
            checkNativeLifecycleStartup(qualification, true);
            pinnedSupplyFile(qualification.sandbox);
            pinnedSupplyFile(qualification.node, qualification.node);
        }
        verifyMaterializerAncestors(native ? ancestors.slice(0, -1) : ancestors);
    }
    const profile = [
        '(version 1)', '(deny default)', '(deny network*)', '(allow process-fork)', '(allow sysctl-read)',
        `(allow process-exec ${clauses('literal', [qualification.node.path, ...qualification.executables.map(file => file.path)])})`,
        `(allow file-read* ${clauses('subpath', [...qualification.readRoots, ...request.read, ...request.write])} ${clauses('literal', files)})`,
        ...(native ? [`(allow file-read-data ${clauses('literal', ['/', native.openSslConfig.path])})`] :
            listing ? ['(allow file-read-data (literal "/"))'] : []),
        ...(ancestors.length ? [`(allow file-read-metadata ${clauses('literal', ancestors)})`] : []),
        ...(openSslConfig ? [materializerOpenSslRules()] : []),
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

export function materializationIsolationDigest(qualification: OfflineDependencyQualification, workspace: string, session: string) {
    return hashFields([qualification, offlinePlan(qualification, materializeCommandRequest(qualification, workspace, session), true)]);
}

function recheckNativeAuthority(qualification: OfflineDependencyQualification, binding: NativeLifecycleLaunch, readCurrent?: () => number) {
    if (!readCurrent) return supplyWait('lifecycle', 'The native startup requires current protected authority');
    checkNativeStartupExpiry(qualification, binding.permit, readCurrent());
}

export function nativeLifecycleIsolationDigest(qualification: OfflineDependencyQualification, binding: NativeLifecycleLaunch, readCurrent?: () => number) {
    if (qualification.nativeLifecycleStartup) recheckNativeAuthority(qualification, binding, readCurrent);
    const plan = offlinePlan(qualification, nativeLifecycleRequest(binding), true);
    if (qualification.nativeLifecycleStartup) {
        checkNativeLifecycleRecovery(binding);
        recheckNativeAuthority(qualification, binding, readCurrent);
    }
    return hashFields([qualification, plan]);
}

function nativeClosureRequest(capability: unknown, modules: string) {
    const { permit, npmConfigDigest } = (capability ?? {}) as { permit?: NativeLifecycleBinding; npmConfigDigest?: string };
    if (!permit || typeof permit.key !== 'string')
        return supplyWait('lifecycle', 'The native startup closure requires its approved permit');
    const archivePath = permit.archiveSource?.kind === 'protected-fixture' ? permit.archiveSource.path :
        resolve('/fixture/bundle/fetches', hashFields(permit.key), 'package.tgz');
    return nativeLifecycleRequest({ modules, session: '/fixture/native-session', permit, npmConfigDigest, archivePath });
}

/** File and runtime pins plus the exact shared command/profile/environment constructor, parameterized by private roots. */
export function offlineRuntimeClosureDigest(qualification: OfflineDependencyQualification, capability: unknown): string {
    const { controlReceipt: _receipt, ...pins } = qualification;
    const materialize = qualification.role === 'materialize';
    const home = '/fixture/home', tmp = '/fixture/tmp', modules = '/fixture/node_modules', output = '/fixture/output';
    const store = '/fixture/store', cache = '/fixture/cache';
    const request = qualification.nativeLifecycleStartup ? nativeClosureRequest(capability, modules) : {
        cwd: materialize ? '/fixture/workspace' : `${modules}/package`, home, tmp,
        config: '/fixture/pinned.npmrc', globalConfig: '/fixture/empty.npmrc',
        read: materialize ? [store, cache] : [modules], write: [materialize ? '/fixture/workspace' : output, home, tmp],
        command: materialize ? stockMaterializeCommand(qualification.pnpm.path, store, cache)
            : nativeLifecycleCommand(`${modules}/package/entry.js`, `${output}/receipt`),
    };
    const plan = offlinePlan(qualification, request);
    return dependencyHash(canonicalDependencyJSON([pins, capability, 'sandbox-exec', plan]));
}

/** No inherited sockets/config/credentials. Use the stock sandbox profile only when the exact role is qualified. */
export async function runOfflineDependencyCommand(execute: typeof command, qualification: OfflineDependencyQualification,
    request: OfflineDependencyCommand, readCurrent?: () => number) {
    const native = qualification.nativeLifecycleStartup ? request.nativeLifecycle : undefined;
    if (native) recheckNativeAuthority(qualification, native, readCurrent);
    const plan = offlinePlan(qualification, request, true);
    if (native) checkNativeLifecycleDispatch(native);
    const nativeIsolation = native ? hashFields([qualification, plan]) : undefined;
    if (native) recheckNativeAuthority(qualification, native, readCurrent);
    let output: string;
    try { output = await execute('sandbox-exec', plan.args, plan.options); }
    catch {
        return supplyWait(qualification.role === 'native-lifecycle' ? 'lifecycle' : 'materialization',
            'The qualified bounded offline operation did not complete successfully');
    }
    if (native) recheckNativeAuthority(qualification, native, readCurrent);
    return { outputDigest: dependencyHash(output), isolationDigest: nativeIsolation ?? hashFields([qualification, plan]) };
}
