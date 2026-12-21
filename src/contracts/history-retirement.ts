/** Exact historical recovery hold plus the result of a fresh read-only check. */
export interface FailedNativeProof {
    caseKey: string;
    evidence: string;
    proof: string;
}
/** Explicit operator disposition, never proof of success or a corrected cause. */
export interface HistoryRetirement {
    kind: 'incomplete-history';
    at: string;
    requestId: string;
    recordSha256: string;
    reason: string;
    failedNative?: FailedNativeProof;
    completedNative?: true;
}
export interface HistoryRetirementIntent {
    acceptIncompleteHistory: true;
    reason: string;
    targets: { kind: 'maintenance' | 'investigation'; id: string; sha256: string; completedNative?: true; failedNative?: FailedNativeProof }[];
}
