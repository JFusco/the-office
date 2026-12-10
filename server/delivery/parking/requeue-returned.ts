import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { holdReason } from '../../office/project-holds';
import { revisionTime } from '../recovery/board-block-effects';
import { requeueCandidateReview } from '../../scheduling/review-transitions';
import { requeueSpentPreflight } from '../attempts/requeue-spent-preflight';
import type { Store } from '../../store/store';
import type { AssignedIssue, TicketJob } from '../../../src/shared';

/**
 * A stopped candidate review whose card a person put back in In review after the stop runs again. That is the lane
 * the review's own board move expects, so the rerun finds the card where an operator's requeue would. The existing
 * transition decides whether the review is safe to repeat. A stopped base update whose spent preflight read sent
 * nothing runs again once its card is back in the lane it was stopped from (`requeue-spent-preflight.ts`). One
 * placement answers one stop: the requeue stamps the job, so the same Status edit is not read a second time.
 */
export function requeueReturned(store: Store, jobs: TicketJob[], assigned: AssignedIssue[]): string[] {
    const requeued: string[] = [], now = store.clock.now();
    if (store.state.paused || store.state.draining) return requeued;
    for (const job of jobs) {
        if (!['blocked', 'interrupted'].includes(job.status) || !['review', 'update-base'].includes(job.stage) || job.parked || protectedAlertOriginal(store, job) ||
            holdReason(store.project, job.key) || job.pr && holdReason(store.project, `GH-${job.pr}`) || busy(store, job)) continue;
        const cards = assigned.filter(issue => issue.key === job.key), [card] = cards;
        if (cards.length !== 1 || job.stage === 'review' && card.pickupStatus?.toLowerCase() !== 'in review' || !placedAfterStop(job, card, now)) continue;
        let detail: string;
        try { detail = job.stage === 'review' ? `Card returned to In review; ${requeueCandidateReview(job, store)}` : requeueSpentPreflight(store, job, card); }
        catch { continue; } // Refused as not safe to repeat; nothing changed.
        job.updatedAt = now.toISOString();
        job.detail = detail;
        // The card is out of Block by a person's hand, so the Office's own return has nothing to write.
        if (job.stoppedCard) job.stoppedCard.humanMoved = true;
        store.emit('delivery-resumed', `${job.key}: ${job.detail}`, 'pm', job.key);
        requeued.push(job.key);
    }
    return requeued;
}

/** The card's Status was set after the recorded stop and after the job was last touched, and not ahead of this clock. */
function placedAfterStop(job: TicketJob, card: AssignedIssue, now: Date): boolean {
    const stopped = Date.parse(job.stop?.at ?? ''), touched = Date.parse(job.updatedAt ?? '');
    // A stop with no recorded time cannot be ordered against the card; an operator rechecks it.
    if (!Number.isFinite(stopped)) return false;
    try {
        const placed = revisionTime(card.pickupBoard?.revision ?? '');
        return placed > Math.max(stopped, Number.isFinite(touched) ? touched : 0) && placed <= now.getTime();
    } catch { return false; }
}

/** A live worker, a pending request or an active claim still owns the job. */
function busy(store: Store, job: TicketJob): boolean {
    return !!store.state.workLog?.some(run => run.requestId === job.id && ['running', 'stopping'].includes(run.status)) ||
        !!store.state.coordination?.requests?.some(request => request.key === job.key && ['queued', 'working'].includes(request.status)) ||
        store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id);
}
