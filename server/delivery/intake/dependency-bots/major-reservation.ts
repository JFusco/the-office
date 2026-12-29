import type { ReservationObservation } from '../../../../src/contracts/major-reservation';
import { workKey } from '../../../../src/contracts/work';
import type { DependabotAdoption, OfficeSnapshot } from '../../../../src/shared';
import { holdReason } from '../../../office/project-holds';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { majorBranch, majorClosed } from './major-lane';

export const trackerClosureDetail = 'The pull request closed while its tracker stayed open.';
export const dependentWorkDetail = 'Other delivery work is still waiting for this job to complete.';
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
type ReservationExplanation = Pick<ReservationObservation, 'reason' | 'detail' | 'next'>;

export function reservationFactConflict(facts: ReservationFacts, recordedMerge?: string) {
    const mergeConflict = recordedMerge && (facts.pull === 'open' || facts.pull === 'closed' ||
        facts.pull === 'merged' && facts.merge !== recordedMerge);
    return [
        facts.pull === 'conflict' && 'GitHub’s pull request details conflict with each other or with the original adoption.',
        facts.tracker === 'conflict' && 'GitHub’s tracker details conflict with the original adoption.',
        mergeConflict && 'The delivery job’s recorded merge conflicts with GitHub’s pull request state or merge commit.',
    ].filter(Boolean).join(' ');
}

export function withReservationConflict(explanation: ReservationExplanation, conflict: string): ReservationExplanation {
    return conflict ? { ...explanation, detail: `${explanation.detail} ${conflict}` } : explanation;
}

export function reservationHeld(project: OfficeSnapshot['project'], { key, evidence }: MajorReservation) {
    return project && (holdReason(project, key) || holdReason(project, `GH-${evidence.pr}`));
}

export function reservationWriteUnsettled({ evidence: { project, adoption, issue }, history, key }: MajorReservation,
    workKeys?: ReadonlySet<string>) {
    const pending = (id: string) => workKeys?.has(workKey({ projectId: project, kind: 'delivery', id }));
    // Replacing a handoff does not settle writes sent by the earlier one.
    return pending(adoption) || key && workKeys?.has(workKey({ projectId: project, kind: 'issue', id: String(issue) })) ||
        history.some(job => pending(job.id) || job.boardUpdates?.some(update => update.status !== 'verified') ||
            job.steps.some(s => s.result.receipts && hasUncertainEffects(s.stage, s.result)));
}

export function hasActiveReservationAssignment(state: OfficeSnapshot, key: string) {
    const { coordination } = state;
    const active = (work: { key: string; status: string }) => work.key === key && ['queued', 'working'].includes(work.status);
    return !!(coordination?.requests?.some(active) || coordination?.listener?.reviews.some(active));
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
    const history = coordination?.jobs?.filter(j => j.pr === pr || j.key === key) ?? [];
    const current = history.filter(j => j.status !== 'cancelled');
    const jobs = current.length ? current : history;
    const matches = (candidate: typeof jobs[number]) => {
        // Discovery saves the new job before it copies the observed branch and head.
        const discovering = candidate.status === 'queued' && candidate.stage === 'prepare-pr' &&
            candidate.branch === '' && candidate.head === '';
        return candidate.pr === pr && candidate.key === key && candidate.existingPR &&
            candidate.prUrl === url && (discovering || candidate.branch === branch);
    };
    const job = current.length <= 1 && jobs.every(matches) ? jobs.at(-1) : undefined;
    const conflict = !project?.repository || !id || !Number.isSafeInteger(pr) || pr <= 0 ||
        !majorBranch(branch) || record.url !== url || records?.length !== 1
        ? 'The original project, branch and pull request do not identify one adoption.'
        : !key ? 'The adoption has no confirmed tracker.'
        : jobs.length && !job ? 'The delivery history does not match one pull request, branch and tracker.' : '';
    const identity = { project: project?.id ?? '', repository: project?.repository ?? '', target: project?.target ?? '',
        adoption: id ?? '', branch, pr, issue: issue ?? 0 };
    const dependentWork = job && coordination?.jobs?.some(other => other !== job &&
        other.status !== 'completed' && other.status !== 'cancelled' &&
        other.prerequisites?.some(({ condition, target }) => condition === 'job-completed' &&
            target.projectId === identity.project && (target.id === job.id || target.id === job.key)));
    const evidence = { ...identity, ...(job && { job: { id: job.id, head: job.head, status: job.status,
        ...(job.mergeCommit && { mergeCommit: job.mergeCommit }), ...(dependentWork && { dependentWork }),
        retired: job.steps.some(s => s.stage === 'external-delivery-readback' && s.result.receipts?.some(r =>
            r.verified && !r.uncertain && r.action === 'external-delivery-readback' &&
            r.target === `https://github.com/${identity.repository}/issues/${issue}`)) } }) };
    return { key, url, job, history, evidence, conflict };
}
export type MajorReservation = NonNullable<ReturnType<typeof majorReservation>>;
