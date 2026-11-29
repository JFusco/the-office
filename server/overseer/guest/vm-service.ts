import { spawn } from 'node:child_process';

/**
 * Whether the Virtualization framework's VM service process outlives a guest attempt (#794).
 *
 * The service is an XPC service that launchd starts. It is found in a bounded
 * `LC_ALL=C /bin/ps -axww -o pid=,uid=,lstart=,comm=` listing by its exact executable path and the
 * caller's UID. A service is identified by PID, start time, UID and path, so a reused PID counts as
 * new.
 *
 * Where `ps` can read a process's arguments, `comm` is its argv[0]. A process started by name lists as
 * that name, and launchd starts XPC services with their full path. So every listing carries a positive
 * control: a `/bin/sleep` child spawned by its absolute path, which must appear as exactly one row with
 * `comm` exactly `/bin/sleep`.
 *
 * A row that names the service other than by its exact path, or by the parenthesized accounting name
 * `ps` falls back to when it cannot read arguments, makes the observation `unknown`.
 *
 * Nothing found here is ever signalled: a service row grants no authority. Only the control child is
 * killed, through its own handle. An unrelated process advertising the exact path can add an apparent
 * survivor, which fails closed.
 */

export const VM_SERVICE_PATH = '/System/Library/Frameworks/Virtualization.framework/Versions/A/XPCServices/com.apple.Virtualization.VirtualMachine.xpc/Contents/MacOS/com.apple.Virtualization.VirtualMachine';
export const VM_SERVICE_NAME = 'com.apple.Virtualization.VirtualMachine';
export const CONTROL_COMMAND = '/bin/sleep';
export const CONTROL_ARGS = Object.freeze(['60']);
export const LISTING_ARGS = Object.freeze(['-axww', '-o', 'pid=,uid=,lstart=,comm=']);

export const SERVICE_LIMITS = Object.freeze({
    listingMaxBytes: 1_048_576,
    listingMaxMs: 5000,
    pollIntervalMs: 250,
    /** From confirmed launcher exit: control start and polling end by here... */
    pollingMs: 9000,
    /** ...and the control's exit is confirmed by here. */
    phaseMs: 10_000,
    /** Time kept back in the baseline for its control's cleanup. */
    cleanupReserveMs: 1000,
});

/** A monotonic clock in milliseconds and cancellable timers; tests drive both. */
export interface Clock { now(): number; after(ms: number, callback: () => void): () => void }
export const systemClock: Clock = {
    now: () => performance.now(),
    after: (ms, callback) => { const timer = setTimeout(callback, Math.max(0, ms)); return () => clearTimeout(timer); },
};
export const sleep = (clock: Clock, ms: number) => new Promise<void>(done => { clock.after(ms, done); });

export type ListingResult = { readonly ok: true; readonly stdout: string } | { readonly ok: false; readonly reason: string };
export type Lister = (timeoutMs: number, signal?: AbortSignal) => Promise<ListingResult>;

/** The part of a `ChildProcess` the observer uses for its control. */
export interface ControlChild {
    readonly pid?: number;
    readonly exitCode: number | null;
    readonly signalCode: NodeJS.Signals | null;
    kill(signal: NodeJS.Signals): boolean;
    once(event: 'spawn', listener: () => void): unknown;
    once(event: 'error', listener: (error: Error) => void): unknown;
    once(event: 'exit', listener: (code: number | null, signal: NodeJS.Signals | null) => void): unknown;
}
export type SpawnControl = () => ControlChild;

export interface ServiceIdentity { readonly pid: number; readonly uid: number; readonly start: string; readonly executable: string }

export type ServiceCause =
    | 'listing-failed' | 'listing-malformed' | 'budget-exhausted'
    | 'control-spawn-failed' | 'control-row-missing' | 'control-row-duplicate' | 'control-row-mismatch' | 'control-start-changed'
    | 'control-exited-early' | 'control-signal-failed' | 'control-exit-unconfirmed'
    | 'service-name-ambiguous' | 'service-args-unreadable';

export interface ControlRecord {
    readonly pid: number | null;
    readonly row: string | null;
    readonly signal: 'none' | 'sent' | 'failed';
    readonly exit: { readonly code: number | null; readonly signal: string | null } | 'unconfirmed' | null;
}

interface Unknown { readonly cause: ServiceCause; readonly detail: string; readonly raw: string | null }

interface RawSample { readonly controlRows: readonly string[]; readonly serviceRows: readonly string[] }
interface PhaseEvidence { readonly control: ControlRecord; readonly rawSamples: readonly RawSample[] }

export const NO_PHASE_EVIDENCE: PhaseEvidence = Object.freeze({
    control: Object.freeze({ pid: null, row: null, signal: 'none', exit: null }),
    rawSamples: Object.freeze([]),
});

export type BaselineResult =
    PhaseEvidence & ({ readonly ok: true; readonly identities: readonly ServiceIdentity[] } | ({ readonly ok: false } & Unknown));

export type ServiceObservation =
    PhaseEvidence & ({ readonly result: 'clean'; readonly transient: readonly ServiceIdentity[] }
    | { readonly result: 'survivors'; readonly identities: readonly ServiceIdentity[]; readonly transient: readonly ServiceIdentity[] }
    | ({ readonly result: 'unknown' } & Unknown)) & { readonly samples: number };

interface ObservationWindow {
    readonly deadlineAt?: number;
    readonly signal?: AbortSignal;
    readonly report?: (evidence: PhaseEvidence) => void;
}

export interface ServiceObserver {
    baseline(budgetMs: number, window?: ObservationWindow): Promise<BaselineResult>;
    /** Call once the launcher's exit is confirmed; the phase's windows run from that moment. */
    afterExit(baseline: Extract<BaselineResult, { ok: true }>, window?: ObservationWindow): Promise<ServiceObservation>;
}

export interface ServiceObserverDeps { lister?: Lister; spawnControl?: SpawnControl; clock?: Clock; uid?: number }

/** A bounded listing from one command, run under LC_ALL=C in its own session and cut off by size and time. */
export const spawnLister = (command: string, args: readonly string[], maxBytes: number = SERVICE_LIMITS.listingMaxBytes): Lister => (timeoutMs, signal) => new Promise(done => {
    let settled = false, bytes = 0, over = false, stdout = '';
    const finish = (result: ListingResult) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
        done(result);
    };
    if (signal?.aborted) { done({ ok: false, reason: `${command} was cancelled` }); return; }
    let child: ReturnType<typeof spawn>;
    try {
        child = spawn(command, [...args], { env: { LC_ALL: 'C', PATH: '/usr/bin:/bin' }, detached: true, stdio: ['ignore', 'pipe', 'ignore'] });
    } catch (error) { done({ ok: false, reason: `${command} could not start: ${(error as Error).message}` }); return; }
    const stop = (reason: string) => {
        try { child.kill('SIGKILL'); } catch { /* gone */ }
        finish({ ok: false, reason });
    };
    const abort = () => stop(`${command} was cancelled`);
    const timer = setTimeout(() => stop(`${command} took over ${timeoutMs} ms`), Math.max(0, timeoutMs));
    signal?.addEventListener('abort', abort, { once: true });
    child.stdout!.setEncoding('utf8');
    child.stdout!.on('data', (chunk: string) => {
        bytes += Buffer.byteLength(chunk);
        if (bytes > maxBytes) { over = true; try { child.kill('SIGKILL'); } catch { /* gone */ } }
        else stdout += chunk;
    });
    child.on('error', error => finish({ ok: false, reason: `${command} failed: ${error.message}` }));
    child.on('close', code => finish(over ? { ok: false, reason: `${command} printed over ${maxBytes} bytes` }
        : code === 0 ? { ok: true, stdout } : { ok: false, reason: `${command} exited ${code}` }));
});

/** The listing the observer uses: every process's PID, UID, start time and argv[0]. */
export const systemLister: Lister = spawnLister('/bin/ps', LISTING_ARGS);

/** The control is started by its absolute path, so argv[0] is that path; no shell, no environment, no stdio. */
export const controlSpawner = (spawnProcess: (command: string, args: string[], options: { shell: false; env: Record<string, string>; stdio: 'ignore' }) => ControlChild = spawn as never): SpawnControl =>
    () => spawnProcess(CONTROL_COMMAND, [...CONTROL_ARGS], { shell: false, env: {}, stdio: 'ignore' });
export const systemSpawnControl: SpawnControl = controlSpawner();

const PS_LINE = /^\s*(\d+)\s+(\d+)\s+(([A-Z][a-z]{2}) ([A-Z][a-z]{2}) ([ \d]\d) (\d\d):(\d\d):(\d\d) (\d{4}))\s+(.+)$/;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
interface Row { readonly pid: number; readonly uid: number; readonly start: string; readonly comm: string; readonly raw: string }

function listingRows(stdout: string): { rows: Row[]; malformed: string | null } {
    const rows: Row[] = [];
    let malformed: string | null = null;
    for (const line of stdout.split('\n')) {
        if (!line.trim()) continue;
        const match = PS_LINE.exec(line);
        if (!match) { malformed ??= line; continue; }
        const [, pid, uid, start, weekday, month, day, hour, minute, second, year, comm] = match;
        const monthIndex = MONTHS.indexOf(month);
        const date = new Date(0);
        date.setUTCFullYear(Number(year), monthIndex, Number(day));
        if (!WEEKDAYS.includes(weekday) || monthIndex < 0 || date.getUTCDate() !== Number(day) ||
            Number(hour) > 23 || Number(minute) > 59 || Number(second) > 60) malformed ??= line;
        rows.push({ pid: Number(pid), uid: Number(uid), start: start.replace(/\s+/g, ' '), comm: comm.trimEnd(), raw: line });
    }
    return { rows, malformed };
}

/** Every nonblank line as a row, or null if any line is not one. */
export function parseListing(stdout: string): Row[] | null {
    const { rows, malformed } = listingRows(stdout);
    return malformed === null ? rows : null;
}

const key = (identity: ServiceIdentity) => `${identity.pid}|${identity.start}|${identity.uid}`;
const ACCOUNTING_NAME = /^\((.+)\)$/;

/** Why a same-UID row could be the service without matching its exact path, or null. */
function serviceAmbiguity(row: Row): Unknown | null {
    if (row.comm === VM_SERVICE_PATH) return null;
    if (row.comm.includes(VM_SERVICE_NAME))
        return { cause: 'service-name-ambiguous', detail: `pid ${row.pid} names the VM service without its exact path`, raw: row.raw };
    const accounting = ACCOUNTING_NAME.exec(row.comm);
    if (accounting && VM_SERVICE_NAME.startsWith(accounting[1]))
        return { cause: 'service-args-unreadable', detail: `pid ${row.pid} shows only the accounting name ${row.comm}`, raw: row.raw };
    return null;
}

/** One observation phase: its own control child, its listings and the control's cleanup. */
class Phase {
    #child: ControlChild | null = null;
    #pid: number | null = null;
    #row: string | null = null;
    #start: string | null = null;
    #exited = false;
    #exit: { code: number | null; signal: string | null } | null = null;
    #exitedAt = Infinity;
    #signal: ControlRecord['signal'] = 'none';
    #confirmed: ControlRecord['exit'] = null;
    #onExit: (() => void) | null = null;
    #rawSamples: RawSample[] = [];

    constructor(private readonly deps: Required<ServiceObserverDeps>, private readonly window: ObservationWindow) {}

    evidence(): PhaseEvidence {
        const control = Object.freeze({ pid: this.#pid, row: this.#row, signal: this.#signal, exit: this.#confirmed });
        return freeze({ control, rawSamples: freeze([...this.#rawSamples]) });
    }

    #report() { this.window.report?.(this.evidence()); }

    /** Bound the wait even when a lister ignores its timeout or cancellation. */
    #wait<T>(untilAt: number, fallback: T, work: (settle: (value: T) => void) => void, signal?: AbortSignal): Promise<T> {
        const { clock } = this.deps;
        if (clock.now() >= untilAt || signal?.aborted) return Promise.resolve(fallback);
        return new Promise(done => {
            let settled = false;
            const settle = (value: T) => {
                if (settled) return;
                settled = true;
                cancel();
                signal?.removeEventListener('abort', stop);
                done(value);
            };
            const stop = () => settle(fallback);
            const cancel = clock.after(untilAt - clock.now(), stop);
            signal?.addEventListener('abort', stop, { once: true });
            work(value => settle(clock.now() < untilAt && !signal?.aborted ? value : fallback));
        });
    }

    /** Starts the control and waits, within the budget, for it to be running. */
    async start(untilAt: number): Promise<Unknown | null> {
        if (this.deps.clock.now() >= untilAt || this.window.signal?.aborted)
            return { cause: 'budget-exhausted', detail: 'no time is left to start the control', raw: null };
        let child: ControlChild;
        try { child = this.deps.spawnControl(); }
        catch (error) { return { cause: 'control-spawn-failed', detail: `the control could not start: ${(error as Error).message}`, raw: null }; }
        this.#child = child;
        // A native spawn that succeeded already has its PID, even before the spawn event.
        if (typeof child.pid === 'number' && Number.isSafeInteger(child.pid) && child.pid > 0) this.#pid = child.pid;
        child.once('exit', (code, signal) => {
            this.#exited = true;
            this.#exitedAt = this.deps.clock.now();
            this.#exit = { code, signal };
            this.#onExit?.();
        });
        const ready = new Promise<string | null>(done => {
            child.once('spawn', () => done(null));
            child.once('error', error => done(`the control could not start: ${error.message}`));
        });
        const started = await this.#wait<string | null>(untilAt, 'the control did not start in time', settle => {
            void ready.then(settle);
        }, this.window.signal);
        if (started !== null) return { cause: 'control-spawn-failed', detail: started, raw: null };
        if (!Number.isSafeInteger(child.pid) || (child.pid as number) <= 0) return { cause: 'control-spawn-failed', detail: 'the control has no PID', raw: null };
        this.#pid = child.pid as number;
        return null;
    }

    /** One listing, checked for the control and for any ambiguous service row, then the exact-path services. */
    async sample(untilAt: number): Promise<{ ok: true; identities: ServiceIdentity[] } | Unknown> {
        const timeoutMs = Math.min(SERVICE_LIMITS.listingMaxMs, untilAt - this.deps.clock.now());
        if (timeoutMs <= 0) return { cause: 'budget-exhausted', detail: 'no time is left for a listing', raw: null };
        const controller = new AbortController();
        const failed = (reason: string): ListingResult => ({ ok: false, reason });
        let listing: ListingResult;
        try {
            listing = await this.#wait<ListingResult>(Math.min(untilAt, this.deps.clock.now() + timeoutMs), failed('the listing exceeded its budget or was cancelled'), settle => {
                Promise.resolve().then(() => this.deps.lister(timeoutMs, controller.signal)).then(settle, error => settle(failed(`the listing failed: ${(error as Error).message}`)));
            }, this.window.signal);
        } finally { controller.abort(); }
        if (!listing.ok) return { cause: 'listing-failed', detail: listing.reason, raw: null };
        const { rows, malformed } = listingRows(listing.stdout);
        const mine = rows.filter(row => row.pid === this.#pid);
        const candidates = rows.filter(row => row.uid === this.deps.uid)
            .map(row => ({ row, ambiguity: serviceAmbiguity(row) }))
            .filter(({ row, ambiguity }) => row.comm === VM_SERVICE_PATH || ambiguity !== null);
        this.#rawSamples.push(freeze({
            controlRows: freeze(mine.map(row => row.raw)),
            serviceRows: freeze(candidates.map(({ row }) => row.raw)),
        }));
        if (malformed !== null) return { cause: 'listing-malformed', detail: 'ps printed a line that is not a process row', raw: malformed };
        if (mine.length === 0) return { cause: 'control-row-missing', detail: `no row for the control pid ${this.#pid}`, raw: null };
        if (mine.length > 1) return { cause: 'control-row-duplicate', detail: `${mine.length} rows for the control pid ${this.#pid}`, raw: mine.map(row => row.raw).join('\n') };
        const [control] = mine;
        if (control.uid !== this.deps.uid) return { cause: 'control-row-mismatch', detail: `the control is listed with uid ${control.uid}, not ${this.deps.uid}`, raw: control.raw };
        if (control.comm !== CONTROL_COMMAND) return { cause: 'control-row-mismatch', detail: `the control is listed as ${control.comm}, not ${CONTROL_COMMAND}`, raw: control.raw };
        if (this.#start === null) { this.#start = control.start; this.#row = control.raw; }
        else if (control.start !== this.#start) return { cause: 'control-start-changed', detail: `the control's start changed from ${this.#start} to ${control.start}`, raw: control.raw };

        const identities: ServiceIdentity[] = [];
        for (const { row, ambiguity } of candidates) {
            if (ambiguity) return ambiguity;
            if (row.comm === VM_SERVICE_PATH) identities.push(Object.freeze({ pid: row.pid, uid: row.uid, start: row.start, executable: row.comm }));
        }
        return { ok: true, identities };
    }

    /** Ends the control through its own handle and confirms its exit by `untilAt`. */
    async finish(untilAt: number): Promise<Unknown | null> {
        const child = this.#child;
        if (!child || this.#pid === null) return null;
        if (this.#exited || child.exitCode !== null || child.signalCode !== null) {
            this.#confirmed = this.#exit ?? { code: child.exitCode, signal: child.signalCode };
            this.#report();
            return { cause: 'control-exited-early', detail: 'the control ended before the observer did', raw: null };
        }
        let sent = false;
        try { sent = child.kill('SIGKILL'); } catch { sent = false; }
        this.#signal = sent ? 'sent' : 'failed';
        this.#confirmed = 'unconfirmed';
        this.#report();
        const confirmed = this.#exitedAt < untilAt || await this.#wait(untilAt, false, settle => {
            this.#onExit = () => settle(this.#exitedAt < untilAt);
        });
        this.#onExit = null;
        this.#confirmed = confirmed ? this.#exit : 'unconfirmed';
        this.#report();
        if (!sent) return { cause: 'control-signal-failed', detail: 'the control could not be signalled', raw: null };
        if (!confirmed) return { cause: 'control-exit-unconfirmed', detail: 'the control did not confirm its exit in time', raw: null };
        return null;
    }

}

const freeze = <T extends object>(value: T): T => Object.freeze(value);

export function createServiceObserver(options: ServiceObserverDeps = {}): ServiceObserver {
    const deps: Required<ServiceObserverDeps> = {
        lister: options.lister ?? systemLister,
        spawnControl: options.spawnControl ?? systemSpawnControl,
        clock: options.clock ?? systemClock,
        uid: options.uid ?? process.geteuid?.() ?? -1,
    };

    async function baseline(budgetMs: number, window: ObservationWindow = {}): Promise<BaselineResult> {
        const phase = new Phase(deps, window);
        const now = deps.clock.now();
        const endAt = window.deadlineAt ?? now + Math.max(0, budgetMs);
        const listCutoff = endAt - Math.min(SERVICE_LIMITS.cleanupReserveMs, Math.max(0, endAt - now) / 2);
        let problem: Unknown | null = null, identities: ServiceIdentity[] = [];
        let cleanup: Promise<Unknown | null> | undefined;
        const finish = () => cleanup ??= phase.finish(endAt).catch(error => ({ cause: 'control-exit-unconfirmed' as const, detail: String(error), raw: null }));
        const starting = phase.start(listCutoff);
        window.signal?.addEventListener('abort', finish, { once: true });
        if (window.signal?.aborted) void finish();
        try {
            problem = await starting;
            if (!problem) {
                const sampled = await phase.sample(listCutoff);
                if ('ok' in sampled) identities = sampled.identities; else problem = sampled;
            }
        } catch (error) {
            problem = { cause: 'listing-failed', detail: `the baseline failed: ${(error as Error).message}`, raw: null };
        }
        window.signal?.removeEventListener('abort', finish);
        const cleanupProblem = await finish();
        problem ??= cleanupProblem;
        const evidence = phase.evidence();
        return problem ? freeze({ ok: false as const, ...problem, ...evidence }) : freeze({ ok: true as const, identities: freeze(identities), ...evidence });
    }

    async function afterExit(base: Extract<BaselineResult, { ok: true }>, window: ObservationWindow = {}): Promise<ServiceObservation> {
        const endAt = window.deadlineAt ?? deps.clock.now() + SERVICE_LIMITS.phaseMs;
        const pollCutoff = endAt - (SERVICE_LIMITS.phaseMs - SERVICE_LIMITS.pollingMs);
        const known = new Set(base.identities.map(key));
        const phase = new Phase(deps, window);
        const seen = new Map<string, ServiceIdentity>();
        let problem: Unknown | null = null, last: ServiceIdentity[] = [], samples = 0;
        try {
            problem = await phase.start(pollCutoff);
            while (!problem) {
                const sampled = await phase.sample(pollCutoff);
                samples++;
                if (!('ok' in sampled)) { problem = sampled; break; }
                last = sampled.identities.filter(identity => !known.has(key(identity)));
                for (const identity of last) seen.set(key(identity), identity);
                if (last.length === 0) break;
                // Poll again only if the next listing could still finish before the cutoff.
                if (deps.clock.now() + SERVICE_LIMITS.pollIntervalMs >= pollCutoff) break;
                await sleep(deps.clock, SERVICE_LIMITS.pollIntervalMs);
            }
        } catch (error) {
            problem = { cause: 'listing-failed', detail: `the observation failed: ${(error as Error).message}`, raw: null };
        }
        const cleanup = await phase.finish(endAt).catch(error => ({ cause: 'control-exit-unconfirmed' as const, detail: String(error), raw: null }));
        problem ??= cleanup;
        const evidence = phase.evidence();
        if (problem) return freeze({ result: 'unknown' as const, ...problem, samples, ...evidence });
        const lastKeys = new Set(last.map(key));
        const transient = freeze([...seen.values()].filter(identity => !lastKeys.has(key(identity))));
        return last.length === 0
            ? freeze({ result: 'clean' as const, transient, samples, ...evidence })
            : freeze({ result: 'survivors' as const, identities: freeze(last), transient, samples, ...evidence });
    }

    return Object.freeze({ baseline, afterExit });
}
