import { cardStatus } from '../board/project-graphql';
import { automationReturn } from './automation-return';
import type { GitHubDelivery } from '../pipeline/github-delivery';

/** A saved override can be corrected only by the original Block and an attributable automated return. */
export async function observeHumanMoves(delivery: GitHubDelivery) {
    for (const job of delivery.jobs) {
        const card = job.stoppedCard;
        if (job.status !== 'blocked' || !card?.route || !['moved', 'commented'].includes(card.phase)) continue;
        try {
            const before = JSON.stringify(card);
            const current = await cardStatus(delivery.store, delivery.execute, card.route.item, card.route.field);
            if (current === card.route.block) continue;
            const proof = current === card.route.source
                ? await automationReturn(delivery.store, delivery.execute, job).catch(() => undefined) : undefined;
            if (job.stoppedCard !== card || job.status !== 'blocked' || JSON.stringify(card) !== before) continue;
            if (proof) {
                card.automationReturn = proof;
                card.phase = 'released';
                delete card.humanMoved;
            } else if (!card.humanMoved) card.humanMoved = true;
            else continue;
            delivery.store.save();
        } catch { /* An unavailable board cannot establish a return. */ }
    }
}
