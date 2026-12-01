import type { MaintenanceEditorClone, MaintenanceEditorSettlement } from '../../../src/shared';
import type { SampledWatchBinding } from '../../../src/contracts/maintenance-watch';
import type { command } from '../../workers/process';
import { WATCH_TIMING, type WatchTiming } from './editor-settlement';
import type { EditorNativeObserver } from '../../workers/editor-native-observation';
import { SAMPLE_BRACKET_MS } from './sampled-watch-history';
import { committedPayloads } from './hook-payloads';
import type { ProcessWitness } from './process-generation';
import { verifyEditorLeaderLifetime } from './editor-leader-lifetime';
import { sampledCwdBracket } from './sampled-cwd-bracket';
import { readSampledJournal, resumeSampledJournal, startSampledJournal, type SampledJournalPhase, type SampledJournalWriter } from './sampled-watch-journal';

type Editor = Pick<MaintenanceEditorClone, 'root' | 'worktree' | 'identity' | 'base' | 'sampledWatch'>;
type Settlement = MaintenanceEditorSettlement;
const READ_TIMEOUT = 10_000;

/** Scheduled metadata samples only. A holder creates an exit obligation, independent of the program it ran. */
export class SampledEditorWatch {
    private readonly timing: WatchTiming;
    private readonly witnessFactory: () => ProcessWitness;
    private readonly binding: SampledWatchBinding;
    private readonly linked = new Set<string>();
    private readonly active = new Set<string>();
    private readonly unknownPids = new Set<number>();
    private readonly reasons = new Set<string>();
    private payloads: Settlement['payloads'] = [];
    private journal?: SampledJournalWriter;
    private witness?: ProcessWitness;
    private starting?: Promise<void>;
    private loop?: Promise<Settlement>;
    private guard?: Promise<Settlement>;
    private last?: Settlement;
    private stopped = false;
    private failed = false;
    private abnormal = false;
    private startedAt = '';
    private returnedAt = '';
    private logicalReturn = false;
    private nativeWorker?: { id: string; pid: number; drained: boolean };
    private nextDue = 0;
    readonly native: EditorNativeObserver = {
        spawned: (id, pid) => {
            if (!this.journal || this.nativeWorker || this.logicalReturn || !Number.isSafeInteger(pid) || pid < 1 ||
                typeof id !== 'string' || !/^[A-Za-z0-9._:-]{1,128}$/.test(id)) return this.refuseNative();
            this.nativeWorker = { id, pid, drained: false };
            this.recordNative('spawned', true);
        },
        exited: (id, pid, code, signal) => {
            if (!this.nativeWorker || id !== this.nativeWorker.id || pid !== this.nativeWorker.pid ||
                this.returnedTick !== undefined) return this.refuseNative();
            this.markExit();
            this.recordNative('exited', code === 0 && signal === null);
        },
        drained: (id, pid, clean) => {
            if (!this.nativeWorker || id !== this.nativeWorker.id || pid !== this.nativeWorker.pid ||
                this.returnedTick === undefined || this.nativeWorker.drained) return this.refuseNative();
            this.nativeWorker.drained = true;
            this.recordNative('drained', clean === true);
        },
    };
    private returnedTick?: number;
    private wake?: () => void;
    private holdersAtEnd = 0;
    private scans = 0;
    private failedScans = 0;

    constructor(private readonly execute: typeof command, private readonly editor: Editor, timing: Partial<WatchTiming> = {},
        witnessFactory?: () => ProcessWitness, private readonly previousSettlement?: Settlement) {
        if (!witnessFactory) throw new Error('The sampled watch needs the qualified process witness factory');
        this.witnessFactory = witnessFactory;
        if (!editor.sampledWatch || editor.sampledWatch.cloneId !== editor.identity) throw new Error('The sampled watch has no matching editor binding');
        this.binding = { ...editor.sampledWatch };
        this.timing = { ...WATCH_TIMING, uid: process.getuid?.() ?? -1, now: () => new Date(), tick: () => performance.now(), ...timing };
    }

    start(): Promise<void> {
        if (this.previousSettlement) return Promise.reject(new Error('A recovery watch cannot establish the editor baseline'));
        return this.starting ??= this.baseline();
    }

    private async baseline() {
        this.startedAt = this.timing.now().toISOString();
        try {
            this.journal = startSampledJournal(this.editor.root, this.binding, this.timing.tick);
            this.payloads = (await committedPayloads(this.execute, this.editor.worktree, this.editor.base))
                .map(({ hook, sha256, unreadable }) => ({ hook, sha256, ...(unreadable ? { unreadable } : {}) }));
            if (this.payloads.some(row => row.unreadable)) throw new Error('The committed hook inputs were unreadable');
            this.witness = this.witnessFactory();
            if (!await this.sample('baseline') || this.returnedTick !== undefined) throw new Error('The sampled editor baseline was incomplete');
            this.loop = this.run();
        } catch {
            this.failed = true;
            await this.release(false);
            throw new Error('The sampled editor baseline was unavailable; the editor must remain stopped');
        }
    }

    private recordNative(event: 'spawned' | 'exited' | 'drained' | 'returned', ok: boolean) {
        if (!ok) this.abnormal = true;
        try { this.journal!.native(event, this.nativeWorker!.id, ok); }
        catch { this.failed = true; }
    }

    private refuseNative() {
        this.abnormal = true;
        try { this.journal?.native('refused', '', false); }
        catch { this.failed = true; }
    }

    private markExit() {
        this.returnedAt = this.timing.now().toISOString();
        this.returnedTick = this.timing.tick();
        this.wake?.();
    }

    /** Accounting and task parsing complete after the native exit and process-group drain. */
    returned(success?: boolean) {
        if (this.logicalReturn) {
            if (success !== true) this.refuseNative();
            return;
        }
        this.logicalReturn = true;
        if (!this.nativeWorker?.drained || this.returnedTick === undefined) this.refuseNative();
        else this.recordNative('returned', success === true);
        if (this.returnedTick === undefined) this.markExit();
        this.wake?.();
    }

    private wait(ms: number) {
        return new Promise<void>(done => {
            const timer = setTimeout(done, ms);
            this.wake = () => { clearTimeout(timer); done(); };
        }).finally(() => { this.wake = undefined; });
    }

    private async sample(phase: SampledJournalPhase, guard = false) {
        this.scans++;
        let began = false, unknown = false;
        const sightings = new Set<number>();
        const recordUnknown = () => {
            for (const pid of sightings) this.unknownPids.add(pid);
            unknown ||= sightings.size > 0;
        };
        const sight = (pids: Set<number>) => {
            this.holdersAtEnd = pids.size;
            for (const pid of pids) sightings.add(pid);
            if (this.returnedTick !== undefined) recordUnknown();
        };
        const end = this.timing.tick() + SAMPLE_BRACKET_MS;
        let readEnd = Infinity;
        const limit = () => {
            const until = this.returnedTick !== undefined && !guard && this.timing.deadline > 0
                ? Math.min(end, this.returnedTick + this.timing.deadline) : end;
            const now = this.timing.tick();
            if (now > readEnd) throw new Error('A process metadata read exceeded its time bound');
            const left = Math.floor(until - now);
            if (!Number.isFinite(left) || left < 1) throw new Error('The process sample expired');
            const timeout = Math.min(READ_TIMEOUT, left);
            readEnd = now + timeout;
            return timeout;
        };
        try {
            this.journal!.begin(phase);
            began = true;
            const result = await sampledCwdBracket(this.execute, this.editor.root, this.timing.uid, this.witness!, limit, sight, this.active);
            // Guard processes have a fresh helper. Its process generation counter cannot extend the original namespace.
            if (guard && (unknown || result.holders.length || result.ended.length)) throw new Error('Unexpected process during handback');
            const linked = result.holders.filter(key => !this.linked.has(key));
            for (const key of linked) { this.active.add(key); this.linked.add(key); }
            for (const key of result.ended) if (!this.active.delete(key)) throw new Error('An exit lacks a matching obligation');
            // A worker may spawn during a preparation bracket. Fence its observations too.
            const worker = this.nativeWorker;
            let live = true;
            if (worker && phase !== 'returned') {
                live = await verifyEditorLeaderLifetime(this.execute, worker.pid, limit,
                    () => !this.abnormal && this.nativeWorker === worker && this.returnedTick === undefined);
                if (!live) recordUnknown();
            }
            const complete = live && !this.abnormal && (phase === 'returned' || this.returnedTick === undefined);
            limit();
            // The PID is only a live lookup key. The original witness issues unique generation values.
            const generation = (key: string) => key.slice(key.indexOf('@') + 1);
            const accounted = this.journal!.finish({ complete, linked: linked.map(generation), ended: complete ? result.ended.map(generation) : [], unknown });
            if (!accounted) this.failedScans++;
            this.failed ||= !accounted || unknown;
            return accounted;
        } catch {
            if (this.nativeWorker && phase !== 'returned') recordUnknown();
            this.failed = true;
            this.failedScans++;
            this.reasons.add('The process sample could not be completed and checkpointed within its time bound');
            if (began) {
                try { this.journal!.finish({ complete: false, linked: [], ended: [], unknown }); }
                catch { /* A damaged or incomplete journal cannot provide a receipt. */ }
            }
            return false;
        }
    }

    private async run(): Promise<Settlement> {
        try {
            this.nextDue = this.timing.tick() + this.timing.interval;
            while (this.returnedTick === undefined) {
                const wait = this.nextDue - this.timing.tick();
                if (wait > 0) await this.wait(Math.ceil(wait));
                if (this.returnedTick !== undefined) break;
                if (this.timing.tick() < this.nextDue) continue;
                await this.sample(this.nativeWorker ? 'running' : 'preparing');
                const now = this.timing.tick();
                // Advance the original schedule past elapsed ticks. The journal independently
                // measures actual completion-to-completion gaps, including delayed timer wakes.
                this.nextDue += (1 + Math.floor((now - this.nextDue) / this.timing.interval)) * this.timing.interval;
            }
            for (;;) {
                const complete = await this.sample('returned');
                if (this.logicalReturn && (!complete || this.failed || !this.active.size || this.timing.deadline === 0)) break;
                const left = this.returnedTick! + this.timing.deadline - this.timing.tick();
                if (left <= 0 && this.timing.deadline > 0) {
                    if (!this.logicalReturn) this.refuseNative();
                    break;
                }
                await this.wait(this.timing.deadline > 0 ? Math.min(this.timing.settleInterval, left) : this.timing.settleInterval);
            }
            await this.release(true);
            return this.last = this.report(true);
        } finally { this.stopped = true; }
    }

    /** Close the observer before sealing; failure at either boundary disqualifies the receipt. */
    private async release(seal: boolean) {
        try { await this.witness?.close(); }
        catch { this.failed = true; seal = false; this.reasons.add('The process witness could not close cleanly'); }
        this.witness = undefined;
        if (!this.journal) return;
        try {
            // Leave an unusable file if teardown failed, even if the preceding bracket was clear.
            if (!seal) this.journal.begin('returned');
            this.journal.close();
        } catch { this.failed = true; }
        this.journal = undefined;
    }

    private report(whole: boolean): Settlement {
        const endedAt = this.timing.now().toISOString();
        const result: Settlement = {
            settled: false, window: whole ? 'whole' : 'partial', coverage: 'incomplete', outcome: 'inconclusive',
            payloads: this.payloads, observations: [], startedAt: this.startedAt, returnedAt: this.returnedAt, endedAt,
            failedScans: this.failedScans, scans: this.scans, holdersAtEnd: this.holdersAtEnd, unrecognizedHolders: this.unknownPids.size, reasons: [],
        };
        try {
            const proof = readSampledJournal(this.editor.root, this.binding);
            result.sampledWatch = { ...this.binding, version: 2, workerId: proof.nativeWorkerId, journalSha256: proof.journalSha256, possibleHolders: proof.possibleHolders, remainingHolders: proof.remaining.length };
            result.scans = proof.samples;
            result.failedScans = Math.max(result.failedScans, proof.failedSamples);
            result.settled = !this.failed && !this.abnormal && proof.baselineComplete && proof.completedRunningSamples > 0 && proof.coverageWithinBounds && proof.nativeComplete && !proof.failedSamples &&
                proof.returnedSamples > 0 && proof.cleanReturned && !proof.remaining.length && !proof.unknown;
        } catch { this.failed = true; this.reasons.add('The sampled watch could not verify a sealed journal for this clone and attempt'); }
        if (result.settled) {
            result.coverage = whole ? 'complete' : 'incomplete';
            result.outcome = 'not-observed';
        } else {
            if (this.abnormal) this.reasons.add('A normal editor return was not observed');
            if (!this.reasons.size) this.reasons.add('The original worker lifecycle or scheduled phase coverage is incomplete');
            if (this.unknownPids.size) this.reasons.add('A process worked in the clone after the editor returned, or across that boundary');
            if (result.sampledWatch?.remainingHolders) this.reasons.add('An observed process has no witnessed exit');
            result.reasons = [...this.reasons];
        }
        return result;
    }

    async settle(): Promise<Settlement> {
        if (this.previousSettlement) return this.newGuard();
        if (!this.starting) throw new Error('A sampled watch cannot settle without its original baseline');
        await this.starting;
        if (!this.logicalReturn) this.returned(false);
        if (!this.stopped) return this.loop!;
        return this.newGuard();
    }

    private newGuard() {
        if (!this.guard) this.guard = this.guardOnce().finally(() => { this.guard = undefined; });
        return this.guard;
    }

    private async guardOnce(): Promise<Settlement> {
        const prior = this.last ?? this.previousSettlement;
        const whole = !this.previousSettlement;
        if (this.last && !this.last.settled) return this.last;
        try {
            const saved = prior?.sampledWatch;
            if (!prior?.settled || !saved || saved.version !== 2 || saved.attemptId !== this.binding.attemptId || saved.cloneId !== this.binding.cloneId ||
                saved.policyDigest !== this.binding.policyDigest || saved.remainingHolders !== 0 || prior.failedScans || prior.unrecognizedHolders ||
                prior.outcome !== 'not-observed' || prior.observations.length || prior.holdersAtEnd || prior.payloads.some(row => row.unreadable) ||
                prior.window === 'whole' && prior.coverage !== 'complete') throw new Error('The earlier watch lacks a bound settlement');
            const history = readSampledJournal(this.editor.root, this.binding, saved.journalSha256);
            if (saved.workerId !== history.nativeWorkerId || !history.nativeComplete || !history.completedRunningSamples || !history.coverageWithinBounds ||
                prior.scans !== history.samples || !history.baselineComplete || !history.cleanReturned || !history.returnedSamples || history.failedSamples ||
                history.unknown || history.remaining.length || history.possibleHolders !== saved.possibleHolders) throw new Error('The journal disagrees with its receipt');
            this.payloads = prior.payloads;
            this.startedAt ||= prior.startedAt;
            this.returnedAt ||= prior.returnedAt;
            this.returnedTick ??= this.timing.tick();
            this.journal = resumeSampledJournal(this.editor.root, this.binding, saved.journalSha256, this.timing.tick);
            this.witness = this.witnessFactory();
            await this.sample('returned', true);
            await this.release(true);
        } catch {
            this.failed = true;
            this.reasons.add('The guard could not resume the exact verified journal receipt');
            await this.release(false);
        }
        return this.last = this.report(whole);
    }
}
