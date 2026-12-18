import { resolveLane } from '../../board/move-lane';
import { matchingOwner } from '../../intake/admitted-assignees';
import { cardStatus, projectCards, statusField } from '../../board/project-graphql';
import { publicationReadArgs } from '../../publication/read-command';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { assertDraftLane } from '../../stopped-card/lane-receipt';
import { reviewStopReceipts } from '../technical-review/stopped-card';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** Check exact open PR identity after strict verification of the base and native link. */
export function assertDraftHandoffPR(job: TicketJob, pr: any, repository: string) {
    if (pr.number !== job.pr || pr.html_url !== job.prUrl || pr.state !== 'open' || pr.merged_at !== null ||
        pr.head.sha !== job.head || pr.head.ref !== job.branch || pr.head.repo?.full_name !== repository ||
        typeof pr.draft !== 'boolean') throw Error('Published draft changed');
}

/** Recheck the already-published branch, both cards, exact native link and absence of a comment to reconcile. */
export async function readDraftHandoff(delivery: GitHubDelivery, job: TicketJob) {
    const { store, execute } = delivery, { repository } = store.project;
    const stop = reviewStopReceipts(store, job);
    if (!stop) throw Error('Missing original draft stop');
    const { route } = stop.lane, number = Number(job.key.slice(3));
    const field = await statusField(store, execute);
    if (field.projectId !== route.project || field.fieldId !== route.field || resolveLane(field, 'In review').id !== route.source ||
        resolveLane(field, 'Block').id !== route.block) throw Error('Draft lanes changed');
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number }, { kind: 'PullRequest', number: job.pr }]);
    const pull = cards.find(c => c.kind === 'PullRequest');
    if (cards.length !== 2 || cards.find(c => c.kind === 'Issue')?.id !== route.item || !pull ||
        await cardStatus(store, execute, pull.id, route.field) !== route.source) throw Error('Draft cards changed');
    const savedCards = (job.boardUpdates || []).filter(update => update.stage === 'draft' && update.head === job.head);
    if (savedCards.some(update => update.project !== route.project || update.field !== route.field ||
        update.option !== route.source || !cards.some(card => card.id === update.item)) ||
        cards.some(card => !savedCards.some(update => update.item === card.id))) throw Error('Published draft board membership changed');
    await assertDraftLane(store, job, execute, false);
    await verifyRepairCandidate(store.project, job, execute);

    const issue = await delivery.api('issues/' + number);
    if (issue.number !== number || issue.html_url !== stop.target || issue.state !== 'open' || issue.pull_request)
        throw Error('Draft issue changed');
    if (!matchingOwner(job, issue.assignees)) throw Error('Draft issue no longer assigned to its admitted owners');
    const pages = JSON.parse(await execute('gh', publicationReadArgs(repository, 'issue-comments', number),
        { cwd: store.project.repo, timeout: 60000, readOnly: true }));
    if (!Array.isArray(pages) || !pages.length || pages.some((page, i) => !Array.isArray(page) || page.length > 100 || i < pages.length - 1 && page.length !== 100) ||
        pages.flat().some(c => typeof c?.body !== 'string' || c.body.includes('Office delivery ' + job.id)) ||
        !pages.flat().some(c => c.id === stop.receipt.id && c.html_url === stop.receipt.url && c.body === stop.body))
        throw Error('Draft comment coverage changed');
    const pr = await delivery.verifyPR(job, true);
    assertDraftHandoffPR(job, pr, repository);
    if (!pr.draft && job.repairReason !== 'conflicts') throw Error('Published draft changed');
}
