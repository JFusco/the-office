import { isDeepStrictEqual } from 'node:util';
import { currentAssignment } from '../../../workers/assignment-context';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../../harness/delivery-authority';
import { draftHandoff, clearHandoffOwner, type HandoffOwner } from './draft-handoff';
import { recordDraftCommentOmission } from '../../publication/link-draft-issue';
import { readDraftHandoff } from './read-draft-handoff';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';

/** No draft replay. The scheduler's usual card return, preparation and independent readiness checks still apply. */
export async function reconcileDraftHandoff(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest, ownership: () => Promise<HandoffOwner>) {
    const { store } = delivery;
    const assignment = currentAssignment(), claim = structuredClone(assignment?.claim);
    const expected = structuredClone({ job, request, project: store.project });
    const guard = (view: HandoffOwner) => {
        const subject = claim && resolveDeliveryWork(store, claim.work);
        if (!clearHandoffOwner(store, job.key, view))
            throw Error('Draft recovery requires clear ownership');
        if (!claim || assignment?.lane !== 'delivery' || claim.lane !== 'delivery' || claim.stage !== 'reconcile-preparation' ||
            claim.status !== 'running' || !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) ||
            subject?.kind !== 'job' || subject.job !== job || subject.request !== request ||
            request.status !== 'working' || request.action !== claim.stage || request.lane !== claim.lane ||
            !isDeepStrictEqual({ job, request, project: store.project }, expected) || !request.head ||
            draftHandoff(store, job)?.episode !== request.head || !assessDeliveryEligibility(store, job).eligible)
            throw Error('Draft recovery no longer matches the original stop');
        return claim;
    };
    guard(await ownership());
    await readDraftHandoff(delivery, job);
    const view = await ownership();
    store.transaction(() => {
        const original = guard(view);
        recordDraftCommentOmission(store, job, original, request.head);
        store.ticket(job.key).prId = job.pr;
        job.stage = 'prepare-pr';
        job.status = 'queued';
        delete job.reviewContext;
        delete job.reviewInputSha256;
        job.detail = `Verified PR #${job.pr} at ${job.head} and its native issue link. Skipped the draft comment because earlier claims lack proof. Preparation and independent readiness review remain required.`;
        request.status = 'completed';
        request.detail = job.detail;
        store.emit('draft-comment-omitted', job.detail, 'lead', job.key);
    });
}
