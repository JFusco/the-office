import { createHash } from 'node:crypto';
import { basename } from 'node:path';
import { MaintenanceStop } from './maintenance-stop';
import { committedPayloads, type DetachedPayload } from './hook-payloads';
import { instanceOf, readArguments, readHolders, readProcessMeta, type ProcessMeta } from './clone-process-scan';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { MaintenanceEditorClone, MaintenanceEditorHookObservation, MaintenanceEditorSettlement, MaintenancePublicationCandidate } from '../../../src/shared';

type Execute = typeof command;

/**
 * The harness's own watch of an editor clone (#612): which committed hook programs ran detached in it, and whether
 * the clone is quiet before its handback. A detached program (the CMS Graphify rebuild, up to 600 seconds) starts a
 * new session, so the worker's process-group check cannot see it, and it can outlive the editor. The watch scans the
 * host's processes from before the editor launches until a scan after it returns finds nothing working in the clone
 * and every linked program gone, or the deadline passes. Its evidence is the harness's own scans, never a file or
 * report the editor wrote. A program seen to run and end is not a successful run: its exit status is not observable.
 */
/** `now` stamps the record; the deadline runs on the host's monotonic clock from the editor's return. */
export interface WatchTiming { interval: number; settleInterval: number; deadline: number; now: () => Date; uid: number }
/** One scan every two seconds; 11 minutes after the editor returns covers the rebuild's own 600-second limit. */
export const WATCH_TIMING = Object.freeze({ interval: 2000, settleInterval: 2000, deadline: 11 * 60 * 1000 });
/** The interpreter a supported launcher starts (`sys.executable`; a framework build runs as `Python`). */
const PYTHON = /^python(\d+(\.\d+)*)?$/i;

const digest = (text: string) => createHash('sha256').update(text).digest('hex');

export class EditorHookWatch {
    private payloads: DetachedPayload[] = [];
    private readonly observations: MaintenanceEditorHookObservation[] = [];
    /** Linked programs not yet seen gone, by process instance. */
    private readonly live = new Map<string, MaintenanceEditorHookObservation>();
    /** Instances already classified as no committed program, so their arguments are read once. */
    private readonly checked = new Set<string>();
    private readonly unrecognized = new Set<string>();
    private readonly reasons: string[] = [];
    private scans = 0;
    private failedScans = 0;
    private holdersAtEnd = 0;
    private window: 'whole' | 'partial' = 'partial';
    private startedAt = '';
    private returnedAt?: Date;
    private returnedTick?: number;
    private wake?: () => void;
    private loop?: Promise<MaintenanceEditorSettlement>;
    private readonly timing: WatchTiming;

    /**
     * `seed`: programs an earlier settlement of this clone saw running and never saw end. They are followed by
     * process instance, wherever they now work, until they end.
     */
    constructor(private readonly execute: Execute, private readonly editor: Pick<MaintenanceEditorClone, 'root' | 'worktree' | 'base'>,
        timing: Partial<WatchTiming> = {}, seed: readonly MaintenanceEditorHookObservation[] = []) {
        this.timing = { ...WATCH_TIMING, now: () => new Date(), uid: process.getuid?.() ?? -1, ...timing };
        for (const saved of seed) {
            if (saved.goneBy || !saved.processStart) continue;
            const seen = { ...saved };
            this.observations.push(seen);
            this.live.set(instanceOf({ pid: seen.pid, start: seen.processStart }), seen);
        }
    }

    /**
     * Right before the editor launches, on a clone the harness just verified: the committed hook programs, read
     * from its objects, then a scan each interval.
     */
    async start(): Promise<void> {
        if (this.loop) return;
        this.window = 'whole';
        this.startedAt = this.timing.now().toISOString();
        // One loop from here on, even if a settlement is asked for before the programs are read.
        const prepared = committedPayloads(this.execute, this.editor.worktree, this.editor.base).then(
            payloads => { this.payloads = payloads; for (const payload of payloads) if (payload.unreadable) this.reasons.push(`${payload.hook}: ${payload.unreadable}`); },
            error => { this.reasons.push(`the committed hooks could not be read (${String(error).slice(0, 160)})`); });
        this.loop = prepared.then(() => this.run());
        await prepared;
    }

    /** The editor returned, or failed: from the next scan on, the watch settles the clone. */
    returned(): void {
        if (this.returnedAt) return;
        this.returnedAt = this.timing.now();
        this.returnedTick = performance.now();
        this.wake?.();
    }

    /**
     * The clone's settlement. A watch that never started (the editor ran under an earlier service, or recovery)
     * begins now with a partial window: it reads nothing from the clone's Git, links no new program, and credits
     * nothing; it settles only on quiescence and on its seeded programs ending.
     */
    settle(): Promise<MaintenanceEditorSettlement> {
        if (!this.loop) {
            this.startedAt = this.timing.now().toISOString();
            this.returned();
            this.loop = this.run();
        } else this.returned();
        return this.loop;
    }

    private async run(): Promise<MaintenanceEditorSettlement> {
        let settled = false;
        while (true) {
            const returned = this.returnedTick;
            const clear = await this.scan(returned !== undefined);
            let wait = this.timing.interval;
            if (returned !== undefined) {
                const end = returned + this.timing.deadline;
                // A clear scan settles only when it finished by the deadline; recovery's zero deadline is its one scan.
                if (clear && (this.timing.deadline === 0 || performance.now() <= end)) { settled = true; break; }
                if (performance.now() >= end) break;
                wait = Math.min(this.timing.settleInterval, end - performance.now());
            } else if (this.returnedTick !== undefined) continue; // The editor returned during this scan: settle at once.
            // The editor's return ends the wait at once, so its first settling scan does not lag.
            await new Promise<void>(done => {
                const timer = setTimeout(done, wait);
                this.wake = () => { clearTimeout(timer); done(); };
            });
            this.wake = undefined;
        }
        return this.report(settled);
    }

    /**
     * The committed programs these exact arguments run: a Python interpreter, `-c`, and the program as the one final
     * argument, nothing else. More than one hook committing the same program leaves which hook ran unknown.
     */
    private matching(args: { executable: string; argv: string[] }): DetachedPayload[] {
        const { executable, argv } = args;
        if (argv.length !== 3 || argv[1] !== '-c' || !PYTHON.test(basename(executable)) || !PYTHON.test(basename(argv[0]))) return [];
        return this.payloads.filter(payload => payload.text !== undefined && payload.text === argv[2]);
    }

    /**
     * One scan. The process table is read before and after the clone's working-directory inventory and each candidate's
     * arguments, so a candidate's directory and arguments belong to the instance both reads show. Only processes
     * working in the clone, leading their own session, have their arguments read. After the editor returned: whether the
     * scan found the clone settled. A scan that cannot be read settles nothing.
     */
    private async scan(after: boolean): Promise<boolean> {
        const at = this.timing.now().toISOString();
        this.scans++;
        const fail = () => { this.failedScans++; return false; };
        let before: Map<number, ProcessMeta>, holders: Set<number>, afterwards: Map<number, ProcessMeta>;
        try {
            before = await readProcessMeta(this.execute);
            holders = await readHolders(this.execute, this.editor.root, this.timing.uid);
        } catch { return fail(); }
        let failed = false;
        const fresh: { meta: ProcessMeta; args?: { executable: string; argv: string[] } }[] = [];
        for (const pid of holders) {
            const meta = before.get(pid);
            if (!meta) continue; // Started after the first read: the next scan sees it.
            const key = instanceOf(meta);
            if (this.live.has(key) || this.checked.has(key)) continue;
            // A detached program leads its own session (`s` in its state) and its own group; nothing else is linked.
            if (meta.pgid !== pid || !meta.state.includes('s') || !this.payloads.some(payload => payload.text !== undefined)) { this.checked.add(key); continue; }
            fresh.push({ meta, args: await readArguments(this.execute, pid).catch(() => undefined) });
        }
        try { afterwards = await readProcessMeta(this.execute); } catch { return fail(); }
        for (const { meta, args } of fresh) {
            const now = afterwards.get(meta.pid), same = !!now && instanceOf(now) === instanceOf(meta);
            // Still running, but its arguments could not be read: unclassified.
            if (!args) { if (same) failed = true; continue; }
            const matches = this.matching(args);
            if (!matches.length) { if (same) this.checked.add(instanceOf(meta)); continue; }
            // A matching record from an instance that did not outlast the reads names no one process.
            if (!same) { failed = true; continue; }
            const hooks = [...new Set(matches.map(payload => payload.hook))].sort();
            const seen: MaintenanceEditorHookObservation = { hook: hooks.join('|'), payloadSha256: matches[0].sha256, pid: meta.pid, pgid: meta.pgid, processStart: meta.start,
                argsSha256: digest(JSON.stringify(args.argv)), firstSeen: at, lastSeen: at, ...(hooks.length > 1 ? { ambiguous: true as const } : {}) };
            if (hooks.length > 1) this.reasons.push(`process ${meta.pid} runs a program committed in ${hooks.join(' and ')}, so which hook ran is not known`);
            this.observations.push(seen);
            this.live.set(instanceOf(meta), seen);
        }
        // A linked program ends when its instance is gone; changed displayed arguments do not end it.
        for (const [key, seen] of this.live) {
            const now = afterwards.get(seen.pid);
            if (now && instanceOf(now) === key) seen.lastSeen = at;
            else { seen.goneBy = at; this.live.delete(key); }
        }
        if (failed) return fail();
        if (!after) return false;
        for (const pid of holders) {
            const meta = afterwards.get(pid) ?? before.get(pid), key = meta ? instanceOf(meta) : `${pid}@unknown`;
            if (!this.live.has(key)) this.unrecognized.add(key);
        }
        this.holdersAtEnd = holders.size;
        return !holders.size && !this.live.size;
    }

    private report(settled: boolean): MaintenanceEditorSettlement {
        const reasons = [...this.reasons];
        if (this.window === 'partial') reasons.push('the watch began after the editor launched, so a hook program could have run unseen');
        if (this.failedScans) reasons.push(`${this.failedScans} of ${this.scans} scans could not be read`);
        if (this.unrecognized.size) reasons.push(`${this.unrecognized.size} process(es) no committed hook program explains worked in the clone after the editor returned`);
        if (!settled) reasons.push(`not settled within ${Math.round(this.timing.deadline / 1000)} seconds of the editor's return: ${this.holdersAtEnd} process(es) worked in the clone and ${this.live.size} hook program(s) still ran`);
        const outcome = !settled ? 'timed-out' : reasons.length ? 'inconclusive' : this.observations.length ? 'completed' : 'not-observed';
        return {
            outcome, settled, window: this.window,
            payloads: this.payloads.map(({ hook, sha256, unreadable }) => ({ hook, sha256, ...(unreadable ? { unreadable } : {}) })),
            observations: this.observations.map(seen => ({ ...seen })),
            scans: this.scans, failedScans: this.failedScans, unrecognizedHolders: this.unrecognized.size, holdersAtEnd: this.holdersAtEnd,
            startedAt: this.startedAt, returnedAt: (this.returnedAt ?? this.timing.now()).toISOString(), endedAt: this.timing.now().toISOString(), reasons,
        };
    }
}

/**
 * The watches this service started, per store and clone identity, so a handback after the scheduler's yield settles
 * on the watch that saw the editor's whole run. A restarted service has none, and settles with a partial window.
 */
const watches = new WeakMap<object, Map<string, EditorHookWatch>>();
export function launchWatch(store: Store, execute: Execute, editor: Pick<MaintenanceEditorClone, 'identity' | 'root' | 'worktree' | 'base'>, timing: Partial<WatchTiming> = {}): EditorHookWatch {
    const watch = new EditorHookWatch(execute, editor, timing), held = watches.get(store) ?? new Map<string, EditorHookWatch>();
    held.set(editor.identity, watch);
    watches.set(store, held);
    return watch;
}
/** This service's watch of the clone, taken once: a later settlement of the same clone starts a fresh, partial one. */
export function takeWatch(store: Store, editor: Pick<MaintenanceEditorClone, 'identity'>): EditorHookWatch | undefined {
    const held = watches.get(store), watch = held?.get(editor.identity);
    held?.delete(editor.identity);
    return watch;
}

/**
 * The programs this clone's saved settlements saw running and never saw end: each process instance once, as its
 * latest settlement last recorded it, so an instance a later settlement saw end is not followed again.
 */
export function unresolvedObservations(editor: Pick<MaintenanceEditorClone, 'settlements'>): MaintenanceEditorHookObservation[] {
    const latest = new Map<string, MaintenanceEditorHookObservation>();
    for (const seen of (editor.settlements || []).flatMap(settlement => settlement.observations))
        if (seen.processStart) latest.set(instanceOf({ pid: seen.pid, start: seen.processStart }), seen);
    return [...latest.values()].filter(seen => !seen.goneBy);
}

/**
 * Settles a verified, not yet imported clone before its handback. A settled clone's record is returned, not saved:
 * the handback saves it with its own intent (`importing`). Not settled by the deadline: the record is saved and an
 * `authority` stop keeps the clone.
 */
export async function settleEditorClone(store: Store, progress: MaintenancePublicationCandidate, watch: EditorHookWatch): Promise<MaintenanceEditorSettlement | undefined> {
    const editor = progress.editor;
    if (!editor?.verified || editor.imported) return undefined;
    const settlement = await watch.settle();
    if (settlement.settled) return settlement;
    editor.settlements = [...(editor.settlements || []), settlement];
    store.save();
    // The outcome comes before the reasons, so it survives any shortened report of the stop.
    throw new MaintenanceStop('authority', `The editor clone ${editor.root} is still in use after the editor returned; preserve it for reconciliation (${settlement.reasons.join('; ').slice(0, 300)})`);
}

/**
 * Before an imported clone is removed: one scan, following every program an earlier settlement saw running and never
 * saw end, wherever it now works. A clone still in use is an `authority` stop that keeps it for a later recovery.
 */
export async function assertQuietForRemoval(store: Store, execute: Execute, editor: MaintenanceEditorClone): Promise<void> {
    const quiet = await new EditorHookWatch(execute, editor, { deadline: 0, now: () => store.clock.now() }, unresolvedObservations(editor)).settle();
    if (!quiet.settled) throw new MaintenanceStop('authority', `The editor clone ${editor.root} is still in use, so its removal waits for a later recovery (${quiet.reasons.join('; ').slice(0, 200)})`);
}
