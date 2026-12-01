import { createHash } from 'node:crypto';
import { posix } from 'node:path';
import { crc32, inflateRawSync, type InflateRaw } from 'node:zlib';

const block = 512;
const maxCompressed = 64 * 1024 * 1024;
const maxUnpacked = 128 * 1024 * 1024;
const maxFile = 64 * 1024 * 1024;
const maxMetadata = 64 * 1024;
const maxPaths = 100_000;
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const ustarMagic = Buffer.from('ustar\0' + '00');
const gnuMagic = Buffer.from('ustar  \0');

interface FileIdentity { mode: number; size: number; digest: string }
interface EntryMetadata { path?: string; size?: number }
type EntryKind = 'file' | 'directory';

function refuse(reason: string): never {
    throw new Error('Unsupported npm archive: ' + reason);
}

/** A single bounded gzip member, with no trailing stream, valid CRC and exact uncompressed size. */
function inflate(bytes: Uint8Array): Buffer {
    if (bytes.length < 18 || bytes.length > maxCompressed || bytes[0] !== 0x1f || bytes[1] !== 0x8b || bytes[2] !== 8)
        return refuse('missing or oversized gzip member');
    const data = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const flags = data[3], footer = data.length - 8, headerLimit = Math.min(footer, maxMetadata);
    if (flags & 0xe0 || data.readUInt32LE(footer + 4) > maxUnpacked) return refuse('invalid gzip header or size');
    let cursor = 10;
    if (flags & 4) {
        if (cursor + 2 > headerLimit) return refuse('truncated gzip extra header');
        cursor += 2 + data.readUInt16LE(cursor);
        if (cursor > headerLimit) return refuse('oversized gzip extra header');
    }
    for (const flag of [8, 16]) {
        if (!(flags & flag)) continue;
        const end = data.subarray(0, headerLimit).indexOf(0, cursor);
        if (end < 0) return refuse('unterminated gzip header');
        cursor = end + 1;
    }
    if (flags & 2) {
        if (cursor + 2 > headerLimit || (crc32(data.subarray(0, cursor)) & 0xffff) !== data.readUInt16LE(cursor))
            return refuse('invalid gzip header checksum');
        cursor += 2;
    }
    if (cursor >= footer) return refuse('gzip member has no compressed payload');
    // Node exposes the consumed input length when info is true. Its type declaration returns only Buffer.
    let result: { buffer: Buffer; engine: InflateRaw };
    try {
        result = inflateRawSync(data.subarray(cursor, footer), { maxOutputLength: maxUnpacked, info: true }) as unknown as typeof result;
    } catch { return refuse('invalid or oversized compressed payload'); }
    if (result.engine.bytesWritten !== footer - cursor || result.buffer.length !== data.readUInt32LE(footer + 4)
        || crc32(result.buffer) !== data.readUInt32LE(footer)) return refuse('gzip member checksum, size or framing differs');
    return result.buffer;
}

function decode(bytes: Uint8Array): string {
    try { return utf8.decode(bytes); } catch { return refuse('invalid UTF-8 path or metadata'); }
}

const zero = (bytes: Uint8Array) => bytes.every(byte => byte === 0);

function field(bytes: Buffer): string {
    const end = bytes.indexOf(0);
    if (end === -1) return decode(bytes);
    if (!zero(bytes.subarray(end))) return refuse('ambiguous header field padding');
    return decode(bytes.subarray(0, end));
}

function octal(bytes: Buffer): number {
    const value = bytes.toString('latin1');
    if (!/^ *[0-7]+[ \0]*$/.test(value)) return refuse('unsupported tar numeric field');
    return Number.parseInt(value, 8);
}

function checksum(header: Buffer) {
    let computed = 8 * 0x20;
    for (let i = 0; i < block; i++) if (i < 148 || i >= 156) computed += header[i];
    if (octal(header.subarray(148, 156)) !== computed) refuse('tar header checksum differs');
}

function checkHeaderFormat(header: Buffer): void {
    const magic = header.subarray(257, 265);
    if (!zero(magic) && !magic.equals(ustarMagic) && !magic.equals(gnuMagic))
        return refuse('unknown tar format');
}

function headerPath(header: Buffer): string {
    const name = field(header.subarray(0, 100));
    // Some npm USTAR writers put atime and ctime after an empty 131-byte prefix.
    // Accept only the two terminated octal fields with zero trailing padding.
    if (header.subarray(257, 265).equals(ustarMagic) && zero(header.subarray(345, 476)) &&
        /^[0-7]{11}\0[0-7]{11}\0$/.test(header.toString('latin1', 476, 500)) && zero(header.subarray(500)))
        return name;
    const prefix = field(header.subarray(345, 500));
    return prefix ? prefix + '/' + name : name;
}

const advisoryPaxFields = new Set(['atime', 'ctime', 'mtime', 'uid', 'gid', 'uname', 'gname', 'charset', 'comment', 'SCHILY.dev', 'SCHILY.ino', 'SCHILY.nlink']);

function pax(bytes: Buffer): EntryMetadata {
    const facts: EntryMetadata = {}, seen = new Set<string>();
    for (let cursor = 0; cursor < bytes.length;) {
        const space = bytes.indexOf(0x20, cursor);
        if (space < cursor) return refuse('invalid PAX record length');
        const count = bytes.toString('latin1', cursor, space), end = cursor + Number(count);
        if (!/^[1-9][0-9]*$/.test(count) || !Number.isSafeInteger(end) || end <= space + 2 || end > bytes.length || bytes[end - 1] !== 0x0a)
            return refuse('invalid PAX record framing');
        const record = decode(bytes.subarray(space + 1, end - 1)), equal = record.indexOf('=');
        const key = record.slice(0, equal), value = record.slice(equal + 1);
        if (equal < 1 || seen.has(key) || /[\0\r\n]/.test(value)) return refuse('invalid or duplicate PAX field');
        seen.add(key);
        if (key === 'path') facts.path = value;
        else if (key === 'size') {
            if (!/^(0|[1-9][0-9]*)$/.test(value) || !Number.isSafeInteger(Number(value))) return refuse('invalid PAX file size');
            facts.size = Number(value);
        } else if (!advisoryPaxFields.has(key)) return refuse('unsupported PAX field');
        cursor = end;
    }
    return facts;
}

/** Project the supported subset of pnpm 11 tar paths. Parent traversal and alternate separators are ambiguous. */
function normalizedPath(raw: string, kind: EntryKind): { root: string; path: string } {
    if (!raw || Buffer.byteLength(raw) > 1024 || /[\\:\x00-\x1f\x7f]/.test(raw)) return refuse('invalid tar entry path');
    const split = raw.indexOf('/');
    const root = split < 0 ? raw : raw.slice(0, split);
    let path = split < 0 ? '' : raw.slice(split + 1);
    if (!root || root === '.' || root === '..' || path.startsWith('/') || path.split('/').includes('..'))
        return refuse('non-relative tar entry path');
    if (path.includes('./')) path = posix.join('/', path).slice(1);
    if (kind === 'file') path = path.replaceAll('//', '/');
    else path = path.replace(/\/$/, '');
    const parts = path.split('/');
    if ((!path && kind === 'file') || (path && (parts.length > 64 || parts.some(part => !part || part === '.' || Buffer.byteLength(part) > 255))))
        return refuse('unusable normalized tar entry path');
    return { root, path };
}

function registerPath(paths: Map<string, { spelling: string; kind: EntryKind; declared: boolean }>, path: string, kind: EntryKind) {
    const parts = path ? path.split('/') : [];
    for (let i = 0; i <= parts.length; i++) {
        const leaf = i === parts.length;
        const spelling = parts.slice(0, i).join('/'), key = spelling.normalize('NFC').toUpperCase().toLowerCase().normalize('NFC');
        const type = leaf ? kind : 'directory', existing = paths.get(key);
        if (existing && (existing.spelling !== spelling || existing.kind !== type || (leaf && existing.declared)))
            return refuse('colliding tar entry paths');
        if (!existing && paths.size >= maxPaths) return refuse('too many tar entry paths');
        if (leaf || !existing) paths.set(key, { spelling, kind: type, declared: leaf });
    }
}

/** Verify npm archive bytes in memory and reproduce pnpm file identities without extracting or executing anything. */
export function inspectPnpmTarball(bytes: Uint8Array): Map<string, FileIdentity> {
    const tar = inflate(bytes), files = new Map<string, FileIdentity>();
    const paths = new Map<string, { spelling: string; kind: EntryKind; declared: boolean }>();
    let root: string | undefined, pending: EntryMetadata | undefined, entries = 0;
    for (let cursor = 0; cursor + block <= tar.length;) {
        const header = tar.subarray(cursor, cursor + block);
        if (zero(header)) {
            if (!pending && files.size && tar.length % block === 0 && tar.length - cursor >= 2 * block && zero(tar.subarray(cursor)))
                return files;
            return refuse('ambiguous or truncated tar end marker');
        }
        if (++entries > maxPaths) return refuse('too many tar entries');
        checksum(header);
        checkHeaderFormat(header);
        const type = header[156], extended = type === 0x78 || type === 0x4c;
        const rawSize = octal(header.subarray(124, 136)), size = pending?.size ?? rawSize;
        if (size > (extended ? maxMetadata : maxFile) || (pending?.size !== undefined && rawSize !== 0 && rawSize !== size))
            return refuse('unsupported tar entry size');
        const start = cursor + block, end = start + size, next = start + Math.ceil(size / block) * block;
        if (next > tar.length || !zero(tar.subarray(end, next))) return refuse('truncated tar entry or nonzero padding');
        const content = tar.subarray(start, end);
        cursor = next;
        if (extended) {
            if (pending || !size) return refuse('ambiguous tar path metadata');
            pending = type === 0x78 ? pax(content) : { path: field(content) };
            continue;
        }
        if (type !== 0 && type !== 0x30 && type !== 0x35) return refuse('unsupported tar entry kind');
        const kind = type === 0x35 ? 'directory' : 'file';
        if (!zero(header.subarray(157, 257)) || (kind === 'directory' && size !== 0)) return refuse('unexpected tar link or directory content');
        const entry = normalizedPath(pending?.path ?? headerPath(header), kind);
        pending = undefined;
        if (root !== undefined && root !== entry.root) return refuse('multiple tar package roots');
        root = entry.root;
        registerPath(paths, entry.path, kind);
        if (kind === 'file') {
            const mode = octal(header.subarray(100, 108));
            if (mode > 0o777) return refuse('unsupported tar permissions');
            files.set(entry.path, { mode, size, digest: createHash('sha512').update(content).digest('hex') });
        }
    }
    return refuse('missing tar end marker');
}
