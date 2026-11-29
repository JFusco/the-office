import { spawn as nodeSpawn, type ChildProcess, type SpawnOptions } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, constants, fchmodSync, fstatSync, lstatSync, openSync, readSync, realpathSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import type { RunDirectories } from '../run-directories';
import type { ValidatedRunnerPaths } from '../runner-root';
import { guestIdentity, type GuestIdentity } from './guest-identity';
import { launchDescription, serializeLaunchDescription, LaunchDescriptionError } from './launch-description';
import type { PacketReceipt } from './packet-file';
import { checkScratchDisk, createScratchDisk, type ScratchDiskFacts } from './scratch-disk';
import { VerdictFrameReader, type FrameRefusal, type FrameResult } from './verdict-frame';
import { createServiceObserver, NO_PHASE_EVIDENCE, systemClock, type BaselineResult, type Clock, type ServiceObservation, type ServiceObserver } from './vm-service';

/**
 * One guest attempt (#794): allocate the run's scratch disk, describe the guest, observe the VM
 * service, hand off once, run the signed guest launcher, and settle.
 *
 * The attempt is bounded by an absolute deadline taken at entry. Creating the scratch disk spends the
 * run, and the `guest-launch` marker, which the guest launcher consumes before creating a VM, makes
 * the hand-off single-use. The launcher's bytes are measured again immediately before it is started by
 * path, in an empty environment.
 *
 * The attempt settles once, on the join of three things: the child's confirmed exit, an orderly end of
 * its stdout, and the VM service observation. Only an `accepted` outcome carries a payload, and it
 * requires:
 * - a timely exit 0, with no interruption, I/O failure or signal sent;
 * - orderly EOF and a successful frame;
 * - a clean service observation.
 *
 * Verdict interpretation, accounting and eligibility keep their existing owners. Nothing here throws
 * for anything the child does. The only process ever signalled is the attempt's own launcher.
 */

export const LAUNCH_MARKER = 'guest-launch';
export const launchMarkerPath = (run: RunDirectories) => resolve(run.root, LAUNCH_MARKER);

export const LAUNCH_LIMITS = Object.freeze({
    /** After the deadline, how long the guest launcher has to stop its own guest before TERM. */
    stopGraceMs: 15_000,
    termGraceMs: 5000,
    killGraceMs: 5000,
    drainMs: 10_000,
    stderrTailBytes: 65_536,
    launcherMaxBytes: 268_435_456,
});

export type LauncherSpawn = (command: string, args: readonly string[], options: SpawnOptions) => ChildProcess;

export interface GuestLaunchInput {
    readonly paths: ValidatedRunnerPaths;
    readonly run: RunDirectories;
    readonly identity: unknown;
    readonly boot: { readonly kernel: string; readonly initrd: string | null; readonly root: string };
    readonly packet: PacketReceipt;
    readonly deadlineSeconds: number;
    readonly signal?: AbortSignal;
    readonly spawn?: LauncherSpawn;
    readonly clock?: Clock;
    readonly observer?: ServiceObserver;
    readonly facts?: ScratchDiskFacts & { readonly closeMarker?: typeof closeSync };
}

export type LaunchCause =
    | 'interrupted' | 'deadline' | 'identity' | 'scratch' | 'description' | 'service-baseline' | 'handoff'
    | 'launcher.sha256' | 'spawn' | 'io' | 'exit' | 'stream-error' | 'stdout-not-drained' | 'launcher-exit-unconfirmed'
    | 'frame' | 'service';

export interface LaunchOutcome {
    readonly status: 'not-started' | 'refused' | 'accepted';
    readonly cause: LaunchCause | null;
    readonly detail: string | null;
    readonly spawned: boolean;
    readonly exit: { readonly code: number | null; readonly signal: string | null } | 'unconfirmed' | null;
    readonly signals: { readonly attempted: readonly string[]; readonly sent: readonly string[] };
    readonly stream: 'eof' | 'stream-error' | 'not-drained' | null;
    readonly frame: FrameRefusal | 'ok' | null;
    readonly stderr: { readonly tail: string; readonly dropped: number };
    readonly baseline: BaselineResult | null;
    readonly service: ServiceObservation | null;
    readonly payload?: Uint8Array;
}

const NO_STDERR = Object.freeze({ tail: '', dropped: 0 });
const NO_SIGNALS = Object.freeze({ attempted: Object.freeze([]), sent: Object.freeze([]) });

function outcome(status: LaunchOutcome['status'], cause: LaunchCause | null, detail: string | null, rest: Partial<LaunchOutcome> = {}): LaunchOutcome {
    return Object.freeze({
        status, cause, detail, spawned: false, exit: null, signals: NO_SIGNALS, stream: null, frame: null,
        stderr: NO_STDERR, baseline: null, service: null, ...rest,
    });
}
const message = (error: unknown) => error instanceof Error ? error.message : String(error);
const ignoreLateError = () => { /* the attempt has settled */ };

/** The launcher's bytes, read through a descriptor that refused to follow a final link, and their SHA-256. */
function measureLauncher(path: string): string {
    if (realpathSync(path) !== path) throw new Error(`${path} is not a physical path`);
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile()) throw new Error(`${path} is not a regular file`);
        if (stat.size > LAUNCH_LIMITS.launcherMaxBytes) throw new Error(`${path} is over ${LAUNCH_LIMITS.launcherMaxBytes} bytes`);
        const hash = createHash('sha256'), buffer = Buffer.alloc(1_048_576);
        for (;;) {
            const count = readSync(fd, buffer, 0, buffer.length, null);
            if (count === 0) break;
            hash.update(buffer.subarray(0, count));
        }
        return hash.digest('hex');
    } finally { closeSync(fd); }
}

interface Marker { readonly path: string; readonly dev: number; readonly ino: number }

function createMarker(run: RunDirectories, close: typeof closeSync = closeSync): Marker {
    const path = launchMarkerPath(run);
    const fd = openSync(path, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o400);
    let marker: Marker | null = null;
    try {
        try {
            const { dev, ino } = fstatSync(fd);
            marker = Object.freeze({ path, dev, ino });
            fchmodSync(fd, 0o400);
        } finally { close(fd); }
    } catch (error) {
        retireMarker(marker);
        throw error;
    }
    return marker;
}

/** Bound injected observers while giving the real phase time to report its control cleanup. */
function observeBaseline(observer: ServiceObserver, clock: Clock, deadlineAt: number, signal?: AbortSignal) {
    return new Promise<{ baseline: BaselineResult; stop: 'interrupted' | 'deadline' | null }>(done => {
        const controller = new AbortController();
        let evidence = NO_PHASE_EVIDENCE;
        let stop: 'interrupted' | 'deadline' | null = null;
        let settled = false;
        const refused = (detail: string): BaselineResult =>
            Object.freeze({ ok: false, cause: 'listing-failed', detail, raw: null, ...evidence });
        const settle = (baseline: BaselineResult) => {
            if (settled) return;
            settled = true;
            cancel();
            signal?.removeEventListener('abort', onAbort);
            done({ baseline, stop });
        };
        const expire = () => {
            stop ??= 'deadline';
            controller.abort();
            settle(refused('the baseline did not finish before the deadline'));
        };
        const onAbort = () => {
            stop ??= clock.now() >= deadlineAt ? 'deadline' : 'interrupted';
            controller.abort();
        };
        const cancel = clock.after(deadlineAt - clock.now(), expire);
        signal?.addEventListener('abort', onAbort, { once: true });
        if (signal?.aborted) onAbort();
        if (clock.now() >= deadlineAt) { expire(); return; }
        if (stop !== null) { settle(refused('the baseline was cancelled')); return; }
        const finish = (baseline: BaselineResult) => {
            if (settled) return;
            if (clock.now() >= deadlineAt) expire();
            else settle(baseline);
        };
        Promise.resolve().then(() => observer.baseline(deadlineAt - clock.now(), {
            deadlineAt, signal: controller.signal,
            report: receipt => { if (!settled) evidence = receipt; },
        })).then(finish, error => finish(refused(message(error))));
    });
}

/** Removes the marker only if it is still this attempt's own, unused one. */
function retireMarker(marker: Marker | null): void {
    if (!marker) return;
    try {
        const stat = lstatSync(marker.path);
        if (stat.isFile() && stat.dev === marker.dev && stat.ino === marker.ino) unlinkSync(marker.path);
    } catch { /* consumed or gone */ }
}

export async function runGuestLauncher(input: GuestLaunchInput): Promise<LaunchOutcome> {
    const clock = input.clock ?? systemClock;
    const observer = input.observer ?? createServiceObserver({ clock });
    const seconds = input.deadlineSeconds;
    if (!Number.isSafeInteger(seconds) || seconds < 1 || seconds > 3600)
        return outcome('refused', 'description', 'deadlineSeconds must be an integer from 1 to 3600');
    const deadlineAt = clock.now() + seconds * 1000;
    const aborted = () => input.signal?.aborted === true;
    const expired = () => clock.now() >= deadlineAt;

    if (aborted()) return outcome('refused', 'interrupted', 'the attempt was interrupted before it began');
    if (expired()) return outcome('refused', 'deadline', 'the deadline passed before the attempt began');

    let identity: GuestIdentity;
    try { identity = guestIdentity(input.identity); }
    catch (error) { return outcome('refused', 'identity', message(error)); }

    let scratch;
    try { scratch = createScratchDisk(input.paths, input.run, input.facts); }
    catch (error) { return outcome('refused', 'scratch', message(error)); }

    let bytes: Buffer;
    try {
        bytes = serializeLaunchDescription(launchDescription({
            identity, run: input.run, kernelPath: input.boot.kernel, initrdPath: input.boot.initrd, rootPath: input.boot.root,
            packet: input.packet, scratch, deadlineSeconds: seconds,
        }));
    } catch (error) {
        return outcome('refused', 'description', error instanceof LaunchDescriptionError ? `${error.field}: ${error.reason}` : message(error));
    }

    const { baseline, stop } = await observeBaseline(observer, clock, deadlineAt, input.signal);
    const baselineStop = stop ?? (expired() ? 'deadline' : aborted() ? 'interrupted' : null);
    if (baselineStop) return outcome('refused', baselineStop, 'the attempt stopped during the service baseline', { baseline });
    if (!baseline.ok) return outcome('refused', 'service-baseline', `${baseline.cause}: ${baseline.detail}`, { baseline });

    let marker: Marker | null = null;
    try {
        checkScratchDisk(input.paths, input.run, scratch, input.facts);
        marker = createMarker(input.run, input.facts?.closeMarker);
    } catch (error) { return outcome('refused', 'handoff', message(error), { baseline }); }

    try {
        const measured = measureLauncher(identity.launcher.path);
        if (measured !== identity.launcher.sha256) {
            retireMarker(marker);
            return outcome('refused', 'launcher.sha256', `the guest launcher at ${identity.launcher.path} is not the identity's`, { baseline });
        }
    } catch (error) {
        retireMarker(marker);
        return outcome('refused', 'launcher.sha256', message(error), { baseline });
    }

    // The last check before dispatch reads the clock itself, whether or not a timer has fired.
    if (aborted()) { retireMarker(marker); return outcome('refused', 'interrupted', 'the attempt was interrupted before dispatch', { baseline }); }
    if (expired()) { retireMarker(marker); return outcome('refused', 'deadline', 'the deadline passed before dispatch', { baseline }); }

    return attempt({ input, clock, observer, baseline, marker, bytes, deadlineAt, launcherPath: identity.launcher.path });
}

interface AttemptContext {
    readonly input: GuestLaunchInput;
    readonly clock: Clock;
    readonly observer: ServiceObserver;
    readonly baseline: Extract<BaselineResult, { ok: true }>;
    readonly marker: Marker;
    readonly bytes: Buffer;
    readonly deadlineAt: number;
    readonly launcherPath: string;
}

function attempt(ctx: AttemptContext): Promise<LaunchOutcome> {
    const { input, clock, observer, baseline, marker } = ctx;
    return new Promise<LaunchOutcome>(done => {
        const reader = new VerdictFrameReader(input.run.id);
        const cancels: (() => void)[] = [];
        const attempted: string[] = [], sent: string[] = [];
        let child: ChildProcess;
        let spawned = false, exited = false, settled = false, termStarted = false;
        let exit: { code: number | null; signal: string | null } | null = null;
        let drainAt = Infinity;
        let latched: { cause: LaunchCause; detail: string } | null = null;
        let stream: 'eof' | 'stream-error' | 'not-drained' | null = null;
        let frame: FrameResult | null = null, frameRefusal: FrameRefusal | null = null;
        let service: ServiceObservation | null = null, serviceDone = false;
        const tail: Buffer[] = [];
        let tailBytes = 0, dropped = 0;

        const latch = (cause: LaunchCause, detail: string) => { latched ??= { cause, detail }; };
        const after = (ms: number, callback: () => void) => {
            if (!settled) cancels.push(clock.after(ms, () => { if (!settled) callback(); }));
        };
        const onAbort = () => { latch('interrupted', 'the attempt was interrupted'); beginTerm(); };

        const release = () => {
            for (const cancel of cancels.splice(0)) cancel();
            input.signal?.removeEventListener('abort', onAbort);
            if (!child) return;
            child.on('error', ignoreLateError);
            child.off('spawn', onSpawn).off('error', onChildError).off('exit', onExit);
            for (const pipe of [child.stdin, child.stdout, child.stderr]) pipe?.on('error', ignoreLateError);
            child.stdin?.off('error', onStdinError);
            child.stdout?.off('data', onStdoutData).off('end', onStdoutEnd).off('error', onStdoutError).off('close', onStdoutClose);
            child.stderr?.off('data', onStderrData).off('error', onStderrError);
            for (const pipe of [child.stdin, child.stdout, child.stderr]) { try { pipe?.destroy(); } catch { /* released */ } }
        };
        const stderrTail = () => {
            const all = Buffer.concat(tail);
            return Object.freeze({ tail: all.toString('utf8'), dropped });
        };
        const settle = (result: LaunchOutcome) => {
            if (settled) return;
            settled = true;
            release();
            done(result);
        };
        const common = (): Partial<LaunchOutcome> => ({
            spawned, signals: Object.freeze({ attempted: Object.freeze([...attempted]), sent: Object.freeze([...sent]) }),
            stderr: stderrTail(), baseline,
        });

        const send = (signal: NodeJS.Signals) => {
            attempted.push(signal);
            let ok = false;
            try { ok = child.kill(signal); } catch { ok = false; }
            if (ok) sent.push(signal);
        };
        function beginTerm() {
            if (settled || termStarted || exited || !spawned) return;
            termStarted = true;
            send('SIGTERM');
            after(LAUNCH_LIMITS.termGraceMs, () => {
                if (exited) return;
                send('SIGKILL');
                after(LAUNCH_LIMITS.killGraceMs, () => {
                    if (exited) return;
                    retireMarker(marker);
                    settle(outcome('refused', 'launcher-exit-unconfirmed', 'the guest launcher did not confirm its exit after KILL',
                        { ...common(), exit: 'unconfirmed', stream, frame: frameRefusal }));
                });
            });
        }

        const finishIfJoined = () => {
            if (settled || !exited || stream === null || !serviceDone) return;
            const frameReport: LaunchOutcome['frame'] = frame ? (frame.ok ? 'ok' : frame.reason) : frameRefusal;
            const base = { ...common(), exit, stream, frame: frameReport, service };
            let refusal: { cause: LaunchCause; detail: string } | null = latched;
            if (!refusal && sent.length + attempted.length > 0) refusal = { cause: 'io', detail: 'a signal was sent to the guest launcher' };
            if (!refusal && stream !== 'eof') refusal = { cause: stream === 'not-drained' ? 'stdout-not-drained' : 'stream-error', detail: `stdout ended as ${stream}` };
            if (!refusal && (exit!.code !== 0 || exit!.signal !== null)) refusal = { cause: 'exit', detail: `the guest launcher exited ${exit!.code ?? exit!.signal}` };
            if (!refusal && !(frame && frame.ok)) refusal = { cause: 'frame', detail: `the verdict frame was refused: ${frameReport}` };
            if (!refusal && service?.result !== 'clean') refusal = { cause: 'service', detail: `the VM service observation is ${service?.result ?? 'missing'}` };
            if (refusal) { settle(outcome('refused', refusal.cause, refusal.detail, base)); return; }
            settle(outcome('accepted', null, null, { ...base, payload: (frame as Extract<FrameResult, { ok: true }>).payload }));
        };

        const onExit = (code: number | null, signal: NodeJS.Signals | null) => {
            if (settled || exited) return;
            const exitAt = clock.now();
            if (exitAt >= ctx.deadlineAt) latch('deadline', 'the guest launcher exit was first observed after the deadline');
            exited = true;
            drainAt = exitAt + LAUNCH_LIMITS.drainMs;
            exit = Object.freeze({ code, signal });
            retireMarker(marker);
            // The pipe's write end can outlive the launcher in the VM service: bound the drain.
            after(drainAt - clock.now(), () => { if (stream === null) { stream = 'not-drained'; finishIfJoined(); } });
            let evidence = NO_PHASE_EVIDENCE;
            const serviceUnknown = (detail: string): ServiceObservation =>
                Object.freeze({ result: 'unknown', cause: 'listing-failed', detail, raw: null, samples: evidence.rawSamples.length, ...evidence });
            const timedOut = () => serviceUnknown('the VM service observation did not finish in time');
            const recordService = (observation: ServiceObservation) => {
                if (settled || serviceDone) return;
                service = clock.now() < drainAt ? observation : timedOut();
                serviceDone = true;
                finishIfJoined();
            };
            after(drainAt - clock.now(), () => recordService(timedOut()));
            Promise.resolve().then(() => observer.afterExit(baseline, {
                deadlineAt: drainAt,
                report: receipt => { if (!settled && !serviceDone && clock.now() < drainAt) evidence = receipt; },
            })).then(recordService, error => recordService(serviceUnknown(message(error))));
            finishIfJoined();
        };

        try {
            child = (input.spawn ?? (nodeSpawn as LauncherSpawn))(ctx.launcherPath, ['run'], {
                cwd: input.run.root, env: {}, shell: false, stdio: ['pipe', 'pipe', 'pipe'],
            });
        } catch (error) {
            retireMarker(marker);
            settle(outcome('not-started', 'spawn', message(error), { baseline }));
            return;
        }

        // Node sets the PID synchronously when the spawn succeeded; a failed spawn has none.
        if (typeof child.pid === 'number') spawned = true;
        const onSpawn = () => {
            spawned = true;
            if (latched && latched.cause !== 'deadline') beginTerm();
        };
        const onChildError = (error: Error) => {
            if (!spawned && !exited) {
                retireMarker(marker);
                settle(outcome('not-started', 'spawn', message(error), { ...common(), spawned: false }));
                return;
            }
            latch('io', `the guest launcher failed: ${message(error)}`);
            beginTerm();
        };
        const onStdoutData = (chunk: Buffer) => {
            const refusal = reader.push(new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength));
            if (refusal) frameRefusal ??= refusal;
        };
        const onStdoutEnd = () => {
            if (stream !== null) return;
            stream = clock.now() < drainAt ? 'eof' : 'not-drained';
            if (stream === 'eof') frame = reader.end();
            finishIfJoined();
        };
        const onStdoutError = () => {
            if (stream === null) stream = 'stream-error';
            latch('stream-error', 'the guest launcher stdout failed');
            beginTerm();
            finishIfJoined();
        };
        const onStdoutClose = () => {
            if (stream !== null) return;
            stream = 'stream-error';
            latch('stream-error', 'the guest launcher stdout closed without an orderly end');
            beginTerm();
            finishIfJoined();
        };
        const onStderrData = (chunk: Buffer) => {
            tail.push(Buffer.from(chunk));
            tailBytes += chunk.byteLength;
            while (tailBytes > LAUNCH_LIMITS.stderrTailBytes) {
                const excess = tailBytes - LAUNCH_LIMITS.stderrTailBytes, first = tail[0];
                if (first.byteLength <= excess) { tail.shift(); tailBytes -= first.byteLength; dropped += first.byteLength; }
                else { tail[0] = first.subarray(excess); tailBytes -= excess; dropped += excess; }
            }
        };
        const onStderrError = () => { latch('io', 'the guest launcher stderr failed'); beginTerm(); };
        const onStdinError = () => { latch('io', 'the guest launcher stdin failed'); beginTerm(); };

        child.on('spawn', onSpawn).on('error', onChildError).on('exit', onExit);
        child.stdout?.on('data', onStdoutData).on('end', onStdoutEnd).on('error', onStdoutError).on('close', onStdoutClose);
        child.stderr?.on('data', onStderrData).on('error', onStderrError);
        child.stdin?.on('error', onStdinError);

        input.signal?.addEventListener('abort', onAbort, { once: true });
        if (input.signal?.aborted) onAbort();
        after(ctx.deadlineAt - clock.now(), () => {
            if (exited) return;
            latch('deadline', 'the deadline passed with the guest launcher still running');
            after(LAUNCH_LIMITS.stopGraceMs, () => { if (!exited) beginTerm(); });
        });

        try { child.stdin?.end(ctx.bytes); }
        catch { latch('io', 'the description could not be written'); beginTerm(); }
    });
}
