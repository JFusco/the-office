import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { CpioError, cpioNewc, type CpioEntry } from '../../../../../server/overseer/guest/image/cpio-newc';

interface Read { ino: number; mode: number; uid: number; gid: number; nlink: number; mtime: number; name: string; body: Buffer }

/** An independent newc reader: every field, the name and body padding, and the trailer. */
function readNewc(bytes: Uint8Array): { members: Read[]; end: number } {
    const buffer = Buffer.from(bytes);
    const members: Read[] = [];
    let offset = 0;
    for (;;) {
        expect(buffer.subarray(offset, offset + 6).toString('ascii')).toBe('070701');
        const field = (index: number) => Number.parseInt(buffer.subarray(offset + 6 + index * 8, offset + 14 + index * 8).toString('ascii'), 16);
        const [ino, mode, uid, gid, nlink, mtime, size, devmajor, devminor, rdevmajor, rdevminor, nameSize, check] = Array.from({ length: 13 }, (_, i) => field(i));
        expect([devmajor, devminor, rdevmajor, rdevminor, check]).toEqual([0, 0, 0, 0, 0]);
        const nameStart = offset + 110;
        expect(buffer[nameStart + nameSize - 1]).toBe(0);
        const name = buffer.subarray(nameStart, nameStart + nameSize - 1).toString('utf8');
        let cursor = nameStart + nameSize;
        while (cursor % 4) { expect(buffer[cursor]).toBe(0); cursor++; }
        const body = buffer.subarray(cursor, cursor + size);
        cursor += size;
        while (cursor % 4) { expect(buffer[cursor]).toBe(0); cursor++; }
        offset = cursor;
        if (name === 'TRAILER!!!') { expect([ino, mode, size, nlink]).toEqual([0, 0, 0, 1]); return { members, end: offset }; }
        members.push({ ino, mode, uid, gid, nlink, mtime, name, body: Buffer.from(body) });
    }
}

const file = (path: string, text: string, mode = 0o644): CpioEntry => ({ type: 'file', path, mode, bytes: new Uint8Array(Buffer.from(text)) });
const dir = (path: string, mode = 0o755): CpioEntry => ({ type: 'directory', path, mode });
const ENTRIES: CpioEntry[] = [file('bin/busybox', 'busybox bytes', 0o755), dir('bin'), { type: 'symlink', path: 'bin/sh', target: 'busybox' }, file('init', '#!/bin/busybox ash\n', 0o755), dir('lib'), dir('lib/modules'), file('lib/modules/virtio_blk.ko', 'module')];

test('every member is recovered exactly: sorted, sequential inodes, fixed owner and time, explicit type and mode', () => {
    const archive = cpioNewc(ENTRIES);
    const { members, end } = readNewc(archive.bytes);
    expect(end).toBe(archive.bytes.length);
    expect(archive.entries).toBe(7);
    expect(members.map(m => m.name)).toEqual(['bin', 'bin/busybox', 'bin/sh', 'init', 'lib', 'lib/modules', 'lib/modules/virtio_blk.ko']);
    expect(members.map(m => m.ino)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const m of members) expect([m.uid, m.gid, m.mtime]).toEqual([0, 0, 0]);
    const byName = Object.fromEntries(members.map(m => [m.name, m]));
    expect(byName.bin.mode).toBe(0o040755);
    expect(byName.bin.nlink).toBe(2);
    expect(byName['bin/busybox'].mode).toBe(0o100755);
    expect(byName['bin/busybox'].body.toString()).toBe('busybox bytes');
    expect(byName['bin/sh'].mode).toBe(0o120777);
    expect(byName['bin/sh'].body.toString()).toBe('busybox');
    expect(byName['lib/modules/virtio_blk.ko'].nlink).toBe(1);
    expect(archive.sha256).toBe(createHash('sha256').update(archive.bytes).digest('hex'));
    expect(Object.isFrozen(archive)).toBe(true);
});

test('the bytes depend on the entries alone, not their order', () => {
    const reversed = cpioNewc([...ENTRIES].reverse());
    expect(Buffer.from(reversed.bytes).equals(Buffer.from(cpioNewc(ENTRIES).bytes))).toBe(true);
});

test('sorting is by path bytes, so a directory precedes what it holds even beside a longer sibling name', () => {
    const { members } = readNewc(cpioNewc([dir('a'), file('a/x', '1'), file('a-b', '2'), dir('a/b'), file('a/b/c', '3')]).bytes);
    expect(members.map(m => m.name)).toEqual(['a', 'a-b', 'a/b', 'a/b/c', 'a/x']);
});

test('an empty archive is just the trailer, and alignment pads the end with zeros', () => {
    expect(readNewc(cpioNewc([]).bytes).members).toEqual([]);
    const sector = cpioNewc(ENTRIES, { alignTo: 512 });
    expect(sector.bytes.length % 512).toBe(0);
    const { end } = readNewc(sector.bytes);
    expect(Buffer.from(sector.bytes.subarray(end)).every(byte => byte === 0)).toBe(true);
    expect(Buffer.from(sector.bytes.subarray(0, end)).equals(Buffer.from(cpioNewc(ENTRIES).bytes))).toBe(true);
    for (const alignTo of [0, 2, 6, 1.5]) expect(() => cpioNewc(ENTRIES, { alignTo }), String(alignTo)).toThrow(CpioError);
});

test('a body exactly at a 4-byte boundary gets no padding, and one byte more gets three', () => {
    const exact = readNewc(cpioNewc([file('abc', 'four')]).bytes);
    expect(exact.members[0].body.toString()).toBe('four');
    const over = cpioNewc([file('abc', 'fives')]);
    expect(readNewc(over.bytes).members[0].body.toString()).toBe('fives');
});

test('paths must be relative, normalized, unique, NUL-free and under a directory entry', () => {
    for (const [path, reason] of [['/abs', /relative and normalized/], ['a/../b', /relative and normalized/], ['./a', /relative and normalized/], ['a//b', /relative and normalized/], ['a/', /relative and normalized/], ['', /non-empty/], ['a\0b', /without NUL/], ['TRAILER!!!', /trailer/]] as const)
        expect(() => cpioNewc([file(path, 'x')]), path).toThrow(reason);
    expect(() => cpioNewc([file('a', '1'), file('a', '2')])).toThrow(/repeats a/);
    expect(() => cpioNewc([file('missing/x', '1')])).toThrow(/has no parent directory entry/);
    expect(() => cpioNewc([file('a', '1'), file('a/b', '2')])).toThrow(/has no parent directory entry/);
    expect(() => cpioNewc([file(`${'p'.repeat(4096)}`, '1')])).toThrow(/is over 4095 bytes/);
});

test('modes are permission bits only, with no set-ID bit; types, bytes and targets are checked', () => {
    for (const mode of [0o4755, 0o2755, 0o10000, -1, 1.5]) expect(() => cpioNewc([file('a', 'x', mode)]), String(mode)).toThrow(/set-ID bit/);
    expect(readNewc(cpioNewc([dir('tmp', 0o1777)]).bytes).members[0].mode).toBe(0o041777);
    expect(() => cpioNewc([{ type: 'device', path: 'dev' } as never])).toThrow(/directory, file or symlink/);
    expect(() => cpioNewc([{ type: 'file', path: 'a', mode: 0o644, bytes: 'text' } as never])).toThrow(/must be bytes/);
    expect(() => cpioNewc([{ type: 'symlink', path: 'a', target: '' }])).toThrow(/non-empty target/);
    expect(() => cpioNewc('entries' as never)).toThrow(/must be an array/);
    expect(() => cpioNewc([null as never])).toThrow(/must be an entry/);
});

test('the archive is bounded before it is assembled', () => {
    const size = cpioNewc(ENTRIES).bytes.length;
    expect(cpioNewc(ENTRIES, { maxBytes: size }).bytes.length).toBe(size);
    expect(() => cpioNewc(ENTRIES, { maxBytes: size - 1 })).toThrow(/archive over/);
    for (const maxBytes of [0, 1.5, 2 ** 31]) expect(() => cpioNewc(ENTRIES, { maxBytes }), String(maxBytes)).toThrow(/maxBytes/);
});
