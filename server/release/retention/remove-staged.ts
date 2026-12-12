import { closeSync, fsyncSync, lstatSync, openSync, rmdirSync, unlinkSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { INVENTORY_FILE } from '../backup-stores';
import { measureFile, recoveryFile } from '../restore-files';
import { restoreInventory } from '../restore-inventory';
import { deploymentName, readInventory, readManifestBytes } from './read-inventory';
import type { RotationLock } from './rotation-lock';
import type { VerifiedSet } from './review';

type CopyProof = Pick<VerifiedSet, 'operation' | 'inventorySha256'>;

function localInventory(root: string, directory: string, target: CopyProof) {
    if (!lstatSync(dirname(directory)).isDirectory()) throw Error('Unsafe backup directory');
    const bytes = readManifestBytes(directory, target.operation);
    const listed = readInventory(root, directory, target.operation, bytes);
    if (listed.inventorySha256 !== target.inventorySha256 || !listed.local || listed.gaps !== 0)
        throw Error('Changed backup inventory');
    return { bytes, listed };
}

function identify(root: string, path: string) {
    const file = recoveryFile(root, path);
    const { dev, ino, nlink, size, mtimeNs, ctimeNs } = lstatSync(file, { bigint: true });
    if (nlink !== 1n) throw Error('Linked backup material');
    return [dev, ino, size, mtimeNs, ctimeNs].join('/');
}

/** Verify only the files in this copy. Recovery remains possible when external evidence is unavailable. */
export function verifyLocalCopy(root: string, directory: string, target: CopyProof) {
    const { bytes, listed } = localInventory(root, directory, target);
    const gaps: string[] = [];
    const inventory = restoreInventory(bytes, directory, gaps);
    if (gaps.length) throw Error('Backup inventory has recovery gaps');
    const files = [
        ...inventory.databases.map(db => ({ file: db.file, bytes: db.bytes, sha256: db.sha256 })),
        ...inventory.dependencies.flatMap(dep => dep.copy ? [{ file: dep.copy, bytes: dep.bytes, sha256: dep.sha256 }] : []),
        { file: INVENTORY_FILE, bytes: bytes.length, sha256: listed.inventorySha256 },
    ];
    const verified = files.map(entry => {
        const file = recoveryFile(directory, entry.file), path = relative(root, file), identity = identify(root, path);
        if (measureFile(file, false, entry.bytes).sha256 !== entry.sha256 || identify(root, path) !== identity)
            throw Error('Changed backup bytes');
        return { path, file, identity };
    });
    const checkIdentity = ({ path, identity }: typeof verified[number]) => {
        if (identify(root, path) !== identity) throw Error('Backup file changed after verification');
    };
    const checkTree = () => {
        const current = localInventory(root, directory, target);
        verified.forEach(checkIdentity);
        return current.listed.deployed;
    };
    return { verified, deployed: listed.deployed, checkIdentity, checkTree };
}

export function syncDirectory(path: string) {
    const fd = openSync(path, 'r');
    try { fsyncSync(fd); } finally { closeSync(fd); }
}

/** Never recursively delete a tree. Every file must have a proof and still be the exact regular file checked. */
export function removeStaged(root: string, target: VerifiedSet, lock: RotationLock, authorize: () => void, beforeFirstUnlink?: () => void) {
    root = resolve(root);
    lock.check(root);
    if (!deploymentName.test(target.operation)) throw Error('Invalid rotation target');
    const directory = join(root, 'backup-rotation', target.operation);
    const { verified, deployed, checkIdentity, checkTree } = verifyLocalCopy(root, directory, target);
    if (!deployed) throw Error('Changed staged deployment');
    const directories = new Set([directory]);
    for (const { file } of verified) {
        for (let parent = dirname(file); parent !== directory; parent = dirname(parent)) directories.add(parent);
    }
    authorize();
    if (!checkTree()) throw Error('Changed staged deployment');
    for (const [index, entry] of verified.entries()) {
        lock.check(root);
        checkIdentity(entry);
        if (index === 0) beforeFirstUnlink?.();
        unlinkSync(entry.file);
    }
    for (const path of [...directories].sort((a, b) => b.length - a.length)) {
        lock.check(root);
        syncDirectory(path);
        rmdirSync(path);
    }
    syncDirectory(dirname(directory));
}
