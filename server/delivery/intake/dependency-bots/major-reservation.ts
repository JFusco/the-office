import type { ReservationObservation } from '../../../../src/contracts/major-reservation';
import { workKey, type WorkRef } from '../../../../src/contracts/work';
import type { DependabotAdoption, OfficeSnapshot, TicketJob } from '../../../../src/shared';
import { writerProcessFailure } from '../../../incidents/repair/writer-process-failure';
import { stoppedRecord } from '../../../incidents/sources/stopped-record';
import { holdReason } from '../../../office/project-holds';
import type { UnsettledEffects } from '../../../operations/stale-records';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { majorBranch, majorClosed } from './major-lane';

export const trackerClosureDetail = 'The pull request closed while its tracker stayed open.';
export const dependentWorkDetail = 'Other delivery work is still waiting for this job to complete.';
export const dependentPullDetail = 'Other delivery work is still waiting for this pull request.';
export const competingAssignment = {
    reason: 'wait',
    detail: 'Another assignment is still responsible for this work.',
    next: 'The Office will check again after that assignment finishes.',
} as const;
export const reservationHold = {
    reason: 'decision',
    detail: 'A project hold applies.',
    next: 'The project owner must lift the hold first.',
} as const;
export const unconfirmedReservationWrite = {
    reason: 'evidence',
    detail: 'An earlier change is still unconfirmed.',
    next: 'The Office must verify the original change before moving on.',
} as const;

export type ReservationFacts = Pick<ReservationObservation, 'pull' | 'tracker' | 'head' | 'merge'>;

/** A dependent finishing changes the explanation, not which handoff the provider facts describe. */
export function jobIdentity(job: ReservationObservation['job']) {
    if (!job) return;
    const { dependentWork, ...identity } = job;
    return identity;
}

type ReservationExplanation = Pick<ReservationObservation, 'reason' | 'detail' | 'next'>;

function hasExternalDeliveryReadback(job: TicketJob, trackerUrl: string, pr?: number) {
    return job.steps.some(({ stage, result }) => stage === 'external-delivery-readback' &&
        (pr === undefined || result.prId === pr) && result.receipts?.some(receipt =>
            receipt.verified && !receipt.uncertain && receipt.action === 'external-delivery-readback' &&
            receipt.target === trackerUrl));
}

export function reservationFactConflict(facts: ReservationFacts, { history, evidence: { pr, issue, repository } }: MajorReservation) {
    const unmerged = facts.pull === 'open' || facts.pull === 'closed';
    const mergeConflict = history.some(({ mergeCommit }) => mergeCommit &&
        (unmerged || facts.pull === 'merged' && facts.merge !== mergeCommit));
    // Tracker-only retirements use the same receipt action but carry no PR ID.
    const externalMergeConflict = unmerged && history.some(job => job.status === 'cancelled' &&
        hasExternalDeliveryReadback(job, `https://github.com/${repository}/issues/${issue}`, pr));
    return [
        facts.pull === 'conflict' && 'GitHub’s pull request details conflict with each other or with the original adoption.',
        facts.tracker === 'conflict' && 'GitHub’s tracker details conflict with the original adoption.',
        mergeConflict && 'The delivery job’s recorded merge conflicts with GitHub’s pull request state or merge commit.',
        externalMergeConflict && 'The verified external merge conflicts with GitHub’s pull request state.',
    ].filter(Boolean).join(' ');
}

export function withReservationConflict(explanation: ReservationExplanation, conflict: string): ReservationExplanation {
    return conflict ? { ...explanation, detail: `${explanation.detail} ${conflict}` } : explanation;
}

export function reservationHeld(project: OfficeSnapshot['project'], { key, evidence }: MajorReservation) {
    return project && (holdReason(project, key) || holdReason(project, `GH-${evidence.pr}`));
}

function stoppedWrite(state: OfficeSnapshot, work: WorkRef, job: TicketJob) {
    if (job.stop?.kind !== 'uncertain-effect') return false;
    const record = stoppedRecord(state, work, job.stage);
    return record?.stop?.kind === 'uncertain-effect' && !writerProcessFailure(state, job.id, record);
}

export function reservationWriteUnsettled(state: OfficeSnapshot, { evidence: { project, adoption, issue }, history, key }: MajorReservation,
    unsettled?: UnsettledEffects) {
    const work = (id: string): WorkRef => ({ projectId: project, kind: 'delivery', id });
    const pending = (id: string) => unsettled?.workKeys.has(workKey(work(id))) || unsettled?.attempts.has(id);
    // Replacing a handoff does not settle writes sent by the earlier one.
    return pending(adoption) || key && unsettled?.workKeys.has(workKey({ projectId: project, kind: 'issue', id: String(issue) })) ||
        history.some(job => pending(job.id) || job.mergeAttempt && !job.mergeCommit || stoppedWrite(state, work(job.id), job) ||
            job.boardUpdates?.some(update => update.status !== 'verified') ||
            job.steps.some(s => s.result.receipts && hasUncertainEffects(s.stage, s.result)));
}

export function hasActiveReservationAssignment(state: OfficeSnapshot, subject: MajorReservation, activeWork: readonly WorkRef[] = []) {
    const { coordination } = state;
    const { key, history, evidence } = subject;
    const active = (work: { key: string; status: string }) => work.key === key && ['queued', 'working'].includes(work.status);
    const deliveries = new Set(history.map(job => job.id));
    return !!(coordination?.requests?.some(active) || coordination?.listener?.reviews.some(active) ||
        state.workLog?.some(run => deliveries.has(run.requestId) && ['running', 'stopping'].includes(run.status)) ||
        activeWork.some(work => work.projectId === evidence.project &&
            (work.id === evidence.adoption || work.id === `ticket:${key}` || work.kind === 'delivery' && deliveries.has(work.id))));
}

/** The same reservation that prevents a later major from starting. A stopped job alone is not a reservation. */
export function majorReservation(state: OfficeSnapshot, record: DependabotAdoption) {
    const { project, coordination } = state;
    if (record.bot !== 'pin-courier' || !record.majorBranch || record.status === 'refused' ||
        record.status === 'withdrawn' || majorClosed(record, coordination?.jobs ?? [])) return;
    const { id, pr, issue, majorBranch: branch } = record;
    const url = `https://github.com/${project?.repository}/pull/${pr}`;
    const key = Number.isSafeInteger(issue) && issue > 0 ? `GH-${issue}` : '';
    const records = coordination?.adoptions?.filter(a => a.id === id || a.pr === pr || issue && a.issue === issue);
    const persisted = coordination?.jobs ?? [];
    const history = persisted.filter(j => j.pr === pr || j.key === key);
    const current = history.filter(j => j.status !== 'cancelled');
    const jobs = current.length ? current : history;
    const matches = (candidate: typeof jobs[number]) => {
        // Discovery saves the new job before it copies the observed branch and head.
        const discovering = candidate.status === 'queued' && candidate.stage === 'prepare-pr' &&
            candidate.branch === '' && candidate.head === '';
        const { id: jobId, admission } = candidate;
        return typeof jobId === 'string' && !!jobId.trim() && persisted.filter(j => j.id === jobId).length === 1 &&
            candidate.pr === pr && candidate.key === key && candidate.existingPR &&
            candidate.prUrl === url && (discovering || candidate.branch === branch) &&
            (!admission || admission.projectId === project?.id && admission.jobId === jobId && admission.key === key &&
                (admission.kind !== 'linked-pr' || admission.reference === url));
    };
    const job = current.length <= 1 && history.every(matches) ? jobs.at(-1) : undefined;
    const conflict = !project?.repository || !id || !Number.isSafeInteger(pr) || pr <= 0 ||
        !majorBranch(branch) || record.url !== url || records?.length !== 1
        ? 'The original project, branch and pull request do not identify one adoption.'
        : !key ? 'The adoption has no confirmed tracker.'
        : jobs.length && !job ? 'The delivery history does not match one pull request, branch and tracker.' : '';
    const identity = { project: project?.id ?? '', repository: project?.repository ?? '', target: project?.target ?? '',
        adoption: id ?? '', branch, pr, issue: issue ?? 0 };
    const dependents = conflict ? [] : persisted.filter(other => !history.includes(other) &&
        other.status !== 'completed' && other.status !== 'cancelled' &&
        (!other.admission || other.admission.projectId === identity.project));
    // The legacy parent PR field resolves to a job dependency when a matching handoff exists.
    const dependentWork = !!job && dependents.some(other => other.dependsOnPR === pr ||
        other.prerequisites?.some(({ condition, target }) => condition === 'job-completed' &&
            target.kind === 'delivery' && target.projectId === identity.project &&
            (target.id === key || history.some(handoff => handoff.id === target.id))));
    const dependentPull = dependents.some(other => !job && other.dependsOnPR === pr ||
        other.prerequisites?.some(({ condition, target }) => {
            if (condition !== 'pr-merged' || target.kind !== 'pr' || target.projectId !== identity.project) return false;
            const number = target.id.replace(/^(?:GH-|issue:|pr:)/, '');
            if (!/^\d+$/.test(number) || Number(number) !== pr) return false;
            const observed = coordination?.dependencyObservations?.find(observation =>
                observation.condition === condition && workKey(observation.target) === workKey(target));
            return !(observed?.exists && observed.complete && !observed.error);
        }));
    const evidence = { ...identity, ...(dependentPull && { dependentPull }), ...(job && { job: { id: job.id, head: job.head, status: job.status,
        ...(job.mergeCommit && { mergeCommit: job.mergeCommit }), ...(dependentWork && { dependentWork }),
        retired: hasExternalDeliveryReadback(job, `https://github.com/${identity.repository}/issues/${issue}`) } }) };
    return { key, url, job, history, evidence, conflict };
}
export type MajorReservation = NonNullable<ReturnType<typeof majorReservation>>;
