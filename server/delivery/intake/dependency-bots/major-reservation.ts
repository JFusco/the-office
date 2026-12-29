import type { DependabotAdoption, OfficeSnapshot } from '../../../../src/shared';
import { majorBranch, majorClosed } from './major-lane';

export const trackerClosureDetail = 'The pull request closed while its tracker stayed open.';
export const competingAssignment = {
    reason: 'wait',
    detail: 'Another assignment is still responsible for this work.',
    next: 'The Office will check again after that assignment finishes.',
} as const;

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
    const key = issue ? `GH-${issue}` : '';
    const records = coordination?.adoptions?.filter(a => a.id === id || a.pr === pr || issue && a.issue === issue);
    const history = coordination?.jobs?.filter(j => j.pr === pr || j.key === key) ?? [];
    const current = history.filter(j => j.status !== 'cancelled');
    const jobs = current.length ? current : history;
    const [candidate] = jobs;
    // Discovery saves the new job before it copies the observed branch and head.
    const discovering = candidate?.status === 'queued' && candidate.stage === 'prepare-pr' &&
        candidate.branch === '' && candidate.head === '';
    const job = jobs.length === 1 && candidate.pr === pr && candidate.key === key &&
        candidate.existingPR && candidate.prUrl === url && (discovering || candidate.branch === branch) ? candidate : undefined;
    const conflict = !project?.repository || !id || !Number.isSafeInteger(pr) || pr <= 0 ||
        !majorBranch(branch) || record.url !== url || records?.length !== 1
        ? 'The original project, branch and pull request do not identify one adoption.'
        : !Number.isSafeInteger(issue) || issue <= 0 ? 'The adoption has no confirmed tracker.'
        : jobs.length && !job ? 'The delivery history does not match one pull request, branch and tracker.' : '';
    const identity = { project: project?.id ?? '', repository: project?.repository ?? '', target: project?.target ?? '', adoption: id, branch, pr, issue };
    const evidence = { ...identity, ...(job && { job: { id: job.id, head: job.head, status: job.status,
        retired: job.steps.some(s => s.stage === 'external-delivery-readback' && s.result.receipts?.some(r =>
            r.verified && !r.uncertain && r.action === 'external-delivery-readback' &&
            r.target === `https://github.com/${identity.repository}/issues/${issue}`)) } }) };
    return { key, url, job, evidence, conflict };
}
export type MajorReservation = NonNullable<ReturnType<typeof majorReservation>>;
