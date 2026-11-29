import { createHash } from 'node:crypto';

/**
 * A deterministic `newc` (SVR4, no CRC) archive (#803): the builder guest's bootstrap initramfs and its
 * data pack of agreed inputs. The bytes are determined by the entries alone:
 * - entries are sorted by path bytes, so every directory precedes what it holds;
 * - owner and group 0, mtime 0, inode numbers 1, 2, 3 … in that order;
 * - links 2 for directories and 1 otherwise;
 * - each header and name, and each body, padded to four bytes;
 * - the standard `TRAILER!!!`.
 *
 * Only directories, regular files and symlinks exist. Paths are relative, normalized and free of NUL,
 * and every parent must appear as a directory. Set-ID bits are refused.
 */

export type CpioEntry =
    | { readonly type: 'directory'; readonly path: string; readonly mode: number }
    | { readonly type: 'file'; readonly path: string; readonly mode: number; readonly bytes: Uint8Array }
    | { readonly type: 'symlink'; readonly path: string; readonly target: string };

export interface CpioArchive { readonly bytes: Uint8Array; readonly sha256: string; readonly entries: number }

export const CPIO_LIMITS = Object.freeze({ archiveMaxBytes: 1_073_741_824, pathMaxBytes: 4095 });

export class CpioError extends Error {
    constructor(readonly at: string, readonly reason: string) {
        super(`${at} ${reason}`);
        this.name = 'CpioError';
    }
}

const fault = (at: string, reason: string): never => { throw new CpioError(at, reason); };
const TYPE_BITS = { directory: 0o040000, file: 0o100000, symlink: 0o120000 } as const;
const TRAILER = 'TRAILER!!!';

function checkedPath(path: unknown, at: string): string {
    if (typeof path !== 'string' || path === '' || path.includes('\0')) return fault(at, 'must be a non-empty path without NUL');
    if (Buffer.byteLength(path, 'utf8') > CPIO_LIMITS.pathMaxBytes) return fault(at, `is over ${CPIO_LIMITS.pathMaxBytes} bytes`);
    const parts = path.split('/');
    if (parts.some(part => part === '' || part === '.' || part === '..')) return fault(at, 'must be relative and normalized');
    if (path === TRAILER) return fault(at, 'is the trailer name');
    return path;
}

function checkedMode(mode: unknown, at: string): number {
    if (!Number.isSafeInteger(mode) || (mode as number) < 0 || (mode as number) > 0o1777) return fault(at, 'must be permission bits from 0 to 1777, with no set-ID bit');
    return mode as number;
}

const hex8 = (value: number) => value.toString(16).padStart(8, '0');
const pad4 = (length: number) => (4 - (length % 4)) % 4;

function header(ino: number, mode: number, nlink: number, size: number, nameSize: number): Buffer {
    // magic, ino, mode, uid, gid, nlink, mtime, filesize, devmajor, devminor, rdevmajor, rdevminor, namesize, check
    const fields = [ino, mode, 0, 0, nlink, 0, size, 0, 0, 0, 0, nameSize, 0];
    return Buffer.from(`070701${fields.map(hex8).join('')}`, 'ascii');
}

function member(ino: number, mode: number, nlink: number, name: string, body: Uint8Array): Buffer[] {
    const nameBytes = Buffer.from(`${name}\0`, 'utf8');
    const head = header(ino, mode, nlink, body.byteLength, nameBytes.length);
    return [head, nameBytes, Buffer.alloc(pad4(head.length + nameBytes.length)), Buffer.from(body.buffer, body.byteOffset, body.byteLength), Buffer.alloc(pad4(body.byteLength))];
}

/** The archive for exactly these entries, in canonical order, optionally padded to a whole number of `alignTo`-byte blocks. */
export function cpioNewc(entries: readonly CpioEntry[], options: { alignTo?: number; maxBytes?: number } = {}): CpioArchive {
    if (!Array.isArray(entries)) fault('entries', 'must be an array');
    const alignTo = options.alignTo ?? 4;
    if (!Number.isSafeInteger(alignTo) || alignTo < 4 || alignTo % 4 !== 0) fault('alignTo', 'must be a positive multiple of 4');
    const maxBytes = options.maxBytes ?? CPIO_LIMITS.archiveMaxBytes;
    if (!Number.isSafeInteger(maxBytes) || maxBytes < 1 || maxBytes > CPIO_LIMITS.archiveMaxBytes) fault('maxBytes', `must be from 1 to ${CPIO_LIMITS.archiveMaxBytes}`);
    const byPath = new Map<string, CpioEntry>();
    entries.forEach((entry, index) => {
        const at = `entries[${index}]`;
        if (typeof entry !== 'object' || entry === null) fault(at, 'must be an entry');
        const path = checkedPath(entry.path, `${at}.path`);
        if (byPath.has(path)) fault(`${at}.path`, `repeats ${path}`);
        if (entry.type === 'directory' || entry.type === 'file') checkedMode(entry.mode, `${at}.mode`);
        if (entry.type === 'file' && !(entry.bytes instanceof Uint8Array)) fault(`${at}.bytes`, 'must be bytes');
        if (entry.type === 'symlink' && (typeof entry.target !== 'string' || entry.target === '' || entry.target.includes('\0'))) fault(`${at}.target`, 'must be a non-empty target without NUL');
        if (entry.type !== 'directory' && entry.type !== 'file' && entry.type !== 'symlink') fault(`${at}.type`, 'must be directory, file or symlink');
        byPath.set(path, entry);
    });
    for (const path of byPath.keys()) {
        const slash = path.lastIndexOf('/');
        if (slash < 0) continue;
        const parent = byPath.get(path.slice(0, slash));
        if (parent?.type !== 'directory') fault(path, 'has no parent directory entry');
    }
    const ordered = [...byPath.keys()].sort((a, b) => Buffer.compare(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8')));
    const parts: Buffer[] = [];
    let total = 0;
    const push = (chunks: Buffer[]) => {
        for (const chunk of chunks) total += chunk.length;
        if (total > maxBytes) fault('entries', `make an archive over ${maxBytes} bytes`);
        parts.push(...chunks);
    };
    ordered.forEach((path, index) => {
        const entry = byPath.get(path)!;
        const ino = index + 1;
        if (entry.type === 'directory') push(member(ino, TYPE_BITS.directory | entry.mode, 2, path, new Uint8Array()));
        else if (entry.type === 'file') push(member(ino, TYPE_BITS.file | entry.mode, 1, path, entry.bytes));
        else push(member(ino, TYPE_BITS.symlink | 0o777, 1, path, Buffer.from(entry.target, 'utf8')));
    });
    push(member(0, 0, 1, TRAILER, new Uint8Array()));
    const tail = (alignTo - (total % alignTo)) % alignTo;
    if (tail) push([Buffer.alloc(tail)]);
    const bytes = new Uint8Array(Buffer.concat(parts, total));
    return Object.freeze({ bytes, sha256: createHash('sha256').update(bytes).digest('hex'), entries: ordered.length });
}
