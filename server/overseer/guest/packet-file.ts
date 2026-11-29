import { createHash } from 'node:crypto';
import { closeSync, constants, fchmodSync, fstatSync, fsyncSync, openSync, readSync, writeSync, type Stats } from 'node:fs';
import { resolve } from 'node:path';
import { readOwnedFile, type ReadFiles } from '../provider-auth/sign-in-paths';
import { assertOwnedDirectory, checkRunDirectories, preflightRoot, runnerUid, type DirectoryFacts, type RunDirectories } from '../run-directories';
import type { ValidatedRunnerPaths } from '../runner-root';
import { PACKET_LIMITS, type PacketImage } from './packet-image';

/**
 * A reader's packet image, written once into its own run folder (#789). The folder layout is bound to
 * the reservation first; the file is created exclusively, without following a link, at 0400, then read
 * back through the runner's bounded reader from the same file and checked by digest. Once the file is
 * created, any failure spends the allocation: the file stays and a fresh allocation is needed. Only the
 * receipt this returns qualifies a packet for hand-off.
 */

export const packetImagePath = (run: RunDirectories) => resolve(run.root, 'packet.img');

export interface PacketFileFacts extends DirectoryFacts {
    /** The read-back's file calls; tests present a substituted descriptor or changed bytes. */
    readFiles?: ReadFiles;
    /** The write call; tests present short writes and a failure part way. */
    write?: typeof writeSync;
    /** The writer's close call; tests present a close that fails. */
    close?: typeof closeSync;
}
export interface PacketReceipt { readonly path: string; readonly sha256: string; readonly size: number }

const NODE_READ_FILES: ReadFiles = { open: openSync, fstat: fstatSync, read: readSync, close: closeSync };

export function writePacketImage(paths: ValidatedRunnerPaths, run: RunDirectories, image: PacketImage, facts: PacketFileFacts = {}): PacketReceipt {
    const bytes = image.bytes, expected = image.sha256;
    if (!(bytes instanceof Uint8Array)) throw new Error('The packet image must be bytes');
    const size = bytes.byteLength;
    if (size > PACKET_LIMITS.imageMaxBytes) throw new Error(`The packet image is ${size} bytes, over the ${PACKET_LIMITS.imageMaxBytes}-byte cap; refusing to write it`);
    const uid = runnerUid(facts);
    preflightRoot(paths);
    assertOwnedDirectory(paths.root, uid, 'not-writable');
    checkRunDirectories(paths, run, facts);
    const path = packetImagePath(run);

    const fd = openSync(path, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o400);
    let receipt: PacketReceipt | undefined;
    try {
        fchmodSync(fd, 0o400);
        const write = facts.write ?? writeSync;
        let written = 0;
        while (written < size) {
            const count = write(fd, bytes, written, size - written);
            if (!Number.isSafeInteger(count) || count <= 0) throw new Error('a write made no progress');
            written += count;
        }
        fsyncSync(fd);
        const held = fstatSync(fd);
        // The read-back must come from the very file this descriptor wrote.
        const base = facts.readFiles ?? NODE_READ_FILES;
        let observed: Stats | null = null;
        const files: ReadFiles = { ...base, fstat: ((readFd: number) => { const stat = base.fstat(readFd) as Stats; observed = stat; return stat; }) as ReadFiles['fstat'] };
        const read = readOwnedFile(path, size, { uid, mode: 0o400, files });
        if (!read.ok) throw new Error(`read-back failed: ${read.reason}`);
        const seen = observed as Stats | null;
        if (!seen || seen.dev !== held.dev || seen.ino !== held.ino || seen.size !== size)
            throw new Error('the file as read back is not the file this packet was written to');
        if (read.bytes.length !== size) throw new Error(`read back ${read.bytes.length} bytes, not ${size}`);
        const digest = createHash('sha256').update(read.bytes).digest('hex');
        if (digest !== expected) throw new Error('the file does not hold the packet image it was given');
        receipt = Object.freeze({ path, sha256: digest, size: read.bytes.length });
    } catch (cause) {
        const reason = cause instanceof Error ? cause.message : 'unknown error';
        throw new Error(`${path}: ${reason}`, { cause });
    } finally {
        try { (facts.close ?? closeSync)(fd); }
        catch (cause) {
            // Keep the earlier failure if cleanup also fails.
            if (receipt) throw new Error(`Could not close ${path} after writing`, { cause });
        }
    }
    return receipt;
}
