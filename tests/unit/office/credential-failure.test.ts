import { expect, test } from 'vitest';
import { credentialFailure } from '../../../server/office/credential-failure';

test('the shared classification requires positive credential evidence', () => {
    for (const text of ['GitHub refused (HTTP 401)', 'Bad credentials', 'expired API token']) {
        expect(credentialFailure.test(text)).toBe(true);
    }
    for (const text of ['HTTP 403', 'API rate limit exceeded', 'timeout', 'could not reach GitHub']) {
        expect(credentialFailure.test(text)).toBe(false);
    }
});
