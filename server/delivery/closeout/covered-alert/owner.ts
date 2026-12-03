import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import { projectCards, statusField } from '../../board/project-graphql';
import { matchingOwner } from '../../intake/admitted-assignees';
import { findAlertIssue, listOwnIssues } from '../../intake/dependabot/alert-issue';
import { readRepo } from '../../intake/dependabot/qualify';
import { publicationReadArgs } from '../../publication/read-command';
import type { Execute } from '../../publication/original-git';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

export function coveringOwner(delivery: GitHubDelivery, job: TicketJob, pr: number) {
    const owners = delivery.jobs.filter((o) => o.pr === pr);
    const owner = owners[0],
        url = 'https://github.com/' + delivery.store.project.repository + '/pull/' + pr;
    if (
        owners.length !== 1 ||
        owner === job ||
        owner.key === job.key ||
        owner.prUrl !== url ||
        owner.status === 'cancelled' ||
        !/^GH-[1-9]\d*$/.test(owner.key)
    )
        throw new Error('Missing unique delivery for the covering PR.');
    return owner;
}

/** Verify the independently owned PR, original issue and their distinct board cards. */
export async function coveredSubjects(delivery: GitHubDelivery, job: TicketJob, record: DependabotAlertIssue, owner: TicketJob, readWith?: Execute) {
    const { store } = delivery, execute = readWith ?? delivery.execute;
    const issue = await findAlertIssue(store, execute, record.alert, record.issue, () => listOwnIssues(store, execute));
    if (!issue?.nodeId || issue.number !== record.issue) throw new Error('The canonical tracking issue is missing or ambiguous.');
    const source = await readRepo(store, execute, 'issues/' + record.issue);
    if (
        source.node_id !== issue.nodeId ||
        source.html_url !== issue.url ||
        source.number !== record.issue ||
        source.pull_request ||
        !matchingOwner(job, source.assignees)
    )
        throw new Error('Original tracking issue ownership changed.');
    const pr = await delivery.verifyPR(owner, true, readWith && (async kind =>
        kind === 'pull-request' ? readRepo(store, execute, 'pulls/' + owner.pr) :
            JSON.parse(await execute('gh', publicationReadArgs(store.project.repository, kind, owner.pr),
                { cwd: store.project.repo, timeout: 60000, readOnly: true }))));
    if (
        pr.number !== owner.pr ||
        pr.html_url !== owner.prUrl ||
        pr.base?.repo?.full_name !== store.project.repository ||
        pr.base.ref !== store.project.target ||
        pr.head?.repo?.full_name !== store.project.repository ||
        pr.head.ref !== owner.branch
    )
        throw new Error('Covering pull ownership or target changed.');
    const ownerNumber = Number(owner.key.slice(3));
    const ownerIssue = await readRepo(store, execute, 'issues/' + ownerNumber);
    if (
        !ownerIssue.node_id ||
        ownerIssue.number !== ownerNumber ||
        ownerIssue.html_url !== 'https://github.com/' + store.project.repository + '/issues/' + ownerNumber ||
        ownerIssue.pull_request ||
        !matchingOwner(owner, ownerIssue.assignees)
    )
        throw new Error('Covering issue ownership changed.');
    const field = await statusField(store, execute);
    const cards = await projectCards(store, execute, field.projectId, [
        { kind: 'Issue', number: record.issue },
        { kind: 'Issue', number: ownerNumber },
        { kind: 'PullRequest', number: owner.pr }
    ]);
    const own = cards.filter((c) => c.kind === 'Issue' && c.number === record.issue);
    const other = cards.filter((c) => c.kind === 'Issue' && c.number === ownerNumber);
    const pull = cards.filter((c) => c.kind === 'PullRequest' && c.number === owner.pr);
    const done = field.options.filter((option) => option.name.trim().toLowerCase() === 'done');
    const review = field.options.filter((option) => option.name.trim().toLowerCase() === 'in review');
    if (
        own.length !== 1 ||
        other.length !== 1 ||
        pull.length > 1 ||
        own[0].id === other[0].id ||
        pull.some((c) => c.id === own[0].id || c.id === other[0].id) ||
        job.boardUpdates?.some((b) => b.item !== own[0].id || b.project !== field.projectId || b.status !== 'verified') ||
        (job.stoppedCard?.route && job.stoppedCard.route.item !== own[0].id)
    )
        throw new Error('The original and covering cards are unaccounted for.');
    return {
        issue,
        ownerNode: String(ownerIssue.node_id),
        board: field.projectId,
        field: field.fieldId,
        card: own[0].id,
        ownerCard: other[0].id,
        ownerPrCard: pull[0]?.id,
        doneOption: done.length === 1 ? done[0].id : undefined,
        inReviewOption: review.length === 1 ? review[0].id : undefined
    };
}
