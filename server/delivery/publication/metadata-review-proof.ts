import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';
import type { TicketJob } from '../../../src/shared';

/** The persisted independent review and its matching saved step for this repair's exact head. */
export function savedMetadataReview(job: TicketJob, repair: PRMetadataRepair): PRMetadataRepair['review'] {
    const { review, reviewedAfterStep, publishedAfterStep } = repair;
    if (repair.phase !== 'done' || !review?.workerId || !review.claimId || !review.resultPath ||
        !/^[a-f0-9]{64}$/.test(review.resultSha256) || reviewedAfterStep === undefined || publishedAfterStep === undefined ||
        !Number.isSafeInteger(reviewedAfterStep) || !Number.isSafeInteger(publishedAfterStep) ||
        publishedAfterStep < 0 || reviewedAfterStep < publishedAfterStep)
        return undefined;
    const step = job.steps[reviewedAfterStep];
    if (step?.stage === 'lead-pr' && step.workerId === review.workerId && step.nativeResultSha256 === review.resultSha256 &&
        step.result.outcome === 'passed' && step.result.commit === repair.binding.head && step.result.prId === repair.binding.pr &&
        repair.binding.findingIds.every(id => step.result.findings.some(finding => finding.id === id && finding.status === 'verified')))
        return review;
}
