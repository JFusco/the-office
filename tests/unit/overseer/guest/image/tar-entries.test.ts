import { expect, test } from 'vitest';
import { TAR_LIMITS, TarError, tarEntries } from '../../../../../server/overseer/guest/image/tar-entries';
import { sealChecksum, tarHeader, tarMember, tarSegment, type TarSpec } from './apk-world';

const refused = (bytes: Uint8Array, reason: RegExp, options?: Parameters<typeof tarEntries>[1]) => {
    expect(() => tarEntries(bytes, options)).toThrow(TarError);
    expect(() => tarEntries(bytes, options)).toThrow(reason);
};
const one = (spec: TarSpec) => tarEntries(tarSegment([spec]));
const patched = (spec: TarSpec, patch: (block: Buffer) => void) => {
    const member = tarMember(spec);
    patch(member);
    sealChecksum(member.subarray(0, 512));
    return member;
};

test('files, directories and symlinks come back with paths, modes, data and targets', () => {
    const entries = tarEntries(tarSegment([
        { path: 'usr/', type: '5', mode: 0o755 },
        { path: 'usr/bin', type: '5', mode: 0o40755 },
        { path: 'usr/bin/tool', mode: 0o104755, data: 'x'.repeat(513) },
        { path: 'usr/bin/link', type: '2', mode: 0o777, linkTarget: 'tool' },
        { path: 'usr/lib/empty', type: '\0', mode: 0o600 },
        { path: 'name', prefix: 'very/long/prefix', data: 'joined' },
    ]));
    expect(entries.map(entry => [entry.path, entry.type, entry.mode, entry.linkTarget])).toEqual([
        ['usr', 'directory', 0o755, null], ['usr/bin', 'directory', 0o755, null], ['usr/bin/tool', 'file', 0o4755, null],
        ['usr/bin/link', 'symlink', 0o777, 'tool'], ['usr/lib/empty', 'file', 0o600, null], ['very/long/prefix/name', 'file', 0o644, null],
    ]);
    expect(entries[2].data.toString()).toBe('x'.repeat(513));
    expect(entries[4].data.length).toBe(0);
    expect(entries.every(entry => Object.isFrozen(entry) && Object.isFrozen(entry.pax))).toBe(true);
    expect(one({ path: 'gnu', magic: 'ustar ', data: 'g' })[0].data.toString()).toBe('g');
});

test('a PAX header applies its path, link, size and checksum keys to the next entry only', () => {
    const long = `${'d/'.repeat(80)}file`;
    const entries = tarEntries(tarSegment([
        { path: 'short', data: 'abc', pax: { path: long, 'APK-TOOLS.checksum.SHA1': 'abcd' } },
        { path: 'next', data: 'n' },
        { path: 'link', type: '2', linkTarget: 'old', pax: { linkpath: 'new/target' } },
        { path: 'sized', size: 0, data: 'fived', pax: { size: '5' } },
    ]));
    expect(entries.map(entry => entry.path)).toEqual([long, 'next', 'link', 'sized']);
    expect(entries[0].pax).toEqual({ path: long, 'APK-TOOLS.checksum.SHA1': 'abcd' });
    expect(entries[1].pax).toEqual({});
    expect(entries[2].linkTarget).toBe('new/target');
    expect(entries[3].data.toString()).toBe('fived');
    refused(tarSegment([{ path: 'x', data: 'a', pax: { size: '0x1' } }]), /malformed PAX size/);
});

test('the segment ends at two zero blocks, or at the end of the buffer on a header boundary', () => {
    const file = { path: 'f', data: 'z' };
    expect(tarEntries(tarSegment([file]))).toHaveLength(1);
    expect(tarEntries(tarSegment([file], { end: false }))).toHaveLength(1);
    expect(tarEntries(Buffer.concat([tarSegment([file]), Buffer.alloc(512 * 6)]))).toHaveLength(1);
    expect(tarEntries(new Uint8Array(0))).toEqual([]);
    refused(Buffer.concat([tarSegment([file]), tarMember(file)]), /at byte 1024 has data after the end-of-archive marker/);
    refused(Buffer.concat([tarMember(file), Buffer.alloc(512)]), /at byte 1024 has a lone zero block/);
    refused(Buffer.concat([tarMember(file), Buffer.alloc(512), tarMember(file)]), /lone zero block/);
    refused(Buffer.concat([tarMember(file), Buffer.alloc(100)]), /at byte 1024 segment is not a whole number of blocks/);
});

test('headers must be checksummed ustar with octal fields', () => {
    refused(patched({ path: 'f' }, block => { block[0] = 0x67; }).fill(0x31, 148, 154), /wrong checksum/);
    const unsealed = tarMember({ path: 'f', data: 'a' });
    unsealed[0] = 0x67;
    refused(unsealed, /at byte 0 has a wrong checksum/);
    const blank = tarMember({ path: 'f' });
    blank.fill(0x20, 148, 156);
    refused(blank, /wrong checksum/);
    refused(tarSegment([{ path: 'f', magic: 'posix\0' }]), /is not ustar/);
    refused(patched({ path: 'f', data: 'a' }, block => { block[124] = 0x80; }), /uses base-256 for size/);
    refused(patched({ path: 'f', data: 'a' }, block => { block.write('0000000009\0', 124, 'ascii'); }), /malformed size/);
    refused(patched({ path: 'f' }, block => { block.write('77777777777\0', 124, 'ascii'); }), /truncated data/);
    refused(patched({ path: 'f' }, block => { block.write('0007x7\0', 100, 'ascii'); }), /malformed mode/);
    expect(tarEntries(patched({ path: 'f' }, block => { block.fill(0, 124, 136); }))[0].data.length).toBe(0);
});

test('PAX headers must be per-entry, bounded, well formed and followed by an entry', () => {
    refused(Buffer.concat([tarHeader({ path: 'g', type: 'g' }, 0), tarMember({ path: 'f' })]), /global PAX header/);
    const pax = tarMember({ path: 'f', pax: { path: 'p' } }).subarray(0, 1024);
    refused(Buffer.concat([pax, pax, tarMember({ path: 'f' })]), /two PAX headers in a row/);
    refused(pax, /ends after a PAX header with no entry/);
    refused(Buffer.concat([pax, Buffer.alloc(1024)]), /ends after a PAX header with no entry/);
    refused(tarHeader({ path: 'x', type: 'x' }, TAR_LIMITS.maxPaxBytes + 1), /oversized PAX header/);
    refused(tarHeader({ path: 'x', type: 'x' }, 10), /truncated PAX data/);
    const raw = (records: string) => {
        const data = Buffer.from(records);
        return Buffer.concat([tarHeader({ path: 'x', type: 'x' }, data.length), data, Buffer.alloc((512 - data.length % 512) % 512), tarMember({ path: 'f' })]);
    };
    for (const records of ['nolength', '5 a=b\n', '99 a=b\n', '7 a=bc\0', '6 =ab\n', '6 abc\n', 'x a=b\n'])
        refused(raw(records), /malformed PAX record/);
    expect(tarEntries(raw('6 a=b\n'))[0].pax).toEqual({ a: 'b' });
});

test('unsafe paths and unsupported types are refused', () => {
    for (const path of ['/etc/passwd', '../escape', 'a/../b', './a', 'a//b', 'a/./b', '..'])
        refused(tarSegment([{ path }]), /unsafe path/);
    refused(tarSegment([{ path: 'x', pax: { path: '/abs' } }]), /unsafe path "\/abs"/);
    refused(tarSegment([{ path: '/' }]), /unsafe path/);
    for (const type of ['1', '3', '4', '6', '7', 'L', 'K', 'S'])
        refused(tarSegment([{ path: 'x', type }]), new RegExp(`unsupported type "${type}"`));
    refused(tarSegment([{ path: 'd', type: '5', data: 'x' }]), /directory with data/);
    refused(tarSegment([{ path: 'l', type: '2', linkTarget: 't', data: 'x' }]), /symlink with data/);
    refused(tarSegment([{ path: 'l', type: '2' }]), /symlink without a target/);
});

test('the entry count is bounded', () => {
    const specs = Array.from({ length: 3 }, (_, index) => ({ path: `f${index}` }));
    expect(tarEntries(tarSegment(specs), { maxEntries: 3 })).toHaveLength(3);
    refused(tarSegment(specs), /at byte 1024 would exceed 2 entries/, { maxEntries: 2 });
    expect(TAR_LIMITS.maxEntries).toBe(100_000);
});
