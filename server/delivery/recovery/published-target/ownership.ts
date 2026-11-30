import { digest } from '../../../store/readback-evidence';
import { deliveryAdmission } from '../../harness/delivery-admission';
import { admittedOwners } from '../../intake/admitted-assignees';
import { issueAssignees } from '../../../github/identity/issue-assignees';
import { assertExistingPublication } from '../../publication/existing-publication';
import { readPublication } from '../../publication/read-command';
import { resolve } from 'node:path';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Execute } from '../../publication/original-git';

export async function publishedOwnership(store: Store, job: TicketJob, execute: Execute, owner: string) {
    const repo = store.project.repository, number = Number(job.key.slice(3));
    const issue = JSON.parse(await execute('gh', ['api', `repos/${repo}/issues/${number}`], {cwd: store.project.repo, readOnly:true}));
    const owners = issueAssignees(issue.assignees)?.map(s => s.toLowerCase()).sort();
    const admission = deliveryAdmission(store, job);
    if (!admission || !owners || !admittedOwners(job).some(v => v.toLowerCase() === owner.toLowerCase()) || !owners.includes(owner.toLowerCase()) ||
        !issue.node_id || issue.number !== number || issue.html_url !== `https://github.com/${repo}/issues/${number}` || issue.pull_request || issue.state !== 'open')
        throw new Error('The original issue admission and its current human owner are required');
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const pr = await readPublication(store, execute, job, root, 'pull-request');
    await assertExistingPublication(store, execute, job, root, job.pr, job.branch, pr);
    if (!pr.node_id || pr.html_url !== `https://github.com/${repo}/pull/${job.pr}` || pr.number !== job.pr || pr.draft !== false || pr.head?.repo?.full_name !== repo || pr.base?.repo?.full_name !== repo ||
        pr.head.ref !== job.branch || pr.base.ref !== store.project.target)
        throw new Error('The open registered PR or its repository changed');
    return { pr, fingerprint: digest({ admission, owners, issue: issue.html_url, issueNode:issue.node_id, creator:issue.user?.login, title:issue.title, body:issue.body,
        pr:pr.html_url, identity:pr.node_id, head:pr.head.ref, base:pr.base.ref, repo }) };
}

export async function checkEpisodeOwner(store: Store, job: TicketJob, execute: Execute) {
    const episode = job.publishedTargets?.at(-1);
    if (episode && (await publishedOwnership(store, job, execute, episode.input.owner)).fingerprint !== episode.ownership)
        throw new Error('The admitted issue, PR or human ownership changed');
}
