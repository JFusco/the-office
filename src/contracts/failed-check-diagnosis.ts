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
    pnpmPreInstallSha256?: string;
    packageAge?: PackageAgeFailure;
}

export function failedCheckUrl(repository: string, runId: number, jobId: number) {
    return `https://github.com/${repository}/actions/runs/${runId}/job/${jobId}`;
}

function packageAgeCause(age: PackageAgeFailure) {
    return ` Quality dependency installation failed because pnpm’s minimum release age rule rejected ${age.packageVersion}, published at ${age.publishedAt}.`;
}

export function packageAgeDetail(age: PackageAgeFailure) {
    return packageAgeCause(age) + (age.eligibleAt
        ? ` The package first meets the observed age rule at ${age.eligibleAt}.`
        : ` The observed cutoff was ${age.cutoffAt}.`);
}

export function withoutPackageAgeDetail(detail: string, age: PackageAgeFailure | undefined) {
    if (!age || !detail.startsWith('Current-head checks failed: ')) return detail;
    const suffix = packageAgeDetail(age);
    if (detail.endsWith(suffix)) return detail.slice(0, -suffix.length);
    // Older diagnoses with no eligibility time stored only the cause sentence.
    const cause = packageAgeCause(age);
    return !age.eligibleAt && detail.endsWith(cause) ? detail.slice(0, -cause.length) : detail;
}
