import { crc32, inflateRawSync } from 'node:zlib';

/**
 * The members of a concatenation of gzip streams, with their exact byte ranges (#803). Alpine's APK v2
 * signs the compressed bytes of one stream (the control stream of a package, or an index's content),
 * so each member's boundaries matter, not just the decompressed whole.
 *
 * Each member is checked against RFC 1952:
 * - the header is parsed by hand: magic, deflate, no reserved flags, and optional extra, name, comment
 *   and header CRC;
 * - the deflate data is inflated raw, with the engine's consumed length giving its end;
 * - the trailer's CRC-32 and ISIZE must match.
 *
 * Member count and total output are bounded, and trailing bytes that are not a member are refused.
 */

export interface GzipMember { readonly start: number; readonly end: number; readonly data: Buffer }

export const GZIP_LIMITS = Object.freeze({ maxMembers: 8, maxOutputBytes: 1_073_741_824 });

export class GzipError extends Error {
    constructor(readonly at: number, readonly reason: string) {
        super(`gzip member at byte ${at} ${reason}`);
        this.name = 'GzipError';
    }
}

const FHCRC = 0x02, FEXTRA = 0x04, FNAME = 0x08, FCOMMENT = 0x10, RESERVED = 0xe0;

function headerEnd(buffer: Buffer, start: number): number {
    const fault = (reason: string): never => { throw new GzipError(start, reason); };
    if (start + 10 > buffer.length) fault('has a truncated header');
    if (buffer[start] !== 0x1f || buffer[start + 1] !== 0x8b) fault('has no gzip magic');
    if (buffer[start + 2] !== 8) fault('is not deflate');
    const flags = buffer[start + 3];
    if (flags & RESERVED) fault('sets reserved flags');
    let cursor = start + 10;
    if (flags & FEXTRA) {
        if (cursor + 2 > buffer.length) fault('has a truncated extra field');
        cursor += 2 + buffer.readUInt16LE(cursor);
    }
    for (const flag of [FNAME, FCOMMENT]) {
        if (!(flags & flag)) continue;
        const nul = buffer.indexOf(0, cursor);
        if (nul < 0) fault('has an unterminated name or comment');
        cursor = nul + 1;
    }
    if (flags & FHCRC) {
        if (cursor + 2 > buffer.length) fault('has a truncated header CRC');
        if ((crc32(buffer.subarray(start, cursor)) & 0xffff) !== buffer.readUInt16LE(cursor)) fault('has a wrong header CRC');
        cursor += 2;
    }
    if (cursor > buffer.length) fault('has a truncated header');
    return cursor;
}

export function gzipMembers(bytes: Uint8Array, options: { maxMembers?: number; maxOutputBytes?: number } = {}): GzipMember[] {
    const maxMembers = options.maxMembers ?? GZIP_LIMITS.maxMembers;
    const maxOutput = options.maxOutputBytes ?? GZIP_LIMITS.maxOutputBytes;
    if (!(bytes instanceof Uint8Array)) throw new GzipError(0, 'input must be bytes');
    const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const members: GzipMember[] = [];
    let start = 0, produced = 0;
    while (start < buffer.length) {
        if (members.length >= maxMembers) throw new GzipError(start, `would exceed ${maxMembers} members`);
        const body = headerEnd(buffer, start);
        let result: { buffer: Buffer; engine: { bytesWritten: number } };
        try {
            result = inflateRawSync(buffer.subarray(body), { info: true, maxOutputLength: Math.max(1, maxOutput - produced) }) as unknown as typeof result;
        } catch (cause) {
            throw Object.assign(new GzipError(start, `does not inflate within ${maxOutput} total bytes`), { cause });
        }
        const deflateEnd = body + result.engine.bytesWritten;
        if (deflateEnd + 8 > buffer.length) throw new GzipError(start, 'has a truncated trailer');
        const data = result.buffer;
        if ((crc32(data) >>> 0) !== buffer.readUInt32LE(deflateEnd)) throw new GzipError(start, 'has a wrong CRC-32');
        if ((data.length >>> 0) !== buffer.readUInt32LE(deflateEnd + 4)) throw new GzipError(start, 'has a wrong ISIZE');
        produced += data.length;
        if (produced > maxOutput) throw new GzipError(start, `would exceed ${maxOutput} total bytes`);
        members.push(Object.freeze({ start, end: deflateEnd + 8, data }));
        start = deflateEnd + 8;
    }
    if (members.length === 0) throw new GzipError(0, 'is absent: the input is empty');
    return members;
}
