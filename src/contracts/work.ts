import type { DependabotWriterBinding, Role, StageResult } from '../shared';
export type WorkKind = 'initiative' | 'assessment' | 'feature' | 'delivery' | 'intake' | 'checkpoint' | 'maintenance' | 'conversation' | 'notice' | 'mail' | 'continuation' | 'reconciliation' | 'daily-cto' | 'issue' | 'pr' | 'retrospective' | 'knowledge-rollup';
export interface WorkRef {
    projectId: string;
    kind: WorkKind;
    id: string;
}
export interface DeliveryAdmission {
    kind: 'pickup' | 'manual' | 'linked-pr' | 'repair-followup';
    projectId: string;
    jobId: string;
    key: string;
    reference: string;
    at: string;
}
export type CompletionCondition = 'issue-closed' | 'job-completed' | 'pr-merged';
export interface DependencyObservation {
    /** The GitHub Issues response identified an issue and carried no pull_request marker. */
    githubIssue?: true;
    target: WorkRef;
    condition: CompletionCondition;
    exists: boolean;
    complete: boolean;
    version: string;
    observedAt: string;
    error: string;
}
export interface Prerequisite {
    target: WorkRef;
    condition: CompletionCondition;
    evidence: string;
    observedAt: string;
}
export type EligibilityState = 'running' | 'runnable' | 'waiting' | 'blocked' | 'terminal';
/**
 * Why blocked work is not running. Absent on other states. `needs-decision` is recorded only where the harness
 * knows a person must decide (parked work, a hold, missing authority, a release-marker refusal); blocked work with no recorded cause is
 * `unclassified`, never assumed to be a decision.
 */
export type BlockedCause = 'needs-decision' | 'failed' | 'interrupted' | 'unconfirmed' | 'dependency' | 'paused' | 'unclassified';
/**
 * What blocked work is counted under. `awaiting-repair` is never a cause the scheduler projects: it
 * is read from a repair-wait marker where work is counted, and stands in only for a stop that is
 * unclassified, failed or interrupted (see server/incidents/repair/).
 */
export type CountedCause = BlockedCause | 'awaiting-repair';
/** Harness-classified reason a stage stopped. Labels the stop only; it grants no retry or authority. */
export type StopKind = 'provider-checks' | 'pr-not-ready' | 'source-closed' | 'uncertain-effect' | 'transient' | 'paused' | 'hold' | 'authority' | 'release-marker' | 'local-qa' | 'unclassified';
/** A local sandbox stop. No test output or absolute path leaves the job's private evidence directory. */
export interface LocalQAStop {
    side: 'before' | 'after';
    step: 'install' | 'test';
    outcome: 'failed' | 'timeout' | 'interrupted' | 'surviving-helpers' | 'incomplete' | 'unavailable';
    exit: number | null;
    signal: string | null;
    diagnostic: string;
}
export interface GitHubFailure {
    invocation: string;
    failedAt: string;
    job: string;
    stage: string;
    head: string;
    pr?: number;
    family: string;
    declaredReadOnly: boolean;
    process: 'spawned' | 'unobserved';
    providerDispatch: 'unknown';
    firstHeaderStatus?: number;
}

export interface StopReason {
    localQA?: LocalQAStop;
    /** Rate limit for read-only major candidate checks. Never grants a retry or a write. */
    majorCheck?: { head: string; merge: string; nextAt: string; reason: string };
    /** Diagnostic only. Absent on historical or unattributable stops. */
    githubFailure?: GitHubFailure;
    /** An unfinished planning handoff needs ownership checks even without authenticated findings. */
    planningHold?: true;
    /** Only harness-observed planning refusal counts. Historical stops lack the findings. */
    planningReroute?: { advisory: number; blocking: number; unknown: number; prework: boolean };
    implementRefusalStep?: number;
    kind: StopKind;
    at: string;
    /** The exact heads and cause of a bot stop. A bound historical stop keeps its card key without an episode ID. */
    botRedo?: { job: string; head: string; redoHead: string; cause: string; episode?: string };
    /** Present only when the original update-base claim witnessed a pre-dispatch provider read fail. */
    basePreflight?: import('../shared').BasePreflightRead;
    /** The typed evidence of a `release-marker` stop; older stops omit it. */
    releaseMarker?: import('./release-marker').ReleaseMarkerStop;
}
/**
 * A harness repair in progress covers this stopped work: the Office's own answer, in the project's
 * store, to "is this exact stop waiting on a fix?". Written only by server/incidents/repair/. It
 * grants no retry, no resume and no authority, and never hides a stronger cause.
 */
export interface RepairWait {
    /** The incident and the `repair-started` event this wait belongs to. */
    incident: string;
    repair: string;
    /** A digest of `repair`, and what a saved marker is matched by: saved text is redacted, so the ID itself can come back changed. Absent on a marker saved before it was kept. */
    repairDigest?: string;
    issue: { repository: string; number: number; url: string };
    /** The incident subject, as `project/kind/id`, and the digest the repair recorded for it. */
    subject: string;
    digest: string;
    /** The stop this wait is for, as the project's own record stood; a later stop of the same record is not covered. */
    stands: { stage: string; episode: string; stop: StopReason | null; head: string };
    since: string;
    /** The last recorded progress of the repair: its start, a fix bound, or that fix found in the running release. */
    progressAt: string;
    /** Set once, 48 hours after the last progress; an expired wait is never brought back for the same repair. */
    expiredAt?: string;
}
export interface WorkEligibility {
    state: EligibilityState;
    reason: string;
    owner: string;
    nextCheckAt: string | null;
    cause?: BlockedCause;
    writerQuotaWait?: true;
}
export interface QueueTiming {
    stage?: string;
    enqueuedAt: string;
    readyAt: string;
    claimedAt: string;
    queueMs: number;
}
export interface WorkAssignment {
    id: string;
    work: WorkRef;
    stage: string;
    role: Role;
    attempt: number;
    expectedVersion: string;
    scope: {
        repository: string;
        worktree: string;
        artifacts: string;
    };
    profile: string;
    timing: QueueTiming;
    original: WorkRef | null;
    parent: WorkRef | null;
}
export interface AssignmentResult {
    assignment: WorkAssignment;
    result: StageResult;
    nativeSessionId: string;
    observedAt: string;
}
export type FailureCategory = 'transient-read' | 'authentication' | 'permission' | 'ownership' | 'uncertain-effect' | 'cancelled' | 'timeout' | 'invalid-output' | 'provider-limit' | 'other';
/** A rejected worker contract. No prompt, provider response, schema content or local path. */
export interface WorkerContractFailure {
    id: string;
    category: 'invalid-schema' | 'input-limit' | 'schema-refused';
    provider: 'claude' | 'codex';
    cliVersion: string | null;
    model: string | null;
    stage: string;
    schemaSha256: string;
    dispatched: boolean;
    at: string;
    evidence: string;
    compatible?: { at: string; worker: string };
}
export interface WorkFailure {
    /** Reference to a recorded contract defect. With dispatched:false, the worker stopped at the local contract gate. */
    contractId?: string;
    /** Harness-classified shutdown warning; never inferred from model prose. */
    code?: 'surviving-subprocesses';
    category: FailureCategory;
    /** When the provider said to try again, for a `provider-limit` failure whose message stated it. */
    retryAt?: string;
    detail: string;
    dispatched: boolean;
}
export type EffectVerificationReason =
    'invalid-intent' | 'invalid-receipt' | 'reader-unavailable' | 'reader-mismatch' |
    'exact-read-refused' | 'inventory-read-refused' | 'malformed-coverage' | 'identity-mismatch' |
    'author-mismatch' | 'marker-mismatch' | 'content-mismatch' | 'duplicate-marker' | 'evidence-absent';

export interface EffectIntent<T = unknown> {
    id: string;
    work: WorkRef;
    attemptId: string;
    operation: string;
    target: string;
    authorization: string;
    payload: T;
    expectedState: unknown;
    status: 'prepared' | 'dispatching' | 'verified' | 'uncertain' | 'rejected';
    createdAt: string;
    dispatchedAt: string;
    verifiedAt: string;
    receipt: unknown;
    error: string;
    elapsedMs: number | null;
    /** The original verifier explicitly returned false. Older rows and unavailable reads omit this observation. */
    firstVerification?: 'returned-false';
    /** A fixed diagnostic supplied by the original verifier when it refused the saved receipt. */
    firstVerificationReason?: EffectVerificationReason;
    /**
     * Historical: a later Status read conflicted with this final board move's receipt. Nothing writes it now;
     * Effects still refuses to verify a stored intent that carries it.
     */
    freshReviewConflict?: { episode: string; option: string | null; revision: string };
    /** Set when an attempted write was read back as never having landed (`Effects.notLanded`); the intent is then `rejected`. */
    notLandedAt?: string;
    /** The GitHub writer pinned before the intent was created; absent on historical and non-GitHub intents. */
    writer?: import('./write-identity').EffectWriter;
    /** Evidence of a prospective App PATCH, kept apart from qualification and content settlement. */
    patchObservation?: import('./pr-metadata').PatchObservation;
    /** Actor-bearing read-back evidence an adapter returned with a successful verification. */
    qualification?: import('./write-identity').WriteQualification;
    /** An explicit route promotion saved on this verified qualifying Effect. */
    activation?: import('./write-identity').WriteActivation;
    /** Set when the dispatch claim refused the pinned writer; the intent is `rejected` and was never dispatched. */
    writerRefusedAt?: string;
}
export type ReconciliationAction = 'reconcile-activation' | 'reconcile-preparation' | 'reconcile-review' | 'reconcile-base-update' | 'reconcile-closeout' | 'reconcile-pr-link' | 'approve-merge' | 'retry-checkpoint' | 'reconcile-time' | 'reconcile-maintenance';
export interface ReconciliationRequest {
    id: string;
    action: ReconciliationAction;
    requestedAt: string;
    status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted';
    head: string;
    detail: string;
}
export interface Continuation {
    id: string;
    original: WorkRef;
    checkpointId: string;
    repair: WorkRef;
    repairIssue: number;
    originalIssue: string;
    nativeRunId: string;
    nativeAuthorId?: string;
    nativeSlot: string;
    runId: string;
    status: 'waiting' | 'queued' | 'working' | 'completed' | 'blocked';
    nextCheckAt: string;
    detail: string;
}
export interface ProgressionItem {
    work: WorkRef;
    stage: string;
    rank: number;
    enqueuedAt: string;
    eligibility: WorkEligibility;
}
export interface SchedulerState {
    noticeClaims: number;
    lastClaimAt: string;
    lastProgressAt: string;
    undispatchedCycles: number;
}
export type ExecutionLane = 'delivery' | 'cto' | 'it' | 'operations' | 'knowledge';
export interface WorkClaim {
    /** Presentation evidence retained when startWorking clears the original stop. */
    deliveryVisit?: string;
    deliveryStop?: string;
    deliveryStopEpisode?: string;
    /** Prior step history while the harness records and verifies one result under this claim. */
    deliverySteps?: string;
    dependabotAdmissionOnly?: DependabotWriterBinding & {
        claimId: string;
        decidedAt: string;
        disposition: 'fixed' | 'pending';
    };
    stoppingGroups?: number[];
    stoppingObservationError?: string;
    lane?: ExecutionLane;
    id: string;
    work: WorkRef;
    owner: string;
    stage: string;
    status: 'running' | 'stopping' | 'completed' | 'interrupted';
    claimedAt: string;
    endedAt: string;
}
export const workKey = (work: WorkRef) => `${work.projectId}:${work.kind}:${work.id}`;
/**
 * Marks a request the Office queued to resume stopped work once a harness fix was found in the
 * running release: which incident, subject and fix it is for, the route it took and the release it
 * was admitted under. One per incident, subject and fix: while any request carries it, whatever
 * became of that request, the subject is not resumed for that fix again.
 */
export interface RepairResume {
    /**
     * SHA-256 of the incident, subject and fix event: what a later pass matches. The fields below
     * say the same in words, but a caller-chosen event ID can be changed by the credential
     * redaction every saved string goes through, and a digest cannot.
     */
    id: string;
    incident: string;
    /** The incident subject, as `project/kind/id`, and the digest the fix bound it by. */
    subject: string;
    digest: string;
    /** The `fix-bound` event and its commit. */
    fix: string;
    commit: string;
    action: string;
    /** SHA-256 of the route's payload in canonical form. */
    payload: string;
    /** The verified release that ran, and was known to hold the fix, when the resume was admitted. */
    release: { commit: string; operation: string };
    admittedAt: string;
    /**
     * How the job stood when the resume was admitted: how many steps it had, the stage it was at,
     * and the ID of the project event the admission emitted. What happened afterwards is told
     * from these: a step saved later, a stage left, a command recorded later. Absent on a binding
     * saved before outcomes were judged. A ticket has no steps of its own: its count is that of its
     * stage attempts (see server/incidents/repair/ticket-progress.ts). A ticket's resume admitted
     * before those were counted recorded 0 without the ticketAttemptsCounted marker. A checkpoint
     * has no steps of its own either: `run` is the original maintenance run it was linked to at the
     * admission, and `steps` counts that run's steps (see server/incidents/repair/checkpoint-progress.ts).
     * A checkpoint's resume saved without `run` cannot be judged. This is not
     * `DailyCheckpoint.repairResume`, an older field of the refresh continuation. An assignment
     * review has no steps and one stage: its baseline is 0 steps at `assignment-review` (see
     * server/incidents/repair/review-progress.ts).
     */
    stood?: { steps: number; stage: string; event: number; ticketAttemptsCounted?: true; run?: string };
}
export type ReadOutcome = 'fresh' | 'partial' | 'deferred' | 'failed' | 'unknown';
type PollCoverage = 'not-run' | 'returned' | 'interrupted' | 'unknown';
export interface ReadObservation {
    request: string;
    claim: string | null;
    outcome: ReadOutcome;
    prior: string | null;
    observedAt: string | null;
    coverage?: { intake: ReadOutcome; adoptions: PollCoverage; publication: PollCoverage };
}
export interface HarnessRequest {
    /** Present only for an operator-approved correction after two recorded hours misses. */
    hoursApproval?: { approved: true; projectId: string; entryId: string; publicationId: string; fingerprint: string };
    /** Identity of the project refresh, independent of assignment polls and health probes. */
    providerRefresh?: { project: string; provider: 'github' | 'azure'; repository: string; quotaUntil?: string };
    /** Presentation only. Recovery must still validate its own original evidence. */
    deliveryVisit?: { visit: string; id: string; action: string; head: string; boardPreflightId?: string };
    markerReview?: { selected: { job: string; episode: string; commit: string; target: string }; binding: string };
    /** One verified pre-dispatch ownership stop on an already preserved wiki decision. */
    wikiOwnershipReturn?: { episode: string; stop: string; binding: string; at: string };
    /** One explicitly selected stale publisher after exhaustion of normal base updates. */
    publisherBase?: {
        selection: { approved: true; job: string; episode: string; pr: number; target: string; testMerge: string };
        binding: string; decision?: string;
        /** Stable board operation across an ownership or quota wait before model dispatch. */
        laneClaim?: string;
        writerClaim?: string; accepted?: string;
    };
    /** One operator decision for a completed conflict merge overtaken only by a direct wiki merge. */
    wikiBase?: {
        selection: { job: string; worker: string; published: string; local: string; target: string; episode: string; graphBlob: string };
        tree: string;
        originalChecks: string;
        binding: string;
        /** The original decision stays intact. A later operator selection may only restore the clean merge tree. */
        revalidation?: {
            worker: string; episode: string; stop: string; binding: string; tree: string; graphBlob: string;
            proof: string; at: string;
        };
    };
    /** A supervised request is valid only for this completed writer and recovery path. */
    supervisedWriter?: { job: string; worker: string; stage: 'implement' | 'update-base'; recovery: 'settings' | 'stale-base'; refusedConflictSha256?: string };
    /** Missing on historical reads. Completion alone is no observation. */
    observation?: ReadObservation;
    /** Identity of a stopped board write, distinct from a base writer's result recovery. */
    boardPreflightId?: string;
    /** A local operator requests a no-write continuation for one exact missed preflight. */
    boardMiss?: { preflight: string; effect: string; target: string };
    boardMissSettlement?: { effectDigest: string; proofDigest: string; writer?: string; acceptedDigest?: string };
    /** The original stop this completed read-back admitted, retained independently of the job proof. */
    boardBlockAdmission?: {
        job: string; episode: string; original: string; claim?: string; pr: number; branch: string; worktree: string;
        stepCount: number; dispatchAt: string; stop: StopReason; detail: string;
    };
    boardBlockRefusal?: string;
    boardBlockWriterClaim?: string;
    /** Admitted humans on a native acceptance request. Historical requests retain their original owner. */
    admittedAssignees?: string[];
    /** Last recorded stop; meaningful only while the request is blocked or interrupted. */
    stop?: StopReason;
    /** Set when the Office queued this request as a repair resume (see server/incidents/repair/dispatch-resume.ts). */
    repairResume?: RepairResume;
    historyRetirement?: import('./history-retirement').HistoryRetirementIntent;
    prMetadataRecovery?: import('./pr-metadata').PRMetadataRecoveryIntent;
    qaCaseSelection?: import('./qa-case-attestation').QACaseSelection;
    closeoutSupervisionProof?: { path: string; sha256: string };
    /** Repository suggestion and destination Joe approved. Historical requests may lack either binding. */
    lessonRevision?: number;
    lessonRepository?: string;
    lessonCoverageId?: string;
    lessonReadBackOnly?: boolean;
    timeClassification?: { workIds: string[]; expectedSha256: string; reason: 'recovery-work-is-administrative' };
    timeScope?: { policy: 'model-work-v1'; expectedSha256: string };
    discoveryResume?: { noteId: string; scopeDigest: string; jobDigest: string; workDigest: string };
    id: string;
    action: string;
    key: string;
    head: string;
    requestedAt: string;
    status: 'queued' | 'working' | 'completed' | 'blocked' | 'interrupted';
    detail: string;
    lane: 'delivery' | 'it' | 'operations';
}
