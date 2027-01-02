/** Harper's learning loop: lessons distilled from finished delivery work. Advisory only. */
export type LessonKind = 'convention' | 'pitfall' | 'process' | 'tooling';
/** `maintenance`: CMS maintenance stages (follow-up, vendor review, proposal and verification). */
export type LessonStage = 'intake' | 'implement' | 'review' | 'validate' | 'repair' | 'maintenance' | 'any';
export const LESSON_KINDS: readonly LessonKind[] = ['convention', 'pitfall', 'process', 'tooling'];
export const LESSON_STAGES: readonly LessonStage[] = ['intake', 'implement', 'review', 'validate', 'repair', 'maintenance', 'any'];
export interface LessonEvidence {
    /** `maintenance`: a CMS maintenance run; `artifact`: a file the run saved under its artifact root. */
    kind: 'job' | 'ticket' | 'maintenance' | 'pr' | 'step' | 'finding' | 'artifact' | 'rollup' | 'learning';
    ref: string;
    url: string;
    detail: string;
}
export interface RepositoryInstruction {
    /** Snapshot only. An attempted creation can be checked without authorizing another send. */
    readBackOnly?: boolean;
    coverage?: import("./lesson-coverage").LessonCoverage;
    status: 'proposed' | 'filed' | 'declined';
    /** Later evidence stays local. A relationship does not confer approval or verify a send. */
    related?: { source: string; revision: number; evidence: LessonEvidence[] }[];
    review?: string;
    issueUrl?: string;
    filedAt?: string;
    /** Filed issue whose card still has to reach the pickup lane; absent on issues filed before cards were moved. */
    lanePending?: boolean;
    /** Lane-move attempts refused before sending; each later attempt is a fresh Effect. */
    laneAttempt?: number;
}
export type LessonTier = 'hypothesis' | 'guidance' | 'procedure' | 'rule';
export type BrainDelivery = 'skipped' | 'no-match' | 'unavailable' | 'partial' | 'supplied' | 'omitted';
export interface CheckSummary {
    assignmentId?: string;
    at: string; stage: string; lesson: LessonReference; result: 'confirmed' | 'contradicted' | 'unknown';
    offered: boolean; cited: boolean;
}
export interface LearningSignals {
    brain: Partial<Record<BrainDelivery | 'unrecorded', number>>;
    checks: Record<CheckSummary['result'], number>;
    repeatedStops: number;
    omittedNotes?: number;
    frequentOmissions: { lesson: LessonReference; count: number; title?: string }[];
    awaitingSupport: number;
    unanswered: number;
}
export interface Lesson {
    /** Owner-accepted proposal. This is not approved guidance or a completed retrospective. */
    employeeProposal?: { inquiry: string; repository: string; category: string };
    /** Public view only. No assignment, provider or proof contents. */
    assessment?: { status: string; lastConfirmed?: string; contradictions: number; excludedStages: string[]; sharing: string };
    /** A checked project method is supplied only at the exact observed stage. */
    checkedStage?: string;
    /** Canonical repository identity for the independent check. */
    checkedProject?: string;
    /** A versioned, independently checked method. Office support contains only opaque proof identities. */
    checkedMethod?: { family: string; version: string };
    automatic?: { proofs: string[]; suspended?: 'invalid-check' | 'replaced' };
    originProjectId?:string;
    tier: LessonTier;
    revision: number;
    sourceSubject?: LearningSubject;
    implementationRef?: string;
    id: string;
    scope: 'project' | 'office';
    kind: LessonKind;
    /** The situation in which the lesson applies, named by stage and what the worker is about to do. */
    when: string;
    /** The action, one imperative sentence. */
    statement: string;
    /** How to tell the action worked. */
    check: string;
    detail: string;
    stages: LessonStage[];
    paths: string[];
    status: 'active' | 'retired';
    evidence: LessonEvidence[];
    sourceRetrospectiveId: string;
    repositoryInstruction?: RepositoryInstruction;
    createdAt: string;
    updatedAt: string;
    retiredAt?: string;
    retiredBy?: 'human' | 'harper' | 'expired' | 'graduated';
    /** Last day (YYYY-MM-DD, Eastern) a lesson tied to a ticket, version or temporary condition applies. */
    validUntil?: string;
    /** Set when Harper replaced this lesson; the replacement carries `supersedes`. */
    supersededBy?: string;
    supersedes?: string;
    reactivatedAt?: string;
}
/** `blocked`: a CMS maintenance run stopped on a blocker (the maintenance analogue of a Block park). */
export type RetrospectiveTrigger = 'completed' | 'parked' | 'retired' | 'repair-budget' | 'blocked' | 'learning';
export type RetrospectiveSubjectKind = 'job' | 'ticket' | 'maintenance' | 'feature' | 'investigation' | 'recovery' | 'orchestration' | 'message';
/** What happened at the moment of the trigger; kept because the job may change afterwards. */
export interface RetrospectiveEvent {
    stage: string;
    head: string;
    steps: number;
    reason: string;
}
/** Stable identities describe the covered facts. Trigger ids remain separate for historical readers. */
export interface ReviewBatch {
    keys: string[];
    triggerIds: string[];
    terminal?: 'completed' | 'retired';
}
export interface PendingRetrospective {
    /** A second completion shares the scheduler claim while its paired review is active. */
    pairedClaimId?: string;
    /** An empty set of keys is routine evidence waiting for a material change or completion. */
    review?: ReviewBatch;
    source?: LearningSubject;
    opportunities?: LearningOpportunity[];
    eventIds?: string[];
    omittedEvents?: number;
    frozen?: boolean;
    packetDigest?: string;
    id: string;
    jobId: string;
    key: string;
    trigger: RetrospectiveTrigger;
    /** Set when a learning batch absorbed a park, block or exhausted repair budget; the batch then owes an unblock brief. */
    blockedBy?: 'parked' | 'blocked' | 'repair-budget';
    subject?: RetrospectiveSubjectKind;
    createdAt: string;
    event: RetrospectiveEvent;
    attempts: number;
    nextAt: string;
    lastError: string;
}
export interface RetrospectiveRecord {
    review?: ReviewBatch;
    delivery?: { repairAttempts: number; reroutes: number; ciRepairs: number; timing: import('../shared').QueueTiming[] };
    source?: LearningSubject;
    eventIds?: string[];
    id: string;
    jobId: string;
    key: string;
    trigger: RetrospectiveTrigger;
    subject?: RetrospectiveSubjectKind;
    /** When the triggering event was recorded (park, completion, budget). */
    eventAt?: string;
    attemptId: string;
    summary: string;
    lessonIds: string[];
    at: string;
}
/** Deterministic, model-free counts for one week of a project's delivery. */
export interface DeliveryMetrics {
    from: string;
    to: string;
    completed: number;
    retired: number;
    parked: number;
    repairBudgets: number;
    repairAttempts: number;
    reroutes: number;
    ciRepairs: number;
    medianQueueMinutes: number | null;
    medianBlockHours: number | null;
    stillParked: number;
    retrospectives: number;
    lessonsAdded: number;
    lessonsRetired: number;
}
export interface WeeklyRollup {
    learning?: LearningMetrics;
    unavailable?: string;
    id: string;
    weekEnding: string;
    metrics: DeliveryMetrics;
    summary: string;
    officeProposalIds: string[];
    at: string;
}
export interface KnowledgeRetry {
    learning?: LearningMetrics;
    metrics?: DeliveryMetrics;
    id: string;
    attempts: number;
    nextAt: string;
    lastError: string;
}
export interface OfficeProposal {
    evidence?: LessonEvidence[];
    id: string;
    projectId: string;
    rollupId: string;
    kind: LessonKind;
    when: string;
    statement: string;
    check: string;
    detail: string;
    stages: LessonStage[];
    status: 'proposed' | 'accepted' | 'declined';
    createdAt: string;
    decidedAt?: string;
}
/** Office-wide knowledge kept in the control store; each project holds a read-only mirror. */
export interface OfficeKnowledge {
    /** Failed shared assumptions remain invalid for this exact registered method version. */
    suspendedMethods?: string[];
    proposals: OfficeProposal[];
    lessons: Lesson[];
}
export interface KnowledgeState {
    checkSummaries?: CheckSummary[];
    /** Currently shared method versions also held as local guidance. No other project identities. */
    sharedMethods?: string[];

    learningStartedAt?: string;
    /** Eastern day of the last queued read-back of lesson issues. */
    issueCheckDay?: string;
    exposures?: LessonExposure[];
    lookups?: import('./knowledge-lookups').KnowledgeLookupSummary[];
    outcomes?: import('./knowledge-outcomes').KnowledgeOutcome[];
    /** Local audit records. Never included in Office mirrors or public snapshots. */
    observedActions?: import('./knowledge-outcomes').ObservedAction[];
    /** Superseded positive observation IDs. Private and retained after provider runs age out. */
    supersededProofs?: string[];
    /** An accepted update still awaiting its exact provider check. Private, no historical backfill. */
    wikiCandidates?: { jobId: string; head: string; method: string; eventId: string; resultSha256: string }[];
    lessonHistory?: Lesson[];
    /** Office-maintained mirror of suspended method families and family@version keys. */
    suspendedMethods?: string[];
    /** An ordinary approval can remain useful outside the precise stage that contradicted it. */
    stageExceptions?: { id: string; revision: number; stage: string; project?: string }[];
    /** Raw observations, including repeated reads. Does not establish that Harper reviewed them. */
    learningConsumed?: string[];
    /** Accepted material identities outlive the bounded display history. */
    reviewedEvents?: string[];
    /** Additional direct observations keyed by material identity or historical trigger ID until acceptance. */
    reviewAliases?: Record<string, string[]>;
    /** Historical recoveries covered by a later direct review. Keep the input and its exact acceptance link. */
    recoveryCoverage?: { batch: PendingRetrospective; reportId: string; attemptId: string; reason: 'same-retirement' | 'same-maintenance-stop' }[];
    /** Material identity of a pending historical park, kept outside its frozen input. */
    historicalParkKeys?: Record<string, string>;
    /** Later observation references per typed subject, available to its next review. */
    deferredObservations?: Record<string, string[]>;
    /** Per typed subject. An accepted advance after a stop permits a fresh stop on the same head. */
    reviewEpisodes?: Record<string, { number: number; stopped: boolean; progress?: string }>;
    learningAttempts?: Record<string, number>;
    followups?: BlockerFollowup[];
    /** Harper's brief per blocked subject (`kind:id`), shown first when that work is dispatched again. */
    unblockBriefs?: Record<string, { known: string; decision: string; next: string; at: string; retrospectiveId: string }>;
    improvements?: KnowledgeImprovement[];
    improvementGrant?: ImprovementGrant;
    deliveryEvents?: RetrospectiveRecord[];
    expiredPackets?: string[];

    enabled: boolean;
    /** Trigger ids already handled (or baselined); never trimmed with the display history. */
    consumed: string[];
    /** Trigger sources already baselined once, e.g. `tickets` for Jira runs. */
    baselines?: string[];
    pending: PendingRetrospective[];
    lessons: Lesson[];
    retrospectives: RetrospectiveRecord[];
    rollups?: WeeklyRollup[];
    rollupRetry?: KnowledgeRetry;
    /** Mirror of accepted office lessons, written by the Office; never edited here. */
    officeLessons?: Lesson[];
    /** Mirror of this project's open office proposals, for the outbox. */
    officeProposals?: OfficeProposal[];
}

/** Identity is typed; IDs may contain colons and are never parsed for ownership. */
export interface LearningSubject { kind: RetrospectiveSubjectKind; id: string }
export interface LearningOpportunity {
    id: string; subject: LearningSubject; key: string; stage: string; at: string;
    disposition: string; summary: string; digest: string; evidence: LessonEvidence[];
    origin: 'work' | 'harper'; phaseBoundary: boolean;
    /** The material identity this accepted excerpt represents in its batch. */
    reviewKey?: string;
}
export interface LessonReference { scope: 'project' | 'office'; id: string; revision: number }
export interface LessonExposure {
    brainDelivery?: BrainDelivery;
    brainOmitted?: number;
    selectionReasons?: { lesson: LessonReference; reason: string }[];
    project?: string;
    evidence?:{reference:import('./knowledge-retrieval').KnowledgeReference;excerptSha256:string}[];
    evidenceDigest?:string; brainSnapshot?:string|null; suppliedTextSha256?:string;
    id: string; subject?: LearningSubject; stage: string; at: string; dispatchedAt?: string;
    digest: string; eligible: LessonReference[]; selected: LessonReference[];
    omitted: (LessonReference & { reason: 'count-limit' | 'character-limit' | 'grouped' })[];
}
export interface LearningMetrics {
    signals?: LearningSignals;
    retrievedLookups?:number; verifiedKnowledgeOutcomes?:number;
    /** Absent on reports written before activation coverage was recorded. */
    coverage?: { status: 'complete' | 'partial' | 'unavailable'; startedAt: string | null };
    assignments: number; eligibleAssignments: number; exposedAssignments: number;
    eligiblePairs: number; exposedPairs: number; omittedPairs: number;
    superseded?: number; resolved: number; unresolved: number; unknown: number;
}
export interface BlockerFollowup {
    id: string; source: LearningSubject; fingerprint: string; key: string;
    owner: 'Ellis' | 'Morgan'; nextAction: string; evidence: LessonEvidence[];
    recoveryId?: string; investigationId?: string; requestId?: string; nudgeId?: string;
    improvementId?: string; handoffId?: string; handoffIds?: string[];
    /** What Harper's last admitted hand-off was about (`server/knowledge/handoff-admission.ts`). Absent before it was first recorded. */
    handoffMaterialKey?: string;
    disposition: 'confirmed' | 'superseded' | 'unresolved' | 'needs-input' | 'unknown';
    createdAt: string; updatedAt: string; resolvedAt?: string;
    /** `ownerStatus`: IT's recovery status when a recovery source was present; absent on other entries and on older ones. */
    history: { at: string; disposition: BlockerFollowup['disposition']; fingerprint: string; detail?: string; ownerStatus?: 'retrying' | 'needs-human' | 'resolved' }[];
}
export interface ImprovementGrant {
    policy: 'harper-improvement-queue-v1'; source: string; registeredAt: string;
    projectId: string; enabled: boolean;
}
export interface KnowledgeImprovement {
    /** Local coverage of an unpublished Office recommendation. No project issue was filed. */
    officeResolution?: {
        at: string; repository: string; digest: string; incident: string; completion: string;
        fixRepository: string; pullRequest: number; head: string; commit: string; release: string; reason: string; previousDetail: string;
    };
    /** Only the routing question is settled. The original maintenance checkpoint remains incomplete. */
    officeReferral?: {
        at: string; repository: string; digest: string; incident: string; checkpoint: string;
        repair: string; issue: number; fixRepository: string; pullRequest: number; head: string; commit: string;
        release: string; reason: string; previousDetail: string;
    };
    /** Additional observations cannot change a reserved grant or its published specification. */
    corroboration?: { incident: string; evidence: LessonEvidence[] }[];
    repository?: string;
    id: string; problemKey: string; destination: string; cause: string; change: string;
    regression: string; acceptance: string[]; incidents: string[]; evidence: LessonEvidence[];
    digest: string; origin: 'work' | 'harper' | 'initiative'; initiative?:string; grant?: string;
    status: 'proposed' | 'reserved' | 'publishing' | 'uncertain' | 'open' | 'closed' | 'needs-input';
    manifest?: import('./features').FeatureManifest;
    handoffId?: string;
    nextCheckAt?: string;
    /** Unsuccessful admission or reconciliation attempts; drives the retry backoff. */
    reconcileAttempts?: number;
    providerId?: string; url?: string; effectIds: string[]; detail: string; createdAt: string;
}
