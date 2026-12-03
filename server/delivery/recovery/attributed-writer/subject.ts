import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { deliveryInputSha256 } from '../../../github/github-context';
import { currentAssignment } from '../../../workers/assignment-context';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../published-target/retired-claim';
import { historicalEffects } from './effect-history';
import { draftLaneReceipt } from '../unsent-draft/facts';
import { attributedRequest, original } from './original';

export const attributionRefusal = 'Error: Native provider evidence disagrees with the approved writer model or effort';

export function originalWriter(store: Store, job: TicketJob, request: HarnessRequest) {
    const claim = currentAssignment()?.claim, subject = claim && resolveDeliveryWork(store,claim.work);
    if (!attributedRequest(store.project.id,request) || store.project.repository !== original.repository ||
        !store.state.coordination?.enabled || !claim || claim.status !== 'running' || claim.stage !== request.action ||
        claim.lane !== 'delivery' || claim.work.kind !== 'reconciliation' || claim.work.id !== request.id ||
        !store.activeClaims().some(c => isDeepStrictEqual(c,claim)) || request.status !== 'working' || request.lane !== 'delivery' ||
        subject?.kind !== 'job' || subject.job !== job || subject.request !== request || !assessDeliveryEligibility(store,job,{request}).eligible)
        throw new Error('The original worker adoption needs its exclusive working request');
    return stoppedOriginalWriter(store, job);
}

export function stoppedOriginalWriter(store: Store, job: TicketJob) {
    if (job.id !== original.job || job.key !== original.key || job.pr !== original.pr || job.head !== original.oldHead ||
        job.status !== 'blocked' || job.stage !== 'update-base' || job.detail !== attributionRefusal || job.parked || job.prerequisites?.length ||
        job.mergeCommit || job.mergeAttempt || job.mergeIntentId || job.mergeApprovalRequired || job.repairCycle ||
        job.repairReason !== 'conflicts' || digest(job.steps) !== original.steps || digest(job.approach) !== original.approach ||
        digest(job.writerRestarts) !== original.restarts || digest(job.repairRelease) !== original.grant ||
        digest({admission:job.admission,assignees:job.admittedAssignees,decisions:job.decisions,skipped:job.skippedStages}) !== original.admission ||
        digest(job.stoppedCard) !== original.card || digest(job.stop) !== original.stop || deliveryInputSha256(store,job.key) !== original.inputs)
        throw new Error('Original job, refusal, prior stages, human inputs or repair allowance changed');
    const writers = new Set(['github-implement','github-scope-repair','github-update-base']);
    const workers = store.state.workLog?.filter(w => w.requestId === job.id && writers.has(w.stage)) || [];
    const [worker] = workers.filter(w => w.id === original.worker);
    if (!worker || worker.stage !== 'github-update-base' || workers.filter(w => w.id === original.worker || w.claimId === original.claim).length !== 1 ||
        workers.some(w => w !== worker && !(Date.parse(w.endedAt || '') <= Date.parse(worker.startedAt))) ||
        worker.ticket !== job.key || worker.claimId !== original.claim || worker.sessionId !== original.session || worker.status !== 'completed' ||
        worker.executionStatus !== 'completed' || worker.writerRouteSha256 !== original.routeSha256) throw new Error('Original completed writer changed or was superseded');
    if (retiredStageClaim(store,job,'update-base',original.claim).status !== 'completed') throw new Error('Original writer claim did not complete');
    draftLaneReceipt(store,job,false);
    historicalEffects(store,job);
    return worker;
}
