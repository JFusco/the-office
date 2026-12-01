import { createHash } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PROCESS_WITNESS_PROGRAM } from '../../../../server/maintenance/publication/process-generation-program';
import { openDarwinTransport, PROCESS_WITNESS_INTERPRETER } from '../../../../server/maintenance/publication/process-witness-runtime';

const native = vi.hoisted(() => ({
    realpath: vi.fn(), lstat: vi.fn(), open: vi.fn(), fstat: vi.fn(), read: vi.fn(), close: vi.fn(),
    kernel: vi.fn(), stockBuild: vi.fn(), spawn: vi.fn(), attach: vi.fn(),
    versions: { node: '24.14.0', uv: '1.51.0' as string | undefined },
}));

vi.mock('node:process', () => ({ platform: 'darwin', arch: 'arm64', versions: native.versions }));
vi.mock('node:os', () => ({ version: native.kernel }));
vi.mock('node:fs', async importOriginal => ({
    ...await importOriginal<typeof import('node:fs')>(),
    realpathSync: { native: native.realpath }, lstatSync: native.lstat, openSync: native.open,
    fstatSync: native.fstat, readSync: native.read, closeSync: native.close,
}));
vi.mock('node:child_process', () => ({ execFileSync: native.stockBuild, spawn: native.spawn }));
vi.mock('../../../../server/maintenance/publication/process-witness-transport', async importOriginal => ({
    ...await importOriginal<typeof import('../../../../server/maintenance/publication/process-witness-transport')>(),
    attachProcessWitnessTransport: native.attach,
}));

const FRAMEWORK = '/Library/Developer/CommandLineTools/Library/Frameworks/Python3.framework/Versions/3.9';
const paths = [`${FRAMEWORK}/bin/python3.9`, `${FRAMEWORK}/Python3`, `${FRAMEWORK}/lib/python3.9/lib-dynload/select.cpython-39-darwin.so`];
const bytes = ['interpreter', 'framework', 'select'].map(name => Buffer.from(`inert ${name} fixture`));
const digest = (value: string | Buffer) => createHash('sha256').update(value).digest('hex');
const hashes = bytes.map(digest);
const kernel = 'Darwin Kernel Version 24.3.0: Synthetic fixture; root:xnu-11215.81.4~3/RELEASE_ARM64_T6030';
const pins = {
    interpreterSha256: hashes[0], frameworkSha256: hashes[1], selectSha256: hashes[2],
    kernelVersionSha256: digest(kernel), productBuild: '24D70' as const,
};
const unavailable = 'Process exit witness is unavailable';

function fileStat(index: number) {
    return {
        isFile: () => true, isDirectory: () => false, uid: 0, nlink: 1, mode: 0o755,
        dev: 1, ino: 10 + index, size: bytes[index].length, mtimeMs: 2, ctimeMs: 3,
    };
}

const directory = { isDirectory: () => true, uid: 0, mode: 0o755 };
const directoryOrFile = (path: string) => paths.includes(path) ? fileStat(paths.indexOf(path)) : directory;

beforeEach(() => {
    vi.resetAllMocks();
    Object.assign(native.versions, { node: '24.14.0', uv: '1.51.0' });
    const offsets = new Map<number, number>();
    native.kernel.mockReturnValue(kernel);
    native.stockBuild.mockReturnValue(Buffer.from('24D70\n'));
    native.realpath.mockImplementation((path: string) => path);
    native.lstat.mockImplementation(directoryOrFile);
    native.open.mockImplementation((path: string) => {
        const fd = paths.indexOf(path);
        if (fd < 0) throw new Error('Unexpected fixture path');
        offsets.set(fd, 0);
        return fd;
    });
    native.fstat.mockImplementation(fileStat);
    native.read.mockImplementation((fd: number, destination: Buffer, offset: number, count: number) => {
        const position = offsets.get(fd) ?? 0;
        const copied = bytes[fd].copy(destination, offset, position, Math.min(position + count, bytes[fd].length));
        offsets.set(fd, position + copied);
        return copied;
    });
});

describe('protected process witness runtime', () => {
    it('launches only the exact physical runtime and program after validating all three pins', () => {
        const child = {}, transport = {};
        native.spawn.mockReturnValue(child);
        native.attach.mockReturnValue(transport);
        expect(PROCESS_WITNESS_INTERPRETER).toBe(paths[0]);
        expect(openDarwinTransport(pins)).toBe(transport);
        expect(native.stockBuild).toHaveBeenCalledExactlyOnceWith('/usr/bin/sw_vers', ['-buildVersion'], {
            env: { PATH: '/usr/bin:/bin', LC_ALL: 'C' }, cwd: '/', stdio: ['ignore', 'pipe', 'ignore'],
            timeout: 1_000, maxBuffer: 256, killSignal: 'SIGKILL',
        });
        expect(native.open.mock.calls.map(([path]) => path)).toEqual(paths);
        expect(native.close.mock.calls).toEqual([[0], [1], [2]]);
        expect(native.spawn).toHaveBeenCalledExactlyOnceWith(paths[0], ['-I', '-S', '-u', '-c', PROCESS_WITNESS_PROGRAM], {
            env: { PATH: '/usr/bin:/bin', LC_ALL: 'C' }, cwd: '/', stdio: ['pipe', 'pipe', 'ignore'],
        });
        expect(native.attach).toHaveBeenCalledExactlyOnceWith(child);
    });

    it('refuses the wrong select pin even after opening and closing all three files', () => {
        expect(() => openDarwinTransport({ ...pins, selectSha256: 'a'.repeat(64) })).toThrow(unavailable);
        expect(native.close.mock.calls).toEqual([[0], [1], [2]]);
        expect(native.spawn).not.toHaveBeenCalled();
    });

    it('refuses a physical-path mismatch before opening the interpreter', () => {
        native.realpath.mockReturnValueOnce('/fixture/wrong-interpreter');
        expect(() => openDarwinTransport(pins)).toThrow(unavailable);
        expect(native.open).not.toHaveBeenCalled();
        expect(native.spawn).not.toHaveBeenCalled();
    });

    it('refuses a writable ancestor before opening the interpreter', () => {
        native.lstat.mockImplementation((path: string) => path === FRAMEWORK
            ? { ...directory, mode: 0o775 }
            : directoryOrFile(path));
        expect(() => openDarwinTransport(pins)).toThrow(unavailable);
        expect(native.open).not.toHaveBeenCalled();
        expect(native.spawn).not.toHaveBeenCalled();
    });

    it('holds on the wrong complete kernel digest, even with the reviewed release and build family', () => {
        native.kernel.mockReturnValue(kernel.replace('Synthetic', 'Different'));
        expect(() => openDarwinTransport(pins)).toThrow(unavailable);
        expect(native.stockBuild).not.toHaveBeenCalled();
        expect(native.open).not.toHaveBeenCalled();
        expect(native.spawn).not.toHaveBeenCalled();
    });

    it.each([
        { node: '24.14.1', uv: '1.51.0' },
        { node: '24.14.0', uv: '1.52.0' },
        { node: '24.14.0', uv: undefined },
    ])('holds before host reads or launch when supervisor runtime versions differ %#', versions => {
        Object.assign(native.versions, versions);
        expect(() => openDarwinTransport(pins)).toThrow(unavailable);
        expect(native.kernel).not.toHaveBeenCalled();
        expect(native.stockBuild).not.toHaveBeenCalled();
        expect(native.open).not.toHaveBeenCalled();
        expect(native.spawn).not.toHaveBeenCalled();
    });

    it.each(['11215.81.5~3/RELEASE_ARM64_T6030', '11215.81.4~3/DEVELOPMENT_ARM64_T6030'])(
        'holds on an unreviewed kernel family %s even when its digest is pinned',
        family => {
            const unsupported = kernel.replace('11215.81.4~3/RELEASE_ARM64_T6030', family);
            native.kernel.mockReturnValue(unsupported);
            expect(() => openDarwinTransport({ ...pins, kernelVersionSha256: digest(unsupported) })).toThrow(unavailable);
            expect(native.stockBuild).not.toHaveBeenCalled();
            expect(native.open).not.toHaveBeenCalled();
            expect(native.spawn).not.toHaveBeenCalled();
        },
    );

    it.each(['24D71\n', '24D70\n\n', '24D70\nextra\n'])('holds on an unexpected stock product build %#', output => {
        native.stockBuild.mockReturnValue(Buffer.from(output));
        expect(() => openDarwinTransport(pins)).toThrow(unavailable);
        expect(native.open).not.toHaveBeenCalled();
        expect(native.spawn).not.toHaveBeenCalled();
    });
});
