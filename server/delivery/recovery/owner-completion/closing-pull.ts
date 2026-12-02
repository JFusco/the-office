import type { TicketJob } from '../../../../src/shared';
import { projectGraphql } from '../../board/project-graphql';
import { matchingOwner } from '../../intake/admitted-assignees';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { mergedByOwner } from '../../pipeline/merged-by-owner';
import { mergedByOfficeBot } from '../../pipeline/office-merge';

const query = `query OfficeOwnerClosure($owner:String!, $name:String!, $number:Int!) {
  repository(owner:$owner,name:$name) { issue(number:$number) {
    number url state stateReason assignees(first:100) { nodes { login } pageInfo { hasNextPage } }
    timelineItems(last:1,itemTypes:[CLOSED_EVENT,REOPENED_EVENT]) { nodes { __typename
      ... on ClosedEvent { id createdAt closer { __typename ... on PullRequest { number url headRefOid mergeCommit { oid } } } }
    } }
  } }
}`;

/** The latest lifecycle event identifies the PR that actually closed this issue. Ordinary PR read-back verifies its native link. */
export async function closingPull(delivery: GitHubDelivery, job: TicketJob) {
    const {store} = delivery, {repository, target} = store.project;
    const [owner, name] = repository.split('/'), number = Number(job.key.slice(3));
    let data;
    try {
        data = await projectGraphql(store, delivery.execute, query, {owner, name, number});
    } catch {
        throw new Error('Could not read back the issue closure.');
    }
    const issue = data?.repository?.issue;
    const url = 'https://github.com/' + repository + '/issues/' + number;
    if (issue?.number !== number || issue.url !== url) throw new Error('Missing canonical issue read-back.');
    if (issue.state === 'OPEN') return;
    if (issue.state !== 'CLOSED' || issue.stateReason !== 'COMPLETED') throw new Error('Missing completed issue closure.');
    const admitted = job.admittedAssignees?.length && issue.assignees?.pageInfo?.hasNextPage === false && matchingOwner(job, issue.assignees.nodes);
    if (!admitted) throw new Error('Missing current assignment to an admitted human owner.');
    const events = issue.timelineItems?.nodes, event = events?.[0], closer = event?.closer;
    if (events?.length !== 1 || event.__typename !== 'ClosedEvent' || !event.id || !Number.isFinite(Date.parse(event.createdAt)) ||
        closer?.__typename !== 'PullRequest' || !Number.isSafeInteger(closer.number) || closer.number < 1 ||
        closer.url !== 'https://github.com/' + repository + '/pull/' + closer.number)
        throw new Error('Missing closing pull request on the latest issue closure.');
    let pull;
    try {
        pull = await delivery.verifyPR({...job, pr: closer.number, prUrl: closer.url}, true);
    } catch (error) {
        const message = error instanceof Error ? error.message : '';
        if (['Canonical PR identity is unavailable', 'PR repository or target does not match this project',
            'PR is not natively linked to this exact project issue'].includes(message)) throw new Error(message);
        throw new Error('Could not read back the closing PR.');
    }
    if (pull.number !== closer.number || pull.html_url !== closer.url || pull.state !== 'closed' || pull.merged !== true ||
        !Number.isFinite(Date.parse(pull.merged_at)) || !mergedByOwner(delivery, pull) || mergedByOfficeBot(store, pull) ||
        pull.base?.repo?.full_name !== repository || pull.base.ref !== target || pull.head?.repo?.full_name !== repository ||
        !pull.head.ref || !/^[a-f0-9]{40}$/.test(closer.headRefOid) || pull.head.sha !== closer.headRefOid ||
        !/^[a-f0-9]{40}$/.test(closer.mergeCommit?.oid ?? '') || pull.merge_commit_sha !== closer.mergeCommit.oid)
        throw new Error('Missing matching owner merge, repository, target, head or merge commit on the closing PR.');
    return { issue: url, admitted, event: event.id as string, closedAt: event.createdAt as string, pr: Number(pull.number),
        url: String(pull.html_url), branch: String(pull.head.ref), head: String(pull.head.sha), target,
        merger: String(pull.merged_by.login), mergedAt: String(pull.merged_at), merge: String(pull.merge_commit_sha) };
}
