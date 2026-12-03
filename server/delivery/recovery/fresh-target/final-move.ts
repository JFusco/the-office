import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import { currentAssignment } from '../../../workers/assignment-context';
import type { Store } from '../../../store/store';
import { registeredStatusEffect } from '../../board/read-status-effect';
import { hasStatusWriteReceipt, type StatusTarget } from '../../board/status-write-receipt';
import { freshTargetRunnable } from './stage';

export const freshReviewMoveId = (job: TicketJob) =>
    'harness:' + job.id + ':draft:' + job.head + ':in-review:lane:' + job.freshTarget!.card.route!.item;

/** Only a running claim for its own original dispatched review move may precede project-wide PR discovery. */
export function pendingClaimedReviewMove(store: Store, job: TicketJob) {
    const episode = job.freshTarget, route = episode?.card.route, assignment = currentAssignment(), claim = assignment?.claim;
    if (episode?.phase !== 'finish-draft' || !freshTargetRunnable(job) || !route || episode.integrated !== job.head ||
        !episode.verifiedPush || episode.verifiedPush !== episode.push?.id || episode.project !== store.project.id ||
        job.stoppedCard?.phase !== 'released' || episode.returned !== 'harness:' + job.id + ':stopped-card:' + episode.card.id + ':return' ||
        !isDeepStrictEqual(job.stoppedCard.route, route) || job.dependsOnPR || job.prerequisites?.length ||
        assignment?.lane !== 'delivery' || !claim || claim.lane !== 'delivery' || claim.work.kind !== 'delivery' ||
        claim.work.projectId !== store.project.id || claim.work.id !== job.id || claim.stage !== 'draft' || claim.status !== 'running' ||
        !store.activeClaims().some(stored => isDeepStrictEqual(stored, claim))) return false;
    const id = freshReviewMoveId(job), effect = store.getEffect<Partial<StatusTarget>>(id);
    const option = effect?.payload?.option;
    if (!effect?.dispatchedAt || !['dispatching', 'uncertain'].includes(effect.status) || typeof option !== 'string' || !option) return false;
    const target = { project: route.project, item: route.item, field: route.field, option };
    if (!hasStatusWriteReceipt(effect.receipt, target, id)) return false;
    try { return registeredStatusEffect(store, job, 'draft:' + job.head + ':in-review', target)?.id === id; }
    catch { return false; }
}

/** Save a conflicting observation on the still-current original, without changing its native mutation receipt. */
export function recordFinalReviewConflict(store: Store, job: TicketJob, episode: NonNullable<TicketJob['freshTarget']>,
    saved: Readonly<EffectIntent>, live: { option?: string; revision: string }) {
    store.transaction(() => {
        const current = store.getEffect(saved.id);
        if (current?.status === 'verified' || current?.freshReviewConflict) return;
        if (store.state.coordination?.jobs?.find(row => row.id === job.id) !== job || job.freshTarget !== episode ||
            episode.currentClaim !== currentAssignment()?.claim.id || !pendingClaimedReviewMove(store, job) ||
            saved.id !== freshReviewMoveId(job) || !isDeepStrictEqual(current, saved))
            throw new Error('The original final board intent or claimed episode changed during read-back');
        store.updateEffect(saved.id, ['dispatching', 'uncertain'], row => {
            row.status = 'uncertain';
            row.freshReviewConflict = { episode: episode.id, option: live.option ?? null, revision: live.revision };
        });
    });
}
