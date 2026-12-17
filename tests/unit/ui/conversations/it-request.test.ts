import { expect, test } from 'vitest';
import { itQuestionSource, itQuestionThread, itReplyId, itRequest, trackedItQuestion } from '../../../../src/conversations/it-request';
import type { TeamMessage } from '../../../../src/shared';

const original: TeamMessage = { id: 'ask', requestId: 'ask', from: 'human', to: 'it', ticket: '', actionId: '', body: 'Did the check finish?',
    status: 'answered', createdAt: '', sessionId: '', recheck: false, error: '', recipients: [], receipts: [] };
const answer: TeamMessage = { ...original, id: itReplyId(original.id), from: 'it', body: 'It finished.',
    receipts: [{ id: 'proof', action: 'conversation-readback', target: original.id, verified: true, uncertain: false, detail: 'The check log records completion.' }] };

test('identity, evidence and a pending question each affect the disposition of the same direct request', () => {
    const actionId = `question:${answer.id}`;
    const state = { messages: [original, answer] };
    expect(itQuestionSource(state, actionId)).toEqual({ original, reply: answer });
    expect(itRequest(state, original)).toMatchObject({ actionId, status: 'answered' });
    const proof = answer.receipts[0];
    for (const patch of [{ actionId: 'elsewhere' }, { ticket: 'GH-2' }, { requestId: 'other' }, { contextProject: 'elsewhere' }, { question: 'Which environment?' },
        { receipts: [{ ...proof, action: 'read-state' }] }, { receipts: [{ ...proof, verified: false }] }, { receipts: [{ ...proof, detail: ' ' }] },
        { receipts: [proof, { ...proof, uncertain: true }] }]) {
        expect(itRequest({ messages: [original, { ...answer, ...patch }] }, original)).toMatchObject({ actionId, status: 'unverified' });
    }
    expect(itRequest({ messages: [original, answer, answer] }, original)).toMatchObject({ actionId, status: 'unverified' });
    expect(trackedItQuestion(state, answer)).toBe(true);
});

test('old direct messages stay in history without opening a new task or claiming verification', () => {
    const history = { ...answer, id: 'historical', receipts: [] };
    expect(itRequest({ messages: [original, history] }, original)).toEqual({ status: 'unverified' });
});

test('only uniquely bound historical answers can carry a clarification or exact proof', () => {
    const first = { ...answer, id: 'old-1', question: 'Which host?', receipts: [] };
    const followup = { ...original, id: 'followup', requestId: 'followup', actionId: 'question:old-1' };
    const latest = { ...followup, id: 'old-2', from: 'it' as const, question: 'Which environment?' };
    const proofRequest = { ...original, id: 'final', requestId: 'final', actionId: 'question:old-2' };
    const proof = { ...proofRequest, id: 'old-3', from: 'it' as const, receipts: answer.receipts };
    const history = { messages: [original, first, followup, latest] };
    expect(itQuestionSource(history, 'question:old-2')).toEqual({ original, reply: latest });
    expect(itRequest(history, original)).toMatchObject({ actionId: 'question:old-2', question: latest.question, status: 'acknowledged' });
    expect(itRequest({ messages: [...history.messages, proofRequest, proof] }, original)?.status).toBe('answered');
    expect(itRequest({ messages: [...history.messages, proofRequest, proof, { ...proof, id: 'another-proof' }] }, original)?.status).toBe('acknowledged');
    const ambiguous = { messages: [...history.messages, { ...latest, id: 'another-question' }, proofRequest, proof] };
    expect(itQuestionThread(ambiguous, 'question:old-2')).toBeUndefined();
    expect(itQuestionSource(ambiguous, 'question:old-2')).toEqual({ reply: latest });
    expect(trackedItQuestion(ambiguous, latest)).toBe(false);
    expect(itRequest(ambiguous, original)).toMatchObject({ actionId: 'question:old-1', question: first.question, status: 'unverified' });
});

test.each(['exact', 'uncertain', 'other request'] as const)('two pending follow-ups keep a later %s receipt in the historical thread', mode => {
    const first = { ...answer, id: 'first', question: 'Which host?', receipts: [] };
    const host = { ...original, id: 'host', requestId: 'host', actionId: 'question:first' };
    const latest = { ...host, id: 'second', from: 'it' as const, question: 'Which environment?' };
    const one = { ...original, id: 'one', requestId: 'one', actionId: 'question:second' };
    const two = { ...one, id: 'two', requestId: 'two' };
    const extra = { ...one, id: 'third', from: 'it' as const, question: 'Which log?' };
    const proof = { ...two, id: itReplyId(two.id), from: 'it' as const, receipts: [{ ...answer.receipts[0],
        target: mode === 'other request' ? one.id : original.id, uncertain: mode === 'uncertain' }] };
    const state = { messages: [original, first, host, latest, one, two, extra, proof] };
    const thread = itQuestionThread(state, two.actionId)!;
    expect(thread.original).toBe(original);
    expect(thread.messages.has(two)).toBe(true);
    expect(thread.messages.has(proof)).toBe(true);
    expect(itRequest(state, original)).toMatchObject({ status: mode === 'exact' ? 'answered' : 'unverified' });
    if (mode !== 'exact') expect(thread.request.question).toBe(extra.question);
});
