import { projectGraphql } from '../../board/project-graphql';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const query = `query OfficeClosingMerge($owner:String!, $name:String!, $number:Int!) {
    repository(owner:$owner, name:$name) {
        nameWithOwner issue(number:$number) {
            id number state stateReason closedAt
            timelineItems(last:1,itemTypes:[CLOSED_EVENT,REOPENED_EVENT]) { nodes {
                __typename ... on ClosedEvent { id createdAt closer { __typename ... on PullRequest {
                    id number repository { nameWithOwner } merged mergedAt baseRefName headRefName headRefOid mergeCommit { oid }
                } } }
            } }
        }
    }
}`;

/** Read the most recent close or reopen without imposing a particular relationship to a candidate. */
export async function latestClosure(delivery: Pick<GitHubDelivery, 'store' | 'execute'>, number: number) {
    const [owner, name] = delivery.store.project.repository.split('/');
    const { repository } = await projectGraphql(delivery.store, delivery.execute, query, { owner, name, number });
    const issue = repository?.issue, nodes = issue?.timelineItems?.nodes;
    const event = Array.isArray(nodes) && nodes.length === 1 ? nodes[0] : null;
    return { repo: repository, issue, event };
}

/** Link the last closure to its own merged PR. A Done card, PR mention or earlier closure proves nothing. */
export async function closingMerge(delivery: GitHubDelivery, number: number, closure: { node: string; closedAt: string; reason: string },
    stopped: string, candidate: { head: string; branch: string }) {
    const { repository, target } = delivery.store.project;
    const stoppedAt = Date.parse(stopped), closedAt = Date.parse(closure.closedAt);
    if (closure.reason !== 'completed' || !(stoppedAt < closedAt))
        throw Error('The completed closure must follow the stop');
    const { repo, issue, event } = await latestClosure(delivery, number), pull = event?.closer;
    const mergedAt = Date.parse(pull?.mergedAt);
    if (repo?.nameWithOwner !== repository || issue?.id !== closure.node || issue.number !== number ||
        issue.state !== 'CLOSED' || issue.stateReason !== 'COMPLETED' || issue.closedAt !== closure.closedAt ||
        event?.__typename !== 'ClosedEvent' || !event.id || event.createdAt !== closure.closedAt ||
        pull?.__typename !== 'PullRequest' || !pull.id || !Number.isSafeInteger(pull.number) || pull.number < 1 ||
        pull.repository?.nameWithOwner !== repository || !target || pull.baseRefName !== target || pull.merged !== true ||
        !(stoppedAt < mergedAt && mergedAt <= closedAt) || typeof pull.headRefName !== 'string' || !pull.headRefName ||
        !/^[a-f0-9]{40}$/.test(pull.headRefOid) || !/^[a-f0-9]{40}$/.test(pull.mergeCommit?.oid))
        throw Error('A verified closing merge into the project target is required');
    if (pull.headRefOid === candidate.head || pull.headRefName === candidate.branch)
        throw Error('The closing pull request must be unrelated to the parked candidate');
    return { event: event.id, pull: pull.number, node: pull.id, target, head: pull.headRefOid, branch: pull.headRefName,
        merge: pull.mergeCommit.oid, mergedAt: pull.mergedAt };
}
