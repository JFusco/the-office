import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/github-context';
import { holdReason } from '../../../office/project-holds';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { assertRecoveredImplementationApproach, recordJobApproach } from '../../pipeline/approach';
import { verifyQuotaWriterReview } from '../../pipeline/quota-writer-review';
import { reviewEvidenceProblem } from '../../pipeline/technical-review/artifacts';
import { historicalRepairRefusal } from '../../pipeline/technical-review/assignment';
import { checkoutIdentity } from '../../pipeline/technical-review/checkout';
import { completedReviewResult, issuedMaterialsProblem, readIssuedReview, reviewLookupEvidence } from '../../pipeline/technical-review/completion';
import { assertTechnicalReviewRecheckSafe } from '../../pipeline/technical-review/recheck-safety';
import { listReviewAttempts } from '../../pipeline/technical-review/receipt-store';
import { reviewRepairEvidence } from '../../pipeline/technical-review/repair-evidence';
import { ordinaryWriter } from '../../pipeline/technical-review/writer-handoff';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { unresolvedWorkerFailure } from '../../pipeline/unresolved-worker';
import { handsOff } from '../../harness/scope';
import { assertUnpublishedEffects } from '../../publication/unpublished-candidate';
import { githubRepairEligible } from '../../repairs/delivery-repairs';
import { deliveryEffectsSettled } from '../delivery-effects-settled';
import { savedPrerequisiteFindingsResolved } from '../implementation/saved-prerequisite-handoff';
import { retiredStageClaim } from '../published-target/retired-claim';

/** Exact original for both the existing request handler and incident resume head admission. */
export function savedReviewRepairCandidate(store: Store, job: TicketJob, head: string) {
    if (!job.technicalReviewWriter || job.stage !== 'review' || job.status !== 'blocked' || !ordinaryWriter(store, job) ||
        job.parked || job.pr || job.prUrl || job.existingPR || job.mergeAttempt || job.mergeIntentId || job.mergeCommit ||
        job.mergeApprovalRequired || job.prerequisites?.length && !job.savedPrerequisiteHandoff) return;
    const attempt = listReviewAttempts(store.db, store.project.id, job.id).at(-1);
    const decision = attempt?.decision;
    if (!attempt || attempt.id !== head) return;
    if (attempt.recovery || job.steps.some(step => step.workerId === head))
        throw new Error('The original review has already been consumed');
    if (decision?.reason !== historicalRepairRefusal || decision.disposition !== 'declined' ||
        decision.verdict !== 'blocked' || decision.unresolvedWrite ||
        !isDeepStrictEqual(decision.transition, { from: 'review', to: 'review', status: 'blocked' }))
        throw new Error('The original decision does not qualify as a certain historical review refusal');
    if (job.detail !== `Technical review declined (${historicalRepairRefusal}).` || job.updatedAt !== decision.at)
        throw new Error('The original job stop changed after the review decision');
    if (job.steps.length !== job.technicalReviewWriter.step + 1)
        throw new Error('Another delivery step followed the original writer');
    if (store.state.paused || store.state.draining || holdReason(store.project, job.key) ||
        job.boardUpdates?.some(update => update.status !== 'verified') ||
        job.steps.some(step => hasUncertainEffects(step.stage, step.result)) || !deliveryEffectsSettled(store, job.id))
        throw new Error('The original review is held or its delivery writes are unsettled');
    assertUnpublishedEffects(store, job);
    assertTechnicalReviewRecheckSafe(store, job);

    const claim = retiredStageClaim(store, job, 'review', attempt.claim);
    const reviews = store.state.workLog?.filter(work => work.requestId === job.id && work.stage === 'github-review') ?? [];
    const reviewer = reviews.at(-1);
    if (claim.status !== 'completed' || reviewer?.id !== attempt.id || reviewer.ticket !== job.key ||
        reviews.filter(work => work.id === attempt.id).length !== 1)
        throw new Error('The latest original completed review claim and worker are required');

    const issued = readIssuedReview(store.dataRoot, attempt);
    const { result, proof } = completedReviewResult(store, attempt);
    const materialProblem = issuedMaterialsProblem(store.dataRoot, attempt, issued, proof);
    if (materialProblem) throw new Error(materialProblem);
    const cited = result.citedInputIds ?? [];
    const lookup = reviewLookupEvidence(store, attempt.id, cited);
    const citationProblem = reviewEvidenceProblem(store.dataRoot, issued.writer.inputs, cited.filter(id => !id.startsWith('lookup:')));
    if (citationProblem || lookup.problem || new Set(cited).size !== cited.length ||
        !isDeepStrictEqual(cited, decision.citedInputIds) || lookup.digest !== decision.lookupSha256)
        throw new Error(citationProblem || lookup.problem || 'The original review citations changed');
    if (result.outcome !== 'blocked' || result.paidRuns !== 0 || !githubRepairEligible(job, result, true) ||
        !savedPrerequisiteFindingsResolved(job, 'review', result) ||
        decision.observed?.githubSha256 !== issued.githubSha256 || decision.observed.humanSha256 !== issued.humanSha256 ||
        deliveryInputSha256(store, job.key) !== issued.humanSha256 ||
        checkoutIdentity(job.worktree) !== issued.writer.candidate.checkoutSha256)
        throw new Error('The original review scope, instructions, candidate or paid-run count is ineligible');
    const evidence = reviewRepairEvidence(store, job, attempt, issued, result);
    if (!evidence.assigned) throw new Error('The original refusal does not identify an issued input outside the old evidence roots');
    verifyQuotaWriterReview(store, job, result, job.steps[issued.writer.step], reviewer, claim);
    if (result.approach) {
        assertRecoveredImplementationApproach(job, result.approach);
        recordJobApproach(structuredClone(job), result.approach, 'lead', unresolvedWorkerFailure(store.state.workLog, job), handsOff(store), result);
    }
    return { attempt, issued, result, identity: digest({ attempt, claim, reviewer, proof, job: {
        id: job.id, stage: job.stage, status: job.status, checkout: issued.writer.candidate, steps: job.steps, approach: job.approach,
        stoppedCard: job.stoppedCard, boardUpdates: job.boardUpdates, prerequisites: job.prerequisites, savedPrerequisite: job.savedPrerequisiteHandoff,
    } }) };
}
