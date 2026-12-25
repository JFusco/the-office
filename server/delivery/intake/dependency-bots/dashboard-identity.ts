import { pinCourierAccount } from './pin-courier-account';

export const dashboardBindings = [
    { repository: 'JFusco/accessibility-standards', repositoryNode: 'R_kgDOV5OUxw', number: 8, issueNode: 'I_kwDOV5OUx88AAAABh69apw' },
    { repository: 'JFusco/cms-field-vocabulary', repositoryNode: 'R_kgDOULdu1Q', number: 150, issueNode: 'I_kwDOULdu1c8AAAABdhOvug' },
    { repository: 'JFusco/brain', repositoryNode: 'R_kgDOVLRqAQ', number: 355, issueNode: 'I_kwDOVLRqAc8AAAABdhQSeA' },
    { repository: 'JFusco/module-catalog', repositoryNode: 'R_kgDOWE9WcA', number: 23, issueNode: 'I_kwDOWE9WcM8AAAABk94vzg' },
    { repository: 'JFusco/ui-design-brain', repositoryNode: 'R_kgDOS4GH5Q', number: 107, issueNode: 'I_kwDOS4GH5c8AAAABdhNStQ' },
    { repository: 'JFusco/project-memory', repositoryNode: 'R_kgDOWRsS8g', number: 439, issueNode: 'I_kwDOWRsS8s8AAAABsU3bDw' },
] as const;

export function boundDashboard(repository: string, key: string) {
    return dashboardBindings.find(row => row.repository === repository && key === 'GH-' + row.number);
}

export const dashboardReasons = {
    informational: 'Pin Courier maintains this informational dependency dashboard.',
    unverified: 'The immutable provider dashboard binding requires verification.',
    candidate: 'Pin Courier dashboard controls were observed on an unbound issue. Morgan must verify its provider identity.',
};
export type DashboardDisposition = keyof typeof dashboardReasons;

type ProviderIssue = { number?: number; node_id?: string; html_url?: string; repository_url?: string; state?: string;
    pull_request?: unknown; user?: { login?: string; id?: number; type?: string; node_id?: string }; body?: string | null };

/** Call on the authenticated issue inventory or a native repository issue read, before assignment. */
export function dashboardDisposition(repository: string, issue: ProviderIssue, repositoryNode?: string): DashboardDisposition | undefined {
    if (issue.pull_request) return;
    const bound = boundDashboard(repository, 'GH-' + issue.number);
    const author = pinCourierAccount(issue.user) && issue.user?.type === 'Bot' && issue.user.node_id === 'BOT_kgDOFPrH_w';
    if (bound) {
        return issue.state === 'open' && bound.issueNode === issue.node_id && repositoryNode === bound.repositoryNode && author &&
            issue.repository_url === 'https://api.github.com/repos/' + repository &&
            issue.html_url === 'https://github.com/' + repository + '/issues/' + issue.number ? 'informational' : 'unverified';
    }
    if (dashboardBindings.some(row => row.issueNode === issue.node_id)) return 'unverified';
    const body = issue.body || '';
    if (author && /This issue lists Renovate updates and detected dependencies\./i.test(body) &&
        (/<!--\s*approve-branch=renovate\//.test(body) || /#{2,4}\s+Detected dependencies\b/i.test(body))) return 'candidate';
}

export function dashboardBlock(repository: string, key: string, disposition?: DashboardDisposition) {
    if (disposition) return dashboardReasons[disposition];
    if (boundDashboard(repository, key)) return dashboardReasons.unverified;
}
