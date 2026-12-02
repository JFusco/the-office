import type { StopReason } from './work';
import type { StoppedCard } from './stopped-card';
import type { RefreshArtifact } from './stale-draft';
import type { PublishedTargetEpisode } from './published-target';

export interface FreshTargetInput {
    kind: 'original-stopped-update';
    job: string;
    worker: string;
    claim: string;
    pr: number;
    stopAt: string;
    stopSha256: string;
    published: string;
    retained: string;
    checkedTarget: string;
    target: string;
    snapshot: string;
    owner: string;
    release: string;
}

export interface FreshTargetStep {
    index: number;
    worker: string;
    digest: string;
    files: RefreshArtifact[];
    native?: string;
    workerDigest?: string;
}

export interface FreshTargetEpisode extends Pick<PublishedTargetEpisode, 'refusedPush' | 'forwardResult' | 'forwardProof'> {
    id: string;
    input: FreshTargetInput;
    project: string;
    repository: string;
    branch: string;
    worktree: string;
    targetBranch: string;
    loadedHash: string;
    admittedAt: string;
    originalStatus: 'blocked' | 'interrupted';
    originalStop: StopReason;
    originalDetail: string;
    card: StoppedCard;
    revision: string;
    history: string;
    historyLength: number;
    originalWorker: string;
    originalChecks: string;
    requirements: string;
    checks: string[];
    ownership: string;
    phase: 'writer' | 'review' | 'validate' | 'publish' | 'return-card' | 'finish-draft' | 'complete' | 'held';
    writerClaim?: string;
    reviewClaim?: string;
    validationClaim?: string;
    publicationClaim?: string;
    currentClaim?: string;
    integrated?: string;
    writer?: FreshTargetStep;
    review?: FreshTargetStep;
    validation?: FreshTargetStep;
    push?: { id: string; claim: string; prepared?: string };
    verifiedPush?: string;
    returned?: string;
    failure?: { at: string; phase: string; reason: string };
}
