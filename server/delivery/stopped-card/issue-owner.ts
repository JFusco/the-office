import { matchingOwner } from '../intake/admitted-assignees';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { Execute } from '../board/project-graphql';

/** The same live source rules as delivery entry, including adopted PRs and post-merge closeout. */
export async function assertIssueOwner(store: Store, execute: Execute, job: TicketJob) {
    const repository = store.project.repository, number = Number(job.key.slice(3));
    const issue = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues/${number}`], { cwd: store.project.repo, readOnly: true }));
    if (issue.number !== number || issue.html_url !== `https://github.com/${repository}/issues/${number}` || issue.pull_request ||
        !['closeout', 'ci-recovery'].includes(job.stage) && issue.state !== 'open' ||
        (!job.existingPR || !!job.admittedAssignees) && !matchingOwner(job, issue.assignees))
        throw new Error('Issue no longer belongs to this Office delivery');
    return issue;
}
