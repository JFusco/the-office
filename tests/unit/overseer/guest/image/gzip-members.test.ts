import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { GZIP_LIMITS, GzipError, gzipMembers } from '../../../../../server/overseer/guest/image/gzip-members';
import { gzipMember } from './apk-world';

const refused = (bytes: Uint8Array, reason: RegExp, options?: Parameters<typeof gzipMembers>[1]) => {
    expect(() => gzipMembers(bytes, options)).toThrow(GzipError);
    expect(() => gzipMembers(bytes, options)).toThrow(reason);
};

test('concatenated members come back with their exact byte ranges and contents', () => {
    const first = gzipSync(Buffer.from('signature stream')), second = gzipMember(Buffer.from('control stream')), third = gzipSync(Buffer.alloc(0));
    const bytes = Buffer.concat([first, second, third]);
    const members = gzipMembers(bytes);
    expect(members.map(member => [member.start, member.end])).toEqual([
        [0, first.length], [first.length, first.length + second.length], [first.length + second.length, bytes.length],
    ]);
    expect(members.map(member => member.data.toString())).toEqual(['signature stream', 'control stream', '']);
    expect(bytes.subarray(members[1].start, members[1].end).equals(second)).toBe(true);
    expect(members.every(member => Object.isFrozen(member))).toBe(true);
    // A view into a larger buffer is read at its own offsets.
    const backing = new Uint8Array(first.length + 2);
    backing.set(first, 2);
    const view = backing.subarray(2);
    expect(gzipMembers(view)[0]).toMatchObject({ start: 0, end: first.length });
});

test('optional header fields are skipped and a header CRC is checked', () => {
    const data = Buffer.from('payload');
    const member = gzipMember(data, { extra: Buffer.from('ab\x02\x00zz'), name: 'control.tar', comment: 'note', hcrc: 'right' });
    expect(gzipMembers(member)[0]).toMatchObject({ start: 0, end: member.length });
    expect(gzipMembers(member)[0].data.equals(data)).toBe(true);
    refused(gzipMember(data, { name: 'x', hcrc: 0x1234 }), /at byte 0 has a wrong header CRC/);
});

test('a malformed header is refused where it starts', () => {
    const good = gzipSync(Buffer.from('a'));
    refused(Buffer.concat([good, Buffer.from('not gzip at all')]), new RegExp(`at byte ${good.length} has no gzip magic`));
    refused(Buffer.concat([good, good.subarray(0, 9)]), new RegExp(`at byte ${good.length} has a truncated header`));
    refused(gzipMember(Buffer.from('a'), { method: 7 }), /is not deflate/);
    refused(gzipMember(Buffer.from('a'), { flags: 0x20 }), /sets reserved flags/);
    refused(gzipMember(Buffer.from('a'), { flags: 0x80 }), /sets reserved flags/);
    const header = Buffer.from([0x1f, 0x8b, 8, 0x08, 0, 0, 0, 0, 0, 3]);
    refused(Buffer.concat([header, Buffer.from('no terminator')]), /unterminated name or comment/);
    refused(Buffer.from([0x1f, 0x8b, 8, 0x04, 0, 0, 0, 0, 0, 3, 9]), /truncated extra field/);
    refused(Buffer.from([0x1f, 0x8b, 8, 0x04, 0, 0, 0, 0, 0, 3, 200, 0, 1]), /truncated header/);
    refused(Buffer.from([0x1f, 0x8b, 8, 0x02, 0, 0, 0, 0, 0, 3, 1]), /truncated header CRC/);
});

test('the deflate body and trailer must be whole and match the output', () => {
    const data = Buffer.from('the control stream bytes');
    const member = gzipMember(data);
    refused(member.subarray(0, member.length - 4), /truncated trailer/);
    refused(member.subarray(0, 14), /does not inflate/);
    refused(gzipMember(data, { crc: 1 }), /wrong CRC-32/);
    refused(gzipMember(data, { isize: data.length + 1 }), /wrong ISIZE/);
    refused(Buffer.concat([member.subarray(0, 10), Buffer.from([0xff, 0xff, 0xff]), member.subarray(10)]), /does not inflate/);
});

test('empty input, non-bytes, too many members and too much output are refused', () => {
    refused(new Uint8Array(0), /at byte 0 is absent: the input is empty/);
    refused('gzip' as never, /input must be bytes/);
    const one = gzipSync(Buffer.alloc(10, 1));
    expect(gzipMembers(Buffer.concat([one, one]), { maxMembers: 2 })).toHaveLength(2);
    refused(Buffer.concat([one, one, one]), new RegExp(`at byte ${2 * one.length} would exceed 2 members`), { maxMembers: 2 });
    expect(gzipMembers(Buffer.concat(Array(GZIP_LIMITS.maxMembers).fill(one)))).toHaveLength(GZIP_LIMITS.maxMembers);
    refused(Buffer.concat(Array(GZIP_LIMITS.maxMembers + 1).fill(one)), /would exceed 8 members/);
    expect(gzipMembers(Buffer.concat([one, one]), { maxOutputBytes: 20 })).toHaveLength(2);
    refused(Buffer.concat([one, one]), /does not inflate within 19 total bytes/, { maxOutputBytes: 19 });
    refused(gzipSync(Buffer.alloc(1_000_000)), /does not inflate within 65536 total bytes/, { maxOutputBytes: 65_536 });
});
