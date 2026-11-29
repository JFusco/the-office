import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { ApkSignatureError, verifyApkSignature, type ApkKey } from '../../../../../server/overseer/guest/image/apk-signature';
import { gzipMembers } from '../../../../../server/overseer/guest/image/gzip-members';
import { pinned, signatureMember, signingKey, tarSegment } from './apk-world';

const alpine = signingKey('alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub');
const other = signingKey('alpine-devel@lists.alpinelinux.org-616a9724.rsa.pub');
const keys: ApkKey[] = [pinned(alpine), pinned(other)];
const control = gzipSync(tarSegment([{ path: '.PKGINFO', data: 'pkgname = x\n' }], { end: false }));

const check = (signature: Buffer, signed = control, pins: readonly ApkKey[] = keys) => {
    const bytes = Buffer.concat([signature, signed]);
    return verifyApkSignature(bytes, gzipMembers(bytes), pins);
};
const refused = (run: () => unknown, reason: RegExp) => {
    expect(run).toThrow(ApkSignatureError);
    expect(run).toThrow(reason);
};

test('RSA over SHA-1 and RSA256 over SHA-256 verify the compressed bytes of the next stream with a pinned key', () => {
    expect(check(signatureMember(alpine, control))).toEqual({ key: alpine.name, algorithm: 'sha1' });
    expect(check(signatureMember(other, control, { algorithm: 'sha256' }))).toEqual({ key: other.name, algorithm: 'sha256' });
    expect(Object.isFrozen(check(signatureMember(alpine, control)))).toBe(true);
});

test('the signature must cover exactly the next stream, under its own scheme and key', () => {
    const changed = gzipSync(tarSegment([{ path: '.PKGINFO', data: 'pkgname = y\n' }], { end: false }));
    refused(() => check(signatureMember(alpine, control), changed), /does not verify with key alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub/);
    refused(() => check(signatureMember(other, control, { path: `.SIGN.RSA.${alpine.name}` })), /does not verify with key .*616ae350/);
    refused(() => check(signatureMember(alpine, control, { algorithm: 'sha256', path: `.SIGN.RSA.${alpine.name}` })), /does not verify/);
    refused(() => check(signatureMember(alpine, control, { path: `.SIGN.RSA256.${alpine.name}` })), /does not verify/);
    const truncated = gzipSync(tarSegment([{ path: `.SIGN.RSA.${alpine.name}`, data: Buffer.alloc(16, 1) }], { end: false }));
    expect(() => check(truncated)).toThrow(ApkSignatureError);
});

test('the key must be exactly one pinned key whose bytes match its pinned digest', () => {
    const stranger = signingKey('stranger.rsa.pub');
    refused(() => check(signatureMember(stranger, control)), /names key stranger.rsa.pub, which is not exactly one pinned key/);
    refused(() => check(signatureMember(alpine, control), control, [pinned(alpine), pinned(alpine)]), /not exactly one pinned key/);
    refused(() => check(signatureMember(alpine, control), control, [{ ...pinned(alpine), sha512: other.sha512 }]), /does not match its pinned SHA-512/);
    refused(() => check(signatureMember(alpine, control), control, [{ ...pinned(alpine), pem: other.pem }]), /does not match its pinned SHA-512/);
    const broken = { name: alpine.name, pem: 'not a key', sha512: createHash('sha512').update('not a key').digest('hex') };
    refused(() => check(signatureMember(alpine, control), control, [broken]), /could not be checked with key/);
});

test('the signature stream must hold exactly one .SIGN.RSA file entry', () => {
    const signature = signatureMember(alpine, control);
    const sign = (specs: Parameters<typeof tarSegment>[0]) => gzipSync(tarSegment(specs, { end: false }));
    refused(() => verifyApkSignature(signature, gzipMembers(signature), keys), /needs a signature stream and the stream it signs/);
    refused(() => check(sign([])), /exactly one entry, not 0/);
    refused(() => check(Buffer.concat([sign([{ path: `.SIGN.RSA.${alpine.name}`, data: 'a' }, { path: `.SIGN.RSA.${other.name}`, data: 'b' }])])), /exactly one entry, not 2/);
    for (const path of [`.SIGN.DSA.${alpine.name}`, '.SIGN.RSA.key', `SIGN.RSA.${alpine.name}`, `.SIGN.RSA.${alpine.name}.sig`, `.SIGN.RSA.a b.rsa.pub`, `.SIGN.RSA.${'k'.repeat(129)}.rsa.pub`])
        refused(() => check(sign([{ path: 'named-by-pax', pax: { path }, data: 'x' }])), /is not a .SIGN.RSA file/);
    expect(() => check(sign([{ path: 'named-by-pax', pax: { path: `.SIGN.RSA.${'k'.repeat(120)}.rsa.pub` }, data: 'x' }]))).toThrow(/names key k+\.rsa\.pub/);
    refused(() => check(sign([{ path: `.SIGN.RSA.${alpine.name}`, type: '5' }])), /is not a .SIGN.RSA file/);
});
