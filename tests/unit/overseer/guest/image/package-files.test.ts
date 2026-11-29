import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import type { ApkPackage } from '../../../../../server/overseer/guest/image/apk-package';
import { directories, earlyModules, file, KERNEL_RELEASE, librarySelections, libraryPaths, link, mergeEntries } from '../../../../../server/overseer/guest/image/package-files';
import type { TarEntry } from '../../../../../server/overseer/guest/image/tar-entries';

const entry = (path: string, type: TarEntry['type'] = 'file', data: Buffer = Buffer.from(path), linkTarget: string | null = null): TarEntry =>
    ({ path, type, mode: type === 'directory' ? 0o755 : 0o644, data: type === 'file' ? data : Buffer.alloc(0), linkTarget, pax: {} });
export const syntheticPackage = (name: string, entries: TarEntry[]): ApkPackage =>
    ({ name, version: '1-r0', arch: 'aarch64', pkginfoArch: 'aarch64', sha256: '0'.repeat(64), signature: { key: 'k', algorithm: 'sha1' }, datahash: '0'.repeat(64), scripts: [], entries });

const BASE = `lib/modules/${KERNEL_RELEASE}`;
const module = (path: string, body: string) => entry(`${BASE}/${path}`, 'file', gzipSync(Buffer.from(body)));
const linux = syntheticPackage('linux-virt', [
    entry(`${BASE}/modules.dep`, 'file', Buffer.from([
        'kernel/fs/ext4/ext4.ko.gz: kernel/lib/crc/crc16.ko.gz kernel/fs/mbcache.ko.gz kernel/fs/jbd2/jbd2.ko.gz',
        'kernel/fs/jbd2/jbd2.ko.gz:', 'kernel/fs/mbcache.ko.gz:', 'kernel/lib/crc/crc16.ko.gz:',
        'kernel/drivers/block/virtio_blk.ko.gz:', 'kernel/fs/squashfs/squashfs.ko.gz:', 'kernel/a.ko.gz: kernel/b.ko.gz', 'kernel/b.ko.gz: kernel/a.ko.gz', '',
    ].join('\n'))),
    module('kernel/fs/ext4/ext4.ko.gz', 'ext4~Module signature appended~'), module('kernel/fs/jbd2/jbd2.ko.gz', 'jbd2'), module('kernel/fs/mbcache.ko.gz', 'mbcache'),
    module('kernel/lib/crc/crc16.ko.gz', 'crc16'), module('kernel/drivers/block/virtio_blk.ko.gz', 'virtio_blk'), module('kernel/fs/squashfs/squashfs.ko.gz', 'squashfs'),
]);

test('a package\'s libraries are its top-level shared objects and links', () => {
    const pkg = syntheticPackage('libz', [
        entry('usr', 'directory'), entry('usr/lib', 'directory'), entry('usr/lib/libz.so.1.4'), entry('usr/lib/libz.so.1', 'symlink', undefined, 'libz.so.1.4'),
        entry('usr/lib/libz.a'), entry('usr/lib/engines-3/x.so'), entry('usr/bin/tool'), entry('lib/ld.so'), entry('usr/lib/libpython3.so'),
    ]);
    expect(libraryPaths(pkg)).toEqual(['usr/lib/libz.so.1.4', 'usr/lib/libz.so.1', 'lib/ld.so', 'usr/lib/libpython3.so']);
    expect(librarySelections(new Map([['libz', pkg]]), ['libz'])).toEqual([{ package: 'libz', include: libraryPaths(pkg) }]);
    expect(() => librarySelections(new Map([['libz', pkg]]), ['zstd'])).toThrow(/zstd is not in the verified set/);
    expect(() => librarySelections(new Map([['tool', syntheticPackage('tool', [entry('usr/bin/tool')])]]), ['tool'])).toThrow(/no shared library/);
});

test('early modules come in dependency order, decompressed, from the release\'s own modules.dep', () => {
    const { order, files } = earlyModules(linux, ['virtio_blk', 'squashfs', 'ext4']);
    expect(order).toEqual(['virtio_blk.ko', 'squashfs.ko', 'crc16.ko', 'mbcache.ko', 'jbd2.ko', 'ext4.ko']);
    expect(files.map(item => item.path)).toEqual(order.map(name => `lib/modules/${name}`));
    expect(files.find(item => item.path === 'lib/modules/ext4.ko')).toMatchObject({ type: 'file', mode: 0o644, bytes: Buffer.from('ext4~Module signature appended~') });
    expect(earlyModules(linux, ['ext4', 'ext4']).order).toEqual(['crc16.ko', 'mbcache.ko', 'jbd2.ko', 'ext4.ko']);
    expect(() => earlyModules(linux, ['nfs'])).toThrow(/module nfs is not exactly one entry/);
    const twice = syntheticPackage('linux-virt', [...linux.entries.filter(item => !item.path.endsWith('modules.dep')),
        entry(`${BASE}/modules.dep`, 'file', Buffer.from('kernel/a/dup.ko.gz:\nkernel/b/dup.ko.gz:\n')), module('kernel/a/dup.ko.gz', 'a'), module('kernel/b/dup.ko.gz', 'b')]);
    expect(() => earlyModules(twice, ['dup'])).toThrow(/module dup is not exactly one entry/);
    expect(() => earlyModules(linux, ['a'])).toThrow(/cycle/);
    expect(() => earlyModules(syntheticPackage('linux-virt', []), ['ext4'])).toThrow(/no modules.dep/);
    const missing = syntheticPackage('linux-virt', linux.entries.filter(item => !item.path.endsWith('jbd2.ko.gz')));
    expect(() => earlyModules(missing, ['ext4'])).toThrow(/has no kernel\/fs\/jbd2\/jbd2.ko.gz/);
});

test('extra entries merge only where nothing else is there, except the same directory', () => {
    const base = [...directories(0o755, 'bin', 'usr'), file('bin/a', Buffer.from('a'))];
    expect(mergeEntries(base, [...directories(0o755, 'usr', 'etc'), link('bin/b', 'a')]).map(item => item.path)).toEqual(['bin', 'usr', 'bin/a', 'etc', 'bin/b']);
    expect(() => mergeEntries(base, [file('bin/a', Buffer.from('other'))])).toThrow(/bin\/a is already supplied/);
    expect(() => mergeEntries(base, directories(0o700, 'usr'))).toThrow(/usr is already supplied/);
    expect(() => mergeEntries(base, [link('usr', 'elsewhere')])).toThrow(/already supplied/);
});
