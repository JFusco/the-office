import { isDeepStrictEqual } from 'node:util';
import { deliveryInputSha256 } from '../../../github/github-context';
import { projectPolicy } from '../../../office/project-policy';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { currentAssignment } from '../../../workers/assignment-context';
import { digest } from '../../../store/readback-evidence';
import { unsettledFor } from '../../attempts/draft-retry';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../../harness/delivery-authority';
import { assertUnpublishedEffects } from '../../publication/unpublished-candidate';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { repairDispositions } from '../../repairs/delivery-repairs';
import { needsDecision } from '../../parking/park';
import { ownedQACard } from './provider';
import { originalCase, refusal } from './original';
import type { Store } from '../../../store/store';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';

/** Restricted to an ordinary, registered and unpublished validation. Other recovery contracts retain their own gates. */
export function casePacket(store: Store, job: TicketJob, request: HarnessRequest) {
    const claim = currentAssignment()?.claim, c = store.state.coordination;
    const subject = claim && resolveDeliveryWork(store, claim.work);
    if (!claim || !store.activeClaims().some(row => isDeepStrictEqual(row, claim)) || claim.lane !== 'delivery' ||
        claim.stage !== request.action || claim.status !== 'running' || claim.work.kind !== 'reconciliation' ||
        subject?.kind !== 'job' || subject.job !== job || subject.request !== request || request.status !== 'working' ||
        request.action !== 'reconcile-validation' || request.key !== job.key || !request.qaCaseSelection ||
        c?.jobs?.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        !assessDeliveryEligibility(store, job, { request }).eligible)
        throw new Error('The original job and its exact working attestation claim are required');
    const policy = projectPolicy(store.project), human = deliveryInputSha256(store, job.key), last = job.steps.length-1;
    const review = job.steps[last-1], cycle = job.repairCycle, result = job.steps[last]?.result;
    if (!policy.handsOff || job.stage !== 'validate' || job.status !== 'blocked' || job.qaProtocol !== 'office-v1' ||
        job.stop?.kind !== 'unclassified' || job.detail !== 'Error: '+refusal || job.qaGateRefusal?.step !== last ||
        job.qaGateRefusal.inputSha256 !== human || !job.candidateBase || job.pr !== 0 || job.existingPR || job.prUrl ||
        job.prerequisites?.length || job.featureBinding || job.implementationContinuation || job.implementationRecovery ||
        job.discoveryRecovery || job.savedPrerequisiteHandoff || job.scopeRepairResumes?.length || job.stoppedBaseUpdate || job.parked ||
        job.mergeIntentId || job.mergeAttempt || job.mergeApprovalRequired || job.mergeCommit || job.qaReaccept ||
        job.stoppedCard?.humanMoved || job.boardUpdates?.some(u => u.status !== 'verified') ||
        job.steps.some(s => hasUncertainEffects(s.stage,s.result)) || unsettledFor(store, job, unsettledEffects(store)) ||
        review?.stage !== 'review' || review.result.outcome !== 'passed' || review.result.commit !== job.head ||
        !result || needsDecision(result,job) || cycle && (cycle.phase !== 'verify' || !repairDispositions(cycle,result,true,true)))
        throw new Error('The original validation, human inputs, independent review, or recovery state is ineligible');
    assertUnpublishedEffects(store,job);
    const original = originalCase(store,job,request);
    const { qaCaseReadback: _reservation, timing: _timing, prerequisites, ...retained } = job;
    return { original, hash:digest({project:store.project.id, repository:store.project.repository, target:store.project.target,
        retained, prerequisites:prerequisites || [], card:ownedQACard(store,job), selection:request.qaCaseSelection, policy, human, original}) };
}
