import { expect, test } from 'vitest';
import { githubIssueInventory } from '../../../server/scheduling/github-issue-inventory';
import type { GitHubBoard } from '../../../src/shared';

const repository = 'owner/project', issue = { number: 4, html_url: 'https://github.com/owner/project/issues/4', title: 'Work',
    state: 'open', updated_at: '', assignees: [{ login: 'alex' }, { login: 'sam' }] };
const card = { number: 4, repository, url: issue.html_url, status: 'Backlog' };
const board = { items: [card] } as GitHubBoard;
test('complete repository inventory keeps all humans, separate from the manual project filter', () => {
    expect(githubIssueInventory([[],[issue]], board, repository)).toMatchObject([{ key: 'GH-4', pickupStatus: 'Backlog', assignees: ['alex','sam'] }]);
    expect(githubIssueInventory([[issue]], board, repository, 'else')).toEqual([]);
    expect(githubIssueInventory([[issue]], board, repository, 'SAM')).toMatchObject([{ assignee: 'sam' }]);
    expect(githubIssueInventory([[{ ...issue, assignees: [] }]], board, repository)[0].assignees).toEqual([]);
});
test('ambiguous cards, incomplete assignment and wrong-repository provider results cannot authorize pickup', () => {
    expect(githubIssueInventory([[issue]], { ...board, items: [...board.items, ...board.items] }, repository)[0].pickupStatus).toBe('');
    for (const response of [[], [[{ ...issue, assignees: undefined }]], [[{ ...issue, html_url: 'https://github.com/else/repo/issues/4' }]]])
        expect(() => githubIssueInventory(response, board, repository)).toThrow();
});
