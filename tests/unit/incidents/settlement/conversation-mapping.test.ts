import { afterEach, expect, test } from 'vitest';
import { conversationMapping, messageDigest } from '../../../../server/incidents/settlement/conversation-mapping';
import { conversationScenario, humanMessage, settlementWorld, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
function setup() {
    const w = settlementWorld(['brain', 'cec']); worlds.push(w);
    const brain = w.stores.get('brain')!, cec = w.stores.get('cec')!, c = conversationScenario(brain, cec);
    w.sync();
    const subject = w.incidentOf('conversation', 'old').subjects[0];
    return { w, brain, cec, c, context: { subject, store: brain, stores: w.stores, now: w.now(), alive: () => false } };
}

test('one later answered retry in any project and its one certain reply bind the original by digest; an empty receipt list is an answer', () => {
    const { c, context } = setup();
    expect(c.reply.receipts).toEqual([]);
    expect(conversationMapping.find(context)).toEqual({ records: {
        original: { project: 'brain', id: 'old', digest: messageDigest(c.original) },
        retry: { project: 'cec', id: 'retry', digest: messageDigest(c.retry) },
        reply: { project: 'cec', id: 'reply', digest: messageDigest(c.reply) },
    } });
    // The digest ignores only resolution metadata.
    expect(messageDigest({ ...c.original, resolvedBy: { messageId: 'x', project: 'cec', verifiedAt: '' } })).toBe(messageDigest(c.original));
    expect(messageDigest({ ...c.original, body: 'other' })).not.toBe(messageDigest(c.original));
});

test.each([
    ['ambiguous retries across projects', (f: ReturnType<typeof setup>) => { f.brain.state.messages.push(humanMessage({ id: 'retry-2', body: 'Again: Discuss CEC goals', createdAt: '2026-11-20T11:30:00.000Z' })); }, 'more than one answered retry'],
    ['one retry matching two failures', (f: ReturnType<typeof setup>) => { f.brain.state.messages.push(humanMessage({ id: 'old-2', status: 'failed', body: 'Discuss CEC', createdAt: '2026-11-20T10:30:00.000Z' })); }, 'another failed conversation'],
    ['two replies', (f: ReturnType<typeof setup>) => { f.cec.state.messages.push(humanMessage({ ...f.c.reply, id: 'reply-2' })); }, 'more than one answered reply'],
    ['an uncertain reply', (f: ReturnType<typeof setup>) => { f.c.reply.receipts = [{ action: 'reply', target: 'retry', verified: true, uncertain: true }] as never; }, 'uncertain or unverified'],
    ['an unanswered question in the conversation', (f: ReturnType<typeof setup>) => { f.brain.state.messages.push(humanMessage({ id: 'ask-back', requestId: 'old', from: 'pm', to: 'human' as never, question: 'Which goals?' } as never)); }, 'unanswered question'],
    ['an unsettled linked write', (f: ReturnType<typeof setup>) => { f.brain.db.prepare("INSERT INTO effects(id,work_key,status,body) VALUES('e','brain:conversation:old','uncertain','{}')").run(); }, 'dispatching or uncertain'],
    ['a retry to another recipient', (f: ReturnType<typeof setup>) => { f.c.retry.to = 'cto' as never; }, 'no later answered retry'],
    ['an earlier retry', (f: ReturnType<typeof setup>) => { f.c.retry.createdAt = '2026-11-20T09:00:00.000Z'; }, 'no later answered retry'],
    ['a retry that already resolves another conversation', (f: ReturnType<typeof setup>) => { f.brain.state.messages.push(humanMessage({ id: 'elsewhere', status: 'failed', body: 'Unrelated', resolvedBy: { messageId: 'retry', project: 'cec', verifiedAt: '' } })); }, 'already resolves'],
    ['an already resolved original', (f: ReturnType<typeof setup>) => { f.c.original.resolvedBy = { messageId: 'x', project: 'cec', verifiedAt: '' }; }, 'already records a resolution'],
])('%s refuses the conversation', (_name, change, message) => {
    const f = setup();
    change(f);
    expect(conversationMapping.find(f.context)).toMatchObject({ unsupported: expect.stringContaining(message) });
});
