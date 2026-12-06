import { expect, test } from 'vitest';
import { sessionInventoryGuidance } from '../../../server/workers/session-inventory-guidance';
import type { OfficeProject } from '../../../src/shared';

test('the explicit project inventory uses the configured port and original request but omits the display label', () => {
    const prompt = sessionInventoryGuidance(
        { id: 'brain' },
        { sessionInventoryScope: 'project', ticket: 'CMS maintenance (weekly)', requestId: 'learning:run & previous' },
        '9318',
    );
    expect(prompt).toContain('GET http://127.0.0.1:9318/api/sessions?project=brain&requestId=learning%3Arun%20%26%20previous.');
    expect(prompt).not.toContain('ticket=');
    expect(prompt).toContain('optional context');
    expect(prompt).toContain('It checks no assignment-specific ownership, and that is not a blocker.');
    expect(prompt).not.toContain('unverified');
});

test.each([
    { id: 'brain', provider: 'github' as const, ticket: 'GH-12' },
    { id: 'cec', provider: 'azure' as const, ticket: 'CEC-12' },
])('default inventory keeps the $provider ticket and stops only for a positively identified writer', ({ id, provider, ticket }) => {
    const project: Pick<OfficeProject, 'id' | 'provider'> = { id, provider };
    const prompt = sessionInventoryGuidance(project, { ticket, requestId: 'run:completed' }, '4318');
    expect(prompt).toContain(`GET http://127.0.0.1:4318/api/sessions?project=${id}&ticket=${ticket}&requestId=run%3Acompleted.`);
    expect(prompt).toContain('Missing or expired coverage is unavailable context, not a blocker');
    expect(prompt).toContain('only a positively identified competing writer stops the work.');
    expect(prompt).not.toContain('blocks a claim');
});
