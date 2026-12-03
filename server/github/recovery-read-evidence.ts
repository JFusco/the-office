import type { CallCounts } from './call-outcome';
import { RECOVERY_READ_HOUR, recoveryReadReport, type RecoveryReadLedger, type RecoveryReadPurpose } from './recovery-read-report';

export type ReadVerdict = 'accepted' | 'rejected' | 'failed';
export type PollOutcome = 'completed' | 'held' | 'failed' | 'skipped';

export interface RecoveryReadPoll {
    kind: 'poll';
    startedAt: number;
    observingAt: number;
    closedAt?: number;
    endedAt?: number;
    outcome?: PollOutcome;
    incomplete?: true;
    expired?: true;
    onExpire?: () => void;
}
export interface RecoveryReadGap { active: boolean }
export interface RecoveryReadVisit { kind: 'visit'; poll: RecoveryReadPoll }
export interface RecoveryReadTraversal {
    kind: 'traversal';
    visit: RecoveryReadVisit;
    purpose: RecoveryReadPurpose;
    startedAt: number;
    physical?: { at: number; counts?: CallCounts };
    logical?: { at: number; verdict: ReadVerdict };
}
type Record = RecoveryReadPoll | RecoveryReadVisit | RecoveryReadTraversal;

/** One configured project's bounded recovery observations. Nothing on the recovery path reads this report. */
export class RecoveryReadEvidence {
    private readonly records = new Set<Record>();
    private readonly since: number;
    private lossAt = -Infinity;
    private activeGaps = 0;

    constructor(readonly project: string, private readonly now = Date.now, private readonly limit = 4096) {
        this.since = now();
    }

    loss(poll?: RecoveryReadPoll, at?: number) {
        this.lossAt = Math.max(this.lossAt, at ?? this.now());
        if (poll && this.records.has(poll)) poll.incomplete = true;
    }

    #setGapActive(gap: RecoveryReadGap, active: boolean) {
        if (gap.active === active) return;
        gap.active = active;
        this.activeGaps += active ? 1 : -1;
    }

    beginGap(gap: RecoveryReadGap) { this.#setGapActive(gap, true); }

    registerGap(gap: RecoveryReadGap) {
        try { this.beginGap(gap); }
        catch { this.#setGapActive(gap, true); }
    }

    endGap(gap: RecoveryReadGap) { this.releaseGap(gap); }

    releaseGap(gap: RecoveryReadGap) { this.#setGapActive(gap, false); }

    closeGap(gap: RecoveryReadGap) {
        try { this.endGap(gap); }
        finally { this.#setGapActive(gap, false); }
    }

    private expireCapture(poll: RecoveryReadPoll, at: number) {
        this.loss(poll, at);
        poll.onExpire?.();
    }

    private expire(at: number) {
        const cutoff = at - RECOVERY_READ_HOUR;
        const old = (poll: RecoveryReadPoll) => (poll.endedAt ?? poll.observingAt) <= cutoff;
        const visitsWithReads = new Set<RecoveryReadVisit>();
        for (const record of this.records) {
            if (record.kind !== 'traversal') continue;
            if (Math.max(record.startedAt, record.physical?.at ?? -Infinity, record.logical?.at ?? -Infinity) <= cutoff) {
                const poll = record.visit.poll;
                if (!record.logical && poll.closedAt === undefined && poll.endedAt === undefined && !poll.expired) this.expireCapture(poll, at);
                this.records.delete(record);
            } else visitsWithReads.add(record.visit);
        }
        const pollsWithVisits = new Set<RecoveryReadPoll>();
        for (const record of this.records) {
            if (record.kind !== 'visit') continue;
            if (old(record.poll) && !visitsWithReads.has(record)) this.records.delete(record);
            else pollsWithVisits.add(record.poll);
        }
        for (const record of this.records) {
            if (record.kind !== 'poll' || !old(record)) continue;
            if (record.endedAt === undefined && !record.expired) {
                record.expired = true;
                this.expireCapture(record, at);
            }
            if (!pollsWithVisits.has(record)) this.records.delete(record);
        }
    }

    private add<T extends Record>(record: T, poll?: RecoveryReadPoll): T | undefined {
        if (this.records.size >= this.limit) { this.loss(poll); return; }
        this.records.add(record);
        return record;
    }

    start(startedAt: number) {
        const observingAt = this.now();
        this.expire(observingAt);
        return this.add({ kind: 'poll', startedAt, observingAt });
    }

    visit(poll: RecoveryReadPoll) {
        this.expire(this.now());
        if (!this.open(poll)) return;
        return this.add({ kind: 'visit', poll }, poll);
    }

    traversal(visit: RecoveryReadVisit, purpose: RecoveryReadPurpose) {
        const now = this.now();
        this.expire(now);
        if (!this.open(visit.poll) || !this.records.has(visit)) return;
        return this.add({ kind: 'traversal', visit, purpose, startedAt: now }, visit.poll);
    }

    private open(poll: RecoveryReadPoll) {
        return this.records.has(poll) && poll.closedAt === undefined && poll.endedAt === undefined && !poll.expired;
    }

    physical(read: RecoveryReadTraversal, at = this.now(), counts?: CallCounts) {
        this.expire(this.now());
        if (!this.open(read.visit.poll) || !this.records.has(read) || read.physical) {
            this.loss(read.visit.poll, at);
            return false;
        }
        read.physical = { at, counts };
        return true;
    }

    logical(read: RecoveryReadTraversal, verdict: ReadVerdict) {
        const at = this.now();
        this.expire(at);
        if (!this.open(read.visit.poll) || !this.records.has(read) || read.logical || !read.physical ||
            (!read.physical.counts && verdict !== 'failed')) {
            this.loss(read.visit.poll, at);
            return;
        }
        read.logical = { at, verdict };
    }

    close(poll: RecoveryReadPoll) {
        const at = this.now();
        this.expire(at);
        if (!this.open(poll)) { this.loss(poll, at); return; }
        poll.closedAt = at;
        for (const record of this.records) {
            if (record.kind === 'traversal' && record.visit.poll === poll && (!record.physical || !record.logical)) {
                this.loss(poll, poll.closedAt);
                break;
            }
        }
    }

    finish(poll: RecoveryReadPoll, endedAt: number, outcome: PollOutcome) {
        this.expire(this.now());
        if (!this.records.has(poll) || poll.expired || poll.endedAt !== undefined) { this.loss(poll); return; }
        poll.endedAt = endedAt;
        poll.outcome = outcome;
    }

    report(ledger: RecoveryReadLedger) {
        const to = Date.parse(ledger.window.to);
        this.expire(to);
        return recoveryReadReport(this.project, ledger, this.records, this.since, this.lossAt, this.activeGaps);
    }
}
