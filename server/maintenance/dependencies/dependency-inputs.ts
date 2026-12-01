import { parse } from 'yaml';
import { cmsDispatchMarker, dependencyHash, hashFields, pnpmVersion, supplyWait, type DependencyPolicy } from './dependency-policy';

export type DependencyFiles = Readonly<Record<string, string | Uint8Array>>;
export interface LockedDependency {
    key: string;
    name: string;
    version: string;
    integrity: string;
    packumentUrl: string;
    tarballUrl: string;
}

export interface DependencyInputs {
    digest: string;
    lockDigest: string;
    configurationDigest: string;
    files: readonly { path: string; sha256: string }[];
    packages: readonly LockedDependency[];
    /** pnpm's policy verifier sees the full lock, including off-platform optional resolutions. */
    registryPackages: readonly LockedDependency[];
}

const kinds = ['dependencies', 'devDependencies', 'optionalDependencies'] as const;
const npmName = /^(?:@[a-z0-9_.-]+\/)?[a-z0-9_.-]+$/;
const versionPattern = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const npmSpec = /^[0-9a-zA-Z.*~^<>=|+ _-]+$/;
export const integrityPattern = /^sha512-[A-Za-z0-9+/]{86}==$/;

export const dependencyPath = (path: string) =>
    !!path && path.split('/').every(part => /^[\w.@+%-]+$/.test(part) && part !== '.' && part !== '..');

function record(value: unknown, context: string): Record<string, unknown> {
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return supplyWait('resolution', `Malformed ${context}`);
    return value as Record<string, unknown>;
}

const optionalRecord = (value: unknown, context: string) => value === undefined ? {} : record(value, context);
const text = (value: string | Uint8Array) => Buffer.from(value).toString('utf8');
const sortedFields = (value: unknown): unknown =>
    Array.isArray(value) ? value.map(sortedFields) : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, part]) => [key, sortedFields(part)])) : value;

function manifestAt(files: DependencyFiles, importer: string): Record<string, unknown> {
    const path = importer === '.' ? 'package.json' : `${importer}/package.json`;
    try { return record(JSON.parse(text(files[path])), path); }
    catch { return supplyWait('resolution', `Missing or malformed committed manifest: ${path}`); }
}

function workspaceAt(files: DependencyFiles): Record<string, unknown> {
    try {
        return files['pnpm-workspace.yaml'] === undefined ? {} : record(parse(text(files['pnpm-workspace.yaml'])), 'workspace');
    } catch { return supplyWait('resolution', 'Malformed committed pnpm workspace'); }
}

/** Changing a reviewed dependency-policy setting needs a new policy even when the lock is complete. */
export function dependencyConfigurationDigest(files: DependencyFiles): string {
    const root = manifestAt(files, '.');
    return hashFields(sortedFields({ packageManager: root.packageManager, pnpm: root.pnpm ?? null,
        workspaces: root.workspaces ?? null, resolutions: root.resolutions ?? null, overrides: root.overrides ?? null,
        workspace: workspaceAt(files) }));
}

function usableOnPlatform(value: unknown, expected: string | undefined): boolean {
    if (value === undefined) return true;
    if (!Array.isArray(value) || value.some(part => typeof part !== 'string' || !/^!?[\w-]+$/.test(part)))
        return supplyWait('resolution', 'Invalid platform selector in frozen lock');
    if (!expected) return supplyWait('policy', 'The dependency policy does not bind the package platform selector');
    return !value.includes('!' + expected) && (value.every(part => part.startsWith('!')) || value.includes(expected) || value.includes('any'));
}

function lockedPackage(key: string, data: unknown, policy: DependencyPolicy) {
    const split = key.lastIndexOf('@'), name = key.slice(0, split), version = key.slice(split + 1);
    if (!npmName.test(name) || !versionPattern.test(version))
        return supplyWait('unsupported-inputs', `Unsupported non-registry lock package ${key}`);
    const entry = record(data, 'lock package'), resolution = record(entry.resolution, 'package resolution');
    const integrity = resolution.integrity;
    if (typeof integrity !== 'string' || !integrityPattern.test(integrity))
        return supplyWait('integrity', `Missing pinned SHA-512 integrity for ${key}`);
    const packumentUrl = `${policy.registry}/${name.replace('/', '%2f')}`;
    const tarballUrl = `${policy.registry}/${name}/-/${name.split('/').at(-1)}-${version}.tgz`;
    if (Object.keys(resolution).some(field => field !== 'integrity' && field !== 'tarball') ||
        resolution.tarball !== undefined && resolution.tarball !== tarballUrl)
        return supplyWait('unsupported-inputs', `Unsupported dependency source for ${key}`);
    const platform = policy.platform;
    const compatible = usableOnPlatform(entry.os, platform.os) && usableOnPlatform(entry.cpu, platform.arch) && usableOnPlatform(entry.libc, platform.libc);
    return { package: { key, name, version, integrity, packumentUrl, tarballUrl }, compatible };
}

function matchingImporters(lock: Record<string, unknown>, files: DependencyFiles, policy: DependencyPolicy) {
    const importers = record(lock.importers, 'lock importers');
    const manifestPaths = Object.keys(files).filter(path => /(^|\/)package\.json$/.test(path));
    const wanted = Object.keys(importers).map(path => path === '.' ? 'package.json' : `${path}/package.json`);
    if (policy.cmsReleaseDispatchManifest !== undefined) {
        const bytes = files[cmsDispatchMarker.path];
        if (policy.cmsReleaseDispatchManifest !== true || !bytes || dependencyHash(bytes) !== cmsDispatchMarker.sha256 ||
            wanted.includes(cmsDispatchMarker.path))
            return supplyWait('resolution', 'The approved CMS fixture marker differs or is a workspace importer');
        // Account for the marker in the file inventory without treating it as an importer.
        wanted.push(cmsDispatchMarker.path);
    }
    if (!Object.hasOwn(importers, '.') || hashFields(manifestPaths.sort()) !== hashFields(wanted.sort()))
        return supplyWait('resolution', 'The frozen lock does not bind all committed workspace manifests');
    for (const [path, raw] of Object.entries(importers)) {
        const manifest = manifestAt(files, path), importer = record(raw, 'lock importer');
        for (const kind of kinds) {
            const declared = optionalRecord(manifest[kind], kind), locked = optionalRecord(importer[kind], kind);
            if (hashFields(Object.keys(declared).sort()) !== hashFields(Object.keys(locked).sort()))
                return supplyWait('resolution', `The frozen lock and manifest disagree at ${path}`);
            for (const [name, specifier] of Object.entries(declared)) {
                if (!npmName.test(name) || typeof specifier !== 'string' || !specifier.trim() || !npmSpec.test(specifier))
                    return supplyWait('unsupported-inputs', `Unsupported manifest dependency source at ${path}`);
                const entry = record(locked[name], 'locked manifest dependency');
                if (entry.specifier !== specifier || typeof entry.version !== 'string')
                    return supplyWait('resolution', `The frozen lock and manifest disagree at ${path}`);
            }
        }
    }
}

function verifyPatches(lock: Record<string, unknown>, files: DependencyFiles, workspace: Record<string, unknown>) {
    const root = manifestAt(files, '.');
    const pnpm = optionalRecord(root.pnpm, 'manifest pnpm settings');
    const declared = { ...optionalRecord(pnpm.patchedDependencies, 'manifest patches'), ...optionalRecord(workspace.patchedDependencies, 'workspace patches') };
    const locked = optionalRecord(lock.patchedDependencies, 'lock patches'), paths = Object.keys(files).filter(path => path.endsWith('.patch')).sort();
    if (hashFields(Object.keys(declared).sort()) !== hashFields(Object.keys(locked).sort()) ||
        hashFields(paths) !== hashFields(Object.values(declared).sort()))
        return supplyWait('resolution', 'Committed patches do not match the reviewed manifest and lock');
    for (const [key, path] of Object.entries(declared)) {
        const patch = record(locked[key], 'lock patch');
        if (typeof path !== 'string' || patch.path !== path || typeof patch.hash !== 'string' || !patch.hash)
            return supplyWait('resolution', 'Missing or inconsistent frozen patch binding');
    }
}

/** Bind known committed inputs to the exact pnpm-v9 lock and platform-resolved public npm package inventory. */
export function bindDependencyInputs(files: DependencyFiles, policy: DependencyPolicy): DependencyInputs {
    for (const path of Object.keys(files)) {
        if (!dependencyPath(path) || !/(^|\/)package\.json$|^pnpm-(?:lock|workspace)\.yaml$|\.patch$/.test(path))
            return supplyWait('unsupported-inputs', `Unreviewed dependency input ${path}`);
    }
    const root = manifestAt(files, '.');
    if (root.packageManager !== `pnpm@${pnpmVersion}`)
        return supplyWait('unsupported-inputs', 'The candidate changes the approved package manager');
    const configurationDigest = dependencyConfigurationDigest(files);
    if (configurationDigest !== policy.configurationDigest)
        return supplyWait('policy', 'The candidate changes the approved workspace or package-manager policy');
    let lock: Record<string, unknown>;
    try { lock = record(parse(text(files['pnpm-lock.yaml'])), 'pnpm lock'); }
    catch { return supplyWait('resolution', 'A complete committed pnpm lock is required'); }
    if (lock.lockfileVersion !== '9.0') return supplyWait('unsupported-inputs', 'Unsupported pnpm lockfile version');
    matchingImporters(lock, files, policy);
    verifyPatches(lock, files, workspaceAt(files));
    const resolved = Object.entries(optionalRecord(lock.packages, 'lock packages')).sort(([a], [b]) => a.localeCompare(b))
        .map(([key, entry]) => lockedPackage(key, entry, policy));
    const registryPackages = resolved.map(entry => entry.package);
    const packages = resolved.filter(entry => entry.compatible).map(entry => entry.package);
    const inventory = Object.entries(files).sort(([a], [b]) => a.localeCompare(b))
        .map(([path, bytes]) => ({ path, sha256: dependencyHash(bytes) }));
    return { digest: hashFields([policy.project, policy.platform, inventory]), lockDigest: dependencyHash(files['pnpm-lock.yaml']),
        configurationDigest, files: inventory, packages, registryPackages };
}
