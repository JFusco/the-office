import { createHash } from 'node:crypto';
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

/** Read one physical, single-link file and verify that its name and bytes stayed bound to the same descriptor. */
function readProtected<T>(path: string, limit: number, consume: (fd: number, size: number) => T): T {
    if (!lstatSync(path, { throwIfNoEntry: false })?.isFile() || realpathSync(path) !== path)
        return supplyWait('miss', 'A dependency artifact is missing or redirected');
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > limit)
            return supplyWait('integrity', 'A dependency file is linked, non-regular or outside its size bound');
        const result = consume(fd, stat.size);
        const end = fstatSync(fd);
        const named = lstatSync(path, { throwIfNoEntry: false });
        if (readSync(fd, Buffer.alloc(1), 0, 1, null) || end.size !== stat.size || end.ctimeMs !== stat.ctimeMs ||
            end.mtimeMs !== stat.mtimeMs || end.nlink !== 1 || named?.dev !== stat.dev || named.ino !== stat.ino ||
            realpathSync(path) !== path)
            return supplyWait('integrity', 'A dependency file changed during read-back');
        return result;
    } finally { closeSync(fd); }
}

export function protectedBytes(path: string, limit: number): Buffer {
    return readProtected(path, limit, (fd, size) => {
        const bytes = Buffer.alloc(size);
        let offset = 0;
        while (offset < bytes.length) {
            const length = readSync(fd, bytes, offset, bytes.length - offset, null);
            if (!length) return supplyWait('integrity', 'A dependency file changed size during read-back');
            offset += length;
        }
        return bytes;
    });
}

/** Hash large pinned binaries without allocating a buffer the size of the binary. */
export function protectedFileDigest(path: string, limit: number): string {
    return readProtected(path, limit, (fd, size) => {
        const hash = createHash('sha256');
        const chunk = Buffer.allocUnsafe(Math.min(size, 64 * 1024));
        let remaining = size;
        while (remaining > 0) {
            const count = readSync(fd, chunk, 0, Math.min(chunk.length, remaining), null);
            if (!count) return supplyWait('integrity', 'A dependency file changed size during read-back');
            hash.update(chunk.subarray(0, count));
            remaining -= count;
        }
        return hash.digest('hex');
    });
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
