import { realpathSync } from 'node:fs';
import { originalGit, localGitRunner } from '../../publication/original-git';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { projectCards, statusField } from '../../board/project-graphql';
import { resolveLane } from '../../board/move-lane';
import { assertDraftLane } from '../unsent-draft/facts';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { original } from './original';

/** Observe the inherited publication, current target and Block receipt; all provider calls are reads. */
export async function observeOriginalWriter(delivery: GitHubDelivery, job: TicketJob) {
    const {store,execute} = delivery, read = originalGit(execute,job.worktree);
    if (realpathSync(job.worktree) !== job.worktree || realpathSync(store.project.repo) === job.worktree ||
        (await read(['rev-parse','--show-toplevel'])).trim() !== job.worktree) throw new Error('Original isolated checkout changed');
    await verifyRepairCandidate(store.project,{worktree:job.worktree,branch:job.branch,head:original.head},localGitRunner(execute));
    const parents = (await read(['show','-s','--format=%P',original.head,'--'])).trim();
    if (parents !== original.oldHead + ' ' + original.targetHead) throw new Error('Original local merge parents changed');
    const issue = await assertIssueOwner(store,execute,job);
    const pr = await delivery.verifyPR(job,true);
    if (pr.number !== original.pr || pr.html_url !== job.prUrl || pr.state !== 'open' || pr.merged_at || pr.draft !== false ||
        pr.head?.repo?.full_name !== original.repository || pr.head.ref !== job.branch || pr.head.sha !== original.oldHead ||
        pr.base?.repo?.full_name !== original.repository || pr.base.ref !== store.project.target)
        throw new Error('Original published PR, branch or accepted head changed');
    const current = await delivery.api('commits/' + store.project.target);
    if (current.sha !== original.targetHead) throw new Error('The integration target advanced since the original checks');
    const field = await statusField(store,execute), route = job.stoppedCard!.route!;
    const cards = await projectCards(store,execute,field.projectId,[{kind:'Issue',number:issue.number}]);
    if (route.project !== field.projectId || route.field !== field.fieldId || route.block !== resolveLane(field,'Block').id ||
        cards.length !== 1 || cards[0].id !== route.item) throw new Error('The configured issue card or status field changed');
    await assertDraftLane(store,job,execute,false);
    if (!Number.isFinite(Date.parse(issue.updated_at)) || !Number.isFinite(Date.parse(pr.updated_at)))
        throw new Error('Original issue and PR observations require dated provider revisions');
    return {issue:issue.updated_at,pr:pr.updated_at,assignees:issue.assignees?.map((a:{login:string})=>a.login).sort(),base:current.sha};
}
