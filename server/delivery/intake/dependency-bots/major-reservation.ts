import type { DependabotAdoption, OfficeSnapshot } from '../../../../src/shared';
import { majorBranch, majorClosed } from './major-lane';

/** The same reservation that prevents a later major from starting. A stopped job alone is not a reservation. */
export function majorReservation(state: OfficeSnapshot, record: DependabotAdoption) {
    const { project, coordination } = state;
    if (record.bot !== 'pin-courier' || !record.majorBranch || record.status === 'refused' ||
        record.status === 'withdrawn' || majorClosed(record, coordination?.jobs ?? [])) return;
    const { id, pr, issue, majorBranch: branch } = record;
    const url = `https://github.com/${project?.repository}/pull/${pr}`;
    const key = issue ? `GH-${issue}` : '';
    const records = coordination?.adoptions?.filter(a => a.id === id || a.pr === pr || issue && a.issue === issue);
    const jobs = coordination?.jobs?.filter(j => j.pr === pr || j.key === key) ?? [];
    const [candidate] = jobs;
    const job = jobs.length === 1 && candidate.pr === pr && candidate.key === key &&
        candidate.existingPR && candidate.prUrl === url && candidate.branch === branch ? candidate : undefined;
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
