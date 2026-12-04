import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { currentAssignment } from '../../../workers/assignment-context';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { assertReviewCheckoutStatus, observeReviewCheckout } from '../../pipeline/technical-review/checkout';
import { safeReviewHistory } from '../../pipeline/technical-review/history';
import { readReviewAttempt, recordReviewRecovery } from '../../pipeline/technical-review/receipt-store';
import { reviewRepairEvidence } from '../../pipeline/technical-review/repair-evidence';
import { samePublication, unpublishedCandidate } from '../../publication/unpublished-candidate';
import { prepareSourceRepair } from '../../repairs/queue-repairs';
import { requireSavedPrerequisites } from '../implementation/saved-prerequisite-handoff';
import { savedReviewRepairCandidate } from './candidate';
import { technicalReviewRecoveryClaim } from './claim';
import { reviewRecoveryInstructions } from './instructions';
import { reviewStopReceipts } from './stopped-card';

export function completedTechnicalReviewRecovery(store: Store, key: string, head: string) {
    const state = store.state.coordination, attempt = readReviewAttempt(store.db, store.project.id, head);
    if (!attempt?.recovery) return;
    const { recovery } = attempt;
    const job = state?.jobs?.find(item => item.id === attempt.job);
    if (job?.key !== key || recovery.attemptId !== attempt.id || recovery.resultSha256 !== attempt.completion?.resultSha256)
        throw new Error('The completed technical review recovery has a conflicting original binding');
    const requests = state?.requests?.filter(item => item.id === recovery.requestId) ?? [];
    const request = requests[0];
    if (requests.length !== 1 || request.status !== 'completed' || request.action !== 'reconcile-review' ||
        request.head !== head || request.key !== key || request.lane !== 'delivery')
        throw new Error('The saved technical review recovery has no matching completed request');
    return request;
}

/** Consume the original saved review verdict once, under the existing reconciliation request. */
export async function reconcileTechnicalReviewRepair(delivery: GitHubDelivery, job: TicketJob, head: string) {
    const { store } = delivery;
    const requests = store.state.coordination?.requests?.filter(item => item.id === currentAssignment()?.claim.work.id) ?? [];
    const request = requests[0];
    if (requests.length !== 1 || request.head !== head)
        throw new Error('The original technical-review attempt requires its exact scheduler request');
    const claim = technicalReviewRecoveryClaim(store, job, request);
    const selected = savedReviewRepairCandidate(store, job, head);
    if (!selected) throw new Error('The exact latest historical technical review refusal is required');
    const { issued, result } = selected, candidate = issued.writer.candidate;
    const effects = digest(reviewStopReceipts(store, job) ?? null);
    const bridge = delivery.sessionBridge;
    const assertOwner = () => {
        const owner = bridge?.forProject(store, job.key, request.id);
        if (!owner?.fresh || !owner.complete || owner.ownership.status !== 'clear')
            throw new Error('Current candidate session ownership is unavailable or contested');
    };
    const guard = () => {
        const currentClaim = technicalReviewRecoveryClaim(store, job, request);
        const current = savedReviewRepairCandidate(store, job, head);
        if (!isDeepStrictEqual(currentClaim, claim) || !current || current.identity !== selected.identity ||
            digest(reviewStopReceipts(store, job) ?? null) !== effects)
            throw new Error('The original review repair identity, claim or stop receipts changed');
        assertOwner();
        return current.attempt;
    };

    await bridge?.refresh();
    guard();
    const publication = await unpublishedCandidate(store, delivery.execute, job, candidate);
    if ((await observeReviewCheckout(delivery, candidate)).checkoutSha256 !== candidate.checkoutSha256)
        throw new Error('The original review checkout changed');
    if (!await requireSavedPrerequisites(delivery, job, false)) throw new Error('Saved prerequisites remain unsatisfied');
    const previousScope = await reviewRecoveryInstructions(delivery, job, issued);
    const prepared = await prepareSourceRepair(delivery, job, structuredClone(result), resolve(store.dataRoot, 'ticket-work', job.id), {
        ownsJob: () => !!guard(),
        verifyEvidence: () => { reviewRepairEvidence(store, job, selected.attempt, issued, result); },
    });
    if (!prepared.apply) throw new Error(prepared.reason);
    samePublication(publication, await unpublishedCandidate(store, delivery.execute, job, candidate), 'during saved review recovery');
    if (!await requireSavedPrerequisites(delivery, job, false)) throw new Error('Saved prerequisites changed during review recovery');
    if (!isDeepStrictEqual(await reviewRecoveryInstructions(delivery, job, issued), previousScope))
        throw new Error('The issue, comments or review inputs changed during recovery');
    await bridge?.refresh();
    await assertReviewCheckoutStatus(delivery, candidate);

    store.transaction(() => {
        const original = guard(), at = store.clock.now().toISOString();
        recordReviewRecovery(store.db, original, { version: 1, at, requestId: request.id,
            claimId: claim.id, attemptId: original.id, resultSha256: original.completion!.resultSha256,
            stoppedCardId: job.stoppedCard?.id });
        const { evidence } = reviewRepairEvidence(store, job, original, issued, result);
        job.steps.push({ stage: 'review', workerId: original.id, result: safeReviewHistory({ ...result, evidence }) });
        prepared.apply();
        job.updatedAt = at;
        job.stageEnqueuedAt = at;
        request.status = 'completed';
        request.detail = `Saved review ${original.id} reconciled. ${job.detail}`;
        store.save();
    });
}
