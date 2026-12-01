import { createHash } from 'node:crypto';
import { chmodSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dependencyHash, hashFields } from '../../../../server/maintenance/dependencies/dependency-policy';
import { packageEvidenceDirectory } from '../../../../server/maintenance/dependencies/dependency-bundle';
import { materializeDependencies, verifyMaterialization, type DependencyMaterializationPolicy } from '../../../../server/maintenance/dependencies/materialize-dependencies';
import { nativeLifecycleRequest, nativePermitBinding, nativePermitDigest, type NativeLifecycleBinding } from '../../../../server/maintenance/dependencies/native-lifecycle-request';
import { checkOfflineQualification, nativeLifecycleIsolationDigest, offlineRuntimeClosureDigest, runOfflineDependencyCommand } from '../../../../server/maintenance/dependencies/offline-dependency-runner';
import { prepareProposalDependencies } from '../../../../server/maintenance/dependencies/proposal-supply';
import { verifyOfflineDependencyReceipt, type OfflineDependencyControlReceipt } from '../../../../server/maintenance/dependencies/qualification-receipt';
import { stockNodeOpenSslConfig } from '../../../../server/maintenance/dependencies/stock-node-openssl';
import type { command } from '../../../../server/workers/process';
import { authorityFixture, supplyFixture, writeFixture } from './supply-fixture';

const host = vi.hoisted(() => ({ path: '/System/Library/OpenSSL/openssl.cnf',
    digest: '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa', current: true,
    onPhysicalRead: undefined as (() => void) | undefined }));
vi.mock('node:fs', async importOriginal => {
    const real = await importOriginal<typeof import('node:fs')>();
    const parents = ['/', '/System', '/System/Library', '/System/Library/OpenSSL'];
    return { ...real, lstatSync(path: string, options?: { throwIfNoEntry?: boolean }) {
        if (path === host.path) return { isFile: () => true, uid: 0, nlink: 1, mode: 0o644, size: 9390 };
        if (parents.includes(path)) return { isDirectory: () => true, uid: 0, mode: 0o755 };
        return real.lstatSync(path, options);
    }, realpathSync: (path: string) => parents.includes(path) ? path : real.realpathSync(path) };
});
vi.mock('../../../../server/maintenance/dependencies/protected-files', async importOriginal => {
    const real = await importOriginal<typeof import('../../../../server/maintenance/dependencies/protected-files')>();
    return { ...real, protectedFileDigest: (path: string, limit: number) => {
        if (path !== host.path) return real.protectedFileDigest(path, limit);
        host.onPhysicalRead?.();
        return host.current ? host.digest : '0'.repeat(64);
    } };
});

let f: ReturnType<typeof supplyFixture>;
const output = 'ordinary lifecycle fixture artifact\n';
beforeEach(() => { f = supplyFixture(); host.current = true; host.onPhysicalRead = undefined; });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

function nativePolicy(changes: Partial<NativeLifecycleBinding> = {}) {
    const path = resolve(f.root, 'tools', 'node');
    writeFixture(path, 'inert pinned Node');
    const binding: NativeLifecycleBinding = {
        key: f.pkg.key, integrity: f.integrity, packageDirectory: 'fixture', entry: 'index.js',
        entryDigest: dependencyHash(f.content), archiveSource: { kind: 'signed-supply' },
        archiveEntry: { sha512: createHash('sha512').update(f.content).digest('hex'),
            size: f.content.length, mode: 0o755 },
        output: 'receipt.json', outputDigest: dependencyHash(output), consumer: { checkId: 'read-native', argument: '@native/receipt.json' },
        expiresAt: '2030-01-03T10:00:30.000Z', ...changes,
    };
    const qualification = { ...f.runPolicy.qualification, role: 'native-lifecycle' as const, readRoots: [],
        node: { path, sha256: dependencyHash('inert pinned Node') }, nativeLifecycleStartup: {
            scope: 'literal-stock-node-process-tree' as const, openSslConfig: stockNodeOpenSslConfig, permitDigest: nativePermitDigest(binding),
        } };
    const capability = { npmConfigDigest: dependencyHash(f.runPolicy.npmConfig), permit: binding };
    const control: OfflineDependencyControlReceipt = { ...JSON.parse(f.controlBytes), qualification: 'native-lifecycle',
        closureDigest: offlineRuntimeClosureDigest(qualification, capability) };
    const bytes = JSON.stringify(control);
    qualification.controlReceipt = dependencyHash(bytes);
    writeFixture(resolve(f.authorityRoot, 'qualification-receipts', qualification.controlReceipt + '.json'), bytes);
    const permit = { ...binding, toolchainDigest: hashFields(qualification) };
    const native = { qualification, permit };
    const policy: DependencyMaterializationPolicy = { ...f.runPolicy, requiredNative: [binding.key], native };
    return { policy, native, capability };
}

function installFixture() {
    const cwd = resolve(f.workspace, 'node_modules', 'fixture');
    writeFixture(resolve(cwd, 'index.js'), f.content);
    chmodSync(resolve(cwd, 'index.js'), 0o700);
    writeFixture(resolve(cwd, 'package.json'), f.indexedFiles['package.json'].bytes);
}

it('dispatches the archive-bound entry under only its literal rights and recomputes actual recovery isolation', async () => {
    const { policy, native } = nativePolicy();
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args, options) => {
        if (args.includes('install')) {
            expect(args[1]).not.toContain(host.path);
            installFixture();
        } else {
            const root = resolve(f.privateRoot, 'dependency-materialization', 'native');
            expect(args.slice(2)).toEqual([native.qualification.node.path,
                resolve(f.workspace, 'node_modules', 'fixture', 'index.js'), resolve(root, 'receipt.json')]);
            expect(options?.cwd).toBe(resolve(f.workspace, 'node_modules', 'fixture'));
            expect(args[1]).toContain(`(allow file-read-data (literal "/") (literal "${host.path}"))`);
            expect(args[1]).toContain('(allow file-read-metadata ');
            expect(args[1]).toContain(`(allow process-exec (literal "${native.qualification.node.path}"))`);
            expect(args[1]).toContain('(deny network*)');
            expect(args[1]).not.toMatch(/\(subpath "(?:\/System|\/usr\/share|\/usr\/lib)/);
            expect(options?.replaceEnv).not.toHaveProperty('OPENSSL_CONF');
            writeFixture(args[4], output);
        }
        return 'injected process result';
    });
    const receipt = await materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot);
    expect(execute).toHaveBeenCalledTimes(2);
    const readback = (candidate = receipt, bundle = f.bundle) =>
        verifyMaterialization(candidate, policy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority, bundle);
    expect(readback).not.toThrow();
    expect(() => readback({ ...receipt, native: { ...receipt.native!, isolationDigest: '0'.repeat(64) } })).toThrow(/recovered native output or isolation/);
    chmodSync(receipt.native!.output, 0o600);
    expect(readback).toThrow(/native output/);
    chmodSync(receipt.native!.output, 0o400);
    const sibling = resolve(f.privateRoot, 'dependency-materialization', 'native', 'unexpected.txt');
    writeFixture(sibling, 'unapproved sibling');
    expect(readback).toThrow(/single approved result/);
    rmSync(sibling);
    const config = resolve(f.privateRoot, 'dependency-materialization', 'approved.npmrc');
    writeFixture(config, 'different synthetic config');
    expect(readback).toThrow(/approved configuration changed/);
    writeFixture(config, f.runPolicy.npmConfig);
    host.current = false;
    expect(readback).toThrow(/exact native-lifecycle pin/);
    expect(execute).toHaveBeenCalledTimes(2);
});

it('holds before native dispatch for a substituted archive member, installed bytes or runtime', async () => {
    const { policy } = nativePolicy({ archiveEntry: { sha512: '0'.repeat(128), size: f.content.length, mode: 0o755 } });
    const execute = vi.fn<typeof command>();
    await expect(materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot))
        .rejects.toThrow(/exact signed archive member/);
    expect(execute).not.toHaveBeenCalled();

    const admitted = nativePolicy();
    execute.mockImplementation(async (_program, args) => {
        expect(args).toContain('install');
        installFixture();
        writeFixture(resolve(f.workspace, 'node_modules', 'fixture', 'package.json'), '{"name":"unbound"}');
        return 'injected installed state';
    });
    await expect(materializeDependencies(execute, f.bundle, f.inputs, f.authority, admitted.policy, f.workspace, f.privateRoot))
        .rejects.toThrow(/package manifest differs/);
    expect(execute).toHaveBeenCalledTimes(1);
});

it('refuses a changed role, argv, cwd, output, side-channel permit, or extra grant before starting', async () => {
    const { native } = nativePolicy();
    const q = native.qualification;
    const request = nativeLifecycleRequest({ modules: resolve(f.workspace, 'node_modules'), session: f.privateRoot,
        permit: nativePermitBinding(native.permit), npmConfigDigest: f.policy.trustPolicyDigest,
        archivePath: resolve(packageEvidenceDirectory(f.bundle.root, f.pkg.key), 'package.tgz') });
    const execute = vi.fn<typeof command>();
    const current = () => f.authority.now().getTime();
    expect(() => checkOfflineQualification({ ...q, role: 'materialize' }, 'materialize', f.policyDigest, f.authority.now().getTime()))
        .toThrow(/Native startup requires/);
    for (const changed of [{ ...request, command: [...request.command, 'unused'] }, { ...request, cwd: f.workspace },
        { ...request, command: [request.command[0], resolve(f.root, 'different')] },
        { ...request, nativeLifecycle: { ...request.nativeLifecycle, permit: { ...request.nativeLifecycle.permit, outputDigest: '1'.repeat(64) } } },
        { ...request, write: [...request.write, '/System'] }])
        await expect(runOfflineDependencyCommand(execute, q, changed, current)).rejects.toThrow(/approved argv|approved permit/);
    await expect(runOfflineDependencyCommand(execute, { ...q, readRoots: ['/System'] }, request, current)).rejects.toThrow(/Native startup requires/);
    expect(execute).not.toHaveBeenCalled();
});

it('checks physical custody and entry bytes at the native dispatch seam', async () => {
    const { native } = nativePolicy();
    installFixture();
    const request = nativeLifecycleRequest({ modules: resolve(f.workspace, 'node_modules'), session: f.privateRoot,
        permit: nativePermitBinding(native.permit), npmConfigDigest: f.policy.trustPolicyDigest,
        archivePath: resolve(packageEvidenceDirectory(f.bundle.root, f.pkg.key), 'package.tgz') });
    for (const path of request.write) mkdirSync(path, { mode: 0o700 });
    writeFixture(request.config, f.runPolicy.npmConfig);
    writeFixture(request.globalConfig, '');
    const execute = vi.fn<typeof command>();
    const run = () => runOfflineDependencyCommand(execute, native.qualification, request, () => f.authority.now().getTime());
    const abandoned = resolve(request.write[0], 'abandoned');
    writeFixture(abandoned, 'private previous output');
    await expect(run()).rejects.toThrow(/private runtime custody/);
    rmSync(abandoned);
    writeFixture(request.command[0], Buffer.alloc(f.content.length, 1));
    await expect(run()).rejects.toThrow(/verified installed bytes/);
    expect(execute).not.toHaveBeenCalled();
});

it('uses the approved standalone tarball and manifest at final dispatch and recovery, with a current permit', async () => {
    const archivePath = resolve(f.root, 'fixture-archive', 'approved.tgz');
    writeFixture(archivePath, f.payload);
    chmodSync(archivePath, 0o400);
    const { native, policy } = nativePolicy({ archiveSource: { kind: 'protected-fixture', path: archivePath, sha256: dependencyHash(f.payload) } });
    installFixture();
    const binding = { modules: resolve(f.workspace, 'node_modules'), session: f.privateRoot,
        permit: nativePermitBinding(native.permit), npmConfigDigest: f.policy.trustPolicyDigest, archivePath };
    const request = nativeLifecycleRequest(binding);
    for (const path of request.write) mkdirSync(path, { mode: 0o700 });
    writeFixture(request.config, f.runPolicy.npmConfig);
    writeFixture(request.globalConfig, '');
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args) => {
        expect(args).toEqual(expect.arrayContaining([native.qualification.node.path, request.command[0], request.command[1]]));
        expect(args.join('\n')).not.toContain(archivePath);
        writeFixture(request.command[1], output);
        return 'isolated standalone result';
    });
    const run = (now = () => f.authority.now().getTime()) => runOfflineDependencyCommand(execute, native.qualification, request, now);
    const replaceArchive = (bytes: Uint8Array) => { chmodSync(archivePath, 0o600); writeFixture(archivePath, bytes); chmodSync(archivePath, 0o400); };
    await expect(run(() => Date.parse(native.permit.expiresAt))).rejects.toThrow(/qualification or permit expired/);
    replaceArchive(Buffer.from('substituted archive'));
    await expect(run()).rejects.toThrow(/archive changed/);
    replaceArchive(f.payload);
    const manifest = resolve(request.cwd, 'package.json');
    writeFixture(manifest, '{}');
    await expect(run()).rejects.toThrow(/package manifest differs/);
    writeFixture(manifest, f.indexedFiles['package.json'].bytes);
    let current = true;
    host.onPhysicalRead = () => { current = false; };
    await expect(run(() => {
        if (!current) throw new Error('protected fixture authority withdrawn during physical checks');
        return f.authority.now().getTime();
    })).rejects.toThrow(/withdrawn during physical checks/);
    host.onPhysicalRead = undefined;
    await expect(runOfflineDependencyCommand(execute, native.qualification, request)).rejects.toThrow(/current protected authority/);
    await expect(materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot))
        .rejects.toThrow(/selected verified archive/);
    expect(execute).not.toHaveBeenCalled();
    const result = await run();
    chmodSync(request.command[1], 0o400);
    expect(nativeLifecycleIsolationDigest(native.qualification, binding, () => f.authority.now().getTime())).toBe(result.isolationDigest);
    replaceArchive(Buffer.from('substituted archive'));
    expect(() => nativeLifecycleIsolationDigest(native.qualification, binding, () => f.authority.now().getTime())).toThrow(/archive changed/);
    expect(execute).toHaveBeenCalledTimes(1);
});

it('uses exact permit in the qualification and holds inconsistent saved native supply evidence without rerunning', async () => {
    const { policy, native, capability } = nativePolicy();
    expect(() => verifyOfflineDependencyReceipt(f.authorityRoot, native.qualification, capability, f.authority.now().getTime())).not.toThrow();
    expect(() => verifyOfflineDependencyReceipt(f.authorityRoot, native.qualification, { ...capability, permit: { ...capability.permit, entry: 'other.js' } },
        f.authority.now().getTime())).toThrow(/approved permit/);
    Object.assign(f.runPolicy, policy);
    const auth = authorityFixture(f);
    auth.selectBundle();
    const stockAndNative = vi.fn<typeof command>().mockImplementation(async (_program, args) => {
        if (args.includes('install')) installFixture();
        else writeFixture(args[4], output);
        return 'synthetic prepared result';
    });
    const execute: typeof command = (program, args, options) => program === 'git' ? auth.execute(program, args) : stockAndNative(program, args, options);
    const read = () => prepareProposalDependencies(auth.store, auth.target, auth.acceptance, execute);
    const initial = await read();
    expect(await read()).toEqual(initial);
    const path = resolve(f.privateRoot, 'dependency-preparation.json');
    const saved = JSON.parse(readFileSync(path, 'utf8'));
    saved.supply.materializationProof.native.isolationDigest = '0'.repeat(64);
    writeFixture(path, JSON.stringify(saved));
    await expect(read()).rejects.toMatchObject({ code: 'materialization' });
    saved.output.native.isolationDigest = saved.supply.materializationProof.native.isolationDigest;
    writeFixture(path, JSON.stringify(saved));
    await expect(read()).rejects.toMatchObject({ code: 'lifecycle' });
    expect(stockAndNative).toHaveBeenCalledTimes(2);
});
