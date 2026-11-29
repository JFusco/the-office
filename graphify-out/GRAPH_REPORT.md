# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1520 files · ~723,825 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9257 nodes · 38034 edges · 217 communities (210 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1198 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e83853a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- Refused
- agents.ts
- features.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- command
- TelemetryPanel.tsx
- features/workflow.ts
- write-boundary.ts
- post-conflict-preparation.ts
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- App.tsx
- sandbox-qualification.ts
- launcher-run.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- Effects
- index.ts
- worker-sandbox-run.ts
- carried-checks.ts
- advance-metadata-park.ts
- assignments.ts
- runner-root.ts
- cases.ts
- useOfficePreferences.ts
- apk-package.ts
- IncidentLedger
- common.cjs
- coordination.ts
- routing.cjs
- entry.ts
- artifact
- assignment-poll.ts
- time-scope.ts
- process.ts
- .save
- Offices
- harness-baseline.ts
- credential-patterns.ts
- github-calls.ts
- dependencies.ts
- pass.ts
- QuestionStepper.tsx
- follow-production.ts
- builder-recipe.ts
- trial-comment.ts
- StageResult
- contracts/stale-state.ts
- run-model.ts
- weekly-rollup.ts
- run.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- outbox.ts
- pilot-delivery.ts
- office-client.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- Conversation.tsx
- OfficeScene.tsx
- conversations/conversations.ts
- session-context-file.ts
- project-bindings-config.ts
- session-scope.ts
- service-health.ts
- sanitize
- knowledge.ts
- jira-attempts.ts
- .getEffect
- session-bridge.ts
- ref_node_crypto
- engine.ts
- alert-issue.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- triage.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- marker-correction.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- brain-maintenance.ts
- jiraBinding
- runGuestLauncher
- archive-plan.cjs
- call-scope.ts
- rate-limit-samples.ts
- blocker-followups.ts
- check.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- commit-object.ts
- OfficeSnapshot
- slack-mapping.ts
- index.tsx
- slack-supersession.ts
- record-push.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- accessibility-sources.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- on-merge-sync.cjs
- .emit
- MachineRun
- packet-image.ts
- retrospective-subject.ts
- route-head.ts
- admit-improvement.ts
- halt-report.ts
- draft-provenance.ts
- provider-files.ts
- sanitizeObject
- reader-profiles.ts
- worker-runtime.ts
- readBoundedNoFollowSync
- github-workflows.ts
- scheduled-work.ts
- release-marker-stop.ts
- ticket-evidence.ts
- Store
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- accept-stage-result.ts
- run-accounting.ts
- shared.ts
- launcher-state.mjs
- release-verification.mjs
- wiki-graph.cjs
- resume-control.ts
- runner-routes.ts
- evidence-artifacts.ts
- recorded-gh-command.ts
- it-specialist.ts
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- process-group.mjs
- work.ts
- TicketJob
- marker-publication.ts
- telemetry/report.ts
- vm-service.ts
- install-overseer.mjs
- return-marked-candidate.ts
- build-overseer-launcher.mjs
- cpio-newc.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- workKey
- reader_result.py
- DataPack
- image-scan.ts
- bare-value.ts
- json-layers.ts
- hashlib
- call-ledger.ts
- fault
- session-snapshot-cleanup.ts
- owned-artifact.ts
- original-git.ts
- kernel-image.ts
- harnessDelivers
- deploy.ts
- cpio_newc
- project-graphql.ts
- session-coverage.ts
- restart-writer.ts
- inventoryFault
- claude-session-context.ts
- OutboxLessonDecision.tsx
- Foundation
- indeterminate
- launch.mjs
- release-marker-policy.ts
- MachineConfiguration.swift
- overseer/commands.ts
- incident-command.ts
- DeploymentFence
- github-delivery.ts
- classify-marked-commits.ts
- security.ts
- OfficeConfigView.tsx
- derive_material
- command-registry.ts
- credential-spans.ts
- validate_wiki_pr_body.cjs
- store.ts
- live-reach.ts
- ITFollowUps.tsx
- evidence.ts
- holdReason

## God Nodes (most connected - your core abstractions)
1. `Store` - 525 edges
2. `TicketJob` - 271 edges
3. `digest()` - 184 edges
4. `command()` - 168 edges
5. `holdReason()` - 153 edges
6. `GitHubDelivery` - 151 edges
7. `OfficeSnapshot` - 124 edges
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

## Communities (217 total, 7 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (75): claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+67 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.04
Nodes (89): implementationWorkerContext(), intakeEnumeration(), intakeMembership(), movedHeadNote(), cecPrompt(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt() (+81 more)

### Community 3 - "features.ts"
Cohesion: 0.06
Nodes (64): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+56 more)

### Community 4 - "cx"
Cohesion: 0.08
Nodes (99): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Conversation(), Outbox(), slackMessageStatus(), SlackDeliveryCard(), blockedSummary() (+91 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (57): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+49 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.05
Nodes (73): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+65 more)

### Community 8 - "command"
Cohesion: 0.06
Nodes (57): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+49 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (44): labels, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask(), text(), Agent (+36 more)

### Community 10 - "features/workflow.ts"
Cohesion: 0.10
Nodes (18): featureById(), mutation(), discoveryPrompt(), planPrompt(), Link, linkFeature(), FeaturePublisher, publishFeature() (+10 more)

### Community 11 - "write-boundary.ts"
Cohesion: 0.04
Nodes (102): ActiveEntry, effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp() (+94 more)

### Community 12 - "post-conflict-preparation.ts"
Cohesion: 0.06
Nodes (66): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat() (+58 more)

### Community 13 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (71): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs() (+63 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): requestDelivery(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature() (+49 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+40 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.12
Nodes (34): bindLegacyRetries(), LEGACY_LIMIT, baselined(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+26 more)

### Community 18 - "App.tsx"
Cohesion: 0.07
Nodes (45): App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase, floorVariants (+37 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.06
Nodes (47): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, within(), ALLOW_PROBES, BatteryExpected (+39 more)

### Community 20 - "launcher-run.ts"
Cohesion: 0.06
Nodes (71): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+63 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (53): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+45 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.09
Nodes (40): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+32 more)

### Community 24 - "Effects"
Cohesion: 0.09
Nodes (23): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema, interruptAdoptions() (+15 more)

### Community 25 - "index.ts"
Cohesion: 0.05
Nodes (70): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), incidentsRoute(), resumeSwitch(), SwitchChange (+62 more)

### Community 26 - "worker-sandbox-run.ts"
Cohesion: 0.08
Nodes (51): timeoutsValid(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+43 more)

### Community 27 - "carried-checks.ts"
Cohesion: 0.23
Nodes (16): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+8 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (74): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+66 more)

### Community 29 - "assignments.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+22 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.13
Nodes (31): LOOPBACK, privateDirectories(), RUNNER_DEFAULTS, RunnerLimits, RunnerPaths, runnerPaths(), officeDataRoot, realMachine() (+23 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+22 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.07
Nodes (58): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+50 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "coordination.ts"
Cohesion: 0.05
Nodes (35): SettleInputs, dependencyCompletionKey(), observePrerequisites(), approveMerge(), assertHarnessMayMerge(), HUMAN_MERGE, stoppedAt(), CARD_ACTION (+27 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 39 - "artifact"
Cohesion: 0.04
Nodes (156): containedFile(), PrerequisitesSchema, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+148 more)

### Community 40 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (75): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+67 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.10
Nodes (43): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+35 more)

### Community 42 - "process.ts"
Cohesion: 0.14
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), helperTelemetry(), reserveReplacement(), stageBudget(), classifyFeatureFailure(), automaticEnabled() (+22 more)

### Community 43 - ".save"
Cohesion: 0.10
Nodes (52): unpack(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+44 more)

### Community 44 - "Offices"
Cohesion: 0.13
Nodes (5): QuestionNotifications, mirrorOfficeKnowledge(), Offices, SessionBridge, DailyCTOSummary

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-patterns.ts"
Cohesion: 0.12
Nodes (15): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+7 more)

### Community 47 - "github-calls.ts"
Cohesion: 0.14
Nodes (10): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples (+2 more)

### Community 48 - "dependencies.ts"
Cohesion: 0.21
Nodes (21): dispatchNightly(), eligibility(), admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, compatible(), dependencyEligibility() (+13 more)

### Community 49 - "pass.ts"
Cohesion: 0.09
Nodes (40): JournalView, LauncherState, readLauncherState(), bounded(), passAllowance(), passBudget(), PassBudget, Phase (+32 more)

### Community 50 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (28): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRound, FeatureRoundAuthor, OutboxQuestionRound() (+20 more)

### Community 51 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 52 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, ApkKey (+26 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.08
Nodes (59): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+51 more)

### Community 54 - "StageResult"
Cohesion: 0.10
Nodes (33): activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+25 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (81): ConversationRetry, matchingRetry(), reconcileConversation(), deliveryRetryDecisions(), lastFailedMailCheck(), lastMailCheckOutcome(), LANES, observeProjects() (+73 more)

### Community 56 - "run-model.ts"
Cohesion: 0.08
Nodes (40): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState(), RotationEvidence, StagedCodex (+32 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.16
Nodes (21): expireLearningPackets(), packetReferences(), learningMetrics(), RollupResultSchema, RETROSPECTIVE_TIMEOUT, lastFriday(), ROLLUP_HISTORY, rollupDue() (+13 more)

### Community 58 - "run.ts"
Cohesion: 0.22
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (65): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+57 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (46): Admission, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+38 more)

### Community 62 - "outbox.ts"
Cohesion: 0.06
Nodes (50): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+42 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (57): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+49 more)

### Community 64 - "office-client.ts"
Cohesion: 0.11
Nodes (23): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped, OfficeReader (+15 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.19
Nodes (17): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+9 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (66): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+58 more)

### Community 69 - "Conversation.tsx"
Cohesion: 0.06
Nodes (52): ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), blocker(), recommendedReply(), BrainDrawer(), CameraPose (+44 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), withoutElapsed(), CameraBookmark, restoreBookmark() (+55 more)

### Community 71 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (29): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+21 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "project-bindings-config.ts"
Cohesion: 0.07
Nodes (54): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+46 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.11
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+17 more)

### Community 76 - "sanitize"
Cohesion: 0.08
Nodes (45): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+37 more)

### Community 77 - "knowledge.ts"
Cohesion: 0.07
Nodes (29): normalizeStatement(), OfficeKnowledgeStore, proposeOfficeLessons(), Input, BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind (+21 more)

### Community 78 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (22): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+14 more)

### Community 79 - ".getEffect"
Cohesion: 0.08
Nodes (35): harnessMergeAttempted(), mergeEffects(), officeMerge(), dispatchedMetadataEffect(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner() (+27 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "ref_node_crypto"
Cohesion: 0.26
Nodes (15): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+7 more)

### Community 82 - "engine.ts"
Cohesion: 0.07
Nodes (16): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), enableNightly() (+8 more)

### Community 83 - "alert-issue.ts"
Cohesion: 0.16
Nodes (25): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+17 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.08
Nodes (60): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause() (+52 more)

### Community 87 - "triage.ts"
Cohesion: 0.03
Nodes (108): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+100 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (54): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+46 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.10
Nodes (22): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+14 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (54): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+46 more)

### Community 91 - "marker-correction.ts"
Cohesion: 0.14
Nodes (26): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+18 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 93 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 96 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (23): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+15 more)

### Community 97 - "jiraBinding"
Cohesion: 0.11
Nodes (18): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+10 more)

### Community 98 - "runGuestLauncher"
Cohesion: 0.11
Nodes (19): attempt(), beginTerm(), createMarker(), ignoreLateError(), launchMarkerPath(), measureLauncher(), message(), observeBaseline() (+11 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.10
Nodes (37): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+29 more)

### Community 101 - "rate-limit-samples.ts"
Cohesion: 0.13
Nodes (17): GraphqlAnswer, graphqlAnswer(), responseBody(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS (+9 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 103 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.09
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.07
Nodes (24): [cmd,...rawArgs], AppTrialCommandIO, file, project, root, projectById(), projectData(), PROJECTS (+16 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.07
Nodes (45): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+37 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (49): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance, tourStages, useOffice() (+41 more)

### Community 112 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (21): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+13 more)

### Community 113 - "index.tsx"
Cohesion: 0.05
Nodes (88): groups, ctoInputFailure(), OutboxCTOInput(), recover(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), OutboxSavedImplementation(), apply() (+80 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "record-push.ts"
Cohesion: 0.20
Nodes (14): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+6 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 120 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (40): deliveryIntakeBlocker(), accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource() (+32 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.05
Nodes (54): timestamp, collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict (+46 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.07
Nodes (60): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+52 more)

### Community 124 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 125 - ".emit"
Cohesion: 0.09
Nodes (43): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice() (+35 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 128 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (20): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+12 more)

### Community 129 - "route-head.ts"
Cohesion: 0.08
Nodes (43): writerRestartPending(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader, CoverageRow, Hash (+35 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.25
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 131 - "halt-report.ts"
Cohesion: 0.08
Nodes (26): FailureReceipt, haltCondition(), RUNNER_PROJECT, forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT (+18 more)

### Community 132 - "draft-provenance.ts"
Cohesion: 0.17
Nodes (20): maintenanceVerifiedDraft(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance() (+12 more)

### Community 133 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 134 - "sanitizeObject"
Cohesion: 0.08
Nodes (31): sanitizeObject(), checkpointLabel(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+23 more)

### Community 135 - "reader-profiles.ts"
Cohesion: 0.14
Nodes (21): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CLAUDE_EFFORTS (+13 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (59): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), INSTALLED, installedLesson(), Bucket (+51 more)

### Community 137 - "readBoundedNoFollowSync"
Cohesion: 0.12
Nodes (19): base, count, Current, guardStanding(), iso, LAUNCH_KINDS, LaunchRecord, Observation (+11 more)

### Community 138 - "github-workflows.ts"
Cohesion: 0.15
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+41 more)

### Community 140 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (21): assertMappedCheckout(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+13 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.16
Nodes (21): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+13 more)

### Community 142 - "Store"
Cohesion: 0.06
Nodes (23): accounting, DeliverySubject, nonDelivery, originalReads, GitHubFeaturePublisher, JiraFeaturePublisher, Assessment, OfficeCapacity (+15 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "accept-stage-result.ts"
Cohesion: 0.08
Nodes (48): consumeQAPlanRetry(), NOT_AT_TARGET, readBackSavedDraftUpdates(), acceptStageResult(), StageContext, unresolvedWorkerFailure(), acceptCorrection(), CARD_READ_ARGS (+40 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (63): BoundedRead, done(), readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout (+55 more)

### Community 148 - "shared.ts"
Cohesion: 0.04
Nodes (83): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+75 more)

### Community 149 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (18): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), MAX_PID (+10 more)

### Community 150 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "runner-routes.ts"
Cohesion: 0.15
Nodes (25): classify(), recordRunnerFailure(), Digest, Evidence, FAILURE_ID, failureDigest(), FailureEvent, failureLine() (+17 more)

### Community 154 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+3 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "it-specialist.ts"
Cohesion: 0.07
Nodes (50): replacedReadback(), itChatPrompt(), assessDeliveryAuthority(), assessDeliveryEligibility(), gateRegisteredDelivery(), resolveDeliveryWork(), savedAdmissionUnresolved(), completedConflictDraftUnresolved() (+42 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.29
Nodes (12): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+4 more)

### Community 160 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 161 - "work.ts"
Cohesion: 0.15
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+10 more)

### Community 162 - "TicketJob"
Cohesion: 0.06
Nodes (70): removeAdoptedClone(), namedRepairIds(), assertDeliveryMayMutate(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), park(), parkUnadmittedMetadata(), HarnessPark (+62 more)

### Community 163 - "marker-publication.ts"
Cohesion: 0.46
Nodes (7): admitMarkedPush(), Candidate, publicationRefs(), pullRequestObservation(), remoteRefs(), checkReleaseMarkers(), releaseMarkerApplies()

### Community 164 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 165 - "vm-service.ts"
Cohesion: 0.06
Nodes (33): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+25 more)

### Community 166 - "install-overseer.mjs"
Cohesion: 0.23
Nodes (18): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+10 more)

### Community 167 - "return-marked-candidate.ts"
Cohesion: 0.30
Nodes (12): readSuffix(), recordReturn(), short(), carriesMarker(), dispatchedCorrection(), MAX_RELEASE_MARKER_RETURNS, pendingReturn(), releaseMarkerReturns() (+4 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.15
Nodes (20): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+12 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (50): runningRevision(), runningRevision(), DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease() (+42 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "workKey"
Cohesion: 0.06
Nodes (56): StoppedWriter, initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+48 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "bare-value.ts"
Cohesion: 0.32
Nodes (12): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+4 more)

### Community 179 - "json-layers.ts"
Cohesion: 0.27
Nodes (8): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings(), nonStringValueEnd()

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

### Community 184 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (36): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), digest(), LessonBrainAudit (+28 more)

### Community 185 - "original-git.ts"
Cohesion: 0.41
Nodes (12): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), ancestor(), introduced() (+4 more)

### Community 186 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 187 - "harnessDelivers"
Cohesion: 0.06
Nodes (83): retryRead(), runHarnessStage(), harnessDelivers(), createdContentSha256(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit (+75 more)

### Community 188 - "deploy.ts"
Cohesion: 0.10
Nodes (46): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+38 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "project-graphql.ts"
Cohesion: 0.08
Nodes (65): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+57 more)

### Community 191 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 192 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+10 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 195 - "OutboxLessonDecision.tsx"
Cohesion: 0.14
Nodes (23): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+15 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "indeterminate"
Cohesion: 0.19
Nodes (21): assertSingleRoot(), npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative(), resolveNpm() (+13 more)

### Community 198 - "launch.mjs"
Cohesion: 0.17
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+12 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "overseer/commands.ts"
Cohesion: 0.11
Nodes (32): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl() (+24 more)

### Community 202 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 203 - "DeploymentFence"
Cohesion: 0.40
Nodes (3): assertToken(), Body, DeploymentFence

### Community 205 - "github-delivery.ts"
Cohesion: 0.04
Nodes (111): writerRestartInstruction(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), resumeLinkedDelivery() (+103 more)

### Community 206 - "classify-marked-commits.ts"
Cohesion: 0.14
Nodes (24): Classification, ClassifyInput, classifyMarkedCommits(), MarkerObservation, Inventory, Execute, originalGit(), WalkedCommit (+16 more)

### Community 208 - "security.ts"
Cohesion: 0.11
Nodes (22): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+14 more)

### Community 209 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 214 - "credential-spans.ts"
Cohesion: 0.12
Nodes (31): apostropheEnd(), BARE, bareSpans(), credentialSpans(), genuineGap(), HEADER_VALUE, headerValueEnd(), isQueryLabel() (+23 more)

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "store.ts"
Cohesion: 0.06
Nodes (39): assertQuestionVisibility(), pendingQuestions(), leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+31 more)

### Community 222 - "live-reach.ts"
Cohesion: 0.60
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 223 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 226 - "evidence.ts"
Cohesion: 0.24
Nodes (11): investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), requeueInvestigationEvidence(), ROOT (+3 more)

### Community 228 - "holdReason"
Cohesion: 0.09
Nodes (33): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), deliveryAdmission(), DeliveryAuthorityInput (+25 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1630 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `features.ts`, `command`, `TelemetryPanel.tsx`, `features/workflow.ts`, `write-boundary.ts`, `post-conflict-preparation.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `Effects`, `index.ts`, `advance-metadata-park.ts`, `assignments.ts`, `IncidentLedger`, `coordination.ts`, `entry.ts`, `artifact`, `assignment-poll.ts`, `time-scope.ts`, `process.ts`, `.save`, `Offices`, `dependencies.ts`, `follow-production.ts`, `trial-comment.ts`, `StageResult`, `contracts/stale-state.ts`, `weekly-rollup.ts`, `run.ts`, `incidents.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `outbox.ts`, `pilot-delivery.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `conversations/conversations.ts`, `sanitize`, `knowledge.ts`, `jira-attempts.ts`, `.getEffect`, `session-bridge.ts`, `ref_node_crypto`, `engine.ts`, `alert-issue.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `marker-correction.ts`, `brain-maintenance.ts`, `jiraBinding`, `blocker-followups.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `OfficeSnapshot`, `slack-mapping.ts`, `record-push.ts`, `accessibility-sources.ts`, `daily-cto.ts`, `.emit`, `retrospective-subject.ts`, `route-head.ts`, `admit-improvement.ts`, `draft-provenance.ts`, `sanitizeObject`, `worker-runtime.ts`, `github-workflows.ts`, `scheduled-work.ts`, `release-marker-stop.ts`, `ticket-evidence.ts`, `accept-stage-result.ts`, `run-accounting.ts`, `shared.ts`, `evidence-artifacts.ts`, `it-specialist.ts`, `observe-github-merges.ts`, `push-credentials.ts`, `TicketJob`, `marker-publication.ts`, `return-marked-candidate.ts`, `workKey`, `owned-artifact.ts`, `harnessDelivers`, `deploy.ts`, `project-graphql.ts`, `restart-writer.ts`, `indeterminate`, `github-delivery.ts`, `classify-marked-commits.ts`, `store.ts`, `evidence.ts`, `holdReason`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059720869847452125 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `agents.ts`, `halt-report.ts`, `command`, `worker-runtime.ts`, `github-workflows.ts`, `features/workflow.ts`, `release-marker-stop.ts`, `Store`, `Effects`, `index.ts`, `advance-metadata-park.ts`, `process.ts`, `spawn-command.ts`, `pass.ts`, `follow-production.ts`, `trial-comment.ts`, `owned-artifact.ts`, `run.ts`, `office-client.ts`, `resume-arrivals.ts`, `conversations/conversations.ts`, `overseer/commands.ts`, `service-health.ts`, `.getEffect`, `security.ts`, `sign-in-unpark.ts`, `store.ts`, `readable-jira-comment.ts`, `slack-mapping.ts`, `record-push.ts`, `daily-cto.ts`, `.emit`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `agents.ts`, `features.ts`, `admit-improvement.ts`, `worker-runtime.ts`, `features/workflow.ts`, `write-boundary.ts`, `ticket-evidence.ts`, `Store`, `bot-redo/request.ts`, `accept-stage-result.ts`, `shared.ts`, `jira-time.ts`, `index.ts`, `worker-sandbox-run.ts`, `assignments.ts`, `TicketJob`, `IncidentLedger`, `coordination.ts`, `artifact`, `assignment-poll.ts`, `time-scope.ts`, `process.ts`, `.save`, `deploy-plan.ts`, `workKey`, `dependencies.ts`, `StageResult`, `original-git.ts`, `harnessDelivers`, `deploy.ts`, `cost-ledger.ts`, `project-graphql.ts`, `pilot-delivery.ts`, `restart-writer.ts`, `outbox.ts`, `service-health.ts`, `sanitize`, `github-delivery.ts`, `jira-attempts.ts`, `.getEffect`, `session-bridge.ts`, `engine.ts`, `command-registry.ts`, `marker-correction.ts`, `store.ts`, `brain-maintenance.ts`, `jiraBinding`, `call-scope.ts`, `rate-limit-samples.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `record-push.ts`, `accessibility-sources.ts`, `deploy-command.ts`, `.emit`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03650137741046832 - nodes in this community are weakly interconnected._