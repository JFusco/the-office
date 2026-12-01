import { createHash } from 'node:crypto';

export const npmRegistry = 'https://registry.npmjs.org';
export const pnpmVersion = '11.29.0';
export const cmsDispatchMarker = {
    path: 'tests/fixtures/release-dispatch/package.json',
    sha256: '8005a3491db7d92f36ac66369861589f9c47123d3a7c71e643fc2c06168cd45a',
} as const;

export type DependencyWaitCode = 'policy' | 'unsupported-inputs' | 'resolution' | 'miss' | 'expired' |
    'integrity' | 'provenance' | 'acquisition' | 'materialization' | 'lifecycle';

export class DependencySupplyWait extends Error {
    constructor(readonly code: DependencyWaitCode, detail: string, readonly requestId?: string) {
        super(detail);
        this.name = 'DependencySupplyWait';
    }
}

export interface DependencyPolicy {
    version: 1;
    project: string;
    registry: typeof npmRegistry;
    registryAuthority: string;
    trustPolicyDigest: string;
    supplyAuthority: string;
    evidencePublicKey: string;
    maxMetadataAgeMs: number;
    minimumPackageAgeMs: number;
    maxTarballBytes: number;
    maxMetadataBytes: number;
    expiresAt: string;
    platform: { os: string; arch: string; libc?: string; node: string; pnpm: typeof pnpmVersion };
    /** Digests of workspace and package-manager behavior approved by the project owner. */
    configurationDigest: string;
    /** The protected CMS fixture declares CommonJS in a non-workspace directory. */
    cmsReleaseDispatchManifest?: true;
}

export interface DependencyAuthority {
    now(): Date;
    current(): { policy: DependencyPolicy; digest: string } | undefined;
}

export const dependencyHash = (bytes: string | Uint8Array): string => createHash('sha256').update(bytes).digest('hex');
export const hashFields = (fields: unknown): string => dependencyHash(JSON.stringify(fields));
/** Canonical JSON for signed policy facts. Byte-exact protected files are pinned separately. */
export function canonicalDependencyJSON(value: unknown): string {
    const sort = (next: unknown): unknown =>
        Array.isArray(next) ? next.map(sort) : next && typeof next === 'object'
            ? Object.fromEntries(Object.entries(next).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
                .map(([key, part]) => [key, sort(part)])) : next;
    return JSON.stringify(sort(value));
}
export const sha256Pattern = /^[a-f0-9]{64}$/;

export function supplyWait(code: DependencyWaitCode, detail: string): never {
    throw new DependencySupplyWait(code, detail);
}

/** Read current authority and trusted time together. An old bundle cannot keep a withdrawn policy alive. */
export function currentDependencyPolicy(authority: DependencyAuthority, requiredDigest?: string) {
    const current = authority.current(), now = authority.now().getTime();
    if (!current || !sha256Pattern.test(current.digest) || requiredDigest !== undefined && current.digest !== requiredDigest)
        return supplyWait('policy', 'The dependency policy is absent, changed or withdrawn');
    const { policy } = current;
    if (!policy || typeof policy.expiresAt !== 'string' || !policy.platform)
        return supplyWait('policy', 'The dependency policy has incomplete approved settings');
    const expires = Date.parse(policy.expiresAt);
    if (!Number.isFinite(now) || !Number.isFinite(expires) || !(now < expires))
        return supplyWait('expired', 'The dependency policy expired or its trusted time is unavailable');
    if (policy.version !== 1 || policy.registry !== npmRegistry || policy.platform.pnpm !== pnpmVersion ||
        [policy.project, policy.registryAuthority, policy.supplyAuthority, policy.evidencePublicKey,
            policy.platform.os, policy.platform.arch, policy.platform.node].some(value => typeof value !== 'string' || !value) ||
        !sha256Pattern.test(policy.configurationDigest) || !sha256Pattern.test(policy.trustPolicyDigest) ||
        !Number.isSafeInteger(policy.minimumPackageAgeMs) || policy.minimumPackageAgeMs < 0 ||
        [policy.maxMetadataAgeMs, policy.maxTarballBytes, policy.maxMetadataBytes].some(limit => !Number.isSafeInteger(limit) || limit <= 0))
        return supplyWait('policy', 'The dependency policy has unsupported source, limits or trust settings');
    return { ...current, now, expires };
}
