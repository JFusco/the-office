import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, realpathSync, type Stats } from 'node:fs';
import { open } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

export type BoundedRead = { path: string; sha256: string; text: string } | { reason: 'missing' | 'symlink' | 'not-owned' | 'too-large' | 'unreadable' };
const FLAGS = constants.O_RDONLY | constants.O_NOFOLLOW;
const reasonOf = (error: unknown): 'missing' | 'symlink' | 'unreadable' => {
    const code = (error as NodeJS.ErrnoException)?.code;
    return code === 'ENOENT' ? 'missing' : code === 'ELOOP' ? 'symlink' : 'unreadable';
};
const done = (path: string, bytes: Buffer): BoundedRead => ({ path, sha256: createHash('sha256').update(bytes).digest('hex'), text: bytes.toString('utf8') });

/**
 * Reads a regular file through one descriptor opened with O_NOFOLLOW, so the checks and the
 * read see the same file (no swap to a symlink in between). At most `maxBytes` are read; a file
 * that is, or grows, larger is refused rather than read partially.
 */
export function readBoundedNoFollowSync(path: string, maxBytes: number, { singleLink = false }: { singleLink?: boolean } = {}): BoundedRead {
    let fd: number;
    try { fd = openSync(path, FLAGS | constants.O_NONBLOCK); } catch (error) { return { reason: reasonOf(error) }; }
    try {
        const stat = fstatSync(fd);
        // With `singleLink`, a file that another name also reaches is not the caller's own.
        if (!stat.isFile() || singleLink && stat.nlink !== 1) return { reason: 'not-owned' };
        const bytes = Buffer.alloc(maxBytes + 1);
        let total = 0, read: number;
        while (total <= maxBytes && (read = readSync(fd, bytes, total, maxBytes + 1 - total, total)) > 0) total += read;
        return total > maxBytes ? { reason: 'too-large' } : done(path, bytes.subarray(0, total));
    }
    catch (error) { return { reason: reasonOf(error) }; }
    finally { closeSync(fd); }
}

export type BoundedBytes = {
    bytes: Buffer;
    sha256: string;
    identity: { dev: number; ino: number; size: number; birthtimeMs: number; mtimeMs: number; ctimeMs: number };
} | { reason: 'missing' | 'symlink' | 'not-owned' | 'too-large' | 'unreadable' | 'changed' };

function byteIdentity(stat: Stats) {
    const { dev, ino, size, birthtimeMs, mtimeMs, ctimeMs } = stat;
    return { dev, ino, size, birthtimeMs, mtimeMs, ctimeMs };
}

/** Read and hash the same stable bytes, with a nonblocking open before checking the file type. */
export function readBoundedBytesNoFollowSync(path: string, maxBytes: number, expectedUid?: number): BoundedBytes {
    let fd: number;
    try { fd = openSync(path, FLAGS | constants.O_NONBLOCK); }
    catch (error) { return { reason: reasonOf(error) }; }
    try {
        const before = fstatSync(fd);
        if (!before.isFile() || before.nlink !== 1 || expectedUid !== undefined && before.uid !== expectedUid) return { reason: 'not-owned' };
        if (before.size > maxBytes) return { reason: 'too-large' };
        const bytes = Buffer.alloc(before.size);
        let total = 0;
        while (total < bytes.length) {
            const read = readSync(fd, bytes, total, bytes.length - total, total);
            if (!read) return { reason: 'changed' };
            total += read;
        }
        const after = fstatSync(fd), named = lstatSync(path), identity = byteIdentity(before);
        if (!named.isFile() || !isDeepStrictEqual(byteIdentity(after), identity) || !isDeepStrictEqual(byteIdentity(named), identity))
            return { reason: 'changed' };
        return { bytes, identity, sha256: createHash('sha256').update(bytes).digest('hex') };
    } catch { return { reason: 'unreadable' }; }
    finally { closeSync(fd); }
}

/** Async twin of readBoundedNoFollowSync for large files read off the event loop's critical path. */
export async function readBoundedNoFollow(path: string, maxBytes: number): Promise<BoundedRead> {
    let handle;
    try { handle = await open(path, FLAGS); } catch (error) { return { reason: reasonOf(error) }; }
    try {
        const stat = await handle.stat();
        if (!stat.isFile()) return { reason: 'not-owned' };
        if (stat.size > maxBytes) return { reason: 'too-large' };
        const bytes = Buffer.alloc(maxBytes + 1);
        let total = 0;
        for (;;) {
            const { bytesRead } = await handle.read(bytes, total, maxBytes + 1 - total, total);
            if (!bytesRead) break;
            total += bytesRead;
            if (total > maxBytes) return { reason: 'too-large' };
        }
        return done(path, bytes.subarray(0, total));
    }
    catch (error) { return { reason: reasonOf(error) }; }
    finally { await handle.close(); }
}

/**
 * Reads `<dataRoot>/sessions/<workId>/<name>` only when the session directories are real, owned,
 * non-symlinked entries; the file itself is read through readBoundedNoFollowSync. Returns a
 * reason instead of throwing so callers can record coverage gaps.
 */
export function readOwnedSessionArtifact(dataRoot: string, workId: string, name: string, maxBytes: number): BoundedRead {
    if (!/^[\w-]{1,80}$/.test(workId) || !/^[\w.-]{1,80}$/.test(name)) return { reason: 'not-owned' };
    try {
        const root = realpathSync(dataRoot);
        for (const dir of [resolve(root, 'sessions'), resolve(root, 'sessions', workId)]) {
            if (lstatSync(dir).isSymbolicLink()) return { reason: 'symlink' };
            if (!realpathSync(dir).startsWith(root + sep)) return { reason: 'not-owned' };
        }
    }
    catch (error) { return { reason: reasonOf(error) }; }
    return readBoundedNoFollowSync(resolve(dataRoot, 'sessions', workId, name), maxBytes);
}
