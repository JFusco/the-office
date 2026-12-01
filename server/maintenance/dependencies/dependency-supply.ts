import type { DependencyInputs } from './dependency-inputs';
import { currentDependencyPolicy, hashFields, sha256Pattern, supplyWait, type DependencyAuthority } from './dependency-policy';
import { verifyRegistryPackage, verifyRegistryResponse, type RegistryPackageEvidence, type RegistryResponse } from './registry-evidence';

export interface BoundedRegistryTransport {
    get(input: { url: string; limit: number; registryAuthority: string; timeoutMs: number; redirects: 0; retries: 0 }): Promise<{ receipt: RegistryResponse; bytes: Uint8Array }>;
}

export interface SupplyPackage {
    evidence: RegistryPackageEvidence;
    metadata: Uint8Array;
    payload: Uint8Array;
}

export interface SupplyJournal {
    read(id: string): { status: 'started' } | { status: 'complete'; packages: readonly SupplyPackage[] } | undefined;
    /** Atomic and durable. False means another writer already owns this acquisition. */
    claim(id: string): boolean;
    save(id: string, packages: readonly SupplyPackage[]): void;
}

export const acquisitionIdentity = (project: string, inputsDigest: string, policyDigest: string, approvalDigest: string) =>
    hashFields([project, inputsDigest, policyDigest, approvalDigest]);

/** No transport is supplied by Office. An approved external actor owns the bounded transport and trust verifier. */
export async function acquireDependencyBundle(inputs: DependencyInputs, policyDigest: string, authority: DependencyAuthority,
    journal: SupplyJournal, transport: BoundedRegistryTransport, verifyTrust: (metadata: Uint8Array, packageKey: string) => Promise<RegistryPackageEvidence['trust']>,
    approvedAcquisitionDigest: string) {
    const { policy, now } = currentDependencyPolicy(authority, policyDigest);
    if (!sha256Pattern.test(approvedAcquisitionDigest) || inputs.configurationDigest !== policy.configurationDigest)
        return supplyWait('policy', 'An explicit supply acquisition and matching input policy are required');
    // A new, explicitly approved binding can reseed expired evidence without retrying an uncertain acquisition.
    const id = acquisitionIdentity(policy.project, inputs.digest, policyDigest, approvedAcquisitionDigest);
    for (const pkg of inputs.registryPackages) {
        const names = pkg.name.split('/');
        if (!/^(?:@[a-z0-9_.-]+\/)?[a-z0-9_.-]+$/.test(pkg.name) || !/^\d+\.\d+\.\d+(?:-[\w.-]+)?(?:\+[\w.-]+)?$/.test(pkg.version) ||
            pkg.key !== `${pkg.name}@${pkg.version}` || pkg.packumentUrl !== `${policy.registry}/${pkg.name.replace('/', '%2f')}` ||
            pkg.tarballUrl !== `${policy.registry}/${pkg.name}/-/${names.at(-1)}-${pkg.version}.tgz`)
            return supplyWait('provenance', 'The requested dependency is outside the approved fixed registry paths');
    }
    const saved = journal.read(id);
    if (saved?.status === 'complete') {
        if (saved.packages.length !== inputs.registryPackages.length) return supplyWait('acquisition', 'The acquisition read-back is incomplete');
        for (const [index, pkg] of inputs.registryPackages.entries()) {
            const previous = saved.packages[index];
            verifyRegistryPackage(pkg, previous.evidence, previous.metadata, previous.payload, policy, now);
        }
        return saved.packages;
    }
    if (saved || !journal.claim(id)) return supplyWait('acquisition', 'The earlier acquisition must be read back before reuse');
    const packages: SupplyPackage[] = [];
    for (const pkg of inputs.registryPackages) {
        const options = { timeoutMs: 10_000, registryAuthority: policy.registryAuthority, redirects: 0 as const, retries: 0 as const };
        currentDependencyPolicy(authority, policyDigest);
        const metadata = await transport.get({ url: pkg.packumentUrl, limit: policy.maxMetadataBytes, ...options });
        const current = currentDependencyPolicy(authority, policyDigest);
        const captured = Buffer.from(metadata.bytes);
        // Reject malformed source and metadata before another request. A later trust decision still verifies both captures.
        verifyRegistryResponse(metadata.receipt, pkg.packumentUrl, captured, policy.maxMetadataBytes, policy, current.now);
        let publishedAt: string;
        try { publishedAt = JSON.parse(captured.toString('utf8')).time[pkg.version]; }
        catch { return supplyWait('provenance', 'The registry package publication time is unavailable'); }
        currentDependencyPolicy(authority, policyDigest);
        const tarball = await transport.get({ url: pkg.tarballUrl, limit: policy.maxTarballBytes, ...options });
        const trust = await verifyTrust(captured, pkg.key);
        const evidence = { key: pkg.key, packageMetadata: metadata.receipt, tarball: tarball.receipt, trust, publishedAt };
        const payload = Buffer.from(tarball.bytes);
        verifyRegistryPackage(pkg, evidence, captured, payload, policy, currentDependencyPolicy(authority, policyDigest).now);
        packages.push({ evidence, metadata: captured, payload });
    }
    currentDependencyPolicy(authority, policyDigest);
    journal.save(id, packages);
    return packages;
}
