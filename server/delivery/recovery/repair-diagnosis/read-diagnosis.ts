import { isDeepStrictEqual } from 'node:util';
import { projectPolicy } from '../../../office/project-policy';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { digest } from '../../../store/readback-evidence';
import { currentAssignment } from '../../../workers/assignment-context';
import { deliveryHumanInputs, deliveryInputSha256 } from '../../../github/github-context';
import { unsettledFor } from '../../attempts/draft-retry';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { assertUnpublishedEffects } from '../../publication/unpublished-candidate';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { repairFindingIds, revisedRepair } from '../../repairs/delivery-repairs';
import { originalReview } from './original-review';
import type { Store } from '../../../store/store';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';

export const diagnosisStop = 'Error: Revised approach identity, human input or diagnostic evidence is unverified';

/** Capture the historical refusal and current evidence separately. Historical jobs did not save an input digest. */
export function readDiagnosis(store: Store, job: TicketJob, request: HarnessRequest) {
    const cycle = job.repairCycle, policy = projectPolicy(store.project);
    const assignment = currentAssignment()?.claim;
    if (!assignment || assignment.work.kind !== 'reconciliation' || assignment.work.id !== request.id ||
        assignment.work.projectId !== store.project.id || request.status !== 'working' || request.action !== 'reconcile-review' ||
        request.key !== job.key || !store.activeClaims().some(c => c.id === assignment.id && c.status === 'running' && c.lane === 'delivery') ||
        store.state.coordination?.requests?.find(r => r.id === request.id) !== request ||
        store.state.coordination.jobs?.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        !assessDeliveryEligibility(store, job).eligible)
        throw new Error('The eligible original delivery and current reconciliation claim are required');
    if (!policy.handsOff || job.stage !== 'review' || job.status !== 'blocked' || job.detail !== diagnosisStop ||
        job.stop?.kind !== 'unclassified' || !job.stop.at || job.pr !== 0 || job.prUrl || job.existingPR ||
        job.mergeIntentId || job.mergeAttempt || job.mergeApprovalRequired || job.featureBinding || job.prerequisites?.length ||
        !cycle || !cycle.diagnosisAttempted || cycle.approachRevision || cycle.phase !== 'diagnosis' || cycle.owner !== 'developer' ||
        cycle.sourceStage !== 'review' || cycle.sourceHead !== job.head || !cycle.diagnosisRequestId || cycle.publishedHead ||
        !job.candidateBase || job.stoppedCard?.humanMoved || job.boardUpdates?.some(b => b.status !== 'verified') ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('The original unpublished diagnosis is held or has unsettled work');
    assertUnpublishedEffects(store, job);
    const index = job.steps.length - 1, diagnosis = job.steps[index], review = job.steps[index - 1];
    if (diagnosis?.stage !== 'repair-diagnosis' || review?.stage !== 'review')
        throw new Error('The preceding independent review and refused diagnosis are required');
    const work = (store.state.workLog || []).filter(w => w.requestId === job.id && w.stage === 'github-review')
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt));
    const original = work.at(-1), preceding = work.at(-2);
    if (!original || original.id !== request.head || !preceding || original.sessionId === preceding.sessionId ||
        original.claimId === preceding.claimId || !preceding.endedAt || preceding.endedAt > original.startedAt)
        throw new Error('The requested diagnosis and preceding independent review must be distinct');
    const originalProof = originalReview(store, job, original, index);
    const reviewProof = originalReview(store, job, preceding, index - 1);
    const result = diagnosis.result, selected = repairFindingIds(result, true);
    const fixes = [...cycle.pendingFindingIds].sort();
    const inventory = (stage: typeof result) => stage.findings.map(f => [f.id, f.status]).sort(([a], [b]) => a.localeCompare(b));
    if (!selected || repairFindingIds(result) || !isDeepStrictEqual([...selected].sort(), fixes) ||
        !isDeepStrictEqual(repairFindingIds(review.result, true)?.sort(), fixes) ||
        new Set(result.findings.map(f => f.id)).size !== result.findings.length ||
        !isDeepStrictEqual(inventory(review.result), inventory(result)) ||
        !isDeepStrictEqual(job.approach, result.approach))
        throw new Error('The original policy mismatch, selected fixes or carried findings changed');
    const revised = revisedRepair(cycle, result, true);
    if (revised?.phase !== 'repair') throw new Error('The original bounded revised approach is ineligible');
    const human = deliveryHumanInputs(store, job.key), input = deliveryInputSha256(store, job.key);
    const packet = { project: store.project.id, repository: store.project.repository, job: job.id, key: job.key,
        admission: job.admission, stop: job.stop, card: job.stoppedCard, policy, cycle, steps: digest(job.steps),
        head: job.head, branch: job.branch, target: store.project.target, base: job.candidateBase, worktree: job.worktree,
        originalProof, reviewProof, human, input, result };
    return { packet, digest: digest(packet), revised };
}
