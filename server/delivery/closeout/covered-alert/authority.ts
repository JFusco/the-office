import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import { holdReason } from '../../../office/project-holds';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { notOwned } from '../../candidate/remove-candidate';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { deliveryAdmission } from '../../harness/delivery-admission';
import { validatePrerequisites, dependencyEligibility, type DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { coveringOwner } from './owner';

/** Only the exact proven stopped worker may discharge its own incomplete-return blocker. */
export function coveredAuthority(
    delivery: GitHubDelivery,
    record: DependabotAlertIssue,
    job: TicketJob,
    owner: TicketJob,
    stores: () => DependencyStores,
    worker?: string,
    observingOwner = false
) {
    const { store } = delivery,
        c = store.state.coordination!,
        now = store.clock.now();
    const records = c.alertIssues?.filter((r) => r.issue === record.issue || r.alert === record.alert || r.id === record.id);
    if (
        records?.length !== 1 ||
        records[0] !== record ||
        record.id !== 'dependabot-alert-' + record.alert ||
        record.status !== 'tracked' ||
        job.key !== 'GH-' + record.issue ||
        !delivery.jobs.includes(job) ||
        coveringOwner(delivery, job, owner.pr) !== owner ||
        delivery.jobs.some(
            (j) =>
                j !== job &&
                !['completed', 'cancelled'].includes(j.status) &&
                (j.key === job.key || (!!job.branch && j.branch === job.branch) || (!!job.worktree && j.worktree === job.worktree))
        )
    )
        throw new Error('Another delivery owns the tracking issue or checkout.');
    const blockers = assessDeliveryEligibility(store, job).blockers.filter(
        (b) => !worker || !['Original incomplete worker needs readback', 'Original quota writer needs result readback'].includes(b)
    );
    if (blockers.length) throw new Error(blockers.join('. '));
    if (
        job.stage !== 'implement' ||
        job.pr ||
        job.prUrl ||
        job.existingPR ||
        job.mergeIntentId ||
        job.mergeAttempt ||
        job.mergeCommit ||
        job.parked ||
        job.dependsOnPR ||
        job.repairCycle ||
        job.reconciliation ||
        job.candidateCleanup ||
        job.retry?.nextAt ||
        job.quotaAdoption ||
        job.featureBinding ||
        job.releaseUnparks ||
        job.repairRelease ||
        job.staleDraftRefresh ||
        job.releaseMarkerReturns ||
        job.unsentDraftRecovery ||
        job.publishedTargets?.length ||
        job.ciRepairs?.length ||
        job.stoppedBaseUpdate ||
        job.prMetadataRepair ||
        job.mergeApprovalRequired ||
        (worker &&
            (!['blocked', 'interrupted'].includes(job.status) ||
                !job.stop ||
                notOwned(store, job) ||
                (job.head && job.head !== job.candidateBase)))
    )
        throw new Error('The original has work for another recovery.');
    if (!deliveryAdmission(store, owner)) throw new Error('Missing admission for the covering delivery.');
    if (!observingOwner && assessDeliveryEligibility(store, owner).conflicts.length)
        throw new Error('Another claim or worker owns the covering delivery.');
    if (
        holdReason(store.project, owner.key) ||
        holdReason(store.project, 'GH-' + owner.pr) ||
        [job, owner].some((j) => repairFreeze(store.state, { kind: 'delivery', id: j.id }, now, freezeReads(store, now))) ||
        c.requests?.some(
            (r) => (r.key === job.key || (!observingOwner && r.key === owner.key)) && ['queued', 'working'].includes(r.status)
        ) ||
        c.listener.reviews.some(
            (r) => (r.key === job.key || (!observingOwner && r.key === owner.key)) && ['queued', 'working'].includes(r.status)
        ) ||
        store.state.it?.investigations?.some(
            (i) => ['queued', 'working'].includes(i.status) && (i.source.requestId === job.id || i.source.ticket === job.key)
        )
    )
        throw new Error('An owner, hold or recovery protects this delivery.');
    for (const subject of observingOwner ? [job] : [job, owner]) {
        if (!subject.prerequisites?.length) continue;
        const current = stores(),
            reason =
                validatePrerequisites(
                    subject.prerequisites,
                    { projectId: store.project.id, kind: 'delivery', id: subject.id },
                    current
                ) || dependencyEligibility(subject.prerequisites, current, now)?.reason;
        if (reason) throw new Error(reason);
    }
}
