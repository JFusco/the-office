import { createHash } from 'node:crypto';
import { sanitize } from '../../../office/security';

const endSignature = 0x06054b50, directorySignature = 0x02014b50, entrySignature = 0x04034b50;

/** Inventory a bounded, single-disk ZIP without opening or extracting its entries. */
export function zipInventory(bytes: Buffer) {
    const ends: number[] = [];
    for (let index = bytes.length - 22; index >= Math.max(0, bytes.length - 22 - 65535); index--) {
        if (bytes.readUInt32LE(index) === endSignature && index + 22 + bytes.readUInt16LE(index + 20) === bytes.length)
            ends.push(index);
    }
    if (ends.length !== 1) return undefined;
    const [end] = ends, entries = bytes.readUInt16LE(end + 10), size = bytes.readUInt32LE(end + 12), start = bytes.readUInt32LE(end + 16);
    if (bytes.readUInt32LE(end + 4) || bytes.readUInt16LE(end + 8) !== entries || entries > 256 ||
        start + size !== end || !entries && (start !== 0 || size !== 0)) return undefined;
    const names: { sha256: string; display: string }[] = [];
    let cursor = start;
    for (let index = 0; index < entries; index++) {
        if (cursor + 46 > end || bytes.readUInt32LE(cursor) !== directorySignature) return undefined;
        const length = bytes.readUInt16LE(cursor + 28), nameStart = cursor + 46;
        const next = nameStart + length + bytes.readUInt16LE(cursor + 30) + bytes.readUInt16LE(cursor + 32);
        const local = bytes.readUInt32LE(cursor + 42);
        if (!length || length > 512 || next > end || bytes.readUInt16LE(cursor + 34) ||
            bytes.readUInt32LE(cursor + 20) === 0xffffffff || bytes.readUInt32LE(cursor + 24) === 0xffffffff ||
            local + 30 > start || bytes.readUInt32LE(local) !== entrySignature) return undefined;
        const name = bytes.subarray(nameStart, nameStart + length);
        if (bytes.readUInt16LE(local + 26) !== length || local + 30 + length + bytes.readUInt16LE(local + 28) > start ||
            !name.equals(bytes.subarray(local + 30, local + 30 + length))) return undefined;
        names.push({ sha256: createHash('sha256').update(name).digest('hex'), display: sanitize(name.toString('utf8').replace(/\p{Cc}/gu, '')) });
        cursor = next;
    }
    return cursor === end ? { count: entries, names } : undefined;
}
