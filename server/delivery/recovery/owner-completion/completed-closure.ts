import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

/**
 * The job's own issue when a fresh read shows it closed as completed. That closure is the person's
 * decision that the work is done. An open issue, or one closed as not planned, decides nothing here.
 */
export async function completedClosure(delivery: GitHubDelivery, job: TicketJob) {
    const number = Number(job.key.slice(3)), url = 'https://github.com/' + delivery.store.project.repository + '/issues/' + number;
    const issue = await delivery.api('issues/' + number);
    if (issue?.number !== number || issue.html_url !== url || issue.pull_request) throw new Error('Missing canonical issue read-back.');
    if (issue.state !== 'closed' || issue.state_reason !== 'completed') return;
    return { issue: url, closedAt: String(issue.closed_at ?? '') };
}
