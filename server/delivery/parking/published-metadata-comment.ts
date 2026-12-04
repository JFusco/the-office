import { projectGraphql } from '../board/project-graphql';
import { readParkComment } from './park-comment';
import { boundParkComment, parkIntents } from './park-writes';
import { withinVerifiedWindow } from './metadata-recheck-cards';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** A published decision must still be the Office's exact comment and the sole intervening issue change. */
export async function verifyPublishedMetadataComment(delivery: GitHubDelivery, job: TicketJob, baselineAt = job.reviewContext?.issueUpdatedAt): Promise<void> {
    const { store, execute } = delivery, { route, verified } = job.parked!.metadata!;
    const baseline = Date.parse(baselineAt ?? '');
    const items = [route.issue, ...route.prs];
    if (!verified || !Number.isFinite(baseline) || verified.items.length !== items.length ||
        !items.every(item => verified.items.includes(item)))
        throw new Error('Published metadata park has no original review and complete Block coverage');
    const comments = parkIntents(store, job).filter(effect => effect.operation === 'github-issue-comment' && !!effect.dispatchedAt);
    if (comments.length !== 1 || comments[0].status !== 'verified' || !comments[0].receipt)
        throw new Error('Published metadata park has no single verified original decision comment');
    const [effect] = comments, comment = boundParkComment(store, job, effect);
    let createdAt = '', commentNode = '';
    const found = await readParkComment(store, execute, comment, effect.receipt, (items, id) => {
        for (const item of items as { id?: unknown; node_id?: string; created_at?: string; updated_at?: string }[]) {
            const created = Date.parse(item.created_at ?? ''), updated = Date.parse(item.updated_at ?? '');
            if (!Number.isFinite(created) || !Number.isFinite(updated) || updated < created)
                throw new Error('Complete issue comment revisions are required to recheck the published park');
            if (item.id === id) {
                if (updated !== created || created <= baseline || !withinVerifiedWindow(effect, created))
                    throw new Error('The published Office decision comment revision changed');
                createdAt = item.created_at!;
                commentNode = item.node_id ?? '';
            } else if (created > baseline || updated > baseline) {
                throw new Error('An issue comment changed after the original metadata review');
            }
        }
    });
    const issue = await delivery.api(`issues/${comment.issue}`);
    if (!found || !createdAt || !commentNode || issue.number !== comment.issue || issue.state !== 'open' ||
        issue.html_url !== `https://github.com/${store.project.repository}/issues/${comment.issue}` || issue.updated_at !== createdAt)
        throw new Error('The Office decision comment does not account for the current issue revision');
    const [owner, name] = store.project.repository.split('/');
    const query = `query($owner:String!,$name:String!,$number:Int!,$since:DateTime!){
        repository(owner:$owner,name:$name){nameWithOwner issue(number:$number){
            number updatedAt lastEditedAt
            timelineItems(first:100,since:$since,itemTypes:[ISSUE_COMMENT,LABELED_EVENT,UNLABELED_EVENT,ASSIGNED_EVENT,UNASSIGNED_EVENT,RENAMED_TITLE_EVENT,CLOSED_EVENT,REOPENED_EVENT]){
                nodes{__typename
                    ... on IssueComment{id createdAt updatedAt}
                    ... on LabeledEvent{createdAt} ... on UnlabeledEvent{createdAt}
                    ... on AssignedEvent{createdAt} ... on UnassignedEvent{createdAt}
                    ... on RenamedTitleEvent{createdAt} ... on ClosedEvent{createdAt} ... on ReopenedEvent{createdAt}
                } pageInfo{hasNextPage}
            }
        }}
    }`;
    const data = await projectGraphql(store, execute, query, { owner, name, number: comment.issue, since: new Date(baseline).toISOString() });
    const observed = data?.repository?.issue, timeline = observed?.timelineItems;
    if (data?.repository?.nameWithOwner !== store.project.repository || observed?.number !== comment.issue ||
        observed.updatedAt !== createdAt || observed.lastEditedAt !== null &&
            !(Number.isFinite(Date.parse(observed.lastEditedAt)) && Date.parse(observed.lastEditedAt) <= baseline) ||
        timeline?.pageInfo?.hasNextPage !== false || !Array.isArray(timeline.nodes))
        throw new Error('Complete unchanged issue scope history is required to recheck the published park');
    const newEvents = timeline.nodes.filter((event: { createdAt?: string }) => !(Date.parse(event?.createdAt ?? '') <= baseline));
    if (newEvents.length !== 1 || newEvents[0].__typename !== 'IssueComment' ||
        newEvents[0].id !== commentNode || newEvents[0].createdAt !== createdAt || newEvents[0].updatedAt !== createdAt)
        throw new Error('The issue timeline contains another change after the original metadata review');
}
