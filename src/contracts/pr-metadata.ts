/** One metadata attempt on an unchanged published PR; independent of source-repair budgets. */
export interface PRMetadataRepair {
    id: string;
    origin: 'lead-pr' | 'original-recovery';
    phase: 'assessment' | 'publish' | 'review' | 'done' | 'blocked';
    bindingSha256: string;
    binding: {
        projectId: string; repository: string; jobId: string; key: string;
        pr: number; url: string; head: string; branch: string; base: string; worktree: string;
        inputSha256: string; findingIds: string[];
        before: { title: string; body: string }; beforeSha256: string;
        /** Only on a stale own-description takeover; absent on every other binding, so their digests are unchanged. */
        staleDescription?: StaleDescriptionProof;
        /** Explicit authorization for the exact legacy shared-login description revision. */
        attestation?: { id: string; advisoryIds: string[] };
        /** The published park and original issue revision rechecked before metadata publication. */
        publishedPark?: { step: number; at: string; issueUpdatedAt: string;
            suggestion?: { body: string; evidence: string[]; advisoryIds: string[]; base: string;
                cards: { update: import('../shared').BoardUpdate; revision: string }[] };
        };
    };
    original?: Omit<PRMetadataRecoveryIntent, 'jobId' | 'head'> & { requestId: string; historySha256: string; returnedEffects?: string[] };
    assessmentStartedAt?: string;
    assessmentClaimId?: string;
    scopeSha256?: string;
    assessment?: {
        workerId: string; claimId: string; sessionId: string; resultPath: string; resultSha256: string;
        outcome: 'repair' | 'unchanged' | 'blocked'; summary: string; evidence: string[];
        selected: { title: string; body: string } | null; proposalSha256: string;
    };
    /** Explicit read-only selection. The rejected native assessment remains intact. */
    refresh?: { previous: PRMetadataRepair['binding']; previousSha256: string;
        selection: NonNullable<PRMetadataRepair['correction']>; updateSha256: string };
    /** Prior refreshes whose verified draft and preparation preceded another conflict. */
    refreshHistory?: NonNullable<PRMetadataRepair['refresh']>[];
    correction?: { jobId: string; repairId: string; contentSha256: string; scopeSha256: string };
    priorScopes?: { selection: NonNullable<PRMetadataRepair['correction']>; review: NonNullable<PRMetadataRepair['review']>;
        reviewedAfterStep: number; context: NonNullable<import('../shared').TicketJob['reviewContext']> }[];
    publishedAfterStep?: number;
    reviewedAfterStep?: number;
    review?: { workerId: string; resultPath: string; resultSha256: string; claimId: string };
}
/** A pull request's description edit history as one fingerprint, with its count and last edit. */
export interface DescriptionRevision { sha256: string; edits: number; lastEditId: string | null; lastEditedAt: string | null }
/** The Office write the live description is attributed to: a saved Effect, or a maintenance run's draft worker. */
export type DescriptionSource = { kind: 'effect'; effectId: string; operation: string } | { kind: 'maintenance'; runId: string; step: number; workerId: string };
/** Why the harness may refresh a description the lint accepts: the Office wrote it for an earlier head and nobody edited it since. */
export interface StaleDescriptionProof {
    route: 'stale-own-description';
    /** The head the live description was written for; an ancestor of the bound head. */
    head: string;
    source: DescriptionSource;
    /** Digest of the live `{title, body}`, which is the binding's `before`. */
    contentSha256: string;
    /** The edit history read at admission; publication stops when it has changed. */
    revision: DescriptionRevision;
}
export interface AttestedMetadataSelection {
    jobId: string;
    pr: number;
    head: string;
    priorEffect: string;
    blockEffect: string;
    titleBodySha256: string;
    revisionSha256: string;
    editId: string;
    editedAt: string;
    authorization: { attestationRef: string; coordinationRef: string; sha256: string };
}

export interface AttestedMetadataRecheck {
    id: string;
    at: string;
    actor: 'operator';
    selection: AttestedMetadataSelection;
    repository: string;
    branch: string;
    base: string;
    priorHead: string;
    priorRepair: string;
    priorSha256: string;
    stop: { step: number; resultSha256: string; inputSha256: string; episodeId: string; episodeStop: string };
    advisoryIds: string[];
    releasedCard?: {
        project: string; item: string; field: string; option: string; revision: string;
        dispatch: string; settledAt: string;
    };
    consumedBy?: string;
    postWriteRevision?: DescriptionRevision;
    firstPostWriteHistory?: { revision: DescriptionRevision; edits: PatchEdit[]; contentSha256: string; matched: boolean };
}

export interface PRMetadataRecoveryIntent {
    jobId: string; head: string; workerId: string; parkAt: string; parkSha256: string;
    proposal: { path: string; sha256: string; bytes: number };
    authorization: { reference: string; sha256: string };
}


/** Public evidence on an App PATCH Effect. The enclosing row owns the id, adapter, dispatch time and pinned writer. */
export interface PatchTarget {
    repository: string; number: number; url: string; base: string; branch: string; head: string;
    beforeSha256: string; selectedSha256: string; bodyChanged: boolean;
}
export interface PatchEdit {
    id: string; createdAt: string; editedAt: string; deletedAt: string | null;
    editor?: { login: string; id: string | null; type?: string; databaseId?: number | null } | null;
}
export interface PatchSnapshot {
    repository: string; number: number; url: string; state: string; base: string; branch: string; head: string;
    contentSha256: string; createdAt: string; includesCreatedEdit: boolean; revision: DescriptionRevision; edits: PatchEdit[];
}
export type PatchHistoryRead = { at: string; history: PatchSnapshot } | { at: string; unavailable: string };
export interface PatchResponse {
    at: string; number?: number; url?: string; head?: string; base?: string; branch?: string; repository?: string; contentSha256?: string;
}
export interface PatchObservation {
    version: 1;
    target: PatchTarget;
    /** Even an observed App edit cannot distinguish an outside holder of the same App credential. */
    authorship: 'unproved';
    before?: PatchHistoryRead;
    invokedAt?: string;
    returnedAt?: string;
    firstRead?: {
        source: 'dispatch' | 'reconciliation'; startedAt: string; status: 'incomplete' | 'observed';
        response?: PatchResponse; content?: { at: string; outcome: 'matched' | 'refused' | 'failed'; detail?: string };
        after?: PatchHistoryRead; comparison?: string;
    };
}
