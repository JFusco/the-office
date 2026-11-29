import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import type { ApkPackage } from '../../../../../server/overseer/guest/image/apk-package';
import { BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd } from '../../../../../server/overseer/guest/image/builder-layout';
import { KERNEL_RELEASE } from '../../../../../server/overseer/guest/image/package-files';
import { READER_LIBRARIES, readerLayout } from '../../../../../server/overseer/guest/image/reader-layout';
import type { TarEntry } from '../../../../../server/overseer/guest/image/tar-entries';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const dir = (path: string): TarEntry => ({ path, type: 'directory', mode: 0o755, data: Buffer.alloc(0), linkTarget: null, pax: {} });
const file = (path: string, data: Buffer | string = path, mode = 0o755): TarEntry => ({ path, type: 'file', mode, data: Buffer.from(data), linkTarget: null, pax: {} });
const pkg = (name: string, entries: TarEntry[]): ApkPackage =>
    ({ name, version: '1-r0', arch: 'aarch64', pkginfoArch: 'aarch64', sha256: '0'.repeat(64), signature: { key: 'k', algorithm: 'sha1' }, datahash: '0'.repeat(64), scripts: [], entries });
const library = (name: string) => pkg(name, [dir('usr'), dir('usr/lib'), file(`usr/lib/${name}.so.1`)]);
const BASE = `lib/modules/${KERNEL_RELEASE}`;

function packages(): Map<string, ApkPackage> {
    const modules = ['drivers/block/virtio_blk', 'fs/squashfs/squashfs', 'fs/ext4/ext4', 'fs/jbd2/jbd2', 'fs/mbcache', 'lib/crc/crc16'];
    const linux = pkg('linux-virt', [
        dir('boot'), file('boot/vmlinuz-virt', 'zboot'), dir('lib'), dir('lib/modules'), dir(BASE),
        file(`${BASE}/modules.dep`, [`kernel/fs/ext4/ext4.ko.gz: kernel/lib/crc/crc16.ko.gz kernel/fs/mbcache.ko.gz kernel/fs/jbd2/jbd2.ko.gz`,
            ...modules.filter(name => !name.endsWith('ext4')).map(name => `kernel/${name}.ko.gz:`), ''].join('\n')),
        ...modules.map(name => file(`${BASE}/kernel/${name}.ko.gz`, gzipSync(Buffer.from(`module ${name}`)), 0o644)),
    ]);
    const set = new Map<string, ApkPackage>([
        ['linux-virt', linux],
        ['busybox-static', pkg('busybox-static', [dir('bin'), file('bin/busybox.static', 'busybox')])],
        ['musl', pkg('musl', [dir('lib'), file('lib/ld-musl-aarch64.so.1', 'ld'), { ...dir('lib/libc.musl-aarch64.so.1'), type: 'symlink', linkTarget: 'ld-musl-aarch64.so.1' }])],
        ['apk-tools-static', pkg('apk-tools-static', [dir('sbin'), file('sbin/apk.static', 'apk')])],
        ['gpgv', pkg('gpgv', [dir('usr'), dir('usr/bin'), file('usr/bin/gpgv', 'gpgv')])],
        ['cosign', pkg('cosign', [dir('usr'), dir('usr/bin'), file('usr/bin/cosign', 'cosign')])],
        ['squashfs-tools', pkg('squashfs-tools', [dir('usr'), dir('usr/bin'), file('usr/bin/mksquashfs', 'mksquashfs')])],
        ['python3', pkg('python3', [dir('usr'), dir('usr/bin'), dir('usr/lib'), dir('usr/lib/python3.14'), file('usr/bin/python3.14', 'python'), file('usr/lib/libpython3.14.so.1.0', 'libpython'), file('usr/lib/python3.14/json.py', 'json', 0o644)])],
        ['setpriv', pkg('setpriv', [dir('bin'), file('bin/setpriv', 'setpriv')])],
        ['e2fsprogs', pkg('e2fsprogs', [dir('sbin'), dir('etc'), file('sbin/mke2fs', 'mke2fs'), file('etc/mke2fs.conf', 'conf', 0o644)])],
    ]);
    for (const name of new Set([...BUILDER_LIBRARIES, ...READER_LIBRARIES])) set.set(name, library(name));
    return set;
}

const reader = (files: Partial<Parameters<typeof readerLayout>[1]> = {}) => readerLayout(packages(), {
    init: Buffer.from('#!/bin/busybox ash\n'), readerInit: Buffer.from('# reader_init'), readerResult: Buffer.from('# reader_result'),
    recipes: new Map([['claude.json', Buffer.from('{}\n')], ['claude.argv', Buffer.from('-p\0')]]),
    providers: [
        { path: 'opt/claude/claude', mode: 0o755, bytes: Buffer.from('stub'), source: { kind: 'blob', sha256: sha(Buffer.from('stub')) } },
        { path: 'opt/codex/codex', mode: 0o755, bytes: Buffer.from('codex'), source: { kind: 'executable', member: 'codex-aarch64-unknown-linux-musl' } },
    ],
    ...files,
});

test('the reader initramfs inventory names busybox, the early modules in order and the init, each with its source', () => {
    const layout = reader();
    const byPath = new Map(layout.initrd.map(entry => [entry.path, entry]));
    expect([...byPath.keys()].sort()).toEqual(['bin', 'bin/busybox', 'bin/busybox.static', 'dev', 'etc', 'etc/overseer', 'etc/overseer/modules.order', 'init', 'lib', 'lib/modules',
        'lib/modules/crc16.ko', 'lib/modules/ext4.ko', 'lib/modules/jbd2.ko', 'lib/modules/mbcache.ko', 'lib/modules/squashfs.ko', 'lib/modules/virtio_blk.ko', 'newroot', 'proc', 'sys']);
    expect(byPath.get('bin/busybox.static')).toMatchObject({ type: 'file', source: { kind: 'package', package: 'busybox-static', member: 'bin/busybox.static' }, sha256: sha(Buffer.from('busybox')) });
    expect(byPath.get('lib/modules/ext4.ko')).toMatchObject({ source: { kind: 'module', package: 'linux-virt', member: `${BASE}/kernel/fs/ext4/ext4.ko.gz` }, sha256: sha(Buffer.from('module fs/ext4/ext4')) });
    const order = byPath.get('etc/overseer/modules.order')!;
    expect(order.type === 'file' && layout.blobs.get(order.sha256)!.toString()).toBe('virtio_blk.ko\nsquashfs.ko\ncrc16.ko\nmbcache.ko\njbd2.ko\next4.ko\n');
    expect(byPath.get('init')).toMatchObject({ mode: 0o755, source: { kind: 'blob' } });
    expect(layout.expectedInitrd.entries).toBe(byPath.size);
    expect(layout.initrd.map(entry => entry.path)).toEqual([...layout.initrd.map(entry => entry.path)].sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b))));
});

test('the reader root inventory holds the runtime, supervisor, recipes and providers, and nothing of the builder', () => {
    const layout = reader();
    const byPath = new Map(layout.tree.map(entry => [entry.path, entry]));
    for (const path of ['bin/setpriv', 'sbin/mke2fs', 'etc/mke2fs.conf', 'usr/bin/python3.14', 'usr/lib/python3.14/json.py', 'lib/ld-musl-aarch64.so.1', 'usr/lib/libcap-ng.so.1',
        'etc/passwd', 'etc/group', 'etc/overseer/claude.argv', 'run/r', 'opt/codex/codex-resources', 'dev', 'proc', 'sys', 'tmp'])
        expect(byPath.has(path), path).toBe(true);
    for (const path of ['usr/bin/cosign', 'usr/bin/gpgv', 'sbin/apk.static', 'usr/bin/mksquashfs', 'usr/lib/libgcrypt.so.1']) expect(byPath.has(path), path).toBe(false);
    expect(byPath.get('usr/lib/python3.14/reader_init.py')).toMatchObject({ mode: 0o600, source: { kind: 'blob' } });
    expect(byPath.get('opt/claude/claude')).toMatchObject({ mode: 0o755, source: { kind: 'blob', sha256: sha(Buffer.from('stub')) } });
    expect(byPath.get('opt/codex/codex')).toMatchObject({ source: { kind: 'executable', member: 'codex-aarch64-unknown-linux-musl' }, length: 5 });
    expect(layout.blobs.get(sha(Buffer.from('stub')))!.toString()).toBe('stub');
    expect(layout.blobs.has(sha(Buffer.from('codex')))).toBe(false);
    expect(() => reader({ providers: [{ path: 'opt/claude/claude', mode: 0o755, bytes: Buffer.from('x'), source: { kind: 'blob', sha256: '0'.repeat(64) } }] })).toThrow(/names another blob/);
    expect(() => reader({ providers: [{ path: 'bin/setpriv', mode: 0o755, bytes: Buffer.from('x'), source: { kind: 'blob', sha256: sha(Buffer.from('x')) } }] })).toThrow(/already supplied/);
    expect(byPath.has('opt/claude/pinned')).toBe(false);
});

test('the battery variant adds its pinned folders at 0755 beside the provider paths (#808)', () => {
    const layout = reader({
        providerDirectories: ['opt/claude/pinned', 'opt/codex/pinned'],
        providers: [
            { path: 'opt/claude/claude', mode: 0o755, bytes: Buffer.from('stub'), source: { kind: 'blob', sha256: sha(Buffer.from('stub')) } },
            { path: 'opt/claude/pinned/claude', mode: 0o755, bytes: Buffer.from('claude'), source: { kind: 'input', role: 'claude-binary' } },
        ],
    });
    const byPath = new Map(layout.tree.map(entry => [entry.path, entry]));
    expect(byPath.get('opt/claude/pinned')).toEqual({ type: 'directory', path: 'opt/claude/pinned', mode: 0o755 });
    expect(byPath.get('opt/codex/pinned')).toEqual({ type: 'directory', path: 'opt/codex/pinned', mode: 0o755 });
    expect(byPath.get('opt/claude/pinned/claude')).toMatchObject({ mode: 0o755, source: { kind: 'input', role: 'claude-binary' }, length: 6 });
    expect(layout.blobs.has(sha(Buffer.from('claude')))).toBe(false);
});

test('the builder initramfs holds the verifiers, interpreter, supervisor, ports and early driver', () => {
    const archive = builderInitrd(packages(), {
        init: Buffer.from('#!/bin/busybox ash\n'), supervisor: Buffer.from('# builder'), readerInit: Buffer.from('# reader_init'), readerResult: Buffer.from('# reader_result'),
        cpioNewc: Buffer.from('# cpio'), kernelImage: Buffer.from('# kernel'),
    });
    const text = Buffer.from(archive.bytes).toString('latin1');
    for (const path of ['sbin/apk.static', 'usr/bin/gpgv', 'usr/bin/cosign', 'usr/bin/mksquashfs', 'usr/bin/python3.14', 'usr/lib/python3.14/builder_init.py',
        'usr/lib/python3.14/cpio_newc.py', 'usr/lib/python3.14/kernel_image.py', 'lib/modules/virtio_blk.ko', 'etc/overseer/modules.order', 'work', 'init', ...BUILDER_APPLETS.map(applet => `bin/${applet}`)])
        expect(text.includes(`${path}\0`), path).toBe(true);
    expect(text.includes('lib/modules/ext4.ko\0')).toBe(false);
    expect(builderInitrd(packages(), { init: Buffer.from('#!/bin/busybox ash\n'), supervisor: Buffer.from('# builder'), readerInit: Buffer.from('# reader_init'), readerResult: Buffer.from('# reader_result'), cpioNewc: Buffer.from('# cpio'), kernelImage: Buffer.from('# kernel') }).sha256).toBe(archive.sha256);
});
