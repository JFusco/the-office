import { createHash } from 'node:crypto';
import { lstatSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import type { LockedDependency } from './dependency-inputs';
import { dependencyHash, hashFields, supplyWait } from './dependency-policy';
import { readPnpmIndexRecord, type PnpmIndexedFile } from './pnpm-index-record';
import { verifyPnpmManifestBinding } from './pnpm-manifest-binding';
import { plainDirectory, protectedBytes } from './protected-files';

export const pnpmIndexLimit = 128 * 1024 * 1024;
const casFileLimit = 64 * 1024 * 1024;

const contentId = (binding: PnpmIndexedFile) => `${binding.digest}${binding.mode & 0o111 ? '-exec' : ''}`;
export type PnpmArchiveInventory = ReadonlyMap<string, ReadonlyMap<string, PnpmIndexedFile>>;

export function inspectPnpmStore(root: string, packages: readonly LockedDependency[], archives?: PnpmArchiveInventory) {
    plainDirectory(root);
    if (readdirSync(root).join(',') !== 'v11') return supplyWait('integrity', 'Unexpected pnpm store version or contents');
    const version = plainDirectory(resolve(root, 'v11'));
    if (readdirSync(version).sort().join(',') !== 'files,index.db')
        return supplyWait('integrity', 'Unexpected pnpm sidecar, project registration or fallback index');
    const indexPath = resolve(version, 'index.db');
    const indexDigest = dependencyHash(protectedBytes(indexPath, pnpmIndexLimit));
    const url = pathToFileURL(indexPath);
    url.searchParams.set('mode', 'ro');
    url.searchParams.set('immutable', '1');
    let rows: { key: string; data: Uint8Array }[];
    try {
        const db = new DatabaseSync(url.href, { readOnly: true });
        try {
            const check = db.prepare('PRAGMA quick_check').all();
            if (check.length !== 1 || check[0].quick_check !== 'ok')
                return supplyWait('integrity', 'The pnpm SQLite index failed its integrity check');
            rows = db.prepare('SELECT key, data FROM package_index ORDER BY key').all() as typeof rows;
        } finally { db.close(); }
    } catch { return supplyWait('integrity', 'The pinned pnpm SQLite index is unreadable'); }
    const keys = packages.map(pkg => `${pkg.integrity}\t${pkg.key}`).sort();
    if (hashFields(rows.map(row => row.key).sort()) !== hashFields(keys) ||
        rows.some(row => !(row.data instanceof Uint8Array) || !row.data.length))
        return supplyWait('integrity', 'The pnpm index inventory differs from the compatible frozen lock entries');
    if (dependencyHash(protectedBytes(indexPath, pnpmIndexLimit)) !== indexDigest)
        return supplyWait('integrity', 'The pnpm index changed during read-back');
    const cas = plainDirectory(resolve(version, 'files')), content = [];
    const byKey = new Map(packages.map(pkg => [`${pkg.integrity}\t${pkg.key}`, pkg]));
    const referenced = new Map<string, number>();
    for (const row of rows) {
        const pkg = byKey.get(row.key)!;
        const { manifest, requiresBuild, files } = readPnpmIndexRecord(row.data);
        const wanted = archives?.get(pkg.key);
        if (archives && (!wanted || files.size !== wanted.size || [...files].some(([path, file]) => {
            const fromTar = wanted.get(path);
            return !fromTar || file.digest !== fromTar.digest || file.mode !== fromTar.mode || file.size !== fromTar.size;
        }))) return supplyWait('integrity', 'The pinned pnpm file index differs from the authenticated package archive');
        for (const file of files.values()) {
            const key = contentId(file), previous = referenced.get(key);
            if (previous !== undefined && previous !== file.size)
                return supplyWait('integrity', 'Pnpm indexed conflicting sizes for the same addressed content');
            referenced.set(key, file.size);
        }
        const packageJson = files.get('package.json');
        // Stock pnpm uses the executable CAS variant for some regular JSON files.
        // Use that address for read-back. Nothing executes the manifest.
        if (!packageJson)
            return supplyWait('integrity', 'The frozen pnpm index lacks a regular package manifest');
        const key = contentId(packageJson), bytes = protectedBytes(resolve(cas, key.slice(0, 2), key.slice(2)), 4 * 1024 * 1024);
        if (bytes.length !== packageJson.size || createHash('sha512').update(bytes).digest('hex') !== packageJson.digest)
            return supplyWait('integrity', 'The frozen pnpm manifest differs from its addressed bytes');
        verifyPnpmManifestBinding(pkg, bytes, manifest, files, requiresBuild);
    }
    for (const prefix of readdirSync(cas).sort()) {
        if (!/^[a-f0-9]{2}$/.test(prefix)) return supplyWait('integrity', 'Unexpected pnpm content bucket');
        const bucket = plainDirectory(resolve(cas, prefix));
        for (const name of readdirSync(bucket).sort()) {
            const expected = /^([a-f0-9]{126})(-exec)?$/.exec(name);
            if (!expected) return supplyWait('integrity', 'Unexpected pnpm content path');
            const path = resolve(bucket, name), bytes = protectedBytes(path, casFileLimit);
            const digest = createHash('sha512').update(bytes).digest('hex');
            const executable = Boolean(expected[2]), key = prefix + name;
            if (digest !== prefix + expected[1] || referenced.get(key) !== bytes.length || Boolean(lstatSync(path).mode & 0o111) !== executable)
                return supplyWait('integrity', 'Pnpm content differs from its exact indexed digest, size or executable mode');
            referenced.delete(key);
            content.push([digest, executable, bytes.length]);
        }
    }
    if (referenced.size) return supplyWait('miss', 'Pnpm index references missing package payload');
    return { indexDigest, indexRowsDigest: hashFields(rows.map(row => [row.key, dependencyHash(row.data)])),
        contentDigest: hashFields(content) };
}
