import type { ChildProcessByStdio } from 'node:child_process';
import type { Readable, Writable } from 'node:stream';
import { PROCESS_WITNESS_MAX_FRAME } from './process-generation-program';

type Request = { seq: number; op: 'arm' | 'observe'; pids: readonly number[] };

export interface ProcessWitnessTransport {
    exchange(request: Request, timeoutMs: number): Promise<unknown>;
    close(expectedSequence?: number): Promise<void>;
}

const CLEANUP_TIMEOUT_MS = 1_000;

export function processWitnessUnavailable(): Error {
    return new Error('Process exit witness is unavailable');
}

export function readWitnessRecord(value: unknown, keys: readonly string[]): Record<string, unknown> {
    if (typeof value !== 'object' || !value || Array.isArray(value)
        || Object.keys(value).length !== keys.length || keys.some(key => !Object.hasOwn(value, key))) throw processWitnessUnavailable();
    return value as Record<string, unknown>;
}

interface PendingFrame {
    resolve(value: unknown): void;
    reject(): void;
    deadline: ReturnType<typeof setTimeout>;
}

type NativeChild = Pick<ChildProcessByStdio<Writable, Readable, null>, 'stdin' | 'stdout' | 'kill' | 'once' | 'on'>;

/** Connects the owned child pipes. Native EOF and exit must independently confirm its final seal. */
export function attachProcessWitnessTransport(child: NativeChild): ProcessWitnessTransport {
    let pending: PendingFrame | undefined;
    let frame = Buffer.alloc(0);
    let failed = false, closed = false, closingRequested = false;
    let inputFinished = false, outputEnded = false, sealed = false;
    let expectedSequence: number | undefined;
    let closing: Promise<void> | undefined;
    const settled = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>(resolve => child.once('close', (code, signal) => {
        closed = true;
        if (!closingRequested || pending) refuse();
        resolve({ code, signal });
    }));

    function refuse() {
        failed = true;
        if (!pending) return;
        const current = pending;
        pending = undefined;
        clearTimeout(current.deadline);
        current.reject();
    }

    function accept(chunk: Buffer) {
        if (failed) return;
        const expectingSeal = closingRequested && expectedSequence !== undefined && !sealed && !outputEnded;
        if ((!pending && !expectingSeal) || frame.length + chunk.length > PROCESS_WITNESS_MAX_FRAME) {
            refuse();
            return;
        }
        frame = Buffer.concat([frame, chunk]);
        const delimiter = frame.indexOf(10);
        if (delimiter < 0) return;
        if (delimiter !== frame.length - 1) {
            refuse();
            return;
        }
        try {
            const raw = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(frame.subarray(0, delimiter));
            const data: unknown = JSON.parse(raw);
            if (JSON.stringify(data) !== raw) throw processWitnessUnavailable();
            frame = Buffer.alloc(0);
            if (pending) {
                const current = pending;
                clearTimeout(current.deadline);
                pending = undefined;
                current.resolve(data);
            } else {
                const reply = readWitnessRecord(data, ['seq', 'sealed']);
                if (reply.seq !== expectedSequence || reply.sealed !== true) throw processWitnessUnavailable();
                sealed = true;
            }
        } catch {
            refuse();
        }
    }

    child.on('error', refuse);
    child.stdin.on('error', refuse);
    child.stdin.once('finish', () => {
        inputFinished = true;
        if (!closingRequested) refuse();
    });
    child.stdin.once('close', () => {
        if (!inputFinished) refuse();
    });
    child.stdout.on('error', refuse);
    child.stdout.on('data', accept);
    child.stdout.once('end', () => {
        outputEnded = true;
        if (!closingRequested || pending || frame.length || !sealed) refuse();
    });
    child.stdout.once('close', () => {
        if (!outputEnded) refuse();
    });

    function shutdown(sequence?: number): Promise<void> {
        closingRequested = true;
        expectedSequence = sequence;
        if (closed || pending || frame.length || sequence === undefined) refuse();
        child.stdin.end();
        return new Promise((resolve, reject) => {
            let forced: ReturnType<typeof setTimeout> | undefined;
            const grace = setTimeout(() => {
                if (closed) return;
                // Forced cleanup is terminally failed, even if a later close looks ordinary.
                refuse();
                try {
                    child.kill('SIGKILL');
                    forced = setTimeout(() => reject(processWitnessUnavailable()), CLEANUP_TIMEOUT_MS);
                } catch {
                    reject(processWitnessUnavailable());
                }
            }, CLEANUP_TIMEOUT_MS);
            void settled.then(({ code, signal }) => {
                clearTimeout(grace);
                clearTimeout(forced);
                if (!failed && sealed && inputFinished && outputEnded && !frame.length && code === 0 && signal === null) {
                    resolve();
                } else {
                    reject(processWitnessUnavailable());
                }
            });
        });
    }

    return {
        exchange(request, timeoutMs) {
            if (failed || pending || closingRequested) return Promise.reject(processWitnessUnavailable());
            return new Promise((resolve, reject) => {
                pending = {
                    resolve, reject: () => reject(processWitnessUnavailable()),
                    deadline: setTimeout(refuse, timeoutMs),
                };
                child.stdin.write(`${JSON.stringify(request)}\n`, error => {
                    if (error) refuse();
                });
            });
        },
        close(sequence) {
            return closing ??= shutdown(sequence);
        },
    };
}
