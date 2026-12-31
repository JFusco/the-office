import type { Continuation, HarnessRequest, Prerequisite, QueueTiming, ReconciliationRequest, SchedulerState, ProgressionItem, WorkFailure } from './contracts/work';
import type { ConfirmedSegment, ObservationGap, TimeLedgerState } from './contracts/timing';
import type { GoalProgress, DailyCTOSummary } from './contracts/leadership';
import type { ProjectReadiness } from './contracts/health';
import type { OwnerSteps } from './contracts/owner-steps';
export type * from './contracts/health';
export type * from './contracts/work';
export { workKey } from './contracts/work';
export type * from './contracts/timing';
export type * from './contracts/leadership';
export type * from './contracts/knowledge';
import { PERSONAS } from './contracts/people';
export type * from './contracts/people';
export { PERSONAS, OWNER, DEPARTMENTS, EMPLOYEE_IDS } from './contracts/people';
export const STAGES = ['mailbox', 'understand', 'enhance', 'plan', 'plan-review', 'implement', 'code-review', 'draft-pr', 'preview', 'qa', 'repair', 'repair-review', 'retest', 'publish', 'ci', 'ci-diagnose', 'ready-for-staging', 'staging-qa', 'complete'] as const;
export type Stage = typeof STAGES[number];
export type Role = 'pm' | 'developer' | 'lead' | 'qa' | 'cto' | 'it' | 'analyst' | 'knowledge';
export interface WorkApproach {
    plan: 'none' | 'brief' | 'reviewed';
    review: 'none' | 'focused' | 'full';
    validation: 'developer-checks' | 'independent-checks' | 'browser';
    checks: string[];
    reason: string;
}
export interface ApproachDecision {
    role: Role;
    stage: string;
    at: string;
    approach: WorkApproach;
}
export interface OfficeProject {
    id: string;
    name: string;
    provider: 'azure' | 'github';
    repo: string;
    repository: string;
    target: string;
    goalEvidencePaths?: string[];
    /** Optional harness validation commands (argv, no shell); default is the repository's `verify:ci`. */
    checks?: { name: string; command: string[]; timeoutMs?: number }[];
    board?: {
        name: string;
        url: string;
    };
    githubProject?: {
        owner: string;
        number: number;
        url: string;
        priorityFieldId?: string;
    };
    /** Automation sources whose open PRs the Office adopts without a person moving each card. Omitted on a hands-off GitHub project: all of them; `[]`: none. */
    autoAdopt?: ('dependabot' | 'pin-courier' | 'wiki-sync')[];
}
export interface PickupBoardValue {
    project: string;
    field: string;
    item: string;
    option: string;
    revision: string;
}
export interface AssignedIssue {
    priority?: string;
    pickupBoard?: PickupBoardValue;
    observedBacklogPromotion?: string;
    linkedPickup?: boolean;
    dashboardDisposition?: 'informational' | 'unverified' | 'candidate';
    /** GitHub owners observed together in the complete issue read. */
    assignees?: string[];
    /** Visible only to keep an existing delivery under its admitted human after a setting change. */
    observationOnly?: boolean;
    key: string;
    summary: string;
    url: string;
    assignee: string;
    status: string;
    statusId: string;
    updated: string;
    type: string;
    subtask: boolean;
    pickupStatus?: string;
}
export interface ReadRetry {
    /** For a delivery job, a GitHub quota refusal saved at its stop: `provider-limit`, its absolute `retryAt` and the dispatched call's diagnostic. */
    failure?: WorkFailure;
    attempts: number;
    nextAt: string;
    history: {
        at: string;
        detail: string;
        githubFailure?: import('./contracts/work').GitHubFailure;
    }[];
    exhausted: boolean;
    /** Delivery jobs only: the stage and full head this budget belongs to. A record without them predates scoping. */
    stage?: string;
    head?: string;
    /** Delivery jobs only: the counted allowance that applied when the last retry was planned. */
    limit?: number;
    /** Delivery jobs only: the GitHub quota episode at this stage and head, from its first attributable refusal. */
    quota?: { since: string; principal?: string; resource?: string };
    /** Delivery jobs only: the stop and work a planned retry is for, kept through queueing (`server/delivery/attempts/retry-binding.ts`). */
    binding?: DeliveryRetryBinding;
    /** Delivery jobs only: the latest failed read since the first stop of this budget; `history` keeps every stop's own detail. */
    latest?: { at: string; detail: string };
    /** Delivery jobs only: a planned retry the harness took back, why, and the stop it was for; that stop is a person's. */
    withdrawn?: { at: string; reason: string; stop: string };
}
export interface BasePreflightRead {
    /** Original delivery claim and digest of its job, candidate and admitted owners. */
    claim: string;
    identity: string;
    kind: 'issue' | 'pr' | 'board';
    item?: string;
    /** The issue-card write settled before the distinct PR-card read failed. */
    settledBoard?: Pick<BoardUpdate, 'project' | 'item' | 'field' | 'option'> & {
        operation: string;
        effect: string;
        updateAt: string;
        revision: string;
    };
}
/** What one planned delivery retry is bound to: the job, its stop, its work and why it was admitted. */
export interface DeliveryRetryBinding {
    job: string;
    /** `stop.at` of the stop the retry was planned for. */
    stop: string;
    stage: string;
    head: string;
    pr: number;
    branch: string;
    worktree: string;
    /** `read`: a review stage; `draft`: an ordinary draft publication; `board`: a draft whose saved card moves are only read back. A base preflight revalidates an owned PR before ordinary admission. */
    mode: 'read' | 'draft' | 'board' | 'base-preflight';
    preflight?: BasePreflightRead;
    reason: string;
    /** Board recovery only: the saved card moves it reads back, by identity. */
    updates?: { item: string; field: string; option: string; at: string }[];
    /** The job's detail when the retry was queued, restored when it is withdrawn. */
    detail?: string;
    queuedAt?: string;
    /** The scheduler claim that entered the retry. */
    claim?: string;
}
export interface AssignmentReview {
    featureBinding?: import('./contracts/features').FeatureBinding;
    assessmentHold?: {kind: 'planning'; featureId: string; reason: string} | {kind: 'assessing'; episodeId: string; deadline: string | null; reason: string};
    legacyDependencyReviewPending?: boolean;
    parentReviewId?: string;
    prerequisites?: Prerequisite[];
    prerequisiteError?: string;
    resumedFor?: string;
    failure?: WorkFailure;
    timing?: QueueTiming[];
    itRecoveryAttempts?: number;
    retry?: ReadRetry;
    id: string;
    key: string;
    summary: string;
    url: string;
    queuedAt: string;
    startedAt: string;
    endedAt: string;
    status: 'queued' | 'working' | 'ready' | 'owned' | 'blocked' | 'cancelled' | 'interrupted' | 'held';
    detail: string;
    owner: string;
    workRequested?: 'automatic' | 'manual';
    operatorRecheckAt?: string;
    prNumber?: number;
    bridgeRetryVersion?: number;
}
export interface DailyCheckpoint {
    /** Times this checkpoint's maintenance was tried again after a run that never started. */
    startRetries?: number;
    continuationId?: string;
    reconciliation?: ReconciliationRequest;
    id: string;
    date: string;
    dueAt: string;
    requestedAt: string;
    startedAt: string;
    endedAt: string;
    status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted';
    runId: string;
    detail: string;
    retryAt?: string;
    repairResume?: {
        issue: number;
        nextCheckAt: string;
        needsFollowup: boolean;
    };
}
export interface PickupPolicy {
    enabled: boolean;
    status: string;
}
export interface BoardUpdate {
    stage: string;
    head: string;
    project: string;
    item: string;
    field: string;
    option: string;
    target: string;
    at: string;
    status: 'pending' | 'verified' | 'uncertain';
    /** Correlation recorded when this bound card write reported uncertainty. */
    uncertainEffect?: string;
    detail: string;
    /**
     * A complete, claim-bound read of the saved item and field that found another option: the move did not
     * land and is not resent. Kept until a person resolves it; the update itself stays as it was saved.
     */
    readBack?: { outcome: 'not-at-target'; observed: string; at: string };
}
/** A code-owned review/repair/activation continuation; no pending source finding is accepted by this record. */
export interface ImplementationContinuation {
    sourceConfig?: {
        attempts: number; maxAttempts: 2; originalWorkId: string; proofPath: string; proofSha256: string;
        sourceId: string; baseline: Record<string, unknown>; retryAt: string;
        findingIds: string[]; proposal?: { entry: Record<string, unknown>; coverage: string; evidence: string[] };
        proposalSha256?: string; reviewedSha256?: string; attemptOpen?: boolean;
        history?: {path: string; sha256: string}[];
        proposalProof?: {path: string; sha256: string}; reviewProof?: {path: string; sha256: string};
        reservation?: {claimId: string; phase: 'repair' | 'technical-review'; head: string; stage: string; at: string; priorAttempts: number; proposalSha256: string; providerVersion: string};
        readRetry?: ReadRetry;
        readRetryProof?: {path: string; sha256: string};
    };
    originalWorkId: string;
    originalHead: string;
    noteIds: string[];
    scopeSha256: string;
    proofPath: string;
    proofSha256?: string;
    phase: 'technical-review' | 'repair' | 'activation' | 'acceptance';
    pendingFindingIds: string[];
    repairFindingIds: string[];
    round: number;
    maxRounds: 3;
}
export interface DependabotWriterBinding {
    projectId: string;
    repository: string;
    jobId: string;
    issue: number;
    trackingId: string;
    alert: number;
}

export interface TicketJob {
    operatorReviewId?: string;
    triageEffect?: string;
    priority?: string;
    /** Exact tracking identity saved before the first alert read. */
    dependabotWriterBinding?: DependabotWriterBinding;
    /** GitHub's fixed observation on the original job; closeout obtains independent proof. */
    dependabotWriterObservation?: DependabotWriterBinding & { state: 'fixed'; observedAt: string; fixedAt: string | null };
    dependabotWriterWait?: { reason: string; nextCheckAt: string; fixedHandoff: boolean };
    stageEnqueuedAt?: string;
    technicalReviewWriter?: import('../server/delivery/pipeline/technical-review/assignment').WriterHandoff;
    /** The park return a review start at `stage` answers with one board move: a technical review's attempt, or the park's own time. A saved return with no stage is a candidate review's. */
    technicalReviewResume?: { attempt: string; head: string; pickup: string; stage?: 'review' | 'lead-pr' };
    technicalReviewCredit?: { attempt: string; writerSha256: string; step: number };
    accountQuotaWait?: { worker: string; stage: string; until: string; detail: string; unavailable?: boolean };
    /** Human GitHub owners at intake. Historical jobs retain the original pickup account. */
    admittedAssignees?: string[];
    backlogRetired?: boolean;
    stoppedCard?: import('./contracts/stopped-card').StoppedCard;
    /** Last recorded stop; meaningful only while the job is blocked, interrupted or watching. */
    stop?: import('./contracts/work').StopReason;
    qaProtocol?: 'office-v1';
    admission?: import('./contracts/work').DeliveryAdmission;
    improvementId?: string;
    featureBinding?: import('./contracts/features').FeatureBinding;
    featureFloor?: { review: 'focused' | 'full'; validation?: WorkApproach['validation']; checks?: string[] };
    ciRepairs?: import('./contracts/ci-repair').CIRepair[];
    failedCheckDiagnosis?: import('./contracts/failed-check-diagnosis').FailedCheckDiagnosis;
    prMetadataRepair?: import('./contracts/pr-metadata').PRMetadataRepair;
    prMetadataRepairHistory?: import('./contracts/pr-metadata').PRMetadataRepair[];
    attestedMetadataRecheck?: import('./contracts/pr-metadata').AttestedMetadataRecheck;
    adoptedRepairCheckout?: import('./contracts/ci-repair').RepairCheckout;
    initialDraftConflict?: Readonly<{ originalWorkId: string; head: string; pr: number; proofPath: string; proofSha256: string }>;
    scopeRepairResumes?: { intentId: string; originalWorkId: string; head: string; proofPath: string; proofSha256: string; checkpointSha256: string; findingIds: string[]; afterStep: number; at: string }[];
    savedPrerequisiteHandoff?: { originalWorkId: string; fromHead: string; head: string; stage: 'implement' | 'scope-repair'; proofPath: string; proofSha256: string; findingIds: string[]; at: string };
    scopeRepairReadback?: { intentId: string; originalWorkId: string; fromHead: string; head: string; proofPath: string; proofSha256: string; outsideSourceIds: string[]; at: string };
    closeoutRecovery?: {
        kind?: 'core-passed' | 'cleanup-uncertain';
        originalWorkId: string; originalSessionId: string; intentId: string;
        proofPath: string; proofSha256: string; checkpointSha256: string; cleanupRequestId: string;
        status: 'cleanup-pending' | 'complete';
        operations: Record<string, { effectId: string; processId?: number; localResumption?: { proofPath: string; proofSha256: string; attempt: 1; processId?: number; startedAt: string; endedAt?: string; error?: string } }>;
        at: string;
    };
    implementationContinuation?: ImplementationContinuation;
    discoveryRecoveryHistory?: NonNullable<TicketJob['discoveryRecovery']>[];
    discoveryRecovery?: { requestId: string; originalWorkId: string; originalSessionId: string; baseline: string; noteId: string; findingIds: string[]; at: string };
    implementationRecovery?: { workId: string; kind: 'candidate' | 'preflight'; at: string };
    prerequisites?: Prerequisite[];
    reconciliation?: ReconciliationRequest;
    timing?: QueueTiming[];
    candidateBase?: string;
    /** The original refused writer whose clean candidate yielded to a natively linked PR. */
    quotaAdoption?: { job: string; worker: string; claim: string; stage: 'implement'; repository: string; ticket: string;
        candidate: { branch: string; head: string; worktree: string }; originalStop?: import('./contracts/work').StopReason; originalDetail: string;
        pr: number; branch: string; head: string; at: string };
    /** Writer stage runs the harness abandoned and restarted from the accepted head; their work is kept under `ref`. */
    writerRestarts?: import('./contracts/writer-restart').WriterRestart[];
    /** Writer results returned for a `[skip release]` package change, keyed by refused work ID; absent counts as zero. */
    releaseMarkerReturns?: Record<string, import('./contracts/release-marker').ReleaseMarkerReturn>;
    /** One restart past the ordinary allowance, granted after a verified fix; absent on jobs saved before it existed. */
    repairRelease?: import('./contracts/writer-restart').WriterRepairRelease;
    /** The stopped writer run the harness would not restart, and why; other recovery owns it. */
    writerRestartDeclined?: { workId: string; reason: string; at: string };
    /** Why the last pre-restart read of the branch or PR failed; cleared when the read succeeds. */
    writerRestartReadError?: string;
    ownerCompletionWait?: { stopAt: string; detail: string };
    candidateRecovery?: {
        head: string;
        findingIds: string[];
        summary: string;
    };
    ciFollowupKey?: string;
    ciPublisherRecovery?: import('./contracts/publisher-recovery').PublisherRecovery;
    ciRecoveryAttemptAt?: string;
    ciDiagnosticInput?: import('./contracts/workflow-log-input').WorkflowLogInput;
    ciDiagnosticAssignment?: import('./contracts/workflow-log-input').WorkflowLogAssignment;
    ciRecoveryAssignee?: string;
    workflowRecoveryAudits?: import('./contracts/workflow-recovery-audit').WorkflowRecoveryAudit[];
    ciRecoveryNoWriteProof?: { attemptAt: string; originalWorkerId: string; readerWorkerId: string; evidencePath: string; sha256: string };
    mergeScannerRetry?: { runId: number; attempt: number; head: string; evidencePath: string };
    repairReason?: 'conflicts' | 'ci' | 'source';
    repairCycle?: DeliveryRepairCycle;
    /** One Morgan read-back of a refused unpublished repair diagnosis, reserved before Sam runs. */
    diagnosisReadback?: {
        original: string; request: string; claim: string; packet: string; input: string;
        reader?: string; verdict?: 'confirmed' | 'blocked'; summary?: string;
    };
    mergeApprovalRequired?: boolean;
    mergeAuthorization?: {
        head: string;
        at: string;
    };
    boardUpdates?: BoardUpdate[];
    baseBoardPreflight?: import('./contracts/base-board-preflight').BaseBoardPreflight;
    baseRefreshResume?: { localHead: string; publishedHead: string; requestId: string; publisherDecision?: string; wikiBase?: import('./contracts/work').HarnessRequest['wikiBase'] };
    /**
     * A model returned a genuine human decision, or the harness parked a pull request edit it may not make; the
     * card sits in Block until Joe moves it back to Ready. A harness-worded park also keeps the resume instruction
     * its comment gives and that comment's decision marker (`server/delivery/parking/park-unadmitted-metadata.ts`),
     * and, from issue 511 on, what it was decided on and its route (`metadata`). While it is unpublished it keeps
     * the writes sent and not yet read back with their errors (`unconfirmed`), why it sends nothing more
     * (`stopped`), a failed live check of its decision comment (`commentReadError`), the observation order
     * (`readBackChecked`), the read-back state of an outstanding finishing pass (`readBackQueued`), and the
     * sent-write state a continuation with nothing left to read was last queued for (`continuationQueued`).
     */
    refusalPickup?: {
        step: number; lane: string; observed?: PickupBoardValue; claim?: string; dispatched?: true;
        /** A quota wait before worker launch. Only the original verified move may be reused. */
        quotaMove?: { effect: string; claim: string };
    };
    parked?: { refusalStep?: number; stage: string; reason: string; at: string; published: boolean; release?: ReleaseWait; releaseCheckedAt?: string; releaseBaselineAt?: string; releaseFound?: string; instruction?: string; marker?: string;
        technicalReview?: { attempt: string; step: number; head: string; pickup: string; pickupEnabled?: boolean; blockVerified?: boolean; supersededAt?: string };
        metadata?: import('./contracts/metadata-park').MetadataParkBinding; unconfirmed?: { write: string; error: string }[]; stopped?: string; commentReadError?: string; readBackChecked?: number; readBackQueued?: string; continuationQueued?: string };
    /** Harness parks released for review or recovery, including published returns through pickup (pickupReturn), with when and why. */
    releasedParks?: (NonNullable<TicketJob['parked']> & { releasedAt: string; releaseReason: string; pickupReturn?: true })[];
    /** Times the harness returned this job to the pickup lane after its npm release wait was met. */
    releaseUnparks?: number;
    /** The step whose sign-in wait the harness already returned to pickup once (`server/delivery/parking/sign-in-unpark.ts`). */
    signInUnparkedStep?: number;
    /** How many times the harness returned this job to pickup for an observed sign-in. */
    signInUnparks?: number;
    approach?: WorkApproach;
    decisions?: ApproachDecision[];
    skippedStages?: Record<string, string>;
    reviewContext?: {
        metadataSha256?: string;
        metadataWorkerId?: string;
        head: string;
        issueUpdatedAt: string;
        prUpdatedAt: string;
        baseSha: string;
        publisherTarget?: { tip: string; merge: string };
        target: string;
        step: number;
    };
    retry?: ReadRetry;
    id: string;
    key: string;
    requestedAt: string;
    status: 'queued' | 'working' | 'blocked' | 'interrupted' | 'watching' | 'completed' | 'cancelled';
    stage: 'ci-recovery' | 'implement' | 'scope-repair' | 'update-base' | 'review' | 'validate' | 'draft' | 'lead-pr' | 'prepare-pr' | 'merge' | 'closeout';
    mergeIntentId?: string;
    mergeAttempt?: {
        head: string;
        at: string;
    };
    detail: string;
    head: string;
    worktree: string;
    branch: string;
    pr: number;
    prUrl: string;
    existingPR?: boolean;
    /** Removal of the Office-created worktree and branches after closeout or Backlog retirement. */
    /** `created`: the removal covered a candidate a maintenance run created (`server/delivery/candidate/maintenance-candidate.ts`). */
    candidateCleanup?: { status: 'pending' | 'done' | 'skipped'; detail: string; at: string; created?: boolean; keptLocal?: boolean; keptRemote?: boolean; retired?: boolean };
    dependsOnPR?: number;
    updatedAt?: string;
    automaticStatus?: string;
    mergeCommit?: string;
    /**
     * A verified merge that predates every enabled merge-notice destination, so it gets no notice under `policy`, a
     * fingerprint of the notice settings. Merge-notice observation skips the job while each bound value still holds
     * and discards the marker once one changes (`server/conversations/no-merge-notice.ts`); absent on older jobs.
     */
    noMergeNotice?: { repository: string; issue: number; pr: number; mergeCommit: string; mergedAt: string; policy: string; at: string };
    /** The head for which a maintenance-verified draft was last sent back to the prepare stage to be marked ready; once per head. */
    draftPromotionHead?: string;
    /** The last time a stop after an accepted conflict assessment was queued again, once per running revision (`server/delivery/recovery/undispatched-assessment.ts`). */
    assessmentRedispatch?: { revision: string; step: number; at: string; dispatchedAt?: string };
    /** Set when the QA gate refused a passing QA result: the step that holds it and the human inputs QA ran on. */
    qaGateRefusal?: { step: number; inputSha256: string; at: string; workerKnowledge?: import('./contracts/knowledge-outcomes').WorkerKnowledgeLink };
    /** The last time a QA result the gate refused and now accepts was queued again, once per running revision (`server/delivery/recovery/refused-qa-result.ts`). */
    qaCaseReadback?: import('./contracts/qa-case-attestation').QACaseReadback;
    qaReaccept?: { revision: string; step: number; at: string; usedAt?: string; declined?: string };
    lastPRFingerprint?: string;
    reviewInputSha256?: string;
    steps: {
        workerId?: string;
        nativeResultSha256?: string;
        /** The unchanged proposal, checkout and human inputs a planning handoff covers. */
        planningSha256?: string;
        major?: { candidate: string; root: string; seal: string };
        supplementalQA?: { candidate: string; number: number; origin: string; originRoot: string; source: string; queuedAt: string;
            state: 'queued' | 'running' | 'passed' | 'failed'; root?: string; claim?: string; execution?: string; worker?: string;
            artifacts?: Record<string, string> };
        supplementalRefusal?: { candidate: string; root: string; source: string };
        supplementalEnvironment?: { attempt: number; diagnostic: string };
        /** The complete stopped review is history. Only a new lead-pr assessment can supply a verdict. */
        reviewCitation?: {
            reviewer: string; request: string; at: string; claim: string; execution: string; input: string;
            context: NonNullable<TicketJob['reviewContext']>; original: StageResult; stop: NonNullable<TicketJob['stop']>;
            detail: string; binding: string;
            settlement: { kind: 'approved-refusal' | 'missed-board'; source: string; reconciliation: string; proof: string };
        };
        /** Original stop retained for historical independent planning assessments. */
        rejectedPlan?: { stop: NonNullable<TicketJob['stop']>; detail: string };
        /** A blocked writer's refused reduction and the exact facts on which the Office parked or stopped. */
        implementRefusal?: {
            claim: string; workers: string[]; resultSha256: string; inputSha256: string;
            candidate: { id: string; stage: string; head: string; branch: string; worktree: string; candidateBase?: string; checkoutSha256?: string };
            reason: string; diagnostic?: string; accepted?: Prerequisite[]; dependencyKeys?: string[]; resumed?: true;
            card?: { project: string; field: string; item: string; pickup: string; pickupOption: string; block: string; prs: string[] };
        };
        writerProposalSha256?: string;
        quotaWriter?: true;
        boundWriterSha256?: string;
        stage: string;
        result: StageResult;
    }[];
}
export interface NoticePolicy {
    enabled: boolean;
    recipients: 'assignee' | 'reporter' | 'both';
    workspace: string;
    mappings: string;
    enabledAt: string;
    goals?: {
        enabled: boolean;
        enabledAt: string;
        version: string;
        targetId: string;
        targetName: string;
        workspaceId: string;
    };
    /** One channel post per merge, mentioning these Slack user IDs. */
    channel?: {
        enabled: boolean;
        channelId: string;
        channelName: string;
        workspaceId: string;
        mentionIds: string[];
        enabledAt: string;
        version: string;
    };
}
interface NoticeEntry {
    deliveryId?: string;
    id: string;
    event: string;
    key: string;
    identity: string;
    email: string;
    text: string;
    createdAt: string;
    status: 'queued' | 'working' | 'sent' | 'blocked' | 'uncertain' | 'cancelled';
    detail: string;
    resolved?: {
        targetId: string;
        targetName: string;
        workspaceId: string;
    };
}
export type MergeNotice = NoticeEntry & ({ kind?: 'merge'; prUrl: string; mergeCommit: string; channel?: true; channelVersion?: string } | {
    kind: 'goal'; goalId: string; goalTitle: string; completedAt: string; policyVersion: string;
    prUrl?: never; mergeCommit?: never; channel?: never; channelVersion?: never;
} | {
    /** One DM per completed maintenance run, to the recipient Joe verified for goal-completion DMs. */
    kind: 'maintenance'; runId: string; policyVersion: string;
    prUrl?: never; mergeCommit?: never; channel?: never; channelVersion?: never;
});
export interface TimeEntry {
    revision?: number;
    worklogId?: string;
    id: string;
    key: string;
    date: string;
    seconds: number;
    sourceIds: string[];
    status: 'pending' | 'posting' | 'posted' | 'uncertain' | 'excluded';
    detail: string;
    url: string;
    /** Times a GitHub day that failed before any write was returned to pending, and when it last was (`server/time/unsent-time.ts`). */
    unsentReleases?: number;
    unsentCheckedAt?: string;
}
/** An automated PR the harness bridged (or refused to bridge) into existing-PR delivery. */
export interface DependabotAdoption { bot?: 'pin-courier' | 'wiki-sync'; id: string; pr: number; url: string; title: string; issue: number; status: 'adopting' | 'adopted' | 'refused' | 'blocked' | 'withdrawn'; detail: string; at: string; relinkError?: string;
    /** Pinned at adoption so a renamed branch cannot downgrade a major. */
    majorBranch?: string;
    /** Last material observation only. Never grants admission or merge authority. */
    reservationObservation?: import('./contracts/major-reservation').ReservationObservation;
    majorAdmission?: { order: number; head?: string };
    majorSettlement?: import('./contracts/major-settlement').MajorSettlement;
    majorFollowup?: string;
    /** Each conflicted head of this PR and its bot-owned redo (`server/delivery/repairs/bot-redo/`). */
    redos?: BotRedo[] }
/** The bot-owned way one conflicted head is recovered: a Dependabot command or Renovate's own rebase control. */
export type BotRedoRoute = 'dependabot-rebase' | 'renovate-checkbox' | 'renovate-requested' | 'renovate-unavailable';
/**
 * One conflicted head of an adopted bot PR and the bot's own redo for it (`server/delivery/repairs/bot-redo/`). Kept on
 * the adoption so it outlives a delivery job. Each head gets one request; its Effect (`effectId`) owns the provider receipt.
 */
export interface BotRedo {
    sha: string; pr: number; issue: number; bot: 'dependabot' | 'pin-courier'; branch: string;
    /** The strictly verified native issue link when the conflict was first observed. */
    issueUrl: string;
    /** Store time of the first observation; Pin Courier's reporting clock. */
    firstSeenAt: string;
    route?: BotRedoRoute;
    effectId?: string;
    /** The request's first failure, kept when a later read-back verifies it. */
    failure?: string;
    /** The PR closed without merge while this redo was open; the closer is named only on a matching provider event. */
    closed?: { at: string; closedAt: string; head: string; closer: string; attributed: boolean };
    /** A verified Pin Courier redo's first observation of a replacement without its native link. */
    linkWait?: { job: string; adoption: string; effect: string; pr: number; issue: number; branch: string; sha: string;
        replacement: string; firstSeenAt: string; deadline: string; conflict?: boolean; restored?: boolean };
    /** A qualified, linked replacement head; binds the exact request Effect it settles. */
    settled?: { effectId: string; project: string; repository: string; pr: number; adoption: string; bot: string; sha: string; replacement: string; at: string; evidence: string; cause: 'attributed' | 'unknown';
        /** The recovered missing-link card still owns its lane return and any previously dispatched comment. */
        linkStopCard?: string };
    /** The last stop reported for this head; an event is emitted only when it changes. */
    stop?: string;
}
/** A Dependabot alert the harness turned into an issue because no pull request came for it. */
export interface DependabotAlertIssue { covered?: import('./contracts/covered-alert').CoveredAlert; id: string; alert: number; package: string; issue: number; status: 'tracking' | 'tracked' | 'resolved' | 'blocked'; detail: string; at: string }
export interface TriageSettings {
    enabled: boolean;
    generation: number;
    assignee: string;
    githubCutoff?: { project: string; time: string };
    github?: {
        observed: Record<string, { item: string; lane: string; placement?: string; revision?: string }>;
        /** Null records a verified inventory change with no preceding Backlog revision. */
        departureAnchors?: Record<string, string | null>;
        arrivals: Record<string, string>;
        consumed?: Record<string, string[]>;
    };
}

export interface Coordination {
    triage?: TriageSettings;
    triageUnavailable?: string;
    jiraTriageEpisodes?: Record<string, { issueId: string; assignee: string; statusId: string; requestId: string }>;
    backgroundActivatedAt?: string | null;
    humanDefaultAssignee?: string;
    /** Stopped work a harness repair in progress covers, by work kind and ID (see RepairWait). Absent when there is none. */
    repairWaits?: Record<string, import('./contracts/work').RepairWait>;
    adoptions?: DependabotAdoption[];
    alertIssues?: DependabotAlertIssue[];
    requests?: import('./contracts/work').HarnessRequest[];
    dependencyObservations?: import('./contracts/work').DependencyObservation[];
    continuations?: Continuation[];
    merges?: {
        enabled: boolean;
        authorizedAt: string;
    };
    notices?: {
        policy: NoticePolicy;
        entries: MergeNotice[];
    };
    time?: TimeLedgerState;
    pickup?: PickupPolicy;
    jobs?: TicketJob[];
    /** The first saved setup revision for an active delivery claim. */
    deliverySetupVisits?: Record<string, string>;
    enabled: boolean;
    activatedAt: string;
    lastTickAt: string;
    nextDueAt: string;
    checkpoints: DailyCheckpoint[];
    listener: {
        lastCheckedAt: string;
        nextCheckAt: string;
        error: string;
        assigned: AssignedIssue[];
        reviews: AssignmentReview[];
        /** When a GitHub quota hold that deferred the poll's background reads ends. Never an error; the next full read clears it. */
        deferredUntil?: string;
    };
}
export interface GitHubBoard {
    projectId?: string;
    title: string;
    url: string;
    description: string;
    readme: string;
    observedAt: string;
    error: string;
    lanes: string[];
    items: {
        id: string;
        number: number;
        title: string;
        url: string;
        repository: string;
        state: string;
        status: string;
        pickupBoard?: PickupBoardValue;
        priority?: string;
    }[];
}
export interface GitHubIssue {
    number: number;
    key: string;
    title: string;
    state: string;
    url: string;
    updatedAt: string;
}
export interface GitHubPR {
    description?: string;
    descriptionTruncated?: boolean;
    linkedIssues?: number[];
    number: number;
    title: string;
    state: string;
    draft: boolean;
    author: string;
    head: string;
    base: string;
    url: string;
    mergedAt: string;
    mergeable: boolean | null;
    reviews: {
        author: string;
        state: string;
        commit: string;
    }[];
    checks: {
        name: string;
        status: string;
        conclusion: string;
        url: string;
        sha: string;
    }[];
}
export interface GitHubRun {
    /** Only for a provider-bound single pull request from the same repository. */
    comparison?: { repository: number; slug: string; pr: number; base: string; path: string };
    id: number;
    /** The workflow this run belongs to; absent on runs observed before workflows were tracked. */
    workflowId?: number;
    name: string;
    status: string;
    conclusion: string;
    head: string;
    branch: string;
    event: string;
    attempt: number;
    url: string;
    createdAt: string;
    updatedAt: string;
    startedAt: string;
}
interface GitHubReadOrigin {
    project: string;
    repository: string;
    requestId?: string;
}

export interface GitHubState {
    /** The repository that supplied the retained inventory. */
    inventoryOrigin?: GitHubReadOrigin;
    /** The attempt that published the standing inventory failure. */
    failureOrigin?: GitHubReadOrigin;
    /** A held mailbox poll leaves the standing GitHub observation intact. */
    mailboxQuotaUntil?: string;
    /** A complete direct observation outside the scheduler, such as a mailbox check. */
    directObservation?: { project: string; repository: string; observedAt: string };
    /** Identity of the direct poll that published the standing inventory failure. */
    directFailure?: { project: string; repository: string; id: string };
    status: Activity;
    observationFailure?: 'pr-inventory';
    observedAt: string;
    /** Start of the last check read by PR number. A retained PR can predate this inventory. */
    checkProvenance?: Record<number, { repository: string; sha: string; observedAt: string }>;
    error: string;
    issues: GitHubIssue[];
    prs: GitHubPR[];
    runs: GitHubRun[];
    board?: GitHubBoard;
}
export interface MaintenanceResult {
    sourceCoverageReport?: import('./contracts/cms-source-coverage').CmsSourceCoverageReport | null;
    outcome: 'passed' | 'blocked' | 'reroute';
    summary: string;
    ledger: string;
    receipts: Receipt[];
    candidates: {
        issue: number;
        worktree: string;
        branch: string;
        head: string;
        summary: string;
        approach?: WorkApproach | null;
    }[];
    blocker: string;
    approach?: WorkApproach | null;
    checks?: {
        path: string;
        commit: string;
        summary: string;
        kind?: 'checks' | 'browser' | 'screenshot';
        url?: string;
    }[];
}
export interface MaintenanceRun {
    /** Evidence from the failed follow-up's own tool log, never an accepted stage or dispatch authority. */
    followUpEvidence?: import('./contracts/follow-up-operations').FollowUpEvidence;
    followUpReadback?: import('./contracts/follow-up-operations').FollowUpReadback;
    sourceTriageReleases?: Record<string, { node: string; marker: string; card: string }>;
    cmsSourceCoverageMode?: import('./contracts/cms-source-coverage').CmsSourceCoverageMode;
    vendorReadback?: import('./contracts/vendor-review-readback').VendorReadbackDisposition;
    vendorReadbackRefusal?: import('./contracts/vendor-review-readback').VendorReadbackRefusal;
    /** Original ordinary vendor attempt, retained when a read-back replaces the stop detail. */
    ordinaryVendorAttemptSha256?: string;
    /** Digest of the private accessibility comparison retained before PM dispatch. */
    sourceComparison?: { sha256: string; gaps: string[] };
    sourceRecheck?: import('./contracts/source-recheck').SourceRecheck;
    /** Next weekly finding to hand off; zero pending means the issue create has no verified number yet. */
    issueHandoff?: { next: number; pending?: number; retry?: {
        history: { at: string; detail: string }[]; transient: boolean; binding: string; queued?: true;
    } };
    /** Brain's nightly gate as read just before the worker was dispatched; proves a blocked run never started. */
    gateBefore?: { slotDate: string; attempts: number; active: string; completed: string; head: string; changes: string };
    retirement?: import('./contracts/history-retirement').HistoryRetirement;
    /** Earlier blocked/interrupted runs this scheduled run proceeded past (their history is retained). */
    supersedes?: string[];
    originalIssue?: string;
    nativeRunId?: string;
    /** Native completion does not reconcile missing historical Office execution evidence. */
    nativeCompletion?: { verifiedAt: string; completedAt: string; historicalEvidence: 'incomplete' };
    checkpointId?: string;
    candidateIndex?: number;
    candidateStage?: string;
    reconciliation?: ReconciliationRequest;
    timing?: QueueTiming[];
    /** Proposal step index and assignment authorized before that worker first runs. */
    proposalAssignments?: { step: number; human: string; sourceIssue: number; verifiedIssue?: number; owners?: string[]; handedOff?: boolean }[];
    blockerFollowup?: {
        human?: string;
        verifiedIssue?: number;
        assignment?: { id: string; lane: string };
        status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted';
        detail: string;
        issue?: number;
    };
    readbackRetry?: ReadRetry;
    id: string;
    requestedAt: string;
    startedAt: string;
    endedAt: string;
    status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted' | 'reconciled';
    weekly: boolean;
    stage: string;
    error: string;
    steps: {
        role: Role;
        stage: string;
        result: MaintenanceResult;
        at: string;
    }[];
    decisions?: ApproachDecision[];
    /** Candidates left to the delivery pipeline because their issue is held or has an unsettled delivery job. */
    skippedCandidates?: { index: number; checkpoint: 'triage' | 'proposal'; issue: number; reason: string; at: string }[];
}
export interface ProjectGoal {
    projectId?: string;
    mapping?: 'mapped' | 'unmapped';
    progress?: GoalProgress;
    id: string;
    project: string;
    title: string;
    detail: string;
    priority: 1 | 2 | 3 | 4;
    status: 'idea' | 'planned' | 'active' | 'blocked' | 'done';
    updatedAt: string;
    requestId: string;
}
export type Activity = 'idle' | 'working' | 'waiting' | 'blocked' | 'disconnected';
export interface Evidence {
    id: string;
    kind: 'screenshot' | 'browser' | 'checks' | 'review' | 'provider' | 'deployment' | 'jira' | 'pr' | 'pr-read';
    summary: string;
    path: string;
    commit: string;
    environment: string;
    url: string;
    observedAt: string;
}
export interface Finding {
    /** Explicit on current worker output. Historical findings omit it. */
    advisory?: boolean;
    id: string;
    summary: string;
    expected: string;
    actual: string;
    status: 'open' | 'fixed' | 'verified';
    attempts: number;
}
export interface DeliveryResolution {
    kind: 'source-repair' | 'conflict-repair' | 'provider-wait' | 'permission' | 'scope' | 'human-hold' | 'uncertain-effect';
    findingIds: string[];
    evidenceIds: string[];
    /** A provider-wait on a published npm release; absent on results saved before it existed. */
    release?: ReleaseWait | null;
}
export interface ReleaseWait {
    registry: 'npm';
    package: string;
    /** Lowest stable x.y.z that satisfies the wait. */
    minimum: string;
}
export interface DeliveryRepairCycle {
    proposal?: { head: string; round: number; hash: string };
    owner: 'developer';
    findingAttempts: Record<string, number>;
    attempts: number;
    pendingFindingIds: string[];
    sourceStage: string;
    sourceHead: string;
    phase: 'repair' | 'review' | 'verify' | 'diagnosis';
    diagnosisRequestId?: string;
    approachRevision?: number;
    diagnosisAttempted?: boolean;
    exhaustedApproach?: string;
    publishedHead?: string;
}
export interface StageResult {
    citedInputIds?: string[];
    expectedReviewInputs?: import('../server/delivery/pipeline/technical-review/assignment').DeclaredReviewInput[];
    knowledgeCitations?: import('./contracts/knowledge-outcomes').KnowledgeCitation[];
    qa?: import('./contracts/qa').OfficeQAReport | null;
    resolution?: DeliveryResolution | null;
    prerequisites?: Prerequisite[] | null;
    outcome: 'passed' | 'failed' | 'blocked' | 'reroute';
    summary: string;
    commit: string;
    evidence: Evidence[];
    findings: Finding[];
    receipts: Receipt[];
    previewUrl: string;
    worktree: string;
    branch: string;
    prId: number;
    qaRunDir: string;
    paidRuns: number | null;
    blocker: string;
    approach?: WorkApproach | null;
}
export interface Receipt {
    id: string;
    action: string;
    target: string;
    verified: boolean;
    uncertain: boolean;
    detail: string;
}
export interface Ticket {
    triageAssignee?: string;
    priority?: string;
    /** The ticket after staging acceptance: promotion pull request and production deploy. */
    production?: import('./contracts/production').ProductionFollow;
    /** Last recorded stop; meaningful only while the ticket is blocked. */
    stop?: import('./contracts/work').StopReason;
    officeQAHandoffs?: import('./contracts/office-qa-handoff').OfficeQAHandoff[];
    /** Recent QA reports for the inspector; complete immutable history stays in native attempts/artifacts. */
    qaHistory?: { stage: Stage; result: StageResult }[];
    /** The stage attempt whose saved result was applied to this ticket after it was found missing; never applied twice. */
    recoveredAttemptId?: string;
    /** The count of consecutive QA setup stops Joe has already been shown; a resume at this count runs one more attempt. */
    qaSetupStopsConfirmed?: number;
    /** The stage, candidate and exact stop that count was shown for; a count without it, or for another stop, was not shown for this one. */
    qaSetupStopsConfirmedFor?: string;
    /** The QA run directory of the sign-in wait the Office already resumed once by itself (`server/jira-azure/qa/resume-after-sign-in.ts`). */
    signInResumedFor?: string;
    qaProtocol?: Partial<Record<Stage, 'office-v1'>>;
    qaPlanRetries?: import('./contracts/qa-plan-retry').QAPlanRetry[];
    qaPlanContinuations?: import('./contracts/qa-plan-continuation').QAPlanContinuation[];
    implementationContinuation?: import('./contracts/jira-implementation-continuation').ImplementationContinuation;
    implementationContinuationHold?: { workerId: string; note: string; at: string };
    savedPlanRecoveryFailure?: { at: string; detail: string };
    savedPlanRecovery?: { workerId: string; resultPath: string; resultSha256: string; analysisPath: string; analysisSha256: string; at: string };
    improvementId?: string;
    featureBinding?: import('./contracts/features').FeatureBinding;
    featureFloor?: { review: 'focused' | 'full'; validation?: WorkApproach['validation']; checks?: string[] };
    externalPlan?: { featureId: string; approvalId: string; digest: string };
    repairCycle?: DeliveryRepairCycle;
    routeChanges?: number;
    prerequisites?: Prerequisite[];
    timing?: QueueTiming[];
    key: string;
    summary: string;
    type: string;
    status: string;
    statusId: string;
    assignee: string;
    subtask: boolean;
    boardMember: boolean;
    url: string;
    updated: string;
    stage: Stage;
    activity: Activity;
    blocker: string;
    runId: string;
    attempt: number;
    commit: string;
    branch: string;
    worktree: string;
    previewUrl: string;
    prId: number;
    results: Partial<Record<Stage, StageResult>>;
    findings: Finding[];
    evidence: Evidence[];
    pilot: boolean;
    observedAt: string;
    progressUpdates?: {
        stage: Stage;
        target: string;
        at: string;
        result: StageResult;
    }[];
    repairAttempts?: Record<string, number>;
    approach?: WorkApproach;
    decisions?: ApproachDecision[];
    skippedStages?: Partial<Record<Stage, string>>;
    approachReturnStage?: Stage;
    /** Set when the harness parked the ticket in Jira Blocked for a human decision; moving it back to fromStatus resumes it. */
    parked?: { stage: Stage; reason: string; at: string; fromStatus: string; marker: string; published: boolean; resumeRequestedAt?: string; commentAttempt?: number };
    /** The last parked decision Joe resolved by moving the ticket back; stage workers treat its comment as answered. */
    resolvedDecision?: { marker: string; reason: string; status: string; at: string };
    /** Set when a draft pull request was opened on a head that moved forward from the accepted candidate; `confirmed` is the commit the confirming repair settled on. */
    headMove?: { from: string; to: string; prId: number; at: string; confirmed?: string };
    /** A change being verified at its own scope: the verified commit it was made on, and the ticket's approach to return to. */
    changeScope?: { base: string; approach: WorkApproach;
        /** Required checks QA did not pass on the base: the harness keeps them in every scope stated for this change. */ owed?: string[];
        /** Required checks QA passed on the base, with the commit they passed on; one is not repeated unless the scope names it. */ carried?: { checks: string[]; commit: string } };
}
export interface OfficeEvent {
    id: number;
    at: string;
    kind: string;
    message: string;
    role?: Role;
    ticket?: string;
}
export interface Agent {
    id: Role;
    name: string;
    title: string;
    activity: Activity;
    task: string;
    ticket: string;
    sessionId: string;
    lastSeen: string;
    lastOutcome?: {
        ticket: string;
        summary: string;
        status: string;
        at: string;
    };
    provider?: 'claude' | 'codex';
    model?: string;
    effort?: string;
    observedModel?: string;
}
export interface WorkTime {
    /** Digest of the Office writer's own CI completion receipt. */
    ciCheckpointSha256?: string;
    /** Original session-bound refusal retained even when this writer needs effect read-back. */
    quotaRefusal?: import('./contracts/worker-quota').QuotaObservation;
    quotaWriter?: boolean;
    /** Digest of verified native writer and optional approval-reviewer settings and billed evidence. */
    quotaSettingsSha256?: string;
    /** Digest of the exact operator-selected writer assignment. Absent on normal and historical runs. */
    writerRouteSha256?: string;
    requestedModel?: string | null;
    requestedEffort?: string | null;
    observedModel?: string | null;
    observedEffort?: string | null;
    timerStatus?: 'live' | 'last-confirmed';
    claimId?: string;
    lane?: import('./contracts/work').ExecutionLane;
    processId?: number;
    segments?: ConfirmedSegment[];
    gaps?: ObservationGap[];
    measurement?: {
        rawElapsedMs: number;
        wallAt: string;
    };
    effortKind?: 'substantive' | 'administrative';
    effortCorrection?: { requestId: string; originalDigest: string; originalKind: 'substantive'; auditPath: string; at: string };
    failure?: WorkFailure;
    originalId?: string;
    enqueuedAt?: string;
    readyAt?: string;
    id: string;
    role: Role;
    task: string;
    ticket: string;
    stage: string;
    requestId: string;
    sessionId: string;
    provider: string;
    model: string;
    effort: string;
    /** Provider execution completion is distinct from the task's semantic outcome. */
    executionStatus?: 'completed';
    /** The stage accepted the result this timed-out run saved before it was stopped; its failure is no longer an open question. */
    completionAccepted?: true;
    status: 'running' | 'stopping' | 'completed' | 'failed' | 'blocked' | 'interrupted';
    startedAt: string;
    lastHeartbeatAt: string;
    endedAt: string;
    elapsedMs: number;
    queuedMs: number;
    inputTokens: number | null;
    outputTokens: number | null;
    /** Normalized usage and estimated cost; legacy token fields above keep provider-native meaning. */
    accounting?: import('./contracts/telemetry').RunAccounting;
    durationUncertain: boolean;
    reportedAt: string;
}
export interface AzureBuild {
    timerStatus?: 'live' | 'last-confirmed';
    id: number;
    name: string;
    status: string;
    result: string;
    commit: string;
    branch: string;
    url: string;
    queuedAt?: string;
    startedAt?: string;
    finishedAt?: string;
    observedAt?: string;
    queueMs?: number | null;
    durationMs?: number | null;
    linkedTickets?: string[];
    relatedPrIds?: number[];
    timingError?: string;
    timingObservedAt?: string;
    stages: {
        name: string;
        state: string;
        result: string;
        issues: string[];
        id?: string;
        parentId?: string;
        type?: string;
        attempt?: number;
        startedAt?: string;
        finishedAt?: string;
        durationMs?: number | null;
    }[];
}
export interface AzureGoalDocument {
    repository: string;
    projectId: string;
    repositoryId: string;
    commit: string;
    path: string;
    blob: string;
    sha256: string;
    observedAt: string;
    context: 'deployed' | 'pr';
    text: string;
    bytes: number;
    truncated: boolean;
    error: string;
}
export interface AzurePR {
    description?: string;
    descriptionTruncated?: boolean;
    id: number;
    title: string;
    draft: boolean;
    status: string;
    source: string;
    target: string;
    commit: string;
    mergeCommit: string;
    url: string;
    closedAt?: string;
    policies: {
        name: string;
        status: string;
        buildId: number;
    }[];
}
export interface ProviderObservation {
    project: string;
    provider: 'github' | 'azure';
    repository: string;
    requestId?: string;
    directFailureId?: string;
    buildId?: number;
    pendingTimings?: { buildId: number; observedAt: string; since: string }[];
    scope: 'inventory' | 'board' | 'staging' | 'timing';
    state: 'queued' | 'working' | 'quota' | 'failed' | 'unknown' | 'fresh';
    observedAt: string;
    since: string;
    owner?: 'IT' | 'Morgan';
    needsYou: boolean;
}

export function actionMatchesProject(action: HumanAction, project: OfficeSnapshot['project']) {
    if (!githubOriginMatchesProject(action.githubMailbox, project)) return false;
    const read = action.observation;
    return !read || !!project && read.project === project.id && read.provider === project.provider && read.repository === project.repository;
}

function githubOriginMatchesProject(origin: GitHubReadOrigin | undefined, project: OfficeSnapshot['project']) {
    return !origin || project?.provider === 'github' && origin.project === project.id && origin.repository === project.repository;
}

export function githubFailureMatchesProject({ github, project }: Pick<OfficeSnapshot, 'github' | 'project'>) {
    return githubOriginMatchesProject(github?.failureOrigin ?? github?.directFailure, project);
}

export function pendingMailForProject({ pendingMail, project }: Pick<OfficeSnapshot, 'pendingMail' | 'project'>) {
    return githubOriginMatchesProject(pendingMail?.github, project) ? pendingMail : undefined;
}

export function githubInventoryMatchesProject({ github, project }: Pick<OfficeSnapshot, 'github' | 'project'>) {
    return githubOriginMatchesProject(github?.inventoryOrigin ?? github?.directObservation ??
        github?.failureOrigin ?? github?.directFailure, project);
}

function azureOriginMatchesProject(origin: OfficeSnapshot['azure']['readOrigin'], project: OfficeSnapshot['project']) {
    return !origin || project?.provider === 'azure' && origin.project === project.id && origin.repository === project.repository;
}

export function azureInventoryMatchesProject({ azure, project }: Pick<OfficeSnapshot, 'azure' | 'project'>) {
    // Older inventories can lack an origin. An absent inventory has no data to attribute.
    return !!azure && azureOriginMatchesProject(azure.inventoryOrigin, project);
}

export function azureReadMatchesProject({ azure, coordination, project }: Pick<OfficeSnapshot, 'azure' | 'coordination' | 'project'>) {
    if (!azure) return false;
    const binding = azure.failedRefreshId
        ? coordination?.requests?.find(row => row.id === azure.failedRefreshId)?.providerRefresh
        : undefined;
    return (!binding || binding.provider === 'azure' && azureOriginMatchesProject(binding, project)) &&
        azureOriginMatchesProject(azure.readOrigin, project);
}

export interface HumanAction {
    observation?: ProviderObservation;
    githubMailbox?: { project: string; repository: string };
    delivery?: import('./contracts/ticket-progress').DeliveryProgress;
    /** An adoption decision folded into this otherwise independent delivery item. */
    adoptionDecision?: true;
    /** Reservation context that can be carried forward separately from the stop. */
    reservationDetail?: string;
    maintenanceReadback?: 'original-vendor';
    /** Revision of the evidence used to project this item, paired with the resulting display timestamp. */
    projectedRevision?: { updatedAt: string; value: string };
    id: string;
    title: string;
    detail: string;
    role: Role;
    ticket: string;
    url: string;
    status: 'open' | 'resolved' | 'watching';
    nextAction?: string;
    createdAt: string;
    updatedAt: string;
    /** Set when only the owner can clear this item: why, the steps and what shows it worked. */
    ownerSteps?: OwnerSteps;
}
export interface TeamMessage {
    /** Permission sampled before the answering worker ran. Missing on historical answers. */
    followupReadOnly?: boolean;
    /** The delivery stop this question concerned. Absent on historical messages. */
    deliveryVisit?: string;
    /** Only a newly admitted human check has a binding. Legacy messages retain the original boolean. */
    recheckTarget?: { kind: import('./conversations/recheck').RecheckKind; proof: string; requestedRevision?: string; revision?: string; slackSubject?: string };
    submittedBodyDigest?: string;
    recheckNote?: string;
    timing?: QueueTiming[];
    /** Ellis's queued read of Morgan's exact saved answer. */
    itHandoff?: { projectId: string; originalId: string; answerId: string };
    inputRecovery?: { originalMessageId: string; workerId: string; originalSha256: string; artifacts: { path: string; sha256: string }[] };
    slackReplacement?: import('./contracts/slack-supersession').SlackReplacementRequest;
    goalEvidenceReturn?: { requestId: string; answerId: string };
    goalEvidenceRequest?: { reviewId: string; projectId: string; goalIds: string[]; goals: { goalId: string; expectedUpdatedAt: string }[]; fingerprint: string };
    goalReport?: { projectId: string; goalIds: string[]; summary: string };
    /** Proof that this failed internal report received its original read-only answer. */
    readOnlyResolution?: { answerId: string; workerId: string; verifiedAt: string; proof: string };
    resolvedBy?: {
        messageId: string;
        project: string;
        verifiedAt: string;
    };
    /** A Harper request settled unstarted in favour of this follow-up's current hand-off; it never ran. */
    supersededByHandoffId?: string;
    contextProject?: string;
    id: string;
    requestId: string;
    from: 'human' | Role;
    to: Role;
    ticket: string;
    actionId: string;
    body: string;
    status: 'queued' | 'working' | 'answered' | 'failed' | 'interrupted';
    createdAt: string;
    sessionId: string;
    recheck: boolean;
    error: string;
    recipients: Role[];
    receipts: Receipt[];
    question?: string;
}
export interface SlackDelivery {
    supersededBy?: import('./contracts/slack-supersession').SlackSupersession;
    supersessionHistory?: import('./contracts/slack-supersession').SlackSupersession[];
    supersession?: import('./contracts/slack-supersession').SlackSupersessionView;
    id: string;
    requestId: string;
    targetType: 'person' | 'channel';
    targetId: string;
    targetName: string;
    workspaceId: string;
    text: string;
    status: 'sending' | 'verifying' | 'confirmed' | 'uncertain';
    channelId: string;
    messageTs: string;
    permalink: string;
    sessionId: string;
    createdAt: string;
    updatedAt: string;
    error: string;
    /** The release that last checked this unconfirmed delivery again by itself (`server/conversations/slack/reread-uncertain.ts`). */
    rereadRevision?: string;
}
export function slackMessageUrl(url: string, channelId: string, messageTs: string): boolean {
    try {
        const u = new URL(url);
        return u.protocol === 'https:' && !u.username && !u.password && !u.port && !u.search && !u.hash && u.hostname.endsWith('.slack.com') && /^[CDG][A-Z0-9]+$/.test(channelId) && /^\d+\.\d{6}$/.test(messageTs) && u.pathname === `/archives/${channelId}/p${messageTs.replace('.', '')}`;
    }
    catch {
        return false;
    }
}
export interface DeliveryRequest {
    pilotRunId?: string;
    pilotAdmissionId?: string;
    triage?: { generation: number; assignee: string; statusId: string };
    qaReadContinuation?: import('./contracts/qa-ownership-read').QAOwnershipReadContinuation;
    qaReadContinuationRepair?: import('./contracts/qa-ownership-read').QAOwnershipReadContinuation;
    officeQAHandoff?: import('./contracts/office-qa-handoff').OfficeQAHandoffRequest;
    qaPlanRetry?: import('./contracts/qa-plan-retry').QAPlanRetryRequest;
    implementationContinuation?: import('./contracts/jira-implementation-continuation').ImplementationContinuationRequest;
    featureBinding?: import('./contracts/features').FeatureBinding;
    /** Set when the Office queued this resume as a repair resume (see server/incidents/repair/dispatch-ticket-resume.ts). It is not a manual start and not a feature handoff: no intake episode is touched for it. */
    repairResume?: import('./contracts/work').RepairResume;
    /** Queued by an operator's own `start-pilot` or `resume-ticket` command, not by an automatic path. */
    operator?: true;
    id: string;
    key: string;
    action: 'start-pilot' | 'resume-ticket' | 'continue-saved-implementation';
    requestedAt: string;
    status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted';
    error: string;
    intakeStatus?: string;
}
/** Office-wide display and interaction preferences, stored by the local service. */
export interface OfficePreferences {
    quality: 'high' | 'low';
    reducedMotion: boolean;
    keyboardShortcuts: boolean;
    deliveryToasts: boolean;
    coffeeBreaks: boolean;
    soundVolume: number;
    hoverSound: boolean;
    settingSounds: boolean;
    floorSound: boolean;
    revision: number;
}
export type OfficePreferencesPatch = Partial<Omit<OfficePreferences, 'revision'>>;
export const OFFICE_PREFERENCE_DEFAULTS: OfficePreferences = { quality: 'high', reducedMotion: false, keyboardShortcuts: true, deliveryToasts: true, coffeeBreaks: true, soundVolume: 25, hoverSound: false, settingSounds: false, floorSound: false, revision: 0 };
/** Preference responses carry the service identity so a client can scope revision ordering. */
export type OfficePreferencesResponse = OfficePreferences & { serviceInstanceId: string };
/** Read-only public projection of the effective office configuration. */
/** One project's resolved policy, a GitHub project's effective bot adoption and, for a bound Jira/Azure project, its non-secret connection facts. */
export interface OfficeConfigProjectSettings {
    /** `releaseMarkerCheck` is the effective value: the project's own setting, else its built-in default. A summary from an older service omits it. */
    policy: { merge: 'human' | 'harness'; handsOff: boolean; releaseMarkerCheck?: boolean; checkpoint: { hour: number; weekends: boolean } };
    /** The bots adopted without a person moving a card: as configured (`explicit`), every bot (`default`), or none because adoption is inactive (`none`). */
    autoAdopt: { bots: ('dependabot' | 'pin-courier' | 'wiki-sync')[]; source: 'explicit' | 'default' | 'none' };
    jira: { site: string; projectKey: string; intakeStatuses: string[]; defaultPickup: string };
    azure: { organization: string; project: string };
}
export interface OfficeConfigSummary {
    projects: ({ id: string; name: string; provider: 'azure' | 'github'; repository: string; target: string; boardName: string | null; boardUrl: string | null } & Partial<OfficeConfigProjectSettings>)[];
    jiraAzure: { site: string; organization: string; project: string; repository: string; target: string };
    holds: { key: string; reason: string }[];
}
export interface OfficeSnapshot {
    /** Server projection only. A resume still checks live authority when admitted and dispatched. */
    pilotResumes?: Record<string, string>;
    brainSuggestions?: boolean;
    employeeDecisions?: number;
    activeMeeting?: { id:string; at:string; participants:Role[]; speaker:Role; question:string };
    workerContracts?: import('./contracts/work').WorkerContractFailure[];
    preferences?: OfficePreferences;
    features?: import('./contracts/features').Feature[];
    featureQuestions?: import('./contracts/features').FeatureQuestionProjection[];
    featurePlanning?: import('./contracts/features').FeaturePlanningActivation;
    liveAnchor?: import('./contracts/timing').LiveAnchor;
    timerStatus?: 'live' | 'last-confirmed';
    serviceInstanceId?: string;
    snapshotSequence?: number;
    draining?: boolean;
    scheduler?: SchedulerState;
    schedulerLanes?: Partial<Record<Exclude<import('./contracts/work').ExecutionLane, 'delivery'>, SchedulerState>>;
    progression?: ProgressionItem[];
    dailyCTO?: DailyCTOSummary[];
    sessionVisibility?: {
        complete: boolean;
        fresh: boolean;
        observedAt: string;
        expiresAt: string;
        sources: {
            name: string;
            ok: boolean;
            detail: string;
        }[];
        sessions: {
            id: string;
            title: string;
            status: string;
            source: string;
            ticket?: string;
        }[];
    };
    it?: ITState;
    knowledge?: import('./contracts/knowledge').KnowledgeState;
    officeKnowledge?: import('./contracts/knowledge').OfficeKnowledge;
    deliveryQueue?: DeliveryRequest[];
    project?: OfficeProject;
    projects?: {
        id: string;
        name: string;
        provider: 'azure' | 'github';
        paused: boolean;
        working: number;
        queued: number;
        needsYou: number;
    }[];
    github?: GitHubState;
    maintenance?: {
        cmsSourceCoverage?: import('./contracts/cms-source-coverage').CmsSourceCoverageView;
        cmsSourceHandoff?: import('./contracts/cms-source-coverage').CmsSourceHandoffView;
        runs: MaintenanceRun[];
        lastDaily: string;
        lastWeekly: string;
        ledger: string;
    };
    coordination?: Coordination;
    jiraQueueProgress?: import('./contracts/ticket-progress').JiraQueueProgress[];
    teamQueue?: {
        project: string;
        repository?: string;
        projectName: string;
        job: TicketJob;
        progress?: import('./contracts/ticket-progress').DeliveryProgress;
        writerRecovery?: import('./contracts/writer-restart').WriterRecoveryView;
    }[];
    pmQueue?: {
        project: string;
        projectName: string;
        review: AssignmentReview;
    }[];
    revision: number;
    serverTime: string;
    startedAt: string;
    paused: boolean;
    pilotKey: string;
    nightlyEnabled?: boolean;
    nightlyActivationReason?: string;
    nightlyDispatching?: boolean;
    pendingMail?: {
        id?: string;
        scheduled: boolean;
        requestedAt: string;
        /** This intent may only run for the GitHub repository that queued it. */
        github?: { project: string; repository: string };
    };
    mode: 'live' | 'demo';
    intake: {
        status: Activity;
        lastChecked: string;
        error: string;
        schedule: string;
        /** A mailbox failure awaiting its first matching GitHub observation. */
        githubFailure?: { project: string; repository: string; since: string; quotaUntil?: string };
    };
    agents: Agent[];
    tickets: Ticket[];
    events: OfficeEvent[];
    outbox: HumanAction[];
    messages: TeamMessage[];
    slackDeliveries?: SlackDelivery[];
    ctoGoals?: ProjectGoal[];
    ctoMessages?: TeamMessage[];
    goals?: ProjectGoal[];
    leadershipReports?: {
        id: string;
        requestId: string;
        summary: string;
        ticket: string;
        createdAt: string;
    }[];
    workLog?: WorkTime[];
    /** When per-run usage capture began; earlier runs stay uncaptured. Set once, never reset. */
    telemetryCaptureStartedAt?: string;
    ciHistory?: AzureBuild[];
    /** Every pipeline or workflow of the project with its latest runs. */
    pipelines?: import('./contracts/pipelines').PipelineWatch;
    projectNotes: {
        id: string;
        ticket: string;
        summary: string;
        detail: string;
        requestId: string;
        createdAt: string;
    }[];
    azure: {
        status: Activity;
        observedAt: string;
        error: string;
        /** The project and repository read by the latest completed attempt, including failures. */
        readOrigin?: { project: string; repository: string };
        /** A failed attempt keeps the last inventory and its original repository together. */
        inventoryOrigin?: { project: string; repository: string };
        /** Null identifies a failure outside a scheduled refresh. */
        failedRefreshId?: string | null;
        directFailure?: { id: string; at: string };
        builds: AzureBuild[];
        prs: AzurePR[];
        goalDocuments?: AzureGoalDocument[];
        goalEvidenceGaps?: string[];
        deployed: {
            environment: string;
            image: string;
            revision: string;
            url: string;
            buildId?: number;
            commit?: string;
            healthy?: boolean;
            observedAt?: string;
        }[];
    };
    lastHandoff: {
        at: string;
        from: Role;
        to: Role;
        ticket: string;
    } | null;
}
export const ROLE_NAMES = Object.fromEntries(Object.values(PERSONAS).map(persona => [persona.id, persona.name])) as Record<Role, string>;
export const STAGE_LABELS: Record<Stage, string> = {
    mailbox: 'In the mailbox', understand: 'Reading the ticket', enhance: 'Detailing requirements', plan: 'Writing a plan',
    'plan-review': 'Reviewing the plan', implement: 'Building the fix', 'code-review': 'Reviewing the code', 'draft-pr': 'Opening a draft PR',
    preview: 'Starting the candidate', qa: 'Verifying the change', repair: 'Addressing QA findings', 'repair-review': 'Reviewing the fixes',
    retest: 'Retesting the fix', publish: 'Publishing the PR', ci: 'Waiting for Azure CI', 'ci-diagnose': 'Diagnosing Azure failure', 'ready-for-staging': 'Ready for staging',
    'staging-qa': 'Verifying the deployed change', complete: 'Verified on staging'
};
export const STAGE_ROLE: Record<Stage, Role> = {
    mailbox: 'pm', understand: 'pm', enhance: 'pm', plan: 'developer', 'plan-review': 'lead', implement: 'developer', 'code-review': 'lead',
    'draft-pr': 'developer', preview: 'developer', qa: 'qa', repair: 'developer', 'repair-review': 'lead', retest: 'qa', publish: 'developer',
    ci: 'pm', 'ci-diagnose': 'developer', 'ready-for-staging': 'pm', 'staging-qa': 'qa', complete: 'pm'
};
export function officeUrl(path: string, project?: string) { return !project ? path : `${path}${path.includes('?') ? '&' : '?'}project=${encodeURIComponent(project)}`; }
export interface ServiceHealth {
    id: string;
    name: string;
    status: 'connected' | 'warning' | 'disconnected' | 'unknown';
    detail: string;
    checkedAt: string;
    kind?: 'login' | 'activity' | 'listener' | 'provider';
    statusLabel?: string;
    checkedLabel?: string;
    lastSuccessAt?: string;
    expiresAt?: string;
    sourceUrl?: string;
    identity?: string;
    nextStep?: string;
    /** The provider's own error for a failed sign-in check, with secrets removed and capped in length. */
    failure?: string;
    lastFailure?: {
        at: string;
        detail: string;
    };
}
export interface ITFollowUp {
    id: string;
    owner: 'IT' | 'Morgan' | 'You';
    detail: string;
    nextAt?: string;
    /** The outbox title for a follow-up that carries owner steps. */
    title?: string;
    /** The steps only the owner can do; a follow-up that has them gets its own outbox item. */
    ownerSteps?: OwnerSteps;
    /** An informational watch on the Office's own surroundings: listed, never counted. */
    routine?: boolean;
}
export interface ITReport {
    id: string;
    at: string;
    status: 'monitoring' | 'retrying' | 'needs-attention';
    summary: string;
    actions: string[];
    followUps: ITFollowUp[];
    notified: Role[];
    fingerprint: string;
}
export interface ITState {
    investigations?: import('./contracts/it-investigations').ITInvestigation[];
    /** First confirmed approved-refusal receipt per investigation, retained when active confirmation is withdrawn. */
    approvedRefusalReceipts?: Record<string, string>;
    projectId?: string;
    followUps?: ITFollowUp[];
    checkedAt: string;
    nextCheckAt: string;
    status: ITReport['status'];
    reports: ITReport[];
    recoveries: Record<string, {
        requestId?: string;
        /** The refresh target retained after its request is pruned. */
        providerRefresh?: Pick<NonNullable<HarnessRequest['providerRefresh']>, 'project' | 'provider' | 'repository'>;
        /** The original failure covered by this project-progress handoff. */
        providerFailure?: { kind: 'request' | 'direct'; id: string };
        /** Bound proof that a fresh provider observation ended this project-progress handoff. */
        providerSuccess?: { project: string; provider: OfficeProject['provider']; repository: string; requestId: string; observedAt: string };
        attempts: number;
        nextAt: string;
        status: 'retrying' | 'needs-human' | 'resolved';
        detail: string;
    }>;
    services: ServiceHealth[];
}
export interface HealthReport {
    checkedAt: string;
    context: string;
    services: ServiceHealth[];
    it?: ITState;
    loadedHash?: string;
    readiness?: ProjectReadiness[];
    dailyCTO?: DailyCTOSummary | null;
}
