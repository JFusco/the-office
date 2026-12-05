import type { BasePreflightRead, TicketJob } from '../../../src/shared';
import { statusField, projectCards, cardStatus } from '../board/project-graphql';
import { openJobOwner } from '../intake/open-job-owner';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { resumeBasePreflightBoard } from './base-preflight-board';
import { verifyRepairCandidate } from '../repairs/delivery-repairs';

/** Re-read the failed preflight and the candidate it protects before entering an ordinary writable stage. */
export async function recheckBasePreflight(delivery: GitHubDelivery, job: TicketJob, proof: BasePreflightRead) {
    const { store, execute } = delivery, { repository } = store.project;
    const candidate = { ...job, admittedAssignees: job.admittedAssignees?.slice() };
    await verifyRepairCandidate(store.project, candidate, execute);
    const ref = 'refs/heads/' + candidate.branch;
    const remote = (await execute('git', ['ls-remote', '--heads', 'origin', ref], { cwd: candidate.worktree, timeout: 60000, readOnly: true })).trim();
    if (remote.split(/\s+/).join(' ') !== candidate.head + ' ' + ref) throw new Error('Published base-update branch changed');
    if (!await openJobOwner(store, execute, candidate)) throw new Error('Base-update issue closed or its original owner changed');
    const pr = await delivery.verifyPR(candidate, true);
    if (pr.number !== candidate.pr || pr.html_url !== `https://github.com/${repository}/pull/${candidate.pr}`
        || pr.state !== 'open' || pr.merged_at || pr.head?.repo?.full_name !== repository || pr.head.ref !== candidate.branch || pr.head.sha !== candidate.head)
        throw new Error('Published base-update PR identity changed');
    if (proof.kind !== 'board') return;
    if (proof.settledBoard) return resumeBasePreflightBoard(delivery, job, proof);
    const field = await statusField(store, execute);
    const cards = await projectCards(store, execute, field.projectId, [
        { kind: 'Issue', number: Number(candidate.key.slice(3)) }, { kind: 'PullRequest', number: candidate.pr }]);
    if (!cards.some(c => c.kind === 'Issue') || proof.item && !cards.some(c => c.id === proof.item))
        throw new Error('The original base-update board card changed');
    for (const card of cards) await cardStatus(store, execute, card.id, field.fieldId);
}
