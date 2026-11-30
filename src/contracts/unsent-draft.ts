import type { StopReason } from './work';
import type { StoppedCard } from './stopped-card';

/** Operator authorization for one existing PR and one previously unsent head. */
export interface UnsentDraftBinding {
    job: string; stop: string; at: string; worker: string; head: string;
    published: string; target: string; snapshot: string; pr: number; release: string;
}

export interface PublishedDraftInput {
    job: string; stop: string; failureAt: string; claim: string; push: string; head: string;
    target: string; pr: number; revision: string; fromRelease: string; release: string;
}

export interface UnsentDraftRecovery {
    continuation?: { input: PublishedDraftInput; previousHash: string; failure: { at: string; detail: string }; admittedAt: string };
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
