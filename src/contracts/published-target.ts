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
    failedCandidate?: FailedCandidateReceipt;
    observations?: PublishedTargetObservation[];
    readbackClaim?: { stage: string; original: string; current: string };
    refusedPush?: { effect: string; claim: string; intent: string; head: string; expectedOld: string };
    forwardResult?: { effect: string; claim: string; intent: string; head: string; expectedOld: string; output: string; completionSha: string; nativeFiles: { path: string; digest: string }[] };
    forwardProof?: { path: string; sha256: string; ownership: string };
}

/** Permission to record evidence on one failed grant. This packet has no scheduler or publication authority. */
export interface PublishedTargetAdvance {
    job: string; episode: string; worker: string; claim: string; failureAt: string;
    published: string; retained: string; admittedTarget: string; target: string; release: string; previous: string;
}

export interface PublishedTargetObservation {
    id: string;
    input: PublishedTargetAdvance;
    observedAt: string;
    failure: { at: string; detail: string };
    writer: { id: string; claim: string; session: string; provider: string; fingerprint: string };
    parents: string[];
    push: string;
    pr: { number: number; head: string; base: string; conflicting: true };
    refs: { candidate: string; target: string };
    ancestry: { from: string; to: string; relationship: 'advanced' };
    ownership: string;
    field: { item: string; field: string; option: string; revision: string };
    effects: { digest: string; count: number };
    seal: string;
}

/** Captured by the original running claim before the ordinary refresh stop. */
export interface FailedCandidateReceipt {
    job: string; episode: string; retained: string; at: string; detailDigest: string;
    native: { worker: string; session: string; provider: string; claim: string; identity: string; binding: string; artifacts: string[] };
    seal: string;
}
