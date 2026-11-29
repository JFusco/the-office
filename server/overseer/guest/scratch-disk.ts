import { closeSync, constants, fchmodSync, fstatSync, fsyncSync, ftruncateSync, lstatSync, openSync, type Stats } from 'node:fs';
import { resolve } from 'node:path';
import { assertOwnedDirectory, checkRunDirectories, preflightRoot, runnerUid, type DirectoryFacts, type RunDirectories } from '../run-directories';
import type { ValidatedRunnerPaths } from '../runner-root';

/**
 * A guest's disposable scratch disk (#794): `run.root/scratch.img`, a sparse raw file of one fixed
 * length, created exclusively for the run's allocation. Creating it spends the allocation. A failure
 * after creation leaves the file in place, so no later attempt can use this run. The receipt names the
 * file by device and inode, and `checkScratchDisk` rechecks those at hand-off.
 *
 * 256 MiB is provisional until slice 4 measures usable capacity with the selected image.
 */

export const SCRATCH_DISK_BYTES = 268_435_456;

export const scratchDiskPath = (run: RunDirectories) => resolve(run.root, 'scratch.img');

export interface ScratchReceipt { readonly path: string; readonly size: number; readonly dev: number; readonly ino: number }

export interface ScratchDiskFacts extends DirectoryFacts {
    /** The truncate call; tests present a failure part way. */
    truncate?: typeof ftruncateSync;
    /** The descriptor's close call; tests present a close that fails. */
    close?: typeof closeSync;
    /** The created file's stat; tests present a foreign owner. */
    fstat?: typeof fstatSync;
}

export interface ScratchHandoffFacts extends DirectoryFacts {
    /** The hand-off's stat of the path; tests present a foreign owner. */
    lstat?: typeof lstatSync;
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
        fsyncSync(fd);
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
    let stat: Stats;
    try { stat = (facts.lstat ?? lstatSync)(path); }
    catch (cause) { throw new Error(`${path}: the scratch disk is gone`, { cause }); }
    const fault = scratchFault(stat, uid);
    if (fault) throw new Error(`${path}: the scratch disk ${fault}`);
    if (stat.dev !== receipt.dev || stat.ino !== receipt.ino) throw new Error(`${path}: the scratch disk is not the file this run created`);
}

function scratchFault(stat: Stats, uid: number): string | null {
    if (!stat.isFile()) return 'is not a regular file';
    if (stat.nlink !== 1) return `has ${stat.nlink} links, not 1`;
    if (stat.uid !== uid) return `is owned by uid ${stat.uid}, not the runner`;
    if ((stat.mode & 0o7777) !== MODE) return `has mode ${(stat.mode & 0o7777).toString(8)}, not 600`;
    if (stat.size !== SCRATCH_DISK_BYTES) return `is ${stat.size} bytes, not ${SCRATCH_DISK_BYTES}`;
    return null;
}
