import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Conversations, type ReplySchema } from '../../../server/conversations/conversations';
import { recoverItHandoff } from '../../../server/conversations/recover-it-handoff';
import { queueItHandoff } from '../../../server/conversations/queue-it-handoff';
import { projectOutbox } from '../../../server/conversations/outbox';
import { supersedeSlackDelivery } from '../../../server/conversations/slack/supersede-delivery';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { officeCapacity, projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { Engine } from '../../../server/scheduling/engine';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { Store } from '../../../server/store/store';
import { Agents } from '../../../server/workers/agents';
import { currentAssignment, withAssignment } from '../../../server/workers/assignment-context';
import type { command } from '../../../server/workers/process';
import { itHandoffId, itHandoffRecovered, itHandoffReplyId, itHandoffStanding } from '../../../src/conversations/it-handoff';
import { Conversation } from '../../../src/conversations/Conversation';
import { Outbox } from '../../../src/conversations/Outbox';
import type { EffectIntent, TeamMessage, WorkTime } from '../../../src/shared';
import type { z } from 'zod';
import { supersessionFixture } from './slack/fixture';

const LANE_REFUSAL = 'Error: Worker role does not belong to the claimed execution lane';
const MORGAN_ANSWER = 'Saved publication receipts. Ask Ellis to check the exact remaining ownership evidence.';
const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));

type Reply = z.infer<typeof ReplySchema>;
const receipt = { id: 'read', action: 'read-state', target: 'ownership', detail: 'Read the saved ownership state', verified: true, uncertain: false };
const completeReply = (reply: string): Reply & { goalReport: null } => ({
    handoffProject: '', pickupChange: null, reply, notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [receipt], goalReport: null,
});

function fixture(options: { morgan?: Partial<Reply>; ellis?: Partial<Reply> | Error; deliveryFailure?: Error } = {}) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-it-handoff-'));
    const store = new Store(':memory:', { ...projectById('brain'), repo: root }, root);
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    store.state.coordination = coordination();
    const engine = new Engine(store), seen: { subject: string; lane: string; claimId: string; prompt: string }[] = [];
    const execute: typeof command = async (program, _args, call) => {
        expect(program).toBe('codex');
        const { lane, claim } = currentAssignment()!;
        seen.push({ subject: claim.work.id, lane, claimId: claim.id, prompt: call?.input ?? '' });
        if (lane === 'it' && options.ellis instanceof Error) throw options.ellis;
        const worker = store.state.workLog!.at(-1)!;
        if (worker.role !== 'pm' && lane === 'delivery' && options.deliveryFailure) throw options.deliveryFailure;
        const selected = store.state.messages.find(message => message.id === claim.work.id)?.itHandoff?.originalId;
        const result = lane === 'it'
            ? { ...completeReply('Ellis checked the remaining evidence.'),
                receipts: [{ ...receipt, action: 'conversation-readback', target: selected ?? '' }], ...options.ellis }
            : { ...completeReply(MORGAN_ANSWER), notifyRoles: ['it'], ...options.morgan };
        for (const entry of [{ type: 'thread.started', thread_id: crypto.randomUUID() }, { type: 'turn.started' }, { type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(result) } }])
            call?.onLine?.(JSON.stringify(entry));
        return '';
    };
    engine.agents = new Agents(store, execute, engine.capacity);
    engine.itAgents = new Agents(store, execute);
    const conversations = new Conversations(store, engine, root);
    const request = conversations.enqueue({ id: crypto.randomUUID(), body: 'Ask Ellis to verify assignment ownership from saved records.' });
    const schedulers = { it: new Scheduler(officeCapacity(), store.clock, 'it'), delivery: new Scheduler(engine.capacity, store.clock) };
    const entry = { store, engine, conversations }, stores = new Map([[store.project.id, store]]);
    const projection = (lane: 'it' | 'delivery' = 'delivery') => scheduledWork(entry, stores, store.clock.now(), lane).filter(item => item.work.kind === 'conversation');
    const tick = (lane: 'it' | 'delivery') => schedulers[lane].pump([{ store, items: projection(lane) }]);
    const child = () => store.state.messages.find(message => message.id === itHandoffId(request.id));
    return { store, request, child, tick, projection, seen, root, engine, conversations };
}

test('Morgan saves one answer and the real Ellis worker runs once on its own IT scheduler claim', async () => {
    const f = fixture({ morgan: { notifyRoles: ['it', 'it'] }, ellis: { notifyRoles: ['pm'] } });
    await f.tick('delivery');
    const child = f.child()!;
    const [answer] = f.store.state.messages.filter(message => message.from === 'pm' && message.requestId === f.request.id);
    expect(f.request.status).toBe('answered');
    expect(answer).toMatchObject({ body: MORGAN_ANSWER, recipients: ['it'] });
    expect(itHandoffStanding(f.store.state, answer)).toEqual({ status: 'queued' });
    expect(child).toMatchObject({ id: itHandoffId(f.request.id), requestId: itHandoffId(f.request.id), status: 'queued' });
    expect(queueItHandoff(f.store, f.request, answer)).toBe(child);
    expect(f.projection().some(item => item.work.id === child.id)).toBe(false);
    await f.conversations.pumpIT(child.id);
    expect(f.seen).toHaveLength(1);
    f.store.state.paused = true;
    await f.tick('it');
    expect(child.status).toBe('queued');
    expect(f.seen).toHaveLength(1);
    f.store.state.paused = false;
    // The exact parent and answer, including Morgan's receipt, must survive a long thread.
    for (let n = 0; n < 30; n++)
        f.store.state.messages.push({ ...answer, id: `later-${n}`, from: 'lead', body: `Later update ${n}`, receipts: [], recipients: [] });

    await Promise.all([f.tick('it'), f.tick('it')]);
    await f.tick('delivery');
    expect(f.seen.map(work => [work.subject, work.lane])).toEqual([[f.request.id, 'delivery'], [child.id, 'it']]);
    const { prompt, claimId } = f.seen[1];
    expect(prompt).toContain(`MORGAN'S HANDOFF: ${JSON.stringify(MORGAN_ANSWER)}`);
    expect(prompt).toContain(`JOE'S MESSAGE: ${JSON.stringify(f.request.body)}`);
    expect(prompt).toContain(`"id":"${answer.id}"`);
    expect(prompt).toContain(receipt.detail);
    expect(prompt).not.toContain('Later update 0"');
    expect(f.store.state.workLog).toMatchObject([
        { role: 'pm', lane: 'delivery', requestId: f.request.id, claimId: f.seen[0].claimId, status: 'completed' },
        { role: 'it', lane: 'it', requestId: child.id, claimId, status: 'completed' },
    ]);
    expect(child.status).toBe('answered');
    expect(itHandoffStanding(f.store.state, answer)).toEqual({ status: 'answered' });
    const transcript = JSON.parse(readFileSync(resolve(f.root, 'conversations', `${f.request.id}.json`), 'utf8')) as TeamMessage[];
    expect(transcript.filter(message => message.from === 'it')).toMatchObject([{ id: itHandoffReplyId(child.id), to: 'pm', status: 'answered' }]);
});

test('the unchanged worker guard still rejects the old inline shape before an Ellis worker starts', async () => {
    const f = fixture();
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'conversation', id: f.request.id }, 'delivery', 'conversation:pm')!;
    await expect(withAssignment(claim, 'delivery', () => f.engine.agents.followup('it', f.request, MORGAN_ANSWER)))
        .rejects.toThrow('Worker role does not belong to the claimed execution lane');
    expect(f.seen).toEqual([]);
    expect(f.store.state.workLog ?? []).toEqual([]);
});

test('an Ellis failure is separate from the delivered Morgan answer and stays stopped', async () => {
    const f = fixture({ ellis: new Error('Provider unavailable') });
    await f.tick('delivery');
    const child = f.child()!;
    await f.tick('it');
    await f.tick('it');
    expect(child).toMatchObject({ status: 'failed', error: 'Error: Provider unavailable' });
    expect(f.projection('it').find(item => item.work.id === child.id)?.eligibility.state).toBe('blocked');
    expect(itHandoffStanding(f.store.state, f.store.state.messages.find(row => row.requestId === f.request.id && row.from === 'pm')!)).toEqual({ status: 'failed', error: 'Error: Provider unavailable' });
    expect(f.request).toMatchObject({ status: 'answered', error: '' });
    expect(f.seen.map(work => work.lane)).toEqual(['delivery', 'it']);
    expect(f.store.state.messages.some(message => message.id === itHandoffReplyId(child.id))).toBe(false);
});

test('a same-lane recipient failure keeps the parent failed and does not admit a deferred Ellis child', async () => {
    const f = fixture({ morgan: { notifyRoles: ['lead', 'it'] }, deliveryFailure: new Error('Lead unavailable') });
    await f.tick('delivery');
    expect(f.request).toMatchObject({ status: 'failed', error: 'Error: Lead unavailable' });
    expect(f.store.state.messages.find(message => message.from === 'pm')).toMatchObject({ status: 'answered', receipts: [receipt], recipients: ['lead'] });
    expect(f.child()).toBeUndefined();
    expect(() => recoverItHandoff(f.store, f.request.id, () => false)).toThrow('original lane refusal');
});

function historical(options: Parameters<typeof fixture>[0] = {}) {
    const f = fixture(options), { store, request } = f;
    request.status = 'failed';
    request.error = LANE_REFUSAL;
    const answer: TeamMessage = { ...request, id: crypto.randomUUID(), from: 'pm', status: 'answered', body: MORGAN_ANSWER, error: '', receipts: [receipt], recipients: ['it'] };
    store.state.messages.push(answer);
    const claim = store.claimWork({ projectId: store.project.id, kind: 'conversation', id: request.id }, 'delivery', 'conversation:pm')!;
    store.finishClaim(claim.id, 'completed');
    const worker = { id: 'original-worker', requestId: request.id, role: 'pm', stage: 'conversation', lane: 'delivery',
        status: 'completed', processId: 4300, claimId: claim.id, endedAt: store.clock.now().toISOString() } as WorkTime;
    store.state.workLog = [worker];
    return { ...f, answer, worker };
}

test('historical recovery closes the outbox through a bound reply and retains both original records', async () => {
    const f = historical(), original = structuredClone(f.request), answer = structuredClone(f.answer), id = f.request.id;
    const open = () => projectOutbox(f.store.state).some(item => item.id === `message:${id}` && item.status === 'open');
    const standing = () => f.projection().find(item => item.work.id === id)?.eligibility.state;
    expect([open(), standing()]).toEqual([true, 'blocked']);
    expect(() => f.conversations.enqueue({ id: crypto.randomUUID(), actionId: `message:${id}`, body: 'Please rerun.' })).toThrow('exact-message Ellis recovery');
    reconcileBlockerFollowups(f.store);
    expect(f.store.state.messages.filter(message => message.actionId === `message:${id}`)).toHaveLength(0);
    const admitted = recoverItHandoff(f.store, id, () => false);
    expect(admitted).toEqual({ accepted: true, id: itHandoffId(id), status: 'queued' });
    expect(recoverItHandoff(f.store, id, () => false)).toEqual(admitted);
    expect([open(), standing()]).toEqual([true, 'blocked']);
    await f.tick('it');
    expect(recoverItHandoff(f.store, id, () => false)).toEqual({ ...admitted, status: 'answered' });
    expect([open(), standing()]).toEqual([false, 'terminal']);
    expect(f.request).toEqual(original);
    expect(f.answer).toEqual(answer);
    expect(f.seen.map(work => work.lane)).toEqual(['it']);
    expect(f.seen[0].prompt).toContain('Do not launch, continue, replay or modify native maintenance work');
});

test('failed, interrupted, empty and uncertain Ellis replies leave the historical alert open', async () => {
    for (const ellis of [new Error('Reader refused'), { receipts: [] }, { receipts: [receipt] },
        { receipts: [{ ...receipt, action: 'conversation-readback', target: 'a different request' }] },
        { receipts: [{ ...receipt, uncertain: true }] }]) {
        const f = historical({ ellis });
        recoverItHandoff(f.store, f.request.id, () => false);
        await f.tick('it');
        expect(f.child()!.status).toBe(ellis instanceof Error ? 'failed' : 'answered');
        expect(itHandoffRecovered(f.store.state, f.request)).toBe(false);
        const detail = projectOutbox(f.store.state).find(item => item.id === `message:${f.request.id}`)?.detail;
        expect(detail).toContain(ellis instanceof Error ? 'handoff failed' : 'answered without a verified disposition');
        expect(detail).not.toContain('recovery command');
        expect(recoverItHandoff(f.store, f.request.id, () => false).status).toBe(f.child()!.status);
        await f.tick('it');
        expect(f.seen).toHaveLength(1);
    }
    const f = historical();
    recoverItHandoff(f.store, f.request.id, () => false);
    f.child()!.status = 'working';
    f.store.recover();
    expect(recoverItHandoff(f.store, f.request.id, () => false).status).toBe('interrupted');
    await f.tick('it');
    expect(f.projection('it').find(item => item.work.id === f.child()!.id)?.eligibility.state).toBe('blocked');
    expect(projectOutbox(f.store.state).find(item => item.id === `message:${f.request.id}`)?.detail).toContain('handoff interrupted');
    expect(itHandoffRecovered(f.store.state, f.request)).toBe(false);
    expect(f.seen).toEqual([]);
});

const holds: Record<string, (f: ReturnType<typeof historical>) => void> = {
    'an active claim': ({ store, request }) => { store.claimWork({ projectId: store.project.id, kind: 'conversation', id: request.id }, 'other', 'conversation:pm'); },
    'a stopping linked readback': ({ store, request, worker }) => {
        store.state.messages.push({ ...request, id: 'linked', requestId: 'linked', from: 'knowledge', actionId: `message:${request.id}` });
        store.state.workLog!.push({ ...worker, id: 'linked-worker', requestId: 'linked', status: 'stopping' });
    },
    'an Ellis reply': ({ store, answer }) => { store.state.messages.push({ ...answer, id: 'earlier-ellis', from: 'it', recipients: [] }); },
    'an uncertain receipt': ({ answer }) => { answer.receipts = [{ ...receipt, uncertain: true }]; },
    'missing receipts': ({ answer }) => { answer.receipts = []; },
    'an unsettled effect': ({ store, request }) => { store.putEffect({ id: 'effect', work: { projectId: store.project.id, kind: 'conversation', id: request.id }, status: 'uncertain' } as EffectIntent); },
    'a second worker': ({ store, worker }) => { store.state.workLog!.push({ ...worker, id: 'second-worker' }); },
    'an original action': ({ request, answer }) => { request.actionId = answer.actionId = 'maintenance:old'; },
    'an original recheck': ({ request }) => { request.recheck = true; },
    'a different failure': ({ request }) => { request.error = 'Unrelated failure'; },
    'mixed recipients': ({ answer }) => { answer.recipients.push('lead'); },
    'a paused project': ({ store }) => { store.state.paused = true; },
    'a draining project': ({ store }) => { store.state.draining = true; },
};
test.each(Object.entries(holds))('historical recovery refuses %s', (_description, change) => {
    const f = historical();
    change(f);
    const recover = () => recoverItHandoff(f.store, f.request.id, () => false);
    if (_description === 'a paused project' || _description === 'a draining project')
        expect(recover).toThrow('A pause or drain holds this recovery');
    else expect(recover).toThrow();
    expect(f.child()).toBeUndefined();
});

test.each([true, false])('an existing Ellis reply prevents a queued or stale claim (canonical ID: %s)', async canonical => {
    const f = historical();
    recoverItHandoff(f.store, f.request.id, () => false);
    const child = f.child()!, stale = f.projection('it');
    f.store.state.messages.push({ ...f.answer, id: canonical ? itHandoffReplyId(child.id) : 'alternate-ellis-reply', from: 'it', recipients: [] });
    expect(f.projection('it').find(item => item.work.id === child.id)?.eligibility.state).toBe('blocked');
    await new Scheduler(officeCapacity(), f.store.clock, 'it').pump([{ store: f.store, items: stale }]);
    await f.conversations.pumpIT(child.id);
    expect(f.seen).toEqual([]);
    expect(child.status).toBe('queued');
});

test('a direct Ellis reply for a different request does not collide with historical recovery', async () => {
    const f = historical();
    recoverItHandoff(f.store, f.request.id, () => false);
    f.store.state.messages.push({ ...f.answer, id: 'direct-reply', requestId: 'separate-it-chat', from: 'it', recipients: [] });
    await f.tick('it');
    expect(f.seen.map(work => work.lane)).toEqual(['it']);
    expect(itHandoffRecovered(f.store.state, f.request)).toBe(true);
});

test('a canonical Ellis reply also needs the exact saved answer binding to settle', async () => {
    const f = historical();
    recoverItHandoff(f.store, f.request.id, () => false);
    await f.tick('it');
    const reply = f.store.state.messages.find(message => message.id === itHandoffReplyId(f.child()!.id))!;
    const binding = reply.itHandoff!;
    for (const replacement of [undefined, { ...binding, answerId: 'different-answer' }]) {
        reply.itHandoff = replacement;
        expect(itHandoffRecovered(f.store.state, f.request)).toBe(false);
        expect(f.projection().find(item => item.work.id === f.request.id)?.eligibility.state).toBe('blocked');
        expect(projectOutbox(f.store.state).find(item => item.id === `message:${f.request.id}`)?.status).toBe('open');
    }
    reply.itHandoff = binding;
    expect(itHandoffRecovered(f.store.state, f.request)).toBe(true);
});

test.each([true, false])('an unsettled linked read-back effect holds the Ellis admission (worker binding: %s)', viaWorker => {
    const f = historical(), id = f.request.id, requestId = 'earlier-readback';
    f.store.state.messages.push({ ...f.answer, id: 'earlier-readback-answer', actionId: `message:${id}`, requestId, recipients: [] });
    const work = { ...f.worker, id: 'earlier-worker', requestId };
    f.store.state.workLog!.push(work);
    const effect = { id: 'linked-effect', work: { projectId: f.store.project.id, kind: 'conversation', id: viaWorker ? 'linked-provider-work' : requestId },
        ...(viaWorker ? { attemptId: work.id } : {}), status: 'uncertain' } as EffectIntent;
    f.store.putEffect(effect);
    const recover = () => recoverItHandoff(f.store, id, () => false);
    expect(recover).toThrow('unsettled effect');
    expect(f.child()).toBeUndefined();
    f.store.putEffect({ ...effect, status: 'verified' });
    expect(recover()).toMatchObject({ id: itHandoffId(id), status: 'queued' });
});

test('the historical outbox opens the original read-only and separates earlier retry evidence', () => {
    const f = historical(), actionId = `message:${f.request.id}`;
    f.request.resolvedBy = { messageId: 'a-prior-retry', project: 'brain', verifiedAt: f.store.clock.now().toISOString() };
    f.store.state.outbox = projectOutbox(f.store.state);
    const sendMessage = async () => { throw new Error('Unexpected submit'); };
    const html = renderToStaticMarkup(createElement(Outbox, { snapshot: f.store.state, initialId: actionId, sendMessage }));
    expect(html).toContain(f.request.body);
    expect(html).toContain(MORGAN_ANSWER);
    expect(html).toContain('Ellis’s handoff is unconfirmed');
    expect(html).toContain('Earlier verified retry in brain');
    expect(html).not.toContain('Resolved · completed retry verified');
    expect(html).not.toContain('<textarea');
    const direct = renderToStaticMarkup(createElement(Conversation, { snapshot: f.store.state, role: 'it', sendMessage }));
    expect(direct).toContain('<textarea');
});

test('an unresolved Slack warning retains its PM read-back action on the same historical message', () => {
    const f = historical(), slack = supersessionFixture(), actionId = `message:${f.request.id}`;
    try {
        f.store.state.slackDeliveries = [{ ...slack.delivery, requestId: f.request.id }];
        f.store.state.outbox = projectOutbox(f.store.state);
        expect(f.store.state.outbox.find(item => item.id === actionId)?.role).toBe('pm');
        const html = renderToStaticMarkup(createElement(Outbox, { snapshot: f.store.state, initialId: actionId, sendMessage: async () => {} }));
        expect(html).toContain('Read back a Slack delivery');
        expect(html).toContain('<textarea');
        const input = { id: crypto.randomUUID(), actionId, body: 'Read back the existing delivery.' };
        expect(f.conversations.enqueue(input)).toMatchObject({ to: 'pm', actionId, status: 'queued' });
        expect(() => f.conversations.enqueue({ ...input, id: crypto.randomUUID(), role: 'it' })).toThrow('exact-message Ellis recovery');
    } finally { slack.close(); }
});

test('two admitted Slack read-backs confirm once without reopening Morgan’s saved request', async () => {
    const f = historical(), slack = supersessionFixture(), id = f.request.id, actionId = `message:${id}`;
    try {
        const delivery = { ...slack.delivery, requestId: id };
        f.store.state.slackDeliveries = [delivery];
        const { channelId, messageTs, permalink } = slack.replacement;
        const verify = vi.spyOn(f.engine.agents, 'verifySlack').mockResolvedValue({
            found: true, channelId, messageTs, permalink, targetId: delivery.targetId, workspaceId: delivery.workspaceId,
            text: delivery.text, preview: '', detail: 'Verified exact delivery',
        });
        const input = { actionId, body: 'Read back the existing delivery.' };
        const first = f.conversations.enqueue({ ...input, id: crypto.randomUUID() });
        const second = f.conversations.enqueue({ ...input, id: crypto.randomUUID() });
        await f.tick('delivery');
        await f.tick('delivery');
        expect([first.status, second.status]).toEqual(['answered', 'answered']);
        expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
        expect(f.store.state.slackDeliveries).toEqual([expect.objectContaining({ id: delivery.id, status: 'confirmed' })]);
        expect(f.seen).toEqual([]);
        expect(f.child()).toBeUndefined();
        expect(itHandoffRecovered(f.store.state, f.request)).toBe(false);
    } finally { slack.close(); }
});

test('linked Slack uncertainty holds recovery until a verified replacement stands', () => {
    const f = historical(), slack = supersessionFixture(), id = f.request.id, requestId = 'earlier-linked-reader';
    try {
        const replacement = { ...slack.replacement };
        f.store.state.messages.push({ ...f.answer, id: 'earlier-linked-answer', actionId: `message:${id}`, requestId, recipients: [] },
            { ...slack.human, ticket: '', body: `The replacement explicitly refers to ${slack.delivery.id}` });
        f.store.state.slackDeliveries = [{ ...slack.delivery, requestId }, replacement];
        const recover = () => recoverItHandoff(f.store, id, () => false);
        expect(recover).toThrow('unsettled effect');
        supersedeSlackDelivery(f.store, slack.input);
        const savedText = replacement.text;
        replacement.text = 'The verified text changed';
        expect(recover).toThrow('unsettled effect');
        replacement.text = savedText;
        expect(recover()).toMatchObject({ id: itHandoffId(id), status: 'queued' });
    } finally { slack.close(); }
});

test.each([true, false])('an ended readback holds admission only if it resolved the original (resolved: %s)', resolved => {
    const f = historical(), id = f.request.id;
    f.store.state.messages.push({ ...f.answer, id: 'earlier-morgan-readback', requestId: 'linked', actionId: `message:${id}`,
        receipts: [{ ...receipt, action: resolved ? 'conversation-readback' : 'read-state', target: id }], recipients: [] });
    const recover = () => recoverItHandoff(f.store, id, () => false);
    if (resolved) {
        expect(recover).toThrow('prior verified read-back or settlement');
        expect(f.child()).toBeUndefined();
        expect(f.projection().find(item => item.work.id === id)?.eligibility.state).toBe('blocked');
        expect(projectOutbox(f.store.state).find(item => item.id === `message:${id}`)?.status).toBe('open');
    } else {
        expect(recover()).toMatchObject({ id: itHandoffId(id), status: 'queued' });
    }
});

test('an unbound queued child cannot run and a live original group holds historical recovery', async () => {
    const f = historical();
    expect(() => recoverItHandoff(f.store, f.request.id, () => true)).toThrow('exact completed delivery claim');
    recoverItHandoff(f.store, f.request.id, () => false);
    f.child()!.itHandoff!.answerId = 'forged-answer';
    expect(f.projection('it').find(item => item.work.id === f.child()!.id)?.eligibility.state).toBe('blocked');
    await f.tick('it');
    expect(f.seen).toEqual([]);
    expect(itHandoffRecovered(f.store.state, f.request)).toBe(false);
});
