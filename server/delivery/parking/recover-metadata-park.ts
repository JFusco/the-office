import { digest } from '../../store/readback-evidence';
import { readMetadataScope } from '../publication/metadata-provider';
import { deliveryEffectsSettled } from '../recovery/delivery-effects-settled';
import { assertMetadataBinding, bindMetadata, queueMetadataAssessment } from '../publication/metadata-context';
import { metadataWorkspace } from '../publication/metadata-workspace';
import { lintPRContent } from '../publication/pr-body';
import { historyBeforeWrite } from '../publication/description-continuity';
import { staleMetadataCompanions, staleOwnDescription } from '../publication/stale-own-description';
import { METADATA_FINDING } from '../publication/metadata-admission';
import { assertParkDecision, assertParkLocal, assertParkRoute } from './metadata-park-freshness';
import { assertDescriptionScope } from './reviewed-description';
import { metadataParkRecheck, publishedMetadataRecheckCurrent } from './metadata-park-recheck';
import { parkIntents, settleParkWrites, unreadStopWords } from './park-writes';
import { assertMetadataRecheckCardsCurrent, metadataReturnEffectIds, restoreMetadataRecheckCards } from './metadata-recheck-cards';
import { preparedParkWrites, retirePreparedParkWrites } from './release-metadata-park';
import { verifyPublishedMetadataComment } from './published-metadata-comment';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** A claimed Lead pass rechecks the old decision before returning cards or admitting the ordinary metadata assessment. */
export async function recoverMetadataPark(delivery: GitHubDelivery, job: TicketJob): Promise<boolean> {
    const { store } = delivery, park = job.parked!;
    if (!park.metadata) return false;
    const returns = metadataReturnEffectIds(store, job, park);
    const attemptedReturn = () => [...returns].some(id => !!store.getEffect(id)?.dispatchedAt);
    const saved = metadataParkRecheck(store, job);
    if (!saved || park.published && !publishedMetadataRecheckCurrent(job, park, store)) {
        if (park.published || attemptedReturn()) throw new Error('The exact metadata park recheck, review or human inputs changed');
        return false;
    }
    const local = () => {
        assertParkLocal(delivery, job, park, park.published);
        if (!metadataParkRecheck(store, job) || park.published && !publishedMetadataRecheckCurrent(job, park, store))
            throw new Error('The exact metadata park recheck, review or human inputs changed');
    };
    local();
    const unread = await settleParkWrites(store, delivery.execute, job);
    if (unread.length) throw new Error(unreadStopWords(unread));
    if (!park.published && parkIntents(store, job).some(intent => intent.operation === 'github-issue-comment' &&
        (intent.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(intent.status)))) {
        if (attemptedReturn()) throw new Error('The metadata park comment changed during its card return');
        return false;
    }
    const pr = await assertParkDecision(delivery, job, park), review = job.reviewContext;
    if (review?.baseSha && review.baseSha !== pr.base?.sha)
        throw new Error('The pull request target head changed since the saved metadata review');
    const record = bindMetadata(delivery, job, pr, [METADATA_FINDING], 'lead-pr');
    if (record.binding.beforeSha256 !== saved.binding.pr.contentSha256) throw new Error('The parked description digest changed');
    const stale = await staleOwnDescription(delivery, job, saved.companions, record, pr, park);
    if (!stale.stale) {
        if (park.published || attemptedReturn()) throw new Error(stale.reason);
        return false;
    }
    if (park.published && (review?.step !== saved.binding.step || !review.issueUpdatedAt))
        throw new Error('Published metadata park has no original review issue revision');
    const publishedPark = park.published ? { step: saved.binding.step, at: park.at, issueUpdatedAt: review!.issueUpdatedAt } : undefined;
    const bound = bindMetadata(delivery, job, pr, [METADATA_FINDING], 'lead-pr', stale.proof, publishedPark);
    const draft = park.metadata.recheck?.actor === 'overlord' && park.metadata.recheck.suggestion;
    if (draft) {
        if (!publishedPark || !review?.baseSha) throw Error('A supervised description needs the original published review');
        assertDescriptionScope(bound.binding.before.body, draft.body, Number(job.key.slice(3)));
        const cwd = await metadataWorkspace(delivery, job, true, bound, park);
        await lintPRContent(delivery.execute, cwd, { ...bound.binding.before, body: draft.body, source: 'developer' }, Number(job.key.slice(3)));
        local();
    }
    const scope = await readMetadataScope(delivery, job);
    if (!park.published && scope.issueComments.some((comment: { body?: unknown }) =>
        typeof comment.body !== 'string' || comment.body.startsWith(`${park.marker}:`)))
        throw new Error('The unfinished park has an unaccounted decision comment');
    bound.scopeSha256 = digest(scope);
    const assertCurrent = (returnEffectId?: string) => {
        local();
        if (!staleMetadataCompanions(store, job, saved.companions, stale.proof.head))
            throw new Error('The original metadata advisory became protected');
        assertMetadataBinding(delivery, job, bound, 'admission', park);
        const own = new Set([...(returnEffectId ? [returnEffectId] : returns), ...preparedParkWrites(store, job).map(effect => effect.id)]);
        if (!deliveryEffectsSettled(store, job.id, own)) throw new Error('Original delivery Effects still need read-back');
        if (!park.published && parkIntents(store, job).some(intent => intent.operation === 'github-issue-comment' &&
            (intent.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(intent.status))))
            throw new Error('The park decision comment requires its original read-back');
    };
    const guard = async () => {
        assertCurrent();
        const current = await assertParkDecision(delivery, job, park);
        if (current.base?.sha !== pr.base?.sha) throw new Error('The pull request target head changed during metadata recheck');
        const route = await assertParkRoute(delivery, job, park);
        if (route.prs.length !== saved.binding.route.prs.length)
            throw new Error('The pull request card inventory changed during metadata recheck');
        if (park.published) await verifyPublishedMetadataComment(delivery, job);
        else if (!review?.issueUpdatedAt || (await delivery.api(`issues/${Number(job.key.slice(3))}`)).updated_at !== review.issueUpdatedAt)
            throw new Error('The issue changed after the original metadata review');
        if (digest(await readMetadataScope(delivery, job)) !== bound.scopeSha256)
            throw new Error('Current metadata scope, labels or comments changed during park recovery');
        await historyBeforeWrite(store, delivery.execute, bound.binding);
        assertCurrent();
    };
    try {
        const cards = await restoreMetadataRecheckCards(delivery, job, park, guard, assertCurrent);
        await guard();
        await assertMetadataRecheckCardsCurrent(delivery, saved.binding.route, cards);
        store.transaction(() => {
            assertCurrent();
            retirePreparedParkWrites(store, job);
            if (!deliveryEffectsSettled(store, job.id)) throw new Error('A metadata return still requires read-back');
            const detail = 'The Office verified its stale description and the original metadata park returns. A read-only metadata assessment is queued.';
            (job.boardUpdates ??= []).push(...cards.map(card => card.update));
            (job.releasedParks ??= []).push({ ...structuredClone(park), releasedAt: store.clock.now().toISOString(), releaseReason: detail });
            delete job.parked;
            assertMetadataBinding(delivery, job, bound, 'admission');
            if (draft) {
                bound.binding.publishedPark!.suggestion = { ...structuredClone(draft), advisoryIds: saved.companions.map(f => f.id),
                    base: review!.baseSha, cards: structuredClone(cards) };
                bound.bindingSha256 = digest(bound.binding);
            }
            queueMetadataAssessment(job, bound, detail);
            store.emit('metadata-park-recovered', `${job.key}: ${detail}`, 'lead', job.key);
        });
    } catch (error) {
        if (job.parked === park && attemptedReturn() && !park.published) {
            park.stopped = 'An Office metadata card return has started. Use review-pr to reconcile the original return.';
            store.save();
        }
        throw error;
    }
    return true;
}
