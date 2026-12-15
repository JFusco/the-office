import type { KnowledgeState, LearningSubject, PendingRetrospective } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { busyMaintenanceIds } from './maintenance-triggers';
import { retrospectiveClaims, reviewClaimed, reviewSubject, sameSubject, unstartedReview } from './review-queue';
import { coveredRecovery } from './legacy-recovery';
import { legacyReviews } from './review-material';
import { blockingTrigger } from './blocking-trigger';
import type { TerminalCandidate } from './retrospective-triggers';

/** Subject ids owned by the delivery, feature or maintenance lane. Always recomputed at claim time. */
export function busySubjects(store: Store): Set<string> {
    const ids = new Set<string>();
    for (const claim of store.activeClaims()) {
        if (claim.work.kind === 'feature') ids.add(claim.work.id);
        if (claim.work.kind !== 'delivery') continue;
        ids.add(claim.work.id);
        const ticket = claim.work.id.startsWith('ticket:') ? store.state.tickets.find(entry => `ticket:${entry.key}` === claim.work.id) : undefined;
        if (ticket?.runId) ids.add(ticket.runId);
    }
    for (const id of busyMaintenanceIds(store.state.maintenance?.runs || [])) ids.add(id);
    return ids;
}

export function terminalForReview(pending: PendingRetrospective, candidates: TerminalCandidate[]) {
    const subject = reviewSubject(pending);
    if (!unstartedReview(pending) || (!pending.review && (pending.trigger !== 'learning' || legacyReviews(subject.kind)))) return;
    return candidates.find(event => event.subject === subject.kind && event.subjectId === subject.id && event.trigger !== 'blocked');
}

export function subjectReviewClaimed(knowledge: KnowledgeState, subject: LearningSubject, claimed: ReadonlySet<string>, except?: PendingRetrospective) {
    return knowledge.pending.some(other => other !== except && sameSubject(other, subject) && reviewClaimed(other, claimed));
}

export function reviewWait(knowledge: KnowledgeState, pending: PendingRetrospective, claimed: ReadonlySet<string> = new Set(), store?: Store, ownClaimId?: string) {
    const review = pending.review;
    if (pending.pairedClaimId && pending.pairedClaimId !== ownClaimId && store?.activeClaims().some(claim => claim.id === pending.pairedClaimId))
        return 'Another retrospective holds this subject';
    if (knowledge.consumed.includes(pending.id)) return 'Already consumed';
    const subject = reviewSubject(pending);
    if (subjectReviewClaimed(knowledge, subject, claimed, pending)) return 'Another retrospective holds this subject';
    if (!review) {
        const report = store && coveredRecovery(store, pending);
        return report ? 'Already reviewed by ' + report.id : undefined;
    }
    if (!review.keys.length) return 'Collecting evidence until completion or a material change';
    if (review.keys.every(key => knowledge.reviewedEvents?.includes(key))) return 'Already reviewed';
    if (!pending.frozen && !pending.packetDigest && knowledge.pending.some(other =>
        other !== pending && (other.frozen || other.packetDigest) && sameSubject(other, subject) &&
        !knowledge.consumed.includes(other.id) && (!blockingTrigger(pending) || blockingTrigger(other)))) {
        return 'Earlier review is still frozen';
    }
}

/** Read-only backlog inventory. No model, writes, rebasing of historical ids or reactivation of dropped batches. */
export function previewReviews(input: KnowledgeState | Store) {
    const store = 'state' in input ? input : undefined;
    const knowledge = 'state' in input ? input.state.knowledge : input;
    if (!knowledge) return [];
    const claimed = store && retrospectiveClaims(store);
    return knowledge.pending.map(item => ({
        id: item.id, source: reviewSubject(item),
        format: item.review ? 'material' : 'historical', frozen: !!(item.frozen || item.packetDigest),
        references: item.eventIds?.length ?? 0, nextAt: item.nextAt, wait: reviewWait(knowledge, item, claimed, store),
    }));
}
