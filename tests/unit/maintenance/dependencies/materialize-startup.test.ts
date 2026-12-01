import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import { materializeDependencies, verifyMaterialization } from '../../../../server/maintenance/dependencies/materialize-dependencies';
import { checkOfflineQualification, offlineRuntimeClosureDigest } from '../../../../server/maintenance/dependencies/offline-dependency-runner';
import { verifyOfflineDependencyReceipt, type OfflineDependencyControlReceipt } from '../../../../server/maintenance/dependencies/qualification-receipt';
import type { command } from '../../../../server/workers/process';
import { supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>;
beforeEach(() => { f = supplyFixture(); });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });
const scope = 'literal-root-names-process-tree' as const;
function withListing() {
    const q = f.runPolicy.qualification;
    const node = resolve(f.root, 'tools/node'), pnpm = resolve(f.root, 'tools/pnpm.mjs');
    writeFixture(node, 'pinned Node'); writeFixture(pnpm, 'pinned pnpm');
    return { ...q, node: { path: node, sha256: dependencyHash('pinned Node') },
        pnpm: { path: pnpm, sha256: dependencyHash('pinned pnpm') }, startupDirectoryRead: scope };
}

it('accepts the stock install under its own exact process-tree scope and rechecks the recorded scope on reuse', async () => {
    const qualification = withListing(), policy = { ...f.runPolicy, qualification };
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args, opts) => {
        expect(args[1]).toContain('(allow file-read-data (literal "/"))');
        expect(args[1]).not.toContain('(subpath "/")');
        expect(args[1]).toContain('(deny network*)');
        writeFixture(resolve(opts!.cwd!, 'node_modules/fixture/index.js'), 'installed');
        return 'done';
    });
    const receipt = await materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot);
    const check = (q = qualification, saved = receipt) => verifyMaterialization(saved, { ...policy, qualification: q },
        f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority);
    check();
    expect(() => check(qualification, { ...receipt, isolationDigest: '0'.repeat(64) })).toThrow(/install isolation/);
    expect(() => verifyMaterialization(receipt, f.runPolicy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority))
        .toThrow(/install isolation/);
    expect(execute).toHaveBeenCalledTimes(1);
});

it('requires a current role-specific receipt for Node startup, inherited listing and the two denied child observations', () => {
    const q = withListing();
    const capability = { npmConfigDigest: dependencyHash(f.runPolicy.npmConfig) };
    const body: OfflineDependencyControlReceipt = JSON.parse(f.controlBytes);
    body.closureDigest = offlineRuntimeClosureDigest(q, capability);
    const verify = () => {
        const bytes = JSON.stringify(body);
        q.controlReceipt = dependencyHash(bytes);
        writeFixture(resolve(f.authorityRoot, 'qualification-receipts', q.controlReceipt + '.json'), bytes);
        verifyOfflineDependencyReceipt(f.authorityRoot, q, capability, f.authority.now().getTime());
    };
    expect(verify).toThrow(/root listing/);
    body.startupDirectoryRead = { scope, observations: {
        'pinned-node-started': 'passed', 'descendant-listed-root-names': 'passed',
        'protected-child-read-denied': 'passed', 'protected-subdirectory-list-denied': 'passed' } };
    verify();
    for (const control of Object.keys(body.startupDirectoryRead.observations) as (keyof typeof body.startupDirectoryRead.observations)[]) {
        Reflect.deleteProperty(body.startupDirectoryRead.observations, control);
        expect(verify).toThrow(/root listing/);
        body.startupDirectoryRead.observations[control] = 'passed';
    }
});

it('renders the narrower stock plan with only exact tool files and verified ancestor metadata', async () => {
    const qualification = { ...withListing(), readRoots: [], startupAncestorMetadata: 'literal-physical-ancestors' as const };
    const policy = { ...f.runPolicy, qualification };
    const execute = vi.fn<typeof command>().mockImplementation(async (_program, args, opts) => {
        expect(args[1]).toContain('(allow file-read-metadata (literal "/")');
        expect(args[1]).toContain(`(literal "${resolve(f.root, 'tools')}")`);
        expect(args[1]).not.toContain(`(subpath "${resolve(f.root, 'tools')}")`);
        expect(args[1]).not.toMatch(/\(subpath "\/(System\/Library|usr\/(lib|share))"\)/);
        writeFixture(resolve(opts!.cwd!, 'node_modules/fixture/index.js'), 'installed');
        return 'done';
    });
    const receipt = await materializeDependencies(execute, f.bundle, f.inputs, f.authority, policy, f.workspace, f.privateRoot);
    verifyMaterialization(receipt, policy, f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority);
    expect(() => verifyMaterialization(receipt, { ...policy, qualification: { ...qualification, startupAncestorMetadata: undefined } },
        f.workspace, f.privateRoot, receipt.snapshot, f.inputs, f.authority)).toThrow(/install isolation/);
    expect(() => checkOfflineQualification({ ...qualification, readRoots: ['/usr/share'] }, 'materialize',
        f.policyDigest, f.authority.now().getTime())).toThrow(/without tool read subtrees/);
});

it('excludes root subtrees, other entrypoints and lifecycle commands', () => {
    const q = withListing(), now = f.authority.now().getTime();
    expect(() => checkOfflineQualification({ ...q, readRoots: ['/'] }, 'materialize', f.policyDigest, now)).toThrow(/subtree/);
    expect(() => checkOfflineQualification({ ...q, node: f.runPolicy.qualification.node }, 'materialize', f.policyDigest, now))
        .toThrow(/qualified stock/);
    expect(() => checkOfflineQualification({ ...q, role: 'native-lifecycle' }, 'native-lifecycle', f.policyDigest, now))
        .toThrow(/qualified stock/);
});
