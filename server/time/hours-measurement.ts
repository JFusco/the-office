import type { TimeLedgerState, TimePublication } from '../../src/contracts/timing';
import type { WorkTime } from '../../src/shared';
import type { Store } from '../store/store';
import { scopeSelector } from '../telemetry/billable-work';
import { ticketDayTotals } from './ticket-day-totals';
import { timeClassificationDigest } from './time-classification';

/**
 * Capture freezes uncertain days. Rebuild with the same scope, Eastern boundaries and
 * overlap rules as capture. Only the one frozen day can gain confirmed work.
 */
export function measureHours(store: Store, ledger: TimeLedgerState, key: string, entryId: string, pending: ReadonlySet<string> = new Set()) {
    if (ledger.scopePolicy !== undefined && ledger.scopePolicy !== 'legacy' && ledger.scopePolicy !== 'model-work-v1') return null;
    const scope = scopeSelector(ledger.scopePolicy);
    const eligible = (work: WorkTime) => work.ticket === key && scope(work);
    const sources = (store.state.workLog ?? []).filter(eligible);
    if (sources.some(work => !work.id || ['running', 'stopping'].includes(work.status))
        || new Set(sources.map(work => work.id)).size !== sources.length) return null;
    const days = ticketDayTotals(store, ledger, eligible);
    const entries = ledger.entries.filter(day => day.key === key);
    if (entries.length !== days.size || new Set(entries.map(day => day.id)).size !== days.size) return null;
    const covered: TimePublication['covered'] = [];
    let sourceIds: string[] = [], seconds = 0;
    for (const entry of entries) {
        const day = days.get(entry.id), selected = entry.id === entryId;
        const additional = pending.has(entry.id);
        if (!day || day.date !== entry.date || entry.status !== (selected ? 'uncertain' : additional ? 'pending' : 'posted')
            || additional && (day.seconds <= 0 || new Set(day.ids).size !== entry.sourceIds?.length ||
                day.intervals.some(([, end]) => end > store.clock.now().getTime()))
            || !Number.isSafeInteger(day.seconds) || day.seconds < entry.seconds || (!selected && day.seconds !== entry.seconds)
            || !entry.sourceIds?.length || new Set(entry.sourceIds).size !== entry.sourceIds.length
            || !entry.sourceIds.every(id => day.ids.includes(id))) return null;
        if (selected) {
            const frozenIds = new Set(entry.sourceIds);
            const frozen = ticketDayTotals(store, ledger, work => eligible(work) && frozenIds.has(work.id)).get(entry.id);
            if (!frozen || frozen.seconds < entry.seconds) return null;
            sourceIds = [...new Set(day.ids)];
        }
        const revision = (entry.revision ?? 0) + (day.seconds > entry.seconds ? 1 : 0);
        if (!Number.isSafeInteger(revision) || revision < 1) return null;
        covered.push({ id: entry.id, revision, seconds: day.seconds });
        seconds += day.seconds;
    }
    if (!sourceIds.length || !Number.isSafeInteger(seconds)) return null;
    const inputs = {
        policy: ledger.scopePolicy ?? 'legacy', activatedAt: ledger.activatedAt, disabledPeriods: ledger.disabledPeriods ?? [],
        frozenSources: entries.map(entry => [entry.id, entry.sourceIds]), measurements: timeClassificationDigest(sources),
    };
    return { covered, sourceIds, seconds, inputs };
}
