import type { HarnessRequest, WorkClaim } from '../../src/contracts/work';
import { PollCadenceHistory, type PollCadence } from './poll-cadence';

const HOUR = 3_600_000;
type Source = 'issues' | 'board';
type Outcome = 'enqueued' | 'running' | 'completed' | 'held' | 'failed' | 'skipped';
type Request = Pick<HarnessRequest, 'id' | 'requestedAt' | 'status'>;
type Read = { source: Source; startedAt: number; endedAt: number | null };

/** One poll. Callers pass this trace only through the background assignment read. Times are Unix milliseconds. */
export class PollTrace {
    claimedAt: number | null = null;
    startedAt: number | null = null;
    readCompletedAt: number | null = null;
    endedAt: number | null = null;
    outcome: Outcome = 'running';
    readonly reads: Read[] = [];
    constructor(readonly requestId: string | null, readonly dueAt: number | null,
        readonly enqueuedAt: number | null, readonly now: () => number) {}

    start() { this.startedAt = this.now(); }
    readComplete() { this.readCompletedAt = this.now(); }
    finish(outcome: Exclude<Outcome, 'enqueued' | 'running'>) { this.outcome = outcome; this.endedAt = this.now(); }
}

/** A hold before the first dispatch leaves no span. A paginated board traversal starts once. */
export async function observePollSource<T>(trace: PollTrace | undefined, source: Source,
    read: (dispatched: () => void) => Promise<T>): Promise<T> {
    let span: Read | undefined;
    const dispatched = () => {
        if (!trace || span) return;
        span = { source, startedAt: trace.now(), endedAt: null };
        trace.reads.push(span);
    };
    try { return await read(dispatched); }
    finally { if (span && trace) span.endedAt = trace.now(); }
}

function duration(start: number | null, end: number | null) {
    return start !== null && end !== null && end >= start ? end - start : null;
}

function latest(a: number | null, b: number | null) {
    return b === null ? a : a === null ? b : Math.max(a, b);
}

function maximum(values: (number | null)[]) { return values.reduce(latest, null); }

function maxGap(values: (number | null)[], previous: number | null, from: number) {
    let max: number | null = null;
    for (const at of values.filter((t): t is number => t !== null).sort((a, b) => a - b)) {
        if (at >= from) max = latest(max, duration(previous, at));
        previous = latest(previous, at);
    }
    return max;
}

function effectiveSource(trace: PollTrace) {
    return trace.readCompletedAt === null ? null : trace.reads[0]?.startedAt ?? null;
}

/** One GitHub project in one service instance. No reads, writes or decisions depend on this report. */
export class PollTimings {
    private readonly since: number;
    private traces: PollTrace[] = [];
    private previousStart: number | null = null;
    private previousSource: number | null = null;
    private pending?: PollTrace;
    private readonly cadence = new PollCadenceHistory();

    private readonly scheduledClaims?: WeakMap<PollTrace, WorkClaim>;

    constructor(private now = Date.now, captureScheduledClaims = false) {
        this.since = now();
        if (captureScheduledClaims) this.scheduledClaims = new WeakMap();
    }

    scheduledClaim(trace: PollTrace | undefined) { return trace && this.scheduledClaims?.get(trace); }

    takeScheduledClaim(trace: PollTrace) {
        try { return { claim: this.scheduledClaim(trace), lost: false }; }
        catch { return { claim: this.scheduledClaims?.get(trace), lost: true }; }
        finally { this.scheduledClaims?.delete(trace); }
    }

    scheduled(request: Request, dueAt: number) {
        if (request.status !== 'queued' || this.pending?.requestId === request.id) return;
        this.trim(this.now() - HOUR);
        const trace = this.newTrace(request, dueAt);
        trace.outcome = 'enqueued';
        this.pending = trace;
    }

    private newTrace(request?: Request, dueAt: number | null = null) {
        const enqueued = request ? Date.parse(request.requestedAt) : NaN;
        const trace = new PollTrace(request?.id ?? null, dueAt !== null && dueAt <= enqueued ? dueAt : null,
            Number.isFinite(enqueued) ? enqueued : null, this.now);
        this.traces.push(trace);
        return trace;
    }

    begin(request?: Request, claim?: WorkClaim) {
        this.trim(this.now() - HOUR);
        const trace = request && this.pending?.requestId === request.id ? this.pending : this.newTrace(request);
        if (trace === this.pending) {
            this.pending = undefined;
            if (claim?.work.kind === 'reconciliation' && claim.work.id === trace.requestId &&
                claim.stage === 'poll' && claim.status === 'running' && claim.endedAt === '')
                this.scheduledClaims?.set(trace, claim);
        }
        const claimed = claim?.work.kind === 'reconciliation' && claim.work.id === request?.id && claim.stage === 'poll'
            ? Date.parse(claim.claimedAt) : NaN;
        trace.claimedAt = Number.isFinite(claimed) ? claimed : null;
        trace.outcome = 'running';
        return trace;
    }

    observeCadence(cadence: PollCadence) {
        const at = this.now();
        this.cadence.observe(at, cadence, at - HOUR);
    }

    private trim(from: number) {
        this.traces = this.traces.filter(trace => {
            if (trace.outcome === 'enqueued') return trace === this.pending || (trace.enqueuedAt ?? 0) >= from;
            if (trace.endedAt === null || trace.endedAt >= from) return true;
            this.previousStart = latest(this.previousStart, trace.startedAt);
            this.previousSource = latest(this.previousSource, effectiveSource(trace));
            return false;
        });
    }

    report() {
        const to = this.now(), from = Math.max(this.since, to - HOUR);
        this.trim(from);
        const polls = this.traces.map(({ now: _clock, ...row }) => row);
        const elapsedInWindow = (start: number | null, end: number | null) =>
            end !== null && end >= from && end <= to ? duration(start, end) : null;
        return {
            window: { from, to, complete: to - this.since >= HOUR },
            cadenceMinutes: this.cadence.minutes(from, to),
            quietEligibility: 'unmeasured' as const,
            quietInputsUnavailable: ['stable membership duration', 'complete poll PR inventory age', 'complete normal alert evaluation age'],
            maximaMs: {
                dueToEnqueue: maximum(polls.map(p => elapsedInWindow(p.dueAt, p.enqueuedAt))),
                enqueueToClaim: maximum(polls.map(p => elapsedInWindow(p.enqueuedAt, p.claimedAt))),
                pollStartGap: maxGap(polls.map(p => p.startedAt), this.previousStart, from),
                effectiveSourceGap: maxGap(this.traces.map(effectiveSource), this.previousSource, from),
                pollTail: maximum(polls.map(p => elapsedInWindow(p.readCompletedAt, p.endedAt))),
            },
            polls,
        };
    }
}
