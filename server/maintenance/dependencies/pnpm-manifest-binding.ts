import type { LockedDependency } from './dependency-inputs';
import { canonicalDependencyJSON, supplyWait } from './dependency-policy';
import type { PnpmIndexedFile } from './pnpm-index-record';

// Stock pnpm 11.29.0's normalizeBundledManifest output and package-build classification.
const selectedFields = ['bin', 'bundledDependencies', 'bundleDependencies', 'cpu', 'dependencies', 'devDependencies', 'directories',
    'engines', 'gypfile', 'libc', 'name', 'optionalDependencies', 'os', 'peerDependencies', 'peerDependenciesMeta'] as const;
const lifecycle = ['preinstall', 'install', 'postinstall'] as const;

export function verifyPnpmManifestBinding(pkg: LockedDependency, archiveManifest: Buffer, indexedManifest: Record<string, unknown>,
    files: ReadonlyMap<string, PnpmIndexedFile>, requiresBuild: boolean) {
    let manifest: Record<string, unknown>;
    try {
        manifest = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(archiveManifest)) as Record<string, unknown>;
    } catch { return supplyWait('integrity', 'The verified package manifest is unreadable'); }
    if (manifest?.name !== pkg.name || manifest.version !== pkg.version)
        return supplyWait('integrity', 'The verified archive manifest names another package or version');
    const sourceScripts = manifest.scripts as Record<string, unknown> | undefined;
    const scripts = Object.fromEntries(lifecycle.filter(name => Boolean(sourceScripts?.[name])).map(name => [name, sourceScripts?.[name]]));
    const selected = { version: pkg.version, ...Object.fromEntries(selectedFields.filter(field => manifest[field] != null)
        .map(field => [field, manifest[field]])), ...(Object.keys(scripts).length ? { scripts } : {}) };
    const build = Object.keys(scripts).length > 0 || (files.has('binding.gyp') && manifest.gypfile !== false) ||
        [...files.keys()].some(path => path.startsWith('.hooks/'));
    if (canonicalDependencyJSON(indexedManifest) !== canonicalDependencyJSON(selected) || requiresBuild !== build)
        return supplyWait('integrity', 'The pnpm index metadata or build classification differs from the authenticated archive');
}
