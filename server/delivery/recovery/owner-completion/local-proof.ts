import { settledWrites } from './settled-writes';
import type { TicketJob } from '../../../../src/shared';
import { holdReason } from '../../../office/project-holds';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { notOwned } from '../../candidate/remove-candidate';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { dependencyEligibility, validatePrerequisites, type DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { originalAlertClaimRows } from '../../intake/dependabot/admission-only-claim';
import { settledAttempts } from './attempts';
import type { closingPull } from './closing-pull';

export function localProof(delivery: GitHubDelivery, job: TicketJob, pull: NonNullable<Awaited<ReturnType<typeof closingPull>>>, stores: () => DependencyStores) {
    const {store} = delivery, now = store.clock.now();
    const blockers = assessDeliveryEligibility(store, job).blockers.filter(b => b !== 'Original incomplete worker needs readback');
    if (blockers.length) throw new Error(blockers.join('. '));
    if (holdReason(store.project, 'GH-' + pull.pr) || repairFreeze(store.state, {kind:'delivery', id:job.id}, now, freezeReads(store, now)))
        throw new Error('A hold covers the original job or closing PR.');
    if (job.prerequisites?.length) {
        const current = stores(), reason = validatePrerequisites(job.prerequisites, {projectId:store.project.id,kind:'delivery',id:job.id}, current) ||
            dependencyEligibility(job.prerequisites, current, now)?.reason;
        if (reason) throw new Error(reason);
    }
    if (store.activeClaims().some(c => [job.id, 'ticket:' + job.key].includes(c.work.id)) ||
        delivery.jobs.some(j => j !== job && !['completed','cancelled'].includes(j.status) &&
            (j.key === job.key || j.worktree === job.worktree || j.branch === job.branch || j.pr === pull.pr)) ||
        store.state.coordination?.requests?.some(r => r.key === job.key && ['working','queued'].includes(r.status)) ||
        store.state.coordination?.listener.reviews.some(r => r.key === job.key && ['queued','working'].includes(r.status)) ||
        store.state.it?.investigations?.some(i => ['queued','working'].includes(i.status) && (i.source.requestId === job.id || i.source.ticket === job.key)))
        throw new Error('Another claim, worker or recovery owns this ticket.');
    if (job.steps.length || job.pr || job.prUrl || job.existingPR || job.parked || job.dependsOnPR || job.mergeAttempt || job.mergeIntentId ||
        job.mergeCommit || job.mergeApprovalRequired || job.repairCycle || job.candidateCleanup || job.reconciliation || job.quotaAdoption ||
        job.stoppedBaseUpdate || job.unsentDraftRecovery || job.releaseMarkerReturns || job.prMetadataRepair || job.publishedTargets?.length ||
        job.ciRepairs?.length || job.repairRelease || job.staleDraftRefresh || job.featureBinding || job.retry?.nextAt)
        throw new Error('Original publication, accepted work or another recovery still needs settlement.');
    const ownership = notOwned(store, job);
    if (ownership || !/^[a-f0-9]{40}$/.test(job.candidateBase ?? '') || job.head && job.head !== job.candidateBase)
        throw new Error(ownership || 'Missing original unchanged candidate base.');
    const claims = originalAlertClaimRows(store, job);
    const attempts = settledAttempts(store, job, claims);
    const effects = settledWrites(store, job, pull, attempts, claims.map(claim => claim.id));
    return {attempts, effects, claims};
}
