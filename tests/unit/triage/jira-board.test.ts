import { expect, test } from 'vitest';
import { enumerateIntakeBoard } from '../../../server/jira-azure/intake-board';
import { jiraBinding } from '../../../server/office/project-bindings';
import { projectById } from '../../../server/office/projects';
import type { command } from '../../../server/workers/process';

const binding = { ...jiraBinding(projectById('cec')), board: 42 };
const status = binding.statuses.intake[0];
const issue = (n: number) => ({
    key: `${binding.projectKey}-${n}`, id: String(10_000 + n), fields: { summary: `Fixture ${n}`, status,
        issuetype: { name: 'Story', subtask: false }, assignee: { accountId: binding.account } },
});

function transport(boardIssuePage: unknown, boardBacklogPage: unknown, later: unknown = { issues: [], isLast: true }) {
    const reads: URL[] = [];
    const execute: typeof command = async (program, args, options) => {
        expect(options?.readOnly).toBe(true);
        if (program === 'security') return args.includes('-w') ? 'synthetic-token' : '"acct"<blob>="fixture@example.invalid"';
        expect(program).toBe('curl');
        const url = new URL(/^url = "([^"]+)"/.exec(options?.input ?? '')![1]);
        reads.push(url);
        if (url.pathname.endsWith('myself')) return JSON.stringify({ accountId: binding.account });
        if (url.pathname.endsWith('configuration')) return JSON.stringify({ id: binding.board, filter: { id: '19' } });
        if (url.searchParams.has('nextPageToken')) return JSON.stringify(later);
        if (url.pathname.endsWith('backlog')) return JSON.stringify(boardBacklogPage);
        return JSON.stringify(boardIssuePage);
    };
    return { execute, reads };
}

test('Jira board intake proves both cursor-complete scopes and deduplicates overlapping issues', async () => {
    const fixture = transport({ issues: [issue(1)], nextPageToken: 'second' },
        { issues: [issue(2), issue(3)], isLast: true }, { issues: [issue(2)], isLast: true });
    expect((await enumerateIntakeBoard(fixture.execute, binding)).map(row => row.issueId)).toEqual(['10001', '10002', '10003']);
    expect(fixture.reads.map(read => read.pathname.split('/').at(-1))).toEqual(['myself', 'configuration', 'issue', 'issue', 'backlog']);
});

test.each([
    { issues: [issue(1)] },
    { issues: [issue(1)], isLast: false },
    { issues: [issue(1)], isLast: true, nextPageToken: 'contradiction' },
    { issues: [issue(1), issue(1)], isLast: true },
])('Jira board intake rejects incomplete or contradictory pages', async page => {
    const fixture = transport(page, { issues: [], isLast: true });
    await expect(enumerateIntakeBoard(fixture.execute, binding)).rejects.toThrow(/incomplete|conflicting/);
});
