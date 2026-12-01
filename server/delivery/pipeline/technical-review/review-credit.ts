import type { StageResult, TicketJob } from '../../../../src/shared';

function laterRepairStep(job: TicketJob) {
    const writer = job.technicalReviewWriter;
    if (!writer) return -1;
    for (let index = job.steps.length - 1; index > writer.step; index--) {
        const { stage, result } = job.steps[index];
        if (stage === 'update-base' && result.outcome === 'passed' && result.commit === job.head) return index;
    }
    return -1;
}

export function usesTechnicalReviewCredit(job: TicketJob) {
    return job.technicalReviewWriter?.candidate.head === job.head && laterRepairStep(job) === -1;
}

export function creditedTechnicalReview(job: TicketJob): StageResult | undefined {
    const writer = job.technicalReviewWriter;
    if (!writer || !usesTechnicalReviewCredit(job))
        return job.steps.slice(laterRepairStep(job) + 1).filter(step => step.stage === 'review').at(-1)?.result;
    const credit = job.technicalReviewCredit;
    if (!credit || credit.writerSha256 !== writer.resultSha256) return;
    const step = job.steps[credit.step];
    if (step?.stage === 'review' && step.workerId === credit.attempt && step.result.commit === job.head) return step.result;
}
