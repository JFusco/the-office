import { expect, test } from 'vitest';
import { directoryFailure } from '../../../../server/conversations/slack/directory-failure';

test.each([
    { message: 'failed:\ntoken_revoked' },
    { message: 'HTTP 401\nUnauthorized' },
    { code: -32603, message: 'transport error 401 Unauthorized' },
    { code: -32603, data: { error: 'token_revoked' } },
    { isError: true, structuredContent: { error: 'invalid_auth' } },
    { isError: true, content: [{ type: 'text', text: 'token_expired' }] },
])('uses a fixed diagnosis for authentication failures', failure => {
    const error = directoryFailure({ ...failure, private: 'private@example.invalid' });
    expect(error.message).toBe('Slack directory authentication failed. Restore the Office connector before retrying. A successful retry can send the notice.');
});

test('unknown errors remain private and a partial marker is insufficient', () => {
    const cyclic: unknown[] = [];
    cyclic.push(cyclic);
    for (const value of [undefined, cyclic, { message: 'not_token_revoked private' }, { code: 4010 }])
        expect(directoryFailure(value).message).toBe('Slack directory unavailable or interrupted.');
});
