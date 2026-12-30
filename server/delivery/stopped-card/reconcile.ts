import { linkRepairPending } from '../repairs/bot-redo/link-wait';
import { readAttemptedStop } from './read-attempted-stop';
import { CheckoutHold, currentCheckoutOwner } from '../candidate/checkout-ownership';
import { holdStoppedCard } from './checkout';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { validationOwnershipRefusal } from '../readiness/major-upgrades/validation-return';
import { restoreBlockedDecision } from '../recovery/board-block-disposition';
import { assertBoardAdmissionBinding, assertBoardContinuation, blockedBoardEpisodeId, completedBoardContinuation } from '../recovery/board-block-history';
import { hasRecoveredReviewCardReturn, recoveredReviewCardId, verifyRecoveredReviewCardReturn } from '../recovery/technical-review/card-return';
import { stopReason } from '../pipeline/stop-reason';
import { blockedOwnerRefusal, proveBlockedBoard } from '../recovery/board-block-proof';
import type { BoardPreflightOwnership } from '../recovery/board-preflight-provider';
import { priorMove, retirePreparedLinkMove } from './board-write';
import { assertMayMutate } from '../harness/guards';
import { requireDeliveryAuthority, resolveDeliveryWork } from '../harness/delivery-authority';
import { currentAssignment } from '../../workers/assignment-context';
import { holdReason } from '../../office/project-holds';
import { restoredLinkCard, stoppedAt, stoppedCardEligible } from './eligible';
import { moveStoppedCard } from './move';
import { releaseAttestedStoppedCard } from './attested-card-readback';
import { commentOnStop, dispatchedStopCommentTarget } from './comment';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { HarnessRequest, TicketJob } from '../../../src/shared';
/** Reconcile a move already sent even when the job resumed while its receipt was outstanding. */
export async function reconcileStoppedCard(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest, ownership?: BoardPreflightOwnership, currentOwner?: () => Awaited<ReturnType<BoardPreflightOwnership>>) {
    const { store, execute } = delivery, card = job.stoppedCard;
    if (!card || card.phase === 'released') return;
    if (protectedAlertOriginal(store, job)) return;
    const head = job.head;
    const owner = currentCheckoutOwner(delivery, job.key, job.id);
    const guard = () => {
        assertMayMutate(store, delivery.jobs, job, head);
        if (protectedAlertOriginal(store,job) || store.state.draining || job.parked || job.stoppedCard !== card || store.project.repository !== card.repository || job.pr && holdReason(store.project, `GH-${job.pr}`))
            throw new Error('Stopped delivery card ownership changed');
        const claim = currentAssignment()?.claim;
        const subject = claim && resolveDeliveryWork(store, claim.work);
        if (subject?.kind !== 'job' || subject.job !== job || subject.request !== request)
            throw new Error('The stopped card requires its own delivery claim');
        requireDeliveryAuthority(store, job, { request, stoppedCard: card.id });
    };
    if (linkRepairPending(store.state, job, store.clock.now())) {
        guard();
        return readAttemptedStop(store, execute, job, guard);
    }
    if (await releaseAttestedStoppedCard(delivery, job, guard)) return;
    const continuation = job.baseBoardPreflight?.blockedContinuation, admitted = completedBoardContinuation(store, job);
    if (continuation && !job.baseBoardPreflight?.acceptedHead && !continuation.writerClaim && job.stage === 'update-base' &&
        continuation.episode !== card.id) throw new Error('The pending continuation no longer matches the original stopped-card episode');
    const refusal = admitted?.boardBlockRefusal ?? (continuation?.episode === card.id ? continuation.refusal : undefined);
    if (refusal || admitted?.boardBlockWriterClaim || continuation?.episode === card.id && continuation.writerClaim) {
        if (refusal) restoreBlockedDecision(store, job, refusal, 'claim');
        if (card.phase !== 'commented' || !priorMove(store, job, card, true)?.dispatchedAt) return;
        guard();
        // A spent episode can only read its previously dispatched return.
        await moveStoppedCard(store, execute, job, card, true, guard, () => false);
        guard();
        if (!admitted || completedBoardContinuation(store, job) !== admitted)
            throw new Error('The spent return needs its original completed admission');
        assertBoardAdmissionBinding(store, job, admitted);
        const occupied = blockedOwnerRefusal(store, job, currentOwner?.());
        if (occupied) throw new Error(occupied);
        card.phase = 'released';
        store.save();
        return;
    }
    const shouldBlock = () => card.stop === stoppedAt(job) && !restoredLinkCard(store, job, card) && stoppedCardEligible(store, job);
    guard();
    if (card.phase === 'pending') {
        retirePreparedLinkMove(store, job, card);
        // No lane saved, no move sent and no person's move recorded: drop it rather than release it, so a later
        // schedule can admit this stop again. A released card would suppress that admission for good.
        if (!card.route && !card.humanMoved && !priorMove(store, job, card, false) && !shouldBlock()) {
            delete job.stoppedCard;
            store.save();
            return;
        }
        const moved = await moveStoppedCard(store, execute, job, card, false, guard, shouldBlock, undefined, undefined, owner);
        guard();
        card.phase = moved ? 'moved' : 'released';
        store.save();
    }
    if (card.phase === 'moved') {
        const target = dispatchedStopCommentTarget(store, job, card);
        if (target) {
            if (!await readAttemptedStop(store, execute, job, guard))
                throw new Error(`github-issue-comment for ${target} is unverified after read-back; it will not be resent`);
        } else {
            const commented = await commentOnStop(store, execute, job, card, guard, owner);
            guard();
            // A protected handoff keeps the verified move and releases the local episode without posting.
            card.phase = commented ? 'commented' : 'released';
            store.save();
        }
    }
    if (card.phase === 'commented' && (!['blocked', 'interrupted'].includes(job.status) || priorMove(store, job, card, true)?.dispatchedAt)) {
        const saved = job.baseBoardPreflight?.blockedContinuation;
        const recoveredCard = recoveredReviewCardId(store, job);
        if (recoveredCard && recoveredCard !== card.id && !hasRecoveredReviewCardReturn(store, job, recoveredCard))
            throw new Error('The original technical-review card return has no verified Effect receipt');
        const automatic = job.stage === 'validate' && card.validation;
        if (!priorMove(store, job, card, true)?.dispatchedAt) {
            const refusal = automatic && validationOwnershipRefusal(store, job);
            if (refusal) throw Error(refusal);
            assertBoardContinuation(store, job);
        }
        const required = saved?.episode === card.id && !saved.refusal;
        const verify = async () => {
            if (!ownership) throw new Error('Fresh original-issue ownership is required for the stopped-card return');
            await proveBlockedBoard(delivery, job, 'returning', ownership, guard);
        };
        const claimReturn = () => {
            try {
                if (!admitted || assertBoardContinuation(store, job) !== admitted)
                    return 'The original admission changed before the stopped-card return';
            } catch (error) { return String(error); }
            return blockedOwnerRefusal(store, job, currentOwner?.());
        };
        const claimFreshReturn = () => (automatic ? validationOwnershipRefusal(store, job) : undefined) ??
            (required ? claimReturn() : undefined);
        const moved = await moveStoppedCard(store, execute, job, card, true, guard, shouldBlock,
            required ? verify : undefined, required || automatic ? claimFreshReturn : undefined, owner);
        if (card.validation && job.stage === 'validate' && !moved) {
            guard();
            card.humanMoved = true;
            delete card.validation;
            job.status = 'blocked';
            job.detail = 'Validation requires operator review after a change to the original Block lane.';
            store.save();
            return;
        }
        if (recoveredCard === card.id) {
            if (!moved) throw new Error('The original technical-review stopped card could not be returned');
            await verifyRecoveredReviewCardReturn(store, execute, job, card);
        }
        if (required) {
            if (!moved || !ownership) throw new Error('The original issue card could not be returned');
            await proveBlockedBoard(delivery, job, 'returned', ownership, guard);
        }
        guard();
        if (admitted || required) {
            const refusal = claimReturn();
            if (refusal) throw new Error(refusal);
        }
        card.phase = 'released';
        store.save();
    }
}

export async function runStoppedCardRequest(delivery: GitHubDelivery, request: HarnessRequest, ownership?: BoardPreflightOwnership, currentOwner?: () => Awaited<ReturnType<BoardPreflightOwnership>>) {
    const job = delivery.jobs.find(j => j.key === request.key && j.stoppedCard?.id === request.head);
    if (!job) return;
    const { store } = delivery, card = job.stoppedCard, proof = job.baseBoardPreflight;
    const saved = proof?.blockedContinuation, admitted = completedBoardContinuation(store, job);
    const episode = admitted?.boardPreflightId ?? blockedBoardEpisodeId(job);
    try { await reconcileStoppedCard(delivery, job, request, ownership, currentOwner); }
    catch (error) {
        if (error instanceof CheckoutHold && card && job.stoppedCard === card) {
            holdStoppedCard(store, job, error);
            return;
        }
        const claim = currentAssignment()?.claim;
        const subject = claim && resolveDeliveryWork(store, claim.work);
        if (protectedAlertOriginal(store, job) || !episode || job.status !== 'queued' || !card || card.phase !== 'commented' || job.stoppedCard !== card ||
            job.baseBoardPreflight !== proof || proof?.blockedContinuation !== saved || saved?.writerClaim || admitted?.boardBlockWriterClaim ||
            episode !== (completedBoardContinuation(store, job)?.boardPreflightId ?? blockedBoardEpisodeId(job)) || job.head !== (proof?.head ?? admitted?.head) ||
            subject?.kind !== 'job' || subject.job !== job || subject.request !== request || request.status !== 'working' ||
            claim?.stage !== 'reconcile-stopped-card' || !store.activeClaims().some(c => c.id === claim.id && c.status === 'running')) throw error;
        const reason = String(error);
        if (!restoreBlockedDecision(store, job, reason, 'claim') && (saved || admitted))
            store.transition('board-continuation-refused', reason, () => {
                if (saved) saved.refusal ??= reason;
                if (admitted) admitted.boardBlockRefusal ??= reason;
                job.status = 'blocked';
                job.detail = reason;
                job.stop ??= stopReason(error, store.state.paused, store.clock.now());
            }, 'pm', job.key);
        throw error;
    }
}
