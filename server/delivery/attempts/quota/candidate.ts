import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { remoteRefs } from '../../publication/marker-publication';
import { readUnpublishedCheckout } from '../../publication/unpublished-candidate';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import type { quotaLinkedPR } from './linked-pr';

/** Existing local and published evidence must agree on the stopped writer's candidate. */
export async function readQuotaCandidate(delivery: GitHubDelivery, job: TicketJob, linked: Awaited<ReturnType<typeof quotaLinkedPR>>) {
    const {store,execute} = delivery, candidate = {head:job.head || job.candidateBase!,branch:job.branch,worktree:job.worktree};
    if (!job.pr && (job.stage !== 'implement' || job.existingPR)) throw new Error('The original unpublished implementation is required');
    if (job.pr && linked?.pr !== job.pr) throw new Error('Published PR no longer matches the interrupted job');
    if (job.pr || linked?.branch === candidate.branch) {
        await verifyRepairCandidate(store.project,candidate,execute);
        const refs = await remoteRefs(execute,candidate,store.project.target);
        if (linked?.branch !== candidate.branch || linked.head !== candidate.head || refs.candidate !== candidate.head || !refs.target)
            throw new Error('Published candidate or target is missing or changed');
    } else {
        await readUnpublishedCheckout(store,execute,job,candidate);
    }
    return candidate;
}
