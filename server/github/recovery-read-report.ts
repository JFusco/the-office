import type { CallLedger } from './call-ledger';
import type { CallCounts } from './call-outcome';
import type { ReadVerdict, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit } from './recovery-read-evidence';

export const RECOVERY_READ_HOUR = 3_600_000;
const purposes = ['firstLook', 'preAdoption', 'postSalvage', 'originalPrCreateEffect'] as const;
export type RecoveryReadPurpose = typeof purposes[number];
export type RecoveryReadLedger = ReturnType<CallLedger['report']>;
const units = ['invocations', 'attempts', 'pages', 'unknown', 'failures', 'refusals', 'revalidations'] as const;
type Physical = Pick<CallCounts, typeof units[number]>;
const emptyPhysical = (): Physical => ({ invocations: 0, attempts: 0, pages: 0, unknown: 0, failures: 0, refusals: 0, revalidations: 0 });
const emptyPurpose = () => ({ physical: emptyPhysical(), logical: { accepted: 0, rejected: 0, failed: 0 } satisfies Record<ReadVerdict, number> });
const breakdown = () => ({ firstLook: emptyPurpose(), preAdoption: emptyPurpose(), postSalvage: emptyPurpose(), originalPrCreateEffect: emptyPurpose() });

/** Project only bounded timing, enums and counts. The ledger's clock determines physical membership. */
export function recoveryReadReport(project: string, ledger: RecoveryReadLedger,
    records: ReadonlySet<RecoveryReadPoll | RecoveryReadVisit | RecoveryReadTraversal>,
    since: number, lossAt: number, activeGaps: number) {
    const from = Date.parse(ledger.window.from), to = Date.parse(ledger.window.to), cutoff = to - RECOVERY_READ_HOUR;
    const collectingSince = Date.parse(ledger.collectingSince), fullHour = collectingSince <= cutoff;
    const hourly = breakdown(), tagged = emptyPhysical();
    const diagnostics = { crossingStarts: 0, inFlight: 0, partialTraversals: 0, edgePolls: 0, incompletePolls: 0 };
    const repeats = { completePolls: 0, acceptedFirstLooks: 0, pollsWithRepeats: 0, firstLooksAfterFirst: 0 };
    const byPoll = new Map<RecoveryReadPoll, ReturnType<typeof breakdown>>();
    for (const record of records) {
        if (record.kind === 'poll' && record.observingAt <= to) byPoll.set(record, breakdown());
    }
    for (const read of records) {
        if (read.kind !== 'traversal' || read.startedAt > to) continue;
        const poll = read.visit.poll;
        const physical = read.physical && read.physical.at > cutoff && read.physical.at <= to ? read.physical.counts : undefined;
        const logical = read.logical && read.logical.at > cutoff && read.logical.at <= to ? read.logical.verdict : undefined;
        if (!physical && !logical && read.startedAt <= cutoff && (poll.closedAt ?? to) <= cutoff) continue;
        const row = byPoll.get(poll);
        if (!row) continue;
        const bucket = row[read.purpose];
        if (physical) {
            for (const unit of units) bucket.physical[unit] += physical[unit];
            if (read.startedAt < from) diagnostics.crossingStarts++;
        }
        if (logical) bucket.logical[logical]++;
        if (!read.logical || read.logical.at > to) {
            const settled = read.physical !== undefined && read.physical.at <= to;
            const pollOpen = !poll.expired && (poll.closedAt ?? Infinity) > to && (poll.endedAt ?? Infinity) > to;
            if (settled || !pollOpen) diagnostics.partialTraversals++;
            else diagnostics.inFlight++;
        }
    }
    const polls = [...byPoll].sort(([a], [b]) => a.startedAt - b.startedAt).map(([poll, counts]) => {
        const endedAt = poll.endedAt !== undefined && poll.endedAt <= to ? poll.endedAt : null;
        const edge = fullHour ? poll.startedAt <= cutoff : poll.startedAt < from;
        const complete = endedAt !== null && poll.outcome === 'completed' && poll.closedAt !== undefined && !poll.incomplete && !edge;
        if (complete) {
            const firstLooks = counts.firstLook.logical.accepted;
            repeats.completePolls++;
            repeats.acceptedFirstLooks += firstLooks;
            repeats.pollsWithRepeats += Number(firstLooks > 1);
            repeats.firstLooksAfterFirst += Math.max(0, firstLooks - 1);
        } else if (edge) diagnostics.edgePolls++;
        else diagnostics.incompletePolls++;
        for (const purpose of purposes) {
            for (const unit of units) {
                hourly[purpose].physical[unit] += counts[purpose].physical[unit];
                tagged[unit] += counts[purpose].physical[unit];
            }
            for (const verdict of ['accepted', 'rejected', 'failed'] as const)
                hourly[purpose].logical[verdict] += counts[purpose].logical[verdict];
        }
        return { startedAt: poll.startedAt, observingAt: poll.observingAt, endedAt, outcome: endedAt === null ? null : poll.outcome,
            coverage: complete ? 'complete' : edge ? 'edge' : 'partial', purposes: counts };
    });
    const ledgerPulls = ledger.projects.find(row => row.project === project)?.sources.find(row => row.source === 'pr-observation')
        ?.families.find(row => row.family === 'pulls') ?? emptyPhysical();
    const unallocated = emptyPhysical();
    for (const unit of units) unallocated[unit] = ledgerPulls[unit] - tagged[unit];
    const reconciled = Number.isFinite(collectingSince) && Number.isFinite(to) && collectingSince <= to &&
        from === Math.max(collectingSince, cutoff) && ledger.window.complete === fullHour &&
        ledger.window.coveredMinutes === Math.floor((to - from) / 60_000) && units.every(unit => unallocated[unit] >= 0);
    const status = ledger.window.complete && since <= from && lossAt <= cutoff && activeGaps === 0 && reconciled ? 'complete' : 'partial';
    return { project, window: ledger.window, status, hourly, unallocated, reconciled, diagnostics, repeats, polls };
}
