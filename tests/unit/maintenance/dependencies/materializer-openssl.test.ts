import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import { materializeDependencies, verifyMaterialization } from '../../../../server/maintenance/dependencies/materialize-dependencies';
import { materializerOpenSslConfig, stockMaterializerOpenSslConfig } from '../../../../server/maintenance/dependencies/materializer-openssl';
import { materializeCommandRequest, offlineRuntimeClosureDigest, runOfflineDependencyCommand } from '../../../../server/maintenance/dependencies/offline-dependency-runner';
import { verifyOfflineDependencyReceipt, type OfflineDependencyControlReceipt } from '../../../../server/maintenance/dependencies/qualification-receipt';
import type { command } from '../../../../server/workers/process';
import { supplyFixture, writeFixture } from './supply-fixture';

const observation = vi.hoisted(() => ({
    file: '/System/Library/OpenSSL/openssl.cnf', digest: '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa',
    owner: 0, nlink: 1, mode: 0o644, redirected: false, writableAncestor: false,
}));
vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    const parents = ['/', '/System', '/System/Library', '/System/Library/OpenSSL'];
    return { ...fs, lstatSync: (path: string, options?: { throwIfNoEntry?: boolean }) => {
        if (path === observation.file) return { isFile: () => !observation.redirected, uid: observation.owner,
            nlink: observation.nlink, mode: observation.mode, size: 9390 };
        if (parents.includes(path)) return { isDirectory: () => true, uid: 0,
            mode: path === '/System/Library/OpenSSL' && observation.writableAncestor ? 0o777 : 0o755 };
        return fs.lstatSync(path, options);
    }, realpathSync: (path: string) => parents.includes(path) ? path : fs.realpathSync(path) };
});
vi.mock('../../../../server/maintenance/dependencies/protected-files', async importOriginal => {
    const files = await importOriginal<typeof import('../../../../server/maintenance/dependencies/protected-files')>();
    return { ...files, protectedFileDigest: (path: string, limit: number) =>
        path === observation.file ? observation.digest : files.protectedFileDigest(path, limit) };
});

let fixture: ReturnType<typeof supplyFixture>;
beforeEach(() => {
    fixture = supplyFixture();
    Object.assign(observation, { digest: stockMaterializerOpenSslConfig.sha256, owner: 0, nlink: 1, mode: 0o644,
        redirected: false, writableAncestor: false });
});
afterEach(() => { rmSync(fixture.root, { recursive: true, force: true }); });

function stockRole() {
    const [node, pnpm] = ['node', 'pnpm.mjs'].map(name => {
        const path = resolve(fixture.root, 'tools', name);
        writeFixture(path, name);
        return { path, sha256: dependencyHash(name) };
    });
    return { ...fixture.runPolicy.qualification, node, pnpm };
}

it('renders no file exception by default and keeps the historical receipt valid', async () => {
    const role = fixture.runPolicy.qualification;
    const request = materializeCommandRequest(role, fixture.workspace, fixture.privateRoot);
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args) => {
        expect(args[1]).not.toContain(observation.file);
        return 'ordinary dry result';
    });
    await runOfflineDependencyCommand(execute, role, request);
    expect(execute).toHaveBeenCalledTimes(1);
    const capability = { npmConfigDigest: dependencyHash(fixture.runPolicy.npmConfig) };
    expect(() => verifyOfflineDependencyReceipt(fixture.authorityRoot, role, capability, fixture.authority.now().getTime())).not.toThrow();
});

it('binds only the literal data read to the stock command and rechecks the selected runtime on recovery', async () => {
    const old = stockRole();
    const role = { ...old, startupOpenSslConfig: stockMaterializerOpenSslConfig };
    const policy = { ...fixture.runPolicy, qualification: role };
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args, opts) => {
        expect(args[1]).toContain(`(allow file-read-data (literal "${observation.file}"))`);
        expect(args[1]).toContain(`(allow file-read-metadata (literal "/") (literal "/System") (literal "/System/Library") (literal "/System/Library/OpenSSL") (literal "${observation.file}"))`);
        expect(args[1]).not.toMatch(/\(subpath "\/System(?:\/|"\))/);
        expect(args[1]).toContain('(deny network*)');
        expect(args[1].split('\n').filter(rule => /process-exec|file-write/.test(rule)).join('\n')).not.toContain(observation.file);
        expect(args.slice(2, 5)).toEqual([role.node.path, role.pnpm.path, 'install']);
        expect(opts!.replaceEnv).not.toHaveProperty('OPENSSL_CONF');
        writeFixture(resolve(opts!.cwd!, 'node_modules/fixture/index.js'), 'fixture installed');
        return 'done';
    });
    const receipt = await materializeDependencies(execute, fixture.bundle, fixture.inputs, fixture.authority,
        policy, fixture.workspace, fixture.privateRoot);
    const check = (qualification = role) => verifyMaterialization(receipt, { ...policy, qualification },
        fixture.workspace, fixture.privateRoot, receipt.snapshot, fixture.inputs, fixture.authority);
    expect(check).not.toThrow();
    expect(() => verifyMaterialization(receipt, { ...policy, qualification: old }, fixture.workspace, fixture.privateRoot,
        receipt.snapshot, fixture.inputs, fixture.authority)).toThrow(/install isolation/);
    writeFixture(role.pnpm.path, 'unbound tool');
    expect(check).toThrow(/exact pin/);
    expect(execute).toHaveBeenCalledTimes(1);
});

it('refuses a substituted config, broader scope, wrong role or different invocation before dispatch', async () => {
    const role = { ...stockRole(), startupOpenSslConfig: stockMaterializerOpenSslConfig };
    const request = materializeCommandRequest(role, fixture.workspace, fixture.privateRoot);
    const execute = vi.fn<typeof command>();
    expect(() => materializerOpenSslConfig({ ...role, startupOpenSslConfig: { ...stockMaterializerOpenSslConfig, extra: 'unreviewed' } } as typeof role))
        .toThrow(/exact stock/);
    expect(() => materializerOpenSslConfig({ ...role, readRoots: ['/System'] })).toThrow(/literal read/);
    expect(() => materializerOpenSslConfig({ ...role, role: 'native-lifecycle' })).toThrow(/exact stock/);
    observation.writableAncestor = true;
    await expect(runOfflineDependencyCommand(execute, role, request)).rejects.toThrow(/trusted physical directory/);
    observation.writableAncestor = false;
    observation.redirected = true;
    await expect(runOfflineDependencyCommand(execute, role, request)).rejects.toThrow(/exact materializer pin/);
    observation.redirected = false;
    observation.digest = dependencyHash('different config');
    await expect(runOfflineDependencyCommand(execute, role, request)).rejects.toThrow(/exact materializer pin/);
    observation.digest = stockMaterializerOpenSslConfig.sha256;
    await expect(runOfflineDependencyCommand(execute, role, { ...request, command: [role.pnpm.path, '--version'] })).rejects.toThrow(/stock offline install/);
    await expect(runOfflineDependencyCommand(execute, role, { ...request, write: [...request.write, '/System'] })).rejects.toThrow(/stock offline install/);
    expect(execute).not.toHaveBeenCalled();
});

it('requires same-profile stock install, literal read, and inert sibling refusal in a new receipt', () => {
    const old = stockRole();
    const role = { ...old, startupOpenSslConfig: stockMaterializerOpenSslConfig };
    const capability = { npmConfigDigest: dependencyHash(fixture.runPolicy.npmConfig) };
    const receipt: OfflineDependencyControlReceipt = JSON.parse(fixture.controlBytes);
    receipt.closureDigest = offlineRuntimeClosureDigest(role, capability);
    expect(receipt.closureDigest).not.toBe(offlineRuntimeClosureDigest(old, capability));
    const verify = () => {
        const bytes = JSON.stringify(receipt);
        role.controlReceipt = dependencyHash(bytes);
        writeFixture(resolve(fixture.authorityRoot, 'qualification-receipts', role.controlReceipt + '.json'), bytes);
        verifyOfflineDependencyReceipt(fixture.authorityRoot, role, capability, fixture.authority.now().getTime());
    };
    expect(verify).toThrow(/OpenSSL configuration read/);
    receipt.startupOpenSslConfig = { scope: 'literal-stock-config-process-tree', observations: {
        'pinned-node-config-read': 'passed', 'protected-sibling-read-denied': 'passed', 'stock-offline-install-completed': 'passed',
    } };
    expect(verify).not.toThrow();
    for (const control of Object.keys(receipt.startupOpenSslConfig.observations) as (keyof typeof receipt.startupOpenSslConfig.observations)[]) {
        Reflect.deleteProperty(receipt.startupOpenSslConfig.observations, control);
        expect(verify).toThrow(/OpenSSL configuration read/);
        receipt.startupOpenSslConfig.observations[control] = 'passed';
    }
    const currentWithOldRights = { ...old, controlReceipt: role.controlReceipt };
    expect(() => verifyOfflineDependencyReceipt(fixture.authorityRoot, currentWithOldRights, capability,
        fixture.authority.now().getTime())).toThrow(/OpenSSL configuration read/);
});
