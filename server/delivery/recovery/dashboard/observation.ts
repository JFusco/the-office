import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { issueAssignees } from '../../../github/identity/issue-assignees';
import { dashboardDisposition } from '../../intake/dependency-bots/dashboard-identity';
import { readUnpublishedCheckout } from '../../publication/unpublished-candidate';
import { dashboardSubject } from './local-subject';
import { originalBoardWrite } from '../../board/original-status-readback';
import { dashboardBoard } from './board-observation';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { HarnessRequest } from '../../../../src/shared';
import type { Coordinator } from '../../../scheduling/coordination';

/** The same read-only packet is shown to Morgan, bound at admission and constructed again under the claim. */
export async function inspectDashboard(delivery: GitHubDelivery, coordinator: Coordinator, key: string, id: string, request?: HarnessRequest) {
    const { store } = delivery, fenced = () => coordinator.deploymentFenced();
    const before = dashboardSubject(store, key, id, fenced, request), { job, binding } = before;
    const repo = await delivery.api('');
    if (repo.full_name !== binding.repository || repo.node_id !== binding.repositoryNode)
        throw new Error('Immutable GitHub repository binding changed');
    const issue = await delivery.api('issues/' + binding.number);
    const owners = issueAssignees(issue.assignees);
    if (dashboardDisposition(binding.repository, issue, repo.node_id) !== 'informational' || !owners || owners.length !== issue.assignees.length || !isDeepStrictEqual(
        [...owners].map(n => n.toLowerCase()).sort(), [...job.admittedAssignees!].map(n => n.toLowerCase()).sort()))
        throw new Error('The original open dashboard and exact human assignment are required');
    const published = await readUnpublishedCheckout(store, delivery.execute, job, { head: job.candidateBase!, branch: job.branch, worktree: job.worktree });
    if (!published.target) throw new Error('Current target and unpublished checkout must be verified');
    const board = await dashboardBoard(delivery, job);
    for (const effect of before.pending) {
        const proof = originalBoardWrite(job, effect)!;
        if (board.option !== proof.route.option || board.revision !== proof.receipt.revision)
            throw new Error('A dispatched board operation has no matching current native revision');
    }
    await coordinator.sessionBridge?.refresh();
    const visibility = coordinator.sessionBridge?.forProject(store, key, request?.id);
    if (!visibility?.complete || !visibility.fresh || visibility.ownership.status !== 'clear') throw new Error('Current session ownership is unresolved');
    const after = dashboardSubject(store, key, id, fenced, request);
    if (before.local !== after.local || before.hold !== after.hold) throw new Error('The original local records changed during observation');
    const intent = { project: store.project.id, key, job: id, stop: after.stop, repositoryNode: binding.repositoryNode, issueNode: binding.issueNode,
        hold: after.hold, fingerprint: digest({ local: after.local, hold: after.hold, binding, body: issue.body, title: issue.title,
            updated: issue.updated_at, owners, board, target: published.target }) };
    return { intent, board, local: after.local };
}
