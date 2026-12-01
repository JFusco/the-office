import { createHash } from 'node:crypto';
import { gunzipSync, gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { inspectPnpmTarball } from '../../../../server/maintenance/dependencies/pnpm-tarball';
import { fixtureTarball, fixtureTarEntry } from './support/fixture-tarball';

const bytes = (text: string) => Buffer.from(text);
const sha512 = (content: Uint8Array) => createHash('sha512').update(content).digest('hex');
const gzipped = (...entries: Buffer[]) => gzipSync(Buffer.concat([...entries, Buffer.alloc(1024)]));
const file = (path: string) => fixtureTarEntry(path, bytes('content'));

function paxRecord(field: string): Buffer {
    const body = bytes(' ' + field + '\n');
    let length = body.length + 1;
    while (body.length + length.toString().length !== length) length = body.length + length.toString().length;
    return Buffer.concat([bytes(length.toString()), body]);
}

test('reads the two USTAR timestamps after an empty prefix while retaining exact field validation', () => {
    function stamped(stamps: string, prefix = '', trailing = 0) {
        const entry = file('package/readme');
        entry.write(prefix, 345);
        entry.write(stamps, 476, 24, 'latin1');
        entry[500] = trailing;
        entry.fill(0x20, 148, 156);
        const sum = entry.subarray(0, 512).reduce((total, value) => total + value, 0);
        entry.write(sum.toString(8).padStart(6, '0') + '\0 ', 148);
        return gzipped(entry);
    }
    const times = '15036612471\0' + '15036612471\0';
    expect(inspectPnpmTarball(stamped(times))).toEqual(inspectPnpmTarball(gzipped(file('package/readme'))));
    for (const entry of [stamped('x' + times.slice(1)), stamped(times, 'another'), stamped(times, '', 1)])
        expect(() => inspectPnpmTarball(entry)).toThrow(/padding/);
});

test('reads exact regular file octal modes, byte sizes and lower-case SHA-512 without changing input', () => {
    const source = { 'bin/run.js': { bytes: bytes('#!/usr/bin/env node\n'), mode: 0o755 },
        'lib/empty': { bytes: Buffer.alloc(0) }, 'package.json': { bytes: bytes('{"name":"fixture"}') } };
    const archive = fixtureTarball(source), before = Buffer.from(archive), input = Uint8Array.from([42, ...archive, 42]).subarray(1, archive.length + 1);
    expect(fixtureTarball(source)).toEqual(archive);
    expect(inspectPnpmTarball(input)).toEqual(new Map(Object.entries(source).map(([path, value]) => [
        path, { mode: 'mode' in value ? value.mode : 0o644, size: value.bytes.length, digest: sha512(value.bytes) },
    ])));
    expect(Buffer.from(input)).toEqual(before);
});

test('follows pinned pnpm normalization for prefixed USTAR, local PAX, GNU long path, and safe slash and dot segments', () => {
    const data = bytes('leaf'), dirname = fixtureTarEntry('package/lib/', Buffer.alloc(0), { type: '5' });
    const paxPath = 'package/lib/' + 'ä'.repeat(70) + '.js';
    const longPath = 'package/bin/' + 'long'.repeat(30) + '.js';
    const archive = gzipped(dirname,
        fixtureTarEntry('one.txt', data, { prefix: 'package/lib' }),
        fixtureTarEntry('package/lib//./two.txt', data),
        fixtureTarEntry('PaxHeader', Buffer.concat([paxRecord('path=' + paxPath), paxRecord('size=4'), paxRecord('mtime=1.5')]), { type: 'x' }),
        fixtureTarEntry('gnutar-placeholder', data),
        fixtureTarEntry('././@LongLink', bytes(longPath + '\0'), { type: 'L' }),
        fixtureTarEntry('package/long-fallback', data));
    expect([...inspectPnpmTarball(archive)]).toEqual(['lib/one.txt', 'lib/two.txt', paxPath.slice(8), longPath.slice(8)].map(path => [
        path, { mode: 0o644, size: 4, digest: sha512(data) },
    ]));
});

test('fails closed on archive paths that collide after normalization or on common host filesystems', () => {
    for (const [first, second] of [
        ['package/dir/x', 'package/dir/x'],
        ['package/dir/x', 'package/dir//x'],
        ['package/dir/x', 'package/dir/./x'],
        ['package/dir', 'package/dir/x'],
        ['package/Dir/a', 'package/dir/b'],
        ['package/café', 'package/cafe\u0301'],
    ]) expect(() => inspectPnpmTarball(gzipped(file(first), file(second))), second).toThrow(/colliding tar entry paths/);
    for (const path of ['/package/a', 'package/../a', 'package\\a', 'package/dir\\name']) {
        expect(() => inspectPnpmTarball(gzipped(file(path))), path).toThrow(/entry path/);
    }
    expect(() => inspectPnpmTarball(gzipped(file('package/a'), file('different/a')))).toThrow(/multiple tar package roots/);
});

test('refuses links, special modes and ambiguous PAX instead of assigning positive file identities', () => {
    for (const type of ['1', '2', '3', '6', 'g']) {
        const entry = fixtureTarEntry('package/ignored', Buffer.alloc(0), { type });
        expect(() => inspectPnpmTarball(gzipped(file('package/a'), entry)), type).toThrow(/unsupported tar entry kind/);
    }
    expect(() => inspectPnpmTarball(gzipped(fixtureTarEntry('package/tool', bytes('x'), { mode: 0o4755 })))).toThrow(/permissions/);
    for (const metadata of [
        Buffer.concat([paxRecord('path=package/a'), paxRecord('path=package/b')]),
        paxRecord('GNU.sparse.size=1'),
        bytes('80 path=package/a\n'),
    ]) {
        expect(() => inspectPnpmTarball(gzipped(fixtureTarEntry('PaxHeader', metadata, { type: 'x' }), file('package/a')))).toThrow(/PAX/);
    }
    expect(() => inspectPnpmTarball(gzipped(file('package/a'), fixtureTarEntry('PaxHeader', paxRecord('path=package/b'), { type: 'x' }))))
        .toThrow(/tar end marker/);
});

test('enforces gzip CRC, bounded length and a single member with exact tar checksum and end framing', () => {
    const archive = fixtureTarball({ a: { bytes: bytes('content') } }), tar = gunzipSync(archive);
    const crc = Buffer.from(archive); crc[crc.length - 8] ^= 1;
    const oversized = Buffer.from(archive); oversized.writeUInt32LE(128 * 1024 * 1024 + 1, oversized.length - 4);
    const header = Buffer.from(tar); header[8] ^= 1;
    const padding = Buffer.from(tar); padding[519] = 1;
    const invalid = [
        [crc, /gzip member checksum/], [oversized, /invalid gzip header or size/],
        [Buffer.concat([archive, gzipSync(Buffer.alloc(512))]), /gzip member checksum.*framing/],
        [gzipSync(header), /tar header checksum/], [gzipSync(padding), /tar entry or nonzero padding/],
        [gzipSync(tar.subarray(0, -512)), /tar end marker/], [gzipSync(Buffer.concat([tar, file('package/after-end')])), /tar end marker/],
    ] as const;
    for (const [container, error] of invalid) expect(() => inspectPnpmTarball(container)).toThrow(error);
});
