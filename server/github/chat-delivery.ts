import type { TicketJob } from '../../src/shared';
import { compactSteps } from '../delivery/pipeline/step-history';

export function outstandingBoardUpdates(job: TicketJob) {
    const updates = job.boardUpdates?.filter(update => update.status !== 'verified');
    return updates?.length ? updates : undefined;
}

/** Same evidence selection as delivery. Chat needs no transcript of superseded, settled steps. */
export function chatDelivery(job: TicketJob) {
    const { id, key, status, stage, pr, head, detail, approach, decisions, featureBinding, featureFloor, repairCycle,
        reviewContext, mergeApprovalRequired, mergeAuthorization, mergeIntentId, mergeAttempt, parked, stop } = job;
    const steps = compactSteps({ steps: job.steps ?? [], repairCycle }).filter(step => 'evidence' in step.result);
    return { id, key, status, stage, pr, head, detail, approach, decisions, featureBinding, featureFloor, repairCycle,
        reviewContext, mergeApprovalRequired, mergeAuthorization, mergeIntentId, mergeAttempt, parked, stop, steps,
        boardUpdates: outstandingBoardUpdates(job) };
}
