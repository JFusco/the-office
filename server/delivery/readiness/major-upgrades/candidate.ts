import { digest } from '../../../store/readback-evidence';
import { deliveryInputSha256 } from '../../../github/delivery-inputs';
import { majorBranch, majorTurn } from '../../intake/dependency-bots/major-lane';
import { adoptionFor } from '../../repairs/bot-redo/ledger';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { candidateProof } from './candidate-proof';

export function needsMajorReview(delivery: GitHubDelivery, job: TicketJob, pr?: any) {
    return majorBranch(job.branch) || majorBranch(pr?.head?.ref) ||
        !!delivery.store.state.coordination?.adoptions?.some(a => a.pr === job.pr && a.majorBranch) ||
        job.steps.some(step => step.major || step.supplementalQA);
}

/** A saved major never falls through to ordinary or green-only merge when the live identity changes. */
export function majorOwner(delivery: GitHubDelivery, job: TicketJob, pr: any, bot: string | null) {
    if (!needsMajorReview(delivery, job, pr)) return;
    const { store, jobs } = delivery, record = adoptionFor(store, job);
    if (bot !== 'pin-courier' || !record || record.bot !== bot || !majorBranch(record.majorBranch) ||
        record.majorBranch !== pr.head.ref || job.branch && job.branch !== record.majorBranch ||
        !majorTurn(store.state.coordination!.adoptions!, jobs, job.pr))
        throw Error('Major upgrade needs its original Pin Courier adoption and the previous verified closeout');
    return record;
}

export type Candidate = Awaited<ReturnType<typeof majorCandidate>>;

/** GitHub's historical pull base alone cannot prove what would land on the target now. */
export async function majorCandidate(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const { store } = delivery, { repository, target } = store.project;
    const { head, after, base, issue } = await candidateProof(delivery, job, pr);
    const owner = majorOwner(delivery, job, pr, 'pin-courier');
    if (!owner) throw Error('Major upgrade lost its adoption');
    const candidate = digest([repository, target, job.id, job.key, job.pr, owner.id, owner.majorBranch, head, base, after,
        issue.title, issue.body, pr.title, pr.body, deliveryInputSha256(store, job.key)]);
    return { candidate, base, after, head };
}
