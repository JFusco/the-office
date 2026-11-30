# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1520 files · ~724,566 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9269 nodes · 38092 edges · 231 communities (222 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1196 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `babc52bf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- agents.ts
- authorize.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- LoadingState
- incidents/routes.ts
- TimeBook.tsx
- features/workflow.ts
- route-activation.ts
- currentAssignment
- PeoplePanel.tsx
- github-readiness.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- coordination.ts
- github-delivery.ts
- run-directories.ts
- overseer-launch.mjs
- outbox.ts
- jira-time.ts
- notifications.ts
- api-routes.ts
- sandbox-qualification.ts
- Ticket
- advance-metadata-park.ts
- knowledge/routes.ts
- overseer/commands.ts
- cases.ts
- index.tsx
- apk-package.ts
- service-ticks.ts
- serve-graph.cjs
- judge-resumes.ts
- routing.cjs
- entry.ts
- closeout-recovery.ts
- record-runner-failure.ts
- time-scope.ts
- process.ts
- .save
- offices.ts
- harness-baseline.ts
- Conversation.tsx
- .emit
- identity-runtime.ts
- pass.ts
- features.ts
- StageResult
- record-event.ts
- trial-comment.ts
- admit-repair-waits.ts
- index.ts
- rootArtifact
- store.ts
- backup-stores.ts
- incidents.ts
- cost-ledger.ts
- work.ts
- conversations/slack.ts
- ticket-stage-runner.ts
- merge-scanner-retry.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- ref_node_crypto
- constellation-runtime.ts
- OfficeScene.tsx
- sanitize
- session-context-file.ts
- ref_zod
- session-scope.ts
- service-health.ts
- azure.ts
- knowledge.ts
- assignments.ts
- write-boundary.ts
- session-bridge.ts
- features/commands.ts
- engine.ts
- it-specialist.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- corroborate.ts
- runner-root.ts
- ref_node_child_process
- setup-stop-cap.ts
- reader-profiles.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- command
- slack-mapping.ts
- archive-plan.cjs
- call-scope.ts
- telemetry/report.ts
- blocker-followups.ts
- on-merge-sync.cjs
- contracts/overseer.ts
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- Goals.tsx
- App.tsx
- contracts/stale-state.ts
- OutboxLessonDecision.tsx
- slack-supersession.ts
- inspect-closed-plan.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- github.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- launch-controller.ts
- refresh-issue-state.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- retrospective-subject.ts
- app-config.ts
- admit-improvement.ts
- halt-report.ts
- ref_node_path
- office-client.ts
- state-parts.ts
- goal-reviews.ts
- worker-runtime.ts
- pilot-delivery.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- Store
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- scope-repair-resume.ts
- run-accounting.ts
- digest
- holdReason
- cec/workflow.ts
- common.cjs
- resume-control.ts
- enrollment-gate.ts
- brain-maintenance.ts
- recorded-gh-command.ts
- it-report.ts
- worker-result.ts
- jira-attempts.ts
- routing.js
- delivery-authority.ts
- useOfficePreferences.ts
- TicketJob
- release-marker-check.ts
- create-candidate.ts
- launcher-run.ts
- launch.mjs
- release-marker-stop.ts
- build-overseer-launcher.mjs
- timed-statements.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- shared.ts
- reader_result.py
- DataPack
- image-scan.ts
- Coordinator
- processGroupAlive
- hashlib
- sign-in-unpark.ts
- fault
- session-snapshot-cleanup.ts
- lesson-issue-ready.ts
- original-git.ts
- time-ledger.ts
- .getEffect
- deploy.ts
- cpio_newc
- superseded-wiki-pr.ts
- session-coverage.ts
- draft-provenance.ts
- inventoryFault
- metadata-park-words.ts
- checkpoint-completion.ts
- Foundation
- weekly-rollup.ts
- accessibility-sources.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- copy.ts
- GitHubOperations
- DeploymentFence
- agreement.ts
- lesson-selection.ts
- indeterminate
- effects.ts
- deploy-command.ts
- OfficeConfigView.tsx
- proof-comment.ts
- derive_material
- restart-stopped-writers.ts
- command-registry.ts
- credential-spans.ts
- stages/stale-state.ts
- validate_wiki_pr_body.cjs
- second-opinion.ts
- OfficeSnapshot
- guest-verdict.ts
- packed-consumer-pnpm.ts
- fact-bounds.ts
- claude-session-context.ts
- correction-checks.ts
- follow-production.ts
- incident-command.ts
- unblock-brief.ts
- wait-idle.ts
- JiraWorklogTransport
- project-graphql.ts
- ITFollowUps.tsx

## God Nodes (most connected - your core abstractions)
1. `Store` - 524 edges
2. `TicketJob` - 271 edges
3. `digest()` - 184 edges
4. `command()` - 168 edges
5. `holdReason()` - 153 edges
6. `GitHubDelivery` - 151 edges
7. `OfficeSnapshot` - 125 edges
8. `artifact()` - 121 edges
9. `StageResult` - 119 edges
10. `workKey()` - 112 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts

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

## Communities (231 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.04
Nodes (124): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn() (+116 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.04
Nodes (63): implementationWorkerContext(), intakeEnumeration(), intakeMembership(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume() (+55 more)

### Community 3 - "authorize.ts"
Cohesion: 0.09
Nodes (50): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+42 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (99): Conversation(), groups, Outbox(), ctoInputFailure(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), ownerStepsFirst(), waitsOnOwner() (+91 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 7 - "LoadingState"
Cohesion: 0.09
Nodes (36): guidanceExcerpt(), KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+28 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.10
Nodes (41): DISMISSAL_CITATIONS, dismissalRequest(), PACKET_EVENTS, REPAIR_SUBJECTS, ResolvedWrite, SubjectFixSchema, WriteRequest, readRepairIssue() (+33 more)

### Community 9 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (35): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+27 more)

### Community 10 - "features/workflow.ts"
Cohesion: 0.12
Nodes (15): featureById(), featureEffectGate(), discoveryPrompt(), planPrompt(), Link, linkFeature(), FeaturePublisher, publishFeature() (+7 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 12 - "currentAssignment"
Cohesion: 0.08
Nodes (57): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+49 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 14 - "github-readiness.ts"
Cohesion: 0.07
Nodes (79): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+71 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (58): requestDelivery(), accounting, DeliverySubject, nonDelivery, originalReads, enrolled(), assessmentSignal(), AssessmentSignals (+50 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.11
Nodes (39): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+31 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.12
Nodes (33): bindLegacyRetries(), LEGACY_LIMIT, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId(), visibleMaintenanceTriggerIds() (+25 more)

### Community 18 - "coordination.ts"
Cohesion: 0.08
Nodes (45): reconcileNoticeConfirmations(), admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, compatible(), dependencyCompletionKey(), dependencyEligibility() (+37 more)

### Community 19 - "github-delivery.ts"
Cohesion: 0.04
Nodes (118): writerRestartInstruction(), findingsBlock(), handsOff(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+110 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.10
Nodes (44): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+36 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "outbox.ts"
Cohesion: 0.05
Nodes (82): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems(), sameOwnerSteps() (+74 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 24 - "notifications.ts"
Cohesion: 0.12
Nodes (30): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, clamp(), LIMITS (+22 more)

### Community 25 - "api-routes.ts"
Cohesion: 0.09
Nodes (30): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), readNotices(), effectiveCause(), REPLACED, goalHistory(), BLOCKED_CAUSES (+22 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (94): timeoutsValid(), GuestLaunchInput, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, RunDirectories (+86 more)

### Community 27 - "Ticket"
Cohesion: 0.10
Nodes (25): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor() (+17 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (78): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+70 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (23): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+15 more)

### Community 30 - "overseer/commands.ts"
Cohesion: 0.08
Nodes (46): guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition, count (+38 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "index.tsx"
Cohesion: 0.07
Nodes (74): OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+66 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.10
Nodes (37): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+29 more)

### Community 34 - "service-ticks.ts"
Cohesion: 0.10
Nodes (38): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+30 more)

### Community 35 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 36 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (29): invalidateHousekeeping(), observeWithHousekeeping(), absent(), IncidentLedger, isOpen(), judgeResumes(), JudgeResumesInput, Open (+21 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (31): LessonSelection, EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+23 more)

### Community 39 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (43): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+35 more)

### Community 40 - "record-runner-failure.ts"
Cohesion: 0.10
Nodes (25): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+17 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.18
Nodes (24): easternDay(), CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), ticketUnresolved() (+16 more)

### Community 42 - "process.ts"
Cohesion: 0.12
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan() (+25 more)

### Community 43 - ".save"
Cohesion: 0.10
Nodes (56): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+48 more)

### Community 44 - "offices.ts"
Cohesion: 0.05
Nodes (31): servedOutbox(), QuestionNotifications, isNotice(), diagnosticSnapshot(), nativeDeliveryResolved(), leadershipContext(), baselined(), expireLearningPackets() (+23 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "Conversation.tsx"
Cohesion: 0.11
Nodes (31): ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), blocker(), recommendedReply(), BrainDrawer(), DrawerHeading() (+23 more)

### Community 47 - ".emit"
Cohesion: 0.10
Nodes (35): Admission, confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), pinCourier (+27 more)

### Community 48 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 49 - "pass.ts"
Cohesion: 0.08
Nodes (48): FailureEvent, failureLine(), LINE_LIMIT, RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures() (+40 more)

### Community 50 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+30 more)

### Community 51 - "StageResult"
Cohesion: 0.06
Nodes (65): activeRetry(), withdrawRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), harnessCloseout(), PASSING, verifyMergeActions() (+57 more)

### Community 52 - "record-event.ts"
Cohesion: 0.09
Nodes (37): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_REASON, DismissalFacts (+29 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial(), isTrialWriter() (+32 more)

### Community 54 - "admit-repair-waits.ts"
Cohesion: 0.18
Nodes (16): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), admitRepairWaits(), COVERING, expiryEvent() (+8 more)

### Community 55 - "index.ts"
Cohesion: 0.07
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+21 more)

### Community 56 - "rootArtifact"
Cohesion: 0.11
Nodes (39): savedActivationFailure(), continuationNativeReview(), continuationWorkerProof(), negativeWorker(), candidateInput(), children, oldAdoptionBasis(), SavedCandidateAdmission (+31 more)

### Community 57 - "store.ts"
Cohesion: 0.10
Nodes (22): Bot, GoalInput, Clock, systemClock, unsettledEffects(), checkpointLabel(), applyConnectionSettings(), closeConnection() (+14 more)

### Community 58 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (81): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), clip(), clipLapse() (+73 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+22 more)

### Community 61 - "work.ts"
Cohesion: 0.08
Nodes (35): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+27 more)

### Community 62 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (21): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), currentOutbox(), comparableSlackText(), labelIsUrl() (+13 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (50): attemptKnowledge(), applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach() (+42 more)

### Community 64 - "merge-scanner-retry.ts"
Cohesion: 0.40
Nodes (9): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+1 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (41): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution() (+33 more)

### Community 68 - "ref_node_crypto"
Cohesion: 0.11
Nodes (63): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+55 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle, system(), unit() (+53 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): itAgent(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+54 more)

### Community 71 - "sanitize"
Cohesion: 0.06
Nodes (48): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+40 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "ref_zod"
Cohesion: 0.06
Nodes (70): escaped(), IntakeBinding, intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt() (+62 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 76 - "azure.ts"
Cohesion: 0.14
Nodes (24): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+16 more)

### Community 77 - "knowledge.ts"
Cohesion: 0.06
Nodes (40): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, decideOfficeProposal() (+32 more)

### Community 78 - "assignments.ts"
Cohesion: 0.11
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+14 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.11
Nodes (28): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+20 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "features/commands.ts"
Cohesion: 0.18
Nodes (22): commandFeature(), reviewQuestions(), automaticIntakeWait(), IntakeView, FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+14 more)

### Community 82 - "engine.ts"
Cohesion: 0.07
Nodes (8): enableNightly(), noQuotaHold, ResumeProject, drainMaintenance(), reconcileMaintenance(), requestMaintenance(), officeCapacity(), Engine

### Community 83 - "it-specialist.ts"
Cohesion: 0.13
Nodes (25): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), stoppedBaseUpdateCandidate(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+17 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.04
Nodes (91): RFC-9580, FLAGS, REPOSITORY, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation (+83 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.06
Nodes (67): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck (+59 more)

### Community 87 - "corroborate.ts"
Cohesion: 0.18
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 88 - "runner-root.ts"
Cohesion: 0.13
Nodes (30): resolveCliRoot(), LOOPBACK, privateDirectories(), RUNNER_DEFAULTS, RunnerPaths, runnerPaths(), officeDataRoot, PIN_ENTRY (+22 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "setup-stop-cap.ts"
Cohesion: 0.09
Nodes (35): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+27 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (28): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT (+20 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 93 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.10
Nodes (44): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS, CpioArchive (+36 more)

### Community 96 - "triage.ts"
Cohesion: 0.12
Nodes (23): budgetRequest(), StaleStateProposal, BudgetedUse, collectOpinion(), collectTriage(), excludedSource(), FrozenSource, GATE_REFUSALS (+15 more)

### Community 97 - "command"
Cohesion: 0.07
Nodes (25): intakeJql(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain() (+17 more)

### Community 98 - "slack-mapping.ts"
Cohesion: 0.14
Nodes (26): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+18 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.05
Nodes (73): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+65 more)

### Community 101 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), ctoInputIdentityMatches() (+48 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "contracts/overseer.ts"
Cohesion: 0.09
Nodes (20): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+12 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (16): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, alive(), ControllerMachine, option(), realMachine() (+8 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.12
Nodes (31): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), parksInJira(), postDevUpdate() (+23 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus, goalKey() (+13 more)

### Community 111 - "App.tsx"
Cohesion: 0.06
Nodes (50): lessonsView(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants (+42 more)

### Community 112 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (39): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), STOPPED, historyMapping, Kind (+31 more)

### Community 113 - "OutboxLessonDecision.tsx"
Cohesion: 0.14
Nodes (23): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+15 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "inspect-closed-plan.ts"
Cohesion: 0.09
Nodes (25): assertOwnership(), closedReadonlyPlan(), Document, document(), entryExists(), inspectClosedQAPlan(), Decision, requestQAPlanRetry() (+17 more)

### Community 119 - "github.ts"
Cohesion: 0.10
Nodes (33): withGitHubOperation(), GitHubMonitor, closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+25 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.13
Nodes (20): captureMaintenanceStep(), sourceFindings, sourceReview(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger(), CmsFollowUpContext (+12 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.12
Nodes (16): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema (+8 more)

### Community 123 - "launch-controller.ts"
Cohesion: 0.11
Nodes (38): controllerStartFailure(), deploy(), exclusively(), unfinishedDeployments(), DeployOutcome, DeployStatus, Digest, append() (+30 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.15
Nodes (16): decideImplementation(), ImplementationDecision, assertCandidateIdle(), Read, requeueWaitedImplement(), baselineLearning(), configureKnowledge(), declineLessonIssue() (+8 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 128 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (20): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+12 more)

### Community 129 - "app-config.ts"
Cohesion: 0.13
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.22
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 131 - "halt-report.ts"
Cohesion: 0.08
Nodes (26): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+18 more)

### Community 132 - "ref_node_path"
Cohesion: 0.07
Nodes (56): file, folder, logs, root, completedPreparation(), allowed, assertStoppedBaseAudit(), AuditRow (+48 more)

### Community 133 - "office-client.ts"
Cohesion: 0.11
Nodes (23): FailureAnswer, HaltAnswer, realMachine(), bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped (+15 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (39): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), selectLessons(), catalogLine(), assertBriefingScope(), taskBriefing() (+31 more)

### Community 137 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (21): candidateBranchMoved(), endChangeScope(), scopeOutgrown(), draftHeadMovedForward(), git(), movedHeadEvent(), recordMovedHead(), continueImplementation() (+13 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (44): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), waitingForCard() (+36 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.12
Nodes (38): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), assertCorrectionCheckout(), bindCorrectionClaim() (+30 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): Connection, twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+25 more)

### Community 142 - "Store"
Cohesion: 0.10
Nodes (18): RepairWaitEntry, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+10 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "scope-repair-resume.ts"
Cohesion: 0.31
Nodes (14): containedFile(), Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim() (+6 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.04
Nodes (76): INVOCATION_SOURCE_REFS, invocationSource(), sections, officeSource(), acceptedCheckpointResult(), captureWorkerKnowledge(), BoundedRead, done() (+68 more)

### Community 148 - "digest"
Cohesion: 0.10
Nodes (34): OwnershipRead, interruptedImplementation(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+26 more)

### Community 149 - "holdReason"
Cohesion: 0.06
Nodes (78): StoppedWriter, PrerequisitesSchema, boardPreflightCandidate(), partialLocalCleanupCandidate(), continuationWorktree(), recoveredFindingsResolved(), dependencyVersion(), handoffSavedPrerequisites() (+70 more)

### Community 150 - "cec/workflow.ts"
Cohesion: 0.09
Nodes (37): enumerateIntakeList(), inPickupOrder(), Intake, text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+29 more)

### Community 151 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "enrollment-gate.ts"
Cohesion: 0.29
Nodes (18): dispatchNightly(), eligibility(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld() (+10 more)

### Community 154 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (18): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "it-report.ts"
Cohesion: 0.17
Nodes (16): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory() (+8 more)

### Community 157 - "worker-result.ts"
Cohesion: 0.17
Nodes (20): digest(), recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, officeSearch(), retrieve() (+12 more)

### Community 158 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 160 - "delivery-authority.ts"
Cohesion: 0.16
Nodes (22): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES, WriterRestartCandidate, writerRestartCandidate() (+14 more)

### Community 161 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 162 - "TicketJob"
Cohesion: 0.08
Nodes (40): removeAdoptedClone(), namedRepairIds(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), dispatchLeadAssessment(), GitHubDelivery, stoppedBaseCheckout(), assertStoppedBaseApproach() (+32 more)

### Community 163 - "release-marker-check.ts"
Cohesion: 0.21
Nodes (18): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+10 more)

### Community 164 - "create-candidate.ts"
Cohesion: 0.31
Nodes (9): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+1 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "release-marker-stop.ts"
Cohesion: 0.14
Nodes (20): Classification, attachCheckout(), interruptCorrectionAtStartup(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), MarkerInspection (+12 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.22
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.07
Nodes (44): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+36 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (44): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+36 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "shared.ts"
Cohesion: 0.06
Nodes (54): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+46 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "Coordinator"
Cohesion: 0.08
Nodes (3): withGitHubSource(), coordination(), Coordinator

### Community 179 - "processGroupAlive"
Cohesion: 0.15
Nodes (20): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), Assessment, bindDiscoveryResume() (+12 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "lesson-issue-ready.ts"
Cohesion: 0.24
Nodes (14): assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), firstLane(), instruction(), LaneMove, move() (+6 more)

### Community 185 - "original-git.ts"
Cohesion: 0.41
Nodes (12): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), ancestor(), introduced() (+4 more)

### Community 186 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), syncing, TimeLedger, missedSinceVerified(), readBackTime(), clearUnsent() (+7 more)

### Community 187 - ".getEffect"
Cohesion: 0.05
Nodes (93): activeEffectId(), NEEDS_EFFECT_ID, retryRead(), settleNotLanded(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit (+85 more)

### Community 188 - "deploy.ts"
Cohesion: 0.14
Nodes (36): DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, operationPaths() (+28 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (121): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+113 more)

### Community 191 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 192 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (33): readRejection(), rejectedDraftPushes(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), preparationRequestResolved(), readStoppedBaseOriginal(), DraftProvenance, draftStep() (+25 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 195 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (9): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+1 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "weekly-rollup.ts"
Cohesion: 0.17
Nodes (19): learningMetrics(), RollupResult, RollupResultSchema, harperFolder(), RETROSPECTIVE_TIMEOUT, lastFriday(), ROLLUP_HISTORY, rollupDue() (+11 more)

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.24
Nodes (18): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+10 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "copy.ts"
Cohesion: 0.24
Nodes (15): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+7 more)

### Community 202 - "GitHubOperations"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 203 - "DeploymentFence"
Cohesion: 0.30
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 204 - "agreement.ts"
Cohesion: 0.18
Nodes (15): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+7 more)

### Community 205 - "lesson-selection.ts"
Cohesion: 0.16
Nodes (12): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, MAINTENANCE, MAX_LESSONS, normalPath(), PURPOSES (+4 more)

### Community 206 - "indeterminate"
Cohesion: 0.11
Nodes (36): ClassifyInput, classifyMarkedCommits(), assertMappedCheckout(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+28 more)

### Community 207 - "effects.ts"
Cohesion: 0.27
Nodes (9): CommentReceipt, AppTrialResult, nextStep(), trialResult(), EffectOperation, EffectVerification, WriterRefused, EffectWriter (+1 more)

### Community 208 - "deploy-command.ts"
Cohesion: 0.10
Nodes (32): ControllerEffects, controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+24 more)

### Community 209 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 210 - "proof-comment.ts"
Cohesion: 0.53
Nodes (10): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+2 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 212 - "restart-stopped-writers.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 213 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 214 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 215 - "stages/stale-state.ts"
Cohesion: 0.43
Nodes (7): CorroborationRequest, key(), staleStateProposal(), validResult(), Opinion, SettlementCandidatesSchema, SettlementProposalSchema

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "second-opinion.ts"
Cohesion: 0.29
Nodes (8): LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, CheckedOpinionInput, FrozenInput, otherProvider(), Provider

### Community 218 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (50): jiraQueueProgress(), nextStage(), marker(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance (+42 more)

### Community 219 - "guest-verdict.ts"
Cohesion: 0.27
Nodes (9): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), sameFile(), TriageResult (+1 more)

### Community 221 - "fact-bounds.ts"
Cohesion: 0.28
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 222 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 223 - "correction-checks.ts"
Cohesion: 0.19
Nodes (16): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), correctionChecks(), HISTORY_SENSITIVE (+8 more)

### Community 224 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 225 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 226 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 227 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 229 - "project-graphql.ts"
Cohesion: 0.09
Nodes (52): NOT_AT_TARGET, BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite() (+44 more)

### Community 230 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1632 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `authorize.ts`, `incidents/routes.ts`, `features/workflow.ts`, `route-activation.ts`, `currentAssignment`, `github-readiness.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `coordination.ts`, `github-delivery.ts`, `outbox.ts`, `jira-time.ts`, `notifications.ts`, `api-routes.ts`, `Ticket`, `advance-metadata-park.ts`, `knowledge/routes.ts`, `judge-resumes.ts`, `entry.ts`, `closeout-recovery.ts`, `time-scope.ts`, `process.ts`, `.save`, `offices.ts`, `.emit`, `identity-runtime.ts`, `StageResult`, `trial-comment.ts`, `admit-repair-waits.ts`, `rootArtifact`, `store.ts`, `incidents.ts`, `cost-ledger.ts`, `conversations/slack.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `ref_node_crypto`, `sanitize`, `azure.ts`, `knowledge.ts`, `assignments.ts`, `write-boundary.ts`, `session-bridge.ts`, `features/commands.ts`, `engine.ts`, `it-specialist.ts`, `stopped-record.ts`, `setup-stop-cap.ts`, `command`, `slack-mapping.ts`, `blocker-followups.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `contracts/stale-state.ts`, `inspect-closed-plan.ts`, `github.ts`, `maintenance/maintenance.ts`, `http/commands.ts`, `retrospective-subject.ts`, `admit-improvement.ts`, `ref_node_path`, `state-parts.ts`, `goal-reviews.ts`, `worker-runtime.ts`, `pilot-delivery.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `scope-repair-resume.ts`, `run-accounting.ts`, `digest`, `holdReason`, `enrollment-gate.ts`, `brain-maintenance.ts`, `it-report.ts`, `worker-result.ts`, `jira-attempts.ts`, `delivery-authority.ts`, `TicketJob`, `release-marker-check.ts`, `create-candidate.ts`, `release-marker-stop.ts`, `shared.ts`, `Coordinator`, `processGroupAlive`, `sign-in-unpark.ts`, `lesson-issue-ready.ts`, `time-ledger.ts`, `.getEffect`, `superseded-wiki-pr.ts`, `draft-provenance.ts`, `checkpoint-completion.ts`, `weekly-rollup.ts`, `accessibility-sources.ts`, `copy.ts`, `GitHubOperations`, `lesson-selection.ts`, `indeterminate`, `effects.ts`, `deploy-command.ts`, `proof-comment.ts`, `OfficeSnapshot`, `correction-checks.ts`, `follow-production.ts`, `project-graphql.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.035544271659790544 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `retrospective-subject.ts`, `ref_node_path`, `cx`, `worker-runtime.ts`, `scheduled-work.ts`, `currentAssignment`, `marker-correction.ts`, `github-readiness.ts`, `scheduled-captures.ts`, `Store`, `record-trigger.ts`, `coordination.ts`, `github-delivery.ts`, `digest`, `holdReason`, `outbox.ts`, `scope-repair-resume.ts`, `notifications.ts`, `advance-metadata-park.ts`, `delivery-authority.ts`, `release-marker-check.ts`, `create-candidate.ts`, `release-marker-stop.ts`, `closeout-recovery.ts`, `shared.ts`, `.emit`, `StageResult`, `processGroupAlive`, `sign-in-unpark.ts`, `rootArtifact`, `store.ts`, `.getEffect`, `superseded-wiki-pr.ts`, `conversations/slack.ts`, `draft-provenance.ts`, `merge-scanner-retry.ts`, `ticket-stage-runner.ts`, `ref_node_crypto`, `proof-comment.ts`, `it-specialist.ts`, `restart-stopped-writers.ts`, `stopped-record.ts`, `OfficeSnapshot`, `fact-bounds.ts`, `call-scope.ts`, `project-graphql.ts`, `App.tsx`, `inspect-closed-plan.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `agents.ts`, `halt-report.ts`, `office-client.ts`, `incidents/routes.ts`, `worker-runtime.ts`, `provider-observation.ts`, `features/workflow.ts`, `marker-correction.ts`, `api-routes.ts`, `advance-metadata-park.ts`, `overseer/commands.ts`, `service-ticks.ts`, `release-marker-stop.ts`, `process.ts`, `spawn-command.ts`, `.emit`, `pass.ts`, `trial-comment.ts`, `index.ts`, `store.ts`, `.getEffect`, `conversations/slack.ts`, `investigations/ledger.ts`, `ref_node_crypto`, `service-health.ts`, `azure.ts`, `assignments.ts`, `effects.ts`, `setup-stop-cap.ts`, `follow-production.ts`, `slack-mapping.ts`, `readable-jira-comment.ts`, `daily-cto.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04276158623984711 - nodes in this community are weakly interconnected._