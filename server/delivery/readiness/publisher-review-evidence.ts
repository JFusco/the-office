import { projectPolicy } from '../../office/project-policy';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { publisherWait } from './publisher-wait';

type ReviewStart = {
    base: { sha: string };
    head: { sha: string };
    publisherTarget?: { tip: string; merge: string };
};

/** Give Lead the same live coverage check used at merge. This observation cannot satisfy the later preflight. */
export async function publisherReviewEvidence(delivery: GitHubDelivery, start: ReviewStart) {
    if (!start.publisherTarget) return '';
    const { project, clock } = delivery.store;
    const mode = projectPolicy(project).npmPublisher;
    const { tip, merge } = start.publisherTarget;
    const comparison = `Review against live target ${tip} and GitHub test merge ${merge}. ` +
        `The recorded PR base ${start.base.sha} is historical. The Office verified the merge parents as the live target and candidate ${start.head.sha}. `;
    const unknown = comparison + 'The Office could not confirm release coverage for the live target. Keep this finding open. ';
    if (!mode) return unknown;
    try {
        const waiting = await publisherWait(project, tip, path => delivery.api(path), () => clock.now(), mode);
        if (waiting !== undefined) return unknown;
    } catch { return unknown; }
    return comparison + `Office publisher check at ${clock.now().toISOString()} passed release coverage for ${tip} using ${mode}. ` +
        'This fresh check uses the live target in place of the historical PR base. Assess any prior target mismatch against this evidence. ' +
        'All other findings and gates still apply. The harness repeats coverage verification before merge. ';
}
