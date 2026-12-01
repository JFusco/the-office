import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, readdirSync, realpathSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { dependencyPath } from './dependency-inputs';
import { dependencyHash, supplyWait } from './dependency-policy';

export const containedBy = (root: string, path: string) => {
    const tail = relative(root, path);
    return tail === '' || (tail !== '..' && !tail.startsWith(`..${sep}`) && !isAbsolute(tail));
};
export const pathsDisjoint = (a: string, b: string) => !containedBy(a, b) && !containedBy(b, a);

export function plainDirectory(path: string) {
    if (!lstatSync(path, { throwIfNoEntry: false })?.isDirectory() || realpathSync(path) !== path)
        return supplyWait('integrity', 'A dependency directory is missing, redirected or not physical');
    return path;
}

export function privateDirectory(path: string) {
    plainDirectory(path);
    if (lstatSync(path).mode & 0o077) return supplyWait('integrity', 'A dependency directory is not private');
    return path;
}

/** Read only a physical regular file with a bounded length and no alternate link. */
export function protectedBytes(path: string, limit: number): Buffer {
    if (!lstatSync(path, { throwIfNoEntry: false })?.isFile() || realpathSync(path) !== path)
        return supplyWait('miss', 'A dependency artifact is missing or redirected');
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > limit)
            return supplyWait('integrity', 'A dependency file is linked, non-regular or outside its size bound');
        const bytes = Buffer.alloc(stat.size);
        let offset = 0;
        while (offset < bytes.length) {
            const length = readSync(fd, bytes, offset, bytes.length - offset, null);
            if (!length) return supplyWait('integrity', 'A dependency file changed size during read-back');
            offset += length;
        }
        if (readSync(fd, Buffer.alloc(1), 0, 1, null) || fstatSync(fd).mtimeMs !== stat.mtimeMs)
            return supplyWait('integrity', 'A dependency file changed during read-back');
        return bytes;
    } finally { closeSync(fd); }
}

export interface FileDigest { path: string; sha256: string }

export function inventory(root: string, maxFile: number): FileDigest[] {
    plainDirectory(root);
    const files: FileDigest[] = [];
    function walk(dir: string) {
        for (const name of readdirSync(dir).sort()) {
            const path = resolve(dir, name), key = relative(root, path);
            if (!dependencyPath(key)) return supplyWait('integrity', 'Unsupported dependency inventory path');
            const item = lstatSync(path);
            if (item.isDirectory()) { plainDirectory(path); walk(path); }
            else files.push({ path: key, sha256: dependencyHash(protectedBytes(path, maxFile)) });
        }
    }
    walk(root);
    return files.sort((a, b) => a.path.localeCompare(b.path));
}
