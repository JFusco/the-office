import type { StopReason } from './work';
import type { StoppedCard } from './stopped-card';

/** Operator authorization for one existing PR and one previously unsent head. */
export interface UnsentDraftBinding {
    job: string; stop: string; at: string; worker: string; head: string;
    published: string; target: string; snapshot: string; pr: number; release: string;
}

export interface UnsentDraftRecovery {
    input: UnsentDraftBinding;
    project: string;
    repository: string;
    branch: string;
    worktree: string;
    targetBranch: string;
    loadedHash: string;
    originalStop: StopReason;
    card: StoppedCard;
    accepted: string;
    admittedAt: string;
    /** Bound before the first dispatch. Only its original receipt may subsequently be read back. */
    push?: { id: string; claim: string };
    claim?: string;
    failure?: { at: string; detail: string; uncertainIntent?: string };
    completedAt?: string;
}
