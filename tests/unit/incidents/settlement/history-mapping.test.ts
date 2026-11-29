import { afterEach, expect, test } from 'vitest';
import { historyMapping, overseerIntent } from '../../../../server/incidents/settlement/history-mapping';
import { enqueueHistoryRetirement, historicalRecordDigest } from '../../../../server/operations/retire-history';
import { itInvestigations } from '../../../../server/incidents/sources/it-investigations';
import { observe } from '../incident-fixture';
import { diagnosisScenario, maintenanceScenario, settlementWorld, transientReadScenario, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
function setup(kind: 'maintenance' | 'investigation' = 'maintenance', alive = () => false) {
    const w = settlementWorld(); worlds.push(w);
    const store = w.stores.get('brain')!, m = kind === 'maintenance' ? maintenanceScenario(store) : null, d = kind === 'investigation' ? diagnosisScenario(store) : null;
    w.sync();
    const subject = w.incidentOf(kind, kind === 'maintenance' ? 'old-run' : d!.entry.id).subjects.find(candidate => candidate.kind === kind)!;
    return { w, store, m, d, context: { subject, store, stores: w.stores, now: w.now(), alive } };
}

test('the Overseer intent stays within retire-history bounds and names the incident, never Joe', () => {
    const intent = overseerIntent({ kind: 'maintenance', id: 'run', sha256: 'a'.repeat(64) }, 'inc-0000000000000001', 'x'.repeat(2000));
    expect(intent.reason.length).toBeLessThanOrEqual(1000);
    expect(intent.reason.startsWith('Retired as incomplete history by the Overseer for incident inc-0000000000000001:')).toBe(true);
    expect(intent.acceptIncompleteHistory).toBe(true);
});

test('exhausted inactive Brain maintenance and a visible blocked harness diagnosis are eligible exactly as retire-history accepts them', () => {
    const maintenance = setup();
    expect(historyMapping.find(maintenance.context)).toEqual({ records: { disposition: 'incomplete-history', target: { kind: 'maintenance', id: 'old-run', sha256: historicalRecordDigest(maintenance.m!.run) } } });
    const diagnosis = setup('investigation');
    expect(itInvestigations(observe(diagnosis.store, [], diagnosis.w.now()))).toHaveLength(1);
    expect(historyMapping.find(diagnosis.context)).toMatchObject({ records: { target: { kind: 'investigation', id: diagnosis.d!.entry.id } } });
});

test.each([
    ['a live worker', (f: ReturnType<typeof setup>) => { f.context.alive = () => true; }, 'positively settled'],
    ['an independent checkpoint stop', (f: ReturnType<typeof setup>) => { f.m!.checkpoint.detail = 'Its own reason'; }, 'stopped for its own reason'],
    ['an active claim', (f: ReturnType<typeof setup>) => { f.store.claimWork({ projectId: 'brain', kind: 'maintenance', id: 'old-run' }, 'owner', 'run'); }, 'related claims'],
    ['an unsettled write', (f: ReturnType<typeof setup>) => { f.store.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('e','brain:maintenance:old-run','uncertain','{}')").run(); }, 'Unsettled'],
    ['an unfinished handoff', (f: ReturnType<typeof setup>) => { f.m!.run.blockerFollowup = { status: 'blocked', detail: 'Still owed' }; }, 'unfinished handoff'],
    ["Joe's own queued retirement of the record", (f: ReturnType<typeof setup>) => { enqueueHistoryRetirement(f.store, { acceptIncompleteHistory: true, reason: 'Joe accepts this exact record as incomplete history.', targets: [{ kind: 'maintenance', id: 'old-run', sha256: historicalRecordDigest(f.m!.run) }] }, () => false); }, 'already queued'],
])('%s refuses the retirement', (_name, change, message) => {
    const f = setup();
    change(f);
    expect(historyMapping.find(f.context)).toMatchObject({ unsupported: expect.stringContaining(message) });
});

test("a disjoint queued operator retirement leaves the record eligible and Joe's request untouched", () => {
    const f = setup();
    const request = { id: 'joe-request', action: 'retire-incomplete-history', key: '', head: '', requestedAt: '2026-11-20T11:00:00.000Z', status: 'queued' as const, lane: 'operations' as const, detail: 'Joe authorized retirement',
        historyRetirement: { acceptIncompleteHistory: true as const, reason: 'Joe accepts a different exact record as incomplete history.', targets: [{ kind: 'investigation' as const, id: 'unrelated', sha256: 'a'.repeat(64) }] } };
    f.store.state.coordination!.requests = [request];
    const saved = structuredClone(request);
    expect(historyMapping.find(f.context)).toHaveProperty('records');
    expect(f.store.state.coordination!.requests).toEqual([saved]);
});

test('a blocked transient read with its closed claim and saved evidence is visible and eligible; a queued one is seen by no incident', () => {
    const w = settlementWorld(['cec']); worlds.push(w);
    const store = w.stores.get('cec')!, { entry } = transientReadScenario(store);
    w.sync();
    const subject = w.incidentOf('investigation', entry.id).subjects.find(candidate => candidate.kind === 'investigation')!;
    expect(historyMapping.find({ subject, store, stores: w.stores, now: w.now(), alive: () => false })).toMatchObject({ records: { target: { kind: 'investigation', id: entry.id } } });
    const hidden = settlementWorld(['cec']); worlds.push(hidden);
    const queued = transientReadScenario(hidden.stores.get('cec')!, false);
    hidden.sync();
    expect(hidden.ledger.list().some(incident => incident.subjects.some(candidate => candidate.id === queued.entry.id))).toBe(false);
});
