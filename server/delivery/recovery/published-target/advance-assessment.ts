import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { harnessMayMerge, HUMAN_MERGE } from '../../readiness/merge-ceiling';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { PublishedTargetAdvance } from '../../../../src/contracts/published-target';

/** A stopped draft has no standing work grant for a new target. Report existing policy and spent assignment separately. */
export function advanceAssessment(store: Store, job: TicketJob, input: PublishedTargetAdvance, gap?: string) {
    const used = conflictRefreshesUsed(job);
    const reasons = assessDeliveryEligibility(store, job).blockers;
    if (gap) reasons.push(gap);
    const episode = job.publishedTargets?.find(e => e.id === input.episode);
    const spent = episode && (episode === job.publishedTargets?.at(-1) ? job.staleDraftRefresh :
        job.publishedTargets?.find(e => e.input.previous === episode.id)?.previousRefresh);
    const spentGrant = spent?.writerClaim === input.claim && spent.failure?.at === input.failureAt ?
        { episode: input.episode, claim: input.claim } : null;
    if (!harnessMayMerge(store)) reasons.push(HUMAN_MERGE);
    if (!store.state.coordination?.merges?.enabled && job.mergeAuthorization?.head !== input.published)
        reasons.push('Merge authority for the published head is missing.');
    reasons.push('A separately authorized fresh integration on this target is required.');
    if (used >= MAX_BASE_UPDATES) reasons.push('The conflict refresh allowance is exhausted.');
    return { status: 'held' as const, evidence: gap ? 'unverified' as const : 'verified' as const, assessedAt: store.clock.now().toISOString(),
        reasons, spentGrant, allowance: { used, limit: MAX_BASE_UPDATES, remaining: Math.max(0, MAX_BASE_UPDATES - used) } };
}
