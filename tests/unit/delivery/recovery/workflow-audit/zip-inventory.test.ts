import { expect, test } from 'vitest';
import { zipInventory } from '../../../../../server/delivery/recovery/workflow-audit/zip-inventory';
import { empty, zip64Extra, zipWithName, zipWithOverlappingData } from './fixture';

test.each(['local', 'central'] as const)('validates each record in the %s extra fields', header => {
    const ordinary = Buffer.from('feca0200abcd', 'hex');
    const withExtra = (extra: Buffer) => zipWithName('job.txt', Buffer.from('log'), undefined, { [header]: extra });
    expect(zipInventory(withExtra(ordinary))).toMatchObject({ count: 1, names: [{ display: 'job.txt' }] });
    expect(zipInventory(withExtra(Buffer.concat([ordinary, zip64Extra])))).toBeUndefined();
    expect(zipInventory(withExtra(ordinary.subarray(0, 3)))).toBeUndefined();
    expect(zipInventory(withExtra(ordinary.subarray(0, 5)))).toBeUndefined();
});

test('inventories a valid empty EOCD and a real nonempty central directory without entry contents', () => {
    expect(zipInventory(empty)).toEqual({ count: 0, names: [] });
    expect(zipInventory(zipWithName('refresh\u0000.txt'))).toEqual({
        count: 1, names: [{ sha256: expect.stringMatching(/^[a-f0-9]{64}$/), display: 'refresh.txt' }],
    });
    expect(zipInventory(zipWithName('job.txt', Buffer.from('log')))).toMatchObject({ count: 1, names: [{ display: 'job.txt' }] });
    expect(zipInventory(Buffer.concat([Buffer.from('junk'), empty]))).toBeUndefined();
    expect(zipInventory(empty.subarray(0, 21))).toBeUndefined();
    const split = Buffer.from(empty); split.writeUInt16LE(1, 4);
    expect(zipInventory(split)).toBeUndefined();
    const broken = zipWithName('job.txt'); broken[0] = 0;
    expect(zipInventory(broken)).toBeUndefined();
    expect(zipInventory(zipWithOverlappingData('job.txt'))).toBeUndefined();
});

test.each([
    ['flags', 6], ['method', 8], ['CRC', 14], ['compressed size', 18], ['uncompressed size', 22],
] as const)('rejects a conflicting local %s', (_field, offset) => {
    const bytes = zipWithName('job.txt');
    bytes[offset] ^= 1;
    expect(zipInventory(bytes)).toBeUndefined();
});

test.each(['signed', 'unsigned'] as const)('checks the complete %s descriptor and any populated local values', format => {
    const name = 'job.txt', data = Buffer.from('log');
    const bytes = zipWithName(name, data, format);
    const directory = bytes.readUInt32LE(bytes.length - 6);
    expect(zipInventory(bytes)).toMatchObject({ count: 1, names: [{ display: name }] });

    const populated = Buffer.from(bytes);
    bytes.copy(populated, 14, directory + 16, directory + 28);
    expect(zipInventory(populated)).toMatchObject({ count: 1 });
    for (const offset of [14, 18, 22, directory - 12, directory - 8, directory - 4]) {
        const conflicting = Buffer.from(populated);
        conflicting[offset] ^= 1;
        expect(zipInventory(conflicting)).toBeUndefined();
    }

    const truncated = Buffer.concat([bytes.subarray(0, directory - 1), bytes.subarray(directory)]);
    truncated.writeUInt32LE(directory - 1, truncated.length - 6);
    expect(zipInventory(truncated)).toBeUndefined();
});

test.each(['duplicate offset', 'nested header'] as const)('rejects overlapping local extents with a %s', overlap => {
    const inner = zipWithName('inner.txt');
    const outerName = 'outer.txt';
    const bytes = overlap === 'nested header' ? zipWithName(outerName, inner) : inner;
    const end = Buffer.from(bytes.subarray(-22)), directory = end.readUInt32LE(16);
    const innerDirectory = inner.readUInt32LE(inner.length - 6);
    const entry = Buffer.from(inner.subarray(innerDirectory, -22));
    entry.writeUInt32LE(overlap === 'nested header' ? 30 + Buffer.byteLength(outerName) : 0, 42);
    end.writeUInt16LE(2, 8);
    end.writeUInt16LE(2, 10);
    end.writeUInt32LE(end.readUInt32LE(12) + entry.length, 12);
    expect(zipInventory(Buffer.concat([bytes.subarray(0, -22), entry, end]))).toBeUndefined();
});
