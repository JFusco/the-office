/** A check run and the Actions job it names, as two separate provider reads compare. */
export interface CheckJobAgreement {
    /** Both name the same job of the same run on the same head. */
    identity: boolean;
    /** Which of status, conclusion, start and completion time the two reads give differently. */
    differing: string[];
    /** Both reads give a known status and one says the check is not finished yet: it can finish between the two reads. */
    moving: boolean;
}

const STATE = ['status', 'conclusion', 'started_at', 'completed_at'] as const;
const positive = (value: unknown) => Number.isSafeInteger(value) && Number(value) > 0;
/** The provider's own names for a check that has not finished. A missing or unknown status is not one of them. */
const UNFINISHED = ['queued', 'in_progress', 'waiting', 'requested', 'pending'];
/** A status the provider is known to use for a check run. Both reads must give one for a check to count as still moving. */
export const isKnownCheckStatus = (status: unknown) => status === 'completed' || UNFINISHED.includes(status as string);

/**
 * Compares a check run with its Actions job. The check-run list and each job are read at different moments, so
 * a check that finishes in between is read as running in one and completed in the other: that is a check still
 * moving, not two records that disagree.
 */
export function checkJobAgreement(check: any, job: any, expected: { repository: string; head: string; runId: number }): CheckJobAgreement {
    const identity = job?.id === check.id && job.run_id === expected.runId && positive(job.run_attempt) && job.head_sha === expected.head && job.name === check.name &&
        job.html_url === check.details_url && job.check_run_url === `https://api.github.com/repos/${expected.repository}/check-runs/${check.id}`;
    return { identity, differing: STATE.filter(field => job?.[field] !== check[field]), moving: isKnownCheckStatus(check.status) && isKnownCheckStatus(job?.status) && (UNFINISHED.includes(check.status) || UNFINISHED.includes(job.status)) };
}

/** The check's canonical repository/run/job path, before any current attempt can be attributed to it. */
export function actionsRunId(check: any, repository: string): number | undefined {
    const match = typeof check.details_url === 'string' && check.details_url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/actions\/runs\/(\d+)\/job\/(\d+)$/);
    if (match && match[1] === repository && Number(match[3]) === check.id && positive(Number(match[2]))) return Number(match[2]);
}
