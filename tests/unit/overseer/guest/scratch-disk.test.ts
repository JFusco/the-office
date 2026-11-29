import { randomUUID } from 'node:crypto';
import { chmodSync, closeSync, existsSync, fstatSync, ftruncateSync, linkSync, lstatSync, mkdirSync, openSync, readSync, renameSync, symlinkSync, truncateSync, writeFileSync, writeSync, type Stats } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { createRunDirectories } from '../../../../server/overseer/run-directories';
import { validateRunnerRoot } from '../../../../server/overseer/runner-root';
import { checkScratchDisk, createScratchDisk, SCRATCH_DISK_BYTES, SCRATCH_HEADER_BYTES, scratchDiskPath, scratchHeader } from '../../../../server/overseer/guest/scratch-disk';
import { tempDir } from '../runner-world';

/** A stat with some fields replaced, keeping its methods. */
const restat = (stat: Stats, changes: Partial<Record<keyof Stats, unknown>>) => Object.assign(Object.create(Object.getPrototypeOf(stat)), stat, changes) as Stats;

function allocate() {
    const base = tempDir();
    const paths = validateRunnerRoot(join(base, 'runner'), {});
    return { base, paths, run: createRunDirectories(paths, randomUUID()) };
}

test('a scratch disk is one sparse, fixed-length, 0600 file, received by device and inode', () => {
    const { paths, run } = allocate();
    const receipt = createScratchDisk(paths, run);
    const stat = lstatSync(scratchDiskPath(run));
    expect(receipt).toEqual({ path: scratchDiskPath(run), size: SCRATCH_DISK_BYTES, dev: stat.dev, ino: stat.ino });
    expect(Object.isFrozen(receipt)).toBe(true);
    expect(stat.isFile()).toBe(true);
    expect(stat.size).toBe(SCRATCH_DISK_BYTES);
    expect(stat.mode & 0o7777).toBe(0o600);
    expect(stat.nlink).toBe(1);
    // Sparse: far fewer blocks are allocated than the logical length.
    expect(stat.blocks * 512).toBeLessThan(SCRATCH_DISK_BYTES / 16);
    expect(() => checkScratchDisk(paths, run, receipt)).not.toThrow();
});

test('the disk is 0600 even under a umask that would strip it', () => {
    const { paths, run } = allocate();
    const previous = process.umask(0o777);
    try { createScratchDisk(paths, run); } finally { process.umask(previous); }
    expect(lstatSync(scratchDiskPath(run)).mode & 0o7777).toBe(0o600);
});

test('creation is exclusive: a used allocation, or a link at the path, is refused with the native error', () => {
    const { base, paths, run } = allocate();
    createScratchDisk(paths, run);
    expect(() => createScratchDisk(paths, run)).toThrow(expect.objectContaining({ code: 'EEXIST', path: scratchDiskPath(run) }));

    const linked = allocate(), target = join(base, 'elsewhere.img');
    writeFileSync(target, 'unrelated');
    symlinkSync(target, scratchDiskPath(linked.run));
    expect(() => createScratchDisk(linked.paths, linked.run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));
    expect(lstatSync(target).size).toBe('unrelated'.length);
});

test('a failure once the file exists names the path, keeps the cause and spends the allocation', () => {
    const { paths, run } = allocate();
    const path = scratchDiskPath(run), cause = new Error('no space');
    expect(() => createScratchDisk(paths, run, { truncate: (() => { throw cause; }) as never })).toThrow(expect.objectContaining({ message: `${path}: no space`, cause }));
    expect(existsSync(path)).toBe(true);
    expect(() => createScratchDisk(paths, run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));

    const closing = allocate(), closeError = new Error('close failed');
    const close = ((fd: number) => { closeSync(fd); throw closeError; }) as never;
    expect(() => createScratchDisk(closing.paths, closing.run, { close })).toThrow(expect.objectContaining({
        message: `Could not close ${scratchDiskPath(closing.run)} after creating it`, cause: closeError,
    }));
    expect(() => createScratchDisk(closing.paths, closing.run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));
});

test('a truncate that leaves the wrong length is refused by the checked size', () => {
    const { paths, run } = allocate();
    const short = ((fd: number) => { ftruncateSync(fd, 4096); }) as never;
    expect(() => createScratchDisk(paths, run, { truncate: short })).toThrow(`is 4096 bytes, not ${SCRATCH_DISK_BYTES}`);
});

test('the run folder must be the allocation’s own and the runner’s; nothing is created otherwise', () => {
    const { base, paths, run } = allocate();
    const elsewhere = join(base, 'elsewhere');
    mkdirSync(elsewhere, { mode: 0o700 });
    expect(() => createScratchDisk(paths, { ...run, root: elsewhere })).toThrow(/root is/);
    expect(existsSync(join(elsewhere, 'scratch.img'))).toBe(false);

    chmodSync(run.root, 0o755);
    expect(() => createScratchDisk(paths, run)).toThrow(/0700/);
    chmodSync(run.root, 0o700);
    expect(() => createScratchDisk(paths, run, { uid: 4242 })).toThrow();
    expect(existsSync(scratchDiskPath(run))).toBe(false);
});

test('at hand-off a same-size substitute, a changed mode, extra links or a missing file are refused', () => {
    const { base, paths, run } = allocate();
    const receipt = createScratchDisk(paths, run), path = scratchDiskPath(run);

    // Same size and mode, different file.
    const substitute = join(base, 'substitute.img');
    writeFileSync(substitute, '');
    chmodSync(substitute, 0o600);
    truncateSync(substitute, SCRATCH_DISK_BYTES);
    renameSync(path, join(base, 'original.img'));
    renameSync(substitute, path);
    expect(() => checkScratchDisk(paths, run, receipt)).toThrow('is not the file this run created');

    const moded = allocate(), modedReceipt = createScratchDisk(moded.paths, moded.run);
    chmodSync(scratchDiskPath(moded.run), 0o644);
    expect(() => checkScratchDisk(moded.paths, moded.run, modedReceipt)).toThrow('has mode 644, not 600');

    const linked = allocate(), linkedReceipt = createScratchDisk(linked.paths, linked.run);
    linkSync(scratchDiskPath(linked.run), join(base, 'second-name.img'));
    expect(() => checkScratchDisk(linked.paths, linked.run, linkedReceipt)).toThrow('has 2 links, not 1');

    const gone = allocate(), goneReceipt = createScratchDisk(gone.paths, gone.run);
    renameSync(scratchDiskPath(gone.run), join(base, 'gone.img'));
    expect(() => checkScratchDisk(gone.paths, gone.run, goneReceipt)).toThrow('the scratch disk is gone');

    const other = allocate();
    expect(() => checkScratchDisk(other.paths, other.run, goneReceipt)).toThrow(/not this run/);
});

test('a foreign owner, at creation or at hand-off, is refused; so is a link standing in at hand-off', () => {
    const { paths, run } = allocate();
    const foreign = ((fd: number) => restat(fstatSync(fd), { uid: 4242 })) as never;
    expect(() => createScratchDisk(paths, run, { fstat: foreign })).toThrow('is owned by uid 4242, not the runner');
    expect(() => createScratchDisk(paths, run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));

    const handed = allocate(), receipt = createScratchDisk(handed.paths, handed.run);
    const foreignAtHandoff = ((fd: number) => restat(fstatSync(fd), { uid: 4242 })) as never;
    expect(() => checkScratchDisk(handed.paths, handed.run, receipt, { fstat: foreignAtHandoff })).toThrow('is owned by uid 4242, not the runner');

    const linked = allocate(), linkedReceipt = createScratchDisk(linked.paths, linked.run);
    const moved = join(linked.base, 'moved.img');
    renameSync(scratchDiskPath(linked.run), moved);
    symlinkSync(moved, scratchDiskPath(linked.run));
    // A link is never followed; the hand-off refuses to open it.
    expect(() => checkScratchDisk(linked.paths, linked.run, linkedReceipt)).toThrow(expect.objectContaining({
        message: `${scratchDiskPath(linked.run)}: the scratch disk cannot be opened safely`, cause: expect.objectContaining({ code: 'ELOOP' }),
    }));
    // A folder standing in at the path opens, and is refused by type.
    const folder = allocate(), folderReceipt = createScratchDisk(folder.paths, folder.run);
    renameSync(scratchDiskPath(folder.run), join(folder.base, 'moved.img'));
    mkdirSync(scratchDiskPath(folder.run), { mode: 0o700 });
    expect(() => checkScratchDisk(folder.paths, folder.run, folderReceipt)).toThrow('is not a regular file');
});

test('the first sector is this run\'s header, zero-padded, and the rest of the disk stays sparse and zero', () => {
    const { paths, run } = allocate();
    createScratchDisk(paths, run);
    const sector = Buffer.alloc(SCRATCH_HEADER_BYTES);
    const fd = openSync(scratchDiskPath(run), 'r');
    try { readSync(fd, sector, 0, SCRATCH_HEADER_BYTES, 0); } finally { closeSync(fd); }
    const text = `overseer-scratch 1 ${run.id}\n`;
    expect(sector.subarray(0, text.length).toString('ascii')).toBe(text);
    expect(sector.subarray(text.length).every(byte => byte === 0)).toBe(true);
    expect(sector.equals(scratchHeader(run.id))).toBe(true);
    expect(() => scratchHeader('not-a-run')).toThrow('allocated run ID');
});

test('short header writes and reads are completed; a write with no progress or a changed read-back spends the run', () => {
    const { paths, run } = allocate();
    const short = ((fd: number, buffer: Buffer, offset: number, length: number, position: number) => writeSync(fd, buffer, offset, Math.min(length, 100), position)) as never;
    const shortRead = ((fd: number, buffer: Buffer, offset: number, length: number, position: number) => readSync(fd, buffer, offset, Math.min(length, 7), position)) as never;
    const receipt = createScratchDisk(paths, run, { write: short, read: shortRead });
    expect(() => checkScratchDisk(paths, run, receipt, { read: shortRead })).not.toThrow();

    const stalled = allocate();
    expect(() => createScratchDisk(stalled.paths, stalled.run, { write: (() => 0) as never })).toThrow('a header write made no progress');
    expect(() => createScratchDisk(stalled.paths, stalled.run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));

    const changed = allocate();
    const flipping = ((fd: number, buffer: Buffer, offset: number, length: number, position: number) => {
        const count = readSync(fd, buffer, offset, length, position);
        buffer[offset] ^= 0xff;
        return count;
    }) as never;
    expect(() => createScratchDisk(changed.paths, changed.run, { read: flipping })).toThrow('the run header did not read back as written');
    expect(() => createScratchDisk(changed.paths, changed.run)).toThrow(expect.objectContaining({ code: 'EEXIST' }));

    const truncated = allocate(), truncatedReceipt = createScratchDisk(truncated.paths, truncated.run);
    expect(() => checkScratchDisk(truncated.paths, truncated.run, truncatedReceipt, { read: (() => 0) as never })).toThrow(`${scratchDiskPath(truncated.run)}: the run header could not be read in full`);
});

test('at hand-off a changed header, another run\'s header or changed padding is refused', () => {
    const cases: [string, (run: { id: string }) => Buffer][] = [
        ['changed byte', run => { const sector = scratchHeader(run.id); sector[0] = 0x4f; return sector; }],
        ['another run', () => scratchHeader('7c1e2d3f-5a6b-4c7d-8e9f-0a1b2c3d4e5f')],
        ['changed padding', run => { const sector = scratchHeader(run.id); sector[SCRATCH_HEADER_BYTES - 1] = 1; return sector; }],
    ];
    for (const [name, sector] of cases) {
        const { paths, run } = allocate();
        const receipt = createScratchDisk(paths, run);
        const fd = openSync(scratchDiskPath(run), 'r+');
        try { writeSync(fd, sector(run), 0, SCRATCH_HEADER_BYTES, 0); } finally { closeSync(fd); }
        expect(() => checkScratchDisk(paths, run, receipt), name).toThrow("the scratch disk's run header is not this run's");
    }
});
