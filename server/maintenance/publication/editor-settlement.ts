import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { MaintenanceStop } from './maintenance-stop';
import { committedPayloads, type DetachedPayload } from './hook-payloads';
import { psRendering, readCwd, readHolders, readProcesses, type ProcessRow } from './clone-process-scan';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { MaintenanceEditorClone, MaintenanceEditorHookObservation, MaintenanceEditorSettlement, MaintenancePublicationCandidate } from '../../../src/shared';

type Execute = typeof command;

/**
 * The harness's own watch of an editor clone (#612): which committed hook programs ran detached in it, and whether
 * the clone is quiet before its handback. A detached program (the CMS Graphify rebuild, up to 600 seconds) starts a
 * new session, so the worker's process-group check cannot see it and it can outlive the editor. The watch scans the
 * host's processes from before the editor launches until a scan after it returns finds nothing working in the clone,
 * or the deadline passes. Its evidence is the harness's own scans, never a file or report the editor wrote.
 */
/** `now` stamps the record; the deadline runs on the host's monotonic clock. */
export interface WatchTiming { interval: number; settleInterval: number; deadline: number; now: () => Date; uid: number }
/** One scan a second through the editor's run, one every two seconds after it; 11 minutes covers the rebuild's own 600-second limit. */
export const WATCH_TIMING = Object.freeze({ interval: 1000, settleInterval: 2000, deadline: 11 * 60 * 1000 });
/** The rebuild's output, digested before and after: what it changed, not whether it ran. */
const OUTPUT = 'graphify-out/graph.json';

const digest = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const fileDigest = (path: string) => {
    const stat = lstatSync(path, { throwIfNoEntry: false });
    if (!stat) return 'absent';
    if (!stat.isFile() || stat.isSymbolicLink()) return 'not a regular file';
    try { return digest(readFileSync(path)); } catch { return 'unreadable'; }
};
const inside = (path: string, root: string) => path === root || path.startsWith(root + sep);

export class EditorHookWatch {
    private payloads: DetachedPayload[] = [];
    private readonly observations: MaintenanceEditorHookObservation[] = [];
    private readonly live = new Map<number, MaintenanceEditorHookObservation>();
    private readonly unrecognized = new Set<number>();
    private readonly reasons: string[] = [];
    private scans = 0;
    private failedScans = 0;
    private holdersAtEnd = 0;
    private window: 'whole' | 'partial' = 'partial';
    private startedAt = '';
    private before = '';
    private returnedAt?: Date;
    private returnedTick?: number;
    private wake?: () => void;
    private loop?: Promise<MaintenanceEditorSettlement>;
    private readonly timing: WatchTiming;

    constructor(private readonly execute: Execute, private readonly editor: Pick<MaintenanceEditorClone, 'root' | 'worktree' | 'base'>, timing: Partial<WatchTiming> = {}) {
        this.timing = { ...WATCH_TIMING, now: () => new Date(), uid: process.getuid?.() ?? -1, ...timing };
    }

    /** Right before the editor launches: the committed hook programs and the output, then a scan each interval. */
    async start(): Promise<void> {
        if (this.loop) return;
        this.window = 'whole';
        // One loop from here on, even if a settlement is asked for before the programs are read.
        const prepared = this.prepare();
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
     * The clone's settlement. A watch that never started (the editor ran in an earlier service, or only cleanup is
     * left) begins now, with a partial window that can credit no hook.
     */
    settle(): Promise<MaintenanceEditorSettlement> {
        if (!this.loop) this.loop = this.prepare().then(() => { this.returned(); return this.run(); });
        else this.returned();
        return this.loop;
    }

    private async prepare(): Promise<void> {
        this.startedAt = this.timing.now().toISOString();
        this.before = fileDigest(resolve(this.editor.worktree, OUTPUT));
        try { this.payloads = await committedPayloads(this.execute, this.editor.worktree, this.editor.base); }
        catch (error) { this.reasons.push(`the committed hooks could not be read (${String(error).slice(0, 160)})`); }
        for (const payload of this.payloads) if (payload.unreadable) this.reasons.push(`${payload.hook}: ${payload.unreadable}`);
    }

    private async run(): Promise<MaintenanceEditorSettlement> {
        let settled = false;
        while (true) {
            const returned = this.returnedTick;
            settled = await this.scan(returned !== undefined);
            if (returned !== undefined && (settled || performance.now() - returned >= this.timing.deadline)) break;
            // The editor's return ends the wait at once, so its first settling scan does not lag.
            await new Promise<void>(done => {
                const timer = setTimeout(done, returned !== undefined ? this.timing.settleInterval : this.timing.interval);
                this.wake = () => { clearTimeout(timer); done(); };
            });
            this.wake = undefined;
        }
        return this.report(settled);
    }

    /** The committed program this process runs, when its arguments end with exactly that program and it leads its own session. */
    private linked(row: ProcessRow): DetachedPayload | undefined {
        if (row.pgid !== row.pid) return undefined;
        return this.payloads.find(payload => payload.text && row.args.endsWith(` -c ${psRendering(payload.text)}`));
    }

    /** One scan. After the editor returned, whether it found the clone settled. A scan that cannot be read settles nothing. */
    private async scan(after: boolean): Promise<boolean> {
        const at = this.timing.now().toISOString();
        this.scans++;
        let rows: Map<number, ProcessRow>;
        try { rows = await readProcesses(this.execute); } catch { this.failedScans++; return false; }
        for (const [pid, seen] of this.live) {
            const row = rows.get(pid);
            if (row && digest(row.args) === seen.argsSha256) seen.lastSeen = at;
            else { seen.goneBy = at; this.live.delete(pid); }
        }
        let failed = false;
        for (const row of rows.values()) {
            if (this.live.has(row.pid)) continue;
            const payload = this.linked(row);
            if (!payload) continue;
            // The same program run from any other checkout is not this clone's.
            const cwd = await readCwd(this.execute, row.pid).catch(() => undefined);
            if (cwd === undefined) { failed = true; continue; }
            if (!inside(cwd, this.editor.root)) continue;
            const seen: MaintenanceEditorHookObservation = { hook: payload.hook, payloadSha256: payload.sha256, pid: row.pid, pgid: row.pgid, argsSha256: digest(row.args), firstSeen: at, lastSeen: at };
            this.observations.push(seen);
            this.live.set(row.pid, seen);
        }
        if (after) {
            let holders: Set<number>;
            try { holders = await readHolders(this.execute, this.editor.root, this.timing.uid); } catch { this.failedScans++; return false; }
            for (const pid of holders) if (!this.live.has(pid)) this.unrecognized.add(pid);
            this.holdersAtEnd = holders.size;
            if (failed) { this.failedScans++; return false; }
            return !holders.size && !this.live.size;
        }
        if (failed) this.failedScans++;
        return false;
    }

    private report(settled: boolean): MaintenanceEditorSettlement {
        const reasons = [...this.reasons];
        if (this.window === 'partial') reasons.push('the watch began after the editor launched, so a hook program could have run unseen');
        if (this.failedScans) reasons.push(`${this.failedScans} of ${this.scans} scans could not be read`);
        if (this.unrecognized.size) reasons.push(`${this.unrecognized.size} process(es) no committed hook program explains worked in the clone after the editor returned`);
        if (!settled) reasons.push(`not settled within ${Math.round(this.timing.deadline / 1000)} seconds: ${this.holdersAtEnd} process(es) worked in the clone and ${this.live.size} hook program(s) still ran`);
        const outcome = !settled ? 'timed-out' : reasons.length ? 'inconclusive' : this.observations.length ? 'completed' : 'not-observed';
        return {
            outcome, settled, window: this.window,
            payloads: this.payloads.map(({ hook, sha256, unreadable }) => ({ hook, sha256, ...(unreadable ? { unreadable } : {}) })),
            observations: this.observations.map(seen => ({ ...seen })),
            scans: this.scans, failedScans: this.failedScans, unrecognizedHolders: this.unrecognized.size, holdersAtEnd: this.holdersAtEnd,
            outputs: { path: OUTPUT, before: this.before, after: fileDigest(resolve(this.editor.worktree, OUTPUT)) },
            startedAt: this.startedAt, returnedAt: (this.returnedAt ?? this.timing.now()).toISOString(), endedAt: this.timing.now().toISOString(), reasons,
        };
    }
}

/**
 * Settles a verified, not yet imported clone before its handback and records the settlement in its record. A settled
 * record is saved with the handback's own first record (`importing`): saving it sooner would also save the group's
 * unsaved position, which recovery reads as an accepted result. Not settled by the deadline: the record is saved
 * and an `authority` stop keeps the clone.
 */
export async function settleEditorClone(store: Store, progress: MaintenancePublicationCandidate, watch: EditorHookWatch): Promise<MaintenanceEditorSettlement | undefined> {
    const editor = progress.editor;
    if (!editor?.verified || editor.imported) return undefined;
    const settlement = await watch.settle();
    editor.settlements = [...(editor.settlements || []), settlement];
    if (!settlement.settled) {
        store.save();
        throw new MaintenanceStop('authority', `The editor clone ${editor.root} is still in use after the editor returned (${settlement.reasons.join('; ').slice(0, 300)}); preserve it for reconciliation`);
    }
    return settlement;
}
