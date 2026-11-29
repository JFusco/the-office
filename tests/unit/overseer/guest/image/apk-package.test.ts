import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { APK_PACKAGE_LIMITS, ApkPackageError, verifyApkPackage } from '../../../../../server/overseer/guest/image/apk-package';
import { apkPackage, pinned, q1, sha256, signatureMember, signingKey, tarSegment } from './apk-world';

const alpine = signingKey('alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub');
const stranger = signingKey(alpine.name);
const keys = [pinned(alpine)];

const refused = (bytes: Uint8Array, record: Parameters<typeof verifyApkPackage>[1], reason: RegExp, options?: Parameters<typeof verifyApkPackage>[3]) => {
    expect(() => verifyApkPackage(bytes, record, keys, options)).toThrow(reason);
};

test('a package bound to its index record verifies and yields its data entries and install scripts', () => {
    const built = apkPackage(alpine, { scripts: [{ path: '.post-install', mode: 0o755, data: '#!/bin/sh\n' }, { path: '.pre-install', data: '#!/bin/sh\n' }] });
    const result = verifyApkPackage(built.bytes, built.record, keys);
    expect(result).toMatchObject({
        name: 'busybox-static', version: '1.37.0-r31', arch: 'aarch64', sha256: sha256(built.bytes),
        signature: { key: alpine.name, algorithm: 'sha1' }, datahash: sha256(built.data), scripts: ['.post-install', '.pre-install'],
    });
    expect(result.entries.map(entry => [entry.path, entry.type, entry.mode])).toEqual([['bin', 'directory', 0o755], ['bin/busybox.static', 'file', 0o755]]);
    expect(result.entries[1].data.toString()).toBe('synthetic busybox');
    expect(Object.isFrozen(result) && Object.isFrozen(result.entries) && Object.isFrozen(result.scripts)).toBe(true);
    const rsa256 = apkPackage(alpine, { algorithm: 'sha256', name: 'musl', version: '1.2.6-r3' });
    expect(verifyApkPackage(rsa256.bytes, rsa256.record, keys).signature.algorithm).toBe('sha256');
    expect(verifyApkPackage(built.bytes, built.record, keys, { fileMaxBytes: built.bytes.length }).name).toBe('busybox-static');
});

test('the file must be bytes within its bound and exactly three streams', () => {
    const built = apkPackage(alpine);
    refused('apk' as never, built.record, /must be bytes/);
    refused(built.bytes, built.record, new RegExp(`is over ${built.bytes.length - 1} bytes`), { fileMaxBytes: built.bytes.length - 1 });
    expect(APK_PACKAGE_LIMITS).toEqual({ fileMaxBytes: 536_870_912, dataMaxBytes: 1_073_741_824 });
    refused(Buffer.concat([built.signature, built.control]), built.record, /must be exactly three gzip members, not 2/);
    refused(Buffer.concat([built.bytes, built.data]), built.record, /would exceed 3 members/);
});

test('the control stream must match the index record checksum, then carry a pinned signature', () => {
    const built = apkPackage(alpine), other = apkPackage(alpine, { name: 'musl', version: '1.2.6-r3' });
    expect(() => verifyApkPackage(built.bytes, other.record, keys)).toThrow(ApkPackageError);
    refused(built.bytes, { ...built.record, checksum: other.record.checksum }, new RegExp(`busybox-static control checksum ${q1(built.control).replace(/[+/]/g, '\\$&')} is not the index's`));
    const unsigned = apkPackage(alpine, { signer: stranger });
    refused(unsigned.bytes, unsigned.record, /does not verify with key/);
    refused(Buffer.concat([other.signature, built.control, built.data]), built.record, /does not verify with key/);
});

test('.PKGINFO must be single, well formed and name the record identity', () => {
    const variants: [Parameters<typeof apkPackage>[1], RegExp][] = [
        [{ pkginfo: lines => [...lines, 'bad line here'] }, /.PKGINFO has a malformed line "bad line here"/],
        [{ pkginfo: lines => [...lines, 'pkgname = again'] }, /.PKGINFO repeats pkgname/],
        [{ pkginfo: lines => [...lines, 'pkgver = 2'] }, /.PKGINFO repeats pkgver/],
        [{ pkginfo: lines => [...lines, 'arch = x86_64'] }, /.PKGINFO repeats arch/],
        [{ pkginfo: lines => [...lines, `datahash = ${'0'.repeat(64)}`] }, /.PKGINFO repeats datahash/],
        [{ pkginfo: lines => lines.filter(line => !line.startsWith('pkgname')) }, /.PKGINFO pkgname is undefined, not the index's busybox-static/],
        [{ pkginfo: lines => lines.filter(line => !line.startsWith('datahash')) }, /.PKGINFO has no SHA-256 datahash/],
        [{ pkginfo: lines => lines.map(line => line.startsWith('datahash') ? `${line.toUpperCase().replace('DATAHASH', 'datahash')}` : line) }, /.PKGINFO has no SHA-256 datahash/],
        [{ pkginfo: lines => lines.map(line => line.startsWith('datahash') ? `${line}0` : line) }, /.PKGINFO has no SHA-256 datahash/],
        [{ scripts: [{ path: '.PKGINFO', data: 'pkgname = busybox-static\n' }] }, /exactly one .PKGINFO/],
    ];
    for (const [spec, reason] of variants) {
        const built = apkPackage(alpine, spec);
        refused(built.bytes, built.record, reason);
    }
    for (const [key, value] of [['pkgname', 'busybox'], ['pkgver', '1.37.0-r30'], ['arch', 'x86_64']] as const) {
        const built = apkPackage(alpine, { pkginfo: lines => lines.map(line => line.startsWith(`${key} `) ? `${key} = ${value}` : line) });
        refused(built.bytes, built.record, new RegExp(`.PKGINFO ${key} is ${value}, not the index's`));
    }
    // Alpine's index rewrites an architecture-independent package's noarch to the repository's architecture.
    const noarch = apkPackage(alpine, { pkginfo: lines => lines.map(line => line.startsWith('arch ') ? 'arch = noarch' : line) });
    expect(verifyApkPackage(noarch.bytes, noarch.record, keys)).toMatchObject({ arch: 'aarch64', pkginfoArch: 'noarch' });
    expect(verifyApkPackage(apkPackage(alpine).bytes, apkPackage(alpine).record, keys).pkginfoArch).toBe('aarch64');
    const repeated = apkPackage(alpine, { pkginfo: lines => [...lines, 'depend = busybox-binsh', '# comment'] });
    expect(verifyApkPackage(repeated.bytes, repeated.record, keys).name).toBe('busybox-static');
    const directory = Buffer.concat([gzipSync(tarSegment([{ path: '.PKGINFO', type: '5' }], { end: false }))]);
    const bytes = Buffer.concat([signatureMember(alpine, directory), directory, apkPackage(alpine).data]);
    refused(bytes, { ...apkPackage(alpine).record, checksum: q1(directory) }, /exactly one .PKGINFO/);
});

test('the data stream must be the one the signed datahash names', () => {
    const built = apkPackage(alpine);
    const swapped = gzipSync(tarSegment([{ path: 'bin/busybox.static', mode: 0o755, data: 'replaced' }]));
    refused(Buffer.concat([built.signature, built.control, swapped]), built.record, new RegExp(`data stream SHA-256 ${sha256(swapped)} is not the signed datahash ${sha256(built.data)}`));
});
