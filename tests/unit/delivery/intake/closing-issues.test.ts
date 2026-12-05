import { closesByDirective } from '../../../../server/delivery/intake/closing-issues';
import { afterEach, expect, test } from 'vitest';
import { closingIssues } from '../../../../server/delivery/intake/closing-issues';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
afterEach(cleanupFakes);

test('reads all native closing references for one canonical PR and fails closed on an incomplete cursor', async () => {
    const { store } = fakeGitHub(), repo = store.project.repository;
    let repeat = false;
    const execute = async (_: string, _args: string[], opts?: { input?: string }) => {
        const { after } = JSON.parse(opts!.input!).variables;
        const number = after ? 17 : 4;
        return JSON.stringify({ data: { repository: { nameWithOwner: repo, pullRequest: { number: 9, url: `https://github.com/${repo}/pull/9`,
            closingIssuesReferences: { nodes: [{ number, url: `https://github.com/${repo}/issues/${number}` }], pageInfo: { hasNextPage: !after || repeat, endCursor: 'one' } } } } } });
    };
    expect([...(await closingIssues(store, execute, 9))]).toEqual([4,17].map(n => `https://github.com/${repo}/issues/${n}`));
    repeat = true;
    await expect(closingIssues(store, execute, 9)).rejects.toThrow('pagination');
});

test('closing directives recognize colons and exact repository qualifiers only', () => {
    const issue = { key: 'GH-101', url: 'https://github.com/example/office/issues/101' };
    expect(closesByDirective('Fixes: #101', issue)).toBe(true);
    expect(closesByDirective('Closes Example/Office#101', issue)).toBe(true);
    expect(closesByDirective('prefix #101', issue)).toBe(false);
    expect(closesByDirective('Closes example/another#101', issue)).toBe(false);
});
