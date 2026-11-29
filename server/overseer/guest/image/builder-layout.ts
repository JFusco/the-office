import type { ApkPackage } from './apk-package';
import { cpioNewc, type CpioArchive } from './cpio-newc';
import { imageTree } from './image-tree';
import { directories, earlyModules, file, librarySelections, link, mergeEntries } from './package-files';

/**
 * The builder guest's bootstrap initramfs (#803): the maintained verifiers and `mksquashfs`, the
 * interpreter that supervises them, their libraries, BusyBox, the early block driver, and the
 * repository's builder init and supervisor. It is assembled on the host from verified packages only.
 */

export interface BuilderSources {
    readonly init: Uint8Array;
    readonly supervisor: Uint8Array;
    readonly readerInit: Uint8Array;
    readonly readerResult: Uint8Array;
    /** The guest's ports of the deterministic host writers (coordinator decision 4). */
    readonly cpioNewc: Uint8Array;
    readonly kernelImage: Uint8Array;
}

export const BUILDER_LIBRARIES = Object.freeze([
    'libgcrypt', 'libgpg-error', 'libassuan', 'npth', 'libbz2', 'zlib', 'pcsc-lite-libs', 'zstd-libs', 'xz-libs', 'lz4-libs', 'lzo',
    'libffi', 'libexpat', 'mpdecimal', 'libgcc', 'libstdc++', 'libcrypto3', 'libssl3', 'sqlite-libs', 'readline', 'libncursesw', 'libpanelw',
]);
/** BusyBox applets the builder and the unit tests call by name. */
export const BUILDER_APPLETS = Object.freeze(['sh', 'ash', 'cat', 'head', 'sleep', 'ls', 'mkdir', 'rm', 'echo', 'true', 'false', 'ip', 'mount', 'printf', 'env']);

export function builderInitrd(packages: ReadonlyMap<string, ApkPackage>, sources: BuilderSources): CpioArchive {
    const contents = [...packages].map(([name, pkg]) => ({ package: name, entries: pkg.entries }));
    const tree = imageTree(contents, [
        { package: 'busybox-static', include: ['bin/busybox.static'] },
        { package: 'musl', include: ['lib/ld-musl-aarch64.so.1', 'lib/libc.musl-aarch64.so.1'] },
        { package: 'apk-tools-static', include: ['sbin/apk.static'] },
        { package: 'gpgv', include: ['usr/bin/gpgv'] },
        { package: 'cosign', include: ['usr/bin/cosign'] },
        { package: 'squashfs-tools', include: ['usr/bin/mksquashfs'] },
        { package: 'python3', include: ['usr/bin/python3.14', 'usr/lib/libpython3.14.so.1.0', 'usr/lib/python3.14/**'] },
        ...librarySelections(packages, BUILDER_LIBRARIES),
    ]);
    const modules = earlyModules(packages.get('linux-virt')!, ['virtio_blk']);
    return cpioNewc(mergeEntries(tree, [
        ...directories(0o755, 'dev', 'proc', 'sys', 'tmp', 'work', 'etc', 'etc/overseer', 'lib/modules'),
        link('bin/busybox', 'busybox.static'),
        ...BUILDER_APPLETS.map(applet => link(`bin/${applet}`, 'busybox')),
        file('init', sources.init, 0o755),
        file('usr/lib/python3.14/builder_init.py', sources.supervisor, 0o600),
        file('usr/lib/python3.14/reader_init.py', sources.readerInit, 0o600),
        file('usr/lib/python3.14/reader_result.py', sources.readerResult, 0o600),
        file('usr/lib/python3.14/cpio_newc.py', sources.cpioNewc, 0o600),
        file('usr/lib/python3.14/kernel_image.py', sources.kernelImage, 0o600),
        ...modules.files,
        file('etc/overseer/modules.order', Buffer.from(`${modules.order.join('\n')}\n`)),
    ]));
}
