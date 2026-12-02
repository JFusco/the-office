import { readBoardPreflightPR, readBoardPreflightTarget } from './board-preflight-provider';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** The recovered writer may only integrate the candidate and target proved before it launched. */
export async function verifyRecoveredBaseUpdate(delivery: GitHubDelivery, job: TicketJob, resultHead: string) {
    const proof = job.baseBoardPreflight;
    if (!proof || proof.acceptedHead) return;
    const guard = () => {
        if (job.baseBoardPreflight !== proof || job.head !== proof.head || job.pr !== proof.pr || job.branch !== proof.branch ||
            job.worktree !== proof.worktree || delivery.store.project.target !== proof.targetRef || job.stage !== 'update-base' ||
            job.steps.length !== proof.stepCount + 1)
            throw new Error('Recovered base-update candidate or result changed');
    };
    guard();
    for (const ancestor of [proof.head, proof.target]) {
        await delivery.execute('git', ['merge-base', '--is-ancestor', ancestor, resultHead],
            { cwd: job.worktree, timeout: 10000, readOnly: true });
        guard();
    }
    if (await readBoardPreflightTarget(delivery, await readBoardPreflightPR(delivery, job)) !== proof.target)
        throw new Error('Recovered base-update target head changed during the writer run; reconcile the original result');
    guard();
    return proof;
}
