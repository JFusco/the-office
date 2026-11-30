import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { Execute } from '../board/project-graphql';
import { matchingOwner } from './admitted-assignees';

/** Historical linked jobs predate ownership binding. All other jobs need one original human on their exact open issue. */
export async function openJobOwner(store: Store, execute: Execute, job: TicketJob): Promise<boolean> {
    if (job.existingPR && !job.admittedAssignees) return true;
    const number = Number(job.key.slice(3)), repository = store.project.repository;
    const issue = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues/${number}`], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
    return issue?.state === 'open' && !issue.pull_request && issue.number === number && issue.html_url === `https://github.com/${repository}/issues/${number}` &&
        !!matchingOwner(job, issue.assignees);
}
