import { closeSync, constants, fchmodSync, fstatSync, fsyncSync, ftruncateSync, openSync, readSync, writeSync, type Stats } from 'node:fs';
import { resolve } from 'node:path';
import { assertOwnedDirectory, checkRunDirectories, preflightRoot, RUN_ID, runnerUid, type DirectoryFacts, type RunDirectories } from '../run-directories';
import type { ValidatedRunnerPaths } from '../runner-root';

/**
 * A guest's disposable scratch disk (#794): `run.root/scratch.img`, a sparse raw file of one fixed
 * length, created exclusively for the run's allocation. Creating it spends the allocation. A failure
 * after creation leaves the file in place, so no later attempt can use this run. The receipt names the
 * file by device and inode, and `checkScratchDisk` rechecks those at hand-off.
 *
 * Its first sector is the guest's trusted per-run input (#803): `overseer-scratch 1 <run.id>\n`,
 * zero-padded to 512 bytes, written, synced and read back at creation, and checked again at hand-off.
 * The guest's PID 1 reads it before formatting the disk, so the reader never sees it, and the packet
 * stays independent of the reservation.
 *
 * 256 MiB held the synthetic workload with the largest packet. Provider working sets are measured in
 * qualification.
 */

export const SCRATCH_DISK_BYTES = 268_435_456;

export const scratchDiskPath = (run: RunDirectories) => resolve(run.root, 'scratch.img');

export const SCRATCH_HEADER_BYTES = 512;

/** The run header sector for one allocation. */
export function scratchHeader(runId: string): Buffer {
    if (typeof runId !== 'string' || !RUN_ID.test(runId)) throw new Error('A scratch header needs an allocated run ID');
    const sector = Buffer.alloc(SCRATCH_HEADER_BYTES);
    sector.write(`overseer-scratch 1 ${runId}\n`, 0, 'ascii');
    return sector;
}

export interface ScratchReceipt { readonly path: string; readonly size: number; readonly dev: number; readonly ino: number }

export interface ScratchDiskFacts extends DirectoryFacts {
    /** The truncate call; tests present a failure part way. */
    truncate?: typeof ftruncateSync;
    /** The descriptor's close call; tests present a close that fails. */
    close?: typeof closeSync;
    /** The created file's stat; tests present a foreign owner. */
    fstat?: typeof fstatSync;
    /** The header write; tests present short writes and a failure. */
    write?: typeof writeSync;
    /** The header read-back; tests present short reads and changed bytes. */
    read?: typeof readSync;
}

export interface ScratchHandoffFacts extends DirectoryFacts {
    /** The hand-off's stat of the held descriptor; tests present a foreign owner. */
    fstat?: typeof fstatSync;
    /** The hand-off's sector read; tests present short reads and changed bytes. */
    read?: typeof readSync;
}

const MODE = 0o600;

export function createScratchDisk(paths: ValidatedRunnerPaths, run: RunDirectories, facts: ScratchDiskFacts = {}): ScratchReceipt {
    const uid = runnerUid(facts);
    preflightRoot(paths);
    assertOwnedDirectory(paths.root, uid, 'not-writable');
    checkRunDirectories(paths, run, facts);
    const path = scratchDiskPath(run);

    const fd = openSync(path, constants.O_RDWR | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, MODE);
    let receipt: ScratchReceipt | undefined;
    try {
        fchmodSync(fd, MODE);
        (facts.truncate ?? ftruncateSync)(fd, SCRATCH_DISK_BYTES);
        const header = scratchHeader(run.id);
        writeSector(fd, header, facts.write ?? writeSync);
        fsyncSync(fd);
        if (!readSector(fd, facts.read ?? readSync).equals(header)) throw new Error('the run header did not read back as written');
        const stat = (facts.fstat ?? fstatSync)(fd);
        const fault = scratchFault(stat, uid);
        if (fault) throw new Error(`the scratch disk as created ${fault}`);
        receipt = Object.freeze({ path, size: stat.size, dev: stat.dev, ino: stat.ino });
    } catch (cause) {
        const reason = cause instanceof Error ? cause.message : 'unknown error';
        throw new Error(`${path}: ${reason}`, { cause });
    } finally {
        try { (facts.close ?? closeSync)(fd); }
        catch (cause) {
            // Keep the earlier failure if cleanup also fails.
            if (receipt) throw new Error(`Could not close ${path} after creating it`, { cause });
        }
    }
    return receipt;
}

/**
 * At hand-off: the run folders are still the trusted layout, and the scratch path is still the very
 * file the receipt names, unchanged. A same-size substitute is a different inode and is refused.
 */
export function checkScratchDisk(paths: ValidatedRunnerPaths, run: RunDirectories, receipt: ScratchReceipt, facts: ScratchHandoffFacts = {}): void {
    const uid = runnerUid(facts);
    preflightRoot(paths);
    assertOwnedDirectory(paths.root, uid, 'not-writable');
    checkRunDirectories(paths, run, facts);
    const path = scratchDiskPath(run);
    if (receipt.path !== path) throw new Error(`The scratch receipt names ${receipt.path}, not this run's ${path}`);
    let fd: number;
    try { fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK); }
    catch (cause) {
        const gone = (cause as NodeJS.ErrnoException)?.code === 'ENOENT';
        throw new Error(`${path}: the scratch disk ${gone ? 'is gone' : 'cannot be opened safely'}`, { cause });
    }
    try {
        const stat = (facts.fstat ?? fstatSync)(fd);
        const fault = scratchFault(stat, uid);
        if (fault) throw new Error(`${path}: the scratch disk ${fault}`);
        if (stat.dev !== receipt.dev || stat.ino !== receipt.ino) throw new Error(`${path}: the scratch disk is not the file this run created`);
        let sector: Buffer;
        try { sector = readSector(fd, facts.read ?? readSync); }
        catch (cause) { throw new Error(`${path}: ${(cause as Error).message}`, { cause }); }
        if (!sector.equals(scratchHeader(run.id))) throw new Error(`${path}: the scratch disk's run header is not this run's`);
    } finally {
        closeSync(fd);
    }
}

/** Writes the whole sector at offset 0, completing short writes; a write that makes no progress is refused. */
function writeSector(fd: number, sector: Buffer, write: typeof writeSync): void {
    let written = 0;
    while (written < sector.length) {
        const count = write(fd, sector, written, sector.length - written, written);
        if (!Number.isSafeInteger(count) || count <= 0) throw new Error('a header write made no progress');
        written += count;
    }
}

/** Reads the whole sector at offset 0, completing short reads; an early end of file is refused. */
function readSector(fd: number, read: typeof readSync): Buffer {
    const sector = Buffer.alloc(SCRATCH_HEADER_BYTES);
    let filled = 0;
    while (filled < sector.length) {
        const count = read(fd, sector, filled, sector.length - filled, filled);
        if (!Number.isSafeInteger(count) || count <= 0) throw new Error('the run header could not be read in full');
        filled += count;
    }
    return sector;
}

function scratchFault(stat: Stats, uid: number): string | null {
    if (!stat.isFile()) return 'is not a regular file';
    if (stat.nlink !== 1) return `has ${stat.nlink} links, not 1`;
    if (stat.uid !== uid) return `is owned by uid ${stat.uid}, not the runner`;
    if ((stat.mode & 0o7777) !== MODE) return `has mode ${(stat.mode & 0o7777).toString(8)}, not 600`;
    if (stat.size !== SCRATCH_DISK_BYTES) return `is ${stat.size} bytes, not ${SCRATCH_DISK_BYTES}`;
    return null;
}
