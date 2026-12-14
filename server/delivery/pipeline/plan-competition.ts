import type { TicketJob } from '../../../src/shared';
import { closingIssues } from '../intake/closing-issues';
import { openPullInventory } from '../intake/pr-inventory';
import type { GitHubDelivery } from './github-delivery';

const query = `query OfficePlanCompetition($owner:String!, $name:String!, $number:Int!) {
    repository(owner:$owner,name:$name) {
        nameWithOwner issue(number:$number) {
            number state url closedByPullRequestsReferences(first:1,includeClosedPrs:true) { totalCount nodes { number } }
        }
    }
}`;

export class CompetingPlanWork extends Error {}

function referencesIssue(text: unknown, repository: string, number: number) {
    if (typeof text !== 'string') return false;
    if (new RegExp(`(?<![\\w-])GH-${number}(?![\\w-])`, 'i').test(text)) return true;
    const urls = text.matchAll(/(?<![\w/])https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/issues\/([1-9]\d*)(?![\w%-]|\/[\w%-])/gi);
    const mentions = text.matchAll(/(?<![\w./#-])([\w.-]+\/[\w.-]+)?#([1-9]\d*)\b/g);
    return [...urls, ...mentions].some(([, qualified, issueNumber]) =>
        Number(issueNumber) === number && (!qualified || qualified.toLowerCase() === repository.toLowerCase()));
}

function checkBranchListing(listing: string, expected: string, sha: string | undefined, ticket: RegExp) {
    const lines = listing.trimEnd().split('\n');
    const ref = 'refs/heads/' + expected;
    const tips = lines.filter(line => line.endsWith('\t' + ref));
    if (tips.length !== 1 || tips[0] !== sha + '\t' + ref)
        throw Error('A competing branch or moved base cannot be ruled out');
    for (const line of lines) {
        const branch = /^[0-9a-f]{40}\trefs\/heads\/(\S+)$/.exec(line)?.[1];
        if (!branch) throw Error('A competing branch cannot be ruled out');
        if (branch !== expected && ticket.test(branch)) throw new CompetingPlanWork('A competing ticket branch exists');
    }
}

/** Check other people's branches too. An unpublished Office candidate alone says nothing about them. */
export async function checkPlanCompetition(delivery: GitHubDelivery, job: TicketJob, number: number) {
    const { repository } = delivery.store.project, [owner, name] = repository.split('/');
    const options = { cwd: job.worktree, readOnly: true, timeout: 30000 };
    const response = JSON.parse(await delivery.execute('gh', ['api', 'graphql', '-f', 'query=' + query,
        '-f', 'owner=' + owner, '-f', 'name=' + name, '-F', 'number=' + number], options));
    const repo = response?.data?.repository, issue = repo?.issue, links = issue?.closedByPullRequestsReferences;
    if (response?.errors || repo?.nameWithOwner !== repository || issue?.number !== number || issue.state !== 'OPEN' ||
        issue.url !== `https://github.com/${repository}/issues/${number}` ||
        !Number.isSafeInteger(links?.totalCount) || links.totalCount < 0 ||
        !Array.isArray(links.nodes) || links.nodes.length !== Math.min(1, links.totalCount))
        throw Error('A competing pull request cannot be ruled out');
    if (links.totalCount) throw new CompetingPlanWork('A competing pull request is linked to this issue');
    const pulls = await openPullInventory(delivery);
    const ticket = new RegExp(`(^|[/_.-])(?:gh-)?${number}([/_.-]|$)`, 'i');
    for (const pull of pulls) {
        if (referencesIssue(pull.title, repository, number) || referencesIssue(pull.body, repository, number))
            throw new CompetingPlanWork('A competing pull request names this issue');
        if (typeof pull.head?.ref === 'string' && ticket.test(pull.head.ref))
            throw new CompetingPlanWork('A competing pull request uses a ticket branch');
    }
    if (pulls.some(pull => typeof pull.title !== 'string' || !pull.title.trim() ||
        typeof pull.head?.ref !== 'string' || !pull.head.ref.trim() ||
        pull.body !== null && typeof pull.body !== 'string'))
        throw Error('Open pull request inventory is incomplete');
    for (const pull of pulls) {
        const targets = await closingIssues(delivery.store, delivery.execute, pull.number);
        if (!targets.size || targets.has(issue.url))
            throw new CompetingPlanWork('A competing or unlinked pull request is open');
    }
    const local = await delivery.execute('git', ['for-each-ref', '--format=%(objectname)%09%(refname)', 'refs/heads'], options);
    checkBranchListing(local, job.branch, job.candidateBase, ticket);
    const remote = await delivery.execute('git', ['ls-remote', '--heads', 'origin'], options);
    checkBranchListing(remote, delivery.store.project.target, job.candidateBase, ticket);
}
