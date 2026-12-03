import { createHash } from 'node:crypto';
import { sanitize } from '../../../office/security';

const endSignature = 0x06054b50, directorySignature = 0x02014b50, entrySignature = 0x04034b50;
const descriptorSignature = 0x08074b50, descriptorFlag = 1 << 3;

function validExtraFields(bytes: Buffer, start: number, end: number) {
    let cursor = start;
    while (cursor < end) {
        if (cursor + 4 > end || bytes.readUInt16LE(cursor) === 0x0001) return false;
        cursor += 4 + bytes.readUInt16LE(cursor + 2);
    }
    return cursor === end;
}

function descriptorEnd(bytes: Buffer, offset: number, limit: number, crc: number, compressed: number, uncompressed: number) {
    const matches = (at: number) => at + 12 <= limit && bytes.readUInt32LE(at) === crc &&
        bytes.readUInt32LE(at + 4) === compressed && bytes.readUInt32LE(at + 8) === uncompressed;
    // An unsigned descriptor can start with a CRC equal to the optional signature.
    if (matches(offset)) return offset + 12;
    if (offset + 16 <= limit && bytes.readUInt32LE(offset) === descriptorSignature && matches(offset + 4)) return offset + 16;
}

/** Inventory a bounded, single-disk ZIP without opening or extracting its entries. */
export function workflowZipEntries(bytes: Buffer) {
    const ends: number[] = [];
    for (let index = bytes.length - 22; index >= Math.max(0, bytes.length - 22 - 65535); index--) {
        if (bytes.readUInt32LE(index) === endSignature && index + 22 + bytes.readUInt16LE(index + 20) === bytes.length)
            ends.push(index);
    }
    if (ends.length !== 1) return undefined;
    const [end] = ends, entries = bytes.readUInt16LE(end + 10), size = bytes.readUInt32LE(end + 12), start = bytes.readUInt32LE(end + 16);
    if (bytes.readUInt32LE(end + 4) || bytes.readUInt16LE(end + 8) !== entries || entries > 256 ||
        start + size !== end || !entries && (start !== 0 || size !== 0)) return undefined;
    const names: { sha256: string; display: string; flags: number; method: number; crc: number; dataStart: number; dataEnd: number; uncompressed: number }[] = [];
    const extents: { start: number; end: number }[] = [];
    let cursor = start;
    for (let index = 0; index < entries; index++) {
        if (cursor + 46 > end || bytes.readUInt32LE(cursor) !== directorySignature) return undefined;
        const length = bytes.readUInt16LE(cursor + 28), nameStart = cursor + 46;
        const extraStart = nameStart + length, extraEnd = extraStart + bytes.readUInt16LE(cursor + 30);
        const next = extraEnd + bytes.readUInt16LE(cursor + 32);
        const local = bytes.readUInt32LE(cursor + 42), flags = bytes.readUInt16LE(cursor + 8);
        const crc = bytes.readUInt32LE(cursor + 16), compressed = bytes.readUInt32LE(cursor + 20), uncompressed = bytes.readUInt32LE(cursor + 24);
        if (!length || length > 512 || next > end || bytes.readUInt16LE(cursor + 34) ||
            compressed === 0xffffffff || uncompressed === 0xffffffff || !validExtraFields(bytes, extraStart, extraEnd) ||
            local + 30 > start || bytes.readUInt32LE(local) !== entrySignature) return undefined;
        const descriptor = (flags & descriptorFlag) !== 0;
        const agrees = (value: number, expected: number) => value === expected || descriptor && value === 0;
        const name = bytes.subarray(nameStart, nameStart + length);
        const localExtraStart = local + 30 + length, dataStart = localExtraStart + bytes.readUInt16LE(local + 28);
        const dataEnd = dataStart + compressed;
        if (bytes.readUInt16LE(local + 6) !== flags || bytes.readUInt16LE(local + 8) !== bytes.readUInt16LE(cursor + 10) ||
            !agrees(bytes.readUInt32LE(local + 14), crc) || !agrees(bytes.readUInt32LE(local + 18), compressed) ||
            !agrees(bytes.readUInt32LE(local + 22), uncompressed) || bytes.readUInt16LE(local + 26) !== length || dataEnd > start ||
            !name.equals(bytes.subarray(local + 30, localExtraStart)) || !validExtraFields(bytes, localExtraStart, dataStart)) return undefined;
        const entryEnd = descriptor ? descriptorEnd(bytes, dataEnd, start, crc, compressed, uncompressed) : dataEnd;
        if (entryEnd === undefined || extents.some(extent => local < extent.end && extent.start < entryEnd)) return undefined;
        extents.push({ start: local, end: entryEnd });
        names.push({ flags, method: bytes.readUInt16LE(cursor + 10), crc, dataStart, dataEnd, uncompressed, sha256: createHash('sha256').update(name).digest('hex'), display: sanitize(name.toString('utf8').replace(/\p{Cc}/gu, '')) });
        cursor = next;
    }
    return cursor === end ? names : undefined;
}

export function zipInventory(bytes: Buffer) {
    const entries = workflowZipEntries(bytes);
    return entries && { count: entries.length, names: entries.map(({ sha256, display }) => ({ sha256, display })) };
}
