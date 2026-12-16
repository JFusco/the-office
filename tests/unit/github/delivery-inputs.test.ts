import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import type { TeamMessage } from '../../../src/shared';
import { deliveryHumanInputs, deliveryInputSha256 } from '../../../server/github/delivery-inputs';
import { knowledgeStore } from '../knowledge/knowledge-fixture';

test('only an answered, verified request changes the persisted delivery inputs for its ticket', () => {
    const { store, close } = knowledgeStore();
    try {
        const ticket = 'GH-12', createdAt = '2026-11-06T15:00:00Z';
        const request: TeamMessage = { id: 'request', requestId: 'request', ticket, from: 'human', to: 'pm',
            body: 'Keep the archive', status: 'answered', createdAt, actionId: '', sessionId: '', recheck: false,
            error: '', recipients: [], receipts: [] };
        const note = { id: 'note', requestId: request.id, ticket, summary: 'Keep', detail: 'Keep the archive', createdAt };
        const empty = createHash('sha256').update('[]').digest('hex');
        store.state.projectNotes.push(note);
        store.state.messages.push(request);
        expect(deliveryInputSha256(store, ticket)).toBe(empty);
        const receipt = { id: 'receipt', action: 'note', target: ticket, verified: true, uncertain: true, detail: '' };
        store.state.messages.push({ ...request, id: 'reply', from: 'pm', body: 'Recorded', receipts: [receipt] });
        expect(deliveryInputSha256(store, ticket)).toBe(empty);
        receipt.uncertain = false;
        expect(deliveryHumanInputs(store, ticket)).toEqual([{ noteId: note.id, requestId: request.id,
            projectId: store.project.id, ticket, human: request.body, summary: note.summary, detail: note.detail, createdAt }]);
        expect(deliveryInputSha256(store, ticket)).not.toBe(empty);
        expect(deliveryInputSha256(store, 'GH-13')).toBe(empty);
    } finally { close(); }
});
