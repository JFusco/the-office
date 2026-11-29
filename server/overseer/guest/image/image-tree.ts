import type { CpioEntry } from './cpio-newc';
import type { TarEntry } from './tar-entries';

/**
 * The image tree assembled from verified package contents (#803), in memory, never on the host
 * filesystem.
 *
 * - **Allowlist:** only selected paths are taken. A selection is an exact path or a `dir/**` subtree,
 *   and each must match at least one entry, so a package that drifts is caught. A selected entry's
 *   ancestor directories come from the package's own directory entries; a missing one is refused.
 * - **Links:** symlinks are stored as links and never followed to write. When a destination's parent
 *   is a symlink in the tree, it is resolved inside the image root (`..` stops at the root, 40 hops at
 *   most) and must reach a directory. A directory declared over a link to a directory joins it; writing
 *   anything else onto an existing symlink is refused.
 * - **Duplicates:** a directory may be declared again with the same mode; any other second destination
 *   is refused, naming both packages.
 */

export interface PackageContents { readonly package: string; readonly entries: readonly TarEntry[] }
export interface Selection { readonly package: string; readonly include: readonly string[] }
/** A laid-out entry; a file also names the package member it came from, so a builder can re-derive it. */
export type ImageTreeEntry = CpioEntry & { readonly source?: { readonly package: string; readonly member: string } };

type Node =
    | { readonly type: 'directory'; readonly mode: number; readonly from: string }
    | { readonly type: 'file'; readonly mode: number; readonly bytes: Uint8Array; readonly from: string; readonly member: string }
    | { readonly type: 'symlink'; readonly target: string; readonly from: string };

export class ImageTreeError extends Error {
    constructor(readonly at: string, readonly reason: string) {
        super(`image path ${at} ${reason}`);
        this.name = 'ImageTreeError';
    }
}

const fault = (at: string, reason: string): never => { throw new ImageTreeError(at, reason); };
const MAX_HOPS = 40;

function matches(pattern: string, path: string): boolean {
    if (pattern.endsWith('/**')) {
        const root = pattern.slice(0, -3);
        return path === root || path.startsWith(`${root}/`);
    }
    return path === pattern;
}

const ancestors = (path: string) => path.split('/').slice(0, -1).map((_, index, parts) => parts.slice(0, index + 1).join('/'));

/** Resolves the directory a path's parent names, following links inside the image root. */
function resolveDirectory(tree: Map<string, Node>, path: string, at: string): string {
    let pending = path === '' ? [] : path.split('/');
    let resolved: string[] = [];
    let hops = 0;
    while (pending.length > 0) {
        const part = pending.shift()!;
        if (part === '' || part === '.') continue;
        if (part === '..') { resolved.pop(); continue; }
        const candidate = [...resolved, part].join('/');
        const node = tree.get(candidate);
        if (!node) return fault(at, `has no directory ${candidate} in the image`);
        if (node.type === 'symlink') {
            if (++hops > MAX_HOPS) return fault(at, `resolves through more than ${MAX_HOPS} links`);
            const target = node.target.split('/');
            if (node.target.startsWith('/')) resolved = [];
            pending = [...target, ...pending];
            continue;
        }
        if (node.type !== 'directory') return fault(at, `passes through the file ${candidate}`);
        resolved.push(part);
    }
    return resolved.join('/');
}

function place(tree: Map<string, Node>, path: string, node: Node): void {
    const slash = path.lastIndexOf('/');
    const parent = slash < 0 ? '' : resolveDirectory(tree, path.slice(0, slash), path);
    const destination = parent === '' ? path.slice(slash + 1) : `${parent}/${path.slice(slash + 1)}`;
    const existing = tree.get(destination);
    if (!existing) { tree.set(destination, node); return; }
    if (existing.type === 'symlink') {
        // A directory declared where the tree already links to a directory is that directory; anything else would write through the link.
        if (node.type === 'directory') { resolveDirectory(tree, destination, path); return; }
        return fault(path, `would be written through the link ${destination} from ${existing.from}`);
    }
    if (existing.type === 'directory' && node.type === 'directory') {
        if (existing.mode !== node.mode) fault(path, `is a directory with mode ${node.mode.toString(8)} from ${node.from}, but ${existing.mode.toString(8)} from ${existing.from}`);
        return;
    }
    fault(path, `is supplied by both ${existing.from} and ${node.from}`);
}

export function imageTree(contents: readonly PackageContents[], selections: readonly Selection[]): ImageTreeEntry[] {
    const byPackage = new Map(contents.map(item => [item.package, item]));
    if (byPackage.size !== contents.length) fault('(packages)', 'lists a package twice');
    const tree = new Map<string, Node>();
    for (const selection of selections) {
        const source = byPackage.get(selection.package);
        if (!source) return fault(selection.package, 'is selected but not supplied');
        const entries = new Map(source.entries.map(entry => [entry.path, entry]));
        if (entries.size !== source.entries.length) fault(selection.package, 'lists a path twice');
        const chosen = new Set<string>();
        for (const pattern of selection.include) {
            const hit = source.entries.filter(entry => matches(pattern, entry.path));
            if (hit.length === 0) fault(pattern, `matches nothing in ${selection.package}`);
            for (const entry of hit) chosen.add(entry.path);
        }
        for (const path of [...chosen]) for (const ancestor of ancestors(path)) {
            const entry = entries.get(ancestor);
            if (!entry || entry.type !== 'directory') fault(path, `has no directory entry for ${ancestor} in ${selection.package}`);
            chosen.add(ancestor);
        }
        for (const path of [...chosen].sort()) {
            const entry = entries.get(path)!;
            const from = selection.package;
            place(tree, path, entry.type === 'symlink'
                ? { type: 'symlink', target: entry.linkTarget!, from }
                : entry.type === 'directory' ? { type: 'directory', mode: entry.mode, from } : { type: 'file', mode: entry.mode, bytes: entry.data, from, member: path });
        }
    }
    return [...tree].map(([path, node]): ImageTreeEntry => node.type === 'file'
        ? { type: 'file', path, mode: node.mode, bytes: node.bytes, source: { package: node.from, member: node.member } }
        : node.type === 'directory' ? { type: 'directory', path, mode: node.mode } : { type: 'symlink', path, target: node.target });
}
