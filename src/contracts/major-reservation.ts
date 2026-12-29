export interface ReservationObservation {
    at: string;
    project: string;
    repository: string;
    /** Recorded target branch. Earlier observations require a fresh PR read for merge reuse. */
    target?: string;
    adoption: string;
    branch: string;
    pr: number;
    issue: number;
    job?: { id: string; status: string; head: string; retired: boolean; mergeCommit?: string; dependentWork?: boolean };
    dependentPull?: boolean;
    pull: 'open' | 'merged' | 'closed' | 'unknown' | 'conflict';
    head?: string;
    merge?: string;
    landing?: import('../../server/delivery/intake/dependency-bots/owner-landing').LandingVerdict;
    /** Affirmative integration evidence retained separately from the current poll's verdict. */
    integrationConflict?: NonNullable<import('../../server/delivery/intake/dependency-bots/owner-landing').LandingVerdict['proof']>;
    failedPush?: { merge: string; runs: import('../../server/delivery/closeout/target-push').PushEvidence['runs'] };
    tracker?: 'open' | 'closed' | 'unknown' | 'conflict';
    reason: 'wait' | 'evidence' | 'decision';
    detail: string;
    next: string;
}
