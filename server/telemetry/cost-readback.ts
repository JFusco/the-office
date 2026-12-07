import { NOT_LANDED_SETTLE_MS, settleNotLanded } from '../delivery/harness/resend-not-landed';
import { reconcileGitHubWrite } from '../github/identity/write-boundary';
import type { CostEntry } from '../../src/contracts/telemetry';
import type { Store } from '../store/store';
import { githubGraphql, numberField, readNumber } from '../time/board-number-field';
import { READBACK_INTERVAL_MS } from '../time/time-readback';
import { command } from '../workers/process';
import { costLedger } from './cost-entries';
import { COST_FIELD, costPublishingInProgress, settle } from './cost-ledger';

/**
 * The next cost entry whose attempt needs settling: uncertain writes (read back on a cadence) and
 * entries left `posting` by a restart. The interval is only a polling cadence; it never implies
 * that a write did not land.
 */
export function dueCostReadback(store: Store, now: Date): CostEntry | null {
    // A question about what is due only reads: a time ledger with no cost ledger yet has nothing to settle.
    const ledger = store.state.coordination?.time?.cost;
    if (!ledger || store.project.provider !== 'github' || costPublishingInProgress(store)) return null;
    return ledger.entries.find(entry => entry.status === 'posting'
        || entry.status === 'uncertain' && now.getTime() - Date.parse(entry.readbackAt || entry.updatedAt) >= READBACK_INTERVAL_MS) ?? null;
}

/**
 * Queues one fresh attempt after one that provably did not apply. `sent`: the attempt was dispatched and
 * read back as never landed, so its value is kept as the Office's own in case it lands late after all.
 */
function queueFresh(store: Store, entry: CostEntry, sent: boolean): void {
    store.transaction(() => {
        const baseline = costLedger(store)!.baselines[entry.key];
        if (sent && baseline && entry.intendedUsd !== null) baseline.abandonedUsd = entry.intendedUsd;
        // The fresh attempt's read-back cadence starts from its own outcome, not from the last read of this one.
        Object.assign(entry, { status: 'pending', attempt: entry.attempt + 1, readbackAt: undefined, updatedAt: store.clock.now().toISOString(),
            detail: sent ? 'The earlier cost write never landed (the board still shows the cost from before it); one fresh write with read-back is queued.'
                : 'Earlier attempt was never dispatched; queued for a fresh, verified write.' });
        if (sent) store.emit('cost-not-landed', `${entry.key}: ${entry.detail}`, 'pm', entry.key);
    });
}

/**
 * Settles one entry's attempt from durable effect state and observation only.
 * - verified effect (e.g. a restart after verification): finalize the ledger, idempotently;
 * - missing, prepared or rejected before dispatch can queue a fresh attempt.
 * - rejected with `notLandedAt` was dispatched. Automatic recovery finishes queuing the resend
 *   and keeps the attempted value for a possible late landing.
 * - dispatching or uncertain: read the board; only the exact intended value verifies it.
 * The board field holds an absolute total, so one fresh write after a confirmed miss cannot double-count:
 * when the board still shows the cost from before the attempt once the write has settled, the attempt is
 * recorded as not landed and the entry returns to pending. Once per ticket: a second miss, and any other
 * board value, stay uncertain for Joe. With `resend: false`, a dispatched attempt can settle on
 * verified landing. The caller decides what to do with any other outcome.
 */
export async function readBackCost(store: Store, key: string, execute: typeof command = command, resend = true): Promise<void> {
    const ledger = costLedger(store), entry = ledger?.entries.find(item => item.key === key && ['posting', 'uncertain'].includes(item.status));
    if (!ledger || !entry || costPublishingInProgress(store)) return;
    const effect = entry.effectId ? store.getEffect<{ item: string; field: string; usd: number }>(entry.effectId) : null;
    if (effect?.status === 'verified') { settle(store, entry, effect.payload.usd, 'verified by read-back'); return; }
    if (!effect || effect.status === 'prepared' || effect.status === 'rejected') {
        const sent = !!effect?.notLandedAt;
        if (resend || !sent) queueFresh(store, entry, sent);
        return;
    }
    const graphql = githubGraphql(store, execute), board = store.project.githubProject!;
    let observed: number | null | undefined, settled = false;
    const verified = await reconcileGitHubWrite(store, effect.id, async intent => {
        const payload = intent.payload as { item: string; field: string; usd: number };
        // Only a read that starts after the settle window can show a miss; one answered late was sampled too early.
        settled = resend && !!intent.dispatchedAt && store.clock.now().getTime() - Date.parse(intent.dispatchedAt) >= NOT_LANDED_SETTLE_MS;
        const value = await readNumber(graphql, payload.item, payload.field);
        // A field that was removed or replaced reads as empty too; only the field the write named can show a miss.
        if (value === null && settled && (await numberField(graphql, board.owner, board.number, COST_FIELD)).fieldId !== payload.field)
            throw new Error('Board cost field was replaced');
        observed = value;
        return { verified: observed === payload.usd, receipt: { observed } };
    }).catch(() => false);
    if (verified) { settle(store, entry, effect.payload.usd, 'verified by read-back'); return; }
    if (!resend) return;
    // Only an intent that recorded the board value before its write can show that the write did not apply.
    const before = (effect.expectedState as { previous?: number | null } | null)?.previous;
    const unchanged = observed !== undefined && before !== undefined && observed === before && observed !== effect.payload.usd;
    if (unchanged && settled && await settleNotLanded(store, `cost:${store.project.id}:${entry.key}`, effect.id, async () => true)) { queueFresh(store, entry, true); return; }
    store.transaction(() => Object.assign(entry, { status: 'uncertain', readbackAt: store.clock.now().toISOString(), detail: observed === undefined
        ? 'Board cost could not be read; it is read back again.'
        : unchanged && !settled ? 'Board still shows the cost from before the attempt; the write may still be in flight. Read back again before anything is sent.'
            : unchanged ? 'A second cost write for this ticket never landed (the board still shows the cost from before it); the Office resends only once. Left for reconciliation.'
                : 'Board shows neither the attempted cost nor the one from before it. Left for reconciliation; never resent.' }));
}
