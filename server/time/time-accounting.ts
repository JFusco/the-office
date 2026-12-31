import { CURRENT_SCOPE_POLICY, scopeSelector } from '../telemetry/billable-work';
import { ticketDayTotals } from './ticket-day-totals';
import type { Store } from '../store/store';
import type { TimeEntry } from '../../src/shared';
/** A new ledger starts on the current scope; existing ledgers are migrated to `legacy` until corrected. */
export function timeLedger(store: Store) { return store.state.coordination!.time ??= { enabled: true, githubField: false, jiraEnabled: false, activatedAt: store.clock.now().toISOString(), entries: [], baselines: {}, scopePolicy: CURRENT_SCOPE_POLICY }; }
export function captureTime(store: Store, only?: ReadonlySet<string>) {
    const ledger = timeLedger(store);
    if (!ledger.enabled)
        return;
    const scope = scopeSelector(ledger.scopePolicy);
    const groups = ticketDayTotals(store, ledger, work => scope(work) && (!only || only.has(work.ticket)));
    for (const [id, g] of groups) {
        const seconds = g.seconds;
        const old = ledger.entries.find(e => e.id === id);
        if (seconds < 1 || old && seconds === old.seconds && old.status !== 'excluded')
            continue;
        const next: TimeEntry = { id, revision: (old?.revision || 0) + 1, worklogId: old?.worklogId, key: g.key, date: g.date, seconds, sourceIds: [...new Set(g.ids)], status: 'local', detail: 'Measured locally.', url: old?.url || '' };
        if (old)
            Object.assign(old, next);
        else
            ledger.entries.push(next);
    }
    store.save();
}
