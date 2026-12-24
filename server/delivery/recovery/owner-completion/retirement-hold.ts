import type { TicketJob } from '../../../../src/shared';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { pendingCoveredBinding } from '../../closeout/covered-alert/pending-binding';
import { assessDeliveryEligibility, deliveryHumanHeld } from '../../harness/delivery-authority';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { waitingForCard } from '../../stopped-card/schedule';
import { originalAlertClaimRows } from '../../intake/dependabot/admission-only-claim';
import type { Store } from '../../../store/store';
import { settledWrites } from './settled-writes';

const live = (job: TicketJob) => !['completed', 'cancelled'].includes(job.status);

/**
 * Why this job stays as it is although its issue may be closed, or '' when nothing local holds its
 * retirement. Reads the stores only. An ended worker run whose result was never accepted is no hold:
 * retirement sends nothing and keeps the run's session, worktree and branch. A park that never published
 * is no hold either; a write it left unsettled holds the job as a write.
 */
export function retirementHold(delivery: GitHubDelivery, job: TicketJob, stores: () => DependencyStores, decision?: 'retain-checkout'): string {
    const { store } = delivery, now = store.clock.now(), state = store.state.coordination;
    if (deliveryHumanHeld(store, job) || repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now)))
        return 'A hold or repair wait covers this ticket.';
    // The work log is read directly: the shared assessment passes over a worker that carries no claim.
    if (assessDeliveryEligibility(store, job).conflicts.length ||
        store.state.workLog?.some(work => work.requestId === job.id && ['running', 'stopping'].includes(work.status)) ||
        store.activeClaims().some(claim => [job.id, 'ticket:' + job.key].includes(claim.work.id)) ||
        delivery.jobs.some(other => other !== job && live(other) && (other.key === job.key ||
            !!job.worktree && other.worktree === job.worktree || !!job.branch && other.branch === job.branch)) ||
        state?.requests?.some(request => request.key === job.key && ['queued', 'working'].includes(request.status)) ||
        state?.listener.reviews.some(review => review.key === job.key && ['queued', 'working'].includes(review.status)) ||
        store.state.it?.investigations?.some(i => ['queued', 'working'].includes(i.status) && (i.source.requestId === job.id || i.source.ticket === job.key)))
        return 'Another claim, worker or recovery owns this ticket.';
    // Alert intake and the covered-alert closeout settle a Dependabot alert's own job.
    if (pendingCoveredBinding(store, job) || job.dependabotWriterBinding || job.dependabotWriterObservation || job.dependabotWriterWait ||
        state?.alertIssues?.some(row => job.key === 'GH-' + row.issue))
        return 'Dependabot alert closeout owns this job.';
    // An operator can settle a published decision or a still-unsent card on a closed
    // issue. Never cover a move in progress, uncertain effects or a pending cleanup.
    const retained = decision === 'retain-checkout';
    const unsent = retained && job.stoppedCard?.phase === 'pending' && !job.stoppedCard.route;
    if ((!retained && job.parked?.published) || job.dependsOnPR || job.featureBinding || job.candidateCleanup?.status === 'pending' && !(job.status === 'cancelled' && job.candidateCleanup.retired) ||
        job.stoppedCard && !unsent && !['commented', 'released'].includes(job.stoppedCard.phase) || waitingForCard(job))
        return 'A park, board move, cleanup or feature still needs settlement.';
    if (delivery.jobs.some(other => live(other) && other.ciFollowupKey === job.key) ||
        [...stores().values()].some(target => target.state.coordination?.jobs?.some(other => other !== job && live(other) &&
            other.prerequisites?.some(dependency => dependency.condition === 'job-completed' && dependency.target.projectId === store.project.id &&
                [job.id, job.key].includes(dependency.target.id)))))
        return 'Another job waits on this one.';
    if (job.boardUpdates?.some(update => update.status !== 'verified') || job.steps.some(step => hasUncertainEffects(step.stage, step.result)))
        return 'A saved write still needs read-back.';
    try { settledWrites(store, job); }
    catch (error) { return error instanceof Error ? error.message : String(error); }
    return '';
}

/**
 * The claims ever taken on this job and the Effects that name its ticket, as they stand. One that starts and
 * ends while the issue is read changes nothing on the job itself; comparing these before and after shows it.
 */
export function retirementRecords(store: Store, job: TicketJob) {
    return { claims: originalAlertClaimRows(store, job).map(row => [row.id, row.body]), effects: settledWrites(store, job).map(effect => [effect.id, effect.status]) };
}
