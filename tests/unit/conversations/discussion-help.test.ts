import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { ConversationResultSchema, Conversations } from '../../../server/conversations/conversations';
import { projectOutbox } from '../../../server/conversations/outbox';
import { assertStrictOutputSchema } from '../../../server/workers/structured-output';

const clean: (() => void)[] = [];
afterEach(() => clean.splice(0).forEach(close => close()));
const result = { handoffProject: '', pickupChange: null, reply: 'The saved requirements name Riley as the verifier.', notifyRoles: [], question: '',
    goalChanges: [], slackRequests: [], notes: [], receipts: [], goalReport: null };
const request = { role: 'qa', need: 'independent-judgment', question: 'Does the mobile evidence cover the checkout?' };

function fixture(replies: object[]) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-discussion-'));
    const store = new Store(':memory:', undefined, root), engine = new Engine(store);
    clean.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    const chat = new Conversations(store, engine, root);
    const run = vi.spyOn(engine.agents, 'run').mockImplementation(async (_role, _task, schema) => schema.parse(replies.shift()) as never);
    const message = chat.enqueue({ id: crypto.randomUUID(), body: 'What does QA own?' });
    return { chat, message, run, store };
}

test('a routine answer needs one worker and old replies need no new fields', async () => {
    const json = z.toJSONSchema(ConversationResultSchema, { target: 'draft-7' });
    assertStrictOutputSchema(json);
    expect(json.required).toContain('help');
    expect(ConversationResultSchema.safeParse({ ...result, help: [{ ...request, question: ' ' }] }).success).toBe(false);
    const { chat, message, run, store } = fixture([result]);
    await chat.pump(message.id);
    expect(run).toHaveBeenCalledOnce();
    expect(store.state.messages.at(-1)).toMatchObject({ from: 'pm', body: result.reply, recipients: [] });
});

test('only the selected reader gets a concrete question and Morgan owns the read-only conclusion', async () => {
    const { chat, message, run, store } = fixture([
        { ...result, notifyRoles: ['qa', 'qa'], help: [request] },
        { ...result, reply: 'The saved screenshot covers only desktop.' },
        { ...result, reply: 'Mobile remains unverified. Riley needs a checkout capture.' },
    ]);
    await chat.pump(message.id);
    expect(run.mock.calls.map(([role]) => role)).toEqual(['pm', 'qa', 'pm']);
    expect(run.mock.calls[1][1]).toContain(request.question);
    expect(run.mock.calls[2][1]).toContain('The saved screenshot covers only desktop.');
    expect(run.mock.calls[2][3]).toMatchObject({ readOnly: true });
    expect(store.state.messages.at(-1)).toMatchObject({ from: 'pm', body: 'Mobile remains unverified. Riley needs a checkout capture.' });
    expect(message.status).toBe('answered');
});

test('the final discussion turn cannot recurse or change project state', async () => {
    const { chat, message, run, store } = fixture([
        { ...result, notifyRoles: ['qa'], help: [request] }, result,
        { ...result, notifyRoles: ['it'], notes: [{ summary: 'Unapproved', detail: 'change' }] },
    ]);
    await chat.pump(message.id);
    expect(message.status).toBe('failed');
    expect(message.error).toContain('discussion conclusion is read-only');
    expect(run).toHaveBeenCalledTimes(3);
    expect(store.state.messages.some(row => row.to === 'it')).toBe(false);
    expect(store.state.projectNotes).toEqual([]);
});

test.each([
    { notifyRoles: ['qa'], help: [request, { ...request, question: 'Which devices were tested?' }] },
    { notifyRoles: ['lead'], help: [request] },
])('invalid help routing stops before recording or dispatching an answer (%j)', async routing => {
    const { chat, message, run, store } = fixture([{ ...result, ...routing }]);
    await chat.pump(message.id);
    expect(run).toHaveBeenCalledOnce();
    expect(message).toMatchObject({ status: 'failed', error: expect.stringContaining('distinct notified delivery role') });
    expect(store.state.messages.filter(row => row.requestId === message.id)).toEqual([message]);
});

test.each([
    { specialist: 'Where is the mobile capture?', final: '' },
    { specialist: 'Where is the mobile capture?', final: 'Which mobile browser is required?' },
    { specialist: '', final: '' },
    { specialist: '', final: 'Which mobile browser is required?' },
])('only the owner can leave a question after consultation (%j)', async ({ specialist, final }) => {
    const initial = 'Which checkout are we discussing?';
    const { chat, message, run, store } = fixture([
        { ...result, question: initial, notifyRoles: ['qa'], help: [request] },
        { ...result, reply: 'The manual identifies the checkout.', question: specialist },
        { ...result, question: final },
    ]);
    await chat.pump(message.id);
    expect(message.status).toBe('answered');
    expect(run.mock.calls[2][1]).toContain(initial);
    if (specialist) expect(run.mock.calls[2][1]).toContain(specialist);
    const questions = projectOutbox(store.state).filter(row => row.id.startsWith('question:') && row.status === 'open');
    expect(questions).toMatchObject(final ? [{ role: 'pm', detail: final }] : []);
});

test.each([{ notifyRoles: [] }, { notifyRoles: ['qa'] }])('ordinary questions still project without consultation (%j)', async ({ notifyRoles }) => {
    const question = 'Which checkout is in scope?';
    const { chat, message, run, store } = fixture([{ ...result, question, notifyRoles }, { ...result, question: 'Which browser?' }]);
    await chat.pump(message.id);
    expect(projectOutbox(store.state).filter(row => row.id.startsWith('question:') && row.status === 'open')).toMatchObject([
        ...(notifyRoles.length ? [{ role: 'qa', detail: 'Which browser?' }] : []), { role: 'pm', detail: question },
    ]);
    expect(run).toHaveBeenCalledTimes(1 + notifyRoles.length);
});
