import type { DependabotAdoption } from '../../../../src/shared';
import { holdReason } from '../../../office/project-holds';
import { jobMayRun, noticeMayRun, runtimeOnly } from '../../../triage/work-authority';
import { deliveryRetryDecisions } from '../../attempts/delivery-retry';
import { deliveryRetryPending } from '../../attempts/retry-pending';
import { subjectEffects } from '../../harness/subject-effects';
import { dependencyEligibility, validatePrerequisites, type DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { retirementReasons } from '../../recovery/owner-completion/retirement-hold';
import { writeRefusals } from '../../recovery/owner-completion/settled-writes';
import { redoEffects } from '../../repairs/bot-redo/ledger';
import { admittedMajor } from './major-lane';
import { hasActiveReservationAssignment, majorReservation, reservationWriteUnsettled } from './major-reservation';
import { sentOfficeMerge } from './owner-landing';

/** Shared by observation, atomic retirement and the last check before a successor is admitted. */
export function settlementHold(delivery: GitHubDelivery, record: DependabotAdoption, stores: () => DependencyStores) {
    const { store, jobs } = delivery, state = store.state.coordination!;
    const subject = majorReservation(store.state, record, true);
    if (!subject || subject.conflict || !state.adoptions?.includes(record) || !admittedMajor(record, jobs))
        return subject?.conflict || 'The Office needs proof of the original adoption.';
    const { job, key, history } = subject;
    if (store.state.paused || store.state.draining || !state.enabled ||
        (job ? !jobMayRun(state, job) : runtimeOnly(state)) ||
        holdReason(store.project, key) || holdReason(store.project, 'GH-' + record.pr))
        return 'This project or ticket is on hold.';
    if (state.notices?.entries.some(n => n.key === key && ['queued', 'working', 'uncertain'].includes(n.status) &&
        !noticeMayRun(state, n, store.state)) || state.time?.entries.some(e => e.key === key &&
            ['pending', 'posting', 'uncertain'].includes(e.status) && (!state.time?.enabled || !state.time.githubField)))
        return 'The hours or notification still needs a way to finish after this job closes.';
    const claims = store.activeClaims().map(c => c.work);
    if (hasActiveReservationAssignment(store.state, subject, claims) || claims.some(c => c.id === key ||
        c.kind === 'issue' && c.id === String(record.issue)) ||
        store.state.workLog?.some(w => (w.ticket === key || w.requestId === record.id) && ['running', 'stopping'].includes(w.status)))
        return 'A worker or recovery request still owns the tracker.';
    if (reservationWriteUnsettled(store.state, subject) || history.some(h => h !== job &&
        (h.mergeCommit || h.mergeIntentId || h.candidateCleanup?.status === 'pending' && !h.candidateCleanup.retired ||
        h.stoppedCard && !['commented', 'released'].includes(h.stoppedCard.phase))))
        return 'An earlier delivery still has work to finish or a change to verify.';
    const dependencies = stores(), now = store.clock.now();
    if (subject.evidence.job?.dependentWork || [...dependencies.values()].some(s => s.state.coordination?.jobs?.some(other =>
        other !== job && !['cancelled', 'completed'].includes(other.status) && (s === store && other.ciFollowupKey === key ||
        other.prerequisites?.some(p => p.condition === 'job-completed' && p.target.kind === 'delivery' && p.target.projectId === store.project.id &&
            (p.target.id === key || history.some(h => h.id === p.target.id))))))) return 'Another delivery still depends on this one.';
    if (job) {
        if (job.status === 'working' || job.status === 'completed' || job.mergeIntentId || job.mergeAttempt ||
            job.mergeCommit || job.mergeApprovalRequired || job.ciFollowupKey || job.ciPublisherRecovery ||
            job.ciDiagnosticAssignment || job.ciDiagnosticInput || job.repairCycle || job.candidateRecovery ||
            job.implementationRecovery || job.discoveryRecovery || job.adoptedRepairCheckout ||
            job.status !== 'cancelled' && deliveryRetryPending(job, now, deliveryRetryDecisions(store, now)))
            return 'The Office still owns an unfinished delivery, retry or merge.';
        if (job.prerequisites?.length && (validatePrerequisites(job.prerequisites,
            { projectId: store.project.id, kind: 'delivery', id: job.id }, dependencies) ||
            dependencyEligibility(job.prerequisites, dependencies, now))) return 'A delivery prerequisite is still outstanding.';
        // Verified card history remains on a cancelled job. Do not absorb an unsent or pending move.
        const refusal = [...retirementReasons(delivery, job, stores)].find(r => r.code !== 'published-park');
        if (refusal) return refusal.message;
    }
    const effects = subjectEffects(store, job ?? { key, id: record.id, branch: record.majorBranch!, head: '', worktree: '' },
        [record.id, record.url, store.project.repository + ':' + record.majorBranch,
            ...history.flatMap(h => [h.id, h.worktree, ...(h.boardUpdates ?? []).flatMap(b => [b.item, b.project + ':' + b.item])])],
        { populatedOnly: true });
    if (writeRefusals(effects).next().value || sentOfficeMerge(delivery, record.url) ||
        redoEffects(store, record.pr).some(e => e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt)))
        return 'An earlier Office change still needs verification.';
    return '';
}
