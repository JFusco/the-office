import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, realpathSync } from 'node:fs';
import { dirname } from 'node:path';
import { version } from 'node:os';
import { arch, platform, versions } from 'node:process';
import { PROCESS_WITNESS_PROGRAM } from './process-generation-program';
import { attachProcessWitnessTransport, processWitnessUnavailable, type ProcessWitnessTransport } from './process-witness-transport';

const PYTHON_FRAMEWORK = '/Library/Developer/CommandLineTools/Library/Frameworks/Python3.framework/Versions/3.9';
export const PROCESS_WITNESS_INTERPRETER = `${PYTHON_FRAMEWORK}/bin/python3.9`;
const PROCESS_WITNESS_FRAMEWORK = `${PYTHON_FRAMEWORK}/Python3`;
const PROCESS_WITNESS_SELECT = `${PYTHON_FRAMEWORK}/lib/python3.9/lib-dynload/select.cpython-39-darwin.so`;

export interface ProcessWitnessPins {
    interpreterSha256: string;
    frameworkSha256: string;
    selectSha256: string;
    kernelVersionSha256: string;
    productBuild: '24D70';
}

const MAX_NATIVE_FILE_BYTES = 16 * 1024 * 1024;
const HELPER_ENV = Object.freeze({ PATH: '/usr/bin:/bin', LC_ALL: 'C' });
const REVIEWED_KERNEL = /^Darwin Kernel Version 24\.3\.0: [^\r\n]+; root:xnu-11215\.81\.4~[0-9]+\/RELEASE_ARM64(?:_[A-Z0-9]+)*$/;
const REVIEWED_PRODUCT_BUILD = '24D70';

function assertReviewedHost(pins: ProcessWitnessPins): void {
    if (platform !== 'darwin' || arch !== 'arm64' || pins.productBuild !== REVIEWED_PRODUCT_BUILD ||
        versions.node !== '24.14.0' || versions.uv !== '1.51.0') throw processWitnessUnavailable();
    const kernel = version();
    if (kernel.trim() !== kernel || !REVIEWED_KERNEL.test(kernel) ||
        createHash('sha256').update(kernel, 'utf8').digest('hex') !== pins.kernelVersionSha256) throw processWitnessUnavailable();
    const build = execFileSync('/usr/bin/sw_vers', ['-buildVersion'], {
        env: HELPER_ENV, cwd: '/', stdio: ['ignore', 'pipe', 'ignore'],
        timeout: 1_000, maxBuffer: 256, killSignal: 'SIGKILL',
    });
    if (!build.equals(Buffer.from(`${REVIEWED_PRODUCT_BUILD}\n`, 'ascii'))) throw processWitnessUnavailable();
}

function assertNativeFile(path: string, expectedSha256: string, executable = false): void {
    if (typeof expectedSha256 !== 'string' || expectedSha256.length !== 64 || !/^[0-9a-f]{64}$/.test(expectedSha256)
        || realpathSync.native(path) !== path) throw processWitnessUnavailable();
    for (let parent = dirname(path); ; parent = dirname(parent)) {
        const info = lstatSync(parent);
        if (!info.isDirectory() || info.uid !== 0 || (info.mode & 0o022)) throw processWitnessUnavailable();
        if (parent === '/') break;
    }
    const file = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const original = fstatSync(file);
        if (!original.isFile() || original.uid !== 0 || original.nlink !== 1 ||
            (original.mode & 0o7022) || (executable && !(original.mode & 0o111)) || original.size <= 0 || original.size > MAX_NATIVE_FILE_BYTES) throw processWitnessUnavailable();
        const hash = createHash('sha256');
        const block = Buffer.allocUnsafe(16 * 1024);
        let remaining = original.size;
        while (remaining) {
            const size = readSync(file, block, 0, Math.min(remaining, block.length), null);
            if (!size) throw processWitnessUnavailable();
            hash.update(block.subarray(0, size));
            remaining -= size;
        }
        if (readSync(file, block, 0, 1, null) || hash.digest('hex') !== expectedSha256) throw processWitnessUnavailable();
        const latest = lstatSync(path);
        if (!latest.isFile() || original.dev !== latest.dev || original.ino !== latest.ino ||
            original.mode !== latest.mode || original.uid !== latest.uid || original.nlink !== latest.nlink ||
            original.size !== latest.size || original.mtimeMs !== latest.mtimeMs || original.ctimeMs !== latest.ctimeMs) throw processWitnessUnavailable();
    } finally {
        closeSync(file);
    }
}

export function openDarwinTransport(pins: ProcessWitnessPins): ProcessWitnessTransport {
    assertReviewedHost(pins);
    assertNativeFile(PROCESS_WITNESS_INTERPRETER, pins.interpreterSha256, true);
    assertNativeFile(PROCESS_WITNESS_FRAMEWORK, pins.frameworkSha256);
    assertNativeFile(PROCESS_WITNESS_SELECT, pins.selectSha256);
    return attachProcessWitnessTransport(spawn(PROCESS_WITNESS_INTERPRETER, ['-I', '-S', '-u', '-c', PROCESS_WITNESS_PROGRAM], {
        env: HELPER_ENV, cwd: '/', stdio: ['pipe', 'pipe', 'ignore'],
    }));
}
