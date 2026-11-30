# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1533 files · ~730,219 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9317 nodes · 38540 edges · 217 communities (207 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1206 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `47297756`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- agents.ts
- process.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- incidents/routes.ts
- TimeBook.tsx
- Outbox.tsx
- write-boundary.ts
- .emit
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- coordination.ts
- github-delivery.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- Store
- offices.ts
- sandbox-qualification.ts
- setup-stop-cap.ts
- advance-metadata-park.ts
- publish-pr.ts
- record-runner-failure.ts
- cases.ts
- index.tsx
- builder-recipe.ts
- judge-resumes.ts
- common.cjs
- assignment-poll.ts
- routing.cjs
- entry.ts
- closeout-recovery.ts
- unsent-draft/publication.ts
- time-scope.ts
- github-check-selection.ts
- .save
- Offices
- harness-baseline.ts
- quota-governor.ts
- dependency-bots/adopt.ts
- index.ts
- pass.ts
- features.ts
- workKey
- rate-limit-samples.ts
- trial-comment.ts
- outbox.ts
- api-routes.ts
- launch.mjs
- scheduler.ts
- backup-stores.ts
- incidents.ts
- cost-ledger.ts
- work.ts
- enrollment-gate.ts
- ticket-stage-runner.ts
- project-binding-blocks.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- ref_node_crypto
- constellation-runtime.ts
- OfficeScene.tsx
- sanitize
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- admit-repair-waits.ts
- marker-correction.ts
- preferences-store.ts
- session-bridge.ts
- alert-issue.ts
- engine.ts
- it-specialist.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- process-group.mjs
- runner-root.ts
- ref_node_child_process
- install-overseer.mjs
- reader-profiles.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- reconcileGitHubWrite
- slack-mapping.ts
- archive-plan.cjs
- call-scope.ts
- telemetry/report.ts
- blocker-followups.ts
- on-merge-sync.cjs
- Coordinator
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- DailyCTO.tsx
- App.tsx
- contracts/stale-state.ts
- follow-production.ts
- slack-supersession.ts
- projectPolicy
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- ref_zod
- refresh-issue-state.cjs
- packet-image.ts
- MachineRun
- observe-github-merges.ts
- OfficeSnapshot
- release-verification.mjs
- call-ledger.ts
- halt-report.ts
- draft-provenance.ts
- office-client.ts
- ref_node_sqlite
- goal-reviews.ts
- worker-runtime.ts
- stop-evidence.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction-task.ts
- ticket-evidence.ts
- lesson-issue-ready.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- time-readback.ts
- run-accounting.ts
- shared.ts
- post-conflict-preparation.ts
- cec/workflow.ts
- wiki-graph.cjs
- resume-control.ts
- pre-push-boundary.ts
- brain-maintenance.ts
- recorded-gh-command.ts
- it-report.ts
- assignments.ts
- jira-attempts.ts
- routing.js
- holdReason
- push-destination.ts
- ref_node_path
- release-marker-check.ts
- continue-access-only-plan.ts
- launcher-run.ts
- launcher-state.mjs
- connectWith
- http/context.ts
- session-coverage.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- command-registry.ts
- reader_result.py
- DataPack
- image-scan.ts
- QAResultsCard.tsx
- GitHubDelivery
- hashlib
- sign-in-unpark.ts
- fault
- forwarding-status.ts
- retry-label.ts
- original-git.ts
- time-ledger.ts
- digest
- deploy.ts
- cpio_newc
- superseded-wiki-pr.ts
- incident-command.ts
- save-report.ts
- inventoryFault
- inventory-startup-wait.ts
- parked-card-refusal.ts
- Foundation
- knowledge.ts
- accessibility-sources.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- session-snapshot-cleanup.ts
- admit-improvement.ts
- deployment-fence.ts
- highestStableAtLeast
- lesson-selection.ts
- indeterminate
- delivery-ownership.ts
- release-floor.ts
- packed-consumer-pnpm.ts
- derive_material
- credential-spans.ts
- validate_wiki_pr_body.cjs
- fact-bounds.ts
- wait-idle.ts
- project-graphql.ts
- recovery-ledger.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 533 edges
2. `TicketJob` - 281 edges
3. `digest()` - 197 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 153 edges
6. `holdReason()` - 153 edges
7. `artifact()` - 125 edges
8. `OfficeSnapshot` - 125 edges
9. `StageResult` - 120 edges
10. `currentAssignment()` - 119 edges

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

## Communities (217 total, 10 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.04
Nodes (99): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+91 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.03
Nodes (94): implementationWorkerContext(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+86 more)

### Community 3 - "process.ts"
Cohesion: 0.05
Nodes (72): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+64 more)

### Community 4 - "cx"
Cohesion: 0.08
Nodes (101): OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels (+93 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (57): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+49 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.07
Nodes (57): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+49 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (74): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+66 more)

### Community 9 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (33): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+25 more)

### Community 10 - "Outbox.tsx"
Cohesion: 0.05
Nodes (65): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+57 more)

### Community 11 - "write-boundary.ts"
Cohesion: 0.04
Nodes (97): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+89 more)

### Community 12 - ".emit"
Cohesion: 0.05
Nodes (144): consumeQAPlanRetry(), continueAccessOnlyPlan(), continueUnsealedQA(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), recoverSavedPlan(), recoverCTOInput() (+136 more)

### Community 13 - "Role"
Cohesion: 0.10
Nodes (43): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+35 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (76): MISSING_NATIVE_LINK, AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+68 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (47): dispatchNightly(), requestDelivery(), OfficeQAHandoffInput, enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+39 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.08
Nodes (50): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+42 more)

### Community 18 - "coordination.ts"
Cohesion: 0.07
Nodes (47): reconcileNoticeConfirmations(), Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, compatible(), dependencyCompletionKey() (+39 more)

### Community 19 - "github-delivery.ts"
Cohesion: 0.04
Nodes (147): containedFile(), queueMergeNotice(), writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+139 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.06
Nodes (69): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+61 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.15
Nodes (30): DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+22 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 24 - "Store"
Cohesion: 0.04
Nodes (75): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+67 more)

### Community 25 - "offices.ts"
Cohesion: 0.09
Nodes (44): commandFeature(), createFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), FeatureCommandSchema, DELAYS (+36 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (88): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+80 more)

### Community 27 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (29): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run, SAVE_REFUSALS (+21 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (67): ProjectCard, defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup() (+59 more)

### Community 29 - "publish-pr.ts"
Cohesion: 0.07
Nodes (47): NOT_AT_TARGET, activeRetry(), withdrawRetry(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), harnessStageResult(), receipt() (+39 more)

### Community 30 - "record-runner-failure.ts"
Cohesion: 0.10
Nodes (36): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+28 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "index.tsx"
Cohesion: 0.05
Nodes (88): authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+80 more)

### Community 33 - "builder-recipe.ts"
Cohesion: 0.05
Nodes (66): RFC-1952, RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet (+58 more)

### Community 34 - "judge-resumes.ts"
Cohesion: 0.10
Nodes (22): absent(), IncidentLedger, judgeResumes(), Open, openSubjects(), checkpointRetried(), movedByHand(), OPERATOR_MOVES (+14 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "assignment-poll.ts"
Cohesion: 0.13
Nodes (29): twgConnection(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+21 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 39 - "closeout-recovery.ts"
Cohesion: 0.12
Nodes (38): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+30 more)

### Community 40 - "unsent-draft/publication.ts"
Cohesion: 0.23
Nodes (26): unsettledFor(), pullRequestObservation(), remoteRefs(), admitStaleDraft(), Refresh, checkRefreshClaim(), verifyRefreshStage(), assertRefreshEvidence() (+18 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.17
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+14 more)

### Community 42 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (31): assertParkDecision(), SourceClosed, CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+23 more)

### Community 43 - ".save"
Cohesion: 0.08
Nodes (64): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+56 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "quota-governor.ts"
Cohesion: 0.13
Nodes (21): withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS (+13 more)

### Community 47 - "dependency-bots/adopt.ts"
Cohesion: 0.10
Nodes (34): closesIssue(), linkPR(), DependabotPR, dependabotPR(), openDependabotPulls(), refusal(), adoptDependencyBot(), adoptOne() (+26 more)

### Community 48 - "index.ts"
Cohesion: 0.09
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+17 more)

### Community 49 - "pass.ts"
Cohesion: 0.07
Nodes (58): LINE_LIMIT, guardPresent(), runnerStatus(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures() (+50 more)

### Community 50 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+34 more)

### Community 51 - "workKey"
Cohesion: 0.07
Nodes (53): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+45 more)

### Community 52 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (28): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+20 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.08
Nodes (61): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+53 more)

### Community 54 - "outbox.ts"
Cohesion: 0.20
Nodes (16): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), settledSlackReadback(), slackRequestSettled() (+8 more)

### Community 55 - "api-routes.ts"
Cohesion: 0.12
Nodes (29): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), assertQuestionVisibility(), featureRoute(), isNotice(), readNotices() (+21 more)

### Community 56 - "launch.mjs"
Cohesion: 0.21
Nodes (16): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+8 more)

### Community 57 - "scheduler.ts"
Cohesion: 0.11
Nodes (14): Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 58 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (83): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+75 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 61 - "work.ts"
Cohesion: 0.07
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 62 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (23): continueImplementation(), drainDelivery(), startPilot(), eligibility(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate() (+15 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (52): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+44 more)

### Community 64 - "project-binding-blocks.ts"
Cohesion: 0.17
Nodes (21): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+13 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (43): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+35 more)

### Community 68 - "ref_node_crypto"
Cohesion: 0.11
Nodes (67): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+59 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (30): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+22 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 71 - "sanitize"
Cohesion: 0.08
Nodes (35): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+27 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 73 - "projects.ts"
Cohesion: 0.10
Nodes (35): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig(), goalEvidencePath(), CEC (+27 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, providers, ProviderStatusChecks (+15 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.11
Nodes (33): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+25 more)

### Community 77 - "admit-repair-waits.ts"
Cohesion: 0.14
Nodes (22): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), admitRepairWaits(), COVERING, expiryEvent() (+14 more)

### Community 78 - "marker-correction.ts"
Cohesion: 0.20
Nodes (21): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), localGitRunner(), originalGit() (+13 more)

### Community 79 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 81 - "alert-issue.ts"
Cohesion: 0.19
Nodes (21): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+13 more)

### Community 82 - "engine.ts"
Cohesion: 0.07
Nodes (11): enableNightly(), FeatureWorkflow, noQuotaHold, ResumeProject, Assessment, fingerprint(), drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 83 - "it-specialist.ts"
Cohesion: 0.14
Nodes (19): partialLocalCleanupKey(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+11 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.05
Nodes (60): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+52 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck (+56 more)

### Community 87 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 88 - "runner-root.ts"
Cohesion: 0.06
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, BILLING_MODE, overseerCommand(), reconcileArgs(), resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK (+49 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.12
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "install-overseer.mjs"
Cohesion: 0.22
Nodes (19): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+11 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.10
Nodes (29): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT (+21 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+13 more)

### Community 93 - "plans.cjs"
Cohesion: 0.17
Nodes (22): fromArgs(), digest(), walk(), titleFromBody(), association(), auditedDigests(), candidate(), cleanCursor() (+14 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 96 - "triage.ts"
Cohesion: 0.03
Nodes (105): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+97 more)

### Community 97 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (25): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+17 more)

### Community 98 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (21): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+13 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (29): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+21 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 101 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), conversationResolved() (+48 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, remoteSlug(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (19): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), alive(), ControllerMachine, option() (+11 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.07
Nodes (44): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+36 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "DailyCTO.tsx"
Cohesion: 0.32
Nodes (8): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, InlineText(), reviewExcerpt(), ReviewText()

### Community 111 - "App.tsx"
Cohesion: 0.05
Nodes (68): BrainDrawer(), blank(), Goals(), resetDraft(), save(), App(), BrainWorkspace, CONNECTION (+60 more)

### Community 112 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (58): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), message(), recordKeys(), settleStaleState(), lapsedIn() (+50 more)

### Community 113 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "projectPolicy"
Cohesion: 0.22
Nodes (12): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+4 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.25
Nodes (16): closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member(), MERGEABLE (+8 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.12
Nodes (24): captureMaintenanceStep(), accessibilitySources(), sourceFindings, sourceReview(), candidateOwner(), SETTLED, skipOwnedCandidate(), Skipped (+16 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+31 more)

### Community 123 - "ref_zod"
Cohesion: 0.09
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 128 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (46): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance, tourStages, useOffice() (+38 more)

### Community 129 - "release-verification.mjs"
Cohesion: 0.30
Nodes (13): digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), verifiedPin(), ancestry(), checkRunnerRoot(), isInstalledLauncher() (+5 more)

### Community 130 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 131 - "halt-report.ts"
Cohesion: 0.08
Nodes (25): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+17 more)

### Community 132 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+9 more)

### Community 133 - "office-client.ts"
Cohesion: 0.10
Nodes (26): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+18 more)

### Community 134 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (32): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+24 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.07
Nodes (31): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+23 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (45): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), taskBriefing(), clearUnblockBrief(), key() (+37 more)

### Community 137 - "stop-evidence.ts"
Cohesion: 0.27
Nodes (14): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), applyLateWindow() (+6 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership() (+35 more)

### Community 140 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (40): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim() (+32 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+24 more)

### Community 142 - "lesson-issue-ready.ts"
Cohesion: 0.26
Nodes (13): assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), firstLane(), instruction(), LaneMove, move() (+5 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.11
Nodes (27): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+19 more)

### Community 146 - "time-readback.ts"
Cohesion: 0.20
Nodes (11): hoursReadbackPending(), Ledger, Read, timeLedger(), TimeLedger, dueReadback(), missedSinceVerified(), Readback (+3 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (70): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost() (+62 more)

### Community 148 - "shared.ts"
Cohesion: 0.04
Nodes (73): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+65 more)

### Community 149 - "post-conflict-preparation.ts"
Cohesion: 0.09
Nodes (47): assertPostConflictFiles(), assertPostConflictOwnership(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation(), within() (+39 more)

### Community 150 - "cec/workflow.ts"
Cohesion: 0.08
Nodes (42): applyIntakeObservation(), checkMail(), drainMail(), requestMail(), latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage() (+34 more)

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.26
Nodes (16): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), collect() (+8 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 154 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (25): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema, identity (+17 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 157 - "assignments.ts"
Cohesion: 0.05
Nodes (58): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+50 more)

### Community 158 - "jira-attempts.ts"
Cohesion: 0.15
Nodes (19): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+11 more)

### Community 160 - "holdReason"
Cohesion: 0.05
Nodes (77): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+69 more)

### Community 161 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 162 - "ref_node_path"
Cohesion: 0.05
Nodes (81): MISSING_SAVED_PLAN, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+73 more)

### Community 163 - "release-marker-check.ts"
Cohesion: 0.17
Nodes (20): Classification, ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+12 more)

### Community 164 - "continue-access-only-plan.ts"
Cohesion: 0.52
Nodes (5): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), entryExists()

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (71): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+63 more)

### Community 166 - "launcher-state.mjs"
Cohesion: 0.20
Nodes (25): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+17 more)

### Community 167 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 168 - "http/context.ts"
Cohesion: 0.10
Nodes (15): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+7 more)

### Community 169 - "session-coverage.ts"
Cohesion: 0.31
Nodes (8): DesktopSessions, claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 170 - "spawn-command.ts"
Cohesion: 0.13
Nodes (24): childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+16 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (44): runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), pinCommand(), ActiveRelease, readActiveRelease(), BUILD_ENV (+36 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 179 - "GitHubDelivery"
Cohesion: 0.09
Nodes (21): GitHubDelivery, adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related (+13 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (16): environmentWait(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "forwarding-status.ts"
Cohesion: 0.28
Nodes (8): Condition, count, ForwardingSummary, Halt, Item, readForwardingStatus(), uuid, writeForwardingStatus()

### Community 184 - "retry-label.ts"
Cohesion: 0.36
Nodes (7): ReadRetry, QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 185 - "original-git.ts"
Cohesion: 0.21
Nodes (22): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, hasCommit() (+14 more)

### Community 186 - "time-ledger.ts"
Cohesion: 0.24
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 187 - "digest"
Cohesion: 0.07
Nodes (75): ctoInputIdentityMatches(), ctoInputRecovered(), runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory (+67 more)

### Community 188 - "deploy.ts"
Cohesion: 0.11
Nodes (42): DEPLOY_PROJECT, abandon(), advance(), DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts (+34 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (52): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+44 more)

### Community 191 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 192 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "inventory-startup-wait.ts"
Cohesion: 0.53
Nodes (5): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON

### Community 195 - "parked-card-refusal.ts"
Cohesion: 0.73
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): normalizeStatement(), deliveryMetrics(), median(), learningMetrics(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons() (+33 more)

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (17): GitHubOperations, actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+9 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "admit-improvement.ts"
Cohesion: 0.17
Nodes (19): writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey() (+11 more)

### Community 203 - "deployment-fence.ts"
Cohesion: 0.26
Nodes (7): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 204 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 205 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (29): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+21 more)

### Community 206 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 207 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 208 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 214 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "fact-bounds.ts"
Cohesion: 0.13
Nodes (26): githubPRDescription(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs() (+18 more)

### Community 227 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 229 - "project-graphql.ts"
Cohesion: 0.07
Nodes (70): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+62 more)

### Community 230 - "recovery-ledger.ts"
Cohesion: 0.12
Nodes (22): OwnerStepItem, ownerStepItems(), signIn(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), assignmentDiagnostics() (+14 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1635 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `process.ts`, `write-boundary.ts`, `.emit`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `coordination.ts`, `github-delivery.ts`, `delivery-retry.ts`, `jira-time.ts`, `offices.ts`, `setup-stop-cap.ts`, `advance-metadata-park.ts`, `publish-pr.ts`, `judge-resumes.ts`, `assignment-poll.ts`, `closeout-recovery.ts`, `unsent-draft/publication.ts`, `time-scope.ts`, `.save`, `Offices`, `quota-governor.ts`, `dependency-bots/adopt.ts`, `workKey`, `trial-comment.ts`, `api-routes.ts`, `scheduler.ts`, `incidents.ts`, `cost-ledger.ts`, `enrollment-gate.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `ref_node_crypto`, `sanitize`, `project-bindings.ts`, `admit-repair-waits.ts`, `marker-correction.ts`, `session-bridge.ts`, `alert-issue.ts`, `engine.ts`, `it-specialist.ts`, `stopped-record.ts`, `reconcileGitHubWrite`, `slack-mapping.ts`, `blocker-followups.ts`, `Coordinator`, `controller-runtime.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `contracts/stale-state.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `OfficeSnapshot`, `draft-provenance.ts`, `ref_node_sqlite`, `goal-reviews.ts`, `worker-runtime.ts`, `stop-evidence.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction-task.ts`, `ticket-evidence.ts`, `lesson-issue-ready.ts`, `time-readback.ts`, `run-accounting.ts`, `shared.ts`, `post-conflict-preparation.ts`, `cec/workflow.ts`, `brain-maintenance.ts`, `assignments.ts`, `jira-attempts.ts`, `holdReason`, `ref_node_path`, `release-marker-check.ts`, `continue-access-only-plan.ts`, `GitHubDelivery`, `sign-in-unpark.ts`, `time-ledger.ts`, `digest`, `superseded-wiki-pr.ts`, `inventory-startup-wait.ts`, `parked-card-refusal.ts`, `knowledge.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `lesson-selection.ts`, `indeterminate`, `fact-bounds.ts`, `project-graphql.ts`, `recovery-ledger.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.042368640533778146 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `OfficeSnapshot`, `draft-provenance.ts`, `cx`, `stop-evidence.ts`, `write-boundary.ts`, `.emit`, `marker-correction-task.ts`, `bot-redo/request.ts`, `scheduled-work.ts`, `record-trigger.ts`, `shared.ts`, `post-conflict-preparation.ts`, `delivery-retry.ts`, `Store`, `advance-metadata-park.ts`, `publish-pr.ts`, `holdReason`, `index.tsx`, `ref_node_path`, `release-marker-check.ts`, `closeout-recovery.ts`, `unsent-draft/publication.ts`, `github-check-selection.ts`, `dependency-bots/adopt.ts`, `QAResultsCard.tsx`, `workKey`, `GitHubDelivery`, `trial-comment.ts`, `outbox.ts`, `sign-in-unpark.ts`, `scheduler.ts`, `digest`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `enrollment-gate.ts`, `parked-card-refusal.ts`, `ref_node_crypto`, `marker-correction.ts`, `alert-issue.ts`, `it-specialist.ts`, `stopped-record.ts`, `fact-bounds.ts`, `call-scope.ts`, `project-graphql.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `agents.ts`, `incidents/routes.ts`, `worker-runtime.ts`, `provider-observation.ts`, `write-boundary.ts`, `.emit`, `ticket-evidence.ts`, `bot-redo/request.ts`, `lesson-issue-ready.ts`, `coordination.ts`, `github-delivery.ts`, `shared.ts`, `time-readback.ts`, `jira-time.ts`, `Store`, `brain-maintenance.ts`, `sandbox-qualification.ts`, `publish-pr.ts`, `assignments.ts`, `holdReason`, `ref_node_path`, `continue-access-only-plan.ts`, `closeout-recovery.ts`, `connectWith`, `.save`, `deploy-plan.ts`, `quota-governor.ts`, `command-registry.ts`, `index.ts`, `workKey`, `GitHubDelivery`, `rate-limit-samples.ts`, `original-git.ts`, `time-ledger.ts`, `scheduler.ts`, `deploy.ts`, `cost-ledger.ts`, `ticket-stage-runner.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `service-health.ts`, `project-bindings.ts`, `release-floor.ts`, `session-bridge.ts`, `engine.ts`, `reconcileGitHubWrite`, `call-scope.ts`, `project-graphql.ts`, `Coordinator`, `controller-runtime.ts`, `readable-jira-comment.ts`, `maintenance/maintenance.ts`, `daily-cto.ts`, `ref_zod`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03488621726062688 - nodes in this community are weakly interconnected._