import { activeEffectId } from '../harness/effect';
import type { StageResult, TicketJob } from '../../../src/shared';
import { deliveryInputSha256 } from '../../github/github-context';
import { moveLane } from '../board/move-lane';
import { assertDeliveryMayMutate } from '../harness/guards';
import { handsOff } from '../harness/scope';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { readIssuedReview } from '../pipeline/technical-review/completion';
import { reviewInstructionsSnapshot } from '../pipeline/technical-review/instructions';
import { readReviewAttempt } from '../pipeline/technical-review/receipt-store';
import { decisionMarker } from './decision-marker';
import { effectiveParkPickup } from './card-resume-route';
import { needsDecision } from './needs-decision';
import { parkCommentAuthor, parkCommentBody, parkCommentKey, settleParkComment } from './park-comment';
import { parkIntents, parkLaneOperation } from './park-writes';
import { reviewParkInstruction, reviewParkSuperseded } from './technical-review-park-words';

class StaleTechnicalReviewPark extends Error {}

export function admitTechnicalReviewPark(delivery: GitHubDelivery, job: TicketJob, verdict: StageResult, attempt: string): boolean {
    const { store } = delivery;
    if (!handsOff(store) || !needsDecision(verdict, job)) return false;
    const pickup = effectiveParkPickup(store);
    if (!pickup.status) return false;
    const reason = `The independent technical review requires a decision about ${verdict.resolution?.kind.replaceAll('-', ' ')}.`;
    job.parked = { stage: 'review', reason, instruction: reviewParkInstruction(pickup),
        marker: decisionMarker(job), at: store.clock.now().toISOString(), published: false, release: verdict.resolution?.release ?? undefined,
        technicalReview: { attempt, step: job.steps.length - 1, head: job.head, pickup: pickup.status, pickupEnabled: pickup.enabled } };
    job.status = 'queued';
    return true;
}

export async function publishTechnicalReviewPark(delivery: GitHubDelivery, job: TicketJob): Promise<boolean> {
    const { store, execute } = delivery, parked = job.parked, binding = parked?.technicalReview;
    if (!parked || !binding || parked.published) return false;
    const attempt = readReviewAttempt(store.db, store.project.id, binding.attempt);
    if (!attempt || attempt.job !== job.id || attempt.decision?.reason !== 'review-park-queued')
        throw new Error('The original technical review parking decision is unavailable');
    const issued = readIssuedReview(store.dataRoot, attempt);
    const guard = () => {
        assertDeliveryMayMutate(store, delivery.jobs, job, binding.head);
        if (!handsOff(store) || job.stage !== 'review' || job.parked !== parked || parked.marker !== decisionMarker(job) ||
            job.steps[binding.step]?.workerId !== binding.attempt)
            throw new Error('The technical review park changed');
    };
    const checkNewWrite = async () => {
        guard();
        const fresh = await reviewInstructionsSnapshot(delivery, job);
        // A binding saved before pickup was recorded on it compares the lane alone.
        const pickup = effectiveParkPickup(store);
        if (issued.githubSha256 !== fresh.githubSha256 || issued.humanSha256 !== deliveryInputSha256(store, job.key) ||
            binding.pickup !== pickup.status || binding.pickupEnabled !== undefined && binding.pickupEnabled !== pickup.enabled)
            throw new StaleTechnicalReviewPark('The technical review park instructions or pickup lane changed');
        guard();
    };
    guard();
    const commentKey = `harness:${job.id}:${parkCommentKey(job)}`;
    const commentWasDispatched = () => {
        const prior = store.getEffect(activeEffectId(store, commentKey));
        return !!prior?.dispatchedAt || prior?.status === 'verified';
    };
    const dispatchedLaneWrites = () => parkIntents(store, job).filter(effect =>
        effect.operation === 'github-project-status' &&
        (effect.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(effect.status)));
    try {
        if (!binding.blockVerified) {
            if (!dispatchedLaneWrites().length) await checkNewWrite();
            try {
                await moveLane(store, execute, job, 'Block', guard, 0, { ...parkLaneOperation(job), beforeCardWrite: checkNewWrite });
            } catch (error) {
                // A human lane can change during the board reads, before the write guard is reached.
                if (!(error instanceof StaleTechnicalReviewPark) && !dispatchedLaneWrites().length) await checkNewWrite();
                throw error;
            }
            store.transaction(() => { guard(); binding.blockVerified = true; });
        }
        if (!commentWasDispatched()) await checkNewWrite();
        const comment = { issue: Number(job.key.slice(3)), marker: parked.marker!, body: parkCommentBody(parked), author: parkCommentAuthor(store, job) };
        await settleParkComment(store, execute, job, comment, { payload: { ...comment }, guard: checkNewWrite, post: true });
    } catch (error) {
        if (!(error instanceof StaleTechnicalReviewPark)) throw error;
        store.transaction(() => {
            guard();
            const unreadLane = dispatchedLaneWrites().some(effect => effect.status !== 'verified');
            if (commentWasDispatched() || unreadLane) throw error;
            binding.supersededAt = store.clock.now().toISOString();
            job.status = 'blocked';
            job.detail = reviewParkSuperseded(effectiveParkPickup(store));
            store.emit('technical-review-park-superseded', `${job.key} · ${job.detail}`, 'pm', job.key);
        });
        return true;
    }
    store.transaction(() => {
        guard();
        parked.published = true;
        job.status = 'blocked';
        job.detail = parked.reason;
        store.emit('technical-review-parked', `${job.key} · Technical review decision published.`, 'pm', job.key);
    });
    return true;
}
