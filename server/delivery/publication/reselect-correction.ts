import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';
import type { TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { deliveryEffectsSettled } from '../recovery/delivery-effects-settled';
import { assertMetadataBinding } from './metadata-context';
import { savedMetadataAssessment } from './metadata-assessment';
import { savedMetadataReview } from './metadata-review-proof';

type Selection = NonNullable<PRMetadataRepair['correction']>;

/** The operator has inspected a new scope for the same text. Preparation and Lead must both read it again. */
export function reselectCorrection(delivery: GitHubDelivery, job: TicketJob, selection: Selection) {
    const { store } = delivery, repair = job.prMetadataRepair;
    const prior = repair?.correction, step = job.steps.length - 1, last = job.steps[step], context = job.reviewContext;
    if (!repair || !prior || job.status !== 'blocked' || job.stage !== 'lead-pr' ||
        job.detail !== 'Error: Corrected PR scope changed' || repair.origin !== 'lead-pr' || repair.original ||
        repair.binding.attestation || repair.binding.publishedPark || job.parked || job.mergeIntentId ||
        prior.jobId !== job.id || prior.repairId !== repair.id || selection.jobId !== job.id || selection.repairId !== repair.id ||
        selection.contentSha256 !== prior.contentSha256 || selection.scopeSha256 === prior.scopeSha256 ||
        repair.priorScopes?.some(s => s.selection.scopeSha256 === selection.scopeSha256) ||
        !context || context.head !== job.head || context.step !== step || context.target !== store.project.target ||
        last?.stage !== 'lead-pr' || last.result.outcome !== 'passed' || last.result.commit !== job.head ||
        last.result.prId !== job.pr || last.result.branch !== job.branch || last.result.worktree !== job.worktree ||
        !repair.binding.findingIds.every(id => last.result.findings.some(f => f.id === id && f.status === 'verified')) ||
        delivery.jobs.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        store.state.coordination?.requests?.some(q => q.key === job.key && ['queued','working'].includes(q.status)) ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id) ||
        store.getEffect('harness:' + job.id + ':pr-metadata:' + repair.id))
        throw Error('Only a corrected readiness assessment stopped on changed scope can be selected');
    assertMetadataBinding(delivery, job);
    const review = savedMetadataReview(job, repair), reviewed = repair.reviewedAfterStep;
    if (!review || reviewed === undefined || reviewed >= step || savedMetadataAssessment(delivery, job).outcome !== 'repair')
        throw Error('Original correction and completed independent review required');
    store.transaction(() => {
        (repair.priorScopes ??= []).push({ selection: prior, review, reviewedAfterStep: reviewed, context });
        repair.correction = selection;
        repair.phase = 'review';
        delete repair.review;
        delete repair.reviewedAfterStep;
        delete job.reviewContext;
        delete job.reviewInputSha256;
        delete job.lastPRFingerprint;
        delete job.stop;
        job.stage = 'prepare-pr';
        job.status = 'queued';
        job.detail = 'Verify the newly selected scope and unchanged PR text before another independent review.';
        store.emit('pr-correction-requested', job.detail, 'pm', job.key);
    });
}
