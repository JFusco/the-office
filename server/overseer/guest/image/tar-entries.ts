/**
 * A bounded reader for the tar segments inside Alpine APK v2 streams (#803).
 *
 * - **Headers:** every header checksum is verified, and only octal numeric fields are read; base-256
 *   is refused.
 * - **PAX:** per-entry records (`path`, `linkpath`, `size`, and APK's checksum keys) apply to the next
 *   entry. Global PAX headers are refused.
 * - **Types:** only regular files, directories and symlinks are returned. Hard links, devices, FIFOs
 *   and anything else are refused.
 * - **Paths:** they must be relative and normalized once a trailing slash is removed; an absolute path
 *   or `..` is refused.
 * - **Ending:** APK's signature and control segments end without the two zero blocks, so the reader
 *   accepts either an end-of-archive marker or the end of the buffer at a header boundary.
 */

export interface TarEntry {
    readonly path: string;
    readonly type: 'file' | 'directory' | 'symlink';
    readonly mode: number;
    readonly data: Buffer;
    readonly linkTarget: string | null;
    readonly pax: Readonly<Record<string, string>>;
}

export const TAR_LIMITS = Object.freeze({ maxEntries: 100_000, maxPaxBytes: 65_536 });

export class TarError extends Error {
    constructor(readonly at: number, readonly reason: string) {
        super(`tar header at byte ${at} ${reason}`);
        this.name = 'TarError';
    }
}

const BLOCK = 512;
const text = (block: Buffer, start: number, length: number) => {
    const field = block.subarray(start, start + length);
    const nul = field.indexOf(0);
    return field.subarray(0, nul < 0 ? field.length : nul).toString('utf8');
};

function octal(block: Buffer, start: number, length: number, at: number, name: string): number {
    if (block[start] & 0x80) throw new TarError(at, `uses base-256 for ${name}`);
    const value = text(block, start, length).trim();
    if (value === '') return 0;
    if (!/^[0-7]+$/.test(value)) throw new TarError(at, `has a malformed ${name}`);
    const parsed = Number.parseInt(value, 8);
    if (!Number.isSafeInteger(parsed)) throw new TarError(at, `has an oversized ${name}`);
    return parsed;
}

function checksumOk(block: Buffer): boolean {
    let sum = 0;
    for (let index = 0; index < BLOCK; index++) sum += index >= 148 && index < 156 ? 0x20 : block[index];
    const stored = text(block, 148, 8).trim();
    return /^[0-7]+$/.test(stored) && Number.parseInt(stored, 8) === sum;
}

/** PAX extended records: `<length> <key>=<value>\n`, each length counting the whole record. */
function paxRecords(data: Buffer, at: number): Record<string, string> {
    const records: Record<string, string> = {};
    let cursor = 0;
    while (cursor < data.length) {
        const space = data.indexOf(0x20, cursor);
        if (space < 0) throw new TarError(at, 'has a malformed PAX record');
        const length = Number(data.subarray(cursor, space).toString('ascii'));
        if (!Number.isSafeInteger(length) || length <= space - cursor + 1 || cursor + length > data.length || data[cursor + length - 1] !== 0x0a)
            throw new TarError(at, 'has a malformed PAX record');
        const record = data.subarray(space + 1, cursor + length - 1).toString('utf8');
        const equals = record.indexOf('=');
        if (equals <= 0) throw new TarError(at, 'has a malformed PAX record');
        records[record.slice(0, equals)] = record.slice(equals + 1);
        cursor += length;
    }
    return records;
}

function normalizedPath(raw: string, at: number): string {
    const path = raw.endsWith('/') ? raw.slice(0, -1) : raw;
    if (path === '' || path.startsWith('/') || path.includes('\0')) throw new TarError(at, `has an unsafe path ${JSON.stringify(raw)}`);
    if (path.split('/').some(part => part === '' || part === '.' || part === '..')) throw new TarError(at, `has an unsafe path ${JSON.stringify(raw)}`);
    return path;
}

export function tarEntries(segment: Uint8Array, options: { maxEntries?: number } = {}): TarEntry[] {
    const maxEntries = options.maxEntries ?? TAR_LIMITS.maxEntries;
    const buffer = Buffer.from(segment.buffer, segment.byteOffset, segment.byteLength);
    if (buffer.length % BLOCK !== 0) throw new TarError(buffer.length - (buffer.length % BLOCK), 'segment is not a whole number of blocks');
    const entries: TarEntry[] = [];
    let cursor = 0;
    let pending: Record<string, string> | null = null;
    while (cursor < buffer.length) {
        const block = buffer.subarray(cursor, cursor + BLOCK);
        if (block.every(byte => byte === 0)) {
            if (pending) throw new TarError(cursor, 'ends after a PAX header with no entry');
            const next = buffer.subarray(cursor + BLOCK, cursor + 2 * BLOCK);
            if (next.length === BLOCK && next.every(byte => byte === 0)) {
                if (!buffer.subarray(cursor + 2 * BLOCK).every(byte => byte === 0)) throw new TarError(cursor, 'has data after the end-of-archive marker');
                return entries;
            }
            throw new TarError(cursor, 'has a lone zero block');
        }
        const at = cursor;
        if (!checksumOk(block)) throw new TarError(at, 'has a wrong checksum');
        const magic = block.subarray(257, 263).toString('latin1');
        if (magic !== 'ustar\0' && magic !== 'ustar ') throw new TarError(at, 'is not ustar');
        const typeflag = String.fromCharCode(block[156]);
        let size = octal(block, 124, 12, at, 'size');
        const dataStart = cursor + BLOCK;
        if (typeflag === 'x') {
            if (size > TAR_LIMITS.maxPaxBytes) throw new TarError(at, 'has an oversized PAX header');
            if (dataStart + size > buffer.length) throw new TarError(at, 'has truncated PAX data');
            if (pending) throw new TarError(at, 'has two PAX headers in a row');
            pending = paxRecords(buffer.subarray(dataStart, dataStart + size), at);
            cursor = dataStart + Math.ceil(size / BLOCK) * BLOCK;
            continue;
        }
        if (typeflag === 'g') throw new TarError(at, 'has a global PAX header');
        const pax = pending ?? {};
        pending = null;
        if (pax.size !== undefined) {
            if (!/^[0-9]+$/.test(pax.size)) throw new TarError(at, 'has a malformed PAX size');
            size = Number(pax.size);
        }
        const prefix = text(block, 345, 155), name = text(block, 0, 100);
        const raw = pax.path ?? (prefix ? `${prefix}/${name}` : name);
        const path = normalizedPath(raw, at);
        const mode = octal(block, 100, 8, at, 'mode') & 0o7777;
        let type: TarEntry['type'], linkTarget: string | null = null;
        if (typeflag === '0' || typeflag === '\0') type = 'file';
        else if (typeflag === '5') { type = 'directory'; if (size !== 0) throw new TarError(at, 'is a directory with data'); }
        else if (typeflag === '2') {
            type = 'symlink';
            linkTarget = pax.linkpath ?? text(block, 157, 100);
            if (!linkTarget || linkTarget.includes('\0')) throw new TarError(at, 'is a symlink without a target');
            if (size !== 0) throw new TarError(at, 'is a symlink with data');
        } else throw new TarError(at, `has unsupported type ${JSON.stringify(typeflag)}`);
        if (dataStart + size > buffer.length) throw new TarError(at, 'has truncated data');
        if (entries.length >= maxEntries) throw new TarError(at, `would exceed ${maxEntries} entries`);
        entries.push(Object.freeze({ path, type, mode, data: Buffer.from(buffer.subarray(dataStart, dataStart + size)), linkTarget, pax: Object.freeze({ ...pax }) }));
        cursor = dataStart + Math.ceil(size / BLOCK) * BLOCK;
    }
    if (pending) throw new TarError(cursor, 'ends after a PAX header with no entry');
    return entries;
}
