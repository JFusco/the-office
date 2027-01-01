import { expect, test } from 'vitest';
import { hasIssueBody } from '../../../server/github/issue-body';
import { hasIssueBody as publisherCheck } from '../../../server/github/issue-publication';

test('publication and coverage share the same body check', () => {
    expect(publisherCheck).toBe(hasIssueBody);
});

test('an explicit null or empty issue body is still a complete response', () => {
    expect(hasIssueBody({ body: null })).toBe(true);
    expect(hasIssueBody({ body: '' })).toBe(true);
    expect(hasIssueBody({ body: 'Issue details' })).toBe(true);
});

test('a missing issue or a missing or malformed body cannot establish coverage', () => {
    for (const issue of [null, undefined, {}, { body: undefined }, { body: 0 }, { body: false }, { body: [] }]) {
        expect(hasIssueBody(issue)).toBe(false);
    }
});
