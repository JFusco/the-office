# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1538 files · ~732,802 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9341 nodes · 38752 edges · 200 communities (191 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1215 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ac3ecc4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- sign-in-unpark.ts
- features.ts
- InspectorContent.tsx
- guest-identity.ts
- budget-ledger.ts
- ref_react
- command
- TelemetryPanel.tsx
- OfficeSnapshot
- write-boundary.ts
- currentAssignment
- Role
- github-readiness.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- coordination.ts
- shared.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- github-check-selection.ts
- ref_node_crypto
- sandbox-qualification.ts
- accept-stage-result.ts
- advance-metadata-park.ts
- jira-attempts.ts
- incidents/routes.ts
- cases.ts
- index.tsx
- Offices
- incidents.ts
- serve-graph.cjs
- interrupted-work-recovery.ts
- routing.cjs
- lesson-selection.ts
- rootArtifact
- unsent-draft/resume.ts
- time-scope.ts
- ref_node_path
- jiraBinding
- validate-stage.ts
- harness-baseline.ts
- alert-issue.ts
- .emit
- index.ts
- pass.ts
- QuestionStepper.tsx
- remove-candidate.ts
- DailyCTO.tsx
- trial-comment.ts
- outbox.ts
- prompts/conversations.ts
- create-candidate.ts
- offices.ts
- backup-stores.ts
- subjectKey
- cost-ledger.ts
- work.ts
- pilot-delivery.ts
- Ticket
- shipped-paths.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- Store
- resume-arrivals.ts
- constellation-runtime.ts
- cx
- conversations/conversations.ts
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- security.ts
- marker-correction.ts
- preferences-store.ts
- session-bridge.ts
- salvage-worktree.ts
- engine.ts
- it-report.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- apk-package.ts
- runner-root.ts
- ref_node_child_process
- effects.ts
- reader-profiles.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- cec/issue-publication.ts
- http/commands.ts
- archive-plan.cjs
- correction-checks.ts
- telemetry.ts
- blocker-followups.ts
- on-merge-sync.cjs
- identity-runtime.ts
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- App.tsx
- contracts/stale-state.ts
- follow-production.ts
- slack-supersession.ts
- MaintenanceRun
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- github.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- weekly-rollup.ts
- deploy-command.ts
- refresh-issue-state.cjs
- packet-image.ts
- MachineRun
- notifications.ts
- work-summary.ts
- call-scope.ts
- sanitize
- overseer/config.ts
- state-parts.ts
- goal-reviews.ts
- agents.ts
- retrospective-subject.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction-task.ts
- ticket-evidence.ts
- .getEffect
- production.ts
- reconcile-merges.cjs
- run-accounting.ts
- readback-evidence.ts
- deliveryInputSha256
- cec.ts
- common.cjs
- resume-control.ts
- pre-push-boundary.ts
- recorded-gh-command.ts
- owner-merged-stopped.ts
- assignments.ts
- routing.js
- delivery-authority.ts
- artifact
- release-marker-check.ts
- cec/workflow.ts
- launcher-run.ts
- launch.mjs
- build-overseer-launcher.mjs
- session-coverage.ts
- process.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- reader_result.py
- DataPack
- image-scan.ts
- claude-session-context.ts
- hashlib
- fault
- overseer/commands.ts
- original-git.ts
- unsent-time.ts
- digest
- deploy.ts
- cpio_newc
- goal-reporting.ts
- inventoryFault
- superseded-wiki-pr.ts
- Foundation
- knowledge.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- session-snapshot-cleanup.ts
- admit-improvement.ts
- task-briefing.ts
- classify-marked-commits.ts
- packed-consumer-pnpm.ts
- OfficeConfigView.tsx
- derive_material
- credential-spans.ts
- validate_wiki_pr_body.cjs
- park-unadmitted-metadata.ts
- fact-bounds.ts
- restoreInPlace
- wait-idle.ts
- project-graphql.ts
- holdReason
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 538 edges
2. `TicketJob` - 284 edges
3. `digest()` - 199 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 153 edges
6. `holdReason()` - 153 edges
7. `artifact()` - 125 edges
8. `OfficeSnapshot` - 125 edges
9. `currentAssignment()` - 121 edges
10. `StageResult` - 120 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (200 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.05
Nodes (90): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+82 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (46): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), hasPendingDelivery() (+38 more)

### Community 3 - "features.ts"
Cohesion: 0.05
Nodes (77): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+69 more)

### Community 4 - "InspectorContent.tsx"
Cohesion: 0.05
Nodes (119): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Conversation(), send(), SendMessage, SlackDeliveryCard(), FeatureList() (+111 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "ref_react"
Cohesion: 0.08
Nodes (45): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+37 more)

### Community 8 - "command"
Cohesion: 0.06
Nodes (28): CARD_STATUS_QUERY, CARD_READ_ARGS, readSavedCard(), saved(), credentialOptions(), FixIdentity, onMain(), PULL (+20 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (44): displayAgentTask(), githubStageLabels, withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild (+36 more)

### Community 10 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (55): knowledgeOutbox(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek() (+47 more)

### Community 11 - "write-boundary.ts"
Cohesion: 0.05
Nodes (80): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+72 more)

### Community 12 - "currentAssignment"
Cohesion: 0.08
Nodes (55): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat() (+47 more)

### Community 13 - "Role"
Cohesion: 0.10
Nodes (43): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+35 more)

### Community 14 - "github-readiness.ts"
Cohesion: 0.07
Nodes (80): requireDeliveryAuthority(), assertDeliveryMayMutate(), MISSING_NATIVE_LINK, Execute, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict() (+72 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (38): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+30 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (53): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+45 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 18 - "coordination.ts"
Cohesion: 0.05
Nodes (34): reconcileNoticeConfirmations(), admit(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites() (+26 more)

### Community 19 - "shared.ts"
Cohesion: 0.04
Nodes (91): writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+83 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.05
Nodes (81): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+73 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (53): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+45 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 24 - "github-check-selection.ts"
Cohesion: 0.10
Nodes (42): observe(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, checksPassed() (+34 more)

### Community 25 - "ref_node_crypto"
Cohesion: 0.09
Nodes (56): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence() (+48 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (91): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, within(), ALLOW_PROBES (+83 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.11
Nodes (36): acceptStageResult(), StageContext, recordJobApproach(), PrerequisitesSchema, unresolvedWorkerFailure(), acceptCorrection(), validCardRead(), assertDraftClaimHistory() (+28 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (74): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+66 more)

### Community 29 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (29): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+21 more)

### Community 30 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (65): DISMISSAL_CITATIONS, DismissalRequest, dismissalRequest(), incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, bound (+57 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "index.tsx"
Cohesion: 0.09
Nodes (56): authors, FeatureConversation(), LinkedFeatures(), QuestionRound(), SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm() (+48 more)

### Community 33 - "Offices"
Cohesion: 0.14
Nodes (4): QuestionNotifications, seedOfficeLessons(), Offices, markCaptureStart()

### Community 34 - "incidents.ts"
Cohesion: 0.04
Nodes (111): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+103 more)

### Community 35 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 36 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 38 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (44): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+36 more)

### Community 39 - "rootArtifact"
Cohesion: 0.09
Nodes (55): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+47 more)

### Community 40 - "unsent-draft/resume.ts"
Cohesion: 0.08
Nodes (69): ref(), unsettledFor(), activeRetry(), retryRead(), harnessStageResult(), receipt(), BoardRecoveryConflict, boardRecoveryDraft() (+61 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.17
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), CaptureContext, TicketCost (+16 more)

### Community 42 - "ref_node_path"
Cohesion: 0.06
Nodes (59): file, folder, logs, root, Execute, installDependencies(), major(), removeAdoptedClone() (+51 more)

### Community 43 - "jiraBinding"
Cohesion: 0.09
Nodes (56): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+48 more)

### Community 44 - "validate-stage.ts"
Cohesion: 0.36
Nodes (7): HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit()

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "alert-issue.ts"
Cohesion: 0.20
Nodes (18): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+10 more)

### Community 47 - ".emit"
Cohesion: 0.08
Nodes (47): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), admitReadyCards(), WAIT_STATUSES, confirmedGone(), goneQuery() (+39 more)

### Community 48 - "index.ts"
Cohesion: 0.04
Nodes (66): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), close(), config, itSpecialist, loadedRevision (+58 more)

### Community 49 - "pass.ts"
Cohesion: 0.09
Nodes (45): FailureEvent, failureLine(), LINE_LIMIT, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+37 more)

### Community 50 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 51 - "remove-candidate.ts"
Cohesion: 0.12
Nodes (26): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+18 more)

### Community 52 - "DailyCTO.tsx"
Cohesion: 0.20
Nodes (14): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+6 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.07
Nodes (67): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+59 more)

### Community 54 - "outbox.ts"
Cohesion: 0.08
Nodes (36): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+28 more)

### Community 55 - "prompts/conversations.ts"
Cohesion: 0.08
Nodes (26): intakeMembership(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), Receipt, Settled, SETTLED_RECEIPT_NOTE (+18 more)

### Community 56 - "create-candidate.ts"
Cohesion: 0.26
Nodes (7): ProjectProgress, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf()

### Community 57 - "offices.ts"
Cohesion: 0.11
Nodes (20): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, InFlightOperations, OfficeCapacity, fifo() (+12 more)

### Community 58 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 59 - "subjectKey"
Cohesion: 0.07
Nodes (62): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint() (+54 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (30): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+22 more)

### Community 61 - "work.ts"
Cohesion: 0.06
Nodes (51): Admission, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed() (+43 more)

### Community 62 - "pilot-delivery.ts"
Cohesion: 0.18
Nodes (31): dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), approvedDelivery(), bindDelivery() (+23 more)

### Community 63 - "Ticket"
Cohesion: 0.06
Nodes (68): attemptKnowledge(), candidateBranchMoved(), carriedNotRepeated(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, changeScopeNote() (+60 more)

### Community 64 - "shipped-paths.ts"
Cohesion: 0.43
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "Store"
Cohesion: 0.04
Nodes (75): REFUSAL_MEMO_MS, Bot, HandlerRules, acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId() (+67 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (67): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+59 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.06
Nodes (56): KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle, system() (+48 more)

### Community 70 - "cx"
Cohesion: 0.10
Nodes (53): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+45 more)

### Community 71 - "conversations/conversations.ts"
Cohesion: 0.12
Nodes (15): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+7 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "projects.ts"
Cohesion: 0.05
Nodes (71): escaped(), IntakeBinding, intakeEnumeration(), intakeLocation(), projectListScope(), cecIntakePrompt(), AUTO_ADOPT_BOTS, AutoAdoptBot (+63 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.09
Nodes (30): commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS (+22 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.11
Nodes (30): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+22 more)

### Community 77 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 78 - "marker-correction.ts"
Cohesion: 0.21
Nodes (21): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+13 more)

### Community 79 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 82 - "engine.ts"
Cohesion: 0.07
Nodes (13): AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), noQuotaHold, ResumeProject (+5 more)

### Community 83 - "it-report.ts"
Cohesion: 0.16
Nodes (18): itChatPrompt(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+10 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.04
Nodes (94): RFC-9580, FLAGS, REPOSITORY, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation (+86 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, COLLECTORS, improvements() (+44 more)

### Community 87 - "apk-package.ts"
Cohesion: 0.10
Nodes (35): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+27 more)

### Community 88 - "runner-root.ts"
Cohesion: 0.20
Nodes (22): privateDirectories(), runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin(), RunnerPin, ancestry(), assertDirectoryOrAbsent() (+14 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "effects.ts"
Cohesion: 0.16
Nodes (10): featureById(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow, EffectUncertainError (+2 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+19 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 93 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.10
Nodes (43): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS, CpioArchive (+35 more)

### Community 96 - "triage.ts"
Cohesion: 0.04
Nodes (102): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+94 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.08
Nodes (21): intakeJql(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain() (+13 more)

### Community 98 - "http/commands.ts"
Cohesion: 0.29
Nodes (12): requeueWaitedImplement(), enqueueMetadataRecovery(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson(), decideOfficeProposal(), retireOfficeLesson() (+4 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 100 - "correction-checks.ts"
Cohesion: 0.43
Nodes (6): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Evidence

### Community 101 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates, CostCompleteness (+21 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (50): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+42 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.06
Nodes (41): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+33 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (20): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+12 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.12
Nodes (31): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), parksInJira(), postDevUpdate() (+23 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 111 - "App.tsx"
Cohesion: 0.04
Nodes (70): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), CONNECTION, CONNECTION_DOT, dockItemVariants (+62 more)

### Community 112 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (79): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+71 more)

### Community 113 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "MaintenanceRun"
Cohesion: 0.10
Nodes (30): CheckpointEligibility, completeNativeCheckpoint(), BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), queueCheckpointRetry() (+22 more)

### Community 119 - "github.ts"
Cohesion: 0.10
Nodes (33): withGitHubOperation(), GitHubMonitor, closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+25 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (39): maintenancePolicies(), captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), sourceFindings, sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+31 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (39): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResultSchema (+31 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.10
Nodes (48): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+40 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "notifications.ts"
Cohesion: 0.08
Nodes (38): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+30 more)

### Community 128 - "work-summary.ts"
Cohesion: 0.08
Nodes (48): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_LABELS, STAGE_ROLE, envelopeCard (+40 more)

### Community 130 - "call-scope.ts"
Cohesion: 0.04
Nodes (74): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), add(), addSource(), busiest() (+66 more)

### Community 131 - "sanitize"
Cohesion: 0.08
Nodes (28): FailureReceipt, haltCondition(), HaltReport, sanitize(), forwardFailures(), forwardIntent(), ForwardSummary, Standing (+20 more)

### Community 133 - "overseer/config.ts"
Cohesion: 0.09
Nodes (31): FailureAnswer, HaltAnswer, DEFAULT_OFFICE_URL, LOOPBACK, RUNNER_DEFAULTS, RunnerLimits, RunnerPaths, officeDataRoot (+23 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 136 - "agents.ts"
Cohesion: 0.04
Nodes (75): savedStageCompletion(), MAX_CONTINUATIONS, comparableSlackText(), labelIsUrl(), SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), HANDS_OFF_RESOLUTION_GUIDANCE (+67 more)

### Community 137 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), resumingDraft() (+37 more)

### Community 140 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (40): Classification, CorrectionInput, assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep (+32 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): Connection, twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+26 more)

### Community 142 - ".getEffect"
Cohesion: 0.10
Nodes (37): defaultPickupStatus(), GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody() (+29 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.07
Nodes (51): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add() (+43 more)

### Community 148 - "readback-evidence.ts"
Cohesion: 0.04
Nodes (83): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+75 more)

### Community 149 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (77): candidateInput(), children, oldAdoptionBasis(), savedAdmissionUnresolved(), SavedCandidateAdmission, savedCandidateAdmission(), assertPostConflictFiles(), assertPostConflictOwnership() (+69 more)

### Community 150 - "cec.ts"
Cohesion: 0.08
Nodes (41): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA() (+33 more)

### Community 151 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "owner-merged-stopped.ts"
Cohesion: 0.11
Nodes (32): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+24 more)

### Community 157 - "assignments.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+22 more)

### Community 160 - "delivery-authority.ts"
Cohesion: 0.09
Nodes (35): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+27 more)

### Community 162 - "artifact"
Cohesion: 0.05
Nodes (78): ctoInputIdentityMatches(), ctoInputRecovered(), StoppedWriter, writerRestartPending(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), completedPreparation(), preparationRequestResolved() (+70 more)

### Community 163 - "release-marker-check.ts"
Cohesion: 0.24
Nodes (13): ClassifyInput, Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, Execute, checkReleaseMarkers() (+5 more)

### Community 164 - "cec/workflow.ts"
Cohesion: 0.16
Nodes (22): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), containedFile(), publicationEvidenceGap(), resultGate(), stageResultGap() (+14 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 166 - "launch.mjs"
Cohesion: 0.05
Nodes (116): RFC-9562, buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR (+108 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 170 - "process.ts"
Cohesion: 0.14
Nodes (23): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+15 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 179 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "overseer/commands.ts"
Cohesion: 0.06
Nodes (57): header(), readStanding(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), officeUrl() (+49 more)

### Community 185 - "original-git.ts"
Cohesion: 0.25
Nodes (20): Git, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable(), walkCommits() (+12 more)

### Community 186 - "unsent-time.ts"
Cohesion: 0.19
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 187 - "digest"
Cohesion: 0.08
Nodes (74): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+66 more)

### Community 188 - "deploy.ts"
Cohesion: 0.11
Nodes (46): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+38 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "goal-reporting.ts"
Cohesion: 0.19
Nodes (19): assertConversationReadback(), finishSupersededReadback(), pump(), githubPRDescription(), harperHandoff(), azureGoalFacts(), azurePRDescription(), boundedEvidence() (+11 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 195 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "knowledge.ts"
Cohesion: 0.06
Nodes (37): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, mirrorOfficeKnowledge() (+29 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.24
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 205 - "task-briefing.ts"
Cohesion: 0.10
Nodes (28): Binding, clip(), MISSED_QUERY_LIMIT, missedQueries(), decodeLookupJournal(), LookupJournal, recordAcceptedKnowledge(), sameSubject() (+20 more)

### Community 206 - "classify-marked-commits.ts"
Cohesion: 0.14
Nodes (25): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 210 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 214 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "park-unadmitted-metadata.ts"
Cohesion: 0.30
Nodes (13): cardResumeRoute(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+5 more)

### Community 221 - "fact-bounds.ts"
Cohesion: 0.28
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 225 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 227 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 229 - "project-graphql.ts"
Cohesion: 0.06
Nodes (95): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+87 more)

### Community 230 - "holdReason"
Cohesion: 0.08
Nodes (65): closeoutReceipt(), refreshMergeReview(), boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+57 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1638 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `sign-in-unpark.ts`, `features.ts`, `command`, `OfficeSnapshot`, `write-boundary.ts`, `currentAssignment`, `github-readiness.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `coordination.ts`, `shared.ts`, `delivery-retry.ts`, `jira-time.ts`, `github-check-selection.ts`, `ref_node_crypto`, `accept-stage-result.ts`, `advance-metadata-park.ts`, `jira-attempts.ts`, `Offices`, `incidents.ts`, `interrupted-work-recovery.ts`, `lesson-selection.ts`, `rootArtifact`, `unsent-draft/resume.ts`, `time-scope.ts`, `ref_node_path`, `jiraBinding`, `alert-issue.ts`, `.emit`, `index.ts`, `remove-candidate.ts`, `trial-comment.ts`, `outbox.ts`, `prompts/conversations.ts`, `create-candidate.ts`, `offices.ts`, `subjectKey`, `cost-ledger.ts`, `pilot-delivery.ts`, `Ticket`, `shipped-paths.ts`, `resume-arrivals.ts`, `conversations/conversations.ts`, `project-bindings.ts`, `marker-correction.ts`, `session-bridge.ts`, `engine.ts`, `it-report.ts`, `effects.ts`, `cec/issue-publication.ts`, `http/commands.ts`, `correction-checks.ts`, `blocker-followups.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `contracts/stale-state.ts`, `follow-production.ts`, `MaintenanceRun`, `github.ts`, `maintenance/maintenance.ts`, `weekly-rollup.ts`, `notifications.ts`, `state-parts.ts`, `goal-reviews.ts`, `agents.ts`, `retrospective-subject.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction-task.ts`, `ticket-evidence.ts`, `.getEffect`, `run-accounting.ts`, `readback-evidence.ts`, `deliveryInputSha256`, `cec.ts`, `owner-merged-stopped.ts`, `assignments.ts`, `delivery-authority.ts`, `artifact`, `release-marker-check.ts`, `cec/workflow.ts`, `unsent-time.ts`, `digest`, `deploy.ts`, `goal-reporting.ts`, `superseded-wiki-pr.ts`, `knowledge.ts`, `admit-improvement.ts`, `task-briefing.ts`, `classify-marked-commits.ts`, `project-graphql.ts`, `holdReason`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04666666666666667 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `work-summary.ts`, `InspectorContent.tsx`, `state-parts.ts`, `ref_react`, `TelemetryPanel.tsx`, `Role`, `record-trigger.ts`, `shared.ts`, `ref_node_crypto`, `delivery-authority.ts`, `index.tsx`, `artifact`, `incidents.ts`, `cec/workflow.ts`, `interrupted-work-recovery.ts`, `harness-baseline.ts`, `.emit`, `index.ts`, `DailyCTO.tsx`, `outbox.ts`, `offices.ts`, `subjectKey`, `work.ts`, `Store`, `resume-arrivals.ts`, `cx`, `projects.ts`, `service-health.ts`, `project-bindings.ts`, `it-report.ts`, `stopped-record.ts`, `App.tsx`, `contracts/stale-state.ts`, `MaintenanceRun`, `maintenance/maintenance.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `call-scope.ts`, `features.ts`, `agents.ts`, `provider-observation.ts`, `currentAssignment`, `ticket-evidence.ts`, `github-readiness.ts`, `.getEffect`, `coordination.ts`, `shared.ts`, `readback-evidence.ts`, `delivery-retry.ts`, `jira-time.ts`, `ref_node_crypto`, `sandbox-qualification.ts`, `assignments.ts`, `incidents/routes.ts`, `jira-attempts.ts`, `incidents.ts`, `unsent-draft/resume.ts`, `ref_node_path`, `jiraBinding`, `deploy-plan.ts`, `process.ts`, `index.ts`, `remove-candidate.ts`, `trial-comment.ts`, `create-candidate.ts`, `original-git.ts`, `unsent-time.ts`, `digest`, `deploy.ts`, `cost-ledger.ts`, `Ticket`, `Store`, `admit-improvement.ts`, `service-health.ts`, `project-bindings.ts`, `session-bridge.ts`, `salvage-worktree.ts`, `engine.ts`, `effects.ts`, `cec/issue-publication.ts`, `http/commands.ts`, `project-graphql.ts`, `holdReason`, `identity-runtime.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `MaintenanceRun`, `github.ts`, `maintenance/maintenance.ts`, `weekly-rollup.ts`, `deploy-command.ts`, `notifications.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `sign-in-unpark.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07380520266182698 - nodes in this community are weakly interconnected._