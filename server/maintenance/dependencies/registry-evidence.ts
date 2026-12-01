import { createHash } from 'node:crypto';
import type { LockedDependency } from './dependency-inputs';
import { dependencyHash, supplyWait, type DependencyPolicy } from './dependency-policy';

export interface RegistryResponse {
    requestUrl: string;
    finalUrl: string;
    status: number;
    tlsVerified: boolean;
    authority: string;
    fetchedAt: string;
    sha256: string;
}

export interface RegistryPackageEvidence {
    key: string;
    packageMetadata: RegistryResponse;
    tarball: RegistryResponse;
    publishedAt: string;
    /** Reviewed pnpm trust verification for these exact captured bytes, covered by the supply signature. */
    trust: { policyDigest: string; verifiedAt: string; outcome: 'passed' };
}

export function verifyRegistryResponse(receipt: RegistryResponse, url: string, bytes: Uint8Array,
    limit: number, policy: DependencyPolicy, now: number): number {
    const fetched = Date.parse(receipt.fetchedAt);
    if (receipt.requestUrl !== url || receipt.finalUrl !== url || receipt.status !== 200 || receipt.tlsVerified !== true ||
        receipt.authority !== policy.registryAuthority || !Number.isFinite(fetched) || fetched > now ||
        !bytes.length || bytes.length > limit || dependencyHash(bytes) !== receipt.sha256)
        return supplyWait('provenance', 'The bounded response does not match the approved registry acquisition');
    return fetched;
}

export function verifyRegistryPackage(pkg: LockedDependency, proof: RegistryPackageEvidence, metadata: Uint8Array,
    payload: Uint8Array, policy: DependencyPolicy, now: number): number {
    if (proof.key !== pkg.key) return supplyWait('provenance', 'Registry evidence names another locked package');
    const metadataTime = verifyRegistryResponse(proof.packageMetadata, pkg.packumentUrl, metadata, policy.maxMetadataBytes, policy, now);
    const payloadTime = verifyRegistryResponse(proof.tarball, pkg.tarballUrl, payload, policy.maxTarballBytes, policy, now);
    if (`sha512-${createHash('sha512').update(payload).digest('base64')}` !== pkg.integrity)
        return supplyWait('integrity', `Registry payload integrity differs for ${pkg.key}`);
    let manifest: { name?: string; versions?: Record<string, { name?: string; version?: string; dist?: { integrity?: string; tarball?: string } }>;
        time?: Record<string, string> };
    try { manifest = JSON.parse(Buffer.from(metadata).toString('utf8')); }
    catch { return supplyWait('provenance', `Malformed registry packument for ${pkg.key}`); }
    const version = manifest?.versions?.[pkg.version], published = manifest?.time?.[pkg.version];
    const publishedAt = Date.parse(published ?? '');
    if (manifest?.name !== pkg.name || version?.name !== pkg.name || version?.version !== pkg.version ||
        version.dist?.integrity !== pkg.integrity || version.dist?.tarball !== pkg.tarballUrl ||
        published !== proof.publishedAt || !Number.isFinite(publishedAt) || publishedAt > Math.min(metadataTime, payloadTime))
        return supplyWait('provenance', `Published identity, artifact or age evidence does not match ${pkg.key}`);
    if (Math.min(metadataTime, payloadTime) - publishedAt < policy.minimumPackageAgeMs)
        return supplyWait('policy', `The package did not meet the approved minimum age: ${pkg.key}`);
    const verified = Date.parse(proof.trust.verifiedAt);
    if (proof.trust.outcome !== 'passed' || proof.trust.policyDigest !== policy.trustPolicyDigest ||
        !Number.isFinite(verified) || verified < Math.max(metadataTime, payloadTime) || verified > now)
        return supplyWait('provenance', `Missing version-bound pnpm trust decision for ${pkg.key}`);
    const expires = metadataTime + policy.maxMetadataAgeMs;
    if (!(now < expires)) return supplyWait('expired', `Registry metadata expired for ${pkg.key}`);
    return expires;
}
