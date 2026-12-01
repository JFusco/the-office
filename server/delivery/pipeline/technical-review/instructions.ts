import { deliveryHumanInputs, deliveryInputSha256 } from '../../../github/github-context';
import { readGitHubValidationIssue } from '../../recovery/validation/validation-provider-context';
import { digest } from '../../../store/readback-evidence';
import type { GitHubDelivery } from '../github-delivery';
import { compactSteps } from '../step-history';
import type { TicketJob } from '../../../../src/shared';
import type { WriterHandoff } from './assignment';

export async function reviewInstructionsSnapshot(delivery: GitHubDelivery, job: TicketJob) {
    const first = await readGitHubValidationIssue(delivery, job.key);
    const source = await readGitHubValidationIssue(delivery, job.key);
    const githubSha256 = digest(source);
    if (digest(first) !== githubSha256) throw new Error('GitHub instructions changed during read-back');
    return { source, githubSha256, githubObservedAt: delivery.store.clock.now().toISOString(),
        human: deliveryHumanInputs(delivery.store, job.key), humanSha256: deliveryInputSha256(delivery.store, job.key) };
}

export type ReviewInstructionsSnapshot = Awaited<ReturnType<typeof reviewInstructionsSnapshot>>;

/** Review history carries the original attribution and uses the same bytes the assignment references. */
export function suppliedReviewHistory(job: TicketJob, writer: WriterHandoff) {
    return compactSteps(job).map((step, stepIndex) => {
        if (!('evidence' in step.result) || !step.result.evidence) return step;
        return { ...step, result: { ...step.result, evidence: step.result.evidence.map((item, index) => ({
            ...item, path: stepIndex === writer.step ? writer.inputs[index]?.artifact?.path ?? '' : '',
        })) } };
    });
}
