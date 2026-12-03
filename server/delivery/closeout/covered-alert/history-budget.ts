import { chmodSync, lstatSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import type { Execute } from '../../publication/original-git';
import { boundedOutput } from '../../recovery/superseded-base/bounded-output';

export const MiB = 1024 * 1024;
type HistoryLimits = Readonly<{
    fetchFile: number; scratch: number; diff: number; lockfile: number; fetches: number; ms: number;
}>;

export const historyLimits: HistoryLimits = Object.freeze({
    fetchFile: 64 * MiB, scratch: 128 * MiB, diff: 16 * MiB, lockfile: 8 * MiB, fetches: 4, ms: 120_000,
});

export class HistoryRefusal extends Error {
    constructor(reason: string) {
        super('Covered history unavailable. ' + reason);
    }
}

/** A single observation owns the deadline, all retained files and the commands that can write them. */
export class HistoryBudget {
    private readonly deadline: number;
    private directory?: string;
    private fetches = 0;
    private capturing = false;
    private fetching = false;
    private closing = false;
    private readonly running = new Set<Promise<string>>();

    constructor(private readonly runner: Execute, readonly limits = historyLimits, private readonly now = () => performance.now()) {
        this.deadline = now() + limits.ms;
    }

    remaining() {
        const ms = Math.floor(this.deadline - this.now());
        if (this.closing || ms <= 0) throw new HistoryRefusal('The observation deadline expired.');
        return ms;
    }

    root() {
        this.remaining();
        if (!this.directory) {
            this.directory = mkdtempSync(join(tmpdir(), 'office-covered-history-'));
            chmodSync(this.directory, 0o700);
        }
        return this.directory;
    }

    private size() {
        const count = (path: string): number => {
            const stat = lstatSync(path);
            if (stat.isDirectory()) {
                let bytes = 0;
                for (const name of readdirSync(path)) {
                    bytes += count(join(path, name));
                    if (bytes > this.limits.scratch)
                        throw new HistoryRefusal(`Retained scratch exceeds the aggregate limit (${bytes} bytes counted, limit ${this.limits.scratch}).`);
                }
                return bytes;
            }
            if (!stat.isFile() || stat.nlink !== 1) throw new HistoryRefusal('An unexpected scratch entry was retained.');
            if (stat.size > this.limits.fetchFile)
                throw new HistoryRefusal(`A retained file exceeds the per-file limit (${stat.size} bytes, limit ${this.limits.fetchFile}).`);
            return stat.size;
        };
        return this.directory ? count(this.directory) : 0;
    }

    readonly execute: Execute = async (program, args, options = {}) => {
        const timeout = Math.min(options.timeout || this.limits.ms, this.remaining());
        const bounded = { ...options, timeout, probeGitHubQuota: false };
        const run = options.stdoutPath
            ? this.runner(program, args, bounded)
            : boundedOutput((file, argv, capture) => this.runner(file, argv, {
                ...capture,
                onOutput(stream, chunk) {
                    capture?.onOutput?.(stream, chunk);
                    options.onOutput?.(stream, chunk);
                },
            }), program, args, bounded, options.stdoutLimit ?? 4 * MiB);
        this.running.add(run);
        try {
            return await run;
        } finally {
            this.running.delete(run);
            // A runner that rejects at the deadline still exhausted the shared observation budget.
            this.remaining();
        }
    };

    async fetch(program: string, args: string[], options: NonNullable<Parameters<Execute>[2]>) {
        this.remaining();
        if (this.capturing || this.fetching) throw new HistoryRefusal('Scratch is already in use.');
        if (this.fetches >= this.limits.fetches) throw new HistoryRefusal('The observation exhausted its fetch attempts.');
        this.fetches++;
        this.fetching = true;
        try {
            await this.execute(program, args, options);
        } finally {
            this.fetching = false;
            this.size();
        }
    }

    async capture(run: (path: string, limit: number) => Promise<string>, maxBytes: number) {
        if (this.capturing || this.fetching) throw new HistoryRefusal('Scratch is already in use.');
        const path = join(this.root(), 'proof-' + randomUUID());
        const limit = Math.min(maxBytes, this.limits.scratch - this.size());
        if (limit <= 0) throw new HistoryRefusal('No retained capacity for proof output.');
        this.capturing = true;
        try {
            await run(path, limit);
            this.size();
            const read = readBoundedBytesNoFollowSync(path, limit, process.getuid?.());
            if ('reason' in read) throw new HistoryRefusal('Proof output exceeded its limit or could not be read completely.');
            this.remaining();
            return read.bytes;
        } finally {
            this.capturing = false;
            rmSync(path, { force: true });
        }
    }

    async dispose() {
        this.closing = true;
        await Promise.allSettled(this.running);
        if (this.directory) rmSync(this.directory, { recursive: true, force: true });
    }
}
