import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { hasStatusWriteReceipt, verifyStatusWrite } from '../../board/status-write-receipt';
import { moveStoppedCard } from '../../stopped-card/move';
import { verifyFreshTarget, checkFreshTarget } from './verify';
import { verifiedFreshPush } from './push';

/** The original stopped-card request alone returns its own issue field after a verified push. */
export async function returnFreshCard(delivery: GitHubDelivery, job: TicketJob, guard: () => void) {
    const { store, execute } = delivery, episode = job.freshTarget!, card = job.stoppedCard!;
    const route = card.route!, id = 'harness:' + job.id + ':stopped-card:' + card.id + ':return';
    const verify = async () => {
        guard();
        if (verifiedFreshPush(store, job) !== episode.verifiedPush) throw new Error('Original push receipt changed');
        await verifyFreshTarget(delivery, job, job.head, 'published', id);
        guard();
    };
    try {
        await verify();
        const moved = await moveStoppedCard(store, execute, job, card, true, guard, () => false, verify);
        const effect = store.getEffect(id), target = { project: route.project, item: route.item, field: route.field, option: route.source };
        if (!moved || effect?.status !== 'verified' || !effect.dispatchedAt || !hasStatusWriteReceipt(effect.receipt, target, id) ||
            !await verifyStatusWrite(store, execute, target, effect.receipt)) throw new Error('Original card return is unresolved');
        await verify();
        store.transaction(() => {
            guard();
            checkFreshTarget(delivery, job, id);
            episode.returned = id;
            episode.phase = 'finish-draft';
            card.phase = 'released';
            store.emit('fresh-target-card-returned', 'Read back the original return mutation and field revision.', 'pm', job.key);
        });
    } catch (error) {
        episode.failure = { phase: episode.phase, at: store.clock.now().toISOString(), reason: String(error) };
        if (!store.getEffect(id)?.dispatchedAt) episode.phase = 'held';
        store.save();
        throw error;
    }
}
