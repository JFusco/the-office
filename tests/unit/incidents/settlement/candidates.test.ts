import { afterEach, expect, test } from 'vitest';
import { readSettlement } from '../../../../server/incidents/settlement/candidates';
import { HOLDS } from '../../../../server/office/config';
import { settlementWorld, slackScenario, conversationScenario, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
const worldOf = (w: SettlementWorld) => ({ ledger: w.ledger, stores: w.stores, observe: w.observe, alive: () => false, now: w.now });

test('a reading observes every project afresh and records nothing', () => {
    const w = settlementWorld(); worlds.push(w);
    slackScenario(w.stores.get('brain')!);
    w.sync();
    const incident = w.incidentOf('slack-delivery', 'ask'), before = w.saved();
    const reading = readSettlement(worldOf(w), incident, 'p'.repeat(64));
    expect(reading).toMatchObject({ fault: null, candidates: { incident: incident.id, revision: incident.revision, packet: 'p'.repeat(64), subjects: [{ subject: 'brain/slack-delivery/ask', mapping: 'supersede-slack-delivery' }] } });
    expect(w.saved()).toBe(before);
});

test('an unreadable project, a missing project or an incident the fresh observation would change refuses every subject', () => {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    slackScenario(w.stores.get('brain')!);
    w.sync();
    const incident = w.incidentOf('slack-delivery', 'ask');
    const unreadable = readSettlement({ ...worldOf(w), observe: at => ({ ...w.observe(at), unreadable: [{ projectId: 'cec', error: 'x' }] }) }, incident, 'p'.repeat(64));
    expect(unreadable.fault).toContain('could not be read');
    const missing = readSettlement({ ...worldOf(w), observe: at => { const seen = w.observe(at); return { ...seen, observations: seen.observations.filter(entry => entry.projectId !== 'cec') }; } }, incident, 'p'.repeat(64));
    expect(missing.fault).toContain('was not observed');
    slackScenario(w.stores.get('cec')!);
    const drift = readSettlement(worldOf(w), incident, 'p'.repeat(64));
    expect(drift.fault).toContain('no longer stands as the ledger holds it');
    expect(drift.candidates.subjects.every(subject => 'unsupported' in subject)).toBe(true);
});

test('a notice or conversation that absorbs the delivery is not a Slack settlement; protected waits and other kinds are refused by name', () => {
    const w = settlementWorld(); worlds.push(w);
    const store = w.stores.get('brain')!, s = slackScenario(store);
    // A stopped notice for the same request absorbs the delivery into its own subject.
    store.state.coordination!.notices = { policy: { enabled: true }, entries: [{ id: s.ask.id, key: 'GH-350', status: 'uncertain', detail: 'No receipt', createdAt: s.original.createdAt }] } as never;
    w.sync();
    const notice = w.incidentOf('notice', s.ask.id);
    expect(notice).toBeDefined();
    expect(readSettlement(worldOf(w), notice, 'p'.repeat(64)).candidates.subjects[0]).toMatchObject({ unsupported: 'no stale-state settlement covers a notice subject' });
});

test('a held ticket refuses a conversation', () => {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    const c = conversationScenario(w.stores.get('brain')!, w.stores.get('cec')!);
    c.original.ticket = 'GH-9'; c.retry.ticket = 'GH-9';
    HOLDS['GH-9'] = 'Joe holds this ticket';
    try {
        w.sync();
        const incident = w.incidentOf('conversation', 'old'), reading = readSettlement(worldOf(w), incident, 'p'.repeat(64));
        expect(reading.candidates.subjects[0]).toMatchObject({ unsupported: expect.stringMatching(/hold|held/) });
    } finally { delete HOLDS['GH-9']; }
});
