import { supplyWait } from './dependency-policy';

const text = new TextDecoder('utf-8', { fatal: true });
const rowLimit = 64 * 1024 * 1024;
const entryLimit = 1_000_000;

function decodedRecord(value: unknown): Record<string, unknown> {
    if (!value || typeof value !== 'object' || Object.getPrototypeOf(value) !== null)
        return supplyWait('integrity', 'The pinned pnpm index expected a decoded record');
    return value as Record<string, unknown>;
}

/**
 * The pinned pnpm 11 SQLite index uses msgpackr's default 64 inline record structures.
 * Support its stock JSON-compatible record data, with no extension execution or external schemas.
 */
function decodeStockRow(raw: Uint8Array): unknown {
    const bytes = Buffer.from(raw.buffer, raw.byteOffset, raw.byteLength);
    if (!bytes.length || bytes.length > rowLimit) throw new Error('Invalid pnpm index row length');
    let offset = 0, entries = 0;
    const records = new Map<number, string[]>();
    const slice = (length: number) => {
        const start = offset;
        offset += length;
        if (!Number.isSafeInteger(length) || length < 0 || offset > bytes.length) throw new Error('Truncated pnpm index row');
        return bytes.subarray(start, offset);
    };
    const number = (length: number, signed = false) => {
        const data = slice(length);
        return signed ? data.readIntBE(0, length) : data.readUIntBE(0, length);
    };
    const bounded = (length: number) => {
        if (length > entryLimit || length > bytes.length - offset) throw new Error('Oversized pnpm index container');
        return length;
    };
    const utf8 = (length: number) => text.decode(slice(length));
    function object(length: number, depth: number, keys?: string[]) {
        const values: Record<string, unknown> = Object.create(null);
        bounded(length);
        for (let i = 0; i < length; i++) {
            const key = keys ? keys[i] : decode(depth + 1);
            if (typeof key !== 'string' || key === '__proto__' || Object.hasOwn(values, key)) throw new Error('Invalid pnpm index key');
            values[key] = decode(depth + 1);
        }
        return values;
    }
    function array(length: number, depth: number) {
        return Array.from({ length: bounded(length) }, () => decode(depth + 1));
    }
    function decode(depth: number): unknown {
        if (depth > 80 || ++entries > entryLimit) throw new Error('The pnpm index exceeds decoding bounds');
        const kind = number(1);
        if (kind < 0x80) {
            const fields = records.get(kind);
            return fields ? object(fields.length, depth, fields) : kind;
        }
        if (kind < 0x90) return object(kind - 0x80, depth);
        if (kind < 0xa0) return array(kind - 0x90, depth);
        if (kind < 0xc0) return utf8(kind - 0xa0);
        if (kind >= 0xe0) return kind - 256;
        switch (kind) {
            case 0xc0: return null;
            case 0xc2: return false;
            case 0xc3: return true;
            case 0xca: return slice(4).readFloatBE();
            case 0xcb: return slice(8).readDoubleBE();
            case 0xcc: return number(1);
            case 0xcd: return number(2);
            case 0xce: return number(4);
            case 0xd0: return number(1, true);
            case 0xd1: return number(2, true);
            case 0xd2: return number(4, true);
            case 0xd4: {
                const type = number(1), id = number(1);
                if (type === 0 && id === 0) return undefined;
                if (type !== 114 || id < 0x40 || id >= 0x80) throw new Error('Unsupported pnpm index record extension');
                const keys = decode(depth + 1);
                if (!Array.isArray(keys) || keys.some(key => typeof key !== 'string')) throw new Error('Invalid pnpm index record shape');
                records.set(id, keys);
                return object(keys.length, depth, keys);
            }
            case 0xd9: return utf8(number(1));
            case 0xda: return utf8(number(2));
            case 0xdb: return utf8(number(4));
            case 0xdc: return array(number(2), depth);
            case 0xdd: return array(number(4), depth);
            case 0xde: return object(number(2), depth);
            case 0xdf: return object(number(4), depth);
            default: throw new Error('Unsupported pinned pnpm index encoding');
        }
    }
    const decoded = decode(0);
    if (offset !== bytes.length) throw new Error('Unexpected trailing pnpm index bytes');
    return decoded;
}

export interface PnpmIndexedFile { mode: number; size: number; digest: string }

export function readPnpmIndexRecord(raw: Uint8Array) {
    let decoded: unknown;
    try { decoded = decodeStockRow(raw); }
    catch { return supplyWait('integrity', 'Unsupported or malformed pinned pnpm package index encoding'); }
    const row = decodedRecord(decoded);
    if (Object.keys(row).some(key => !['requiresBuild', 'manifest', 'algo', 'files'].includes(key)) ||
        row.algo !== 'sha512' || typeof row.requiresBuild !== 'boolean')
        return supplyWait('integrity', 'Frozen pnpm package index contains unsupported or prebuilt state');
    const files = new Map<string, PnpmIndexedFile>();
    for (const [path, value] of Object.entries(decodedRecord(row.files))) {
        const { mode, size, digest, checkedAt } = decodedRecord(value);
        if (typeof mode !== 'number' || !Number.isInteger(mode) || mode < 0 || mode > 0o777 ||
            typeof size !== 'number' || !Number.isSafeInteger(size) || size < 0 ||
            typeof checkedAt !== 'number' || !Number.isFinite(checkedAt) ||
            typeof digest !== 'string' || !/^[a-f0-9]{128}$/.test(digest))
            return supplyWait('integrity', 'Frozen pnpm package index contains a malformed file binding');
        files.set(path, { mode, size, digest });
    }
    return { files, manifest: decodedRecord(row.manifest), requiresBuild: row.requiresBuild };
}
