import { createHash } from 'node:crypto';
import type { ApkIndexRecord } from './apk-index';
import { gzipMembers } from './gzip-members';
import { verifyApkSignature, type ApkKey, type ApkSignature } from './apk-signature';
import { tarEntries, type TarEntry } from './tar-entries';

/**
 * One Alpine APK v2 package, bound to its record in a verified index (#803). The package is three gzip
 * members: signature, control and data.
 *
 * 1. The control member's compressed bytes must hash, as `Q1` plus the base64 SHA-1, to the index
 *    record's `C:`. This binds the package to the signed index.
 * 2. The package's own signature must verify over those bytes with a pinned key.
 * 3. `.PKGINFO` must name the record's package, version and architecture, and its `datahash` must be
 *    the SHA-256 of the data member's compressed bytes. An architecture-independent package says
 *    `noarch`, which Alpine's index generation rewrites to the repository's architecture
 *    (`apk index --rewrite-arch`), so `noarch` matches the record's architecture and is reported.
 *
 * The data entries are returned only after all three hold. Install scripts are reported, never run.
 */

export interface ApkPackage {
    readonly name: string;
    readonly version: string;
    readonly arch: string;
    readonly pkginfoArch: string;
    readonly sha256: string;
    readonly signature: ApkSignature;
    readonly datahash: string;
    readonly scripts: readonly string[];
    readonly entries: readonly TarEntry[];
}

export const APK_PACKAGE_LIMITS = Object.freeze({ fileMaxBytes: 536_870_912, dataMaxBytes: 1_073_741_824 });

export class ApkPackageError extends Error {
    constructor(readonly reason: string) {
        super(`APK package ${reason}`);
        this.name = 'ApkPackageError';
    }
}

const fault = (reason: string): never => { throw new ApkPackageError(reason); };

function pkginfo(text: string): Map<string, string> {
    const fields = new Map<string, string>();
    for (const line of text.split('\n')) {
        if (line === '' || line.startsWith('#')) continue;
        const match = /^([a-z_]+) = (.*)$/.exec(line);
        if (!match) fault(`.PKGINFO has a malformed line ${JSON.stringify(line.slice(0, 40))}`);
        // Repeated keys (such as depend) are allowed; the identity keys must appear once.
        const [, key, value] = match!;
        if (['pkgname', 'pkgver', 'arch', 'datahash'].includes(key) && fields.has(key)) fault(`.PKGINFO repeats ${key}`);
        if (!fields.has(key)) fields.set(key, value);
    }
    return fields;
}

export function verifyApkPackage(bytes: Uint8Array, record: ApkIndexRecord, keys: readonly ApkKey[], options: { fileMaxBytes?: number } = {}): ApkPackage {
    const fileMaxBytes = options.fileMaxBytes ?? APK_PACKAGE_LIMITS.fileMaxBytes;
    if (!(bytes instanceof Uint8Array)) fault('must be bytes');
    if (bytes.byteLength > fileMaxBytes) fault(`is over ${fileMaxBytes} bytes`);
    const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const members = gzipMembers(buffer, { maxMembers: 3, maxOutputBytes: APK_PACKAGE_LIMITS.dataMaxBytes });
    if (members.length !== 3) fault(`must be exactly three gzip members, not ${members.length}`);
    const [, control, data] = members;

    const checksum = `Q1${createHash('sha1').update(buffer.subarray(control.start, control.end)).digest('base64')}`;
    if (checksum !== record.checksum) fault(`${record.name} control checksum ${checksum} is not the index's ${record.checksum}`);
    const signature = verifyApkSignature(buffer, members, keys);

    const controlEntries = tarEntries(control.data);
    const info = controlEntries.filter(entry => entry.path === '.PKGINFO');
    if (info.length !== 1 || info[0].type !== 'file') fault('control stream must hold exactly one .PKGINFO');
    const fields = pkginfo(info[0].data.toString('utf8'));
    for (const [key, expected] of [['pkgname', record.name], ['pkgver', record.version], ['arch', record.arch]] as const)
        if (fields.get(key) !== expected && !(key === 'arch' && fields.get(key) === 'noarch')) fault(`.PKGINFO ${key} is ${fields.get(key)}, not the index's ${expected}`);
    const datahash = fields.get('datahash');
    if (!datahash || !/^[0-9a-f]{64}$/.test(datahash)) fault('.PKGINFO has no SHA-256 datahash');
    const actual = createHash('sha256').update(buffer.subarray(data.start, data.end)).digest('hex');
    if (actual !== datahash) fault(`data stream SHA-256 ${actual} is not the signed datahash ${datahash}`);

    const scripts = controlEntries.filter(entry => entry.path !== '.PKGINFO').map(entry => entry.path).sort();
    return Object.freeze({
        name: record.name, version: record.version, arch: record.arch, pkginfoArch: fields.get('arch')!,
        sha256: createHash('sha256').update(buffer).digest('hex'),
        signature, datahash: datahash!, scripts: Object.freeze(scripts), entries: Object.freeze(tarEntries(data.data)),
    });
}
