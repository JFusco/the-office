import { resolve } from 'node:path';
import { containedFile } from '../../jira-azure/workflow';
import { readBoardPreflightPR, readBoardPreflightTarget } from './board-preflight-provider';
import { acceptConflictRepair } from '../pipeline/approach';
import { handsOff } from '../harness/scope';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';
import type { BaseBoardPreflight } from '../../../src/contracts/base-board-preflight';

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

/** Save the accepted conflict result without displacing the published candidate on refusal. */
export function acceptRecoveredBaseUpdate(delivery: GitHubDelivery, job: TicketJob, result: StageResult, proof: BaseBoardPreflight,
    nextStage: (job: TicketJob) => TicketJob['stage'], learn: () => unknown): void {
    const { store } = delivery;
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (!result.evidence.some(evidence => evidence.kind === 'checks' && evidence.commit === result.commit && containedFile(evidence.path, root)))
        throw new Error('Recovered conflict repair needs saved current-head checks');
    store.transaction(() => {
        acceptConflictRepair(job, result, handsOff(store), result.commit);
        job.head = result.commit;
        proof.acceptedHead = result.commit;
        if (job.repairCycle && job.repairCycle.phase !== 'diagnosis') job.repairCycle.phase = 'review';
        learn();
        job.stage = nextStage(job);
        job.status = 'queued';
        job.detail = result.summary;
        store.save();
    });
}
