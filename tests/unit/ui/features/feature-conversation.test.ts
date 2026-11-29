import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { FeatureConversation } from '../../../../src/features/FeatureConversation';
import { fixture } from '../../features/test-store';

test('conversation names the harness and keeps existing recovery and revision controls', () => {
    const f = fixture();
    try {
        vi.stubGlobal('localStorage', { getItem: () => null });
        const round = { id: 'recovery', revision: 1, author: 'harness' as const, createdAt: '', answers: {},
            questions: [{ id: 'q', question: 'Read back the saved attempt.', recommendation: '', choices: [] }],
        };
        const feature = { ...f.feature, conversation: [{ id: 'message', at: '', role: 'harness' as const, text: 'Previous attempt retained.' }] };
        const html = renderToStaticMarkup(createElement(FeatureConversation, { feature, round, disabled: false, send: async () => true }));
        expect(html).toContain('Office harness');
        expect(html).toContain('Read back the saved attempt.');
        expect(html).toContain('Apply action');
        expect(html).toContain('Save decision &amp; revise');
    } finally {
        vi.unstubAllGlobals();
        f.close();
    }
});
