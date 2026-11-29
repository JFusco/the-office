import { constants, createHash, verify } from 'node:crypto';
import type { GzipMember } from './gzip-members';
import { tarEntries } from './tar-entries';

/**
 * Alpine APK v2's detached signature (#803). The first gzip member holds a tar with exactly one entry,
 * `.SIGN.RSA.<key>` (RSA PKCS#1 v1.5 over SHA-1) or `.SIGN.RSA256.<key>` (over SHA-256). It signs the
 * compressed bytes of the next member: a package's control stream, or an index's content.
 *
 * The key is looked up by name among the pinned keys, and its PEM bytes must match the pinned SHA-512
 * before it is used. Only Node's existing crypto primitives are used.
 */

export interface ApkKey { readonly name: string; readonly pem: string; readonly sha512: string }
export interface ApkSignature { readonly key: string; readonly algorithm: 'sha1' | 'sha256' }

export class ApkSignatureError extends Error {
    constructor(readonly reason: string) {
        super(`APK signature ${reason}`);
        this.name = 'ApkSignatureError';
    }
}

const SIGN = /^\.SIGN\.(RSA|RSA256)\.([A-Za-z0-9@._+-]{1,128}\.rsa\.pub)$/;

export function verifyApkSignature(bytes: Buffer, members: readonly GzipMember[], keys: readonly ApkKey[]): ApkSignature {
    if (members.length < 2) throw new ApkSignatureError('needs a signature stream and the stream it signs');
    const entries = tarEntries(members[0].data);
    if (entries.length !== 1) throw new ApkSignatureError(`stream must hold exactly one entry, not ${entries.length}`);
    const [entry] = entries;
    const match = SIGN.exec(entry.path);
    if (entry.type !== 'file' || !match) throw new ApkSignatureError(`entry ${JSON.stringify(entry.path)} is not a .SIGN.RSA file`);
    const [, scheme, keyName] = match;
    const algorithm = scheme === 'RSA256' ? 'sha256' : 'sha1';
    const candidates = keys.filter(key => key.name === keyName);
    if (candidates.length !== 1) throw new ApkSignatureError(`names key ${keyName}, which is not exactly one pinned key`);
    const [key] = candidates;
    if (createHash('sha512').update(key.pem, 'utf8').digest('hex') !== key.sha512) throw new ApkSignatureError(`key ${keyName} does not match its pinned SHA-512`);
    const signed = bytes.subarray(members[1].start, members[1].end);
    let valid = false;
    try { valid = verify(algorithm, signed, { key: key.pem, padding: constants.RSA_PKCS1_PADDING }, entry.data); }
    catch (cause) { throw Object.assign(new ApkSignatureError(`could not be checked with key ${keyName}`), { cause }); }
    if (!valid) throw new ApkSignatureError(`does not verify with key ${keyName}`);
    return Object.freeze({ key: keyName, algorithm });
}
