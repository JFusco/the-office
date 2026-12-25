import { describe, expect, it } from 'vitest';
import { githubIssueInventory } from '../../../../../server/scheduling/github-issue-inventory';
import { dashboardBindings, dashboardBlock, dashboardDisposition } from '../../../../../server/delivery/intake/dependency-bots/dashboard-identity';
import type { GitHubBoard } from '../../../../../src/shared';

const user = { login: 'pin-courier[bot]', type: 'Bot', id: 351979519, node_id: 'BOT_kgDOFPrH_w' };
const body = 'This issue lists Renovate updates and detected dependencies.\n<!-- approve-branch=renovate/typescript-7 -->';
const binding = dashboardBindings[1], { repository } = binding;
const original = { number: binding.number, node_id: binding.issueNode, user, state: 'open', html_url: 'https://github.com/' + repository + '/issues/150',
    repository_url: 'https://api.github.com/repos/' + repository, assignees: [], body, title: 'Dependency Dashboard' };
describe('authenticated dashboard classification', () => {
    it.each([
        ['brain', 355, 'R_kgDOVLRqAQ', 'I_kwDOVLRqAc8AAAABdhQSeA'],
        ['module-catalog', 23, 'R_kgDOWE9WcA', 'I_kwDOWE9WcM8AAAABk94vzg'],
        ['ui-design-brain', 107, 'R_kgDOS4GH5Q', 'I_kwDOS4GH5c8AAAABdhNStQ'],
        ['project-memory', 439, 'R_kgDOWRsS8g', 'I_kwDOWRsS8s8AAAABsU3bDw'],
    ] as const)('recognizes %s after edits and holds identity mismatches', (name, number, repoNode, node_id) => {
        const repo = 'JFusco/' + name;
        const issue = { ...original, number, node_id, body: '', title: 'Renamed',
            repository_url: 'https://api.github.com/repos/' + repo, html_url: 'https://github.com/' + repo + '/issues/' + number };
        const [row] = githubIssueInventory([[], [issue]], { items: [] } as unknown as GitHubBoard, repo, undefined, repoNode);
        expect(row.dashboardDisposition).toBe('informational');
        expect(dashboardDisposition(repo, issue)).toBe('unverified');
        expect(dashboardDisposition(repo, { ...issue, node_id: 'other' }, repoNode)).toBe('unverified');
        expect(dashboardDisposition(repo, { ...issue, user: { ...user, id: 1 } }, repoNode)).toBe('unverified');
    });
    it('leaves an ordinary issue with the same number and dashboard title eligible in a different repository', () => {
        const repo = 'JFusco/project-memory';
        const issue = { ...original, number: 355, node_id: 'other', body: 'Ordinary issue', user: { type: 'User' },
            repository_url: 'https://api.github.com/repos/' + repo, html_url: 'https://github.com/' + repo + '/issues/355' };
        expect(dashboardDisposition(repo, issue)).toBeUndefined();
        expect(dashboardBlock(repo, 'GH-355')).toBeUndefined();
    });
    it('binds a renamed or empty dashboard through the actual paginated inventory', () => {
        const [issue] = githubIssueInventory([[{ ...original, body: '', title: 'Other' }]], { items: [] } as unknown as GitHubBoard, repository, undefined, binding.repositoryNode);
        expect(issue.dashboardDisposition).toBe('informational');
        expect(dashboardBlock(repository, issue.key)).toMatch(/verification/);
    });
    it.each([{ user: { ...user, type: 'User' } }, { user: { ...user, id: 1 } }, { user: { ...user, node_id: 'another' } },
        { node_id: 'another' }, { repository_url: 'https://api.github.com/repos/another' }])('holds partial or mismatching known identities', changed => {
        expect(dashboardDisposition(repository, { ...original, ...changed }, binding.repositoryNode)).toBe('unverified');
    });
    it('only asks for binding on a strong unbound bot signature; PRs and actionable source reviews stay eligible', () => {
        const other = { ...original, number: 151, node_id: 'other', html_url: original.html_url + '1' };
        expect(dashboardDisposition(repository, other)).toBe('candidate');
        expect(dashboardDisposition(repository, { ...other, body: 'Ordinary source review' })).toBeUndefined();
        expect(dashboardDisposition(repository, { ...other, user: { ...user, id: 2 } })).toBeUndefined();
        expect(dashboardDisposition(repository, { ...original, pull_request: {} })).toBeUndefined();
        expect(dashboardDisposition('another/repo', original)).toBe('unverified');
    });
});
