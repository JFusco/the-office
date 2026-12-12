import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { Effects } from '../../../server/store/effects';
import { Store } from '../../../server/store/store';
import { coordination } from '../../../server/scheduling/coordination';
import { projectById } from '../../../server/office/projects';
import { timeLedger } from '../../../server/time/time-ledger';
import { captureCost, costLedger } from '../../../server/telemetry/cost-entries';
import { boardUsd, inCostWindow, ticketCosts } from '../../../server/telemetry/cost-totals';
import { publishCost } from '../../../server/telemetry/cost-ledger';
import { dueCostReadback, readBackCost } from '../../../server/telemetry/cost-readback';
import { reconcileCost } from '../../../server/telemetry/reconcile-cost';
import type { RunAccounting } from '../../../src/contracts/telemetry';
import type { WorkTime } from '../../../src/shared';

let millis = Date.parse('2026-11-07T12:00:00Z');
const clock = { now: () => new Date(millis), monotonic: () => millis };
const stores: Store[] = [], paths: string[] = [];
afterEach(() => { stores.splice(0).forEach(s => s.close()); paths.splice(0).forEach(p => rmSync(p, { recursive: true, force: true })); });

const accounting = (completeness: 'complete' | 'partial' | 'unpriced', micro: number | null): RunAccounting => ({
    usage: { uncachedInputTokens: 1, cacheReadInputTokens: 0, cacheWriteInputTokens: 0, outputTokens: 1, reasoningOutputTokens: 0, completeness: 'complete', reasons: [], source: 'codex-rollout', requests: 1, observedModels: [], observedEfforts: [], producerVersion: null },
    cost: { microUsd: completeness === 'complete' ? micro : null, partialMicroUsd: completeness === 'partial' ? micro : null, completeness, valuation: completeness === 'unpriced' ? null : 'price-table', providerBasis: 'list', reportedTotalUsd: null, priceRefs: [], components: [], reasons: [] },
    provenance: 'live', evidenceId: `e${micro}`, sourcePath: null, sourceSha256: null, acceptedAt: '',
});
const run = (id: string, startedAt: string, extra: Partial<WorkTime> = {}): WorkTime => ({ id, role: 'lead', task: 't', ticket: 'GH-7', stage: 'implement', requestId: '', sessionId: '', provider: 'codex', model: '', effort: '', status: 'completed', startedAt, lastHeartbeatAt: startedAt, endedAt: startedAt, elapsedMs: 1, queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '', ...extra });

function setup() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-cost-')); paths.push(root);
    const store = new Store(':memory:', projectById('brain'), root, clock); stores.push(store);
    store.state.coordination = coordination();
    Object.assign(timeLedger(store), { activatedAt: '2026-11-01T00:00:00Z', scopePolicy: 'model-work-v1', cost: { githubField: true, entries: [], baselines: {} } });
    return store;
}

/** A fake board: one item for GH-7 with a Number field "Est. Cost (USD)". */
function board(initial: number | null = null, opts: { failWrite?: boolean; dropRead?: boolean; field?: string; fieldId?: string; item?: string; afterRead?: () => void } = {}) {
    const state = { value: initial, writes: [] as number[], reads: 0 };
    const execute: any = async (_bin: string, _args: string[], options: any) => {
        const { query, variables } = JSON.parse(options.input);
        const cost = opts.fieldId ?? 'COST', values = () => ({ nodes: state.value === null ? [] : [{ number: state.value, field: { id: cost } }], pageInfo: { hasNextPage: false } });
        if (query.includes('user(login:')) return JSON.stringify({ data: { user: { projectV2: { id: 'P', fields: { nodes: [{ id: 'HOURS', name: 'Time Spent (Hours)', dataType: 'NUMBER' }, { id: cost, name: opts.field ?? 'Est. Cost (USD)', dataType: 'NUMBER' }], pageInfo: { hasNextPage: false } } } } } });
        if (query.includes('items(first:')) return JSON.stringify({ data: { node: { items: { nodes: [{ id: opts.item ?? 'ITEM', content: { number: 7, repository: { nameWithOwner: 'JFusco/brain' } }, fieldValues: values() }], pageInfo: { hasNextPage: false, endCursor: null } } } } });
        if (query.trimStart().startsWith('mutation')) {
            state.writes.push(variables.usd);
            if (opts.failWrite) throw new Error('socket hang up after send');
            state.value = variables.usd;
            return JSON.stringify({ data: { updateProjectV2ItemFieldValue: { projectV2Item: { id: 'ITEM' } } } });
        }
        state.reads++;
        if (opts.dropRead) throw new Error('read failed');
        const answer = JSON.stringify({ data: { node: { fieldValues: values() } } });
        opts.afterRead?.(); // what happens between the board sampling the value and the reply arriving
        return answer;
    };
    return { state, execute };
}

test('the board window is hours\' window by run start, start-inclusive and end-exclusive, without proration', () => {
    const ledger = { activatedAt: '2026-11-01T00:00:00Z', disabledPeriods: [{ start: '2026-11-03T00:00:00Z', end: '2026-11-04T00:00:00Z' }], disabledSince: '2026-11-06T00:00:00Z' } as any;
    expect(['2026-10-31T23:59:59Z', '2026-11-01T00:00:00Z', '2026-11-03T00:00:00Z', '2026-11-04T00:00:00Z', '2026-11-06T00:00:00Z'].map(at => inCostWindow(ledger, at))).toEqual([false, true, false, true, false]);
});

test('subtotals count failed runs, partial amounts and unpriced runs honestly; overhead and pre-activation runs stay off the board', () => {
    const store = setup();
    const log = [
        run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 1_250_000) }),
        run('b', '2026-11-02T11:00:00Z', { status: 'failed', accounting: accounting('complete', 250_000) }),
        run('c', '2026-11-02T12:00:00Z', { accounting: accounting('partial', 100_000) }),
        run('d', '2026-11-02T13:00:00Z'), // uncaptured history
        run('e', '2026-10-30T10:00:00Z', { accounting: accounting('complete', 9_000_000) }), // before activation
        run('f', '2026-11-02T10:00:00Z', { ticket: 'CMS maintenance (weekly)', accounting: accounting('complete', 5) }),
        run('g', '2026-11-02T10:00:00Z', { provider: 'harness' }),
        run('h', '2026-11-02T14:00:00Z', { status: 'running' }),
    ];
    expect(ticketCosts(log, timeLedger(store)).get('GH-7')).toMatchObject({ microUsd: 1_600_000, pricedRuns: 2, partialRuns: 1, unpricedRuns: 1, inProgressRuns: 1 });
    expect([...ticketCosts(log, timeLedger(store)).keys()]).toEqual(['GH-7']);
});

test('publication goes through Effects with read-back, preserves the board baseline, and settles idempotently', async () => {
    const store = setup(), b = board(3);
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 1_234_567) })];
    captureCost(store);
    await publishCost(store, b.execute);
    const entry = costLedger(store)!.entries[0];
    expect(b.state.writes).toEqual([4.23]);
    expect(entry).toMatchObject({ status: 'posted', intendedUsd: 4.23, revision: 1 });
    expect(costLedger(store)!.baselines['GH-7']).toMatchObject({ baseline: 3, lastWritten: 4.23, itemId: 'ITEM', fieldId: 'COST' });
    expect(store.getEffect(entry.effectId!)).toMatchObject({ status: 'verified', operation: 'github-cost-field', target: 'GH-7' });
    // A new priced run makes a new revision; the frozen baseline is reused, not the current value.
    store.state.workLog.push(run('b', '2026-11-03T10:00:00Z', { accounting: accounting('complete', 1_000_000) }));
    captureCost(store);
    await publishCost(store, b.execute);
    expect(b.state.writes).toEqual([4.23, 5.23]);
    expect(costLedger(store)!.entries[0]).toMatchObject({ status: 'posted', revision: 2 });
});

test.each([null, 3])('an all-unpriced ticket leaves the board value %s alone until a priced run is available', async initial => {
    const store = setup(), b = board(initial);
    store.state.workLog = [run('d', '2026-11-02T13:00:00Z')];
    captureCost(store);
    await publishCost(store, b.execute);
    expect(costLedger(store)!.entries).toEqual([]);
    expect(costLedger(store)!.baselines).toEqual({});
    expect(b.state.writes).toEqual([]);
    expect(b.state.value).toBe(initial);
    store.state.workLog.push(run('priced', '2026-11-02T14:00:00Z', { accounting: accounting('complete', 1_250_000) }));
    captureCost(store); await publishCost(store, b.execute);
    expect(b.state.writes).toEqual([(initial ?? 0) + 1.25]);
    expect(costLedger(store)!.entries[0]).toMatchObject({ status: 'posted', microUsd: 1_250_000, pricedRuns: 1, unpricedRuns: 1, detail: expect.stringContaining('1 unpriced run') });
});

test.each(['complete', 'partial'] as const)('a supported %s zero amount still publishes', async completeness => {
    const store = setup(), b = board(null);
    store.state.workLog = [run('zero', '2026-11-02T13:00:00Z', { accounting: accounting(completeness, 0) })];
    captureCost(store); await publishCost(store, b.execute);
    expect(costLedger(store)!.entries[0]).toMatchObject({ status: 'posted', microUsd: 0 });
    expect(b.state.writes).toEqual([0]);
});

test('an outside edit, a missing field, or turning publishing off blocks without writing', async () => {
    const store = setup(), b = board(3);
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 1_000_000) })];
    captureCost(store); await publishCost(store, b.execute);
    b.state.value = 9; // someone edited the board
    store.state.workLog.push(run('b', '2026-11-03T10:00:00Z', { accounting: accounting('complete', 1_000_000) }));
    captureCost(store); await publishCost(store, b.execute);
    expect(costLedger(store)!.entries[0]).toMatchObject({ status: 'blocked', needsDecision: 'outside-edit' });
    expect(b.state.writes).toEqual([4]);
    // Plain reconciliation cannot clear it; accepting the edit keeps the human delta as a baseline adjustment.
    await reconcileCost(store, 'GH-7', '', b.execute); captureCost(store);
    expect(costLedger(store)!.entries[0].status).toBe('blocked');
    await reconcileCost(store, 'GH-7', 'accept-board', b.execute);
    expect(costLedger(store)!.baselines['GH-7']).toMatchObject({ baseline: 8, lastWritten: 9 }); // 3 + (9 − 4)
    captureCost(store); await publishCost(store, b.execute);
    expect(b.state.writes).toEqual([4, 10]); // 8 + $2.00 subtotal, Office spend not counted twice
    const other = setup(), missing = board(null, { field: 'Cost' });
    other.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 1) })];
    captureCost(other); await publishCost(other, missing.execute);
    const blocked = costLedger(other)!.entries[0];
    expect(blocked).toMatchObject({ status: 'blocked', detail: expect.stringContaining('Exactly one Number field named Est. Cost (USD)'), retryAt: expect.any(String) });
    // Never dispatched, so it retries on its own after the backoff.
    captureCost(other); expect(blocked.status).toBe('blocked');
    millis += 5 * 60_000; captureCost(other); expect(blocked.status).toBe('pending');
    timeLedger(other).cost!.githubField = false;
    await publishCost(other, board(null).execute);
    expect(blocked.status).toBe('pending');
});

test('a write with an unknown outcome is never resent; read-back settles it, and a restart after verification finalizes once', async () => {
    const store = setup(), b = board(0, { failWrite: true });
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 500_000) })];
    captureCost(store); await publishCost(store, b.execute);
    const entry = costLedger(store)!.entries[0];
    expect(entry.status).toBe('uncertain');
    await publishCost(store, b.execute);
    expect(b.state.writes).toEqual([0.5]); // no second mutation
    expect(dueCostReadback(store, new Date(millis))).toBeNull(); // cadence, not proof
    millis += 5 * 60_000;
    expect(dueCostReadback(store, new Date(millis))?.key).toBe('GH-7');
    await readBackCost(store, 'GH-7', b.execute); // board still shows the old value
    expect(entry.status).toBe('uncertain');
    b.state.value = 0.5; // the write had landed after all
    await readBackCost(store, 'GH-7', b.execute, false);
    expect(entry.status).toBe('posted');
    expect(store.getEffect(entry.effectId!)?.status).toBe('verified');
    expect(b.state.writes).toEqual([0.5]);
    // Simulate a crash after effect verification but before the ledger finalized.
    Object.assign(entry, { status: 'posting' });
    await readBackCost(store, 'GH-7', b.execute);
    expect(entry.status).toBe('posted');
});

/** One $0.50 write for GH-7 whose reply is lost and that the board never shows, read back after the settle window. */
async function missed(initial: number | null = 0) {
    const store = setup(), b = board(initial, { failWrite: true });
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 500_000) })];
    captureCost(store); await publishCost(store, b.execute);
    const entry = costLedger(store)!.entries[0], first = entry.effectId!;
    return { store, b, entry, first };
}

test('a cost write the board never shows is recorded as not landed after it settles and written once more', async () => {
    const { store, b, entry, first } = await missed();
    millis += 9 * 60_000;
    await readBackCost(store, 'GH-7', b.execute); // still inside the settle window: the write may be in flight
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 0 });
    expect(store.getEffect(first)?.notLandedAt).toBeUndefined();
    millis += 2 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    expect(entry).toMatchObject({ status: 'pending', attempt: 1, revision: 1 });
    expect(store.getEffect(first)).toMatchObject({ status: 'rejected' });
    expect(store.getEffect(first)?.notLandedAt).toBeTruthy();
    expect(costLedger(store)!.baselines['GH-7'].abandonedUsd).toBe(0.5);
    const ok = board(0);
    await publishCost(store, ok.execute);
    expect(ok.state.writes).toEqual([0.5]);
    expect(entry.status).toBe('posted');
    expect(entry.effectId).toBe(first.replace(/:a0$/, ':a1'));
});

test('a second cost write for the ticket that never lands is not sent again', async () => {
    const { store, b, entry } = await missed();
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    await publishCost(store, b.execute); // the one resend, lost as well
    expect(b.state.writes).toEqual([0.5, 0.5]);
    expect(entry.status).toBe('uncertain');
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 1 });
    expect(entry.detail).toContain('resends only once');
    await publishCost(store, b.execute);
    expect(b.state.writes).toEqual([0.5, 0.5]);
});

test('a board value that is neither the attempted cost nor the earlier one stays uncertain, as does a failed read', async () => {
    const { store, b, entry, first } = await missed();
    millis += 11 * 60_000;
    b.state.value = 3; // someone else changed it
    await readBackCost(store, 'GH-7', b.execute);
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 0 });
    b.state.value = 0;
    await readBackCost(store, 'GH-7', board(0, { dropRead: true }).execute);
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 0 });
    expect(entry.detail).toContain('could not be read');
    expect(store.getEffect(first)?.status).toBe('uncertain');
    // An empty field that is not the one the write named (removed and replaced) shows nothing about the write.
    const empty = await missed(null);
    millis += 11 * 60_000;
    await readBackCost(empty.store, 'GH-7', board(3, { fieldId: 'COST2' }).execute);
    expect(empty.entry).toMatchObject({ status: 'uncertain', attempt: 0 });
    expect(empty.store.getEffect(empty.first)?.notLandedAt).toBeUndefined();
});

test('a board value sampled before the settle window ended does not show a miss, however late the reply', async () => {
    const { store, b, entry, first } = await missed();
    millis += 9.9 * 60_000;
    const slow = board(0, { afterRead: () => { slow.state.value = 0.5; millis += 60_000; } }); // the write lands while the reply is in transit
    await readBackCost(store, 'GH-7', slow.execute);
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 0 });
    expect(store.getEffect(first)?.notLandedAt).toBeUndefined();
    await readBackCost(store, 'GH-7', slow.execute);
    expect(entry.status).toBe('posted');
    expect([b.state.writes, slow.state.writes]).toEqual([[0.5], []]);
});

test('the resent attempt is read back on its own five-minute cadence', async () => {
    const { store, b, entry } = await missed();
    millis += 5 * 60_000;
    await readBackCost(store, 'GH-7', b.execute); // sets the first attempt's last read
    millis += 6 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    await publishCost(store, b.execute); // the resend, lost as well
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 1 });
    expect(dueCostReadback(store, new Date(millis))).toBeNull();
    expect(dueCostReadback(store, new Date(millis + 5 * 60_000))?.key).toBe('GH-7');
});

test('a first write that lands late after its resend was queued is recognised as the Office\'s own', async () => {
    const { store, b, entry } = await missed();
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    const late = board(0.5); // the first write landed after all
    await publishCost(store, late.execute);
    expect(late.state.writes).toEqual([]);
    expect(entry).toMatchObject({ status: 'posted', needsDecision: undefined });
    expect(costLedger(store)!.baselines['GH-7']).toMatchObject({ lastWritten: 0.5 });
    expect(costLedger(store)!.baselines['GH-7'].abandonedUsd).toBeUndefined();
});

test('a first write that lands after a newer total was posted is corrected by the next publication, not taken for an outside edit', async () => {
    const { store, b, entry } = await missed();
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    store.state.workLog!.push(run('b', '2026-11-03T10:00:00Z', { accounting: accounting('complete', 1_000_000) }));
    captureCost(store); // new work replaces the queued attempt with a newer revision
    const live = board(0);
    await publishCost(store, live.execute);
    expect(live.state.writes).toEqual([1.5]);
    expect(entry).toMatchObject({ status: 'posted', revision: 2 });
    live.state.value = 0.5; // the first write lands now, over the newer total
    store.state.workLog!.push(run('c', '2026-11-04T10:00:00Z', { accounting: accounting('complete', 500_000) }));
    captureCost(store); await publishCost(store, live.execute);
    expect(live.state.writes).toEqual([1.5, 2]);
    expect(entry).toMatchObject({ status: 'posted', needsDecision: undefined });
    // A later miss on the same ticket, in any revision, is the second one: it is not sent again.
    store.state.workLog!.push(run('d', '2026-11-05T10:00:00Z', { accounting: accounting('complete', 500_000) }));
    const lost = board(2, { failWrite: true });
    captureCost(store); await publishCost(store, lost.execute);
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', lost.execute);
    expect(entry.status).toBe('uncertain');
    expect(entry.detail).toContain('resends only once');
});

test('a first write that lands after its verified resend and a newer total is still recognised; another card showing its value is not', async () => {
    const { store, b, entry } = await missed();
    millis += 11 * 60_000;
    await readBackCost(store, 'GH-7', b.execute);
    const baseline = costLedger(store)!.baselines['GH-7'];
    await publishCost(store, board(0.5, { item: 'OTHER' }).execute); // a different card for the ticket shows the abandoned value
    expect(entry).toMatchObject({ status: 'blocked', needsDecision: 'outside-edit' });
    expect(baseline).toMatchObject({ lastWritten: 0, abandonedUsd: 0.5 });
    Object.assign(entry, { status: 'pending', needsDecision: undefined });
    const live = board(0);
    await publishCost(store, live.execute); // the resend, verified
    store.state.workLog!.push(run('b', '2026-11-03T10:00:00Z', { accounting: accounting('complete', 1_000_000) }));
    captureCost(store); await publishCost(store, live.execute);
    expect(live.state.writes).toEqual([0.5, 1.5]);
    live.state.value = 0.5; // the first write lands now
    store.state.workLog!.push(run('c', '2026-11-04T10:00:00Z', { accounting: accounting('complete', 500_000) }));
    captureCost(store); await publishCost(store, live.execute);
    expect(live.state.writes).toEqual([0.5, 1.5, 2]);
    expect(entry).toMatchObject({ status: 'posted', needsDecision: undefined });
    expect(baseline.abandonedUsd).toBeUndefined();
});

test('an empty field before the attempt counts as the earlier value, and a stop after the not-landed record still keeps the abandoned cost', async () => {
    const { store, b, entry, first } = await missed(null);
    millis += 11 * 60_000;
    new Effects(store).notLanded(first, 'read back by an earlier pass that stopped before queuing'); // the stop
    await readBackCost(store, 'GH-7', b.execute);
    expect(entry).toMatchObject({ status: 'pending', attempt: 1 });
    expect(costLedger(store)!.baselines['GH-7'].abandonedUsd).toBe(0.5);
    const empty = await missed(null);
    millis += 11 * 60_000;
    await readBackCost(empty.store, 'GH-7', empty.b.execute);
    expect(empty.entry).toMatchObject({ status: 'pending', attempt: 1 });
});

test('Joe can abandon an attempt that never settles; a fresh revision is written and the abandoned value is recognised if it landed', async () => {
    const store = setup(), refused = board(1, { failWrite: true });
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 500_000) })];
    captureCost(store); await publishCost(store, refused.execute);
    const entry = costLedger(store)!.entries[0];
    expect(entry.status).toBe('uncertain');
    store.state.workLog.push(run('b', '2026-11-03T10:00:00Z', { accounting: accounting('complete', 1_000_000) }));
    captureCost(store); expect(entry.revision).toBe(1); // frozen while unsettled
    await reconcileCost(store, 'GH-7', 'abandon', refused.execute);
    expect(entry).toMatchObject({ status: 'pending', revision: 2 });
    captureCost(store);
    const ok = board(1.5); // the abandoned $1.50 did land after all
    await publishCost(store, ok.execute);
    expect(ok.state.writes).toEqual([2.5]);
    expect(entry.status).toBe('posted');
});

test('abandoning after the settle window is still Joe\'s decision: a new revision, not the automatic resend', async () => {
    const { store, b, entry, first } = await missed();
    millis += 11 * 60_000;
    const { detail } = entry, { reads } = b.state;
    await readBackCost(store, 'GH-7', b.execute, false);
    expect(b.state.reads).toBe(reads + 1);
    expect(entry).toMatchObject({ status: 'uncertain', attempt: 0, detail });
    expect(store.getEffect(first)?.notLandedAt).toBeUndefined();

    await reconcileCost(store, 'GH-7', 'abandon', b.execute);
    expect(entry).toMatchObject({ status: 'pending', revision: 2, attempt: 1, effectId: null });
    expect(store.getEffect(first)?.notLandedAt).toBeUndefined(); // the automatic allowance is not spent
    expect(store.state.events.map(event => event.kind).filter(kind => kind.startsWith('cost-'))).toEqual(['cost-abandoned', 'cost-uncertain']);
});

test('abandoning after a stop between recording a miss and queuing a resend preserves the operator decision', async () => {
    const { store, b, entry, first } = await missed(null);
    millis += 11 * 60_000;
    const notLandedAt = new Date(millis).toISOString();
    new Effects(store).notLanded(first, 'read back by an earlier pass that stopped before queuing');
    millis += 60_000;

    await reconcileCost(store, 'GH-7', 'abandon', b.execute);

    expect(entry).toMatchObject({ status: 'pending', revision: 2, attempt: 1, effectId: null });
    expect(costLedger(store)!.baselines['GH-7'].abandonedUsd).toBe(0.5);
    expect(store.state.events.filter(event => event.kind === 'cost-abandoned')).toHaveLength(1);
    expect(store.getEffect(first)).toMatchObject({ status: 'rejected', notLandedAt });
});

test('a just-finished run awaiting its evidence is in progress, not an unpriced subtotal; cents round in integers', () => {
    millis = Date.parse('2026-11-07T12:00:00Z');
    const store = setup();
    store.state.telemetryCaptureStartedAt = '2026-11-01T00:00:00Z';
    store.state.workLog = [run('a', '2026-11-07T11:59:30Z', { endedAt: '2026-11-07T11:59:50Z' })];
    captureCost(store);
    expect(costLedger(store)!.entries).toEqual([]);
    millis += 2 * 60_000; captureCost(store);
    expect(costLedger(store)!.entries).toEqual([]);
    expect([boardUsd(0, 1_005_000), boardUsd(0, 1_015_000), boardUsd(0.1, 200_000)]).toEqual([1.01, 1.02, 0.3]);
});

test('cost uncertainty never touches hours publications or their resend allowance', async () => {
    const store = setup(), b = board(0, { failWrite: true });
    timeLedger(store).publications = [];
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 500_000) })];
    captureCost(store); await publishCost(store, b.execute);
    expect(timeLedger(store).publications).toEqual([]);
    expect(timeLedger(store).entries.every(e => e.status !== 'uncertain')).toBe(true);
});

test.each([true, false])('cost is captured and retried only for tickets with a job the project may run (runtime-only triage: %s)', runtimeOnly => {
    const store = setup(), c = store.state.coordination!;
    c.jobs = [{ id: 'admitted', key: 'GH-7', triageEffect: 'synthetic-triage-effect' }, { id: 'dormant', key: 'GH-8', admission: { kind: 'pickup', reference: 'synthetic' } }, { id: 'admitted-retry', key: 'GH-10', triageEffect: 'synthetic-triage-effect' }] as any;
    if (runtimeOnly) Object.assign(c, { triage: { enabled: true, generation: 1, assignee: 'fixture-owner' }, backgroundActivatedAt: null });
    store.state.workLog = [run('a', '2026-11-02T10:00:00Z', { accounting: accounting('complete', 1_000_000) }), run('b', '2026-11-02T11:00:00Z', { ticket: 'GH-8', accounting: accounting('complete', 2_000_000) })];
    // Two saved failures with the backoff already over: one on a ticket with no job at all, one on an admitted ticket.
    for (const key of ['GH-9', 'GH-10'])
        costLedger(store)!.entries.push({ key, revision: 1, microUsd: 1, pricedRuns: 1, partialRuns: 0, unpricedRuns: 0, coverageDigest: 'saved', status: 'blocked', retryAt: '2026-11-07T11:00:00Z', detail: '', effectId: null, attempt: 0, intendedUsd: null, updatedAt: '' });
    captureCost(store);
    expect(costLedger(store)!.entries.map(entry => [entry.key, entry.status])).toEqual(runtimeOnly
        ? [['GH-9', 'blocked'], ['GH-10', 'pending'], ['GH-7', 'pending']] : [['GH-9', 'pending'], ['GH-10', 'pending'], ['GH-7', 'pending'], ['GH-8', 'pending']]);
});
