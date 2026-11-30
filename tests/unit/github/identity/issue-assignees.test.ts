import { expect, test } from 'vitest';
import { issueAssignees } from '../../../../server/github/identity/issue-assignees';

test('missing provider coverage is distinct from an explicitly unassigned issue', () => {
    expect(issueAssignees(undefined)).toBeUndefined();
    expect(issueAssignees([{}])).toBeUndefined();
    expect(issueAssignees([])).toEqual([]);
    expect(issueAssignees([{ login: 'a' }, { login: 'office[bot]' }, { login: 'b' }])).toEqual(['a', 'b']);
});
