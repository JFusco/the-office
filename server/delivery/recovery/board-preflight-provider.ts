import { matchingOwner } from '../intake/admitted-assignees';
import { projectCards, statusField } from '../board/project-graphql';
import { resolveLane } from '../board/move-lane';
import { statusRevision } from '../stopped-card/status-revision';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

export type BoardPreflightOwnership = () => Promise<{
    complete: boolean; fresh: boolean; project: string; key: string; ownership?: { status: string; matches?: unknown[] };
} | undefined>;

export async function requireBoardPreflightOwner(delivery: GitHubDelivery, job: TicketJob, ownership?: BoardPreflightOwnership) {
    const current = await ownership?.();
    if (!current?.complete || !current.fresh || current.project !== delivery.store.project.id ||
        current.key !== job.key || current.ownership?.status !== 'clear')
        throw new Error('Complete fresh clear original-issue ownership is required');
}

export async function readBoardPreflightPR(delivery: GitHubDelivery, job: TicketJob) {
    const { repository, target } = delivery.store.project;
    const pr = await delivery.verifyPR(job, true);
    const number = Number(job.key.slice(3)), issue = await delivery.api(`issues/${number}`);
    if (pr.number !== job.pr || pr.html_url !== job.prUrl || pr.html_url !== `https://github.com/${repository}/pull/${job.pr}` ||
        pr.state !== 'open' || pr.merged_at || pr.head?.sha !== job.head || pr.head?.ref !== job.branch ||
        pr.head?.repo?.full_name !== repository || pr.head.ref === target || pr.base?.ref !== target ||
        issue.number !== number || issue.pull_request || issue.state !== 'open' ||
        issue.html_url !== `https://github.com/${repository}/issues/${number}` || !matchingOwner(job, issue.assignees))
        throw new Error('Original native PR, issue ownership or candidate head changed');
    return pr;
}

export async function readBoardPreflightTarget(delivery: GitHubDelivery, pr: any) {
    const { store } = delivery;
    const { target, repository } = store.project;
    const ref = await delivery.api(`git/ref/heads/${encodeURIComponent(target)}`);
    if (pr.draft !== false || pr.mergeable !== false || pr.base?.repo?.full_name !== repository ||
        ref.ref !== `refs/heads/${target}` || ref.object?.type !== 'commit' || !/^[a-f0-9]{40}$/.test(ref.object.sha) ||
        pr.base.sha !== ref.object.sha)
        throw new Error('Original conflict or exact target head is unavailable or changed');
    return ref.object.sha as string;
}

export async function readBoardPreflightCards(delivery: GitHubDelivery, job: TicketJob) {
    const { store, execute } = delivery;
    if (!store.project.githubProject) throw new Error('The original configured board is unavailable');
    const field = await statusField(store, execute), option = resolveLane(field, 'In progress');
    const cards = await projectCards(store, execute, field.projectId, [
        { kind: 'Issue', number: Number(job.key.slice(3)) }, { kind: 'PullRequest', number: job.pr }
    ]);
    if (cards.filter(card => card.kind === 'Issue').length !== 1 || cards.filter(card => card.kind === 'PullRequest').length > 1 ||
        new Set(cards.map(card => card.id)).size !== cards.length)
        throw new Error('Exact configured board card coverage is unavailable');
    return { field, option, cards };
}

export async function readBoardPreflightRevisions(delivery: GitHubDelivery, board: Awaited<ReturnType<typeof readBoardPreflightCards>>) {
    const { store, execute } = delivery;
    const cards = [];
    for (const card of [...board.cards].sort((a, b) => a.id.localeCompare(b.id))) {
        const { option, revision } = await statusRevision(store, execute, card.id, board.field.fieldId);
        if (!option || !revision) throw new Error('Original board card Status revision is unavailable');
        const lane = board.field.options.find(value => value.id === option)?.name.trim().toLowerCase();
        if (!lane || !['ready', 'in progress', 'in review'].includes(lane))
            throw new Error('Original board card is in a human or unknown lane');
        cards.push({ item: card.id, option, revision });
    }
    return cards;
}
