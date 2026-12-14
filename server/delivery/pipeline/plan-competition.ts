import type { TicketJob } from '../../../src/shared';
import { closesByDirective } from '../intake/closing-issues';
import { openPullInventory } from '../intake/pr-inventory';
import type { GitHubDelivery } from './github-delivery';

const query = `query OfficePlanCompetition($owner:String!, $name:String!, $number:Int!) {
    repository(owner:$owner,name:$name) {
        nameWithOwner issue(number:$number) {
            number state url closedByPullRequestsReferences(first:1,includeClosedPrs:true) { totalCount nodes { number } }
        }
    }
}`;

/** Check other people's branches too. An unpublished Office candidate alone says nothing about them. */
export async function checkPlanCompetition(delivery: GitHubDelivery, job: TicketJob, number: number) {
    const { repository } = delivery.store.project, [owner, name] = repository.split('/');
    const options = { cwd: job.worktree, readOnly: true, timeout: 30000 };
    const response = JSON.parse(await delivery.execute('gh', ['api', 'graphql', '-f', 'query=' + query,
        '-f', 'owner=' + owner, '-f', 'name=' + name, '-F', 'number=' + number], options));
    const repo = response?.data?.repository, issue = repo?.issue, links = issue?.closedByPullRequestsReferences;
    if (response?.errors || repo?.nameWithOwner !== repository || issue?.number !== number || issue.state !== 'OPEN' ||
        issue.url !== `https://github.com/${repository}/issues/${number}` || links?.totalCount !== 0 ||
        !Array.isArray(links.nodes) || links.nodes.length)
        throw Error('A competing pull request cannot be ruled out');
    const pulls = await openPullInventory(delivery);
    if (pulls.some(pull => pull.body !== null && typeof pull.body !== 'string'))
        throw Error('Open pull request inventory is incomplete');
    const subject = { key: job.key, url: issue.url };
    if (pulls.some(pull => closesByDirective(pull.body, subject)))
        throw Error('A competing pull request cannot be ruled out');
    const local = await delivery.execute('git', ['for-each-ref', '--format=%(objectname)%09%(refname)', 'refs/heads'], options);
    const remote = await delivery.execute('git', ['ls-remote', '--heads', 'origin'], options);
    const ticket = new RegExp(`(^|[/_.-])(?:gh-)?${number}([/_.-]|$)`, 'i');
    for (const [listing, expected, sha] of [[local, job.branch, job.candidateBase],
        [remote, delivery.store.project.target, job.candidateBase]] as const) {
        const lines = listing.trimEnd().split('\n');
        const ref = 'refs/heads/' + expected;
        const tips = lines.filter(line => line.endsWith('\t' + ref));
        if (tips.length !== 1 || tips[0] !== sha + '\t' + ref ||
            lines.some(line => {
                const branch = /^[0-9a-f]{40}\trefs\/heads\/(\S+)$/.exec(line)?.[1];
                return !branch || branch !== expected && ticket.test(branch);
            })) throw Error('A competing branch or moved base cannot be ruled out');
    }
}
