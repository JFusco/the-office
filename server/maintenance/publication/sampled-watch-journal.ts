import { createHash, type Hash } from 'node:crypto';
import { closeSync, constants, fstatSync, fsyncSync, lstatSync, openSync, readSync, realpathSync, unlinkSync, writeSync, type BigIntStats } from 'node:fs';
import { resolve } from 'node:path';
import type { SampledWatchBinding } from '../../../src/contracts/maintenance-watch';
import { identityFile } from './clone-root';

import { hold, SampledHistory, type NativeEvent, type SampledJournalPhase, type SampledJournalResult } from './sampled-watch-history';
export type { SampledJournalPhase, SampledJournalResult } from './sampled-watch-history';
export interface SampledJournalWriter {
    begin(phase: SampledJournalPhase): void;
    native(event: NativeEvent, worker: string, ok: boolean): void;
    finish(result: SampledJournalResult): boolean;
    close(): void;
}
export const SAMPLED_WATCH_FILE = 'office-sampled-watch.jsonl';
const MAX_BYTES = 1024 * 1024;
const READ = constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK;
const CREATE = constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW;
const DIGEST = /^[a-f0-9]{64}$/, ID = /^[A-Za-z0-9._:-]{1,128}$/;

const identity = (stat: BigIntStats) => `${stat.dev}:${stat.ino}`;
const statOf = (fd: number) => fstatSync(fd, { bigint: true });
const stamp = (hash: Hash) => hash.copy().digest('hex');

function boundFile(fd: number, path: string, directory = false) {
    const stat = statOf(fd), named = lstatSync(path, { bigint: true });
    if (named.isSymbolicLink() || identity(named) !== identity(stat) || stat.uid !== BigInt(process.getuid!()) ||
        (stat.mode & 0o077n) !== 0n || (directory ? !stat.isDirectory() : !stat.isFile() || stat.nlink !== 1n)) hold();
    return stat;
}

function readBytes(fd: number, count: number) {
    if (count < 1 || count > MAX_BYTES) hold();
    const bytes = Buffer.alloc(count);
    let position = 0;
    while (position < count) {
        const n = readSync(fd, bytes, position, count - position, position);
        if (n === 0) hold();
        position += n;
    }
    return bytes;
}

/** The marker is a harness-owned file outside the editor checkout. Read exactly the bound, private inode. */
function checkRoot(root: string, binding: SampledWatchBinding) {
    if (realpathSync(root) !== root || typeof binding.attemptId !== 'string' || !ID.test(binding.attemptId) ||
        typeof binding.cloneId !== 'string' || !ID.test(binding.cloneId) || typeof binding.policyDigest !== 'string' || !DIGEST.test(binding.policyDigest)) hold();
    const dir = openSync(root, READ | constants.O_DIRECTORY);
    try {
        const stat = boundFile(dir, root, true), path = identityFile({ root }), fd = openSync(path, READ);
        try {
            const marker = boundFile(fd, path);
            if (marker.size !== BigInt(Buffer.byteLength(binding.cloneId)) || readBytes(fd, Number(marker.size)).toString() !== binding.cloneId) hold();
            if (boundFile(fd, path).ctimeNs !== marker.ctimeNs) hold();
        } finally { closeSync(fd); }
        boundFile(dir, root, true);
        return identity(stat);
    } finally { closeSync(dir); }
}

function syncRoot(root: string, rootId: string) {
    const fd = openSync(root, READ | constants.O_DIRECTORY);
    try {
        if (identity(boundFile(fd, root, true)) !== rootId) hold();
        fsyncSync(fd);
    } finally { closeSync(fd); }
}

/** A used seal is permanently consumed, including if the process dies before writing the new session's first row. */
const continuation = (root: string, digest: string) => resolve(root, `office-sampled-resume-${digest}`);
const used = (root: string, digest: string) => !!lstatSync(continuation(root, digest), { throwIfNoEntry: false });
const witness = (root: string, digest: string) => resolve(root, `office-sampled-seal-${digest}`);

function requireMarker(path: string) {
    const fd = openSync(path, READ);
    try { if (boundFile(fd, path).size !== 0n) hold(); } finally { closeSync(fd); }
}

function createMarker(path: string, root: string, rootId: string) {
    const fd = openSync(path, CREATE | constants.O_WRONLY, 0o600);
    try {
        fsyncSync(fd);
        syncRoot(root, rootId);
    } catch (error) {
        // Never publish a seal whose own sync or directory sync reported an error.
        boundFile(fd, path);
        unlinkSync(path);
        throw error;
    } finally { closeSync(fd); }
}

function readHistory(fd: number, path: string, root: string, binding: SampledWatchBinding, rootId: string) {
    const stat = boundFile(fd, path), bytes = readBytes(fd, Number(stat.size));
    if (boundFile(fd, path).ctimeNs !== stat.ctimeNs || bytes.at(-1) !== 10) hold();
    const text = bytes.toString('utf8');
    if (!Buffer.from(text).equals(bytes)) hold();
    const state = new SampledHistory(), hash = createHash('sha256');
    let sealed = false, index = 0, sessionStart = 0;
    for (const line of text.slice(0, -1).split('\n')) {
        if (line.length > 32768) hold();
        const row = JSON.parse(line);
        if (!Array.isArray(row) || JSON.stringify(row) !== line) hold();
        if (index++ === 0) {
            if (line !== JSON.stringify(header(binding, rootId, identity(stat), row[6]))) hold();
            state.session(row[6]);
        } else if (sealed) {
            const digest = stamp(hash);
            if (row.length !== 3 || row[0] !== 'resume' || row[1] !== digest) hold();
            requireMarker(witness(root, digest));
            requireMarker(continuation(root, digest));
            sessionStart = state.samples;
            state.session(row[2]);
            sealed = false;
        } else if (row[0] === 'native' && row.length === 5) {
            state.native(row[1], row[2], row[3], row[4]);
        } else if (row[0] === 'begin' && row.length === 4 && row[1] === state.samples + 1) {
            state.begin(row[2], row[3]);
        } else if (row[0] === 'finish' && row.length === 7 && row[1] === state.samples + 1) {
            state.finish({ complete: row[2], linked: row[3], ended: row[4], unknown: row[5] }, row[6]);
        } else if (row[0] === 'seal' && row.length === 3 && row[1] === state.samples && row[2] === stamp(hash) && state.returnedSamples && state.samples > sessionStart && !state.pending) {
            sealed = true;
        } else hold();
        hash.update(line + '\n');
    }
    if (!sealed || used(root, stamp(hash))) hold();
    requireMarker(witness(root, stamp(hash)));
    return { state, hash, size: bytes.length };
}

function header(binding: SampledWatchBinding, rootId: string, fileId: string, tick: number) {
    return ['sampled-watch-v2', binding.attemptId, binding.cloneId, binding.policyDigest, rootId, fileId, tick];
}

export function readSampledJournal(root: string, binding: SampledWatchBinding, expectedDigest?: string) {
    const rootId = checkRoot(root, binding), path = resolve(root, SAMPLED_WATCH_FILE), fd = openSync(path, READ);
    try {
        const { state, hash } = readHistory(fd, path, root, binding, rootId), journalSha256 = stamp(hash);
        if (expectedDigest !== undefined && expectedDigest !== journalSha256 || checkRoot(root, binding) !== rootId) hold();
        return { journalSha256, samples: state.samples, failedSamples: state.failedSamples, baselineComplete: state.baselineComplete,
            completedRunningSamples: state.completedRunningSamples, coverageWithinBounds: state.coverageWithinBounds,
            nativeWorkerId: state.nativeWorkerId, nativeComplete: state.nativeComplete, returnedSamples: state.returnedSamples, cleanReturned: state.cleanReturned, possibleHolders: state.seen.size,
            remaining: [...state.remaining], unknown: state.unknown };
    } finally { closeSync(fd); }
}

function openWriter(root: string, supplied: SampledWatchBinding, previous: string | undefined, tick: () => number): SampledJournalWriter {
    const binding = { ...supplied }, rootId = checkRoot(root, binding), path = resolve(root, SAMPLED_WATCH_FILE);
    const mode = constants.O_RDWR | constants.O_APPEND | constants.O_NONBLOCK | constants.O_NOFOLLOW;
    const fd = openSync(path, previous === undefined ? mode | CREATE : mode, 0o600);
    let closed = false, state = new SampledHistory(), hash = createHash('sha256'), size = 0, sessionStart = 0;
    const shut = () => { if (!closed) { closed = true; closeSync(fd); } };
    const checked = <T,>(action: () => T): T => {
        if (closed) hold();
        try { return action(); }
        catch (error) { shut(); throw error; }
    };
    const append = (row: unknown[]) => {
        if (checkRoot(root, binding) !== rootId || boundFile(fd, path).size !== BigInt(size)) hold();
        const bytes = Buffer.from(JSON.stringify(row) + '\n');
        if (size + bytes.length > MAX_BYTES) hold();
        // A short append is permanent: an incomplete row or an unsealed prefix can never be resumed.
        if (writeSync(fd, bytes) !== bytes.length) hold();
        fsyncSync(fd);
        size += bytes.length;
        if (boundFile(fd, path).size !== BigInt(size) || checkRoot(root, binding) !== rootId) hold();
        hash.update(bytes);
    };
    checked(() => {
        if (previous === undefined) {
            const arm = tick();
            state.session(arm);
            append(header(binding, rootId, identity(statOf(fd)), arm));
        } else {
            const history = readHistory(fd, path, root, binding, rootId);
            if (stamp(history.hash) !== previous) hold();
            // Exclusive creation serializes independent supervisors claiming this same sealed prefix.
            // Leave the consumption marker in place even on a failure to sync: recovery must hold.
            const marker = openSync(continuation(root, previous), CREATE | constants.O_WRONLY, 0o600);
            try { fsyncSync(marker); } finally { closeSync(marker); }
            syncRoot(root, rootId);
            ({ state, hash, size } = history);
            sessionStart = state.samples;
            const arm = tick();
            state.session(arm);
            append(['resume', previous, arm]);
        }
        syncRoot(root, rootId);
    });
    return {
        native(event, worker, ok) { checked(() => { const at = tick(); state.native(event, worker, ok, at); append(['native', event, worker, ok, at]); }); },
        begin(phase) { checked(() => { const at = tick(); state.begin(phase, at); append(['begin', state.samples + 1, phase, at]); }); },
        finish(result) {
            return checked(() => {
                const at = tick(), complete = state.finish(result, at);
                append(['finish', state.samples, result.complete, result.linked, result.ended, result.unknown, at]);
                return complete;
            });
        },
        close() {
            checked(() => {
                if (state.pending || !state.returnedSamples || state.samples === sessionStart) hold();
                append(['seal', state.samples, stamp(hash)]);
                createMarker(witness(root, stamp(hash)), root, rootId);
            });
            shut();
        },
    };
}

export const startSampledJournal = (root: string, binding: SampledWatchBinding, tick = () => performance.now()) => openWriter(root, binding, undefined, tick);
export function resumeSampledJournal(root: string, binding: SampledWatchBinding, expectedDigest: string, tick = () => performance.now()) {
    if (typeof expectedDigest !== 'string' || !DIGEST.test(expectedDigest)) hold();
    return openWriter(root, binding, expectedDigest, tick);
}
