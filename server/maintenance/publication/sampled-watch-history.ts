export type SampledJournalPhase = 'baseline' | 'preparing' | 'running' | 'returned';
export type NativeEvent = 'spawned' | 'exited' | 'drained' | 'returned' | 'refused';
export interface SampledJournalResult { complete: boolean; linked: string[]; ended: string[]; unknown: boolean }
export const SAMPLE_BRACKET_MS = 30_000, SAMPLE_GAP_MS = 32_000;
const GENERATION = /^(?!0{16}$)[a-f0-9]{16}$/, WORKER = /^[A-Za-z0-9._:-]{1,128}$/;
export function hold(): never { throw new Error('Sampled editor watch journal is incomplete, changed, or invalid; retain the clone'); }

/** Replayed from the protected append-only journal. Each live observer session uses its own monotonic clock. */
export class SampledHistory {
    samples = 0;
    failedSamples = 0;
    baselineComplete = false;
    completedRunningSamples = 0;
    coverageWithinBounds = true;
    returnedSamples = 0;
    cleanReturned = false;
    unknown = false;
    nativeWorkerId = '';
    private exited = false;
    private drained = false;
    private returned = false;
    private nativeFailed = false;
    private crossing = false;
    private resumed = false;
    private latestTick?: number;
    private lastComplete = 0;
    private bracketStart = 0;
    readonly seen = new Set<string>();
    readonly remaining = new Set<string>();
    pending?: SampledJournalPhase;
    get nativeComplete() { return !!this.nativeWorkerId && this.exited && this.drained && this.returned && !this.nativeFailed; }

    session(tick: number) {
        this.resumed = this.latestTick !== undefined;
        this.latestTick = undefined;
        this.recordTime(tick);
        this.lastComplete = tick;
    }

    private recordTime(tick: number) {
        if (!Number.isFinite(tick) || tick < 0 || tick > Number.MAX_SAFE_INTEGER ||
            this.latestTick !== undefined && tick < this.latestTick) hold();
        this.latestTick = tick;
    }

    native(event: NativeEvent, worker: string, ok: boolean, tick: number) {
        this.recordTime(tick);
        if (this.resumed || typeof ok !== 'boolean') hold();
        if (event === 'refused' && !ok && worker === '') { this.nativeFailed = true; return; }
        if (typeof worker !== 'string' || !WORKER.test(worker)) hold();
        if (event === 'spawned' && !this.nativeWorkerId && this.baselineComplete && !this.returned) {
            this.nativeWorkerId = worker;
        } else if (worker === this.nativeWorkerId && event === 'exited' && !this.exited && !this.returned) {
            this.exited = true;
            if (this.pending) this.crossing = true;
        } else if (worker === this.nativeWorkerId && event === 'drained' && this.exited && !this.drained && !this.returned) {
            this.drained = true;
        } else if (worker === this.nativeWorkerId && event === 'returned' && this.drained && !this.returned) {
            this.returned = true;
            if (tick - this.lastComplete > SAMPLE_GAP_MS) this.coverageWithinBounds = false;
        } else return hold();
        if (!ok) this.nativeFailed = true;
    }

    begin(phase: SampledJournalPhase, tick: number) {
        this.recordTime(tick);
        if (this.pending || !['baseline', 'preparing', 'running', 'returned'].includes(phase) ||
            (this.samples === 0) !== (phase === 'baseline') || this.returnedSamples && phase !== 'returned' ||
            phase === 'running' && (!this.nativeWorkerId || this.exited) ||
            phase === 'preparing' && (this.nativeWorkerId || this.exited) ||
            phase === 'returned' && !this.exited && !this.nativeFailed) hold();
        this.pending = phase;
        this.bracketStart = tick;
        this.crossing = false;
    }

    finish(result: SampledJournalResult, tick: number) {
        this.recordTime(tick);
        if (!this.pending || typeof result.complete !== 'boolean' || typeof result.unknown !== 'boolean') hold();
        const timely = tick - this.bracketStart <= SAMPLE_BRACKET_MS && tick - this.lastComplete <= SAMPLE_GAP_MS;
        this.coverageWithinBounds &&= timely;
        const complete = result.complete && timely && !this.crossing;
        for (const instances of [result.linked, result.ended]) {
            if (!Array.isArray(instances) || instances.length > 256 || new Set(instances).size !== instances.length ||
                instances.some(key => typeof key !== 'string' || !GENERATION.test(key))) hold();
        }
        if (!result.complete && result.ended.length || this.resumed && (result.linked.length || result.ended.length)) hold();
        for (const key of result.linked) {
            if (this.seen.has(key)) hold();
            this.seen.add(key);
            this.remaining.add(key);
        }
        if (complete) for (const key of result.ended) if (!this.remaining.delete(key)) hold();
        this.samples++;
        if (complete) this.lastComplete = tick;
        else this.failedSamples++;
        this.unknown ||= result.unknown;
        if (this.pending === 'baseline') this.baselineComplete = complete;
        if (this.pending === 'running' && complete) this.completedRunningSamples++;
        if (this.pending === 'returned') {
            this.returnedSamples++;
            this.cleanReturned = complete && !this.remaining.size && !this.unknown;
        }
        this.pending = undefined;
        return complete;
    }
}
