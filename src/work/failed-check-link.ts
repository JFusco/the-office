import { failedCheckUrl, packageAgeDetail, withoutPackageAgeDetail } from '../contracts/failed-check-diagnosis';
import type { TicketJob } from '../shared';

export function failedCheckLink(job: TicketJob | undefined, repository: string | undefined) {
    const diagnosis = job?.failedCheckDiagnosis;
    if (!job || !diagnosis?.visible || !repository || !/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(repository) ||
        diagnosis.repository !== repository || diagnosis.pr !== job.pr || diagnosis.head !== job.head ||
        !/^[a-f0-9]{40}$/.test(job.head) || job.stage !== 'merge' || !['blocked', 'interrupted'].includes(job.status) ||
        job.mergeAttempt || job.mergeCommit || job.mergeApprovalRequired || job.parked ||
        ![diagnosis.runId, diagnosis.checkId, diagnosis.attempt, diagnosis.pr].every(id => Number.isSafeInteger(id) && id > 0)) return;
    return failedCheckUrl(repository, diagnosis.runId, diagnosis.checkId);
}

/** Put the current deadline before the provider summary, including on older saved jobs. */
export function failedCheckDetail(job: TicketJob, repository: string | undefined, detail = job.detail) {
    const age = job.failedCheckDiagnosis?.packageAge;
    const base = withoutPackageAgeDetail(detail, age);
    if (!age || base === detail || !failedCheckLink(job, repository)) return base;
    return packageAgeDetail(age).trim() + ' ' + base;
}
