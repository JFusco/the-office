import type { TicketJob, WorkEligibility } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { pendingIssueAssignment } from '../../../github/pending-issue-assignment';
import { conflictingAlertAdmissionClaim } from './admission-only-claim';
import { intakeUnderWay } from '../intake-under-way';
import { unstartedDelivery } from '../../recovery/retire-unstarted-delivery';
import { alertIssueHasActiveOwner, coveringDeliveryOwnsAlert, trackedFirstWriter, trackingRow } from './writer-observation';

/** Same synchronous decision in projection, claim, pump selection and at the read boundary. */
export function alertWriterWait(store: Store, job: TicketJob, now: Date): WorkEligibility | null {
    if (job.status !== 'queued' || !trackedFirstWriter(store, job)) return null;
    const wait = (reason: string, nextCheckAt: string | null = null): WorkEligibility =>
        ({ state: 'waiting', owner: 'Morgan', reason, nextCheckAt });
    const row = trackingRow(store, job);
    if (!row || row.status !== 'tracked') return wait('The original alert tracking record is missing, conflicting or no longer tracked.');
    if (coveringDeliveryOwnsAlert(row)) return wait('The covering delivery owns alert reconciliation.');
    const coordination = store.state.coordination!;
    const others = coordination.jobs?.filter(other => other.key === job.key && other !== job) ?? [];
    if (others.some(other => !['completed', 'cancelled'].includes(other.status)) ||
        others.length && !job.dependabotWriterObservation && !coordination.listener.reviews.some(review =>
            review.key === job.key && review.owner === job.id && review.status === 'ready' &&
            Date.parse(review.queuedAt) <= Date.parse(job.requestedAt)))
        return wait('Multiple original jobs share the tracked alert issue.');
    if (job.branch || job.prUrl || !unstartedDelivery(store, job) || job.stoppedCard || job.candidateCleanup ||
        job.writerRestartDeclined || job.candidateBase || job.repairRelease ||
        intakeUnderWay(store, coordination.jobs ?? []).alert(row) || pendingIssueAssignment(store, row.issue))
        return wait('Existing work or Effects on the tracked issue require reconciliation.');
    if (alertIssueHasActiveOwner(store, job.key))
        return wait('Another worker or request owns the tracked issue.');
    const saved = job.dependabotWriterWait;
    if (saved && Date.parse(saved.nextCheckAt) > now.getTime()) return wait(saved.reason, saved.nextCheckAt);
    if (conflictingAlertAdmissionClaim(store, job)) return wait('An earlier admission claim has contradictory evidence.');
    return null;
}
