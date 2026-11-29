import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { APK_INDEX_LIMITS, ApkIndexError, verifyApkIndex } from '../../../../../server/overseer/guest/image/apk-index';
import { GzipError } from '../../../../../server/overseer/guest/image/gzip-members';
import { apkIndex, indexText, pinned, sha256, signatureMember, signingKey, tarSegment } from './apk-world';

const alpine = signingKey('alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub');
const keys = [pinned(alpine)];
const checksum = `Q1${'A'.repeat(26)}g=`;
const busybox = { C: checksum, P: 'busybox-static', V: '1.37.0-r31', A: 'aarch64', S: '612345', I: '1500000', T: 'Size optimized toolbox', o: 'busybox', c: 'abc123', D: 'so:libc.musl-aarch64.so.1 musl', p: 'cmd:busybox.static=1.37.0-r31 busybox-any' };
const musl = { C: `Q1${'B'.repeat(26)}g=`, P: 'musl', V: '1.2.6-r3', A: 'aarch64' };

const refused = (bytes: Uint8Array, reason: RegExp, options?: Parameters<typeof verifyApkIndex>[2]) => {
    expect(() => verifyApkIndex(bytes, keys, options)).toThrow(ApkIndexError);
    expect(() => verifyApkIndex(bytes, keys, options)).toThrow(reason);
};
const records = (...list: Record<string, string>[]) => apkIndex(alpine, indexText(list));

test('a signed index yields its description, digest, signer and strictly parsed records', () => {
    const bytes = records(busybox, musl);
    const index = verifyApkIndex(bytes, keys, { sha256: sha256(bytes) });
    expect(index.signature).toEqual({ key: alpine.name, algorithm: 'sha1' });
    expect(index.description).toBe('v3.24.0-0-gsynthetic');
    expect(index.sha256).toBe(sha256(bytes));
    expect([...index.records.keys()]).toEqual(['busybox-static', 'musl']);
    expect(index.records.get('busybox-static')).toEqual([{
        name: 'busybox-static', version: '1.37.0-r31', arch: 'aarch64', checksum, size: 612345,
        depends: ['so:libc.musl-aarch64.so.1', 'musl'], provides: ['cmd:busybox.static=1.37.0-r31', 'busybox-any'], origin: 'busybox', commit: 'abc123',
    }]);
    expect(index.records.get('musl')![0]).toMatchObject({ size: null, depends: [], provides: [], origin: null, commit: null });
    expect(Object.isFrozen(index) && Object.isFrozen(index.records.get('musl')) && Object.isFrozen(index.records.get('musl')![0]) && Object.isFrozen(index.records.get('musl')![0].depends)).toBe(true);
    // One name may be carried at several versions, kept in index order.
    const versions = verifyApkIndex(records(musl, busybox, { ...musl, V: '1.2.5-r9', C: checksum }), keys).records.get('musl')!;
    expect(versions.map(record => record.version)).toEqual(['1.2.6-r3', '1.2.5-r9']);
    expect(verifyApkIndex(apkIndex(alpine, indexText([musl]), { algorithm: 'sha256' }), keys).signature.algorithm).toBe('sha256');
});

test('the file must be the pinned bytes, within its bound, as exactly a signature and a content stream', () => {
    const bytes = records(musl);
    refused(bytes, new RegExp(`is not the pinned file \\(sha256 ${sha256(bytes)}\\)`), { sha256: '0'.repeat(64) });
    refused('index' as never, /must be bytes/);
    expect(verifyApkIndex(bytes, keys, { fileMaxBytes: bytes.length }).records.size).toBe(1);
    refused(bytes, new RegExp(`is over ${bytes.length - 1} bytes`), { fileMaxBytes: bytes.length - 1 });
    expect(APK_INDEX_LIMITS).toEqual({ fileMaxBytes: 33_554_432, contentMaxBytes: 134_217_728, maxRecords: 100_000 });
    const content = gzipSync(tarSegment([{ path: 'DESCRIPTION', data: 'd' }, { path: 'APKINDEX', data: indexText([musl]) }]));
    refused(signatureMember(alpine, content), /must be exactly two gzip members, not 1/);
    expect(() => verifyApkIndex(Buffer.concat([bytes, content]), keys)).toThrow(GzipError);
    const tampered = Buffer.concat([signatureMember(alpine, content), gzipSync(tarSegment([{ path: 'DESCRIPTION', data: 'e' }, { path: 'APKINDEX', data: indexText([musl]) }]))]);
    expect(() => verifyApkIndex(tampered, keys)).toThrow(/does not verify/);
});

test('the content must be exactly the DESCRIPTION and APKINDEX files', () => {
    const text = indexText([musl]);
    for (const content of [
        [{ path: 'APKINDEX', data: text }],
        [{ path: 'DESCRIPTION', data: 'd' }, { path: 'APKINDEX', data: text }, { path: 'EXTRA', data: 'x' }],
        [{ path: 'DESCRIPTION', type: '5' }, { path: 'APKINDEX', data: text }],
        [{ path: 'DESCRIPTION', data: 'd' }, { path: 'APKINDEX', data: text }, { path: 'APKINDEX', data: text }],
    ]) refused(apkIndex(alpine, text, { content }), /content must be exactly the files DESCRIPTION and APKINDEX/);
});

test('records are refused when malformed, incomplete, ambiguous or too many', () => {
    const write = (text: string) => apkIndex(alpine, text);
    refused(write(`${indexText([musl])}garbage line\n`), /malformed line "garbage line"/);
    refused(write('C:x\nPP:musl\n'), /malformed line "PP:musl"/);
    refused(write(indexText([musl]).replace('P:musl', 'P:musl\nP:other')), /repeats field P in one record/);
    refused(write(indexText([{ ...musl, P: '' }])), /without a valid P: name/);
    refused(write(indexText([{ C: musl.C, V: '1', A: 'aarch64' }])), /without a valid P: name/);
    refused(write(indexText([{ ...musl, P: '-dash' }])), /without a valid P: name/);
    refused(write(indexText([{ ...musl, P: 'a b' }])), /without a valid P: name/);
    refused(write(indexText([{ C: musl.C, P: 'musl', A: 'aarch64' }])), /record musl lacks V: or A:/);
    refused(write(indexText([{ C: musl.C, P: 'musl', V: '1' }])), /record musl lacks V: or A:/);
    for (const C of ['', `Q2${'B'.repeat(26)}g=`, `Q1${'B'.repeat(27)}`, `Q1${'B'.repeat(28)}=`, `Q1${'B'.repeat(26)}g==`])
        refused(write(indexText([{ ...musl, C }])), /record musl has no Q1 control checksum/);
    refused(write(indexText([{ P: 'musl', V: '1', A: 'aarch64' }])), /no Q1 control checksum/);
    refused(write(indexText([musl, { ...musl, C: checksum }])), /lists musl 1.2.6-r3 more than once/);
    for (const S of ['', '-1', '1.5', '0x10'])
        refused(write(indexText([{ ...musl, S }])), /record musl has a malformed S: size/);
    const three = indexText([musl, { ...musl, P: 'b' }, { ...musl, P: 'c' }]);
    expect(verifyApkIndex(write(three), keys, { maxRecords: 3 }).records.size).toBe(3);
    refused(write(three), /has over 2 records/, { maxRecords: 2 });
    expect(verifyApkIndex(write(`\n\n${indexText([musl])}\n\n\n`), keys).records.size).toBe(1);
    expect(verifyApkIndex(write(''), keys).records.size).toBe(0);
});
