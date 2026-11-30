# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1520 files · ~724,426 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9268 nodes · 38090 edges · 232 communities (222 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1196 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b441885`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- agents.ts
- command
- InspectorContent.tsx
- guest-identity.ts
- budget-ledger.ts
- Button
- incidents/routes.ts
- TelemetryPanel.tsx
- github/issue-publication.ts
- route-activation.ts
- artifact
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- .emit
- github-delivery.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- .getEffect
- api-routes.ts
- sandbox-qualification.ts
- cec.ts
- TicketJob
- knowledge/routes.ts
- runner-root.ts
- cases.ts
- index.tsx
- apk-package.ts
- resume-arrivals.ts
- serve-graph.cjs
- cx
- routing.cjs
- entry.ts
- requests.ts
- offices.ts
- time-scope.ts
- office/config.ts
- .save
- Offices
- harness-baseline.ts
- DrawerTopic.tsx
- RateLimitSamples
- identity-runtime.ts
- pass.ts
- features.ts
- publish-pr.ts
- builder-recipe.ts
- trial-comment.ts
- work.ts
- index.ts
- holdReason
- control-store.ts
- run.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- outbox.ts
- pilot-delivery.ts
- owner-merged-stopped.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- ref_node_crypto
- constellation-runtime.ts
- OfficeScene.tsx
- conversations/conversations.ts
- session-context-file.ts
- local-config.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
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
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- reader-profiles.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- FeatureError
- launcher-run.ts
- archive-plan.cjs
- call-scope.ts
- telemetry/report.ts
- blocker-followups.ts
- on-merge-sync.cjs
- contracts/overseer.ts
- extract-worker.mjs
- controller-runtime.ts
- shared.ts
- builder_init.py
- pr-observation-graphql.ts
- OfficeSnapshot
- App.tsx
- contracts/stale-state.ts
- Conversation.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- weekly-rollup.ts
- app-config.ts
- admit-improvement.ts
- sanitize
- ref_node_path
- provider-files.ts
- state-parts.ts
- goal-reviews.ts
- worker-runtime.ts
- office-config.ts
- github-workflows.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- accept-stage-result.ts
- run-accounting.ts
- cec/workflow.ts
- preparation-readback.ts
- carried-checks.ts
- common.cjs
- redact-evidence.ts
- scheduled-features.ts
- handoff-admission.ts
- recorded-gh-command.ts
- it-report.ts
- worker-result.ts
- write-credential-scope.ts
- routing.js
- restart-writer.ts
- preferences-store.ts
- delivery-repairs.ts
- marker-adoption.ts
- validate-stage.ts
- vm-service.ts
- launch.mjs
- release-marker-stop.ts
- build-overseer-launcher.mjs
- timed-statements.ts
- process.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- remove-candidate.ts
- reader_result.py
- DataPack
- image-scan.ts
- verdict-frame.ts
- launch-description.ts
- hashlib
- call-outcome.ts
- fault
- session-snapshot-cleanup.ts
- lesson-issue-ready.ts
- original-git.ts
- kernel-image.ts
- digest
- deploy.ts
- cpio_newc
- project-graphql.ts
- session-coverage.ts
- .activeClaims
- inventoryFault
- stopped-card/reconcile.ts
- checkpoint-completion.ts
- Foundation
- retry-binding.ts
- accessibility-sources.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- projectPolicy
- cli.ts
- operationPaths
- security.ts
- GitHubDelivery
- indeterminate
- refused-qa-result.ts
- release-floor.ts
- OfficeConfigView.tsx
- cpio-newc.ts
- derive_material
- evidence.ts
- command-registry.ts
- credential-spans.ts
- stages/stale-state.ts
- validate_wiki_pr_body.cjs
- restoreInPlace
- ROLE_NAMES
- owner-step-items.ts
- packed-consumer-pnpm.ts
- goal-reporting.ts
- transient-schedule.ts
- commit-object.ts
- follow-production.ts
- endpoint-family.ts
- fix-identity.ts
- learning-events.ts
- retry-label.ts
- parked-card-refusal.ts
- ITFollowUps.tsx
- RecordReader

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
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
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

## Communities (232 total, 10 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.05
Nodes (89): LedgerOptions, AttributedFailure, InvocationResult, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity (+81 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.05
Nodes (52): implementationWorkerContext(), cecReconcilePrompt(), RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+44 more)

### Community 3 - "command"
Cohesion: 0.07
Nodes (37): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), featureRoot() (+29 more)

### Community 4 - "InspectorContent.tsx"
Cohesion: 0.05
Nodes (105): compactSteps(), TicketProgress, LESSON_DIGEST, groups, Outbox(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), ownerStepsFirst() (+97 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.10
Nodes (40): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), Role (+32 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "Button"
Cohesion: 0.08
Nodes (53): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+45 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.10
Nodes (36): DISMISSAL_CITATIONS, dismissalRequest(), PACKET_EVENTS, REPAIR_SUBJECTS, ResolvedWrite, SubjectFixSchema, WriteRequest, readRepairIssue() (+28 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (42): TelemetryReport, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, BreakdownTable() (+34 more)

### Community 10 - "github/issue-publication.ts"
Cohesion: 0.13
Nodes (17): featureById(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+9 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, GitHubAppConfig, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 12 - "artifact"
Cohesion: 0.07
Nodes (87): PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+79 more)

### Community 13 - "Role"
Cohesion: 0.10
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (74): refusal(), MISSING_NATIVE_LINK, stopReason(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+66 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (60): requestDelivery(), createFeature(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertEnrollable(), assertFeatureGate() (+52 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (45): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+37 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 18 - ".emit"
Cohesion: 0.03
Nodes (112): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), handsOff(), Admission, admit(), admitReadyCards() (+104 more)

### Community 19 - "github-delivery.ts"
Cohesion: 0.07
Nodes (50): writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+42 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.07
Nodes (60): NODE_READ_FILES, PacketFileFacts, writePacketImage(), checkScratchDisk(), createScratchDisk(), readSector(), SCRATCH_HEADER_BYTES, scratchDiskPath() (+52 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.18
Nodes (25): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+17 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.06
Nodes (64): twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+56 more)

### Community 24 - ".getEffect"
Cohesion: 0.04
Nodes (72): Azure, AzureRead, containedIn(), ensurePromotionPR(), PromotionIO, promotionText(), ref(), Row (+64 more)

### Community 25 - "api-routes.ts"
Cohesion: 0.12
Nodes (29): implementationContinuationRoute(), qaPlanRetryRoute(), assertQuestionVisibility(), respond(), goalHistory(), saveGoal(), PORT, ROOT (+21 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (91): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+83 more)

### Community 27 - "cec.ts"
Cohesion: 0.09
Nodes (32): changeScopeNote(), movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, capacityInterruptedRun() (+24 more)

### Community 28 - "TicketJob"
Cohesion: 0.06
Nodes (93): enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), requireDeliveryAuthority(), gateRegisteredDelivery(), assertDeliveryMayMutate(), assertMayMutate(), harnessDelivers() (+85 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (31): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+23 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.05
Nodes (82): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK (+74 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "index.tsx"
Cohesion: 0.08
Nodes (53): LessonsView(), SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), OfficePreferencesForm(), SHORTCUTS, PickupForm() (+45 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.09
Nodes (38): RFC-1952, AdmittedInput, AlpineExpectation, AlpineSet, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord (+30 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (82): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+74 more)

### Community 35 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 36 - "cx"
Cohesion: 0.13
Nodes (42): BlockerFollowups(), evidenceText(), field(), jsonString(), opening(), LearningCoverage(), Evidence(), LessonCard() (+34 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 38 - "entry.ts"
Cohesion: 0.07
Nodes (34): guidanceExcerpt(), EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+26 more)

### Community 39 - "requests.ts"
Cohesion: 0.07
Nodes (60): observePrerequisites(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+52 more)

### Community 40 - "offices.ts"
Cohesion: 0.07
Nodes (34): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration() (+26 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.17
Nodes (21): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+13 more)

### Community 42 - "office/config.ts"
Cohesion: 0.08
Nodes (55): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema (+47 more)

### Community 43 - ".save"
Cohesion: 0.09
Nodes (62): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+54 more)

### Community 44 - "Offices"
Cohesion: 0.15
Nodes (3): QuestionNotifications, GitHubCalls, Offices

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "DrawerTopic.tsx"
Cohesion: 0.14
Nodes (27): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState() (+19 more)

### Community 47 - "RateLimitSamples"
Cohesion: 0.12
Nodes (10): AppPrincipals, appCredential(), WriteCredential, SelectedWriter, credentialOptions(), QuotaGovernor, iso(), of() (+2 more)

### Community 48 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (30): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+22 more)

### Community 49 - "pass.ts"
Cohesion: 0.08
Nodes (47): FailureEvent, failureLine(), LINE_LIMIT, RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures() (+39 more)

### Community 50 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 51 - "publish-pr.ts"
Cohesion: 0.11
Nodes (35): activeRetry(), harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), runHarnessStage(), harnessStageResult(), receipt() (+27 more)

### Community 52 - "builder-recipe.ts"
Cohesion: 0.11
Nodes (22): RFC-9580, builderDataPack(), CLAUDE_PRIMARY_FINGERPRINT, object(), rekorEntry(), SQUASHFS_OPTIONS, ALPINE_INDEXES, ALPINE_KEY (+14 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+47 more)

### Community 54 - "work.ts"
Cohesion: 0.09
Nodes (35): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+27 more)

### Community 55 - "index.ts"
Cohesion: 0.07
Nodes (30): intakeLocation(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, server (+22 more)

### Community 56 - "holdReason"
Cohesion: 0.12
Nodes (33): StoppedWriter, boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), partialLocalCleanupCandidate(), SavedCandidateAdmission, savedCandidateAdmission(), postConflictPreparationEvidence() (+25 more)

### Community 57 - "control-store.ts"
Cohesion: 0.13
Nodes (12): Briefing, saveReviewBriefing(), systemClock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache() (+4 more)

### Community 58 - "run.ts"
Cohesion: 0.22
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 59 - "incidents.ts"
Cohesion: 0.07
Nodes (67): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+59 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.09
Nodes (46): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+38 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 62 - "outbox.ts"
Cohesion: 0.19
Nodes (15): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+7 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (56): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+48 more)

### Community 64 - "owner-merged-stopped.ts"
Cohesion: 0.11
Nodes (33): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+25 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (21): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+13 more)

### Community 68 - "ref_node_crypto"
Cohesion: 0.15
Nodes (46): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume(), ResumeAdmission, ResumeIntent (+38 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (30): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+22 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 71 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (23): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+15 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 73 - "local-config.ts"
Cohesion: 0.09
Nodes (42): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeMembership(), projectListScope(), cecIntakePrompt(), cecReadbackPrompt() (+34 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+14 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.08
Nodes (43): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+35 more)

### Community 77 - "knowledge.ts"
Cohesion: 0.10
Nodes (24): curateLesson(), Curation, CurationAction, mergeEvidence(), Kind, RetrospectiveResult, Stage, ImprovementGrant (+16 more)

### Community 78 - "assignments.ts"
Cohesion: 0.11
Nodes (23): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+15 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.10
Nodes (27): GitHubOperations, validateGitHubIssue(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal() (+19 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "features/commands.ts"
Cohesion: 0.25
Nodes (17): commandFeature(), reviewQuestions(), FeatureCommandSchema, automaticIntakeWait(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+9 more)

### Community 82 - "engine.ts"
Cohesion: 0.08
Nodes (13): applyIntakeObservation(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), noQuotaHold, ResumeProject (+5 more)

### Community 83 - "it-specialist.ts"
Cohesion: 0.19
Nodes (15): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+7 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.10
Nodes (36): alpineSet(), bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage() (+28 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+56 more)

### Community 87 - "corroborate.ts"
Cohesion: 0.11
Nodes (33): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+25 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (55): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+47 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (50): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT (+42 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.09
Nodes (30): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+22 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 93 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 96 - "triage.ts"
Cohesion: 0.10
Nodes (30): AdmissionRequest, budgetRequest(), LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, BudgetedCall, BudgetedUse (+22 more)

### Community 97 - "FeatureError"
Cohesion: 0.16
Nodes (10): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+2 more)

### Community 98 - "launcher-run.ts"
Cohesion: 0.12
Nodes (29): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+21 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.12
Nodes (31): graphqlCounts(), bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), Runner (+23 more)

### Community 101 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.25
Nodes (22): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+14 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "contracts/overseer.ts"
Cohesion: 0.07
Nodes (29): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), common, CorrectionCaseSchema (+21 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (19): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+11 more)

### Community 107 - "shared.ts"
Cohesion: 0.03
Nodes (92): carriedNotRepeated(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations, jiraRecord() (+84 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (52): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+44 more)

### Community 111 - "App.tsx"
Cohesion: 0.05
Nodes (51): releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+43 more)

### Community 112 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (73): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+65 more)

### Community 113 - "Conversation.tsx"
Cohesion: 0.10
Nodes (31): knowledgeOutbox(), ChatMarkdown(), Conversation(), send(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+23 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.09
Nodes (26): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+18 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.09
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+46 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.12
Nodes (25): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), normalizeStatement(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson() (+17 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 128 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (30): deliveryMetrics(), median(), learningMetrics(), maintenanceSubject(), MaintenanceSubjectFacts, BRAIN_SCOPE, RollupResult, RollupResultSchema (+22 more)

### Community 129 - "app-config.ts"
Cohesion: 0.13
Nodes (24): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+16 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 131 - "sanitize"
Cohesion: 0.05
Nodes (53): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), sanitize(), RUNNER_DEFAULTS, forwardFailures(), forwardIntent() (+45 more)

### Community 132 - "ref_node_path"
Cohesion: 0.06
Nodes (72): file, folder, logs, root, MISSING_SAVED_PLAN, recoverSavedPlan(), ctoInputIdentityMatches(), ctoInputRecovered() (+64 more)

### Community 133 - "provider-files.ts"
Cohesion: 0.18
Nodes (14): admitInputs(), InputAdmissionError, readAdmitted(), archiveExecutable(), Admitted, admittedBinaries(), Binary, BWRAP_PATH (+6 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.07
Nodes (38): BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf(), storeMissing(), APPENDED_TABLE (+30 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (62): savedStageCompletion(), SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), INSTALLED (+54 more)

### Community 137 - "office-config.ts"
Cohesion: 0.11
Nodes (20): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), ServiceContext, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary() (+12 more)

### Community 138 - "github-workflows.ts"
Cohesion: 0.15
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.11
Nodes (41): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+33 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (36): twgConnection(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState (+28 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.08
Nodes (22): Clock, OfficeCapacity, operationsSlot(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork() (+14 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "accept-stage-result.ts"
Cohesion: 0.13
Nodes (35): containedFile(), acceptStageResult(), acceptConflictRepair(), recordJobApproach(), unresolvedWorkerFailure(), acceptCorrection(), revalidateWriterAdoption(), CorrectionAcceptance (+27 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (70): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost() (+62 more)

### Community 148 - "cec/workflow.ts"
Cohesion: 0.04
Nodes (84): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+76 more)

### Community 149 - "preparation-readback.ts"
Cohesion: 0.14
Nodes (24): readPostConflictPreparationFacts(), bindPreparationBoardOrigins(), claimSchema, eventSchema, PreparationBoardOrigin, readPreparationBoardOrigins(), updateSchema, readyOnlyReceiptHistory() (+16 more)

### Community 150 - "carried-checks.ts"
Cohesion: 0.17
Nodes (21): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+13 more)

### Community 151 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 152 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (22): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_RECORDS, PACKET_SUBJECTS, redacted() (+14 more)

### Community 153 - "scheduled-features.ts"
Cohesion: 0.42
Nodes (13): dispatchNightly(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight() (+5 more)

### Community 154 - "handoff-admission.ts"
Cohesion: 0.15
Nodes (24): actionKey(), CATEGORIZED, claimed(), Entry, episodeAt(), executing(), Execution, exit() (+16 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "it-report.ts"
Cohesion: 0.16
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+10 more)

### Community 157 - "worker-result.ts"
Cohesion: 0.17
Nodes (16): recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation(), knowledgeCitationGuidance, KnowledgeCitationsSchema, captureWorkerKnowledge() (+8 more)

### Community 158 - "write-credential-scope.ts"
Cohesion: 0.22
Nodes (15): githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+7 more)

### Community 160 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+10 more)

### Community 161 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 162 - "delivery-repairs.ts"
Cohesion: 0.10
Nodes (41): removeAdoptedClone(), namedRepairIds(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), stoppedBaseCheckout(), assertStoppedBaseApproach(), stoppedBaseNextStage(), discussion() (+33 more)

### Community 163 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (19): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+11 more)

### Community 164 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 165 - "vm-service.ts"
Cohesion: 0.06
Nodes (34): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+26 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (21): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+13 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 170 - "process.ts"
Cohesion: 0.14
Nodes (23): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+15 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (43): runningRevision(), releaseIdentity(), runtimeRevision(), PIN_ENTRY, pinCommand(), ActiveRelease, readActiveRelease(), BUILD_ENV (+35 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (27): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+19 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "verdict-frame.ts"
Cohesion: 0.26
Nodes (6): FRAME_REFUSALS, FRAME_RUN_ID, FrameResult, Phase, VERDICT_FRAME_LIMITS, VerdictFrameReader

### Community 179 - "launch-description.ts"
Cohesion: 0.17
Nodes (17): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+9 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "call-outcome.ts"
Cohesion: 0.16
Nodes (18): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+10 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "lesson-issue-ready.ts"
Cohesion: 0.23
Nodes (14): defaultPickupStatus(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), firstLane(), instruction(), LaneMove (+6 more)

### Community 185 - "original-git.ts"
Cohesion: 0.41
Nodes (12): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), ancestor(), introduced() (+4 more)

### Community 186 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 187 - "digest"
Cohesion: 0.08
Nodes (73): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+65 more)

### Community 188 - "deploy.ts"
Cohesion: 0.09
Nodes (52): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), abandon(), advance(), DeployContext (+44 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "project-graphql.ts"
Cohesion: 0.05
Nodes (95): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+87 more)

### Community 191 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 192 - ".activeClaims"
Cohesion: 0.06
Nodes (63): writerRestartPending(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryIntakeBlocker(), accounting, DeliverySubject, nonDelivery (+55 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "stopped-card/reconcile.ts"
Cohesion: 0.20
Nodes (16): deliveryAdmission(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+8 more)

### Community 195 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (9): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+1 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "retry-binding.ts"
Cohesion: 0.29
Nodes (14): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+6 more)

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.26
Nodes (16): actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation, reconcileSourceEffects() (+8 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.24
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "projectPolicy"
Cohesion: 0.23
Nodes (12): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+4 more)

### Community 203 - "operationPaths"
Cohesion: 0.19
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, operationPaths() (+6 more)

### Community 204 - "security.ts"
Cohesion: 0.14
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 205 - "GitHubDelivery"
Cohesion: 0.07
Nodes (51): APPROACH_GUIDANCE, GitHubDelivery, hasUncertainEffects(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE (+43 more)

### Community 206 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 207 - "refused-qa-result.ts"
Cohesion: 0.27
Nodes (11): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), acceptableRefusedQA(), refusedByGate() (+3 more)

### Community 208 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 209 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 210 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 212 - "evidence.ts"
Cohesion: 0.27
Nodes (8): investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, officeSource(), LaunchPolicy, launchPolicyFacts(), lifecycleFacts()

### Community 213 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 214 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 215 - "stages/stale-state.ts"
Cohesion: 0.29
Nodes (11): CorroborationRequest, key(), StaleStateProposal, staleStateProposal(), validResult(), Opinion, packetDigest(), readOpinionInput() (+3 more)

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 218 - "ROLE_NAMES"
Cohesion: 0.33
Nodes (7): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, ROLE_NAMES, STAGE_LABELS, jiraProgress()

### Community 219 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 221 - "goal-reporting.ts"
Cohesion: 0.16
Nodes (22): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+14 more)

### Community 222 - "transient-schedule.ts"
Cohesion: 0.29
Nodes (9): DeliveryPolicy, deliveryPolicy(), QUOTA_FALLBACK_MS, quotaStop(), SERVER_ERROR_TAIL_MS, ghServerError(), ghStatus(), ghTooManyRequests (+1 more)

### Community 223 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 224 - "follow-production.ts"
Cohesion: 0.38
Nodes (8): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), followProduction(), lastFailure, observeProductionDeploy()

### Community 225 - "endpoint-family.ts"
Cohesion: 0.31
Nodes (9): GitHubOperation, classify(), endpoint(), GitHubCall, githubCall(), OPAQUE, repositoryFamily(), TERMINAL (+1 more)

### Community 226 - "fix-identity.ts"
Cohesion: 0.40
Nodes (6): FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub()

### Community 227 - "learning-events.ts"
Cohesion: 0.42
Nodes (6): improvementIntakeGate(), captureLearning(), learningDigest(), recordLearningOpportunity(), maintenanceStopKey(), BlockerFollowup

### Community 228 - "retry-label.ts"
Cohesion: 0.43
Nodes (6): QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 229 - "parked-card-refusal.ts"
Cohesion: 0.73
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 230 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1632 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `agents.ts`, `command`, `github/issue-publication.ts`, `route-activation.ts`, `artifact`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `.emit`, `github-delivery.ts`, `delivery-retry.ts`, `jira-time.ts`, `.getEffect`, `api-routes.ts`, `cec.ts`, `TicketJob`, `knowledge/routes.ts`, `resume-arrivals.ts`, `entry.ts`, `requests.ts`, `offices.ts`, `time-scope.ts`, `office/config.ts`, `.save`, `Offices`, `identity-runtime.ts`, `publish-pr.ts`, `trial-comment.ts`, `work.ts`, `holdReason`, `control-store.ts`, `run.ts`, `incidents.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `owner-merged-stopped.ts`, `investigations/ledger.ts`, `ref_node_crypto`, `conversations/conversations.ts`, `local-config.ts`, `project-bindings.ts`, `assignments.ts`, `write-boundary.ts`, `session-bridge.ts`, `features/commands.ts`, `engine.ts`, `it-specialist.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `FeatureError`, `blocker-followups.ts`, `controller-runtime.ts`, `pr-observation-graphql.ts`, `OfficeSnapshot`, `contracts/stale-state.ts`, `maintenance/maintenance.ts`, `daily-cto.ts`, `http/commands.ts`, `weekly-rollup.ts`, `admit-improvement.ts`, `ref_node_path`, `state-parts.ts`, `goal-reviews.ts`, `worker-runtime.ts`, `github-workflows.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `scheduler.ts`, `accept-stage-result.ts`, `run-accounting.ts`, `cec/workflow.ts`, `preparation-readback.ts`, `scheduled-features.ts`, `it-report.ts`, `worker-result.ts`, `write-credential-scope.ts`, `restart-writer.ts`, `delivery-repairs.ts`, `marker-adoption.ts`, `validate-stage.ts`, `release-marker-stop.ts`, `process.ts`, `remove-candidate.ts`, `lesson-issue-ready.ts`, `digest`, `project-graphql.ts`, `.activeClaims`, `stopped-card/reconcile.ts`, `checkpoint-completion.ts`, `retry-binding.ts`, `accessibility-sources.ts`, `GitHubDelivery`, `indeterminate`, `refused-qa-result.ts`, `evidence.ts`, `goal-reporting.ts`, `follow-production.ts`, `learning-events.ts`, `parked-card-refusal.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04700061842918986 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `weekly-rollup.ts`, `InspectorContent.tsx`, `ref_node_path`, `worker-runtime.ts`, `scheduled-work.ts`, `artifact`, `marker-correction.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `scheduler.ts`, `record-trigger.ts`, `.emit`, `github-delivery.ts`, `accept-stage-result.ts`, `cec/workflow.ts`, `delivery-retry.ts`, `preparation-readback.ts`, `.getEffect`, `restart-writer.ts`, `delivery-repairs.ts`, `marker-adoption.ts`, `validate-stage.ts`, `cx`, `release-marker-stop.ts`, `requests.ts`, `remove-candidate.ts`, `publish-pr.ts`, `holdReason`, `digest`, `project-graphql.ts`, `outbox.ts`, `.activeClaims`, `pilot-delivery.ts`, `stopped-card/reconcile.ts`, `owner-merged-stopped.ts`, `ref_node_crypto`, `retry-binding.ts`, `release-marker-policy.ts`, `GitHubDelivery`, `refused-qa-result.ts`, `it-specialist.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `ROLE_NAMES`, `goal-reporting.ts`, `call-scope.ts`, `parked-card-refusal.ts`, `shared.ts`, `OfficeSnapshot`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `agents.ts`, `worker-runtime.ts`, `github-workflows.ts`, `scheduled-work.ts`, `.emit`, `.getEffect`, `api-routes.ts`, `redact-evidence.ts`, `TicketJob`, `runner-root.ts`, `resume-arrivals.ts`, `release-marker-stop.ts`, `process.ts`, `remove-candidate.ts`, `pass.ts`, `trial-comment.ts`, `index.ts`, `run.ts`, `conversations/conversations.ts`, `service-health.ts`, `project-bindings.ts`, `security.ts`, `assignments.ts`, `sign-in-unpark.ts`, `goal-reporting.ts`, `follow-production.ts`, `shared.ts`, `contracts/stale-state.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04647983595352016 - nodes in this community are weakly interconnected._