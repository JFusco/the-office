# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1518 files · ~723,119 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9246 nodes · 37982 edges · 208 communities (200 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1197 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `069b7533`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- Refused
- agents.ts
- process.ts
- index.tsx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- incidents/routes.ts
- TelemetryPanel.tsx
- shared.ts
- route-activation.ts
- ServiceHealthPanel.tsx
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- .getEffect
- sanitize
- recovery/stopped-base-update.ts
- carried-checks.ts
- assertDeliveryMayMutate
- knowledge/routes.ts
- closeout-recovery.ts
- cases.ts
- fact-bounds.ts
- apk-package.ts
- IncidentLedger
- common.cjs
- requests.ts
- routing.cjs
- entry.ts
- workKey
- assignment-poll.ts
- time-scope.ts
- knowledge.ts
- .save
- Offices
- harness-baseline.ts
- security.ts
- rate-limit-samples.ts
- coordination.ts
- pass.ts
- FeatureWorkspace.tsx
- follow-production.ts
- contracts/overseer.ts
- trial-comment.ts
- observe-projects.ts
- contracts/stale-state.ts
- run-model.ts
- weekly-rollup.ts
- run.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- preferences-store.ts
- StageResult
- intent.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- work.ts
- App.tsx
- OfficeScene.tsx
- conversations/conversations.ts
- session-context-file.ts
- ref_zod
- session-scope.ts
- service-health.ts
- azure.ts
- post-conflict-preparation.ts
- jira-attempts.ts
- write-boundary.ts
- session-bridge.ts
- .transaction
- Store
- alert-issue.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- triage.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- quota-governor.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- Ticket
- FeatureError
- builder-recipe.ts
- archive-plan.cjs
- call-scope.ts
- identity-runtime.ts
- blocker-followups.ts
- check.cjs
- snapshot-stores.ts
- extract-worker.mjs
- deploy.ts
- ticket-evidence.ts
- builder_init.py
- pr-observation-graphql.ts
- Goals
- OfficeSnapshot
- pr-observation-shape.ts
- Button
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- operationPaths
- accessibility-sources.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- on-merge-sync.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- release-verification.mjs
- ref_node_path
- admit-improvement.ts
- runner-report.ts
- tracking-issue.ts
- unsent-time.ts
- state-parts.ts
- reader-profiles.ts
- worker-runtime.ts
- Coordinator
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- ref_node_crypto
- store.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- artifact
- run-accounting.ts
- digest
- launcher-state.mjs
- corroborate.ts
- wiki-graph.cjs
- redact-evidence.ts
- record-runner-failure.ts
- goal-reviews.ts
- recorded-gh-command.ts
- holdReason
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- process-group.mjs
- office/readiness.ts
- github-delivery.ts
- publish-pr.ts
- telemetry/report.ts
- launcher-run.ts
- install-overseer.mjs
- provider-files.ts
- build-overseer-launcher.mjs
- it-report.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- owner-merged-stopped.ts
- reader_result.py
- DataPack
- image-scan.ts
- agreement.ts
- stages/stale-state.ts
- hashlib
- call-ledger.ts
- fault
- session-snapshot-cleanup.ts
- Lesson
- incident-command.ts
- cpio-newc.ts
- metadata-context.ts
- deploy-journal.ts
- cpio_newc
- project-graphql.ts
- session-coverage.ts
- restart-writer.ts
- inventoryFault
- restart-stopped-writers.ts
- Outbox.tsx
- Foundation
- kernel-image.ts
- launch.mjs
- inventory-startup-wait.ts
- MachineConfiguration.swift
- runner-root.ts
- controller-runtime.ts
- wait-idle.ts
- continue-access-only-plan.ts
- GitHubDelivery
- connectWith
- derive_material

## God Nodes (most connected - your core abstractions)
1. `Store` - 525 edges
2. `TicketJob` - 270 edges
3. `digest()` - 183 edges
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

## Communities (208 total, 8 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (77): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+69 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.04
Nodes (63): implementationWorkerContext(), intakeEnumeration(), intakeMembership(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume() (+55 more)

### Community 3 - "process.ts"
Cohesion: 0.07
Nodes (53): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+45 more)

### Community 4 - "index.tsx"
Cohesion: 0.06
Nodes (114): KnowledgeState, OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureDelivery(), FeatureDocuments(), views, labels (+106 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.06
Nodes (66): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+58 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (54): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+46 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 10 - "shared.ts"
Cohesion: 0.09
Nodes (41): NOT_AT_TARGET, enterBoundRetry(), parentPrerequisite(), CARD_STATUS_QUERY, readBackSavedDraftUpdates(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility() (+33 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.08
Nodes (53): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+45 more)

### Community 12 - "ServiceHealthPanel.tsx"
Cohesion: 0.14
Nodes (22): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), OwnerSteps, blockedSummary() (+14 more)

### Community 13 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (70): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+62 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (71): candidateBranchMoved(), continueImplementation(), assertOwnership(), dispatchNightly(), drainDelivery(), requestDelivery(), resume(), startPilot() (+63 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+40 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.07
Nodes (54): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+46 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (88): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within() (+80 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.08
Nodes (54): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+46 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (62): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+54 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 24 - ".getEffect"
Cohesion: 0.11
Nodes (19): settleDevUpdate(), channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema (+11 more)

### Community 25 - "sanitize"
Cohesion: 0.05
Nodes (69): implementationContinuationRoute(), qaPlanRetryRoute(), incidentsRoute(), failure(), halt(), parse(), readFailure(), REPORT_LIMIT (+61 more)

### Community 26 - "recovery/stopped-base-update.ts"
Cohesion: 0.09
Nodes (42): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), closeoutRequestResolved(), preparationRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion() (+34 more)

### Community 27 - "carried-checks.ts"
Cohesion: 0.22
Nodes (17): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+9 more)

### Community 28 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (84): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+76 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 30 - "closeout-recovery.ts"
Cohesion: 0.12
Nodes (41): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+33 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "fact-bounds.ts"
Cohesion: 0.30
Nodes (13): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+5 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.10
Nodes (33): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+25 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.06
Nodes (66): SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+58 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "requests.ts"
Cohesion: 0.07
Nodes (31): DeliveryAuthorityInput, accounting, DeliverySubject, nonDelivery, originalReads, observePrerequisites(), adoptCandidate(), reported (+23 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 39 - "workKey"
Cohesion: 0.07
Nodes (63): PrerequisitesSchema, continuationScope(), continuationWorktree(), continuationGuard(), brainImplementationCandidate(), BrainReadback, digest(), implementationRecoveryCandidate() (+55 more)

### Community 40 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (70): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), Execute, Admission, admitReadyCards(), WAIT_STATUSES, confirmedGone() (+62 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 42 - "knowledge.ts"
Cohesion: 0.06
Nodes (45): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, Binding (+37 more)

### Community 43 - ".save"
Cohesion: 0.08
Nodes (69): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+61 more)

### Community 44 - "Offices"
Cohesion: 0.12
Nodes (4): QuestionNotifications, syncIncidents(), InFlightOperations, Offices

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (17): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope (+9 more)

### Community 48 - "coordination.ts"
Cohesion: 0.05
Nodes (56): eligibility(), reconcileNoticeConfirmations(), IntakeContext, defaultPickupStatus(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey() (+48 more)

### Community 49 - "pass.ts"
Cohesion: 0.08
Nodes (47): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+39 more)

### Community 50 - "FeatureWorkspace.tsx"
Cohesion: 0.12
Nodes (26): FeatureQuestionProjection, OutboxQuestionRound(), send(), FeatureReading(), FeatureWorkspace(), send(), phases, LinkedFeatures() (+18 more)

### Community 51 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 52 - "contracts/overseer.ts"
Cohesion: 0.07
Nodes (29): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), common, CorrectionCaseSchema (+21 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.08
Nodes (61): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+53 more)

### Community 54 - "observe-projects.ts"
Cohesion: 0.11
Nodes (24): currentOutbox(), deliveryRetryDecisions(), interruptAdoptions(), Bot, intakeUnderWay(), legacy(), REMOVED_FIELDS, retireLegacyRecovery() (+16 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (80): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+72 more)

### Community 56 - "run-model.ts"
Cohesion: 0.06
Nodes (43): [cmd,...rawArgs], AppTrialCommandIO, LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState() (+35 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (21): learningMetrics(), BRAIN_SCOPE, Kind, RetrospectiveResult, RollupResult, RollupResultSchema, Stage, harperFolder() (+13 more)

### Community 58 - "run.ts"
Cohesion: 0.12
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationHeld(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT (+17 more)

### Community 59 - "incidents.ts"
Cohesion: 0.08
Nodes (54): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+46 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+33 more)

### Community 62 - "preferences-store.ts"
Cohesion: 0.13
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 63 - "StageResult"
Cohesion: 0.07
Nodes (61): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+53 more)

### Community 64 - "intent.ts"
Cohesion: 0.13
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.17
Nodes (18): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+10 more)

### Community 68 - "work.ts"
Cohesion: 0.09
Nodes (74): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+66 more)

### Community 69 - "App.tsx"
Cohesion: 0.06
Nodes (58): BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase (+50 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 71 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (32): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+24 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 73 - "ref_zod"
Cohesion: 0.06
Nodes (63): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot (+55 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+15 more)

### Community 76 - "azure.ts"
Cohesion: 0.10
Nodes (34): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+26 more)

### Community 77 - "post-conflict-preparation.ts"
Cohesion: 0.10
Nodes (46): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+38 more)

### Community 78 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+20 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.08
Nodes (41): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+33 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - ".transaction"
Cohesion: 0.06
Nodes (86): commandFeature(), featureById(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait() (+78 more)

### Community 82 - "Store"
Cohesion: 0.05
Nodes (24): AzureMonitor, draftHeadMovedForward(), git(), movedHeadEvent(), recordMovedHead(), enableNightly(), postDevUpdate(), resumeMovedHead() (+16 more)

### Community 83 - "alert-issue.ts"
Cohesion: 0.17
Nodes (22): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+14 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.08
Nodes (39): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage() (+31 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): capabilityBlockedReviews(), latestReviews(), WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+43 more)

### Community 87 - "triage.ts"
Cohesion: 0.11
Nodes (25): budgetRequest(), LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, BudgetedUse, CheckedOpinionInput, collectOpinion() (+17 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.10
Nodes (23): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+15 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), BrowserPage (+12 more)

### Community 91 - "quota-governor.ts"
Cohesion: 0.17
Nodes (13): withGitHubSource(), GitHubMonitor, CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS, QuotaGate, QuotaHold (+5 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 93 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 96 - "Ticket"
Cohesion: 0.05
Nodes (58): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor() (+50 more)

### Community 97 - "FeatureError"
Cohesion: 0.10
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 98 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+26 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+34 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+44 more)

### Community 103 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 104 - "snapshot-stores.ts"
Cohesion: 0.17
Nodes (23): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+15 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "deploy.ts"
Cohesion: 0.12
Nodes (34): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+26 more)

### Community 107 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (50): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), OUTCOME, qaComment() (+42 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "Goals"
Cohesion: 0.17
Nodes (14): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus, blank() (+6 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (64): jiraQueueProgress(), nextStage(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), sameOwnerSteps() (+56 more)

### Community 112 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (21): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+13 more)

### Community 113 - "Button"
Cohesion: 0.07
Nodes (57): planningAssessable(), TicketPlanningAction(), releaseSoundEvents, themeColor, SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm() (+49 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "operationPaths"
Cohesion: 0.20
Nodes (13): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext, operationPaths(), createDeployToken() (+5 more)

### Community 120 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (64): maintenancePolicies(), GitHubOperations, writerRefused(), writerSuccessor(), captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), accessibilitySources() (+56 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.09
Nodes (23): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+15 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+43 more)

### Community 124 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.09
Nodes (35): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+27 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 128 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 129 - "ref_node_path"
Cohesion: 0.06
Nodes (58): file, folder, logs, root, MISSING_SAVED_PLAN, recoverSavedPlan(), ctoInputIdentityMatches(), ctoInputRecovered() (+50 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 131 - "runner-report.ts"
Cohesion: 0.05
Nodes (58): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), HaltReport (+50 more)

### Community 132 - "tracking-issue.ts"
Cohesion: 0.22
Nodes (17): DependabotPR, ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueBody() (+9 more)

### Community 133 - "unsent-time.ts"
Cohesion: 0.20
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.07
Nodes (36): comparableRow(), START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries (+28 more)

### Community 135 - "reader-profiles.ts"
Cohesion: 0.10
Nodes (29): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT (+21 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (60): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), INSTALLED, installedLesson(), Bucket (+52 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), conversationResolved(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot() (+35 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.04
Nodes (141): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+133 more)

### Community 141 - "ref_node_crypto"
Cohesion: 0.08
Nodes (28): OwnershipRead, closedReadonlyPlan(), Document, document(), entryExists(), inspectClosedQAPlan(), Decision, requestQAPlanRetry() (+20 more)

### Community 142 - "store.ts"
Cohesion: 0.04
Nodes (52): ConversationRetry, matchingRetry(), reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock (+44 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "artifact"
Cohesion: 0.09
Nodes (64): completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+56 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (66): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+58 more)

### Community 148 - "digest"
Cohesion: 0.08
Nodes (42): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+34 more)

### Community 149 - "launcher-state.mjs"
Cohesion: 0.26
Nodes (19): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), readOwner() (+11 more)

### Community 150 - "corroborate.ts"
Cohesion: 0.18
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 152 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 153 - "record-runner-failure.ts"
Cohesion: 0.12
Nodes (22): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration() (+14 more)

### Community 154 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+14 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "holdReason"
Cohesion: 0.10
Nodes (38): replacedReadback(), deliveryIntakeBlocker(), boardPreflightCandidate(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), savedAdmissionUnresolved(), SavedCandidateAdmission, savedCandidateAdmission() (+30 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.35
Nodes (9): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+1 more)

### Community 160 - "process-group.mjs"
Cohesion: 0.21
Nodes (27): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, message(), validPgid(), launch() (+19 more)

### Community 161 - "office/readiness.ts"
Cohesion: 0.21
Nodes (12): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, BlockedCause (+4 more)

### Community 162 - "github-delivery.ts"
Cohesion: 0.04
Nodes (109): containedFile(), writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+101 more)

### Community 163 - "publish-pr.ts"
Cohesion: 0.09
Nodes (44): activeRetry(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+36 more)

### Community 164 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 166 - "install-overseer.mjs"
Cohesion: 0.22
Nodes (19): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+11 more)

### Community 167 - "provider-files.ts"
Cohesion: 0.21
Nodes (12): Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders(), PROVIDER_PATHS (+4 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.13
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "owner-merged-stopped.ts"
Cohesion: 0.08
Nodes (42): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+34 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "agreement.ts"
Cohesion: 0.18
Nodes (15): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+7 more)

### Community 179 - "stages/stale-state.ts"
Cohesion: 0.21
Nodes (15): CorroborationRequest, key(), StaleStateProposal, staleStateProposal(), validResult(), excludedSource(), Opinion, packetDigest() (+7 more)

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

### Community 184 - "Lesson"
Cohesion: 0.19
Nodes (9): LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Lesson (+1 more)

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 187 - "metadata-context.ts"
Cohesion: 0.08
Nodes (62): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+54 more)

### Community 188 - "deploy-journal.ts"
Cohesion: 0.26
Nodes (11): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, recordDeployStep() (+3 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "project-graphql.ts"
Cohesion: 0.08
Nodes (61): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+53 more)

### Community 191 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 192 - "restart-writer.ts"
Cohesion: 0.36
Nodes (9): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WriterRestartCandidate, writerRestartCandidate() (+1 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "restart-stopped-writers.ts"
Cohesion: 0.35
Nodes (9): restartStoppedWriters(), unchangedSinceAccepted(), writerRestarted(), Execute, keptWork(), Read, refObject(), SalvageRetry (+1 more)

### Community 195 - "Outbox.tsx"
Cohesion: 0.06
Nodes (57): Conversation(), ConversationDraft, createConversationDrafts(), SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+49 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 198 - "launch.mjs"
Cohesion: 0.25
Nodes (11): LOOPBACK, officeOrigin(), passDeadline(), isObject(), alone(), helperMain(), send(), tail() (+3 more)

### Community 199 - "inventory-startup-wait.ts"
Cohesion: 0.53
Nodes (5): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "runner-root.ts"
Cohesion: 0.06
Nodes (80): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK (+72 more)

### Community 202 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (25): file, project, root, projectData(), PROJECTS, withCECGoalEvidence(), BackupEntry, BackupInput (+17 more)

### Community 203 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 204 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 205 - "GitHubDelivery"
Cohesion: 0.04
Nodes (92): queueMergeNotice(), assertNoModelFallback(), harnessDelivers(), legacyRecovery(), resumeProviderReviews(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask() (+84 more)

### Community 206 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1629 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `process.ts`, `shared.ts`, `route-activation.ts`, `ServiceHealthPanel.tsx`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `.getEffect`, `sanitize`, `recovery/stopped-base-update.ts`, `assertDeliveryMayMutate`, `knowledge/routes.ts`, `closeout-recovery.ts`, `IncidentLedger`, `requests.ts`, `entry.ts`, `workKey`, `assignment-poll.ts`, `time-scope.ts`, `knowledge.ts`, `.save`, `Offices`, `coordination.ts`, `follow-production.ts`, `trial-comment.ts`, `observe-projects.ts`, `contracts/stale-state.ts`, `weekly-rollup.ts`, `run.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `StageResult`, `intent.ts`, `investigations/ledger.ts`, `work.ts`, `conversations/conversations.ts`, `azure.ts`, `post-conflict-preparation.ts`, `jira-attempts.ts`, `write-boundary.ts`, `session-bridge.ts`, `.transaction`, `alert-issue.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `quota-governor.ts`, `Ticket`, `FeatureError`, `identity-runtime.ts`, `blocker-followups.ts`, `deploy.ts`, `ticket-evidence.ts`, `pr-observation-graphql.ts`, `OfficeSnapshot`, `accessibility-sources.ts`, `daily-cto.ts`, `http/commands.ts`, `ref_node_path`, `admit-improvement.ts`, `tracking-issue.ts`, `unsent-time.ts`, `state-parts.ts`, `worker-runtime.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ref_node_crypto`, `store.ts`, `artifact`, `run-accounting.ts`, `digest`, `goal-reviews.ts`, `holdReason`, `observe-github-merges.ts`, `push-credentials.ts`, `github-delivery.ts`, `publish-pr.ts`, `owner-merged-stopped.ts`, `metadata-context.ts`, `project-graphql.ts`, `restart-writer.ts`, `inventory-startup-wait.ts`, `continue-access-only-plan.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.058333333333333334 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `ref_node_path`, `agents.ts`, `process.ts`, `admit-improvement.ts`, `incidents/routes.ts`, `worker-runtime.ts`, `shared.ts`, `provider-observation.ts`, `marker-correction.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `sandbox-qualification.ts`, `digest`, `jira-time.ts`, `sanitize`, `knowledge/routes.ts`, `closeout-recovery.ts`, `github-delivery.ts`, `publish-pr.ts`, `IncidentLedger`, `requests.ts`, `workKey`, `.save`, `deploy-plan.ts`, `owner-merged-stopped.ts`, `rate-limit-samples.ts`, `coordination.ts`, `metadata-context.ts`, `cost-ledger.ts`, `project-graphql.ts`, `StageResult`, `intent.ts`, `restart-stopped-writers.ts`, `controller-runtime.ts`, `service-health.ts`, `azure.ts`, `continue-access-only-plan.ts`, `GitHubDelivery`, `write-boundary.ts`, `connectWith`, `.transaction`, `jira-attempts.ts`, `session-bridge.ts`, `quota-governor.ts`, `FeatureError`, `call-scope.ts`, `identity-runtime.ts`, `deploy.ts`, `ticket-evidence.ts`, `accessibility-sources.ts`, `daily-cto.ts`, `deploy-command.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `ref_node_path`, `agents.ts`, `runner-report.ts`, `process.ts`, `worker-runtime.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `store.ts`, `digest`, `.getEffect`, `redact-evidence.ts`, `assertDeliveryMayMutate`, `IncidentLedger`, `knowledge.ts`, `spawn-command.ts`, `security.ts`, `pass.ts`, `follow-production.ts`, `trial-comment.ts`, `contracts/stale-state.ts`, `run.ts`, `work.ts`, `conversations/conversations.ts`, `runner-root.ts`, `service-health.ts`, `azure.ts`, `.transaction`, `Store`, `Ticket`, `ticket-evidence.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04315628192032686 - nodes in this community are weakly interconnected._