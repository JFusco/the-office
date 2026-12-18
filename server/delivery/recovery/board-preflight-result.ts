import { missedBoardTarget } from './missed-board-preflight';
import { boardMissRequest, missedBoardAcceptanceDigest, missedBoardSettlement, requireMissedProof } from './missed-board-settlement';
import { isDeepStrictEqual } from 'node:util';
import { assertDeliveryMayMutate } from '../harness/guards';
import { currentAssignment } from '../../workers/assignment-context';
import { resolve } from 'node:path';
import { containedFile } from '../../jira-azure/workflow';
import { readBoardPreflightPR, readBoardPreflightTarget } from './board-preflight-provider';
import { acceptConflictRepair } from '../pipeline/approach';
import { handsOff } from '../harness/scope';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';

/** The recovered writer may only integrate the candidate and target proved before it launched. */
export async function verifyRecoveredBaseUpdate(delivery: GitHubDelivery, job: TicketJob, resultHead: string) {
    requireMissedProof(delivery.store, job);
    const proof = job.baseBoardPreflight;
    if (!proof || proof.acceptedHead) return;
    const missed = proof.missed;
    const effectId = missed?.update.uncertainEffect;
    const request = missed && boardMissRequest(delivery.store, job);
    const originalSettlement = structuredClone(request?.boardMissSettlement);
    const writer = currentAssignment()?.claim.id;
    const guard = () => {
        if (job.baseBoardPreflight !== proof || proof.acceptedHead || job.head !== proof.head || job.pr !== proof.pr || job.branch !== proof.branch ||
            job.worktree !== proof.worktree || delivery.store.project.target !== proof.targetRef || job.stage !== 'update-base' ||
            job.steps.length !== proof.stepCount + 1)
            throw new Error('Recovered base-update candidate or result changed');
        if (!missed) return;
        requireMissedProof(delivery.store, job);
        assertDeliveryMayMutate(delivery.store, delivery.jobs, job, proof.head);
        const effect = effectId && delivery.store.getEffect(effectId);
        const settlement = effect && missedBoardSettlement(delivery.store, job, effect);
        if (!writer || currentAssignment()?.claim.id !== writer || !settlement || settlement.writer !== writer ||
            boardMissRequest(delivery.store, job) !== request || !isDeepStrictEqual(settlement, originalSettlement))
            throw Error('The recovered conflict result lacks the reserved writer');
        return settlement;
    };
    guard();
    for (const ancestor of [proof.head, proof.target]) {
        await delivery.execute('git', ['merge-base', '--is-ancestor', ancestor, resultHead],
            { cwd: job.worktree, timeout: 10000, readOnly: true });
        guard();
    }
    if (missed) await missedBoardTarget(delivery, job, proof.target);
    else if (await readBoardPreflightTarget(delivery, await readBoardPreflightPR(delivery, job)) !== proof.target)
        throw new Error('Recovered base-update target head changed during the writer run; reconcile the original result');
    guard();
    return { proof, guard, resultHead };
}

/** Save the accepted conflict result without displacing the published candidate on refusal. */
export function acceptRecoveredBaseUpdate(delivery: GitHubDelivery, job: TicketJob, result: StageResult,
    recovered: NonNullable<Awaited<ReturnType<typeof verifyRecoveredBaseUpdate>>>,
    nextStage: (job: TicketJob) => TicketJob['stage'], learn: () => unknown): void {
    const { store } = delivery, { proof, guard, resultHead } = recovered;
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (!result.evidence.some(evidence => evidence.kind === 'checks' && evidence.commit === result.commit && containedFile(evidence.path, root)))
        throw new Error('Recovered conflict repair needs saved current-head checks');
    store.transaction(() => {
        const settlement = guard();
        if (result.commit !== resultHead) throw Error('Recovered base-update result changed');
        acceptConflictRepair(job, result, handsOff(store), result.commit);
        job.head = result.commit;
        proof.acceptedHead = result.commit;
        if (settlement) settlement.acceptedDigest = missedBoardAcceptanceDigest(settlement, result.commit);
        if (job.repairCycle && job.repairCycle.phase !== 'diagnosis') job.repairCycle.phase = 'review';
        learn();
        job.stage = nextStage(job);
        job.status = 'queued';
        job.detail = result.summary;
        store.save();
    });
}
