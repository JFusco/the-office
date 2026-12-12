import { lstatSync, rmdirSync, unlinkSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { INVENTORY_FILE } from '../backup-stores';
import { measureFile, recoveryFile } from '../restore-files';
import { restoreInventory } from '../restore-inventory';
import { deploymentName, fingerprint, readInventory, readManifestBytes } from './read-inventory';
import { syncDirectory } from './rotation-receipt';
import type { RotationLock } from './rotation-lock';
import type { VerifiedSet } from './review';

/** Never recursively delete a tree. Every file must have a proof and still be the exact regular file checked. */
export function removeStaged(root: string, target: VerifiedSet, lock: RotationLock, authorize: () => void) {
    root = resolve(root);
    lock.check(root);
    if (!deploymentName.test(target.operation)) throw Error('Invalid rotation target');
    const prefix = join('backup-rotation', target.operation);
    const directory = join(root, prefix);
    const bytes = readManifestBytes(directory, target.operation);
    const listed = readInventory(root, directory, target.operation, bytes);
    if (listed.inventorySha256 !== target.inventorySha256 || !listed.deployed || !listed.local || listed.gaps !== 0)
        throw Error('Changed staged inventory');
    const gaps: string[] = [];
    const inventory = restoreInventory(bytes, directory, gaps);
    if (gaps.length) throw Error('Staged inventory has recovery gaps');
    const files = [
        ...inventory.databases.map(db => ({ file: db.file, bytes: db.bytes, sha256: db.sha256 })),
        ...inventory.dependencies.flatMap(dep => dep.copy ? [{ file: dep.copy, bytes: dep.bytes, sha256: dep.sha256 }] : []),
        { file: INVENTORY_FILE, bytes: bytes.length, sha256: fingerprint(bytes) },
    ];
    const directories = new Set([directory]);
    const identify = (path: string) => {
        const file = recoveryFile(root, path);
        const { dev, ino, nlink, size, mtimeNs, ctimeNs } = lstatSync(file, { bigint: true });
        if (nlink !== 1n) throw Error('Linked backup material');
        return [dev, ino, size, mtimeNs, ctimeNs].join('/');
    };
    const verified = files.map(entry => {
        const file = recoveryFile(directory, entry.file), path = join(prefix, entry.file), identity = identify(path);
        if (measureFile(file, false, entry.bytes).sha256 !== entry.sha256) throw Error('Changed staged bytes');
        for (let parent = dirname(file); parent !== directory; parent = dirname(parent)) directories.add(parent);
        return { path, file, identity };
    });
    authorize();
    for (const { path, file, identity } of verified) {
        lock.check(root);
        if (identify(path) !== identity) throw Error('Staged file changed during removal');
        unlinkSync(file);
    }
    for (const path of [...directories].sort((a, b) => b.length - a.length)) {
        lock.check(root);
        syncDirectory(path);
        rmdirSync(path);
    }
    syncDirectory(dirname(directory));
}
