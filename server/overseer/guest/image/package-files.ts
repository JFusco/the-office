import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import type { ApkPackage } from './apk-package';
import type { CpioEntry } from './cpio-newc';
import type { Selection } from './image-tree';

/**
 * Small, shared rules for laying out an image from verified packages (#803): a package's shared
 * libraries, the kernel's early modules in dependency order, and merging extra entries into a tree.
 */

export const KERNEL_RELEASE = '6.18.65-0-virt';

/** A package's top-level shared objects and their links, under `lib/` or `usr/lib/`. */
export function libraryPaths(pkg: ApkPackage): string[] {
    return pkg.entries.filter(entry => entry.type !== 'directory' && /^(usr\/)?lib\/[^/]+\.so(\.[0-9.]+)?$/.test(entry.path)).map(entry => entry.path);
}

export function librarySelections(packages: ReadonlyMap<string, ApkPackage>, names: readonly string[]): Selection[] {
    return names.map(name => {
        const pkg = packages.get(name);
        if (!pkg) throw new Error(`package ${name} is not in the verified set`);
        const include = libraryPaths(pkg);
        if (!include.length) throw new Error(`package ${name} has no shared library`);
        return { package: name, include };
    });
}

/**
 * The named modules and their dependencies from the release's own `modules.dep`, dependencies first,
 * each decompressed from its signed `.ko.gz` with its appended signature kept.
 */
export function earlyModules(linux: ApkPackage, wanted: readonly string[]): { order: string[]; files: CpioEntry[] } {
    const base = `lib/modules/${KERNEL_RELEASE}`;
    const dep = linux.entries.find(entry => entry.path === `${base}/modules.dep`);
    if (!dep) throw new Error('the kernel package has no modules.dep');
    const graph = new Map<string, string[]>();
    for (const line of dep.data.toString('utf8').split('\n')) {
        if (!line) continue;
        const [module, rest = ''] = line.split(':');
        graph.set(module, rest.trim().split(/\s+/).filter(Boolean));
    }
    const order: string[] = [];
    const visit = (module: string, path: string[]) => {
        if (order.includes(module)) return;
        if (path.includes(module)) throw new Error(`modules.dep has a cycle at ${module}`);
        const deps = graph.get(module);
        if (!deps) throw new Error(`modules.dep has no ${module}`);
        for (const next of deps) visit(next, [...path, module]);
        order.push(module);
    };
    for (const name of wanted) {
        const matches = [...graph.keys()].filter(module => module.endsWith(`/${name}.ko.gz`));
        if (matches.length !== 1) throw new Error(`module ${name} is not exactly one entry in modules.dep`);
        visit(matches[0], []);
    }
    const files = order.map(module => {
        const entry = linux.entries.find(item => item.path === `${base}/${module}`);
        if (!entry || entry.type !== 'file') throw new Error(`the kernel package has no ${module}`);
        return { type: 'file' as const, path: `lib/modules/${module.split('/').at(-1)!.replace(/\.gz$/, '')}`, mode: 0o644, bytes: gunzipSync(entry.data, { maxOutputLength: 16_777_216 }) };
    });
    return { order: files.map(file => file.path.slice('lib/modules/'.length)), files };
}

/** Adds entries to a tree; an existing path is allowed only as the same directory. */
export function mergeEntries(base: readonly CpioEntry[], extra: readonly CpioEntry[]): CpioEntry[] {
    const byPath = new Map(base.map(entry => [entry.path, entry]));
    for (const entry of extra) {
        const existing = byPath.get(entry.path);
        if (existing) {
            if (existing.type === 'directory' && entry.type === 'directory' && existing.mode === entry.mode) continue;
            throw new Error(`image path ${entry.path} is already supplied`);
        }
        byPath.set(entry.path, entry);
    }
    return [...byPath.values()];
}

export const directories = (mode: number, ...paths: string[]): CpioEntry[] => paths.map(path => ({ type: 'directory', path, mode }));
export const file = (path: string, bytes: Uint8Array, mode = 0o644): CpioEntry => ({ type: 'file', path, mode, bytes });
export const link = (path: string, target: string): CpioEntry => ({ type: 'symlink', path, target });
export const sha256 = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
