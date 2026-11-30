# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1519 files · ~724,005 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9260 nodes · 38062 edges · 222 communities (210 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1195 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `15658d5c`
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
- Button
- fix-identity.ts
- TelemetryPanel.tsx
- features/workflow.ts
- route-activation.ts
- holdReason
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- dependency-bots/adopt.ts
- coordination.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- notifications.ts
- security.ts
- sandbox-qualification.ts
- cec.ts
- advance-metadata-park.ts
- assignments.ts
- runner-root.ts
- cases.ts
- SettingsPanel.tsx
- apk-package.ts
- IncidentLedger
- common.cjs
- Coordinator
- routing.cjs
- entry.ts
- artifact
- .emit
- time-scope.ts
- ref_node_crypto
- .save
- Offices
- harness-baseline.ts
- DrawerTopic.tsx
- github-calls.ts
- coordination-pump.ts
- pass.ts
- features.ts
- publish-pr.ts
- builder-recipe.ts
- trial-comment.ts
- quota-governor.ts
- subjectKey
- app-config.ts
- weekly-rollup.ts
- run.ts
- record-runner-failure.ts
- cost-ledger.ts
- incidents.ts
- outbox.ts
- pilot-delivery.ts
- owner-merged-stopped.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- constellation-runtime.ts
- OfficeScene.tsx
- conversations/conversations.ts
- session-context-file.ts
- ref_zod
- session-scope.ts
- service-health.ts
- sanitize
- knowledge.ts
- time-ledger.ts
- .getEffect
- session-bridge.ts
- offices.ts
- engine.ts
- alert-issue.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- triage.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- cec-reads.ts
- marker-correction.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- brain-maintenance.ts
- cec/issue-publication.ts
- launcher-run.ts
- archive-plan.cjs
- call-scope.ts
- EffectIntent
- blocker-followups.ts
- check.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- command
- builder_init.py
- pr-observation-graphql.ts
- Goals.tsx
- App.tsx
- slack-mapping.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- accessibility-sources.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- on-merge-sync.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- retrospective-subject.ts
- write-boundary.ts
- admit-improvement.ts
- runner-routes.ts
- draft-provenance.ts
- provider-files.ts
- ref_node_sqlite
- goal-reviews.ts
- worker-runtime.ts
- Conversation.tsx
- github-workflows.ts
- scheduled-work.ts
- marker-correction-task.ts
- project-bindings.ts
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- accept-stage-result.ts
- run-accounting.ts
- shared.ts
- launcher-state.mjs
- installation-token.ts
- wiki-graph.cjs
- redact-evidence.ts
- enrollment-gate.ts
- evidence-artifacts.ts
- recorded-gh-command.ts
- ITFollowUps.tsx
- observe-github-merges.ts
- write-credential-scope.ts
- routing.js
- process-group.mjs
- work.ts
- github-delivery.ts
- release-marker-check.ts
- telemetry.ts
- vm-service.ts
- install-overseer.mjs
- release-marker-stop.ts
- build-overseer-launcher.mjs
- guest-receipt.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- remove-candidate.ts
- reader_result.py
- DataPack
- image-scan.ts
- verdict-frame.ts
- refusal-capture.ts
- hashlib
- call-ledger.ts
- fault
- session-snapshot-cleanup.ts
- interrupted-work-recovery.ts
- indeterminate
- kernel-image.ts
- digest
- deploy.ts
- cpio_newc
- project-graphql.ts
- session-coverage.ts
- delivery-authority.ts
- inventoryFault
- metadata-park-words.ts
- completed-checkpoints.ts
- Foundation
- shipped-paths.ts
- launch.mjs
- release-marker-policy.ts
- MachineConfiguration.swift
- candidate-adoption.ts
- cli.ts
- deployment-fence.ts
- correction-checks.ts
- project-holds.ts
- classify-marked-commits.ts
- check-job-agreement.ts
- release-floor.ts
- OfficeConfigView.tsx
- ProjectProgress
- derive_material
- unblock-brief.ts
- CommandRegistry
- credential-spans.ts
- wait-idle.ts
- validate_wiki_pr_body.cjs
- restoreInPlace
- JiraWorklogTransport
- qa-plan-retry.ts
- packed-consumer-pnpm.ts
- fact-bounds.ts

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
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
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

## Communities (222 total, 12 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.05
Nodes (87): LedgerOptions, AttributedFailure, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal (+79 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.04
Nodes (68): implementationWorkerContext(), cecReconcilePrompt(), stageInstructions, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+60 more)

### Community 3 - "authorize.ts"
Cohesion: 0.07
Nodes (55): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+47 more)

### Community 4 - "cx"
Cohesion: 0.09
Nodes (92): Outbox(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups() (+84 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.16
Nodes (24): canonicalDevices(), DEVICES, fieldAt(), GuestIdentityError, readArray(), readRecord(), RecordReader, Role (+16 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (60): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+52 more)

### Community 7 - "Button"
Cohesion: 0.07
Nodes (57): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+49 more)

### Community 8 - "fix-identity.ts"
Cohesion: 0.33
Nodes (8): inHistoryOf(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), IncidentRepair

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+32 more)

### Community 10 - "features/workflow.ts"
Cohesion: 0.12
Nodes (15): featureById(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, Link, linkFeature(), FeaturePublisher, publishFeature() (+7 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.09
Nodes (44): ActiveEntry, RollbackEntry, RouteEntry, githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+36 more)

### Community 12 - "holdReason"
Cohesion: 0.05
Nodes (115): continueUnsealedQA(), entry(), deliveryIntakeBlocker(), idle(), boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), continuationScope() (+107 more)

### Community 13 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (74): refusal(), MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE (+66 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (46): dispatchNightly(), requestDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+38 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (58): Accepted, acceptRetrospective(), normalizeStatement(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger() (+50 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (40): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+32 more)

### Community 18 - "dependency-bots/adopt.ts"
Cohesion: 0.10
Nodes (34): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls() (+26 more)

### Community 19 - "coordination.ts"
Cohesion: 0.10
Nodes (28): completeNativeCheckpoint(), Result, checkpointOutcome(), Outcome, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint() (+20 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.06
Nodes (80): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+72 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (58): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+50 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 24 - "notifications.ts"
Cohesion: 0.12
Nodes (26): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+18 more)

### Community 25 - "security.ts"
Cohesion: 0.04
Nodes (95): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), replacedReadback(), dismissalRequest(), readRepairIssue(), incidentsRoute(), packetOf() (+87 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (111): ReaderRecipes, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+103 more)

### Community 27 - "cec.ts"
Cohesion: 0.09
Nodes (38): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA(), QACoverage (+30 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (73): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+65 more)

### Community 29 - "assignments.ts"
Cohesion: 0.07
Nodes (50): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+42 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.05
Nodes (81): header(), readStanding(), BILLING_MODE, guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus() (+73 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "SettingsPanel.tsx"
Cohesion: 0.08
Nodes (43): releaseSoundEvents, themeColor, SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), OfficePreferencesForm(), SHORTCUTS (+35 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.08
Nodes (44): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+36 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "Coordinator"
Cohesion: 0.08
Nodes (5): SettleInputs, withGitHubSource(), coordination(), Coordinator, AssignedIssue

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 39 - "artifact"
Cohesion: 0.05
Nodes (116): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+108 more)

### Community 40 - ".emit"
Cohesion: 0.10
Nodes (35): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+27 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 42 - "ref_node_crypto"
Cohesion: 0.13
Nodes (29): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+21 more)

### Community 43 - ".save"
Cohesion: 0.10
Nodes (53): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+45 more)

### Community 44 - "Offices"
Cohesion: 0.14
Nodes (4): CommittedBrain, mirrorOfficeKnowledge(), Offices, SessionBridge

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "DrawerTopic.tsx"
Cohesion: 0.16
Nodes (24): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry (+16 more)

### Community 47 - "github-calls.ts"
Cohesion: 0.10
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+11 more)

### Community 48 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (21): enterBoundRetry(), parentPrerequisite(), admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, compatible(), dependencyCompletionKey() (+13 more)

### Community 49 - "pass.ts"
Cohesion: 0.08
Nodes (41): RunnerLimits, readHalt(), OfficeReader, bounded(), passAllowance(), passBudget(), PassBudget, Phase (+33 more)

### Community 50 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 51 - "publish-pr.ts"
Cohesion: 0.12
Nodes (27): retryRead(), validCardRead(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), linkDraftIssue(), protectedOriginalClaim() (+19 more)

### Community 52 - "builder-recipe.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial(), isTrialWriter() (+31 more)

### Community 54 - "quota-governor.ts"
Cohesion: 0.15
Nodes (18): boardReadFailure(), GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaHold (+10 more)

### Community 55 - "subjectKey"
Cohesion: 0.04
Nodes (95): attributedRecords(), foldsItsRun(), SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+87 more)

### Community 56 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only(), parseGitHubApp() (+16 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (25): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+17 more)

### Community 58 - "run.ts"
Cohesion: 0.14
Nodes (21): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+13 more)

### Community 59 - "record-runner-failure.ts"
Cohesion: 0.06
Nodes (57): servedOutbox(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), incidentNotices() (+49 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+16 more)

### Community 61 - "incidents.ts"
Cohesion: 0.06
Nodes (57): Admission, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed() (+49 more)

### Community 62 - "outbox.ts"
Cohesion: 0.07
Nodes (41): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+33 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (75): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+67 more)

### Community 64 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (24): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+16 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (22): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), implementationReplacementResolution() (+14 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (61): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+53 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 71 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (30): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+22 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 73 - "ref_zod"
Cohesion: 0.06
Nodes (63): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecIntakePrompt() (+55 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+14 more)

### Community 76 - "sanitize"
Cohesion: 0.06
Nodes (62): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+54 more)

### Community 77 - "knowledge.ts"
Cohesion: 0.06
Nodes (35): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, OfficeKnowledgeStore, proposeOfficeLessons() (+27 more)

### Community 78 - "time-ledger.ts"
Cohesion: 0.08
Nodes (42): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+34 more)

### Community 79 - ".getEffect"
Cohesion: 0.15
Nodes (20): GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker() (+12 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "offices.ts"
Cohesion: 0.15
Nodes (21): commandFeature(), reviewQuestions(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+13 more)

### Community 82 - "engine.ts"
Cohesion: 0.06
Nodes (17): AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail() (+9 more)

### Community 83 - "alert-issue.ts"
Cohesion: 0.19
Nodes (21): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+13 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.06
Nodes (72): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+64 more)

### Community 87 - "triage.ts"
Cohesion: 0.03
Nodes (107): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+99 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (60): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+52 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.09
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 90 - "cec-reads.ts"
Cohesion: 0.06
Nodes (56): parksInJira(), cecReadbackPrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun() (+48 more)

### Community 91 - "marker-correction.ts"
Cohesion: 0.25
Nodes (15): applyCorrection(), moveBranch(), CorrectionOutcome, retain(), localGitRunner(), originalGit(), inspectReleaseMarkers(), carriesMarker() (+7 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 93 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 96 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.11
Nodes (17): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+9 more)

### Community 98 - "launcher-run.ts"
Cohesion: 0.12
Nodes (29): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+21 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.10
Nodes (40): failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner() (+32 more)

### Community 101 - "EffectIntent"
Cohesion: 0.14
Nodes (16): CommentReceipt, NOT_LANDED_SETTLE_MS, settleNotLanded(), Write, AppTrialResult, nextStep(), trialResult(), SelectedWriter (+8 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (58): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), recoveryWait() (+50 more)

### Community 103 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (19): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), alive(), ControllerMachine, option() (+11 more)

### Community 107 - "command"
Cohesion: 0.06
Nodes (42): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+34 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): responseBody(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 110 - "Goals.tsx"
Cohesion: 0.13
Nodes (21): SendMessage, CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList() (+13 more)

### Community 111 - "App.tsx"
Cohesion: 0.04
Nodes (90): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, App(), BrainWorkspace, CONNECTION (+82 more)

### Community 112 - "slack-mapping.ts"
Cohesion: 0.10
Nodes (32): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement() (+24 more)

### Community 113 - "index.tsx"
Cohesion: 0.05
Nodes (75): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision (+67 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (21): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+13 more)

### Community 120 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (38): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+30 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.07
Nodes (26): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), GoalEvidenceRequestSchema (+18 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.10
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 124 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.17
Nodes (20): configureNotices(), NoticeSettings, retryRecipientLookup(), lookupSentNothing(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), configureKnowledge() (+12 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 128 - "retrospective-subject.ts"
Cohesion: 0.23
Nodes (12): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+4 more)

### Community 129 - "write-boundary.ts"
Cohesion: 0.17
Nodes (19): operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite() (+11 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 131 - "runner-routes.ts"
Cohesion: 0.04
Nodes (74): Digest, Evidence, FAILURE_ID, FailureAnswer, failureDigest(), FailureEvent, failureLine(), FailureReceipt (+66 more)

### Community 132 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 133 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 134 - "ref_node_sqlite"
Cohesion: 0.05
Nodes (41): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, readSavedState(), LARGE_KEY_CHARS (+33 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob (+14 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (58): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+50 more)

### Community 137 - "Conversation.tsx"
Cohesion: 0.19
Nodes (15): ChatMarkdown(), Conversation(), ConversationDraft, isLessonDecision(), ChatMarkdown, MessageText(), blocker(), recommendedReply() (+7 more)

### Community 138 - "github-workflows.ts"
Cohesion: 0.20
Nodes (13): Azure, Read, RUNS_PER_PIPELINE, Api, outcome(), run(), PipelineChange, PipelineOutcome (+5 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (45): freshOwnershipRead(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+37 more)

### Community 140 - "marker-correction-task.ts"
Cohesion: 0.12
Nodes (31): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+23 more)

### Community 141 - "project-bindings.ts"
Cohesion: 0.09
Nodes (37): Connection, twgConnection(), twgProfile(), cecChatPrompt(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence() (+29 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.18
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (75): applyIntakeObservation(), containedFile(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+67 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.08
Nodes (44): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost() (+36 more)

### Community 148 - "shared.ts"
Cohesion: 0.03
Nodes (137): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+129 more)

### Community 149 - "launcher-state.mjs"
Cohesion: 0.22
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 150 - "installation-token.ts"
Cohesion: 0.17
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, InstallationTokens (+7 more)

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 152 - "redact-evidence.ts"
Cohesion: 0.10
Nodes (24): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+16 more)

### Community 153 - "enrollment-gate.ts"
Cohesion: 0.36
Nodes (14): eligibility(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+6 more)

### Community 154 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "ITFollowUps.tsx"
Cohesion: 0.13
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+15 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "write-credential-scope.ts"
Cohesion: 0.19
Nodes (15): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+7 more)

### Community 160 - "process-group.mjs"
Cohesion: 0.28
Nodes (21): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+13 more)

### Community 161 - "work.ts"
Cohesion: 0.09
Nodes (35): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+27 more)

### Community 162 - "github-delivery.ts"
Cohesion: 0.03
Nodes (130): writerRestartInstruction(), activeRetry(), assertNoModelFallback(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+122 more)

### Community 163 - "release-marker-check.ts"
Cohesion: 0.26
Nodes (13): ClassifyInput, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), remoteRefs(), Execute (+5 more)

### Community 164 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 165 - "vm-service.ts"
Cohesion: 0.06
Nodes (34): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+26 more)

### Community 166 - "install-overseer.mjs"
Cohesion: 0.15
Nodes (31): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+23 more)

### Community 167 - "release-marker-stop.ts"
Cohesion: 0.24
Nodes (9): Classification, MarkerInspection, packageChange(), ReleaseMarkerRefusal, releaseMarkerStop(), short(), wording(), ReleaseMarkerCommit (+1 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "guest-receipt.ts"
Cohesion: 0.14
Nodes (17): GuestDevice, ClaudeGuestProvider, CodexGuestProvider, GuestIdentity, compare(), compareGuestIdentity(), compareGuestProvider(), GUEST_ORDER (+9 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (45): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), pinCommand(), ActiveRelease, readActiveRelease() (+37 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (21): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+13 more)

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

### Community 179 - "refusal-capture.ts"
Cohesion: 0.35
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "interrupted-work-recovery.ts"
Cohesion: 0.38
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 185 - "indeterminate"
Cohesion: 0.23
Nodes (24): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+16 more)

### Community 186 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 187 - "digest"
Cohesion: 0.09
Nodes (68): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+60 more)

### Community 188 - "deploy.ts"
Cohesion: 0.11
Nodes (42): DEPLOY_PROJECT, abandon(), advance(), DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts (+34 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "project-graphql.ts"
Cohesion: 0.10
Nodes (57): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+49 more)

### Community 191 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 192 - "delivery-authority.ts"
Cohesion: 0.07
Nodes (51): nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WRITER_STAGES (+43 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 195 - "completed-checkpoints.ts"
Cohesion: 0.31
Nodes (7): brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints(), settledRun()

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "shipped-paths.ts"
Cohesion: 0.43
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 198 - "launch.mjs"
Cohesion: 0.19
Nodes (18): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+10 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "candidate-adoption.ts"
Cohesion: 0.39
Nodes (7): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), requireThat()

### Community 203 - "deployment-fence.ts"
Cohesion: 0.26
Nodes (7): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 204 - "correction-checks.ts"
Cohesion: 0.43
Nodes (6): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), VerifiedMapping

### Community 205 - "project-holds.ts"
Cohesion: 0.06
Nodes (73): findingsBlock(), METADATA_PARKS_PER_OBSERVATION, observe(), hasUncertainEffects(), approveMerge(), AdoptionBinding, checksFailed(), checksPassed() (+65 more)

### Community 206 - "classify-marked-commits.ts"
Cohesion: 0.14
Nodes (25): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 207 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 208 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 209 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 212 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 214 - "credential-spans.ts"
Cohesion: 0.06
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 215 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 221 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1630 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `agents.ts`, `authorize.ts`, `features/workflow.ts`, `route-activation.ts`, `holdReason`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `dependency-bots/adopt.ts`, `coordination.ts`, `delivery-retry.ts`, `jira-time.ts`, `notifications.ts`, `security.ts`, `cec.ts`, `advance-metadata-park.ts`, `assignments.ts`, `IncidentLedger`, `Coordinator`, `entry.ts`, `artifact`, `.emit`, `time-scope.ts`, `ref_node_crypto`, `.save`, `Offices`, `coordination-pump.ts`, `publish-pr.ts`, `trial-comment.ts`, `quota-governor.ts`, `subjectKey`, `app-config.ts`, `weekly-rollup.ts`, `run.ts`, `record-runner-failure.ts`, `cost-ledger.ts`, `incidents.ts`, `outbox.ts`, `pilot-delivery.ts`, `owner-merged-stopped.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `OfficeScene.tsx`, `conversations/conversations.ts`, `sanitize`, `knowledge.ts`, `time-ledger.ts`, `.getEffect`, `session-bridge.ts`, `offices.ts`, `engine.ts`, `alert-issue.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `cec-reads.ts`, `marker-correction.ts`, `brain-maintenance.ts`, `cec/issue-publication.ts`, `EffectIntent`, `blocker-followups.ts`, `controller-runtime.ts`, `command`, `pr-observation-graphql.ts`, `slack-mapping.ts`, `index.tsx`, `accessibility-sources.ts`, `daily-cto.ts`, `http/commands.ts`, `retrospective-subject.ts`, `write-boundary.ts`, `admit-improvement.ts`, `draft-provenance.ts`, `ref_node_sqlite`, `goal-reviews.ts`, `worker-runtime.ts`, `scheduled-work.ts`, `marker-correction-task.ts`, `project-bindings.ts`, `scheduler.ts`, `accept-stage-result.ts`, `run-accounting.ts`, `enrollment-gate.ts`, `evidence-artifacts.ts`, `ITFollowUps.tsx`, `observe-github-merges.ts`, `write-credential-scope.ts`, `work.ts`, `github-delivery.ts`, `release-marker-check.ts`, `remove-candidate.ts`, `interrupted-work-recovery.ts`, `digest`, `project-graphql.ts`, `delivery-authority.ts`, `completed-checkpoints.ts`, `shipped-paths.ts`, `correction-checks.ts`, `project-holds.ts`, `classify-marked-commits.ts`, `ProjectProgress`, `fact-bounds.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.048539518900343644 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `agents.ts`, `authorize.ts`, `admit-improvement.ts`, `fix-identity.ts`, `worker-runtime.ts`, `features/workflow.ts`, `holdReason`, `project-bindings.ts`, `bot-redo/request.ts`, `coordination.ts`, `shared.ts`, `delivery-retry.ts`, `jira-time.ts`, `notifications.ts`, `security.ts`, `redact-evidence.ts`, `sandbox-qualification.ts`, `assignments.ts`, `write-credential-scope.ts`, `github-delivery.ts`, `IncidentLedger`, `Coordinator`, `artifact`, `ref_node_crypto`, `.save`, `deploy-plan.ts`, `remove-candidate.ts`, `coordination-pump.ts`, `publish-pr.ts`, `quota-governor.ts`, `app-config.ts`, `indeterminate`, `weekly-rollup.ts`, `deploy.ts`, `cost-ledger.ts`, `project-graphql.ts`, `pilot-delivery.ts`, `delivery-authority.ts`, `completed-checkpoints.ts`, `service-health.ts`, `sanitize`, `project-holds.ts`, `time-ledger.ts`, `.getEffect`, `release-floor.ts`, `session-bridge.ts`, `engine.ts`, `ProjectProgress`, `CommandRegistry`, `marker-correction.ts`, `brain-maintenance.ts`, `cec/issue-publication.ts`, `call-scope.ts`, `controller-runtime.ts`, `accessibility-sources.ts`, `deploy-command.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `retrospective-subject.ts`, `agents.ts`, `draft-provenance.ts`, `cx`, `scheduled-work.ts`, `marker-correction-task.ts`, `holdReason`, `bot-redo/request.ts`, `scheduler.ts`, `record-trigger.ts`, `accept-stage-result.ts`, `dependency-bots/adopt.ts`, `shared.ts`, `delivery-retry.ts`, `advance-metadata-park.ts`, `observe-github-merges.ts`, `release-marker-check.ts`, `artifact`, `.emit`, `release-marker-stop.ts`, `remove-candidate.ts`, `publish-pr.ts`, `interrupted-work-recovery.ts`, `digest`, `project-graphql.ts`, `outbox.ts`, `delivery-authority.ts`, `owner-merged-stopped.ts`, `pilot-delivery.ts`, `resume-arrivals.ts`, `project-holds.ts`, `ProjectProgress`, `alert-issue.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `cec-reads.ts`, `marker-correction.ts`, `fact-bounds.ts`, `call-scope.ts`, `App.tsx`, `index.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03535353535353535 - nodes in this community are weakly interconnected._