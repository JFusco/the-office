import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { crc32, deflateRawSync, gzipSync } from 'node:zlib';
import type { ApkKey } from '../../../../../server/overseer/guest/image/apk-signature';

/**
 * Synthetic Alpine APK v2 fixtures (#803), written independently of the readers under test: ustar
 * headers and PAX records by hand, gzip members by hand or by zlib, and RSA keys generated per run.
 */

export interface TarSpec {
    readonly path: string;
    readonly type?: string;
    readonly mode?: number;
    readonly data?: Buffer | string;
    readonly size?: number;
    readonly linkTarget?: string;
    readonly prefix?: string;
    readonly magic?: string;
    readonly pax?: Readonly<Record<string, string>>;
}

export const sha256 = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
export const q1 = (bytes: Uint8Array) => `Q1${createHash('sha1').update(bytes).digest('base64')}`;

/** Writes the checksum the way ustar does: the field counted as spaces, then six octal digits, NUL, space. */
export function sealChecksum(block: Buffer): Buffer {
    block.fill(0x20, 148, 156);
    let sum = 0;
    for (const byte of block) sum += byte;
    block.write(`${sum.toString(8).padStart(6, '0')}\0 `, 148, 'ascii');
    return block;
}

export function tarHeader(spec: TarSpec, size: number): Buffer {
    const block = Buffer.alloc(512);
    block.write(spec.path, 0, 100, 'utf8');
    block.write(`${(spec.mode ?? 0o644).toString(8).padStart(7, '0')}\0`, 100, 'ascii');
    block.write('0000000\0', 108, 'ascii');
    block.write('0000000\0', 116, 'ascii');
    block.write(`${size.toString(8).padStart(11, '0')}\0`, 124, 'ascii');
    block.write('00000000000\0', 136, 'ascii');
    block.write(spec.type ?? '0', 156, 'latin1');
    if (spec.linkTarget) block.write(spec.linkTarget, 157, 100, 'utf8');
    const magic = spec.magic ?? 'ustar\0';
    block.write(magic, 257, 'latin1');
    block.write(magic === 'ustar ' ? ' \0' : '00', 263, 'latin1');
    if (spec.prefix) block.write(spec.prefix, 345, 155, 'utf8');
    return sealChecksum(block);
}

export function paxRecord(key: string, value: string): string {
    const body = ` ${key}=${value}\n`;
    const bodyBytes = Buffer.byteLength(body);
    let length = bodyBytes + 1;
    while (String(length).length + bodyBytes !== length) length++;
    return `${length}${body}`;
}

const padded = (data: Buffer) => Buffer.concat([data, Buffer.alloc((512 - (data.length % 512)) % 512)]);

export function tarMember(spec: TarSpec): Buffer {
    const data = typeof spec.data === 'string' ? Buffer.from(spec.data) : spec.data ?? Buffer.alloc(0);
    const parts: Buffer[] = [];
    if (spec.pax) {
        const records = Buffer.from(Object.entries(spec.pax).map(([key, value]) => paxRecord(key, value)).join(''));
        parts.push(tarHeader({ path: 'PaxHeader', type: 'x' }, records.length), padded(records));
    }
    parts.push(tarHeader(spec, spec.size ?? data.length), padded(data));
    return Buffer.concat(parts);
}

/** A tar segment; APK's signature and control segments are cut before the end-of-archive marker. */
export function tarSegment(specs: readonly TarSpec[], { end = true } = {}): Buffer {
    return Buffer.concat([...specs.map(tarMember), end ? Buffer.alloc(1024) : Buffer.alloc(0)]);
}

export interface GzipSpec {
    readonly flags?: number;
    readonly extra?: Buffer;
    readonly name?: string;
    readonly comment?: string;
    readonly hcrc?: number | 'right';
    readonly crc?: number;
    readonly isize?: number;
    readonly method?: number;
}

/** One gzip member laid out by hand per RFC 1952. */
export function gzipMember(data: Buffer, spec: GzipSpec = {}): Buffer {
    let flags = spec.flags ?? 0;
    if (spec.extra) flags |= 0x04;
    if (spec.name !== undefined) flags |= 0x08;
    if (spec.comment !== undefined) flags |= 0x10;
    if (spec.hcrc !== undefined) flags |= 0x02;
    const header: Buffer[] = [Buffer.from([0x1f, 0x8b, spec.method ?? 8, flags, 0, 0, 0, 0, 0, 3])];
    if (spec.extra) {
        const length = Buffer.alloc(2);
        length.writeUInt16LE(spec.extra.length);
        header.push(length, spec.extra);
    }
    if (spec.name !== undefined) header.push(Buffer.from(`${spec.name}\0`, 'latin1'));
    if (spec.comment !== undefined) header.push(Buffer.from(`${spec.comment}\0`, 'latin1'));
    if (spec.hcrc !== undefined) {
        const value = Buffer.alloc(2);
        value.writeUInt16LE(spec.hcrc === 'right' ? crc32(Buffer.concat(header)) & 0xffff : spec.hcrc);
        header.push(value);
    }
    const trailer = Buffer.alloc(8);
    trailer.writeUInt32LE((spec.crc ?? crc32(data)) >>> 0, 0);
    trailer.writeUInt32LE((spec.isize ?? data.length) >>> 0, 4);
    return Buffer.concat([...header, deflateRawSync(data), trailer]);
}

export interface SigningKey extends ApkKey { readonly privateKey: string }

export function signingKey(name: string): SigningKey {
    const { publicKey, privateKey } = generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: { type: 'spki', format: 'pem' },
        privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    return Object.freeze({ name, pem: publicKey, sha512: createHash('sha512').update(publicKey, 'utf8').digest('hex'), privateKey });
}

export const pinned = (key: SigningKey): ApkKey => ({ name: key.name, pem: key.pem, sha512: key.sha512 });

/** The signature member over `signed`, cut as abuild cuts it. */
export function signatureMember(key: SigningKey, signed: Buffer, { algorithm = 'sha1', path }: { algorithm?: 'sha1' | 'sha256'; path?: string } = {}): Buffer {
    const signature = sign(algorithm, signed, key.privateKey);
    const scheme = algorithm === 'sha256' ? 'RSA256' : 'RSA';
    return gzipSync(tarSegment([{ path: path ?? `.SIGN.${scheme}.${key.name}`, data: signature }], { end: false }));
}

export interface PackageSpec {
    readonly name?: string;
    readonly version?: string;
    readonly arch?: string;
    readonly data?: readonly TarSpec[];
    readonly scripts?: readonly TarSpec[];
    readonly pkginfo?: (lines: string[]) => string[];
    readonly algorithm?: 'sha1' | 'sha256';
    readonly signer?: SigningKey;
}

export interface BuiltPackage {
    readonly bytes: Buffer;
    readonly signature: Buffer;
    readonly control: Buffer;
    readonly data: Buffer;
    readonly record: { name: string; version: string; arch: string; checksum: string; size: number; depends: string[]; provides: string[]; origin: string; commit: null };
}

export function apkPackage(key: SigningKey, spec: PackageSpec = {}): BuiltPackage {
    const name = spec.name ?? 'busybox-static', version = spec.version ?? '1.37.0-r31', arch = spec.arch ?? 'aarch64';
    const data = gzipSync(tarSegment(spec.data ?? [
        { path: 'bin', type: '5', mode: 0o755 },
        { path: 'bin/busybox.static', mode: 0o755, data: 'synthetic busybox' },
    ]));
    const lines = ['# Generated by abuild 3.15', `pkgname = ${name}`, `pkgver = ${version}`, 'pkgdesc = synthetic', `arch = ${arch}`,
        'depend = so:libc.musl-aarch64.so.1', 'depend = musl', `datahash = ${sha256(data)}`];
    const pkginfo = `${(spec.pkginfo ?? (all => all))(lines).join('\n')}\n`;
    const control = gzipSync(tarSegment([{ path: '.PKGINFO', data: pkginfo }, ...(spec.scripts ?? [])], { end: false }));
    const signature = signatureMember(spec.signer ?? key, control, { algorithm: spec.algorithm });
    const bytes = Buffer.concat([signature, control, data]);
    return {
        bytes, signature, control, data,
        record: { name, version, arch, checksum: q1(control), size: bytes.length, depends: [], provides: [], origin: name, commit: null },
    };
}

/** Index text: one record per block, `C:` first as Alpine writes it. */
export function indexText(records: readonly Readonly<Record<string, string>>[]): string {
    return records.map(record => Object.entries(record).map(([key, value]) => `${key}:${value}`).join('\n')).join('\n\n') + '\n\n';
}

export function apkIndex(key: SigningKey, text: string, { description = 'v3.24.0-0-gsynthetic', content, algorithm }: { description?: string; content?: readonly TarSpec[]; algorithm?: 'sha1' | 'sha256' } = {}): Buffer {
    const body = gzipSync(tarSegment(content ?? [{ path: 'DESCRIPTION', data: description }, { path: 'APKINDEX', data: text }]));
    return Buffer.concat([signatureMember(key, body, { algorithm }), body]);
}
