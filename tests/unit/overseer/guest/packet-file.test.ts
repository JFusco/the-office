import { createHash, randomUUID } from 'node:crypto';
import { chmodSync, closeSync, copyFileSync, existsSync, fstatSync, lstatSync, mkdirSync, openSync, readFileSync, readSync, symlinkSync, writeFileSync, writeSync, type Stats } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { readerPacketEntries } from '../../../../server/overseer/guest/packet-contents';
import { packetImagePath, writePacketImage, type PacketFileFacts } from '../../../../server/overseer/guest/packet-file';
import { PACKET_LIMITS, packetImage } from '../../../../server/overseer/guest/packet-image';
import { VerdictFrameReader } from '../../../../server/overseer/guest/verdict-frame';
import type { ReadFiles } from '../../../../server/overseer/provider-auth/sign-in-paths';
import { createRunDirectories } from '../../../../server/overseer/run-directories';
import { validateRunnerRoot } from '../../../../server/overseer/runner-root';
import { opinionPrompt } from '../../../../server/overseer/stages/triage';
import { tempDir } from '../runner-world';
import { frozen } from '../triage-world';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const IMAGE = (() => { const input = frozen(); return packetImage(readerPacketEntries(input, opinionPrompt(input))); })();

function allocate() {
    const base = tempDir();
    const paths = validateRunnerRoot(join(base, 'runner'), {});
    return { base, paths, run: createRunDirectories(paths, randomUUID()) };
}

const NODE: ReadFiles = { open: openSync, fstat: fstatSync, read: readSync, close: closeSync };
/** A stat with some fields replaced, keeping its methods. */
const restat = (stat: Stats, changes: Partial<Record<keyof Stats, unknown>>) => Object.assign(Object.create(Object.getPrototypeOf(stat)), stat, changes) as Stats;

test('a packet is written once at 0400 and returned only after a digest-checked read-back', () => {
    const { paths, run } = allocate();
    const receipt = writePacketImage(paths, run, IMAGE);
    expect(receipt).toEqual({ path: packetImagePath(run), sha256: IMAGE.sha256, size: IMAGE.bytes.length });
    const stat = lstatSync(receipt.path);
    expect(stat.isFile()).toBe(true);
    expect(stat.mode & 0o7777).toBe(0o400);
    expect(stat.nlink).toBe(1);
    expect(sha(readFileSync(receipt.path))).toBe(IMAGE.sha256);
    expect(Object.isFrozen(receipt)).toBe(true);
});

test('short writes are completed; a write with no progress is refused', () => {
    const { paths, run } = allocate();
    const short: PacketFileFacts['write'] = ((fd: number, buffer: Uint8Array, offset: number, length: number) => writeSync(fd, buffer, offset, Math.min(length, 700))) as never;
    expect(writePacketImage(paths, run, IMAGE, { write: short }).sha256).toBe(IMAGE.sha256);
    const stalled = allocate();
    // A bounded stall: a writer that kept retrying would exhaust it and fail differently.
    let attempts = 0;
    const zero = (() => { if (++attempts > 3) throw new Error('stall budget exhausted'); return 0; }) as never;
    expect(() => writePacketImage(stalled.paths, stalled.run, IMAGE, { write: zero })).toThrow('made no progress');
});

test('the file is 0400 even under a umask that would strip it', () => {
    const { paths, run } = allocate();
    const previous = process.umask(0o777);
    let receipt: ReturnType<typeof writePacketImage> | undefined;
    try { receipt = writePacketImage(paths, run, IMAGE); }
    finally { process.umask(previous); }
    expect(lstatSync(receipt!.path).mode & 0o7777).toBe(0o400);
});

test('a used destination, a link at the path and a failure part way each refuse, and the allocation stays spent', () => {
    const { paths, run } = allocate();
    writePacketImage(paths, run, IMAGE);
    expect(() => writePacketImage(paths, run, IMAGE)).toThrow(expect.objectContaining({
        code: 'EEXIST', path: packetImagePath(run),
    }));

    const linked = allocate(), target = join(linked.base, 'elsewhere.img');
    writeFileSync(target, 'unrelated');
    symlinkSync(target, packetImagePath(linked.run));
    expect(() => writePacketImage(linked.paths, linked.run, IMAGE)).toThrow(packetImagePath(linked.run));
    expect(readFileSync(target, 'utf8')).toBe('unrelated');

    const partial = allocate();
    const partialPath = packetImagePath(partial.run);
    const diskFull = new Error('disk full');
    let calls = 0;
    const failing = ((fd: number, buffer: Uint8Array, offset: number) => {
        if (calls++ > 0) throw diskFull;
        return writeSync(fd, buffer, offset, 1000);
    }) as never;
    expect(() => writePacketImage(partial.paths, partial.run, IMAGE, { write: failing })).toThrow(expect.objectContaining({
        message: `${partialPath}: disk full`, cause: diskFull,
    }));
    expect(lstatSync(partialPath).size).toBe(1000);
    expect(() => writePacketImage(partial.paths, partial.run, IMAGE)).toThrow(expect.objectContaining({
        code: 'EEXIST', path: partialPath,
    }));
});

test('a read-back close failure reports the path and prevents a receipt', () => {
    const { paths, run } = allocate();
    const path = packetImagePath(run);
    const closeError = new Error('read-back close failed');
    let closeCalls = 0;
    const readFiles: ReadFiles = {
        ...NODE,
        close(fd) {
            closeCalls++;
            closeSync(fd);
            throw closeError;
        },
    };
    expect(() => writePacketImage(paths, run, IMAGE, { readFiles })).toThrow(expect.objectContaining({
        message: `${path}: read-back close failed`, cause: closeError,
    }));
    expect(closeCalls).toBe(1);
    expect(() => writePacketImage(paths, run, IMAGE)).toThrow(expect.objectContaining({ code: 'EEXIST', path }));
});

test('a writer close failure prevents a receipt, and never hides an earlier failure', () => {
    const closeError = new Error('writer close failed');
    let closeCalls = 0;
    const close = ((fd: number) => { closeCalls++; closeSync(fd); throw closeError; }) as never;

    const { paths, run } = allocate();
    const path = packetImagePath(run);
    expect(() => writePacketImage(paths, run, IMAGE, { close })).toThrow(expect.objectContaining({
        message: `Could not close ${path} after writing`, cause: closeError,
    }));
    expect(closeCalls).toBe(1);
    expect(sha(readFileSync(path))).toBe(IMAGE.sha256);
    expect(() => writePacketImage(paths, run, IMAGE)).toThrow(expect.objectContaining({ code: 'EEXIST', path }));

    const failed = allocate();
    const diskFull = new Error('disk full');
    const failing = (() => { throw diskFull; }) as never;
    expect(() => writePacketImage(failed.paths, failed.run, IMAGE, { write: failing, close })).toThrow(expect.objectContaining({
        message: `${packetImagePath(failed.run)}: disk full`, cause: diskFull,
    }));
    expect(closeCalls).toBe(2);
});

test('the run folder must be the allocation’s own, private and the runner’s; nothing is created otherwise', () => {
    const { base, paths, run } = allocate();
    const elsewhere = join(base, 'elsewhere');
    mkdirSync(elsewhere, { mode: 0o700 });
    expect(() => writePacketImage(paths, { ...run, root: elsewhere }, IMAGE)).toThrow(/root is/);
    expect(existsSync(join(elsewhere, 'packet.img'))).toBe(false);

    chmodSync(run.root, 0o755);
    expect(() => writePacketImage(paths, run, IMAGE)).toThrow(/0700/);
    chmodSync(run.root, 0o700);
    expect(() => writePacketImage(paths, run, IMAGE, { uid: (process.getuid?.() ?? 0) + 1 })).toThrow(/owned by uid/);
    expect(existsSync(packetImagePath(run))).toBe(false);

    const oversized = { bytes: new Uint8Array(PACKET_LIMITS.imageMaxBytes + 1), sha256: 'a'.repeat(64), entries: [] };
    expect(() => writePacketImage(paths, run, oversized)).toThrow('over the');
    expect(() => writePacketImage(paths, run, { bytes: 'text' as unknown as Uint8Array, sha256: 'a'.repeat(64), entries: [] })).toThrow('must be bytes');
    expect(() => writePacketImage({ ...paths, suppliedRoot: 'runner' }, run, IMAGE)).toThrow(/absolute path/);
    chmodSync(paths.root, 0o777);
    expect(() => writePacketImage(paths, run, IMAGE)).toThrow(/writable only by the runner/);
    chmodSync(paths.root, 0o700);
    expect(existsSync(packetImagePath(run))).toBe(false);
});

test('two allocations with the same input get identical packets; only each run’s own frame is accepted for it', () => {
    const first = allocate(), second = allocate();
    const one = writePacketImage(first.paths, first.run, IMAGE), two = writePacketImage(second.paths, second.run, IMAGE);
    expect(one.path).not.toBe(two.path);
    expect(two.sha256).toBe(one.sha256);
    expect(readFileSync(two.path).equals(readFileSync(one.path))).toBe(true);
    // The packet names no run, so the host's frame expectation is what tells the two apart.
    const payload = Buffer.from('{}');
    const frameFor = (id: string) => Buffer.concat([Buffer.from(`overseer-guest-result 1 ${id} ${payload.length} ${sha(payload)}\n`), payload, Buffer.from('\n')]);
    for (const [own, other] of [[first.run, second.run], [second.run, first.run]]) {
        const accepted = new VerdictFrameReader(own.id);
        expect(accepted.push(frameFor(own.id))).toBeNull();
        expect(accepted.end().ok).toBe(true);
        expect(new VerdictFrameReader(own.id).push(frameFor(other.id))).toBe('wrong-run');
    }
});

test('an image exactly at the image cap is written', () => {
    const { paths, run } = allocate();
    const bytes = new Uint8Array(PACKET_LIMITS.imageMaxBytes);
    expect(writePacketImage(paths, run, { bytes, sha256: sha(bytes), entries: [] }).size).toBe(PACKET_LIMITS.imageMaxBytes);
});

test('a read-back that is not the written file, or not its bytes, refuses and returns no receipt', () => {
    const variants: [string, (fallback: () => string) => Partial<ReadFiles>, RegExp][] = [
        ['another file with the same bytes', copy => ({ open: (path, flags) => openSync(copy(), flags as number) }), /not the file this packet was written to/],
        ['not a regular file', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { isFile: () => false })) as never }), /not a regular file/],
        ['a second link', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { nlink: 2 })) as never }), /links/],
        ['another owner', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { uid: 123456 })) as never }), /owned by uid/],
        ['another mode', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { mode: (fstatSync(fd).mode & ~0o7777) | 0o600 })) as never }), /mode/],
        ['a larger reported size', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { size: IMAGE.bytes.length + 1 })) as never }), /larger than/],
        ['a smaller reported size', () => ({ fstat: ((fd: number) => restat(fstatSync(fd), { size: IMAGE.bytes.length - 1 })) as never }), /not the file this packet was written to/],
        ['one byte past the expected size', () => {
            let first = true;
            return { read: ((fd: number, buffer: Uint8Array, offset: number, length: number) => {
                if (!first) return 0;
                first = false;
                const bytes = Buffer.concat([Buffer.from(IMAGE.bytes), Buffer.from('!')]);
                buffer.set(bytes.subarray(0, length), offset);
                return Math.min(length, bytes.length);
            }) as never };
        }, /larger than/],
        ['a short read to end of file', () => ({ read: ((fd: number, buffer: Uint8Array, offset: number, length: number) => readSync(fd, buffer, offset, Math.min(length, 100), null) && (offset === 0 ? 100 : 0)) as never }), /read back 100 bytes/],
        ['changed bytes of the same length', () => ({ read: ((fd: number, buffer: Uint8Array, offset: number, length: number) => {
            const count = readSync(fd, buffer, offset, length, null);
            if (offset === 0 && count > 0) buffer[0] ^= 0xff;
            return count;
        }) as never }), /does not hold the packet image/],
    ];
    for (const [name, files, expected] of variants) {
        const { base, paths, run } = allocate();
        const copy = () => {
            const path = join(base, 'copy.img');
            if (!existsSync(path)) { copyFileSync(packetImagePath(run), path); chmodSync(path, 0o400); }
            return path;
        };
        expect(() => writePacketImage(paths, run, IMAGE, { readFiles: { ...NODE, ...files(copy) } }), name).toThrow(expected);
        // The allocation is spent: the file stays and a second attempt refuses.
        expect(() => writePacketImage(paths, run, IMAGE), name).toThrow(/EEXIST/);
    }
});
