import { isDeepStrictEqual } from 'node:util';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { unpublishedCandidate } from '../../publication/unpublished-candidate';
import { continuationWorktree } from '../implementation/continuation-evidence';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** Bind the original checkout and compare live provider inputs on both sides of the independent read. */
export async function verifyDiagnosisCandidate(delivery: GitHubDelivery, job: TicketJob, readAncestry = delivery.execute) {
    const { store, execute } = delivery;
    const issue = await assertIssueOwner(store, execute, job);
    const local = continuationWorktree(job.worktree);
    const refs = await unpublishedCandidate(store, execute, job, job);
    if (!refs.target || !job.candidateBase) throw new Error('The original candidate base and live target are required');
    await readAncestry('git', ['merge-base', '--is-ancestor', job.candidateBase, job.head],
        { cwd: job.worktree, readOnly: true, timeout: 30000 });
    await verifyRepairCandidate(store.project, job, execute);
    if (!isDeepStrictEqual(continuationWorktree(job.worktree), local))
        throw new Error('The candidate worktree identity changed during provider reads');
    return { target: refs.target, local, issue: { id: issue.id, updatedAt: issue.updated_at, title: issue.title, body: issue.body, labels: issue.labels, assignees: issue.assignees } };
}
