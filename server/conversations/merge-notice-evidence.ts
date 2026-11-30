import type { TicketJob } from '../../src/shared';

type Candidate = Pick<TicketJob, 'key' | 'pr'>;
type Outcome = 'open-inventory' | 'marker-held' | 'marker-invalidated' | 'marker-bound' | 'cooldown-held' |
    'cooldown-started' | 'verify-pr' | 'pr-not-closed' | 'pr-identity-mismatch' | 'merge-unconfirmed' |
    'read-issue' | 'issue-identity-mismatch' | 'issue-verified' | 'notice-created' | 'notice-present' | 'failed';
type Stage = 'verify-pr' | 'read-issue' | 'queue-notice' | 'settle';
type Scope = 'pr' | 'issue';
type Inventory = 'complete' | 'failed' | 'not-provided';
type Detail = { inventory?: Inventory; stage?: Stage; scope?: Scope; until?: number; mergeCommit?: string; expiredAt?: number };
type Entry = Candidate & Detail & { at: number; outcome: Outcome };
const HOUR = 60 * 60 * 1000;

/** Process-local evidence only. A remembered deadline explains a read but never gates it. */
export class MergeNoticeEvidence {
    private readonly since: number;
    private readonly events: Entry[] = [];
    private readonly deadlines = new Map<string, { pr: number; until: number; policy: string }>();
    private lastEvictedAt = -Infinity;
    private deadlineEvictions = 0;

    constructor(private readonly now: () => number, private readonly capacity = 4096) { this.since = now(); }

    record(job: Candidate, outcome: Outcome, detail?: Detail) {
        if (this.events.length === this.capacity) this.lastEvictedAt = this.events.shift()!.at;
        this.events.push({ at: this.now(), key: job.key, pr: job.pr, outcome, ...detail });
    }

    wait(job: Candidate, scope: Scope, until: number, policy: string) {
        const key = this.key(job, scope);
        this.deadlines.delete(key);
        if (this.deadlines.size === this.capacity) {
            this.deadlines.delete(this.deadlines.keys().next().value!);
            this.deadlineEvictions++;
        }
        this.deadlines.set(key, { pr: job.pr, until, policy });
        this.record(job, 'cooldown-started', { scope, until });
    }

    open(job: Candidate) {
        for (const [key, wait] of this.deadlines) if (wait.pr === job.pr) this.deadlines.delete(key);
        this.record(job, 'open-inventory');
    }

    verify(job: Candidate, policy: string, inventory: Inventory = 'not-provided') {
        const at = this.now();
        let expiredAt: number | undefined;
        for (const scope of ['pr', 'issue'] as const) {
            const key = this.key(job, scope), wait = this.deadlines.get(key);
            if (wait?.policy === policy && at >= wait.until) expiredAt = Math.max(expiredAt ?? wait.until, wait.until);
            this.deadlines.delete(key);
        }
        this.record(job, 'verify-pr', { inventory, expiredAt });
    }

    private key(job: Candidate, scope: Scope) { return scope === 'pr' ? String(job.pr) : job.pr + ':' + job.key; }

    report() {
        const to = this.now(), from = Math.max(this.since, to - HOUR);
        const events = this.events.filter(event => event.at >= from && event.at <= to);
        return {
            window: { from, to, complete: to - this.since >= HOUR && this.lastEvictedAt < from },
            capacity: this.capacity, historyTruncated: this.lastEvictedAt >= from,
            deadlineEvictionsSinceStart: this.deadlineEvictions,
            observedExpiryRechecks: events.filter(event => event.expiredAt !== undefined).length, events,
        };
    }
}
