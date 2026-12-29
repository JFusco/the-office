import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { Conversation } from '../../../../src/conversations/Conversation';
import { receiptLabel } from '../../../../src/conversations/receipt-label';

test('receipt labels distinguish a failed lookup from an unknown historical outcome', () => {
    const receipt = { id: 'r', action: 'read-state', target: 'issue', verified: false, uncertain: true, detail: 'Read back the original request.' };
    expect(receiptLabel({}, receipt)).toBe('Result unconfirmed');
    expect(receiptLabel({ followupReadOnly: false }, receipt)).toBe('Result unconfirmed');
    expect(receiptLabel({ followupReadOnly: true }, receipt)).toBe('Lookup failed');
    expect(receiptLabel({}, { ...receipt, verified: true, uncertain: false })).toBe('Verified');

    const snapshot = initialSnapshot();
    snapshot.messages = [true, undefined].map((followupReadOnly, i) => ({
        id: 'm' + i, requestId: 'm' + i, from: 'pm', to: 'pm', ticket: '', actionId: '', body: 'No result.',
        status: 'answered', createdAt: '2026-11-24T17:00:00Z', sessionId: '', error: '', recheck: false,
        recipients: [], receipts: [receipt], followupReadOnly,
    }));
    snapshot.messages.push(...snapshot.messages.map(answer => ({ ...answer, id: 'question-' + answer.id,
        from: 'human' as const, body: 'Any update?', receipts: [] })));
    const html = renderToStaticMarkup(createElement(Conversation, { snapshot, sendMessage: async () => {} }));
    expect(html).toContain('Lookup failed');
    expect(html).toContain('Result unconfirmed');
    expect(html).toContain('Check the original request.');
    expect(html).not.toMatch(/needs read-back|Read back|GitHub hasn’t confirmed/);
    expect(receipt.detail).toBe('Read back the original request.');
});
