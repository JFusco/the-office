import { issueAssignees } from '../../../github/identity/issue-assignees';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { assignmentIntent } from '../../../github/assign-unowned-issue';
import { dashboardBlock, dashboardDisposition } from './dashboard-identity';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { AssignedIssue } from '../../../../src/shared';

/** A previously dispatched assignment keeps its original read-back, even after a dashboard is excluded. */
export async function observeDashboard(delivery: GitHubDelivery, issue: AssignedIssue) {
    const { store } = delivery;
    const reason = dashboardBlock(store.project.repository, issue.key, issue.dashboardDisposition);
    if (!reason) return;
    const number = Number(issue.key.slice(3)), id = assignmentIntent(store, number);
    const prior = store.getEffect<{ assignees: string[] }>(id);
    if (prior?.operation === 'github-issue-assign' && prior.target === issue.url && prior.dispatchedAt &&
        ['uncertain', 'dispatching'].includes(prior.status)) {
        await reconcileGitHubWrite(store, id, async () => {
            const current = await delivery.api('issues/' + number);
            const owners = issueAssignees(current.assignees);
            const repo = await delivery.api('');
            const observed = dashboardDisposition(store.project.repository, current,
                repo.full_name === store.project.repository ? repo.node_id : undefined);
            const verified = current.number === number && current.html_url === issue.url && current.state === 'open' &&
                !current.pull_request && observed !== 'unverified' && observed === issue.dashboardDisposition &&
                !!owners?.some(owner => owner.toLowerCase() === prior.payload.assignees[0]?.toLowerCase());
            return { verified, receipt: { assignees: owners } };
        });
    }
    if (!store.state.events.some(event => event.kind === 'dashboard-intake-held' && event.ticket === issue.key && event.message === reason))
        store.emit('dashboard-intake-held', reason, 'pm', issue.key);
}
