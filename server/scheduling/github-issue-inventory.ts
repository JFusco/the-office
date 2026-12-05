import { dashboardDisposition } from '../delivery/intake/dependency-bots/dashboard-identity';
import type { AssignedIssue, GitHubBoard } from '../../src/shared';
import { issueAssignees } from '../github/identity/issue-assignees';

/** Manual projects read their human's issues. Hands-off projects read the complete open inventory. */
export function githubIssueInventory(pages: unknown, board: GitHubBoard, repository: string, manualAssignee?: string, repositoryNode?: string): AssignedIssue[] {
    if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page)))
        throw new Error('Incomplete GitHub assignment response');
    const issues: AssignedIssue[] = [];
    const seen = new Set<number>();
    for (const issue of pages.flat()) {
        if (issue?.pull_request) continue;
        const owners = issueAssignees(issue?.assignees);
        if (!Number.isSafeInteger(issue?.number) || issue.number < 1 || seen.has(issue.number) || issue.state !== 'open' ||
            issue.html_url !== `https://github.com/${repository}/issues/${issue.number}` || !owners)
            throw new Error('Incomplete GitHub issue identity or assignment');
        seen.add(issue.number);
        const selected = manualAssignee && owners.find(login => login.toLowerCase() === manualAssignee.toLowerCase());
        if (manualAssignee && !selected) continue;
        const cards = board.items.filter(card => card.repository === repository && card.number === issue.number && card.url === issue.html_url);
        const disposition = dashboardDisposition(repository, issue, repositoryNode);
        issues.push({ ...(disposition && { dashboardDisposition: disposition }), key: `GH-${issue.number}`, summary: issue.title, url: issue.html_url, assignee: selected || owners[0] || '',
            assignees: owners, status: issue.state, statusId: '', updated: issue.updated_at, type: 'GitHub issue', subtask: false,
            ...(!board.error && cards.length === 1 && cards[0].pickupBoard && { pickupBoard: cards[0].pickupBoard }),
            priority: cards.length === 1 ? cards[0].priority : undefined,
            pickupStatus: cards.length === 1 ? cards[0].status : '' });
    }
    return issues;
}
