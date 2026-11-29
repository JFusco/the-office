import { cardStatus } from '../board/project-graphql';
import type { GitHubDelivery } from '../pipeline/github-delivery';

/** Once observed outside Block, that issue card belongs to the human decision for the rest of this stop. */
export async function observeHumanMoves(delivery: GitHubDelivery) {
    for (const job of delivery.jobs) {
        const card = job.stoppedCard;
        if (job.status !== 'blocked' || !card?.route || !['moved', 'commented'].includes(card.phase) || card.humanMoved) continue;
        try {
            const current = await cardStatus(delivery.store, delivery.execute, card.route.item, card.route.field);
            if (job.stoppedCard === card && job.status === 'blocked' && current !== card.route.block) {
                card.humanMoved = true;
                delivery.store.save();
            }
        } catch { /* A failed observation cannot establish a move. The return checks again at dispatch. */ }
    }
}
