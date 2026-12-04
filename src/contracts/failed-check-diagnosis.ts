export interface FailedCheckIdentity {
    repository: string;
    pr: number;
    head: string;
    checkId: number;
    runId: number;
    attempt: number;
}

export interface PackageAgeFailure {
    packageVersion: string;
    publishedAt: string;
    cutoffAt: string;
    eligibleAt?: string;
}

/** Normalized facts for one bound execution, reused only after a current-attempt read. */
export interface FailedCheckDiagnosis extends FailedCheckIdentity {
    visible: boolean;
    step?: { number: number; startedAt: string; completedAt: string };
    packageAge?: PackageAgeFailure;
}

export function failedCheckUrl(repository: string, runId: number, jobId: number) {
    return `https://github.com/${repository}/actions/runs/${runId}/job/${jobId}`;
}
