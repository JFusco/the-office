import type { DependabotAdoption, EffectIntent, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { holdReason } from '../../../office/project-holds';
import { jobMayRun, noticeMayRun, runtimeOnly } from '../../../triage/work-authority';
import { deliveryRetryDecisions } from '../../attempts/delivery-retry';
import { deliveryRetryPending } from '../../attempts/retry-pending';
import { subjectEffects } from '../../harness/subject-effects';
import { dependencyEligibility, validatePrerequisites, type DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { retirementReasons, retirementRecords } from '../../recovery/owner-completion/retirement-hold';
import { writeRefusals } from '../../recovery/owner-completion/settled-writes';
import { redoEffects, settledAdoptionRequest } from '../../repairs/bot-redo/ledger';
import { admittedMajor } from './major-lane';
import { hasActiveReservationAssignment, majorReservation, reservationWriteUnsettled, type MajorReservation } from './major-reservation';
import { sentOfficeMerge } from './owner-landing';

/** A recorded intent still owns the merge unless the exact request was refused before dispatch. */
export function unresolvedMergeIntent(store: Store, job: TicketJob): boolean {
    if (!job.mergeIntentId) return false;
    const effect = store.getEffect<{ sha?: string }>(job.mergeIntentId);
    return !(effect?.id === job.mergeIntentId && effect.status === 'rejected' && !effect.dispatchedAt &&
        effect.operation === 'github-merge' && effect.work?.projectId === store.project.id && effect.work.kind === 'delivery' &&
        effect.work.id === job.id && effect.attemptId === job.id && effect.target === job.prUrl && effect.payload?.sha === job.head);
}

function reservationEffects(store: Store, record: DependabotAdoption, { job, history, key }: MajorReservation) {
    return subjectEffects(store, job ?? { key, id: record.id, branch: record.majorBranch!, head: '', worktree: '' },
        [record.id, record.url, store.project.repository + ':' + record.majorBranch,
            ...history.flatMap(h => [h.id, h.worktree, ...(h.boardUpdates ?? []).flatMap(b => [b.item, b.project + ':' + b.item])])],
        { populatedOnly: true });
}

export function settlementAssignment(store: Store, record: DependabotAdoption, subject: MajorReservation) {
    const claims = store.db.prepare(`SELECT id, body FROM work_claims
        WHERE CASE WHEN json_valid(body) THEN json_extract(body, '$.work.projectId') = ? AND (
            json_extract(body, '$.work.id') IN (?, ?, ?) OR
            (json_extract(body, '$.work.kind') = 'issue' AND json_extract(body, '$.work.id') = ?)
        ) END ORDER BY id`).all(store.project.id, record.id, subject.key, 'ticket:' + subject.key, String(record.issue));
    const accountedFor = (effect: EffectIntent) => settledAdoptionRequest(store, record, effect);
    return { claims, effects: reservationEffects(store, record, subject), redos: redoEffects(store, record.pr),
        handoffs: subject.history.map(job => retirementRecords(store, job, accountedFor)) };
}

/** Shared by observation, atomic retirement and the last check before a successor is admitted. */
export function settlementHold(delivery: GitHubDelivery, record: DependabotAdoption, stores: () => DependencyStores) {
    const { store, jobs } = delivery, state = store.state.coordination!;
    const subject = majorReservation(store.state, record, true);
    if (!subject || subject.conflict || !state.adoptions?.includes(record) || !admittedMajor(record, jobs))
        return subject?.conflict || 'The Office needs proof of the original adoption.';
    const { job, key, history } = subject;
    const receipt = record.majorSettlement;
    if (receipt && (receipt.jobId ? job?.id !== receipt.jobId || job?.status !== 'cancelled' : !!job))
        return 'The original delivery ownership changed after settlement.';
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
        (h.mergeCommit || unresolvedMergeIntent(store, h) || h.candidateCleanup?.status === 'pending' && !h.candidateCleanup.retired ||
        h.stoppedCard && !['commented', 'released'].includes(h.stoppedCard.phase))))
        return 'An earlier delivery still has work to finish or a change to verify.';
    const dependencies = stores(), now = store.clock.now();
    if (subject.evidence.job?.dependentWork || [...dependencies.values()].some(s => s.state.coordination?.jobs?.some(other =>
        other !== job && !['cancelled', 'completed'].includes(other.status) && (s === store && other.ciFollowupKey === key ||
        other.prerequisites?.some(p => p.condition === 'job-completed' && p.target.kind === 'delivery' && p.target.projectId === store.project.id &&
            (p.target.id === key || history.some(h => h.id === p.target.id))))))) return 'Another delivery still depends on this one.';
    if (job) {
        if (job.status === 'working' || job.status === 'completed' || unresolvedMergeIntent(store, job) || job.mergeAttempt ||
            job.mergeCommit || job.ciFollowupKey || job.ciPublisherRecovery ||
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
    const accountedFor = (effect: EffectIntent) => settledAdoptionRequest(store, record, effect);
    const effects = reservationEffects(store, record, subject);
    if (writeRefusals(effects, accountedFor).next().value || sentOfficeMerge(delivery, record.url) ||
        redoEffects(store, record.pr).some(e => e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt) && !accountedFor(e)))
        return 'An earlier Office change still needs verification.';
    return '';
}
