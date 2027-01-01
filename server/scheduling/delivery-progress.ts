import { completionReadback } from './completion-readback';
import type { DeliveryProgress } from '../../src/contracts/ticket-progress';
import type { WorkEligibility } from '../../src/contracts/work';
import type { WriterRecoveryView } from '../../src/contracts/writer-restart';
import { ROLE_NAMES, type TicketJob } from '../../src/shared';
import { deliveryAction } from '../../src/work/recorded-action';
import { parkPickup } from '../../src/work/park-pickup';
import { DELIVERY_STAGE_NAMES, mergeApprovalActionable, parkedProviderWait, publishedParkAction, readinessNeedsFollowup, waitingForCIRepair } from '../../src/work/work-summary';
import { deliveryRetryDecisions } from '../delivery/attempts/delivery-retry';
import { deliveryRetryPending } from '../delivery/attempts/retry-pending';
import { bindingChanged, queuedRetry } from '../delivery/attempts/retry-binding';
import { retryableMarkerStop } from '../delivery/attempts/retryable-marker-stop';
import { waitingForCard } from '../delivery/stopped-card/waiting-for-card';
import { closeoutReceipt } from '../delivery/closeout/closeout-receipt';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import type { Store } from '../store/store';
import { deliveryEvidence } from './delivery-evidence';
import { pendingDeliveryChange } from '../conversations/pending-delivery-change';
import { stoppedDeliveryTitle, stopInstruction } from '../conversations/stopped-delivery-title';
import { stopCause } from './stop-cause';

function verifiedCloseout(store: Store, job: TicketJob) {
    if (completionReadback(store.project, job)) return true;
    const step = job.steps?.filter(s => s.stage === 'closeout' || s.stage === 'closeout-readback').at(-1);
    const issue = 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3);
    return job.mergeCommit && step?.result.outcome === 'passed' &&
        step.result.commit === job.mergeCommit && step.result.receipts &&
        ['issue-close', 'issue-comment', 'board-status'].every(action =>
            closeoutReceipt(step.result, action, issue, store.project.githubProject?.url || ''));
}

/** One reading of the scheduler and its evidence for every surface. No message status is an input. */
export function deliveryProgress(store: Store, now: Date, recoveryEligibility?: (id: string, stage: string) => WorkEligibility | undefined) {
    const pendingChange = pendingDeliveryChange(store);
    const evidence = deliveryEvidence(store), retries = deliveryRetryDecisions(store, now), reads = freezeReads(store, now);
    return (job: TicketJob, eligibility?: WorkEligibility, writer?: WriterRecoveryView): DeliveryProgress => {
        const { visit, request, worker, operation, accepted, claimed } = evidence(job);
        const stage = DELIVERY_STAGE_NAMES[job.stage];
        const progress = (state: DeliveryProgress['state'], phase: string, owner: string, next: string): DeliveryProgress =>
            ({ visit, state, phase, owner, next, ...(request && { request: request.id }), ...(operation && { operation }) });
        if (job.status === 'completed') return verifiedCloseout(store, job)
            ? { visit, state: 'passed', phase: 'Finished · closeout verified', owner: '', next: '' }
            : progress('blocked', 'Stopped · completion unverified', 'Morgan', 'Verify the final closeout evidence.');
        const decision = (next: string, owner = 'You'): DeliveryProgress =>
            ({ ...progress('blocked', 'Needs your decision · ' + stage, owner, next), decision: true });
        if (mergeApprovalActionable(job)) return decision('Review PR #' + job.pr);
        if (accepted && worker)
            return { ...progress('working', 'Working · ' + stage + (worker.stage.endsWith('-readback') ? ' check' : ''),
                ROLE_NAMES[worker.role], 'Await the result of the accepted assignment.'), workerId: worker.id };
        const recovery = request?.status === 'queued' ? recoveryEligibility?.(request.id, request.action) : undefined;
        if (recovery?.state === 'waiting')
            return progress('waiting', 'Waiting · ' + stage, recovery.owner || 'Office', recovery.reason);
        if (recovery?.state === 'blocked')
            return recovery.cause === 'needs-decision' ? decision(recovery.reason, recovery.owner) :
                progress('blocked', 'Stopped · ' + stage, recovery.owner, recovery.reason);
        if (request?.status === 'queued' || claimed && !worker)
            return progress('queued', 'Queued · ' + stage, 'Office', 'Await worker acceptance.');
        if (claimed && worker?.status === 'completed')
            return progress('queued', 'Queued · ' + stage, 'Office', 'Verify the recorded result.');
        const provider = parkedProviderWait(job);
        const binding = job.retry?.binding;
        const pending = deliveryRetryPending(job, now, retries) && !job.retry?.exhausted &&
            (!binding || binding.stop === job.stop?.at && !bindingChanged(job, binding));
        const retryAt = job.retry?.nextAt;
        const timedRetry = pending && retryAt && Number.isFinite(Date.parse(retryAt));
        const markerRetry = !job.parked?.published && retryableMarkerStop(job.stop) && binding?.mode === 'draft' &&
            pending && (timedRetry || queuedRetry(job));
        const stopped = ['blocked', 'interrupted', 'watching'].includes(job.status);
        if (!provider && !markerRetry && (eligibility?.cause === 'needs-decision' || stopped && stopCause(job) === 'needs-decision'))
            return decision(publishedParkAction(job, parkPickup(store.state)) || (!stopped && eligibility?.reason || ''));
        if (timedRetry)
            return { ...progress('waiting', 'Waiting · automatic retry of ' + stage, 'Office', deliveryAction(job)), retryAt };
        const frozen = repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, reads);
        if (frozen) return progress('waiting', 'Waiting · harness repair', 'Office', 'Monitor repair ' + frozen.issue.url);
        if (writer) return progress(writer.queuedWait ? 'waiting' : 'blocked', writer.phase, writer.owner, writer.next);
        const next = deliveryAction(job.retry?.nextAt ? { ...job, retry: undefined } : job, undefined, parkPickup(store.state));
        if (waitingForCard(job) && (!eligibility || eligibility.state === 'waiting'))
            return progress('waiting', 'Waiting · stopped issue card', 'Office', eligibility?.reason || 'Reconcile the stopped issue card.');
        if (eligibility?.state === 'waiting' && job.status === 'queued')
            return progress('waiting', 'Waiting · ' + stage, eligibility.owner || 'Morgan', eligibility.reason || next);
        if (provider || job.parked?.release || waitingForCIRepair(job) ||
            job.dependsOnPR && job.status !== 'blocked' && job.status !== 'interrupted' ||
            eligibility?.state === 'waiting' && (eligibility.cause === 'dependency' || eligibility.nextCheckAt || eligibility.writerQuotaWait))
            return progress('waiting', 'Waiting · ' + stage, eligibility?.owner || 'Morgan', next || eligibility?.reason || 'Recheck the prerequisite.');
        if (job.status === 'watching' && !readinessNeedsFollowup(job))
            return progress('waiting', job.mergeCommit ? 'Waiting · merge checks' : 'Waiting · PR readiness', 'Morgan', next || 'Verify merge checks before closeout.');
        if (job.status === 'queued' && (!queuedRetry(job) || pending) && eligibility?.state !== 'blocked')
            return progress('queued', 'Queued · ' + stage, 'Office', 'Await worker acceptance.');
        const queuedBlock = job.status === 'queued' && eligibility?.state === 'blocked' ? eligibility : undefined;
        const change = stopped ? pendingChange(job) : undefined;
        const instruction = stopped ? stopInstruction(job, change) : undefined;
        return { ...progress('blocked', 'Stopped · ' + stage, queuedBlock?.owner || '', queuedBlock?.reason || next || instruction || ''),
            ...(instruction && { cause: stoppedDeliveryTitle(job, change) }) };
    };
}
