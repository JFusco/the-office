import { expect, test } from 'vitest';
import { sessionInventoryGuidance } from '../../../server/workers/session-inventory-guidance';

test('the explicit project inventory uses the configured port and original request but omits the display label', () => {
    const prompt = sessionInventoryGuidance(
        { id: 'brain', provider: 'github' },
        { sessionInventoryScope: 'project', ticket: 'CMS maintenance (weekly)', requestId: 'learning:run & previous' },
        '9318',
    );
    expect(prompt).toContain('GET http://127.0.0.1:9318/api/sessions?project=brain&requestId=learning%3Arun%20%26%20previous.');
    expect(prompt).not.toContain('ticket=');
    expect(prompt).toContain('optional context');
    expect(prompt).toContain('Assignment-specific ownership remains unverified even when the inventory is fresh and complete.');
});

test.each([
    { id: 'brain', provider: 'github' as const, ticket: 'GH-12', wording: 'Missing/expired coverage blocks a claim that ownership is clear.' },
    { id: 'cec', provider: 'azure' as const, ticket: 'CEC-12', wording: 'only a positively identified competing writer stops the work.' },
])('default inventory keeps the $provider ticket and ownership guidance', ({ id, provider, ticket, wording }) => {
    const prompt = sessionInventoryGuidance({ id, provider }, { ticket, requestId: 'run:completed' }, '4318');
    expect(prompt).toContain(`GET http://127.0.0.1:4318/api/sessions?project=${id}&ticket=${ticket}&requestId=run%3Acompleted.`);
    expect(prompt).toContain(wording);
});
