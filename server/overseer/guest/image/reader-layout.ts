import type { ApkPackage } from './apk-package';
import { cpioNewc, type CpioArchive, type CpioEntry } from './cpio-newc';
import { imageTree, type ImageTreeEntry } from './image-tree';
import { directories, earlyModules, file, librarySelections, link, mergeEntries, sha256 } from './package-files';

/**
 * The reader guest's reviewed inventory (#803): every path, mode and link of its initramfs and root
 * tree, with the verified source each file comes from. The builder guest produces the artifacts from
 * this inventory, re-deriving each file and checking it against the digest recorded here. The host
 * also writes the initramfs itself from the same inventory, so the two can be compared byte for byte.
 */

export type InventorySource =
    | { readonly kind: 'package'; readonly package: string; readonly member: string }
    | { readonly kind: 'module'; readonly package: string; readonly member: string }
    | { readonly kind: 'blob'; readonly sha256: string }
    | { readonly kind: 'input'; readonly role: string }
    | { readonly kind: 'executable'; readonly member: string };

export type InventoryEntry =
    | { readonly type: 'directory'; readonly path: string; readonly mode: number }
    | { readonly type: 'symlink'; readonly path: string; readonly target: string }
    | { readonly type: 'file'; readonly path: string; readonly mode: number; readonly sha256: string; readonly length: number; readonly source: InventorySource };

/** A file the host already holds: its bytes and where the builder finds them. */
export interface PlacedFile { readonly path: string; readonly mode: number; readonly bytes: Uint8Array; readonly source: InventorySource }

export interface ReaderLayout {
    readonly initrd: readonly InventoryEntry[];
    readonly tree: readonly InventoryEntry[];
    readonly blobs: ReadonlyMap<string, Uint8Array>;
    /** The host's own `initrd.cpio` from the same inventory, for the byte comparison. */
    readonly expectedInitrd: CpioArchive;
}

export interface ReaderFiles {
    readonly init: Uint8Array;
    readonly readerInit: Uint8Array;
    readonly readerResult: Uint8Array;
    /** `etc/overseer/<provider>.json` and `.argv`, generated from the reviewed reader builders. */
    readonly recipes: ReadonlyMap<string, Uint8Array>;
    /** The provider executables at their install paths: inputs, verified archive members, or evidence stubs. */
    readonly providers: readonly PlacedFile[];
    /** Directories only the variant adds (the battery's `pinned/` folders), at mode 0755. */
    readonly providerDirectories?: readonly string[];
}

export const READER_LIBRARIES = Object.freeze([
    'libffi', 'libexpat', 'mpdecimal', 'libgcc', 'libstdc++', 'libcrypto3', 'libssl3', 'libbz2', 'xz-libs', 'zlib', 'sqlite-libs', 'readline', 'libncursesw', 'libpanelw',
    'libcap-ng', 'libeconf', 'e2fsprogs-libs', 'libcom_err', 'libblkid', 'libuuid',
]);
export const READER_MODULES = Object.freeze(['virtio_blk', 'squashfs', 'ext4']);
const PASSWD = 'root:x:0:0:root:/root:/sbin/nologin\nreader:x:1000:1000:reader:/run/r/home:/sbin/nologin\n';
const GROUP = 'root:x:0:\nreader:x:1000:\n';

function inventory(entries: readonly (ImageTreeEntry | (CpioEntry & { source?: InventorySource }))[], blobs: Map<string, Uint8Array>): InventoryEntry[] {
    return entries.map((entry): InventoryEntry => {
        if (entry.type !== 'file') return entry.type === 'directory' ? { type: 'directory', path: entry.path, mode: entry.mode } : { type: 'symlink', path: entry.path, target: entry.target };
        const digest = sha256(entry.bytes);
        let source = entry.source as InventorySource | { package: string; member: string } | undefined;
        if (!source) source = { kind: 'blob', sha256: digest };
        else if (!('kind' in source)) source = { kind: 'package', package: source.package, member: source.member };
        if (source.kind === 'blob') {
            if (source.sha256 !== digest) throw new Error(`image path ${entry.path} names another blob`);
            blobs.set(digest, entry.bytes);
        }
        return { type: 'file', path: entry.path, mode: entry.mode, sha256: digest, length: entry.bytes.byteLength, source: source as InventorySource };
    }).sort((a, b) => Buffer.compare(Buffer.from(a.path), Buffer.from(b.path)));
}

export function readerLayout(packages: ReadonlyMap<string, ApkPackage>, files: ReaderFiles): ReaderLayout {
    const contents = [...packages].map(([name, pkg]) => ({ package: name, entries: pkg.entries }));
    const blobs = new Map<string, Uint8Array>();

    const modules = earlyModules(packages.get('linux-virt')!, READER_MODULES);
    const linux = packages.get('linux-virt')!;
    const moduleFiles = modules.files.map(entry => {
        const member = linux.entries.find(item => item.path.endsWith(`/${entry.path.slice('lib/modules/'.length)}.gz`))!.path;
        return { ...entry, source: { kind: 'module', package: 'linux-virt', member } as InventorySource };
    });
    const initrdEntries = mergeEntries(imageTree(contents, [{ package: 'busybox-static', include: ['bin/busybox.static'] }]), [
        ...directories(0o755, 'dev', 'proc', 'sys', 'newroot', 'etc', 'etc/overseer', 'lib', 'lib/modules'),
        link('bin/busybox', 'busybox.static'),
        file('init', files.init, 0o755),
        ...moduleFiles,
        file('etc/overseer/modules.order', Buffer.from(`${modules.order.join('\n')}\n`)),
    ]);

    const tree = mergeEntries(imageTree(contents, [
        { package: 'busybox-static', include: ['bin/busybox.static'] },
        { package: 'musl', include: ['lib/ld-musl-aarch64.so.1', 'lib/libc.musl-aarch64.so.1'] },
        { package: 'python3', include: ['usr/bin/python3.14', 'usr/lib/libpython3.14.so.1.0', 'usr/lib/python3.14/**'] },
        { package: 'setpriv', include: ['bin/setpriv'] },
        { package: 'e2fsprogs', include: ['sbin/mke2fs', 'etc/mke2fs.conf'] },
        ...librarySelections(packages, READER_LIBRARIES),
    ]), [
        ...directories(0o755, 'dev', 'proc', 'sys', 'run', 'run/r', 'tmp', 'etc/overseer', 'opt', 'opt/claude', 'opt/codex', 'opt/codex/codex-resources'),
        ...directories(0o755, ...(files.providerDirectories ?? [])),
        link('bin/busybox', 'busybox.static'),
        file('usr/lib/python3.14/reader_init.py', files.readerInit, 0o600),
        file('usr/lib/python3.14/reader_result.py', files.readerResult, 0o600),
        file('etc/passwd', Buffer.from(PASSWD)),
        file('etc/group', Buffer.from(GROUP)),
        ...[...files.recipes].map(([name, bytes]) => file(`etc/overseer/${name}`, bytes)),
        ...files.providers.map(provider => ({ type: 'file' as const, path: provider.path, mode: provider.mode, bytes: provider.bytes, source: provider.source })),
    ]);

    const initrd = inventory(initrdEntries, blobs);
    return Object.freeze({ initrd, tree: inventory(tree, blobs), blobs, expectedInitrd: cpioNewc(initrdEntries) });
}
