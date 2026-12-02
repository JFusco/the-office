import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { matchingOwner } from './admitted-assignees';

/** Historical linked jobs predate ownership binding. All other jobs need one original human on their exact open issue. */
export async function openJobOwner(store: Store, execute: Execute, job: TicketJob, requireOriginalOwner = false): Promise<boolean> {
    if (!requireOriginalOwner && job.existingPR && !job.admittedAssignees) return true;
    const number = Number(job.key.slice(3)), repository = store.project.repository;
    const issue = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues/${number}`], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
    if (!issue || issue.pull_request || issue.number !== number || issue.html_url !== `https://github.com/${repository}/issues/${number}` ||
        !['open', 'closed'].includes(issue.state) || !issueAssignees(issue.assignees)) throw new Error('Issue ownership evidence is incomplete');
    return issue.state === 'open' && !!matchingOwner(job, issue.assignees);
}
