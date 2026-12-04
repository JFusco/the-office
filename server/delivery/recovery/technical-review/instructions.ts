import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { verifyReviewBytes } from '../../pipeline/technical-review/artifacts';
import type { TechnicalReviewAssignment } from '../../pipeline/technical-review/assignment';
import { reviewInstructionsSnapshot, type ReviewInstructionsSnapshot } from '../../pipeline/technical-review/instructions';
import { readReviewStopComment } from './stopped-card';

/** Revalidate the frozen review scope, accounting for the exact Office-owned stopped-card comment. */
export async function reviewRecoveryInstructions(delivery: GitHubDelivery, job: TicketJob, issued: TechnicalReviewAssignment) {
    const frozen = JSON.parse(verifyReviewBytes(delivery.store.dataRoot, issued.instructions).toString('utf8')) as ReviewInstructionsSnapshot;
    const current = await reviewInstructionsSnapshot(delivery, job);
    if (frozen.humanSha256 !== issued.humanSha256 || digest(frozen.human) !== issued.humanSha256 ||
        frozen.githubSha256 !== issued.githubSha256 || digest(frozen.source) !== issued.githubSha256 ||
        current.humanSha256 !== issued.humanSha256 || !isDeepStrictEqual(current.human, frozen.human))
        throw new Error('The original or current review instructions changed');

    const comment = job.stoppedCard ? await readReviewStopComment(delivery, job, current.source) : undefined;
    const comparable = comment === undefined ? current.source : {
        issue: { ...current.source.issue, updated_at: frozen.source.issue.updated_at },
        comments: current.source.comments.filter(item => item.id !== comment),
    };
    if (digest(comparable) !== issued.githubSha256)
        throw new Error('The GitHub issue or its comments changed after the original review');
    return { humanSha256: current.humanSha256, githubSha256: current.githubSha256, comment };
}
