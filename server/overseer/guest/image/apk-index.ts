import { createHash } from 'node:crypto';
import { gzipMembers } from './gzip-members';
import { verifyApkSignature, type ApkKey, type ApkSignature } from './apk-signature';
import { tarEntries } from './tar-entries';

/**
 * A signed Alpine `APKINDEX.tar.gz` (#803): exactly two gzip members, the signature and the content. The
 * content holds exactly `DESCRIPTION` and `APKINDEX`. The whole file's SHA-256 is checked against its
 * pin first, when one is given.
 *
 * Records are parsed strictly. Each needs `P:` name, `V:` version, `A:` architecture and a `C:`
 * control checksum of the form `Q1` plus the base64 SHA-1. A repository may carry one name at several
 * versions, so records are kept per name in index order; a repeated name and version is refused,
 * because a pin, which names both, would then be ambiguous.
 */

export interface ApkIndexRecord {
    readonly name: string;
    readonly version: string;
    readonly arch: string;
    readonly checksum: string;
    readonly size: number | null;
    readonly depends: readonly string[];
    readonly provides: readonly string[];
    readonly origin: string | null;
    readonly commit: string | null;
}

export interface ApkIndex { readonly signature: ApkSignature; readonly description: string; readonly sha256: string; readonly records: ReadonlyMap<string, readonly ApkIndexRecord[]> }

export const APK_INDEX_LIMITS = Object.freeze({ fileMaxBytes: 33_554_432, contentMaxBytes: 134_217_728, maxRecords: 100_000 });

export class ApkIndexError extends Error {
    constructor(readonly reason: string) {
        super(`APK index ${reason}`);
        this.name = 'ApkIndexError';
    }
}

const fault = (reason: string): never => { throw new ApkIndexError(reason); };
const CHECKSUM = /^Q1[A-Za-z0-9+/]{27}=$/;
const NAME = /^[A-Za-z0-9][A-Za-z0-9._+-]*$/;

function parseRecords(text: string, maxRecords: number): Map<string, readonly ApkIndexRecord[]> {
    const records = new Map<string, readonly ApkIndexRecord[]>();
    let count = 0;
    for (const block of text.split(/\n\n+/)) {
        if (!block.trim()) continue;
        const fields = new Map<string, string>();
        for (const line of block.split('\n')) {
            if (line === '') continue;
            const match = /^([A-Za-z]):(.*)$/.exec(line);
            if (!match) fault(`has a malformed line ${JSON.stringify(line.slice(0, 40))}`);
            if (fields.has(match![1])) fault(`repeats field ${match![1]} in one record`);
            fields.set(match![1], match![2]);
        }
        const name = fields.get('P'), version = fields.get('V'), arch = fields.get('A'), checksum = fields.get('C');
        if (!name || !NAME.test(name)) fault('has a record without a valid P: name');
        if (!version || !arch) fault(`record ${name} lacks V: or A:`);
        if (!checksum || !CHECKSUM.test(checksum)) fault(`record ${name} has no Q1 control checksum`);
        const versions = records.get(name!) ?? [];
        if (versions.some(record => record.version === version)) fault(`lists ${name} ${version} more than once`);
        if (count++ >= maxRecords) fault(`has over ${maxRecords} records`);
        const size = fields.get('S');
        if (size !== undefined && !/^[0-9]+$/.test(size)) fault(`record ${name} has a malformed S: size`);
        const list = (key: string) => (fields.get(key) ?? '').split(' ').filter(Boolean);
        records.set(name!, Object.freeze([...versions, Object.freeze({
            name: name!, version: version!, arch: arch!, checksum: checksum!,
            size: size === undefined ? null : Number(size),
            depends: Object.freeze(list('D')), provides: Object.freeze(list('p')),
            origin: fields.get('o') ?? null, commit: fields.get('c') ?? null,
        })]));
    }
    return records;
}

export function verifyApkIndex(bytes: Uint8Array, keys: readonly ApkKey[], options: { sha256?: string; fileMaxBytes?: number; maxRecords?: number } = {}): ApkIndex {
    const fileMaxBytes = options.fileMaxBytes ?? APK_INDEX_LIMITS.fileMaxBytes;
    if (!(bytes instanceof Uint8Array)) fault('must be bytes');
    if (bytes.byteLength > fileMaxBytes) fault(`is over ${fileMaxBytes} bytes`);
    const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const sha256 = createHash('sha256').update(buffer).digest('hex');
    if (options.sha256 !== undefined && options.sha256 !== sha256) fault(`is not the pinned file (sha256 ${sha256})`);
    const members = gzipMembers(buffer, { maxMembers: 2, maxOutputBytes: APK_INDEX_LIMITS.contentMaxBytes });
    if (members.length !== 2) fault(`must be exactly two gzip members, not ${members.length}`);
    const signature = verifyApkSignature(buffer, members, keys);
    const entries = tarEntries(members[1].data);
    const names = entries.map(entry => entry.path).sort();
    if (names.join(',') !== 'APKINDEX,DESCRIPTION' || entries.some(entry => entry.type !== 'file')) fault('content must be exactly the files DESCRIPTION and APKINDEX');
    const text = (name: string) => entries.find(entry => entry.path === name)!.data.toString('utf8');
    return Object.freeze({ signature, description: text('DESCRIPTION').trim(), sha256, records: parseRecords(text('APKINDEX'), options.maxRecords ?? APK_INDEX_LIMITS.maxRecords) });
}
