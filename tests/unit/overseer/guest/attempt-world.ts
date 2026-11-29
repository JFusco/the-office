import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import type { ChildProcess } from 'node:child_process';
import type { Clock, ControlChild, Lister, ListingResult } from '../../../../server/overseer/guest/vm-service';
import { VM_SERVICE_PATH } from '../../../../server/overseer/guest/vm-service';

/** Synthetic doubles for the guest attempt suites: a clock, control children, listings and launcher children. */

/**
 * A clock that runs its earliest timer once everything else has settled (each timer fires from
 * `setImmediate`, after pending promise callbacks). Time moves only to timers' due times, or where a
 * test sets it.
 */
export class FakeClock implements Clock {
    t = 0;
    #timers: { at: number; callback: () => void; live: boolean }[] = [];
    #scheduled = false;
    /** In manual mode only `advance` moves time and fires timers. */
    constructor(private readonly auto = true) {}
    now() { return this.t; }
    after(ms: number, callback: () => void) {
        const timer = { at: this.t + Math.max(0, ms), callback, live: true };
        this.#timers.push(timer);
        this.#kick();
        return () => { timer.live = false; };
    }
    get pending() { return this.#timers.filter(timer => timer.live).length; }
    /** Moves time forward by `ms`, firing every timer that falls due, in order. */
    advance(ms: number) {
        const target = this.t + ms;
        for (;;) {
            const due = this.#timers.filter(timer => timer.live && timer.at <= target).sort((a, b) => a.at - b.at)[0];
            if (!due) break;
            due.live = false;
            this.t = Math.max(this.t, due.at);
            due.callback();
        }
        this.t = target;
        this.#timers = this.#timers.filter(timer => timer.live);
    }
    #kick() {
        if (!this.auto || this.#scheduled) return;
        this.#scheduled = true;
        setImmediate(() => {
            this.#scheduled = false;
            this.#timers = this.#timers.filter(timer => timer.live);
            if (!this.#timers.length) return;
            this.#timers.sort((a, b) => a.at - b.at);
            const next = this.#timers.shift()!;
            next.live = false;
            this.t = Math.max(this.t, next.at);
            next.callback();
            if (this.#timers.some(timer => timer.live)) this.#kick();
        });
    }
}

/** The recorded Mac row (macOS 15.3.1, 2026-11-29), with its PID made the control's. */
export const START = 'Sun Nov 29 00:00:59 2026';
export const UID = 505;
export const row = (pid: number, comm: string, { uid = UID, start = START } = {}) => `${String(pid).padStart(5)} ${String(uid).padStart(5)} ${start}     ${comm}`;
export const serviceRow = (pid: number, options: { uid?: number; start?: string } = {}) => row(pid, VM_SERVICE_PATH, options);
export const listing = (...rows: string[]) => `${rows.join('\n')}\n`;

/** A lister that answers each call from `answer(call, controlPid)`, counting calls. */
export function scriptedLister(answer: (call: number, timeoutMs: number) => ListingResult | Promise<ListingResult>) {
    const calls: number[] = [];
    const lister: Lister = async timeoutMs => { calls.push(timeoutMs); return answer(calls.length, timeoutMs); };
    return { lister, calls };
}

export type ControlBehaviour = 'exits' | 'never' | 'kill-fails' | 'early' | 'spawn-error' | 'no-pid' | 'silent';

/** A control child: it starts on the next tick, and how it ends depends on its behaviour. */
export class FakeControl extends EventEmitter implements ControlChild {
    exitCode: number | null = null;
    signalCode: NodeJS.Signals | null = null;
    kills: NodeJS.Signals[] = [];
    readonly pid?: number;
    constructor(pid: number, readonly behaviour: ControlBehaviour, private readonly clock: FakeClock, private readonly exitDelayMs = 0) {
        super();
        if (behaviour !== 'no-pid' && behaviour !== 'spawn-error') this.pid = pid;
        queueMicrotask(() => {
            if (behaviour === 'silent') return;
            if (behaviour === 'spawn-error') this.emit('error', new Error('spawn /bin/sleep ENOENT'));
            else this.emit('spawn');
            if (behaviour === 'early') this.clock.after(1, () => this.#exit(0, null));
        });
    }
    kill(signal: NodeJS.Signals) {
        this.kills.push(signal);
        if (this.behaviour === 'kill-fails') return false;
        if (this.behaviour === 'exits') this.clock.after(this.exitDelayMs, () => this.#exit(null, signal));
        return true;
    }
    #exit(code: number | null, signal: NodeJS.Signals | null) {
        if (this.exitCode !== null || this.signalCode !== null) return;
        this.exitCode = code; this.signalCode = signal;
        this.emit('exit', code, signal);
    }
}

/** A guest launcher child with real pipes, scripted by the test. */
export class FakeLauncher extends EventEmitter {
    readonly stdin = new PassThrough();
    readonly stdout = new PassThrough();
    readonly stderr = new PassThrough();
    readonly kills: NodeJS.Signals[] = [];
    readonly written: Buffer[] = [];
    pid: number | undefined = 4321;
    exitCode: number | null = null;
    signalCode: NodeJS.Signals | null = null;
    /** What a signal does: by default the child exits with it. */
    onKill: (signal: NodeJS.Signals) => boolean = signal => { setImmediate(() => this.exit(null, signal)); return true; };
    constructor() {
        super();
        this.stdin.on('data', chunk => this.written.push(Buffer.from(chunk)));
    }
    kill(signal: NodeJS.Signals) { this.kills.push(signal); return this.onKill(signal); }
    exit(code: number | null, signal: NodeJS.Signals | null = null) {
        if (this.exitCode !== null || this.signalCode !== null) return;
        this.exitCode = code; this.signalCode = signal;
        this.emit('exit', code, signal);
    }
    asChild() { return this as unknown as ChildProcess; }
}
