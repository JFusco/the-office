/** Harness-owned identity of one editor assignment, frozen before the worker can act. */
export interface MaintenanceAcceptanceAttempt {
    id: string;
    runId: string;
    project: string;
    candidateKey: string;
    index: number;
    issue: number;
    branch: string;
    base: string;
    cloneId: string;
    step: number;
    policyDigest: string;
    watchVersion?: 2;
    openedAt: string;
    /** Exact cold-base request recorded before the first editor dispatch. */
    baseSupply?: { requestId: string; at: string; state: 'waiting' | 'queued' | 'prepared' };
    workerId?: string;
    head?: string;
    /** Exact returned proposal waiting only for deterministic independent checks. */
    validation?: { phase: 'verification' | 'supply-wait'; resumedAt?: string; head: string; workerId: string; at: string; sampledWatchSha256?: string };
    verdict?: { outcome: 'rejected'; detail: string; at: string }
        | { outcome: 'passed'; tree: string; messageSha256: string; artifactSha256: string; bundleDigest: string; at: string };
    /** Recorded only with the independent acceptance proof and the exact handback intent. */
    admitted?: { at: string; head: string };
    /** A refusal is a historical observation at its decision point, never a claim that Git rolled back. */
    holds?: { stage: 'ref-dispatch'; detail: string; at: string }[];
    observations?: { ref: string; index: 'matches' | 'differs' | 'unknown'; worktree: 'clean' | 'changed' | 'unknown'; at: string }[];
}

export interface MaintenanceAcceptance {
    version: 2;
    currentAttempt: string;
    attempts: MaintenanceAcceptanceAttempt[];
}
