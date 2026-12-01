import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, ftruncateSync, lstatSync, openSync, readFileSync, writeSync } from 'node:fs';
import { resolve } from 'node:path';
import { MaintenanceStop } from './maintenance-stop';
import { SampledEditorWatch } from './sampled-editor-watch';
import { sampledWitnessFactory } from './sampled-witness-policy';
import { accountedSamples, latestAccountedSample, verifySampleBytes } from './sampled-settlement-readback';
import { isRecordedRoot } from './clone-root';
import { committedPayloads, type DetachedPayload } from './hook-payloads';
import { instanceOf, readHolders, readProcessMeta, readProgramMatch, type ProcessMeta } from './clone-process-scan';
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
/** `now` stamps the record; the deadline runs on `tick`, the host's monotonic clock, from the editor's return. */
export interface WatchTiming { interval: number; settleInterval: number; deadline: number; now: () => Date; tick: () => number; uid: number }
/** One scan every two seconds; 11 minutes after the editor returns covers the rebuild's own 600-second limit. */
export const WATCH_TIMING = Object.freeze({ interval: 2000, settleInterval: 2000, deadline: 11 * 60 * 1000 });

const digest = (text: string) => createHash('sha256').update(text).digest('hex');
/**
 * The watch's own record of the programs it linked, in the clone root: outside the editor's writable roots and outside
 * the store. One line per link or end, appended as each is seen and never rewritten, so a recovery after a crash
 * before any settlement still follows every link, and no end is lost.
 */
const CHECKPOINT = 'office-editor-watch.log';
/** The checkpoint's size limit: a batch that would cross it is not appended, and the clone stops instead. */
const CHECKPOINT_LIMIT = 4 * 1024 * 1024;
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** A process start as `ps` prints it under `LC_ALL=C`: a real calendar date, its own weekday, every field in range. */
const isStart = (value: unknown) => {
    const match = typeof value === 'string' ? /^([A-Z][a-z]{2}) ([A-Z][a-z]{2}) (\d{1,2}) (\d{2}):(\d{2}):(\d{2}) (\d{4})$/.exec(value) : null;
    if (!match || !DAYS.includes(match[1]) || !MONTHS.includes(match[2])) return false;
    const [day, hour, minute, second, year] = [match[3], match[4], match[5], match[6], match[7]].map(Number), month = MONTHS.indexOf(match[2]);
    const date = new Date(Date.UTC(year, month, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month && date.getUTCDate() === day && date.getUTCDay() === DAYS.indexOf(match[1])
        && hour <= 23 && minute <= 59 && second <= 59;
};
/** A time as the watch writes it: exactly an ISO string that reads back as itself (no 30 February). */
const isTime = (value: unknown) => typeof value === 'string' && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString() === value;
const isPid = (value: unknown) => Number.isSafeInteger(value) && (value as number) > 0;
const isDigest = (value: unknown) => typeof value === 'string' && /^[0-9a-f]{64}$/.test(value);
const LINKED = ['event', 'hook', 'payloadSha256', 'pid', 'pgid', 'processStart', 'argsSha256', 'firstSeen', 'lastSeen'], ENDED = ['event', 'pid', 'processStart', 'goneBy'];
/** The checkpoint's descriptor writes, replaceable by an isolated test. */
export const checkpointWrites = {
    write: (fd: number, data: Buffer) => { let at = 0; while (at < data.length) at += writeSync(fd, data, at, data.length - at); },
    truncate: (fd: number, size: number) => ftruncateSync(fd, size),
};
/** No host read takes longer than this, and none outlasts the settling deadline. */
const READ_LIMIT = 10000;

export class EditorHookWatch {
    private payloads: DetachedPayload[] = [];
    private readonly observations: MaintenanceEditorHookObservation[] = [];
    /** Linked programs not yet seen gone, by process instance. */
    private readonly live = new Map<string, MaintenanceEditorHookObservation>();
    /** Every process instance seen working in the clone after the editor returned; unrecognized unless it was linked. */
    private readonly sightings = new Set<string>();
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
    private finished = false;
    /** The settling deadline passed during a scan: no further read starts. */
    private expired = false;
    /** Links and ends seen but not yet checkpointed. */
    private pending: string[] = [];
    private checkpointFailed = false;
    /** A failed append whose cut-back also failed: that file (by device and inode) and the size to restore it to. */
    private cutBack?: { size: number; dev: number; ino: number };
    /** The committed hooks were read when the watch started. */
    private payloadsRead = false;
    private readonly timing: WatchTiming;

    /**
     * `seed`: programs an earlier settlement of this clone saw running and never saw end. They are followed by
     * process instance, wherever they now work, until they end.
     */
    constructor(private readonly execute: Execute, private readonly editor: Pick<MaintenanceEditorClone, 'root' | 'identity' | 'worktree' | 'base'>,
        timing: Partial<WatchTiming> = {}, seed: readonly MaintenanceEditorHookObservation[] = []) {
        this.timing = { ...WATCH_TIMING, now: () => new Date(), tick: () => performance.now(), uid: process.getuid?.() ?? -1, ...timing };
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
            payloads => { this.payloads = payloads; this.payloadsRead = true; for (const payload of payloads) if (payload.unreadable) this.reasons.push(`${payload.hook}: ${payload.unreadable}`); },
            error => { this.reasons.push(`the committed hooks could not be read (${String(error).slice(0, 160)})`); });
        this.loop = prepared.then(() => this.run());
        await prepared;
    }

    /** The editor returned, or failed: from the next scan on, the watch settles the clone. */
    returned(): void {
        if (this.returnedAt) return;
        this.returnedAt = this.timing.now();
        this.returnedTick = this.timing.tick();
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
            return this.loop;
        }
        this.returned();
        // A watch that already settled before this handback asked (across the scheduler's yield) scans once more now.
        if (!this.finished) return this.loop;
        return this.loop.then(result => result.settled ? this.rescan() : result);
    }

    /** One more scan at the handback, outside the deadline: a holder or a linked program still running unsettles it. */
    private async rescan(): Promise<MaintenanceEditorSettlement> {
        const clear = await this.scan(true, false);
        if (!clear) this.reasons.push('a scan at the handback found the clone in use, or could not be read');
        return this.report(clear);
    }

    /** What is left of the settling deadline, or no limit before the editor returns and under recovery's one scan. */
    private remaining(): number {
        if (this.returnedTick === undefined || this.timing.deadline === 0) return Infinity;
        return this.returnedTick + this.timing.deadline - this.timing.tick();
    }

    private async run(): Promise<MaintenanceEditorSettlement> {
        let settled = false;
        while (true) {
            const returned = this.returnedTick;
            const clear = await this.scan(returned !== undefined, true);
            let wait = this.timing.interval;
            if (returned !== undefined) {
                // A clear scan settles only when it finished by the deadline; recovery's zero deadline is its one scan.
                if (clear && !this.expired && this.remaining() >= 0) { settled = true; break; }
                if (this.expired || this.timing.deadline === 0 || this.remaining() <= 0) break;
                wait = Math.min(this.timing.settleInterval, this.remaining());
            } else if (this.returnedTick !== undefined) continue; // The editor returned during this scan: settle at once.
            // The editor's return ends the wait at once, so its first settling scan does not lag.
            await new Promise<void>(done => {
                const timer = setTimeout(done, wait);
                this.wake = () => { clearTimeout(timer); done(); };
            });
            this.wake = undefined;
        }
        this.finished = true;
        return this.report(settled);
    }

    /** Each distinct committed program once: the helper compares a process's arguments with these. */
    private programs(): string[] {
        return [...new Set(this.payloads.flatMap(payload => payload.text === undefined ? [] : [payload.text]))];
    }

    /**
     * One scan. The process table is read before and after the clone's working-directory inventory and each candidate's
     * arguments, so a candidate's directory and arguments belong to the instance both reads show. Only processes
     * working in the clone, leading their own session, have their arguments read. After the editor returned: whether the
     * scan found the clone settled. A scan that cannot be read, or a candidate it could not classify, settles nothing.
     * `budgeted`: no read starts once the settling deadline has passed, and none may outlast it.
     */
    private async scan(after: boolean, budgeted: boolean): Promise<boolean> {
        const at = this.timing.now().toISOString();
        this.scans++;
        // Whether this scan's sample began: its first host read started.
        let sampled = false;
        // A deadline that passed before the sample began leaves the earlier scans' coverage whole. A sample it cut short
        // has no complete inventory and classification, so it is a failed scan.
        const fail = () => { if (sampled || !this.expired) this.failedScans++; return false; };
        // Links and ends already seen are written first: that needs no host read.
        this.flush();
        // The time the next read may take; once the deadline has passed, no read starts and the scan stops.
        const limit = () => {
            const left = budgeted ? this.remaining() : Infinity;
            if (left <= 0) { this.expired = true; throw new Error('The settling deadline passed'); }
            sampled = true;
            return Math.max(1, Math.min(READ_LIMIT, Math.floor(left)));
        };
        let before: Map<number, ProcessMeta>, holders: Set<number>, afterwards: Map<number, ProcessMeta>;
        // Whether the inventory read happens after the editor returned: its sightings then count, even when the scan
        // began before the return.
        let sighted = false;
        try {
            before = await readProcessMeta(this.execute, limit());
            sighted = this.returnedTick !== undefined;
            holders = await readHolders(this.execute, this.editor.root, this.timing.uid, limit());
        } catch { return fail(); }
        // What this scan knows of the clone's holders, kept even when a later read fails.
        if (sighted) this.holdersAtEnd = holders.size;
        // Each sighting, by the instance the reads show, or by id alone when they show none or two.
        const sight = (last?: Map<number, ProcessMeta>) => {
            if (!sighted) return;
            for (const pid of holders) {
                const first = before.get(pid), second = last?.get(pid);
                const one = first && second && instanceOf(first) !== instanceOf(second) ? undefined : (second ?? first);
                this.sightings.add(one ? instanceOf(one) : `${pid}@unknown`);
            }
        };
        let failed = false;
        const programs = this.programs();
        const fresh: { meta: ProcessMeta; match?: Awaited<ReturnType<typeof readProgramMatch>>; unread: boolean }[] = [];
        try {
            for (const pid of holders) {
                const meta = before.get(pid);
                if (!meta) continue; // Started after the first read: the next scan sees it.
                if (this.live.has(instanceOf(meta))) continue;
                // A detached program leads its own session (`s` in its state) and its own group; nothing else is linked.
                // An unlinked holder is classified again every scan: a child can start its session or its program
                // (keeping its id and start time) after a sample that showed neither.
                if (meta.pgid !== pid || !meta.state.includes('s') || !programs.length) continue;
                const timeout = limit();
                try { fresh.push({ meta, match: await readProgramMatch(this.execute, pid, programs, timeout), unread: false }); }
                catch { fresh.push({ meta, unread: true }); }
            }
            afterwards = await readProcessMeta(this.execute, limit());
        } catch { sight(); return fail(); }
        sight(afterwards);
        // A holder whose id names another process in the second read than in the first: the scan cannot say which held it.
        for (const pid of holders) {
            const first = before.get(pid), last = afterwards.get(pid);
            if (first && last && instanceOf(first) !== instanceOf(last)) failed = true;
        }
        for (const { meta, match, unread } of fresh) {
            const now = afterwards.get(meta.pid), same = !!now && instanceOf(now) === instanceOf(meta);
            // Its record could not be read, or another process took its id between the reads: unclassified.
            if (unread || (now && !same)) { failed = true; continue; }
            if (!match) continue;
            // A matching record from an instance that did not outlast the reads names no one process.
            if (!same) { failed = true; continue; }
            const program = programs[match.index];
            if (program === undefined) { failed = true; continue; }
            const matches = this.payloads.filter(payload => payload.text === program);
            const hooks = [...new Set(matches.map(payload => payload.hook))].sort();
            const seen: MaintenanceEditorHookObservation = { hook: hooks.join('|'), payloadSha256: matches[0].sha256, pid: meta.pid, pgid: meta.pgid, processStart: meta.start,
                argsSha256: digest(JSON.stringify(['-c', program])), firstSeen: at, lastSeen: at, ...(hooks.length > 1 ? { ambiguous: true as const } : {}) };
            if (hooks.length > 1) this.reasons.push(`process ${meta.pid} runs a program committed in ${hooks.join(' and ')}, so which hook ran is not known`);
            this.observations.push(seen);
            this.live.set(instanceOf(meta), seen);
            this.pending.push(JSON.stringify({ event: 'linked', ...seen }));
        }
        // A linked program ends when its instance is gone; changed displayed arguments do not end it.
        for (const [key, seen] of this.live) {
            const now = afterwards.get(seen.pid);
            if (now && instanceOf(now) === key) seen.lastSeen = at;
            else {
                seen.goneBy = at;
                this.live.delete(key);
                this.pending.push(JSON.stringify({ event: 'ended', pid: seen.pid, processStart: seen.processStart, goneBy: at }));
            }
        }
        // A link or end not yet checkpointed is retried at the start of each scan; until it is written, no scan settles.
        this.flush();
        if (failed || this.pending.length || this.cutBack !== undefined) return fail();
        if (!after) return false;
        return !holders.size && !this.live.size;
    }

    /**
     * Appends the links and ends not yet written to the clone root's checkpoint, only while the root is still this
     * clone's (its physical directory and marker) and the checkpoint is a private regular file.
     */
    private flush(): boolean {
        if (!this.pending.length && this.cutBack === undefined) return true;
        const path = resolve(this.editor.root, CHECKPOINT);
        let fd: number | undefined;
        try {
            if (!isRecordedRoot(this.editor)) throw new Error('the clone root is no longer the recorded clone');
            // One descriptor for the checks, the append and any cut-back: never a link, always the file it validated.
            fd = openSync(path, constants.O_WRONLY | constants.O_APPEND | constants.O_CREAT | constants.O_NOFOLLOW, 0o600);
            const stat = fstatSync(fd);
            if (!stat.isFile() || stat.nlink !== 1) throw new Error('the checkpoint is not a private regular file');
            // A cut-back that failed before is finished first, on that same file only; until then nothing more is appended.
            if (this.cutBack) {
                if (stat.dev !== this.cutBack.dev || stat.ino !== this.cutBack.ino) throw new Error('the checkpoint is no longer the file a cut-back is owed to');
                checkpointWrites.truncate(fd, this.cutBack.size);
                this.cutBack = undefined;
            }
            const size = fstatSync(fd).size, batch = Buffer.from(this.pending.map(line => `${line}\n`).join(''));
            if (!batch.length) return true;
            // A batch that would make the checkpoint unreadable is not appended: the clone then stops with its record saved.
            if (size + batch.length > CHECKPOINT_LIMIT) throw new Error('the checkpoint is full');
            try { checkpointWrites.write(fd, batch); }
            catch (error) {
                // A partial append is cut back, so the file only ever holds whole lines; a failed cut-back is retried first.
                try { checkpointWrites.truncate(fd, size); } catch { this.cutBack = { size, dev: stat.dev, ino: stat.ino }; }
                throw error;
            }
            this.pending = [];
            return true;
        } catch (error) {
            // One reason for the cause; `failedScans` counts the repeats.
            if (!this.checkpointFailed) this.reasons.push(`the linked programs could not be checkpointed (${String(error).slice(0, 120)})`);
            this.checkpointFailed = true;
            return false;
        } finally {
            if (fd !== undefined) try { closeSync(fd); } catch { /* the next flush opens it again */ }
        }
    }

    private report(settled: boolean): MaintenanceEditorSettlement {
        const reasons = [...this.reasons];
        if (this.window === 'partial') reasons.push('the watch began after the editor launched, so a hook program could have run unseen');
        if (this.failedScans) reasons.push(`${this.failedScans} of ${this.scans} scans could not be read`);
        const linked = new Set(this.observations.map(seen => instanceOf({ pid: seen.pid, start: seen.processStart })));
        const unrecognized = [...this.sightings].filter(key => !linked.has(key)).length;
        if (unrecognized) reasons.push(`${unrecognized} process(es) no committed hook program explains worked in the clone after the editor returned`);
        if (!settled) reasons.push(`not settled within ${Math.round(this.timing.deadline / 1000)} seconds of the editor's return: ${this.holdersAtEnd} process(es) worked in the clone and ${this.live.size} hook program(s) still ran`);
        const outcome = !settled ? 'timed-out' : reasons.length ? 'inconclusive' : this.observations.length ? 'completed' : 'not-observed';
        // What the watch could see: anything less leaves a program it never linked possibly running outside the clone.
        const coverage = this.window === 'whole' && this.payloadsRead && !this.payloads.some(payload => payload.unreadable) && !this.failedScans && !this.checkpointFailed
            && !unrecognized ? 'complete' : 'incomplete';
        return {
            outcome, settled, window: this.window, coverage,
            payloads: this.payloads.map(({ hook, sha256, unreadable }) => ({ hook, sha256, ...(unreadable ? { unreadable } : {}) })),
            observations: this.observations.map(seen => ({ ...seen })),
            scans: this.scans, failedScans: this.failedScans, unrecognizedHolders: unrecognized, holdersAtEnd: this.holdersAtEnd,
            startedAt: this.startedAt, returnedAt: (this.returnedAt ?? this.timing.now()).toISOString(), endedAt: this.timing.now().toISOString(), reasons,
        };
    }
}

/**
 * The watches this service started, per store and clone identity, so a handback after the scheduler's yield settles
 * on the watch that saw the editor's whole run. A restarted service has none, and settles with a partial window.
 */
type EditorWatch = { native?: import('../../workers/editor-native-observation').EditorNativeObserver; start(): Promise<void>; returned(success?: boolean): void; settle(): Promise<MaintenanceEditorSettlement> };
type WatchClone = Pick<MaintenanceEditorClone, 'identity' | 'root' | 'worktree' | 'base' | 'watchVersion' | 'sampledWatch'>;
const watches = new WeakMap<object, Map<string, EditorWatch>>();
export function launchWatch(store: Store, execute: Execute, editor: WatchClone, timing: Partial<WatchTiming> = {}): EditorWatch {
    if (editor.watchVersion !== undefined && editor.watchVersion !== 1 && editor.watchVersion !== 2)
        throw new MaintenanceStop('authority', 'The editor watch version is unsupported');
    const watch = editor.watchVersion === 2
        ? new SampledEditorWatch(execute, editor, timing, sampledWitnessFactory(store, editor))
        : new EditorHookWatch(execute, editor, timing);
    const held = watches.get(store) ?? new Map<string, EditorWatch>();
    if (editor.watchVersion === 2 && held.has(editor.identity))
        throw new MaintenanceStop('authority', 'The sampled editor already has a launch watch');
    held.set(editor.identity, watch);
    watches.set(store, held);
    return watch;
}
/** This service's watch of the clone, taken once: a later settlement of the same clone starts a fresh, partial one. */
export function takeWatch(store: Store, editor: Pick<MaintenanceEditorClone, 'identity'>): EditorWatch | undefined {
    const held = watches.get(store), watch = held?.get(editor.identity);
    held?.delete(editor.identity);
    return watch;
}

/**
 * The programs the watch checkpointed in the clone root: each link, with any end recorded for it. None when the root or
 * the checkpoint is absent. A root that is no longer this clone's, or a checkpoint that is not a private regular file,
 * ends without a complete line, or has any line not exactly as the watch writes it, is refused: recovery then holds
 * the clone rather than proceed on liveness evidence it cannot read.
 */
export function checkpointedObservations(editor: Pick<MaintenanceEditorClone, 'root' | 'identity'>): MaintenanceEditorHookObservation[] {
    if (!lstatSync(editor.root, { throwIfNoEntry: false })) return [];
    const path = resolve(editor.root, CHECKPOINT);
    if (!isRecordedRoot(editor)) throw new Error(`The clone root ${editor.root} is no longer the recorded clone, so its liveness checkpoint is not read`);
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat) return [];
    if (!stat.isFile() || stat.nlink !== 1 || stat.size > CHECKPOINT_LIMIT) throw new Error(`The clone's liveness checkpoint ${path} is not a private regular file`);
    const text = readFileSync(path, 'utf8');
    // The watch creates the file only to append a line: an empty file, or one without its final newline, is a write cut short.
    if (!text.endsWith('\n')) throw new Error(`The clone's liveness checkpoint ${path} ends with an incomplete line`);
    const malformed = () => new Error(`The clone's liveness checkpoint ${path} is malformed`);
    const byInstance = new Map<string, MaintenanceEditorHookObservation>();
    for (const line of text.slice(0, -1).split('\n')) {
        let entry: Record<string, unknown>;
        try { entry = JSON.parse(line); } catch { throw malformed(); }
        if (!entry || typeof entry !== 'object' || Array.isArray(entry) || !isPid(entry.pid) || !isStart(entry.processStart)) throw malformed();
        const key = instanceOf({ pid: entry.pid as number, start: entry.processStart as string });
        const keys = Object.keys(entry);
        if (entry.event === 'linked') {
            const { event: _event, ...seen } = entry;
            const exact = keys.every(name => LINKED.includes(name) || (name === 'ambiguous' && entry.ambiguous === true)) && LINKED.every(name => keys.includes(name));
            if (!exact || typeof seen.hook !== 'string' || !/^[a-z-]+(\|[a-z-]+)*$/.test(seen.hook) || !isDigest(seen.payloadSha256) || !isPid(seen.pgid) || !isDigest(seen.argsSha256)
                || !isTime(seen.firstSeen) || !isTime(seen.lastSeen)) throw malformed();
            byInstance.set(key, { ...(seen as unknown as MaintenanceEditorHookObservation), ...(byInstance.get(key)?.goneBy ? { goneBy: byInstance.get(key)!.goneBy } : {}) });
        } else if (entry.event === 'ended') {
            if (keys.length !== ENDED.length || !ENDED.every(name => keys.includes(name)) || !isTime(entry.goneBy)) throw malformed();
            const known = byInstance.get(key);
            byInstance.set(key, known ? { ...known, goneBy: entry.goneBy as string }
                : { hook: '', payloadSha256: '', pid: entry.pid as number, pgid: entry.pid as number, processStart: entry.processStart as string, argsSha256: '', firstSeen: '', lastSeen: '', goneBy: entry.goneBy as string });
        } else throw malformed();
    }
    return [...byInstance.values()];
}

/**
 * The programs this clone's checkpoint and saved settlements saw running and never saw end: each process instance
 * once, as last recorded. An instance any record saw end is not followed again: an ended process does not return.
 */
export function unresolvedObservations(editor: Pick<MaintenanceEditorClone, 'root' | 'identity' | 'settlements'>): MaintenanceEditorHookObservation[] {
    const latest = new Map<string, MaintenanceEditorHookObservation>(), ended = new Set<string>();
    for (const seen of [...checkpointedObservations(editor), ...(editor.settlements || []).flatMap(settlement => settlement.observations)]) {
        if (!seen.processStart) continue;
        const key = instanceOf({ pid: seen.pid, start: seen.processStart });
        if (seen.goneBy) ended.add(key);
        latest.set(key, seen);
    }
    return [...latest].filter(([key]) => !ended.has(key)).map(([, seen]) => seen);
}

/**
 * Settles a verified, not yet imported clone before its handback. A settled clone's record is returned, not saved:
 * the handback saves it with its own intent (`importing`). Not settled by the deadline: the record is saved and an
 * `authority` stop keeps the clone.
 */
export async function settleEditorClone(store: Store, progress: MaintenancePublicationCandidate, watch: EditorWatch): Promise<MaintenanceEditorSettlement | undefined> {
    const editor = progress.editor;
    if (!editor?.verified || editor.imported) return undefined;
    const settlement = await watch.settle();
    if (editor.watchVersion === 2 && settlement.settled) {
        verifySampleBytes(editor, settlement);
        if (settlement.window === 'partial') {
            editor.settlements = [...(editor.settlements || []), settlement];
            store.save();
        }
    }
    if (settlement.settled) return settlement;
    editor.settlements = [...(editor.settlements || []), settlement];
    store.save();
    // The outcome comes before the reasons, so it survives any shortened report of the stop.
    throw new MaintenanceStop('authority', `The editor clone ${editor.root} is still in use after the editor returned; preserve it for reconciliation (${settlement.reasons.join('; ').slice(0, 300)})`);
}

/**
 * Whether durable records account for everything the clone's own watch could have seen: a saved settlement of a
 * whole-window watch with complete coverage, made at the handback's intent or by its stop. A restart leaves the
 * watch's memory, and so any link it saw but could not checkpoint, unknown; a record whose coverage was incomplete
 * cannot show that nothing it missed still runs, and no later scan can either. The programs a complete record lists
 * are followed until they clear. A clone made before the watch existed keeps its historical handling.
 */
export function watchAccounted(editor: Pick<MaintenanceEditorClone, 'watchVersion' | 'settlements' | 'sampledWatch'>): boolean {
    if (editor.watchVersion === 2) return accountedSamples(editor);
    return !editor.sampledWatch && (editor.watchVersion === undefined || (editor.watchVersion === 1 &&
        (editor.settlements || []).some(settlement => !settlement.sampledWatch && settlement.window === 'whole' && settlement.coverage === 'complete')));
}

export function recoveryWatch(store: Store, execute: Execute, editor: MaintenanceEditorClone): EditorWatch {
    const timing = { deadline: 0, now: () => store.clock.now() };
    if (editor.watchVersion === 2)
        return new SampledEditorWatch(execute, editor, timing, sampledWitnessFactory(store, editor), latestAccountedSample(editor));
    return new EditorHookWatch(execute, editor, timing, unresolvedObservations(editor));
}
/** An `authority` stop that holds the clone for reconciliation when its watch is not accounted for. */
export function assertAccounted(editor: MaintenanceEditorClone): void {
    if (!watchAccounted(editor))
        // The outcome comes first, so it survives any shortened report of the stop.
        throw new MaintenanceStop('authority', `The editor clone is held for reconciliation, neither handed back nor removed automatically: its own watch did not settle it before the service restarted, so whether a program it linked still runs cannot be shown (${editor.root})`);
}

/**
 * Before an imported clone is removed: its watch accounted for, then one scan, following every program an earlier
 * settlement saw running and never saw end, wherever it now works. A clone still in use is an `authority` stop that
 * keeps it for a later recovery.
 */
export async function assertQuietForRemoval(store: Store, execute: Execute, editor: MaintenanceEditorClone): Promise<void> {
    assertAccounted(editor);
    const quiet = await recoveryWatch(store, execute, editor).settle();
    if (editor.watchVersion === 2 && quiet.settled) verifySampleBytes(editor, quiet);
    if (!quiet.settled || editor.watchVersion === 2) {
        // The import is already saved, so this record publishes no position; it says why the removal waits.
        editor.settlements = [...(editor.settlements || []), quiet];
        store.save();
    }
    if (!quiet.settled) throw new MaintenanceStop('authority', `The editor clone ${editor.root} is still in use, so its removal waits for a later recovery (${quiet.reasons.join('; ').slice(0, 200)})`);
}
