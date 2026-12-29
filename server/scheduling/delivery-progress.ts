import type { DeliveryProgress } from '../../src/contracts/ticket-progress';
import type { WorkEligibility } from '../../src/contracts/work';
import type { WriterRecoveryView } from '../../src/contracts/writer-restart';
import { ROLE_NAMES, type TicketJob } from '../../src/shared';
import { deliveryAction } from '../../src/work/recorded-action';
import { parkPickup } from '../../src/work/park-pickup';
import { DELIVERY_STAGE_NAMES, parkedProviderWait, readinessNeedsFollowup } from '../../src/work/work-summary';
import { deliveryRetryDecisions } from '../delivery/attempts/delivery-retry';
import { deliveryRetryPending } from '../delivery/attempts/retry-pending';
import { queuedRetry } from '../delivery/attempts/retry-binding';
import { closeoutReceipt } from '../delivery/pipeline/github-delivery';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import type { Store } from '../store/store';
import { deliveryEvidence } from './delivery-evidence';
import { stopCause } from './stop-cause';

function verifiedCloseout(store: Store, job: TicketJob) {
    const step = job.steps?.filter(s => s.stage === 'closeout' || s.stage === 'closeout-readback').at(-1);
    const issue = 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3);
    return job.mergeCommit && step?.result.outcome === 'passed' &&
        step.result.commit === job.mergeCommit && step.result.receipts &&
        ['issue-close', 'issue-comment', 'board-status'].every(action =>
            closeoutReceipt(step.result, action, issue, store.project.githubProject?.url || ''));
}

/** One reading of the scheduler and its evidence for every surface. No message status is an input. */
export function deliveryProgress(store: Store, now: Date) {
    const evidence = deliveryEvidence(store), retries = deliveryRetryDecisions(store, now), reads = freezeReads(store, now);
    return (job: TicketJob, eligibility?: WorkEligibility, writer?: WriterRecoveryView): DeliveryProgress => {
        const { visit, request, worker, operation, accepted, claimed } = evidence(job);
        const stage = DELIVERY_STAGE_NAMES[job.stage];
        const progress = (state: DeliveryProgress['state'], phase: string, owner: string, next: string): DeliveryProgress =>
            ({ visit, state, phase, owner, next, ...(request && { request: request.id }), ...(operation && { operation }) });
        if (job.status === 'completed') return verifiedCloseout(store, job)
            ? { visit, state: 'passed', phase: 'Finished · closeout verified', owner: '', next: '' }
            : progress('blocked', 'Stopped · completion unverified', 'Morgan', 'Verify the final closeout evidence.');
        const provider = parkedProviderWait(job);
        if (job.mergeApprovalRequired || !provider && (stopCause(job) === 'needs-decision' || eligibility?.cause === 'needs-decision'))
            return { ...progress('blocked', 'Needs your decision · ' + stage, 'You',
                job.mergeApprovalRequired ? 'Review PR #' + job.pr : job.parked?.instruction || ''), decision: true };
        if (accepted && worker)
            return progress('working', 'Working · ' + stage + (worker.stage.endsWith('-readback') ? ' read-back' : ''), ROLE_NAMES[worker.role], 'Await the result of the accepted assignment.');
        if (request?.status === 'queued' || claimed && !worker)
            return progress('queued', 'Queued · ' + stage, 'Office', 'Await worker acceptance.');
        const pending = deliveryRetryPending(job, now, retries) && !job.retry?.exhausted &&
            (!job.retry?.binding || job.retry.binding.stop === job.stop?.at);
        if (pending && Number.isFinite(Date.parse(job.retry?.nextAt || '')))
            return progress('waiting', 'Waiting · automatic retry of ' + stage, 'Office', deliveryAction(job));
        const frozen = repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, reads);
        if (frozen) return progress('waiting', 'Waiting · harness repair', 'Office', 'Monitor repair ' + frozen.issue.url);
        if (writer) return progress(writer.queuedWait ? 'waiting' : 'blocked', writer.phase, writer.owner, writer.next);
        const next = deliveryAction(job.retry?.nextAt ? { ...job, retry: undefined } : job, undefined, parkPickup(store.state));
        if (provider || job.parked?.release || job.ciFollowupKey || job.dependsOnPR ||
            eligibility?.state === 'waiting' && (eligibility.cause === 'dependency' || eligibility.nextCheckAt || eligibility.writerQuotaWait))
            return progress('waiting', 'Waiting · ' + stage, eligibility?.owner || 'Morgan', next || eligibility?.reason || 'Recheck the prerequisite.');
        if (job.status === 'watching' && !readinessNeedsFollowup(job))
            return progress('waiting', job.mergeCommit ? 'Waiting · merge checks' : 'Waiting · PR readiness', 'Morgan', next || 'Verify merge checks before closeout.');
        if (job.status === 'queued' && (!queuedRetry(job) || pending) && eligibility?.state !== 'blocked')
            return progress('queued', 'Queued · ' + stage, 'Office', 'Await worker acceptance.');
        return progress('blocked', 'Stopped · ' + stage, '', next);
    };
}
