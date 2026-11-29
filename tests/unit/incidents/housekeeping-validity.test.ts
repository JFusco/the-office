import { afterEach, expect, test } from 'vitest';
import { housekeepingLapse, observeWithHousekeeping } from '../../../server/incidents/housekeeping-validity';
import { staleStateSettlementGate } from '../../../server/incidents/settlement/gate';
import { syncIncidents } from '../../../server/incidents/sync-incidents';
import { boundReplacement, conversationScenario, OPEN_GATE, settlementWorld, slackScenario, type SettlementWorld } from './settlement/settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));

/** A Slack incident settled and its subject cleared by ordinary observation. */
async function settledSlack(ids = ['brain']) {
    const w = settlementWorld(ids); worlds.push(w);
    const s = slackScenario(w.stores.get('brain')!);
    w.sync(); w.advanceHours(25); w.sync();
    const id = w.incidentOf('slack-delivery', 'ask').id, proposal = await w.propose(id);
    expect((await w.settle(id, proposal)).status).toBe(200);
    return { w, s, id, proposal };
}
const pass = (w: SettlementWorld, gate = OPEN_GATE) => observeWithHousekeeping(w.ledger, w.observe(w.now()), w.stores, gate, w.now());
const lapses = (w: SettlementWorld, id: string) => w.ledger.events(id).filter(event => event.kind === 'housekeeping-lapsed');

test('a clean clearance keeps the incident housekept, also on a later pass that changes nothing', async () => {
    const { w, id } = await settledSlack();
    expect(pass(w).lapsed).toEqual([]);
    expect(pass(w)).toEqual({ change: { events: [], incidents: [] }, lapsed: [] });
    expect(w.ledger.get(id)!.state).toBe('housekept');
});

test('removing only the explicit Slack binding brings the warning back and lapses the settlement once, keeping it on record', async () => {
    const { w, s, id, proposal } = await settledSlack();
    pass(w);
    delete s.request.slackReplacement;
    expect(pass(w).lapsed).toEqual([id]);
    expect(pass(w).lapsed).toEqual([]);
    const incident = w.ledger.get(id)!;
    expect(incident.state).toBe('observed');
    expect(incident.settlements).toEqual([expect.objectContaining({ event: proposal.eventId, lapsed: expect.objectContaining({ reason: expect.stringContaining('ask') }) })]);
    expect(lapses(w, id)).toHaveLength(1);
    expect(s.original.supersededBy?.actor?.event).toBe(proposal.eventId);
});

test('the same-digest recurrence before the first clear is a readable sighting and lapses it', async () => {
    const { w, s, id } = await settledSlack();
    // The proof breaks before any observation has cleared the covered subject.
    s.replacement.text += ' (edited)';
    expect(pass(w).lapsed).toEqual([id]);
});

test('a new stop of the cause in another project lapses it; an unreadable project alone does not', async () => {
    const { w, id } = await settledSlack(['brain', 'cms-field-vocabulary']);
    pass(w);
    const unreadable = { ...w.observe(w.now()), unreadable: [{ projectId: 'cms-field-vocabulary', error: 'fixture outage' }] };
    unreadable.observations = unreadable.observations.filter(entry => entry.projectId !== 'cms-field-vocabulary');
    expect(observeWithHousekeeping(w.ledger, unreadable, w.stores, OPEN_GATE, w.now()).lapsed).toEqual([]);
    slackScenario(w.stores.get('cms-field-vocabulary')!);
    expect(pass(w).lapsed).toEqual([id]);
});

test('an active Overseer conversation resolution whose reply turns uncertain lapses it; a valid operator resolution stands', async () => {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    const brain = w.stores.get('brain')!, cec = w.stores.get('cec')!, c = conversationScenario(brain, cec);
    w.sync();
    const id = w.incidentOf('conversation', 'old').id;
    expect((await w.settle(id, await w.propose(id))).status).toBe(200);
    pass(w);
    expect(w.ledger.get(id)!.state).toBe('housekept');
    c.reply.receipts = [{ action: 'reply', target: 'retry', verified: true, uncertain: true }] as never;
    expect(housekeepingLapse(w.ledger.get(id)!, { sighted: new Set(), frozen: new Set() }, w.stores)).toContain('no longer a certain answer');
    expect(pass(w).lapsed).toEqual([id]);
});

test('with the shipped gate the same pass records ordinary observation and no Phase 8 lifecycle write, seeded housekept history included', async () => {
    const { w, id } = await settledSlack(['brain', 'cms-field-vocabulary']);
    pass(w);
    slackScenario(w.stores.get('cms-field-vocabulary')!);
    const closed = observeWithHousekeeping(w.ledger, w.observe(w.now()), w.stores, staleStateSettlementGate, w.now());
    expect(closed.lapsed).toEqual([]);
    expect(closed.change.events.length).toBeGreaterThan(0);
    expect(w.ledger.get(id)!.state).toBe('housekept');
    // The live timer's ordinary sync never lapses housekeeping either.
    syncIncidents(w.ledger, w.observe(w.now()), w.now(), undefined, () => {});
    expect(w.ledger.get(id)!.state).toBe('housekept');
    expect(lapses(w, id)).toHaveLength(0);
    expect(pass(w).lapsed).toEqual([id]);
});

test('after a lapse a newly bound replacement settles under a new event, both receipts kept, and the old event only replays', async () => {
    const { w, s, id, proposal } = await settledSlack();
    pass(w);
    delete s.request.slackReplacement;
    pass(w);
    const store = w.stores.get('brain')!;
    const extra = boundReplacement(store, s, '2', '2026-11-20T11:00:00.000Z');
    // The returned stop earns research eligibility again by ordinary observation.
    w.sync(); w.advanceHours(25); w.sync();
    const again = await w.propose(id);
    expect((await w.settle(id, again)).status).toBe(200);
    expect(s.original.supersededBy).toMatchObject({ replacementDeliveryId: extra.replacement.id, actor: { event: again.eventId } });
    expect(s.original.supersessionHistory).toEqual([expect.objectContaining({ actor: expect.objectContaining({ event: proposal.eventId }) })]);
    const writes = store.replay(0).length;
    expect((await w.settle(id, proposal)).body.replayed).toBe(true);
    expect(store.replay(0)).toHaveLength(writes);
});
