import { afterEach, expect, test } from 'vitest';
import type { SettlementProposal, SlackRecords } from '../../../src/contracts/stale-state';
import { conversationResolved, projectOutbox } from '../../../server/conversations/outbox';
import { reconcileConversation } from '../../../server/conversations/reconcile-conversation';
import { supersedeSlackDelivery } from '../../../server/conversations/slack/supersede-delivery';
import { overseerReplacementRequest, replacementContext, slackFingerprint, supersedingDelivery } from '../../../server/conversations/slack/supersession-proof';
import { investigationFollowUps } from '../../../server/it/investigations/follow-ups';
import { syncInvestigations } from '../../../server/it/investigations/ledger';
import { lapsedIn, mappings } from '../../../server/incidents/settlement/candidates';
import { slackMapping } from '../../../server/incidents/settlement/slack-mapping';
import { settlementActor } from '../../../server/incidents/settlement/request';
import { historicalRecordDigest } from '../../../server/operations/retire-history';
import { boundReplacement, conversationScenario, diagnosisScenario, humanMessage, maintenanceScenario, settlementWorld, slackScenario, type SettlementWorld } from './settlement/settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
const make = (ids?: string[]) => { const world = settlementWorld(ids); worlds.push(world); return world; };

/** A world whose Slack incident has earned research eligibility through ordinary observation. */
function slackWorld(ids = ['brain']) {
    const w = make(ids), scenarios = ids.map(id => slackScenario(w.stores.get(id)!));
    w.sync(); w.advanceHours(25); w.sync();
    return { w, scenarios, id: w.incidentOf('slack-delivery', 'ask').id };
}
/** Applies one subject's mapping as a commit that was never followed by its ledger write. */
function commitOnly(w: SettlementWorld, incidentId: string, proposal: SettlementProposal, subject: string) {
    const entry = proposal.settlements.find(settlement => settlement.subject === subject)!, record = w.ledger.get(incidentId)!.subjects.find(candidate => `${candidate.projectId}/${candidate.kind}/${candidate.id}` === subject)!;
    const store = w.stores.get(record.projectId)!, mapping = mappings(lapsedIn(w.ledger)).named.get(entry.mapping)!, context = { subject: record, store, stores: w.stores, now: w.now(), alive: () => false };
    store.transaction(() => mapping.apply(context, entry.records as never, settlementActor(incidentId, proposal), 'interrupted fixture commit'));
}

test('a missed Slack closeout is refused below the research threshold, then superseded for the incident once eligible, sending nothing', async () => {
    const w = make(), store = w.stores.get('brain')!, s = slackScenario(store);
    syncInvestigations(store);
    const bound = store.state.it!.investigations!.find(entry => entry.source.kind === 'slack')!;
    // An unrelated case ordinary sync would admit; the Overseer's branch must not.
    store.state.workLog = [{ id: 'unrelated', requestId: 'other', stage: 'readback', role: 'pm', status: 'failed', processId: 2147483602, ticket: '', startedAt: '2026-11-20T08:00:00Z', endedAt: '2026-11-20T08:01:00Z', failure: { category: 'other', dispatched: true, detail: 'x' } } as never];
    w.sync();
    const id = w.incidentOf('slack-delivery', 'ask').id, early = await w.propose(id), before = w.saved();
    expect(await w.settle(id, early)).toMatchObject({ status: 409, body: { error: expect.stringContaining('not eligible for research') } });
    expect(w.saved()).toBe(before);
    w.advanceHours(25); w.sync();
    const original = structuredClone(s.original), investigations = store.state.it!.investigations!.length, outbox = (store.state.outbox ?? []).map(item => item.id);
    const proposal = await w.propose(id), saved = await w.settle(id, proposal);
    expect(saved).toMatchObject({ status: 200, body: { replayed: false, event: { id: proposal.eventId, kind: 'stale-state-settled' }, incident: { state: 'housekept' } } });
    const { supersededBy, ...rest } = s.original;
    expect(rest).toEqual(original);
    expect(supersededBy).toMatchObject({ replacementDeliveryId: s.replacement.id, actor: { kind: 'overseer', incident: id, event: proposal.eventId } });
    expect(supersedingDelivery(store.state, s.original)?.id).toBe(s.replacement.id);
    expect(bound).toMatchObject({ status: 'resolved', attempts: 0, resolution: { kind: 'superseded', sourceId: s.replacement.id } });
    expect(store.state.it!.investigations).toHaveLength(investigations);
    expect((store.state.outbox ?? []).map(item => item.id)).toEqual(expect.arrayContaining(outbox));
    expect(store.replay(0).map(event => event.message)).toContain(`Earlier Slack warning closed by a verified replacement the Overseer recorded for incident ${id}. Original send outcome and failure history retained.`);
    w.sync();
    expect(w.ledger.get(id)!.subjects.find(subject => subject.id === 'ask')!.status).toBe('cleared');
    expect(w.settlementEvents()).toHaveLength(1);
});

test('a failed human conversation with one later answered retry in another project is reconciled; both messages are kept and none is made', async () => {
    const w = make(['brain', 'cec']), brain = w.stores.get('brain')!, cec = w.stores.get('cec')!, c = conversationScenario(brain, cec);
    w.sync();
    const id = w.incidentOf('conversation', 'old').id, retry = structuredClone(c.retry), reply = structuredClone(c.reply), counts = [brain.state.messages.length, cec.state.messages.length];
    const proposal = await w.propose(id);
    expect((await w.settle(id, proposal)).status).toBe(200);
    expect(c.original).toMatchObject({ status: 'failed', error: 'Old schema failure', resolvedBy: { messageId: 'retry', project: 'cec', actor: { kind: 'overseer', incident: id, event: proposal.eventId } } });
    expect([c.retry, c.reply]).toEqual([retry, reply]);
    expect([brain.state.messages.length, cec.state.messages.length]).toEqual(counts);
    expect(conversationResolved(brain.state, c.original)).toBe(true);
    w.sync();
    expect(w.ledger.get(id)!.subjects[0].status).toBe('cleared');
});

test('exhausted inactive Brain maintenance is retired by the Overseer for the incident, never as Joe, keeping its failure and checkpoint', async () => {
    const w = make(), store = w.stores.get('brain')!, { run, checkpoint } = maintenanceScenario(store);
    w.sync();
    const id = w.incidentOf('maintenance', 'old-run').id, { retirement: _none, ...before } = structuredClone(run), kept = structuredClone(checkpoint);
    const proposal = await w.propose(id);
    expect((await w.settle(id, proposal)).status).toBe(200);
    const { retirement, ...after } = run;
    expect(after).toEqual(before);
    expect(checkpoint).toEqual(kept);
    expect(retirement).toMatchObject({ kind: 'incomplete-history', recordSha256: historicalRecordDigest(run), actor: { kind: 'overseer', incident: id, event: proposal.eventId } });
    expect(retirement).not.toHaveProperty('requestId');
    expect(retirement!.reason).toContain(`by the Overseer for incident ${id}`);
    expect(retirement!.reason).not.toContain('Joe');
    expect(store.replay(0).map(event => event.message)).toContain(`1 historical records retired by the Overseer for incident ${id}. Original failures and counters remain; no success, cause or maintenance completion is claimed.`);
    expect(projectOutbox(store.state, w.now()).filter(item => item.status === 'open').map(item => item.id)).not.toContain('maintenance:old-run');
    w.sync();
    expect(w.ledger.get(id)!.subjects.every(subject => subject.status === 'cleared')).toBe(true);
});

test('a blocked harness diagnosis retire-history accepts is retired for its incident; the follow-up and the collector drop it', async () => {
    const w = make(), store = w.stores.get('brain')!, { entry } = diagnosisScenario(store);
    w.sync();
    const id = w.incidentOf('investigation', entry.id).id;
    expect((await w.settle(id, await w.propose(id))).status).toBe(200);
    expect(entry).toMatchObject({ status: 'blocked', attempts: 3, retirement: { actor: { kind: 'overseer', incident: id } } });
    expect(investigationFollowUps(store).some(followUp => followUp.id === entry.id)).toBe(false);
    w.sync();
    expect(w.ledger.get(id)!.subjects[0].status).toBe('cleared');
});

test('the same proposal replays; the same event ID with another reason, revision or target is refused; a generic event cannot use the ID', async () => {
    const { w, id } = slackWorld(), proposal = await w.propose(id), first = await w.settle(id, proposal);
    const writes = w.stores.get('brain')!.replay(0).length;
    expect(await w.settle(id, proposal)).toMatchObject({ status: 200, body: { ...first.body, incident: expect.any(Object), replayed: true } });
    expect(w.stores.get('brain')!.replay(0)).toHaveLength(writes);
    for (const changed of [{ ...proposal, reason: `${proposal.reason} Again.` }, { ...proposal, expectedRevision: proposal.expectedRevision + 1 }])
        expect((await w.settle(id, changed)).body.error).toContain('already recorded with different content');
    // The generic events route refuses the reserved ID outright (the service answers its throw with 409) and writes nothing.
    const before = w.saved();
    await expect(w.call('POST', `/api/incidents/${id}/events`, { kind: 'dismissed', eventId: proposal.eventId, expectedRevision: 1, reason: 'x', packet: 'a'.repeat(64), cited: [{ path: 'a.ts', sha256: 'a'.repeat(64) }] })).rejects.toThrow('does not start with inc-');
    expect(w.saved()).toBe(before);
});

const refusals: [string, (w: SettlementWorld, id: string, s: ReturnType<typeof slackScenario>) => Promise<SettlementProposal>, string][] = [
    ['a stale packet digest', (w, id) => w.propose(id, p => { p.packet = 'e'.repeat(64); }), 'is not the evidence'],
    ['a stale revision', (w, id) => w.propose(id, p => { p.expectedRevision -= 1; }), 'read it again'],
    ['a stale subject digest', (w, id) => w.propose(id, p => { p.settlements[0] = { ...p.settlements[0], digest: 'e'.repeat(64) }; }), 'each as it stands'],
    ['an additional subject', (w, id) => w.propose(id, p => { p.settlements.push({ ...p.settlements[0], subject: 'brain/slack-delivery/zzz' }); }), 'is not a subject'],
    ['another release', (w, id) => w.propose(id, p => { p.basis.release.commit = 'a'.repeat(40); }), 'release'],
    ['a replacement receipt changed after the reading', async (w, id, s) => { const p = await w.propose(id); s.replacement.text += ' (edited)'; return p; }, 'not the ones the Office would settle'],
    ['a proposed fingerprint the Office would not settle', (w, id) => w.propose(id, p => { (p.settlements[0].records as any).supersessions[0].replacement.fingerprint = 'e'.repeat(64); }), 'not the ones the Office would settle'],
    ['a binding removed after the reading', async (w, id, s) => { const p = await w.propose(id); delete s.request.slackReplacement; return p; }, 'names'],
    ['a binding to another delivery', async (w, id, s) => { const p = await w.propose(id); s.request.slackReplacement = { originalDeliveryId: 'someone-else', reason: 'x' }; return p; }, 'names'],
    ['a second bound replacement', async (w, id, s) => { const p = await w.propose(id); const store = w.stores.get('brain')!; store.state.messages.push(humanMessage({ ...s.request, id: 'replace-2' })); store.state.slackDeliveries!.push({ ...s.replacement, id: 'replacement-2', requestId: 'replace-2' }); return p; }, 'more than one'],
    ['a linked write added after the reading, without observation', async (w, id) => { const p = await w.propose(id); w.stores.get('brain')!.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('e1','brain:notice:ask','uncertain','{}')").run(); return p; }, 'dispatching or uncertain'],
    ['an uncertain Slack send in the Effects ledger', async (w, id) => { const p = await w.propose(id); w.stores.get('brain')!.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('slack:ask','brain:other:x','uncertain','{\"id\":\"slack:ask\",\"status\":\"uncertain\"}')").run(); return p; }, 'Effects ledger'],
    ['a paused project', async (w, id) => { const p = await w.propose(id); w.stores.get('brain')!.state.paused = true; return p; }, 'paused'],
    ['an operator closeout first', async (w, id, s) => { const p = await w.propose(id); supersedeSlackDelivery(w.stores.get('brain')!, { originalDeliveryId: s.original.id, replacementDeliveryId: s.replacement.id, reason: 'Joe closed it' }); return p; }, 'no longer stands'],
];
test.each(refusals)('%s is refused before any write and changes nothing', async (_name, make, message) => {
    const { w, id, scenarios } = slackWorld(), proposal = await make(w, id, scenarios[0]), before = w.saved();
    const answer = await w.settle(id, proposal);
    expect(answer.status).toBe(409);
    expect(answer.body.error).toContain(message);
    expect(answer.body).not.toHaveProperty('partial');
    expect(w.saved()).toBe(before);
});

test('a ticket-only replacement without the explicit binding is never a candidate', async () => {
    const w = make(), store = w.stores.get('brain')!;
    slackScenario(store, '', { bound: false });
    w.sync(); w.advanceHours(25); w.sync();
    expect((await w.read(w.incidentOf('slack-delivery', 'ask').id)).subjects[0]).toMatchObject({ unsupported: expect.stringContaining('names') });
});

test('a stop of the same cause in another project after the reading refuses the incident, without observation', async () => {
    const { w, id } = slackWorld(['brain', 'cms-field-vocabulary']);
    const proposal = await w.propose(id);
    slackScenario(w.stores.get('cms-field-vocabulary')!, '-late');
    const before = w.saved();
    expect((await w.settle(id, proposal)).body.error).toContain('no longer stands as the ledger holds it');
    expect(w.saved()).toBe(before);
});

test('a two-project settlement interrupted after the first commit blocks any other event, then finishes once on the same proposal', async () => {
    const { w, id } = slackWorld(['brain', 'cms-field-vocabulary']);
    const proposal = await w.propose(id);
    expect(proposal.settlements.map(entry => entry.subject)).toEqual(['brain/slack-delivery/ask', 'cms-field-vocabulary/slack-delivery/ask']);
    commitOnly(w, id, proposal, 'brain/slack-delivery/ask');
    w.sync();
    const brain = w.stores.get('brain')!, proof = structuredClone(brain.state.slackDeliveries!.find(d => d.id === 'delivery')!.supersededBy), writes = brain.replay(0).length;
    expect(w.ledger.get(id)!.revision).toBeGreaterThan(proposal.expectedRevision);
    // A fresh event for what is left cannot take credit for the unfinished one.
    const other = await w.propose(id), before = w.saved(), refused = await w.settle(id, other);
    expect(refused.body.error).toContain(`Settlement ${proposal.eventId} of incident ${id} is unfinished`);
    expect(w.saved()).toBe(before);
    const finished = await w.settle(id, proposal);
    expect(finished).toMatchObject({ status: 200, body: { incident: { state: 'housekept' }, event: { body: { finished: true } } } });
    expect(brain.state.slackDeliveries!.find(d => d.id === 'delivery')!.supersededBy).toEqual(proof);
    expect(brain.replay(0)).toHaveLength(writes);
    expect(w.settlementEvents()).toHaveLength(1);
});

test('a settlement whose every project committed before the ledger write completes from its receipts alone', async () => {
    const { w, id } = slackWorld(['brain', 'cms-field-vocabulary']), proposal = await w.propose(id);
    for (const entry of proposal.settlements) commitOnly(w, id, proposal, entry.subject);
    w.sync();
    const writes = [...w.stores.values()].map(store => store.replay(0).length);
    expect((await w.settle(id, proposal)).status).toBe(200);
    expect([...w.stores.values()].map(store => store.replay(0).length)).toEqual(writes);
    expect(w.settlementEvents()).toHaveLength(1);
});

test('during the gap a changed remaining target or a new stop is a partial result: commits stand, nothing more is written, no event', async () => {
    for (const change of ['target', 'stop'] as const) {
        const { w, id, scenarios } = slackWorld(['brain', 'cms-field-vocabulary']), proposal = await w.propose(id);
        commitOnly(w, id, proposal, 'brain/slack-delivery/ask');
        if (change === 'target') scenarios[1].replacement.text += ' (edited)';
        else { slackScenario(w.stores.get('brain')!, '-new'); }
        const before = w.saved(), answer = await w.settle(id, proposal);
        expect(answer.status, change).toBe(409);
        expect(answer.body.partial, change).toMatchObject({ event: proposal.eventId, committed: [{ subject: 'brain/slack-delivery/ask' }] });
        expect(w.saved(), change).toBe(before);
        expect(w.settlementEvents(), change).toHaveLength(0);
    }
});

test('a conversation commit followed by an operator choosing another retry keeps the Overseer receipt in history and reports a partial result', async () => {
    const w = make(['brain', 'cec']), brain = w.stores.get('brain')!, cec = w.stores.get('cec')!, c = conversationScenario(brain, cec);
    w.sync();
    const id = w.incidentOf('conversation', 'old').id, proposal = await w.propose(id);
    commitOnly(w, id, proposal, 'brain/conversation/old');
    cec.state.messages.push(humanMessage({ id: 'retry-joe', body: 'Joe: Discuss CEC goals', createdAt: '2026-11-20T12:00:00.000Z' }), humanMessage({ id: 'reply-joe', requestId: 'retry-joe', from: 'pm', to: 'human' as never, createdAt: '2026-11-20T12:05:00.000Z' }));
    reconcileConversation(brain, cec, { id: 'old', replacementProject: 'cec', replacementId: 'retry-joe' }, w.now());
    expect(c.original.resolvedBy).toMatchObject({ messageId: 'retry-joe' });
    expect(c.original.resolvedBy).not.toHaveProperty('actor');
    expect(c.original.resolutionHistory).toEqual([expect.objectContaining({ messageId: 'retry', actor: expect.objectContaining({ event: proposal.eventId }) })]);
    const answer = await w.settle(id, proposal);
    expect(answer.status).toBe(409);
    expect(answer.body.error).toMatch(/partial/);
    expect(w.settlementEvents()).toHaveLength(0);
});

test('a conversation commit whose cross-project reply turns uncertain before the ledger write is a partial result with no housekept event', async () => {
    const w = make(['brain', 'cec']), c = conversationScenario(w.stores.get('brain')!, w.stores.get('cec')!);
    w.sync();
    const id = w.incidentOf('conversation', 'old').id, proposal = await w.propose(id);
    commitOnly(w, id, proposal, 'brain/conversation/old');
    c.reply.receipts = [{ action: 'reply', target: 'retry', verified: true, uncertain: true }] as never;
    const answer = await w.settle(id, proposal);
    expect(answer.body.partial).toMatchObject({ committed: [{ subject: 'brain/conversation/old' }] });
    expect(w.ledger.get(id)!.state).toBe('observed');
});

test('FIND-025: a finalized, unlapsed Slack settlement refuses a new event naming another qualifying bound replacement; stores and ledger stay byte-identical', async () => {
    const { w, id, scenarios: [s] } = slackWorld(), first = await w.propose(id);
    expect((await w.settle(id, first)).status).toBe(200);
    w.sync();
    const store = w.stores.get('brain')!, proof = structuredClone(s.original.supersededBy);
    expect(w.ledger.get(id)).toMatchObject({ state: 'housekept', settlements: [{ event: first.eventId }] });
    expect(w.ledger.get(id)!.settlements![0].lapsed).toBeUndefined();
    // Another replacement that qualifies on its own: newer, confirmed, same recipient and work, explicitly bound to the original.
    const extra = boundReplacement(store, s, '2', '2026-11-20T11:00:00.000Z'), context = replacementContext(store.state, s.original, extra.replacement);
    expect(context).toMatch(/^[0-9a-f]{64}$/);
    expect(overseerReplacementRequest(store.state, s.original, extra.replacement)?.id).toBe(extra.request.id);
    // A proposal for it with that replacement's own context, at the incident's current revision and packet.
    const reading = await w.read(id);
    expect(reading.subjects).toEqual([]);
    const [settled] = first.settlements, records = settled.records as SlackRecords;
    const other: SettlementProposal = { ...first, eventId: 'inc-settlement:00000000-0000-4000-8000-000000000025', expectedRevision: reading.revision, packet: reading.packet,
        settlements: [{ ...settled, records: { supersessions: [{ original: records.supersessions[0].original, replacement: { id: extra.replacement.id, fingerprint: slackFingerprint(extra.replacement) }, request: { id: extra.request.id }, context: context! }] } } as never] };
    const before = w.saved(), answer = await w.settle(id, other);
    expect(answer).toEqual({ status: 409, body: { error: 'An incident that is housekept cannot record stale-state-settled; it must be observed or triaged or recurred' } });
    expect(w.saved()).toBe(before);
    expect(s.original.supersededBy).toEqual(proof);
    expect(supersedingDelivery(store.state, s.original)?.id).toBe(s.replacement.id);
    // Below the lifecycle, the mapping offers nothing over a proof that still holds, and the entry point never replaces it.
    const subject = w.ledger.get(id)!.subjects.find(candidate => candidate.id === 'ask')!;
    expect(slackMapping(() => false).find({ subject, store, stores: w.stores, now: w.now(), alive: () => false })).toEqual({ unsupported: 'every uncertain delivery of this request is already superseded' });
    expect(() => supersedeSlackDelivery(store, { originalDeliveryId: s.original.id, replacementDeliveryId: extra.replacement.id, reason: 'x' }, settlementActor(id, other))).toThrow('still holds');
    expect(w.saved()).toBe(before);
});

test('a later project paused after an earlier commit is refused inside its own transaction; the first commit stands as partial, and the same proposal finishes once it runs again', async () => {
    const { w, id } = slackWorld(['brain', 'cms-field-vocabulary']), proposal = await w.propose(id);
    const brain = w.stores.get('brain')!, cms = w.stores.get('cms-field-vocabulary')!;
    // Runs after brain's transaction commits and before cms's begins.
    const pause = (event: { kind: string }) => { if (event.kind === 'slack-delivery-superseded') cms.state.paused = true; };
    brain.listeners.add(pause);
    const untouched = JSON.stringify(cms.state.slackDeliveries), answer = await w.settle(id, proposal);
    brain.listeners.delete(pause);
    expect(answer.status).toBe(409);
    expect(answer.body.partial).toEqual({ event: proposal.eventId, committed: [{ subject: 'brain/slack-delivery/ask', mapping: 'supersede-slack-delivery' }], refused: [{ subject: 'cms-field-vocabulary/slack-delivery/ask', reason: expect.stringContaining('is paused') }] });
    expect(JSON.stringify(cms.state.slackDeliveries)).toBe(untouched);
    expect(w.settlementEvents()).toHaveLength(0);
    cms.state.paused = false;
    const writes = brain.replay(0).length;
    expect((await w.settle(id, proposal)).status).toBe(200);
    expect(brain.replay(0)).toHaveLength(writes);
    expect(w.settlementEvents()).toHaveLength(1);
});


test('a stop of the cause an observation records between two project commits refuses the later project before its first write', async () => {
    const { w, id } = slackWorld(['brain', 'cms-field-vocabulary']), proposal = await w.propose(id);
    const brain = w.stores.get('brain')!, cms = w.stores.get('cms-field-vocabulary')!;
    let extra: ReturnType<typeof slackScenario> | undefined;
    // After brain commits: a new uncertain delivery of the same cause in cms, and an ordinary sync that records it.
    const record = (event: { kind: string }) => { if (event.kind !== 'slack-delivery-superseded' || extra) return; extra = slackScenario(cms, '-new'); w.sync(); };
    brain.listeners.add(record);
    const untouched = JSON.stringify(cms.state.slackDeliveries!.filter(delivery => delivery.id === 'delivery')), answer = await w.settle(id, proposal);
    brain.listeners.delete(record);
    expect(w.ledger.get(id)!.subjects.some(subject => subject.id === 'ask-new' && subject.status === 'open')).toBe(true);
    expect(answer.status).toBe(409);
    expect(answer.body.partial).toEqual({ event: proposal.eventId, committed: [{ subject: 'brain/slack-delivery/ask', mapping: 'supersede-slack-delivery' }], refused: [{ subject: 'cms-field-vocabulary/slack-delivery/ask', reason: expect.stringContaining('cms-field-vocabulary/slack-delivery/ask-new is open and not covered') }] });
    expect(JSON.stringify(cms.state.slackDeliveries!.filter(delivery => delivery.id === 'delivery'))).toBe(untouched);
    expect(cms.state.slackDeliveries!.find(delivery => delivery.id === 'delivery')!.supersededBy).toBeUndefined();
    expect(w.settlementEvents()).toHaveLength(0);
    // Once the extra stop clears, the same proposal finishes without writing brain again.
    extra!.original.status = 'confirmed';
    w.sync();
    const writes = brain.replay(0).length;
    expect((await w.settle(id, proposal)).status).toBe(200);
    expect(brain.replay(0)).toHaveLength(writes);
    expect(w.settlementEvents()).toHaveLength(1);
});

test('a new episode under an already committed subject, recorded between project commits, refuses the later project before its first write', async () => {
    const { w, id, scenarios: [brainScenario] } = slackWorld(['brain', 'cms-field-vocabulary']), proposal = await w.propose(id);
    const brain = w.stores.get('brain')!, cms = w.stores.get('cms-field-vocabulary')!;
    let recorded = false;
    // After brain commits: a later uncertain delivery for brain's same request (a new episode of that subject), recorded by an ordinary sync.
    const record = (event: { kind: string }) => {
        if (event.kind !== 'slack-delivery-superseded' || recorded) return;
        recorded = true;
        // A new delivery: the original's fields without the proof the commit just wrote on it.
        const { supersededBy: _proof, supersessionHistory: _history, ...fields } = brainScenario.original;
        brain.state.slackDeliveries!.push({ ...fields, id: 'delivery-later', createdAt: '2026-11-21T09:00:00.000Z', updatedAt: '2026-11-21T09:01:00.000Z' });
        w.sync();
    };
    brain.listeners.add(record);
    const before = JSON.stringify(cms.state.slackDeliveries), answer = await w.settle(id, proposal);
    brain.listeners.delete(record);
    const subject = w.ledger.get(id)!.subjects.find(candidate => candidate.projectId === 'brain' && candidate.id === 'ask')!;
    expect(subject).toMatchObject({ status: 'open', episodeCount: 2 });
    expect(answer.status).toBe(409);
    expect(answer.body.partial).toEqual({ event: proposal.eventId, committed: [{ subject: 'brain/slack-delivery/ask', mapping: 'supersede-slack-delivery' }], refused: [{ subject: 'cms-field-vocabulary/slack-delivery/ask', reason: expect.stringContaining('brain/slack-delivery/ask is open and not covered') }] });
    expect(JSON.stringify(cms.state.slackDeliveries)).toBe(before);
    expect(w.settlementEvents()).toHaveLength(0);
    // The new episode is evidence the receipt does not cover: the same proposal stays partial and still writes nothing more.
    const writes = [brain.replay(0).length, cms.replay(0).length];
    expect((await w.settle(id, proposal)).body.partial).toMatchObject({ committed: [{ subject: 'brain/slack-delivery/ask' }] });
    expect([brain.replay(0).length, cms.replay(0).length]).toEqual(writes);
    expect(w.settlementEvents()).toHaveLength(0);
});
