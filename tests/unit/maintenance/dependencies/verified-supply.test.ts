import { lstatSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { revalidateDependencyBundle } from '../../../../server/maintenance/dependencies/dependency-bundle';
import { bindDependencyInputs } from '../../../../server/maintenance/dependencies/dependency-inputs';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import { acquireDependencyBundle, type BoundedRegistryTransport, type SupplyJournal } from '../../../../server/maintenance/dependencies/dependency-supply';
import { readDependencyTree } from '../../../../server/maintenance/dependencies/dependency-tree';
import { assertDependencyPolicyCurrent, assertSupplyCurrent, assertSupplyDispatchCurrent, assertSupplyPolicyDispatchCurrent, prepareProposalDependencies } from '../../../../server/maintenance/dependencies/proposal-supply';
import { authorityFixture, supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>;
beforeEach(() => { f = supplyFixture(); });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

describe('verified dependency supply', () => {
    it('binds the opted-in CMS CommonJS marker as data while requiring every other manifest to match an importer', () => {
        const path = 'tests/fixtures/release-dispatch/package.json';
        const bytes = '{\n  "type": "commonjs"\n}\n';
        const files = { ...f.files, [path]: bytes };
        const policy = { ...f.policy, cmsReleaseDispatchManifest: true as const };
        const bound = bindDependencyInputs(files, policy);
        expect(bound.digest).not.toBe(f.inputs.digest);
        expect(bound.files).toContainEqual({ path, sha256: dependencyHash(bytes) });
        expect(bound.registryPackages).toEqual(f.inputs.registryPackages);
        expect(() => bindDependencyInputs(files, f.policy)).toThrow(/workspace manifests/);
        expect(() => bindDependencyInputs(f.files, policy)).toThrow(/fixture marker/);
        expect(() => bindDependencyInputs({ ...files, [path]: '{"scripts":{"test":"fixture"}}' }, policy)).toThrow(/fixture marker/);
        expect(() => bindDependencyInputs({ ...files, 'other/package.json': bytes }, policy)).toThrow(/workspace manifests/);
        const extraImporter = f.files['pnpm-lock.yaml'].replace('importers:', 'importers:\n  tests/fixtures/release-dispatch: {}');
        expect(() => bindDependencyInputs({ ...files, 'pnpm-lock.yaml': extraImporter }, policy)).toThrow(/workspace importer/);
    });

    it('binds independent compatible stock index, metadata and package observations and identifies changed committed locks', () => {
        const evidence = revalidateDependencyBundle(f.bundle, f.inputs, f.authority);
        expect(evidence).toMatchObject({ bundleDigest: f.bundleDigest, inputsDigest: f.inputs.digest, expiresAt: '2030-01-03T10:01:00.000Z' });
        const changed = bindDependencyInputs({ ...f.files, 'pnpm-lock.yaml': f.files['pnpm-lock.yaml'] + '# regenerated\n' }, f.policy);
        expect(changed.digest).not.toBe(f.inputs.digest);
        expect(() => revalidateDependencyBundle(f.bundle, changed, f.authority)).toThrowError(expect.objectContaining({ code: 'policy' }));
    });

    it('refuses withdrawal, expiration and later changed package-manager cache bytes', () => {
        expect(revalidateDependencyBundle(f.bundle, f.inputs, f.authority).bundleDigest).toBe(f.bundleDigest);
        f.setTime('2030-01-03T10:01:00.000Z');
        expect(() => revalidateDependencyBundle(f.bundle, f.inputs, f.authority)).toThrowError(expect.objectContaining({ code: 'expired' }));
        f.setTime('2030-01-03T10:00:00.000Z');
        writeFixture(resolve(f.bundle.root, 'cache', f.metadataPath), 'different content');
        expect(() => revalidateDependencyBundle(f.bundle, f.inputs, f.authority)).toThrowError(expect.objectContaining({ code: 'integrity' }));
        f.withdraw();
        expect(() => revalidateDependencyBundle(f.bundle, f.inputs, f.authority)).toThrowError(expect.objectContaining({ code: 'policy' }));
    });

    it('admits one ordered bounded acquisition and reuses its verified result without repeating transport', async () => {
        let saved: ReturnType<SupplyJournal['read']>;
        const journal: SupplyJournal = {
            read: () => saved, claim: () => { saved = { status: 'started' }; return true; },
            save: (_id, packages) => { saved = { status: 'complete', packages }; },
        };
        const get = vi.fn<BoundedRegistryTransport['get']>()
            .mockResolvedValueOnce({ receipt: f.proofs.packageMetadata, bytes: f.metadata })
            .mockResolvedValueOnce({ receipt: f.proofs.tarball, bytes: f.payload });
        const run = () => acquireDependencyBundle(f.inputs, f.policyDigest, f.authority,
            journal, { get }, async () => f.trust, dependencyHash('approved acquisition'));
        expect(await run()).toHaveLength(1);
        expect(await run()).toHaveLength(1);
        expect(get.mock.calls.map(([options]) => options)).toEqual([
            { url: f.pkg.packumentUrl, limit: f.policy.maxMetadataBytes, registryAuthority: f.policy.registryAuthority, timeoutMs: 10000, redirects: 0, retries: 0 },
            { url: f.pkg.tarballUrl, limit: f.policy.maxTarballBytes, registryAuthority: f.policy.registryAuthority, timeoutMs: 10000, redirects: 0, retries: 0 },
        ]);
    });

    it('keeps an unsupported metadata response as an attempted observation and never requests package bytes', async () => {
        let started = false;
        const journal: SupplyJournal = { read: () => started ? { status: 'started' } : undefined,
            claim: () => { started = true; return true; }, save: vi.fn() };
        const get = vi.fn<BoundedRegistryTransport['get']>().mockResolvedValue({
            receipt: { ...f.proofs.packageMetadata, tlsVerified: false }, bytes: f.metadata,
        });
        const run = () => acquireDependencyBundle(f.inputs, f.policyDigest, f.authority,
            journal, { get }, async () => f.trust, dependencyHash('approved acquisition'));
        await expect(run()).rejects.toMatchObject({ code: 'provenance' });
        await expect(run()).rejects.toMatchObject({ code: 'acquisition' });
        expect(get).toHaveBeenCalledTimes(1);
        expect(journal.save).not.toHaveBeenCalled();
    });

    it('rejects a read closure under protected Office data before consulting a matching role proof', () => {
        const a = authorityFixture(f);
        const protectedPath = resolve(a.store.dataRoot, 'private-do-not-expose');
        mkdirSync(protectedPath, { mode: 0o700 });
        const runPolicy = { ...f.runPolicy, qualification: { ...f.runPolicy.qualification, readRoots: [protectedPath] } };
        const body = JSON.stringify(runPolicy), materializationPolicyDigest = dependencyHash(body);
        writeFixture(resolve(f.authorityRoot, 'materialization', `${materializationPolicyDigest}.json`), body);
        writeFixture(a.current, JSON.stringify({ version: 1, acceptancePolicyDigest: a.acceptance, policyDigest: f.policyDigest,
            materializationPolicyDigest }));
        expect(() => assertDependencyPolicyCurrent(a.store, a.acceptance)).toThrow(/overlaps a protected environment/);
    });

    it('blocks a cold miss, prepares precisely one private copy when indexed and rechecks policy at the acceptance boundary', async () => {
        const { head, tree, acceptance, materializationPolicyDigest, current, bundle, execute: fixtureCommand, store, target, selectBundle } = authorityFixture(f);
        const execute = vi.fn(fixtureCommand);
        const policy = assertDependencyPolicyCurrent(store, acceptance);
        expect(policy).toMatchObject({ nativeRequired: false });
        expect(assertSupplyPolicyDispatchCurrent(store, acceptance, policy)).toBe(policy.expiresAt);
        await expect(prepareProposalDependencies(store, target, acceptance, execute)).rejects.toMatchObject({ code: 'miss' });
        expect(lstatSync(resolve(f.workspace, 'node_modules'), { throwIfNoEntry: false })).toBeUndefined();
        selectBundle();
        const evidence = await prepareProposalDependencies(store, target, acceptance, execute);
        expect(evidence).toMatchObject({ acceptancePolicyDigest: acceptance, materializationPolicyDigest, inputsDigest: f.inputs.digest, bundleDigest: f.bundleDigest });
        expect(await prepareProposalDependencies(store, target, acceptance, execute)).toEqual(evidence);
        expect(execute.mock.calls.filter(([program]) => program === 'sandbox-exec')).toHaveLength(1);
        assertSupplyCurrent(store, evidence);
        expect(assertSupplyDispatchCurrent(store, evidence)).toBe(Date.parse(evidence.expiresAt));
        f.setTime(evidence.expiresAt);
        expect(() => assertSupplyDispatchCurrent(store, evidence)).toThrowError(expect.objectContaining({ code: 'expired' }));
        f.setTime('2030-01-03T10:00:00.000Z');
        writeFixture(f.controlPath, '{}');
        expect(() => assertSupplyDispatchCurrent(store, evidence)).toThrowError(expect.objectContaining({ code: 'policy' }));
        writeFixture(f.controlPath, f.controlBytes);
        const bundleFile = resolve(bundle, 'bundle.json');
        writeFixture(bundleFile, JSON.stringify({ seal: f.bundle.seal, signature: Buffer.alloc(64).toString('base64') }));
        expect(() => assertSupplyDispatchCurrent(store, evidence)).toThrowError(expect.objectContaining({ code: 'provenance' }));
        writeFixture(bundleFile, JSON.stringify({ seal: f.bundle.seal, signature: f.bundle.signature }));
        writeFixture(resolve(f.workspace, 'package.json'), 'changed');
        await expect(readDependencyTree(execute, f.workspace, head, tree)).rejects.toMatchObject({ code: 'integrity' });
        writeFixture(current, '{}');
        expect(() => assertSupplyCurrent(store, evidence)).toThrowError(expect.objectContaining({ code: 'policy' }));
    });
});
