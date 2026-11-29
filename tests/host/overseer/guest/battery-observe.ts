// What the host sees of one battery boot (#808): the scratch disk's identity and run header at spawn,
// Running from the launcher's own diagnostics, the serial byte count, controlled live samples of the
// VM service, and, for the lifecycle rows, the fixture's own SIGSTOP of its launcher child and the
// times the attempt actually sent TERM and KILL. It signals only the launcher child it spawned, and
// never the VM service. One monotonic clock (`performance.now`) orders every event.
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync } from 'node:fs';
import type { LaunchOutcome, LauncherSpawn } from '../../../../server/overseer/guest/launcher-run';
import { createServiceObserver, type BaselineResult, type ServiceIdentity } from '../../../../server/overseer/guest/vm-service';

export const SAMPLE_BUDGET_MS = 3000;
export const EXTENDED_POLL_MS = 60_000;
export const sameService = (a: ServiceIdentity, b: ServiceIdentity) => a.pid === b.pid && a.uid === b.uid && a.start === b.start && a.executable === b.executable;

export interface FileIdentity { readonly dev: number; readonly ino: number }
/** `headerSha256` is the digest of the scratch disk's first 512 bytes, before the guest erases them. */
export interface SpawnFacts { readonly scratch: FileIdentity; readonly packet: FileIdentity; readonly headerSha256: string }
export interface Sample { readonly at: number; readonly ok: boolean; readonly identities: readonly ServiceIdentity[]; readonly launcherAlive: boolean }

export interface ObserveOptions {
    readonly baseline: () => BaselineResult | null;
    readonly paths: { readonly scratch: string; readonly packet: string };
    /** Take a controlled live sample once the launcher reports Running (the teardown rows). */
    readonly liveSample: boolean;
    /** After the live sample: abort the attempt (interruption) or pause the launcher child (a launcher that cannot stop its guest). */
    readonly afterLive?: 'abort' | 'stop';
    readonly abort?: AbortController;
    /** Sample the same live service between the attempt's TERM and its KILL. */
    readonly sampleAfterTerm?: boolean;
    readonly launchChild?: typeof spawn;
    readonly clock?: () => number;
    readonly sample?: (budgetMs: number) => Promise<{ ok: boolean; identities: readonly ServiceIdentity[] }>;
}

export interface Observation {
    readonly running: boolean;
    readonly lifecycle: { readonly runningAt: number | null; readonly stopAt: number | null; readonly exitAt: number | null; readonly eofAt: number | null };
    readonly rawSerialBytes: number;
    readonly spawn: SpawnFacts | null;
    readonly live: Sample | null;
    readonly stopped: { readonly at: number; readonly ok: boolean } | null;
    readonly sends: readonly { readonly signal: string; readonly at: number; readonly ok: boolean }[];
    readonly afterTerm: Sample | null;
}

const identity = (path: string): FileIdentity => { const info = lstatSync(path); return { dev: info.dev, ino: info.ino }; };

/** The scratch disk's identity and its run header, read before the launcher starts the guest. */
export function spawnFacts(paths: ObserveOptions['paths']): SpawnFacts {
    const fd = openSync(paths.scratch, constants.O_RDONLY | constants.O_NOFOLLOW);
    try {
        const info = fstatSync(fd), header = Buffer.alloc(512);
        readSync(fd, header, 0, 512, 0);
        return { scratch: { dev: info.dev, ino: info.ino }, packet: identity(paths.packet), headerSha256: createHash('sha256').update(header).digest('hex') };
    } finally { closeSync(fd); }
}

const systemSample = (budgetMs: number) => createServiceObserver({}).baseline(budgetMs).then(
    result => result.ok ? { ok: true, identities: result.identities } : { ok: false, identities: [] }, () => ({ ok: false, identities: [] }));

export function observeBattery(options: ObserveOptions) {
    const sample = options.sample ?? systemSample;
    const now = options.clock ?? (() => performance.now());
    const lifecycle = { runningAt: null as number | null, stopAt: null as number | null, exitAt: null as number | null, eofAt: null as number | null };
    const state = { running: false, rawSerialBytes: 0, spawn: null as SpawnFacts | null, live: null as Sample | null,
        stopped: null as Observation['stopped'], sends: [] as { signal: string; at: number; ok: boolean }[], afterTerm: null as Sample | null };
    const pending: Promise<unknown>[] = [];
    let child: ReturnType<typeof spawn> | null = null;
    const alive = () => child !== null && child.exitCode === null && child.signalCode === null;
    const take = (): Promise<Sample> => sample(SAMPLE_BUDGET_MS).then(result => ({ at: now(), ok: result.ok, identities: result.identities, launcherAlive: alive() }));

    const observe: LauncherSpawn = (command, args, spawnOptions) => {
        state.spawn = spawnFacts(options.paths);
        const launched = (options.launchChild ?? spawn)(command, [...args], spawnOptions);
        child = launched;
        const kill = launched.kill.bind(launched);
        launched.kill = (signal?: NodeJS.Signals | number) => {
            const ok = kill(signal);
            state.sends.push({ signal: String(signal), at: now(), ok });
            if (signal === 'SIGTERM' && options.sampleAfterTerm && ok) pending.push(take().then(result => { state.afterTerm = result; }));
            return ok;
        };
        let trailing = '';
        launched.once('exit', () => { lifecycle.exitAt ??= now(); });
        launched.stdout?.once('end', () => { lifecycle.eofAt ??= now(); });
        launched.stdout?.on('data', (chunk: Buffer) => { state.rawSerialBytes += chunk.length; });
        launched.stderr?.on('data', (chunk: Buffer) => {
            const lines = (trailing + chunk.toString('utf8')).split('\n');
            trailing = lines.pop()!.slice(-4096);
            for (const line of lines) {
                let event;
                try { event = JSON.parse(line); } catch { continue; }
                if (event?.event === 'stop-request') lifecycle.stopAt ??= now();
                if (event?.event === 'exit') lifecycle.exitAt ??= now();
                if (state.running || event?.event !== 'started' || event.state !== 'running') continue;
                lifecycle.runningAt = now();
                state.running = true;
                if (!options.liveSample) continue;
                pending.push(take().then(result => {
                    state.live = result;
                    if (!alive() || lifecycle.stopAt !== null || lifecycle.exitAt !== null || lifecycle.eofAt !== null ||
                        !liveIdentity({ baseline: options.baseline() }, result)) return;
                    if (options.afterLive === 'stop') {
                        let ok = false;
                        try { ok = kill('SIGSTOP'); } catch { ok = false; }
                        state.stopped = { at: now(), ok };
                    }
                    if (options.afterLive === 'abort') options.abort?.abort();
                }));
            }
        });
        return launched;
    };

    return {
        spawn: observe,
        async evidence(): Promise<Observation> {
            await Promise.all(pending);
            return { ...state, lifecycle: { ...lifecycle }, sends: [...state.sends] };
        },
    };
}

/** The one service identity the live sample saw that the attempt's own baseline did not. */
export function liveIdentity(outcome: Pick<LaunchOutcome, 'baseline'>, live: Sample | null): ServiceIdentity | null {
    const baseline = outcome.baseline;
    if (!baseline?.ok || !live?.ok || !live.launcherAlive) return null;
    const fresh = live.identities.filter(item => !baseline.identities.some(old => sameService(old, item)));
    return fresh.length === 1 ? fresh[0] : null;
}

/** After a survivor, poll the same identity with the same rules until it is gone, for at most a minute. */
export async function extendedAbsence(targets: readonly ServiceIdentity[], sample = systemSample, limitMs = EXTENDED_POLL_MS) {
    const from = performance.now();
    const remaining = () => limitMs - (performance.now() - from);
    for (let budget = remaining(); budget > 0; budget = remaining()) {
        const result = await sample(Math.min(SAMPLE_BUDGET_MS, budget));
        if (result.ok && !result.identities.some(item => targets.some(target => sameService(item, target)))) return { goneAfterMs: Math.round(performance.now() - from) };
        await new Promise(done => setTimeout(done, Math.min(1000, Math.max(0, remaining()))));
    }
    return { goneAfterMs: null };
}
