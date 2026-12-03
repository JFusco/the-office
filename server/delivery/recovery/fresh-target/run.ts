import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { currentAssignment } from '../../../workers/assignment-context';
import { deliveryHumanHeld, requireDeliveryAuthority } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../published-target/retired-claim';
import { candidatePushes } from '../unsent-draft/admission';
import { publishCandidate } from '../../publication/publish-pr';
import { FreshTargetPRPending } from '../../publication/read-command';
import { EffectUncertainError } from '../../../store/effects';
import { draftProvenanceRead, freshReviewMoveId, harnessDraft, reconcileFreshReviewMove } from '../../publication/draft-stage';
import { nextJobStage } from '../../pipeline/approach';
import { freshTargetRunnable } from './stage';
import { preparedPush, reconcileFreshPush, verifiedFreshPush } from './push';
import { checkFreshTarget, verifyFreshTarget } from './verify';
import { freshWorker } from './worker';
import { validateFreshTarget } from './validate';

export async function runFreshTargetStage(delivery: GitHubDelivery, job: TicketJob) {
    const episode = job.freshTarget;
    if (!episode || episode.phase === 'complete') return false;
    if (!freshTargetRunnable(job)) return true;
    const { store, execute } = delivery, claim = currentAssignment()?.claim, phase = episode.phase;
    if (!claim || claim.lane !== 'delivery' || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.work.projectId !== store.project.id ||
        claim.stage !== job.stage || claim.status !== 'running' || !store.activeClaims().some(c => isDeepStrictEqual(c, claim)))
        throw new Error('The original delivery requires its current scheduled claim');
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const disposition = (owner: TicketJob) => [owner.status, owner.stage, owner.stop, owner.detail];
    const entered = structuredClone(disposition(job)), previousClaim = episode.currentClaim;
    let bound = false;
    try {
        const field = phase === 'writer' ? 'writerClaim' : phase === 'review' ? 'reviewClaim' : phase === 'validate' ? 'validationClaim' : 'publicationClaim';
        const first = !episode[field];
        store.transaction(() => {
            if (!first && episode[field] !== claim.id) retiredStageClaim(store, job, job.stage, episode[field]);
            if (!first && phase === 'validate') throw new Error('Spent validation needs original result read-back');
            if (episode.currentClaim && episode.currentClaim !== claim.id) retiredStageClaim(store, job, job.stage, episode.currentClaim);
            episode[field] ??= claim.id;
            episode.currentClaim = claim.id;
            if (phase === 'publish' && !episode.push) {
                if (!first || !episode.integrated || candidatePushes(store, job, episode.integrated).length)
                    throw new Error('Unexpected existing push before fresh publication');
                episode.push = { id: 'harness:' + job.id + ':push:' + episode.integrated, claim: episode.publicationClaim! };
            }
            requireDeliveryAuthority(store, job);
        });
        bound = true;
        if (phase === 'writer' || phase === 'review') {
            await freshWorker(delivery, job, claim.id, first);
        } else if (phase === 'validate') {
            await validateFreshTarget(delivery, job, claim.id);
        } else if (phase === 'publish') {
            if (!episode.push) throw new Error('The original push binding is missing');
            const sent = await reconcileFreshPush(store, execute, job);
            if (!sent) preparedPush(store, job);
            await verifyFreshTarget(delivery, job, episode.integrated, sent ? 'sent' : 'original', episode.push.id);
            await draftProvenanceRead(delivery, job, root);
            await publishCandidate(store, execute, delivery.jobs, job, root, delivery);
            const verified = verifiedFreshPush(store, job);
            await verifyFreshTarget(delivery, job, episode.integrated, 'published', episode.push.id);
            store.transaction(() => {
                requireDeliveryAuthority(store, job);
                checkFreshTarget(delivery, job, verified);
                if (verifiedFreshPush(store, job) !== verified) throw new Error('The original verified push changed');
                episode.verifiedPush = verified;
                episode.phase = 'return-card';
                delete episode.currentClaim;
                job.status = 'integrating-published';
                store.emit('fresh-target-published', 'Read back the existing PR and original conditional push. The stopped card may return.', 'pm', job.key);
            });
        } else if (phase === 'finish-draft') {
            verifiedFreshPush(store, job);
            const finalId = freshReviewMoveId(job);
            await reconcileFreshReviewMove(delivery, job);
            await verifyFreshTarget(delivery, job, job.head, 'published', finalId);
            const result = await harnessDraft(delivery, job, root);
            store.transaction(() => {
                requireDeliveryAuthority(store, job);
                job.steps.push({ stage: 'draft', result });
                episode.phase = 'complete';
                delete episode.currentClaim;
                job.stage = nextJobStage(job);
                job.status = 'queued';
                delete job.stop;
                job.detail = result.summary;
                store.emit('fresh-target-completed', result.summary, 'pm', job.key);
            });
        }
    } catch (error) {
        // Store transactions restore their prior snapshot on rollback. Resolve the current row again.
        const owner = delivery.jobs.find(j => j.id === job.id), saved = owner?.freshTarget;
        if (!owner || !saved || saved.id !== episode.id || saved.phase !== phase ||
            saved.currentClaim !== (bound ? claim.id : previousClaim) ||
            !isDeepStrictEqual(disposition(owner), entered) ||
            !store.activeClaims().some(current => isDeepStrictEqual(current, claim))) return true;
        store.transaction(() => {
            saved.failure = { phase, at: store.clock.now().toISOString(), reason: String(error) };
            const pending = (id: string) => {
                const effect = store.getEffect(id);
                return effect?.dispatchedAt && ['uncertain', 'dispatching'].includes(effect.status);
            };
            const readingPush = phase === 'publish' && saved.push && (pending(saved.push.id) || error instanceof FreshTargetPRPending);
            const finalId = phase === 'finish-draft' ? freshReviewMoveId(owner) : undefined;
            const finalMoveError = error instanceof EffectUncertainError && error.intentId === finalId ? error : undefined;
            const readingLane = finalId && pending(finalId) && !finalMoveError?.verificationReturnedFalse &&
                (finalMoveError || deliveryHumanHeld(store, owner) || store.state.paused || store.state.draining);
            if (!readingPush && !readingLane) {
                saved.phase = 'held';
                if (!saved.verifiedPush) {
                    owner.status = saved.originalStatus;
                    owner.stage = 'update-base';
                    owner.stop = structuredClone(saved.originalStop);
                    owner.detail = saved.originalDetail;
                }
            }
            delete saved.currentClaim;
            store.emit('fresh-target-held', String(error), 'pm', owner.key);
        });
    }
    return true;
}
