import { createPublicKey, verify } from 'node:crypto';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { DependencyInputs } from './dependency-inputs';
import { canonicalDependencyJSON, currentDependencyPolicy, dependencyHash, hashFields, supplyWait, type DependencyAuthority, type DependencyPolicy } from './dependency-policy';
import { plainDirectory, privateDirectory, protectedBytes } from './protected-files';
import { inspectPnpmMetadata } from './pnpm-metadata';
import { inspectPnpmStore } from './pnpm-store';
import { inspectPnpmTarball } from './pnpm-tarball';
import { verifyRegistryPackage, type RegistryPackageEvidence } from './registry-evidence';

export interface DependencyBundleSeal {
    version: 1;
    inputsDigest: string;
    policyDigest: string;
    supplyAuthority: string;
    packages: RegistryPackageEvidence[];
    indexDigest: string;
    indexRowsDigest: string;
    metadataDigest: string;
    contentDigest: string;
}

export interface DependencyBundle {
    root: string;
    seal: DependencyBundleSeal;
    signature: string;
}

export interface VerifiedDependencySnapshot {
    inputsDigest: string;
    policyDigest: string;
    bundleDigest: string;
    indexDigest: string;
    metadataDigest: string;
    contentDigest: string;
    expiresAt: string;
}

export const dependencyBundleDigest = (seal: DependencyBundleSeal) => dependencyHash(canonicalDependencyJSON(seal));
export const packageEvidenceDirectory = (root: string, key: string) => resolve(root, 'fetches', hashFields(key));

export function assertBundleSealApproval(bundle: DependencyBundle, policy: DependencyPolicy, bundleDigest: string): void {
    if (bundle.seal.supplyAuthority !== policy.supplyAuthority)
        return supplyWait('provenance', 'The selected bundle has another supply authority');
    let signed = false;
    try {
        const key = createPublicKey(policy.evidencePublicKey);
        signed = key.asymmetricKeyType === 'ed25519' && verify(null, Buffer.from(bundleDigest, 'hex'), key, Buffer.from(bundle.signature, 'base64'));
    } catch { /* Unreadable proof remains unverified. */ }
    if (!signed) return supplyWait('provenance', 'The supply actor did not authenticate the exact bundle');
}

/** Recompute the identity and actual stores against a signature from the separately approved supply actor. */
export function revalidateDependencyBundle(bundle: DependencyBundle, inputs: DependencyInputs, authority: DependencyAuthority): VerifiedDependencySnapshot {
    const seal = bundle.seal;
    const { policy, now, expires } = currentDependencyPolicy(authority, seal.policyDigest);
    if (seal.version !== 1 || seal.supplyAuthority !== policy.supplyAuthority || seal.inputsDigest !== inputs.digest ||
        inputs.configurationDigest !== policy.configurationDigest || !Array.isArray(seal.packages))
        return supplyWait('policy', 'The supply bundle names another approved policy or dependency set');
    const bundleDigest = dependencyBundleDigest(seal);
    assertBundleSealApproval(bundle, policy, bundleDigest);
    privateDirectory(bundle.root);
    const proofByKey = new Map(seal.packages.map(proof => [proof.key, proof]));
    if (proofByKey.size !== seal.packages.length || proofByKey.size !== inputs.registryPackages.length)
        return supplyWait('integrity', 'The sealed registry observations do not cover the exact lock');
    const fetches = plainDirectory(resolve(bundle.root, 'fetches'));
    const expectedFetches = inputs.registryPackages.map(pkg => hashFields(pkg.key)).sort();
    if (hashFields(readdirSync(fetches).sort()) !== hashFields(expectedFetches))
        return supplyWait('integrity', 'The sealed registry inventory has unexpected or missing captures');
    if (inspectPnpmMetadata(resolve(bundle.root, 'cache'), inputs.registryPackages, proofByKey, policy.maxMetadataBytes) !== seal.metadataDigest)
        return supplyWait('integrity', 'The sealed pnpm registry cache changed');
    let freshness = expires;
    const archives = new Map<string, ReturnType<typeof inspectPnpmTarball>>();
    const compatible = new Set(inputs.packages.map(pkg => pkg.key));
    for (const pkg of inputs.registryPackages) {
        const proof = proofByKey.get(pkg.key);
        if (!proof) return supplyWait('miss', `Supply observations are missing for ${pkg.key}`);
        const directory = plainDirectory(packageEvidenceDirectory(bundle.root, pkg.key));
        if (hashFields(readdirSync(directory).sort()) !== hashFields(['package.tgz', 'packument.json']))
            return supplyWait('integrity', 'A registry capture contains unexpected evidence files');
        const payload = protectedBytes(resolve(directory, 'package.tgz'), policy.maxTarballBytes);
        freshness = Math.min(freshness, verifyRegistryPackage(pkg, proof,
            protectedBytes(resolve(directory, 'packument.json'), policy.maxMetadataBytes), payload, policy, now));
        if (compatible.has(pkg.key)) {
            try { archives.set(pkg.key, inspectPnpmTarball(payload)); }
            catch { return supplyWait('integrity', 'The authenticated tarball is outside the supported immutable pnpm archive format'); }
        }
    }
    const readback = inspectPnpmStore(resolve(bundle.root, 'store'), inputs.packages, archives);
    if (readback.indexDigest !== seal.indexDigest || readback.indexRowsDigest !== seal.indexRowsDigest || readback.contentDigest !== seal.contentDigest)
        return supplyWait('integrity', 'The sealed pnpm index or content inventory changed');
    return { inputsDigest: inputs.digest, policyDigest: seal.policyDigest, bundleDigest, indexDigest: seal.indexDigest,
        metadataDigest: seal.metadataDigest, contentDigest: seal.contentDigest, expiresAt: new Date(freshness).toISOString() };
}

export const sealDependencyBundle = revalidateDependencyBundle;
