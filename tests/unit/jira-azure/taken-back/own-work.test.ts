import { afterEach, expect, test } from 'vitest';
import { Conversations } from '../../../../server/conversations/conversations';
import { Engine } from '../../../../server/scheduling/engine';
import { HOLDS } from '../../../../server/office/config';
import { REPAIR_WAIT_MS, standingStop, waitKey } from '../../../../server/incidents/repair/repair-wait';
import { ownWork } from '../../../../server/jira-azure/taken-back/own-work';
import { decision } from '../parking/fixtures';
import { stoppedPilot } from './fixture';

type Fixture = ReturnType<typeof stoppedPilot>;
afterEach(() => { delete HOLDS['CEC-900']; });
const returned = (extra: object = {}) => decision('', { summary: 'Needs a product decision', commit: '', prId: 0, resolution: null, ...extra });
const coordination = (x: Fixture) => ((x.store.state as any).coordination ??= { listener: { reviews: [] }, requests: [] });
const review = (key: string, status: string) => ({ id: 'review-' + key, key, summary: '', url: '', queuedAt: '', startedAt: '', endedAt: '', status, workRequested: 'automatic', detail: '', owner: 'Morgan' });

test.each([true, false])('a pilot whose only stage stopped as a read has nothing of its own (saved by an earlier release: %s)', legacy => {
    // The verified status move made before the stage's worker ran is a settled write: history, not the pilot's own work.
    const x = stoppedPilot(legacy);
    expect(ownWork(x.store, x.t)).toBe('');
});

test('a pilot whose worker returned a question, with nothing made, has nothing of its own', () => {
    const x = stoppedPilot();
    Object.assign(x.work, { status: 'blocked', executionStatus: 'completed', failure: undefined });
    x.t.results.understand = returned();
    Object.assign(x.t, { blocker: 'Needs a product decision', stop: undefined });
    expect(ownWork(x.store, x.t)).toBe('');
});

test.each<[string, (x: Fixture) => void, RegExp]>([
    ['a ticket that is no pilot', x => { x.t.pilot = false; }, /not a stopped pilot/],
    ['a pilot that is not stopped', x => { x.t.activity = 'waiting'; }, /not a stopped pilot/],
    ['a configured hold', x => { HOLDS[x.t.key] = 'Held by Joe'; }, /hold or repair wait/],
    ['a parked ticket', x => { x.t.parked = { published: true } as any; }, /park or feature/],
    ['a feature that publishes the ticket', x => { x.store.state.features = [{ id: 'f1', phase: 'delivery', sourceTicket: 'CEC-1', publication: [{ key: x.t.key }] } as any]; }, /park or feature/],
    ['a branch', x => { x.t.branch = 'feature/cec-900'; }, /candidate/],
    ['a commit', x => { x.t.commit = 'a'.repeat(40); }, /candidate/],
    ['a pull request', x => { x.t.prId = 12; }, /candidate/],
    ['saved evidence', x => { x.t.evidence = [{ id: 'e1' } as any]; }, /candidate/],
    ['a blocked result that carries a branch', x => { x.t.results.plan = returned({ branch: 'feature/cec-900' }); }, /candidate/],
    ['a blocked result that carries a pull request', x => { x.t.results.plan = returned({ prId: 12 }); }, /candidate/],
    ['an earlier stage that passed', x => { x.t.results.plan = returned({ outcome: 'passed' }); }, /stage of the pilot passed/],
    ['a passed result saved on its attempt and not yet on the ticket', x => { x.store.finish(x.store.begin(x.t, 'understand'), returned({ outcome: 'passed' })); }, /stage of the pilot passed/],
    ['evidence saved only on an attempt', x => { x.store.finish(x.store.begin(x.t, 'understand'), returned({ evidence: [{ id: 'e1' }] })); }, /candidate, evidence or findings/],
    ['a branch saved only on an attempt', x => { x.store.finish(x.store.begin(x.t, 'understand'), returned({ branch: 'feature/x' })); }, /candidate, evidence or findings/],
    ['a writer whose stop left a write unknown', x => { Object.assign(x.work.failure, { category: 'uncertain-effect' }); }, /needs read-back/],
    ['a status move that was never verified', x => { x.t.progressUpdates![0].result.receipts[0] = { ...x.t.progressUpdates![0].result.receipts[0], verified: false, uncertain: true }; }, /needs read-back/],
    ['a status move interrupted after it was sent', x => { x.t.progressUpdates = []; Object.assign(x.store.state.workLog![0], { status: 'interrupted', executionStatus: undefined }); x.store.state.workLog!.pop(); x.t.results = {}; x.t.stop = undefined; x.t.blocker = 'Worker interrupted. Reconcile the previous stage and external effects before resuming.'; }, /needs read-back/],
    ['a status move whose read-back was never saved', x => { x.t.progressUpdates = []; }, /needs read-back/],
    ['an unsettled Effect of the ticket', x => { x.store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES(?, ?, ?, ?)').run('e1', 'cec:delivery:CEC-900', 'uncertain', JSON.stringify({ id: 'e1', target: x.t.key, work: { projectId: 'cec', kind: 'delivery', id: x.t.key }, status: 'uncertain' })); }, /write of the ticket is unsettled/],
    ['a queued delivery request', x => { x.store.state.deliveryQueue!.push({ id: 'request-1', key: x.t.key, action: 'resume-ticket', requestedAt: '2026-10-31T19:30:00Z', status: 'queued', error: '' }); }, /in flight/],
    ['a queued reconciliation request keyed to the ticket', x => { coordination(x).requests.push({ id: 'reconcile-1', key: x.t.key, kind: 'reconcile-time', status: 'queued' }); }, /in flight/],
    ['a working assignment review', x => { coordination(x).listener.reviews.push(review(x.t.key, 'working')); }, /in flight/],
    ['a running worker', x => { x.store.state.workLog!.push({ ...x.work, id: 'run-2', status: 'running', endedAt: undefined, failure: undefined }); }, /in flight/],
    ['an active claim on the ticket', x => { x.store.claimWork({ projectId: 'cec', kind: 'delivery', id: 'ticket:' + x.t.key }, 'worker', 'understand'); }, /in flight/],
    ['an active claim on the ticket\'s delivery request', x => { x.store.claimWork({ projectId: 'cec', kind: 'delivery', id: 'request-0' }, 'worker', 'understand'); }, /in flight/],
    ['an investigation at work', x => { x.store.state.it = { ...x.store.state.it, investigations: [{ id: 'i1', status: 'working', source: { kind: 'worker', id: 'run-1', ticket: x.t.key } } as any] } as any; }, /in flight/],
])('%s keeps the pilot', (_name, change, reason) => {
    const x = stoppedPilot();
    change(x);
    expect(ownWork(x.store, x.t)).toMatch(reason);
});

test.each<[string, (x: Fixture) => void]>([
    ['a feature that publishes another ticket', x => { x.store.state.features = [{ id: 'f1', phase: 'delivery', sourceTicket: 'CEC-1', publication: [{ key: 'CEC-901' }] } as any]; }],
    ['a queued request for another ticket', x => { x.store.state.deliveryQueue!.push({ id: 'request-1', key: 'CEC-901', action: 'resume-ticket', requestedAt: '2026-10-31T19:30:00Z', status: 'queued', error: '' }); coordination(x).requests.push({ id: 'reconcile-1', key: 'CEC-901', kind: 'reconcile-time', status: 'queued' }); }],
    ['a working review of another ticket', x => { coordination(x).listener.reviews.push(review('CEC-901', 'working')); }],
    ['a claim on another ticket\'s request', x => { x.store.claimWork({ projectId: 'cec', kind: 'delivery', id: 'request-9' }, 'worker', 'understand'); }],
    ['a read-only conversation about the ticket that failed', x => { x.store.state.workLog!.push({ ...x.work, id: 'chat-1', stage: 'conversation-readback', requestId: 'message-1', startedAt: '2026-10-31T19:10:00Z', endedAt: '2026-10-31T19:11:00Z' }); }],
    ['a stopped review of the ticket', x => { coordination(x).listener.reviews.push(review(x.t.key, 'owned')); }],
])('%s does not keep the pilot', (_name, change) => {
    const x = stoppedPilot();
    change(x);
    expect(ownWork(x.store, x.t)).toBe('');
});

test.each([true, false])('a repair wait for exactly this stop keeps the pilot until it runs out (saved by an earlier release: %s)', legacy => {
    const x = stoppedPilot(legacy), work = { projectId: 'cec', kind: 'delivery' as const, id: 'ticket:' + x.t.key };
    const stands = standingStop(x.store.state, work, x.t.stage)!, since = x.clock.now().toISOString();
    expect(stands).toBeTruthy();
    coordination(x).repairWaits = { [waitKey(work)]: { incident: 'inc-1', repair: 'repair-1', issue: { repository: 'o/r', number: 1, url: '' }, subject: `cec/delivery/${work.id}`, digest: 'd', stands, since, progressAt: since } };
    expect(ownWork(x.store, x.t)).toMatch(/hold or repair wait/);
    x.clock.advance(REPAIR_WAIT_MS);
    expect(ownWork(x.store, x.t)).toBe('');
});

test.each([true, false])('a reply to a ticket stop holds its own pilot through the end of its claim (%s)', sameTicket => {
    const x = stoppedPilot(), key = sameTicket ? x.t.key : 'CEC-901';
    if (!sameTicket) x.store.state.tickets.push({ ...x.t, key, runId: 'other-pilot' });
    const conversations = new Conversations(x.store, new Engine(x.store));
    const reply = conversations.enqueue({ id: crypto.randomUUID(), ticket: key, actionId: `ticket:${key}:understand`, body: 'Here is the decision.' });
    const reason = sameTicket ? /in flight/ : /^$/;
    expect(ownWork(x.store, x.t)).toMatch(reason);
    const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'conversation', id: reply.id }, 'worker', 'conversation:pm')!;
    reply.status = 'working';
    expect(ownWork(x.store, x.t)).toMatch(reason);
    reply.status = 'answered';
    expect(ownWork(x.store, x.t)).toMatch(reason);
    x.store.finishClaim(claim.id, 'completed');
    expect(ownWork(x.store, x.t)).toBe('');
});

test.each([true, false])('a diagnosed investigation holds its own pilot only while its claim is live (%s)', sameTicket => {
    const x = stoppedPilot(), at = x.clock.now().toISOString();
    const investigation = {
        id: 'investigation-1', status: 'diagnosed' as const,
        source: { kind: 'worker' as const, id: x.work.id, ticket: sameTicket ? x.t.key : 'CEC-901', requestId: '', failureKind: 'other', workerIds: [x.work.id] },
        createdAt: at, updatedAt: at, attempts: 1, nextAt: '', lastError: '',
    };
    x.store.state.it = { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], recoveries: {}, services: [], investigations: [investigation] };
    const claim = x.store.claimWork({ projectId: x.store.project.id, kind: 'conversation', id: investigation.id }, 'worker', 'it-investigation', 'it')!;
    expect(ownWork(x.store, x.t)).toMatch(sameTicket ? /in flight/ : /^$/);
    x.store.finishClaim(claim.id, 'completed');
    expect(ownWork(x.store, x.t)).toBe('');
});
