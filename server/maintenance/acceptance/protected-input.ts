import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

/** The operator owns these local inputs. Workers must be confined away from this entire tree. */
export function protectedInput(dataRoot: string, parts: string[], expectedDigest?: string): Buffer {
    if (parts.some(part => !/^[A-Za-z0-9._-]+$/.test(part) || part === '.' || part === '..'))
        throw new Error('Invalid maintenance qualification input name');
    const root = realpathSync(dataRoot), path = resolve(root, 'maintenance-v2', ...parts);
    for (let dir = dirname(path); dir !== root; dir = dirname(dir)) {
        const info = lstatSync(dir);
        if (realpathSync(dir) !== dir || !info.isDirectory() || info.uid !== process.getuid?.() || (info.mode & 0o022))
            throw new Error('Maintenance qualification input has an untrusted parent');
    }
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const info = fstatSync(fd);
        if (!info.isFile() || info.nlink !== 1 || info.uid !== process.getuid?.() || (info.mode & 0o077) || info.size > 4 * 1024 * 1024)
            throw new Error('Maintenance qualification input is not a private, single-owner regular file');
        const bytes = readFileSync(fd);
        if (expectedDigest && createHash('sha256').update(bytes).digest('hex') !== expectedDigest)
            throw new Error('Maintenance qualification input digest changed');
        return bytes;
    } finally { closeSync(fd); }
}

export function enrollmentExists(dataRoot: string): boolean {
    const root = join(dataRoot, 'maintenance-v2');
    // A dangling symlink or malformed root is an invalid enrollment, never a v1 fallback.
    const dir = lstatSync(root, { throwIfNoEntry: false });
    if (!dir) return false;
    if (!dir.isDirectory()) throw new Error('Invalid maintenance enrollment directory');
    return !!lstatSync(join(root, 'enrollment.json'), { throwIfNoEntry: false });
}
