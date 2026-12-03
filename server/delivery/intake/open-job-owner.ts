import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { projectGraphql, type Execute } from '../board/project-graphql';
import { statusRevisionFields, statusRevisionFrom } from '../stopped-card/status-revision';
import type { StatusTarget, StatusWriteReceipt } from '../board/status-write-receipt';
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

const ownedStatusQuery = `query($item:ID!){node(id:$item){... on ProjectV2Item{
    ${statusRevisionFields}
    project{id}
    content{__typename ... on Issue{number url state assignees(first:100){nodes{login} pageInfo{hasNextPage}}}}
}}}`;

/** Check the exact receipt and the open issue's admitted ownership in one provider response. */
export async function verifyOwnedIssueStatus(store: Store, execute: Execute, job: TicketJob, target: StatusTarget, receipt: StatusWriteReceipt): Promise<boolean> {
    const data = await projectGraphql(store, execute, ownedStatusQuery, { item: target.item });
    const node = data?.node, issue = node?.content, number = Number(job.key.slice(3));
    if (node?.project?.id !== target.project || issue?.__typename !== 'Issue' || issue.number !== number ||
        issue.url !== `https://github.com/${store.project.repository}/issues/${number}` || issue.state !== 'OPEN' ||
        issue.assignees?.pageInfo?.hasNextPage !== false || !matchingOwner(job, issue.assignees.nodes)) return false;
    const status = statusRevisionFrom(data, target.item, target.field);
    return status.option === target.option && status.revision === receipt.revision;
}
