import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { admitInputs } from '../../../../../server/overseer/guest/image/admit-inputs';
import { alpineSet } from '../../../../../server/overseer/guest/image/alpine-set';
import type { AlpinePackageInput, ImageInput } from '../../../../../server/overseer/guest/image/image-inputs';
import { apkIndex, apkPackage, indexText, sha256, signingKey } from './apk-world';

const key = signingKey('alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub');
const folders: string[] = [];
afterEach(() => { for (const folder of folders.splice(0)) rmSync(folder, { recursive: true, force: true }); });

function world({ datahash, checksum }: { datahash?: string; checksum?: string } = {}) {
    const dir = mkdtempSync(join(tmpdir(), 'alpine-set-'));
    folders.push(dir);
    const busybox = apkPackage(key, { name: 'busybox-static', version: '1.37.0-r31' });
    const cosign = apkPackage(key, { name: 'cosign', version: '3.0.6-r3', data: [{ path: 'usr', type: '5', mode: 0o755 }, { path: 'usr/bin', type: '5', mode: 0o755 }, { path: 'usr/bin/cosign', mode: 0o755, data: 'cosign' }] });
    const record = (built: typeof busybox) => ({ C: built.record.checksum, P: built.record.name, V: built.record.version, A: 'aarch64', S: String(built.bytes.length) });
    const main = apkIndex(key, indexText([record(busybox)])), community = apkIndex(key, indexText([record(cosign)]));
    const files: [string, Buffer][] = [['alpine-key', Buffer.from(key.pem)], ['alpine-index-main', main], ['alpine-index-community', community], ['apk:busybox-static', busybox.bytes], ['apk:cosign', cosign.bytes]];
    const inputs: ImageInput[] = files.map(([role, bytes]) => {
        writeFileSync(join(dir, sha256(bytes)), bytes);
        return { role, url: `https://dl-cdn.alpinelinux.org/${role}`, revision: 'r', arch: 'aarch64', length: bytes.length, sha256: sha256(bytes), verification: 'release-pin', trust: 't' };
    });
    const pkg = (repo: 'main' | 'community', built: typeof busybox): AlpinePackageInput => ({
        ...inputs.find(item => item.role === `apk:${built.record.name}`)!, verification: 'apk-package', repo, name: built.record.name, version: built.record.version,
        checksum: checksum ?? built.record.checksum, datahash: datahash ?? sha256(built.data), pkginfoArch: 'aarch64',
    });
    return { admitted: admitInputs(dir, inputs), expected: { key: { name: key.name, sha512: key.sha512 }, packages: [pkg('main', busybox), pkg('community', cosign)] } };
}

test('every agreed package verifies against the signed index it is bound to', () => {
    const { admitted, expected } = world();
    const set = alpineSet(admitted, expected);
    expect([...set.packages.keys()]).toEqual(['busybox-static', 'cosign']);
    expect(set.packages.get('cosign')!.entries.find(entry => entry.path === 'usr/bin/cosign')!.data.toString()).toBe('cosign');
    expect(set.key).toEqual({ name: key.name, pem: key.pem, sha512: key.sha512 });
});

test('a changed key pin, an unagreed record or another data hash is refused', () => {
    const { admitted, expected } = world();
    expect(() => alpineSet(admitted, { ...expected, key: { ...expected.key, sha512: '0'.repeat(128) } })).toThrow(/the Alpine key does not match its pinned SHA-512/);
    expect(() => alpineSet(admitted, { ...expected, packages: [{ ...expected.packages[0], version: '1.37.0-r30' }] })).toThrow(/busybox-static 1.37.0-r30 is not the record agreed in the main index/);
    expect(() => alpineSet(admitted, { ...expected, packages: [{ ...expected.packages[1], repo: 'main' }] })).toThrow(/is not the record agreed/);
    const other = world({ checksum: `Q1${'A'.repeat(26)}g=` });
    expect(() => alpineSet(other.admitted, other.expected)).toThrow(/is not the record agreed/);
    const hash = world({ datahash: '0'.repeat(64) });
    expect(() => alpineSet(hash.admitted, hash.expected)).toThrow(/busybox-static does not carry its agreed data hash/);
    expect(() => alpineSet(new Map(), expected)).toThrow(/input alpine-key was not admitted/);
});
