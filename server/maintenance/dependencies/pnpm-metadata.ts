import { resolve } from 'node:path';
import type { LockedDependency } from './dependency-inputs';
import { hashFields, supplyWait } from './dependency-policy';
import { inventory, protectedBytes } from './protected-files';
import type { RegistryPackageEvidence } from './registry-evidence';

interface RegistryManifest { name?: string; version?: string; dist?: { integrity?: string; tarball?: string } }
interface PnpmMirror {
    name?: string;
    versions: Record<string, RegistryManifest>;
    time?: Record<string, string>;
}
interface MirrorIndex { name?: string; versions: [string, number, number][]; time?: Record<string, string> }

const mirrorVariants = ['metadata', 'metadata-full', 'metadata-full-filtered'];
const strictUtf8 = new TextDecoder('utf-8', { fatal: true });

function json<T>(bytes: Uint8Array): T { return JSON.parse(strictUtf8.decode(bytes)) as T; }

/** Read pnpm 11's two real mirror encodings and the exact locked manifests they contain. */
function readMirror(bytes: Buffer, versions: ReadonlySet<string>): PnpmMirror {
    const split = bytes.indexOf(10);
    if (split < 0) throw new Error('Missing pnpm mirror header');
    const indexHeader = /^pnpm-meta-v1 (\d+) (\d+)$/.exec(strictUtf8.decode(bytes.subarray(0, split)));
    if (!indexHeader) {
        const headers = json<{ uncacheable?: boolean }>(bytes.subarray(0, split));
        if (headers.uncacheable) throw new Error('Uncacheable pnpm response');
        return json(bytes.subarray(split + 1));
    }

    const start = split + 1, headersEnd = start + Number(indexHeader[1]), indexEnd = headersEnd + Number(indexHeader[2]);
    if (!Number.isSafeInteger(indexEnd) || headersEnd > start + 64 * 1024 || indexEnd > bytes.length)
        throw new Error('Invalid pnpm mirror framing');
    if (json<{ uncacheable?: boolean }>(bytes.subarray(start, headersEnd)).uncacheable)
        throw new Error('Uncacheable pnpm response');
    const index = json<MirrorIndex>(bytes.subarray(headersEnd, indexEnd));
    const manifests: Record<string, RegistryManifest> = Object.create(null);
    const indexed = new Set<string>();
    for (const [version, offset, length] of index.versions) {
        const from = indexEnd + offset, end = from + length;
        if (typeof version !== 'string' || !Number.isSafeInteger(offset) || offset < 0 || !Number.isSafeInteger(length) ||
            length < 1 || !Number.isSafeInteger(end) || end > bytes.length || indexed.has(version))
            throw new Error('Invalid pnpm mirror version index');
        indexed.add(version);
        if (versions.has(version)) manifests[version] = json<RegistryManifest>(bytes.subarray(from, end));
    }
    return { name: index.name, versions: manifests, time: index.time };
}

/** Validate mirrored registry identity and locked content as well as the signed exact cache digest. */
export function inspectPnpmMetadata(root: string, packages: readonly LockedDependency[],
    authenticity: ReadonlyMap<string, RegistryPackageEvidence>, fileLimit: number) {
    const byName = new Map<string, LockedDependency[]>();
    for (const pkg of packages) {
        const group = byName.get(pkg.name);
        if (group) group.push(pkg);
        else byName.set(pkg.name, [pkg]);
    }
    const files = inventory(root, fileLimit);
    const expectedPaths = new Map<string, string>([...byName.keys()].flatMap(name => mirrorVariants
        .map(kind => [`v12/${kind}/https%3A+registry.npmjs.org/${name}.jsonl`, name] as const)));
    const confirmed = new Set<string>();
    for (const file of files) {
        const name = expectedPaths.get(file.path), wanted = name && byName.get(name);
        if (!wanted) return supplyWait('integrity', 'The sealed pnpm registry cache contains unrelated metadata');
        let mirror: PnpmMirror;
        try {
            mirror = readMirror(protectedBytes(resolve(root, file.path), fileLimit), new Set(wanted.map(pkg => pkg.version)));
        } catch { return supplyWait('integrity', 'The sealed registry metadata is not a supported pnpm mirror'); }
        if (mirror?.name !== name || !mirror.versions || typeof mirror.versions !== 'object' || Array.isArray(mirror.versions))
            return supplyWait('provenance', 'The pnpm mirror contains metadata for another registry package');
        for (const pkg of wanted) {
            if (!Object.hasOwn(mirror.versions, pkg.version)) continue;
            const entry = mirror.versions[pkg.version], proof = authenticity.get(pkg.key);
            if (!entry || !proof || entry.name !== pkg.name || entry.version !== pkg.version ||
                entry.dist?.integrity !== pkg.integrity || entry.dist.tarball !== pkg.tarballUrl ||
                mirror.time?.[pkg.version] !== proof.publishedAt)
                return supplyWait('provenance', 'The pnpm mirror differs from the authenticated version metadata');
            confirmed.add(pkg.key);
        }
    }
    if (confirmed.size !== packages.length) return supplyWait('miss', 'The sealed registry cache omits locked package metadata');
    return hashFields(files);
}
