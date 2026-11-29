import { afterEach, expect, test } from 'vitest';
import { slackMapping } from '../../../../server/incidents/settlement/slack-mapping';
import { slackFingerprint } from '../../../../server/conversations/slack/supersession-proof';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { humanMessage, settlementWorld, slackScenario, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
function setup() {
    const w = settlementWorld(); worlds.push(w);
    const store = w.stores.get('brain')!, s = slackScenario(store);
    w.sync();
    const subject = w.incidentOf('slack-delivery', 'ask').subjects[0];
    const context = { subject, store, stores: w.stores, now: w.now(), alive: () => false };
    return { w, store, s, context, mapping: slackMapping(() => false) };
}

test('every uncertain original of the request gets its one explicitly bound replacement, by fingerprint and context', () => {
    const { s, context, mapping } = setup();
    expect(mapping.find(context)).toEqual({ records: { supersessions: [{ original: { id: s.original.id, fingerprint: slackFingerprint(s.original) }, replacement: { id: s.replacement.id, fingerprint: slackFingerprint(s.replacement) }, request: { id: s.request.id }, context: expect.stringMatching(/^[0-9a-f]{64}$/) }] } });
});

test('grouped originals of one request are all covered, in ID order; one left without a bound replacement refuses the subject', () => {
    const { store, s, context, mapping } = setup();
    const second = { ...s.original, id: 'delivery-b', createdAt: '2026-11-20T10:05:00.000Z' };
    store.state.slackDeliveries!.push(second);
    expect(mapping.find(context)).toMatchObject({ unsupported: expect.stringContaining('delivery-b') });
    store.state.messages.push(humanMessage({ ...s.request, id: 'replace-b', slackReplacement: { originalDeliveryId: 'delivery-b', reason: 'Again' } }));
    store.state.slackDeliveries!.push({ ...s.replacement, id: 'replacement-b', requestId: 'replace-b' });
    expect(mapping.find(context)).toMatchObject({ records: { supersessions: [{ original: { id: 'delivery' } }, { original: { id: 'delivery-b' } }] } });
});

test.each([
    ['ticket-only linkage', (f: ReturnType<typeof setup>) => { delete f.s.request.slackReplacement; }, 'names'],
    ['a wrong binding', (f: ReturnType<typeof setup>) => { f.s.request.slackReplacement = { originalDeliveryId: 'other', reason: 'x' }; }, 'names'],
    ['another recipient', (f: ReturnType<typeof setup>) => { f.s.replacement.targetId = 'UOTHER'; }, 'names'],
    ['another workspace', (f: ReturnType<typeof setup>) => { f.s.replacement.workspaceId = 'TOTHER'; }, 'names'],
    ['another linked ticket', (f: ReturnType<typeof setup>) => { f.s.request.ticket = 'GH-999'; }, 'names'],
    ['a future receipt', (f: ReturnType<typeof setup>) => { f.s.replacement.createdAt = '2026-12-01T00:00:00.000Z'; }, 'names'],
    ['an operator proof that no longer holds', (f: ReturnType<typeof setup>) => { f.s.original.supersededBy = { projectId: 'brain', replacementDeliveryId: 'gone', originalFingerprint: '', replacementFingerprint: '', contextFingerprint: '', reason: 'Joe', at: '2026-11-20T11:00:00.000Z' }; }, 'only the operator'],
    ['an earlier Overseer proof whose settlement has not lapsed', (f: ReturnType<typeof setup>) => { f.s.original.supersededBy = { projectId: 'brain', replacementDeliveryId: 'gone', originalFingerprint: '', replacementFingerprint: '', contextFingerprint: '', reason: 'x', at: '2026-11-20T11:00:00.000Z', actor: { kind: 'overseer', incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'a'.repeat(64) } }; }, 'has not lapsed'],
    ['an independent uncertain write for the request', (f: ReturnType<typeof setup>) => { f.store.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('e','brain:conversation:ask','dispatching','{}')").run(); }, 'dispatching or uncertain'],
    ['an unsettled write on the replacement request', (f: ReturnType<typeof setup>) => { f.store.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('e','brain:conversation:replace','uncertain','{}')").run(); }, 'the replacement is not settled'],
    ['a claim on the replacement request', (f: ReturnType<typeof setup>) => { f.store.claimWork({ projectId: 'brain', kind: 'conversation', id: 'replace' }, 'owner', 'reply'); }, 'the replacement is not settled'],
    ['an IT case of the delivery being worked', (f: ReturnType<typeof setup>) => { syncInvestigations(f.store); f.store.state.it!.investigations!.find(entry => entry.source.id === 'delivery')!.status = 'working'; }, 'is being worked'],
    ['a replacement created at the same instant as the original', (f: ReturnType<typeof setup>) => { f.s.replacement.createdAt = f.s.original.createdAt; }, 'strictly newer'],
])('%s leaves the delivery untouched', (_name, change, message) => {
    const f = setup();
    change(f);
    expect(f.mapping.find(f.context)).toMatchObject({ unsupported: expect.stringContaining(message) });
});
