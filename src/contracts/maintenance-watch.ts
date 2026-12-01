/** Persisted only for an editor explicitly admitted to the scheduled metadata watch. */
export interface SampledWatchBinding {
    attemptId: string;
    cloneId: string;
    policyDigest: string;
}

/** The journal digest binds this reading to the exact prefix observed by the supervisor. */
export interface SampledWatchReceipt extends SampledWatchBinding {
    version: 2;
    journalSha256: string;
    /** The trusted native worker observed from spawn through ordinary drain. */
    workerId?: string;
    possibleHolders: number;
    remainingHolders: number;
}
