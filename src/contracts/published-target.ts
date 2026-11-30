import type { StaleDraftRefresh } from './stale-draft';
import type { UnsentDraftRecovery } from './unsent-draft';

/** One operator disposition on an already published, reviewed PR. Older grants and claims remain sealed. */
export interface PublishedTargetInput {
    job: string; stop: string; failureAt: string; previous: string; pr: number;
    published: string; push: string; baseline: string; oldTarget: string; target: string;
    snapshot: string; revision: string; owner: string; release: string;
}

export interface PublishedTargetEpisode {
    id: string;
    input: PublishedTargetInput;
    ownership: string;
    historyLength: number;
    previousRefresh: StaleDraftRefresh;
    previousDraft?: UnsentDraftRecovery;
    previousDigest: string;
    supersededAt?: string;
    readbackClaim?: { stage: string; original: string; current: string };
    refusedPush?: { effect: string; claim: string; intent: string; head: string; expectedOld: string };
    forwardResult?: { effect: string; claim: string; intent: string; head: string; expectedOld: string; output: string; completionSha: string; nativeFiles: { path: string; digest: string }[] };
    forwardProof?: { path: string; sha256: string; ownership: string };
}
