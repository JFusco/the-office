import { claimedFreshTarget } from '../recovery/fresh-target/stage';
import { dashboardBlock } from '../intake/dependency-bots/dashboard-identity';
import { claimedRefresh } from '../recovery/stale-draft/stage';
import { stoppedBaseReassessmentReady } from '../recovery/stopped-base-disposition';
import { isDeepStrictEqual } from 'node:util';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { type HarnessRequest, type TicketJob, type WorkTime } from '../../../src/shared';
import type { Store } from '../../store/store';
import { deliveryAdmission } from './delivery-admission';
import { resolveDeliveryWork } from './delivery-subject';
import { harnessDelivers } from './scope';
import { pendingQuotaWriter } from '../attempts/quota/pending-writer';
import { writerRestarted } from '../attempts/restart-writer';
export { resolveDeliveryWork } from './delivery-subject';

/** An already-reconciled writer remains bound to the same job and PR as the job advances. */
function adoptedQuotaWriter(job: TicketJob, work: WorkTime) {
    const receipt = job.quotaAdoption;
    return !!receipt && !!work.quotaRefusal?.replaySafe && receipt.worker === work.id && receipt.claim === work.claimId &&
        receipt.stage === 'implement' && work.stage === 'github-implement' && work.provider === 'claude' &&
        receipt.job === job.id && receipt.ticket === job.key && work.requestId === job.id && work.ticket === job.key &&
        receipt.pr === job.pr && job.prUrl === 'https://github.com/' + receipt.repository + '/pull/' + receipt.pr && job.existingPR === true;
}

export interface DeliveryAuthorityInput {
    request?: HarnessRequest;
    /** A claim to project this stop grants only the stopped-card adapter its write guard. */
    stoppedCard?: string;
    context?: { project: string; key: string; complete: boolean; fresh: boolean; ownership?: { status: string }; [key: string]: unknown };
}

export function deliveryHumanHeld(store: Store, job: TicketJob): boolean {
    return !!(holdReason(store.project, job.key) || job.pr && holdReason(store.project, `GH-${job.pr}`));
}

/** The original attempts still requiring read-back, with accepted and salvaged history excluded. */
export function incompleteDeliveryWriters(store: Store, job: TicketJob, own?: WorkTime[]) {
    return (store.state.workLog || []).filter(w => w.requestId === job.id && ['github-implement', 'github-update-base', 'github-scope-repair'].includes(w.stage) &&
            ['interrupted', 'failed'].includes(w.status) && !(own?.length === 1 && own[0] === w && w.executionStatus === 'completed') &&
            w.failure?.dispatched !== false && !job.steps.some(s => s.workerId === w.id) && !writerRestarted(job, w.id) && !adoptedQuotaWriter(job,w) && !(w.id === job.stoppedBaseUpdate?.originalWorkId && stoppedBaseReassessmentReady(store, { key: job.key, head: w.id })));
}

/** Eligibility is a queue decision only. It never grants an IT/observer a mutation. */
export function assessDeliveryEligibility(store: Store, job: TicketJob, input: DeliveryAuthorityInput = {}) {
    const assignment = currentAssignment(), blockers: string[] = [], conflicts: string[] = [];
    const admission = deliveryAdmission(store, job), request = input.request;
    if (!harnessDelivers(store, job)) blockers.push('This workflow retains its existing native ownership checks');
    if (!admission) blockers.push('No registered delivery admission');
    if (store.state.coordination?.jobs?.filter(j => j.id === job.id).length !== 1 || !store.state.coordination.jobs.includes(job)) blockers.push('Delivery job identity changed');
    const dashboard = dashboardBlock(store.project.repository, job.key, store.state.coordination?.listener.assigned.find(issue => issue.key === job.key)?.dashboardDisposition);
    if (dashboard) blockers.push(dashboard);
    if (store.state.paused) blockers.push('Project is paused');
    if (store.state.draining) blockers.push('Office is draining');
    if (deliveryHumanHeld(store, job)) blockers.push('Explicit human hold');
    if (input.context && (input.context.project !== store.project.id || input.context.key !== job.key)) blockers.push('Context subject does not match delivery');
    for (const claim of store.activeClaims()) {
        const subject = resolveDeliveryWork(store, claim.work);
        if (subject.kind === 'unrelated') continue;
        if (subject.kind === 'unresolved') { conflicts.push(`${claim.id}: ${subject.reason}`); continue; }
        if (subject.job !== job || assignment?.claim.id === claim.id) continue;
        conflicts.push(`${claim.id}: ${claim.status} ${claim.stage}`);
    }
    for (const worker of store.state.workLog || []) {
        if (worker.requestId !== job.id || !['running', 'stopping'].includes(worker.status) || worker.claimId === assignment?.claim.id) continue;
        conflicts.push(`${worker.id}: original worker ${worker.status}`);
    }
    // Existing stage/recovery handlers and Effects own original-effect reconciliation.
    // Ownership is not another effect state machine: its guard also runs inside a
    // handler's dispatched readback, where a blanket uncertain-effect rule deadlocks.
    const recovery = request && resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: request.id });
    if (!recovery || recovery.kind !== 'job' || recovery.job !== job) {
        // Only the original live assignment may finish accepting its own result. A new assignment must first read it back.
        const own = assignment?.claim.work.kind === 'delivery' && assignment.claim.work.id === job.id && assignment.claim.stage === job.stage
            ? store.state.workLog?.filter(w => w.quotaWriter && w.claimId === assignment.claim.id) : undefined;
        if (pendingQuotaWriter(store,job,own?.length === 1 ? own[0].id : undefined))
            blockers.push('Original quota writer needs result readback');
        if (incompleteDeliveryWriters(store, job, own).length) blockers.push('Original incomplete worker needs readback');
    }
    if (job.steps.at(-1)?.stage === 'superseded-stage-result') blockers.push('Superseded stage result needs reconciliation');
    blockers.push(...conflicts);
    return { policy: 'registered-delivery-v1' as const, projectId: store.project.id, jobId: job.id, key: job.key, admission,
        observedAt: store.clock.now().toISOString(), eligible: blockers.length === 0, blockers, conflicts,
        // Keep capability measurements, not another copy of conversation bodies/commands.
        context: input.context ? { project: input.context.project, key: input.context.key, complete: input.context.complete, fresh: input.context.fresh,
            ownership: { status: input.context.ownership?.status },
            ...(typeof input.context.observedAt === 'string' ? { observedAt: input.context.observedAt } : {}),
            ...(typeof input.context.expiresAt === 'string' ? { expiresAt: input.context.expiresAt } : {}) } : null };
}

/** Only the exact persisted running scheduler assignment may execute delivery work. */
export function assessDeliveryAuthority(store: Store, job: TicketJob, input: DeliveryAuthorityInput = {}) {
    const assignment = currentAssignment(), request = input.request || (assignment?.claim.work.kind === 'reconciliation'
        ? store.state.coordination?.requests?.find(r => r.id === assignment.claim.work.id) : undefined);
    const result = assessDeliveryEligibility(store, job, { ...input, request });
    // Drain prevents admission but intentionally lets an already claimed stage finish.
    const cardOnly = !!input.stoppedCard && request?.action === 'reconcile-stopped-card' && request.head === input.stoppedCard && job.stoppedCard?.id === input.stoppedCard;
    const blockers = result.blockers.filter(b => b !== 'Office is draining' && !(cardOnly && b === 'This workflow retains its existing native ownership checks'));
    const claim = assignment?.claim, subject = claim && resolveDeliveryWork(store, claim.work);
    if (!claim || assignment.lane !== 'delivery' || (claim.lane || 'delivery') !== 'delivery' || claim.status !== 'running' ||
        !store.activeClaims().some(saved => isDeepStrictEqual(saved, claim)) || subject?.kind !== 'job' || subject.job !== job)
        blockers.push('Exact running delivery scheduler claim is required');
    else if (claim.work.kind === 'delivery') {
        if (job.status !== 'working' && !claimedRefresh(job, claim.id) && !claimedFreshTarget(job,claim.id) || claim.stage !== job.stage || request) blockers.push('Scheduled delivery stage changed');
    } else if (!request || subject.request !== request || request.status !== 'working' || request.lane !== 'delivery' || request.action !== claim.stage)
        blockers.push('Exact working original recovery request is required');
    else if (!cardOnly && request.action !== 'reconcile-pr-metadata' && !(request.action === 'reconcile-review' && job.stoppedBaseUpdate?.handoffStarted &&
        job.stage === 'lead-pr' && ['lead','checkout'].includes(job.stoppedBaseUpdate.phase) &&
        store.state.workLog?.filter(w => w.id === request.head && w.requestId === job.id && w.stage === 'stopped-base-update-handoff' &&
            w.claimId === job.stoppedBaseUpdate!.handoffStarted!.claimId).length === 1 &&
        stoppedBaseReassessmentReady(store, {key:job.key,head:job.stoppedBaseUpdate.originalWorkId})) && !(store.project.id === 'cms-field-vocabulary' && request.action === 'reconcile-base-update' &&
        job.stoppedBaseUpdate?.originalWorkId === request.head && job.stoppedBaseUpdate.phase === 'audit' &&
        job.stoppedBaseUpdate.audit.state === 'dispatched' && job.stoppedBaseUpdate.audit.requestId === request.id &&
        job.stoppedBaseUpdate.audit.claimId === claim.id)) blockers.push('This recovery retains its existing native ownership checks');
    return { ...result, claim: claim ? structuredClone(claim) : null, request: request ? structuredClone(request) : null,
        stage: claim?.stage || '', authorized: blockers.length === 0, blockers };
}

export function requireDeliveryAuthority(store: Store, job: TicketJob, input: DeliveryAuthorityInput = {}) {
    const result = assessDeliveryAuthority(store, job, input);
    if (!result.authorized) throw new Error(`Delivery authority unavailable: ${result.blockers.join('; ')}`);
    return result;
}
