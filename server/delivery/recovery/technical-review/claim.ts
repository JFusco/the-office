import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { currentAssignment } from '../../../workers/assignment-context';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../../harness/delivery-authority';

/** The recovery owns its request, independently of the retired technical-review claim. */
export function technicalReviewRecoveryClaim(store: Store, job: TicketJob, request: HarnessRequest) {
    const assignment = currentAssignment(), claim = assignment?.claim;
    const subject = claim && resolveDeliveryWork(store, claim.work);
    const ownership = assessDeliveryEligibility(store, job, { request });
    const allowedLegacy = !!job.savedPrerequisiteHandoff && ownership.blockers.every(blocker =>
        blocker === 'This workflow retains its existing native ownership checks');
    const working = store.state.coordination?.requests?.filter(item => item.key === job.key &&
        ['queued', 'working'].includes(item.status)) ?? [];
    if (!claim || assignment.lane !== 'delivery' || claim.lane !== 'delivery' || claim.status !== 'running' ||
        claim.stage !== request.action || claim.work.projectId !== store.project.id || claim.work.kind !== 'reconciliation' ||
        subject?.kind !== 'job' || subject.job !== job || subject.request !== request ||
        !store.activeClaims().some(saved => isDeepStrictEqual(saved, claim)) ||
        request.action !== 'reconcile-review' || request.key !== job.key || request.status !== 'working' || request.lane !== 'delivery' ||
        working.length !== 1 || working[0] !== request || (!ownership.eligible && !allowedLegacy))
        throw new Error('An exact working review recovery request with clear delivery ownership is required');
    return claim;
}
