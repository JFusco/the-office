import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import { holdReason } from '../../office/project-holds';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { CommandFailure } from '../../workers/process';
import type { QuotaWait } from '../../workers/quota/routing';
import { assessDeliveryAuthority, resolveDeliveryWork } from '../harness/delivery-authority';
import { harnessDelivers } from '../harness/scope';

/** Capture the scheduled model's own delivery before its asynchronous provider preflight. */
export function accountQuotaWait(store: Store, job: TicketJob, retainPickupMove?: (wait: QuotaWait) => Error | undefined) {
    const assignment = currentAssignment();
    const claim = assignment && structuredClone(assignment.claim);
    const registered = harnessDelivers(store,job);
    const admission = digest([job.admission,job.admittedAssignees]);
    const identity = () => digest([store.project.repository,job.id,job.key,job.stage,job.status,job.head,job.candidateBase,
        job.branch,job.worktree,job.pr,job.prUrl,job.existingPR,job.detail,job.stop,job.parked,job.steps.length,job.steps.at(-1)?.stage]);
    const original = identity();
    return (error: QuotaWait): 'displaced' | 'queued' | Error => {
        if (!claim || assignment?.lane !== 'delivery' || claim.lane !== 'delivery' || claim.status !== 'running' || claim.work.kind !== 'delivery' ||
            claim.work.projectId !== store.project.id || claim.work.id !== job.id || claim.stage !== job.stage || job.status !== 'working' || identity() !== original ||
            !isDeepStrictEqual(currentAssignment()?.claim,claim) || !store.activeClaims().some(c => isDeepStrictEqual(c,claim))) return 'displaced';
        const originalJobs = store.state.coordination?.jobs?.filter(j => j.id === claim.work.id);
        if (originalJobs?.length !== 1 || originalJobs[0] !== job) return 'displaced';
        const subject = resolveDeliveryWork(store,claim.work);
        if (subject.kind !== 'job')
            return new CommandFailure(subject.kind === 'unresolved' ? subject.reason : 'Delivery claim no longer resolves to its job','ownership',false);
        // Engine.pause() stops dispatch but leaves this live stage working until its normal interruption is recorded.
        if (store.state.paused) return new Error('Office paused before model dispatch. ' + error.message, {cause:error});
        for (const key of job.pr ? [job.key,'GH-' + job.pr] : [job.key]) {
            const hold = holdReason(store.project,key);
            if (hold) return new Error(key + ' is held: ' + hold, {cause:error});
        }
        if (registered || harnessDelivers(store,job)) {
            const authority = assessDeliveryAuthority(store,job);
            if (!authority.authorized) return new CommandFailure('Delivery authority unavailable: ' + authority.blockers.join('; '),'ownership',false);
        }
        if (digest([job.admission,job.admittedAssignees]) !== admission)
            return new CommandFailure('Original delivery admission or assigned owners changed before model dispatch','ownership',false);
        const refusal = retainPickupMove?.(error);
        if (refusal) return refusal;
        job.accountQuotaWait = {worker:error.observation.worker,stage:job.stage,until:error.checkAt,detail:error.reason,unavailable:error.unavailable};
        job.status = 'queued';
        job.detail = error.message;
        return 'queued';
    };
}
