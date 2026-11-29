import { createHash } from 'node:crypto';
import { readAdmitted, type AdmittedInput } from './admit-inputs';
import { verifyApkIndex, type ApkIndex } from './apk-index';
import { verifyApkPackage, type ApkPackage } from './apk-package';
import type { ApkKey } from './apk-signature';
import { ALPINE_KEY, ALPINE_PACKAGES, type AlpinePackageInput } from './image-inputs';

/**
 * The agreed Alpine packages, each verified on the host against the signed index it is bound to
 * (#803). The key is the admitted file, which must also match its pinned SHA-512.
 */

export interface AlpineSet { readonly key: ApkKey; readonly packages: ReadonlyMap<string, ApkPackage> }
export interface AlpineExpectation { readonly key: { readonly name: string; readonly sha512: string }; readonly packages: readonly AlpinePackageInput[] }

export function alpineSet(admitted: ReadonlyMap<string, AdmittedInput>, expected: AlpineExpectation = { key: ALPINE_KEY, packages: ALPINE_PACKAGES }): AlpineSet {
    const take = (role: string) => {
        const item = admitted.get(role);
        if (!item) throw new Error(`input ${role} was not admitted`);
        return readAdmitted(item.path, item.input);
    };
    const pem = take('alpine-key').toString('utf8');
    if (createHash('sha512').update(pem, 'utf8').digest('hex') !== expected.key.sha512) throw new Error('the Alpine key does not match its pinned SHA-512');
    const key: ApkKey = Object.freeze({ name: expected.key.name, pem, sha512: expected.key.sha512 });
    const indexes: Record<string, ApkIndex> = {};
    for (const repo of ['main', 'community'] as const) {
        const role = `alpine-index-${repo}`;
        indexes[repo] = verifyApkIndex(take(role), [key], { sha256: admitted.get(role)!.input.sha256 });
    }
    const packages = new Map<string, ApkPackage>();
    for (const item of expected.packages) {
        const record = indexes[item.repo].records.get(item.name)?.find(entry => entry.version === item.version);
        if (!record || record.checksum !== item.checksum) throw new Error(`${item.name} ${item.version} is not the record agreed in the ${item.repo} index`);
        const verified = verifyApkPackage(take(item.role), record, [key]);
        if (verified.datahash !== item.datahash) throw new Error(`${item.name} does not carry its agreed data hash`);
        packages.set(item.name, verified);
    }
    return Object.freeze({ key, packages });
}
