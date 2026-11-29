# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1514 files · ~721,798 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9230 nodes · 37893 edges · 212 communities (202 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1197 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bafa853e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- agents.ts
- features.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- incidents/routes.ts
- TelemetryPanel.tsx
- runner-root.ts
- route-activation.ts
- shared.ts
- PeoplePanel.tsx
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
- index.ts
- app-config.ts
- assignment.ts
- advance-metadata-park.ts
- knowledge/routes.ts
- closeout-supervision-proof.ts
- cases.ts
- goal-reporting.ts
- apk-package.ts
- judge-resumes.ts
- common.cjs
- dependency-bots/adopt.ts
- routing.cjs
- entry.ts
- requests.ts
- assignment-poll.ts
- time-scope.ts
- assignments.ts
- .save
- Offices
- harness-baseline.ts
- credential-spans.ts
- rate-limit-samples.ts
- pilot-delivery.ts
- pass.ts
- FeatureWorkspace.tsx
- follow-production.ts
- triage.ts
- trial-comment.ts
- slack-mapping.ts
- contracts/stale-state.ts
- reader-result.ts
- weekly-rollup.ts
- runner-routes.ts
- incidents.ts
- cost-ledger.ts
- work.ts
- useOfficePreferences.ts
- ticket-stage-runner.ts
- engine.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- App.tsx
- OfficeScene.tsx
- .emit
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- post-conflict-preparation.ts
- time-readback.ts
- write-boundary.ts
- session-bridge.ts
- .transaction
- Store
- workKey
- viewer.js
- build-image.ts
- stopped-record.ts
- office-client.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- quota-governor.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- cec.ts
- reconcileGitHubWrite
- builder-recipe.ts
- archive-plan.cjs
- call-scope.ts
- installation-token.ts
- blocker-followups.ts
- check.cjs
- deploy.ts
- extract-worker.mjs
- deploy-context.ts
- Ticket
- builder_init.py
- pr-observation-graphql.ts
- Goals.tsx
- work-summary.ts
- pr-observation-shape.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- DeploymentFence
- accessibility-sources.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- on-merge-sync.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- runner-state.ts
- ref_node_path
- improvement-incident.ts
- runner-report.ts
- tracking-issue.ts
- unsent-time.ts
- state-parts.ts
- image-inputs.ts
- knowledge.ts
- Coordinator
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- ref_node_crypto
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- artifact
- run-accounting.ts
- continue-ownership-read.ts
- launcher-state.mjs
- it-specialist.ts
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
- proof-comment.ts
- github-delivery.ts
- validate-stage.ts
- telemetry/report.ts
- launcher-run.ts
- launch.mjs
- provider-files.ts
- build-overseer-launcher.mjs
- diagnostic-snapshot.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- remove-candidate.ts
- reader_result.py
- DataPack
- image-scan.ts
- store-fingerprint.ts
- image-tree.ts
- hashlib
- security.ts
- fault
- session-snapshot-cleanup.ts
- trial-result.ts
- incident-command.ts
- metadata-park-words.ts
- digest
- jira-attempts.ts
- cpio_newc
- project-graphql.ts
- context-failure-transport.ts
- validate_wiki_pr_body.cjs
- inventoryFault
- install-service.mjs
- OfficeSnapshot
- Foundation
- gzip-members.ts
- helper.mjs
- inventory-startup-wait.ts
- MachineConfiguration.swift
- overseer/commands.ts
- controller-runtime.ts
- ref_zod
- continue-access-only-plan.ts
- draft-provenance.ts
- JiraWorklogTransport
- restoreInPlace
- delivery-ownership.ts
- CommandRegistry
- controller-start-check.ts
- derive_material

## God Nodes (most connected - your core abstractions)
1. `Store` - 522 edges
2. `TicketJob` - 270 edges
3. `digest()` - 183 edges
4. `command()` - 168 edges
5. `holdReason()` - 153 edges
6. `GitHubDelivery` - 151 edges
7. `OfficeSnapshot` - 124 edges
8. `artifact()` - 121 edges
9. `StageResult` - 117 edges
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

## Communities (212 total, 10 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.05
Nodes (80): LedgerOptions, AttributedFailure, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal (+72 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.03
Nodes (86): implementationWorkerContext(), intakeEnumeration(), cecIntakePrompt(), cecReconcilePrompt(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE (+78 more)

### Community 3 - "features.ts"
Cohesion: 0.05
Nodes (96): approveFeature(), commandFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt() (+88 more)

### Community 4 - "cx"
Cohesion: 0.09
Nodes (88): blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel(), followUp(), labels (+80 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.05
Nodes (70): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+62 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (52): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+44 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 10 - "runner-root.ts"
Cohesion: 0.19
Nodes (24): resolveCliRoot(), privateDirectories(), runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin(), RunnerPin, ancestry() (+16 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 12 - "shared.ts"
Cohesion: 0.05
Nodes (64): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox() (+56 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (72): refusal(), MISSING_NATIVE_LINK, approveMerge(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+64 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (53): accounting, DeliverySubject, nonDelivery, originalReads, createFeature(), assertEnrollable(), assessmentSignal(), AssessmentSignals (+45 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (53): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+45 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.08
Nodes (51): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), maintenanceSubject() (+43 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (108): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+100 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.06
Nodes (71): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+63 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (58): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+50 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 24 - ".getEffect"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+32 more)

### Community 25 - "index.ts"
Cohesion: 0.06
Nodes (59): implementationContinuationRoute(), qaPlanRetryRoute(), readNotices(), incidentsRoute(), close(), config, itSpecialist, loadedRevision (+51 more)

### Community 26 - "app-config.ts"
Cohesion: 0.13
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 27 - "assignment.ts"
Cohesion: 0.11
Nodes (32): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, stagePrompt(), StagePromptInput (+24 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.07
Nodes (77): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), PICKUP_ASSIGNEE (+69 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (27): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+19 more)

### Community 30 - "closeout-supervision-proof.ts"
Cohesion: 0.26
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, identity, instant(), known, pid, readCloseoutSupervisionProof() (+3 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (23): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+15 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.14
Nodes (24): APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex(), APK_PACKAGE_LIMITS (+16 more)

### Community 34 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (77): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+69 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "dependency-bots/adopt.ts"
Cohesion: 0.09
Nodes (35): closesIssue(), linkPR(), DependabotPR, dependabotPR(), openDependabotPulls(), adoptDependencyBot(), adoptOne(), DependencyBot (+27 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 39 - "requests.ts"
Cohesion: 0.06
Nodes (69): PrerequisitesSchema, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, remoteRefs(), releaseMarkerApplies() (+61 more)

### Community 40 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (52): applyIntakeObservation(), MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), ingest(), currentOutbox(), BLOCK, harnessBlockMove() (+44 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 42 - "assignments.ts"
Cohesion: 0.08
Nodes (36): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, assignmentLookups (+28 more)

### Community 43 - ".save"
Cohesion: 0.08
Nodes (64): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+56 more)

### Community 44 - "Offices"
Cohesion: 0.15
Nodes (3): servedOutbox(), QuestionNotifications, Offices

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (29): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+21 more)

### Community 48 - "pilot-delivery.ts"
Cohesion: 0.10
Nodes (49): candidateBranchMoved(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), admit() (+41 more)

### Community 49 - "pass.ts"
Cohesion: 0.10
Nodes (38): FailureEvent, failureLine(), LOOPBACK, RUNNER_DEFAULTS, RunnerLimits, RunnerPaths, appendFailureLine(), JournalRefused (+30 more)

### Community 50 - "FeatureWorkspace.tsx"
Cohesion: 0.13
Nodes (25): FeatureQuestionProjection, OutboxQuestionRound(), send(), FeatureReading(), FeatureWorkspace(), send(), phases, LinkedFeatures() (+17 more)

### Community 51 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 52 - "triage.ts"
Cohesion: 0.03
Nodes (106): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+98 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial(), isTrialWriter() (+32 more)

### Community 54 - "slack-mapping.ts"
Cohesion: 0.08
Nodes (40): projectSlackDeliveries(), settledSlackReadback(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+32 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (59): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), message(), recordKeys(), settleStaleState(), lapsedIn() (+51 more)

### Community 56 - "reader-result.ts"
Cohesion: 0.17
Nodes (17): NotDispatched, claudeOutcome(), codexOutcome(), containsCredential(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome (+9 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (26): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+18 more)

### Community 58 - "runner-routes.ts"
Cohesion: 0.18
Nodes (17): recordRunnerFailure(), IncidentsRouteContext, FAILURE_ID, HaltReport, absent(), HaltResult, RunnerReports, failure() (+9 more)

### Community 59 - "incidents.ts"
Cohesion: 0.08
Nodes (62): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), brokenReply(), housekeepingLapse() (+54 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 61 - "work.ts"
Cohesion: 0.07
Nodes (41): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+33 more)

### Community 62 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (59): applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown(), settled() (+51 more)

### Community 64 - "engine.ts"
Cohesion: 0.07
Nodes (9): enableNightly(), featureRoute(), FeatureWorkflow, ResumeProject, drainMaintenance(), reconcileMaintenance(), requestMaintenance(), officeCapacity() (+1 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (38): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution() (+30 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (67): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+59 more)

### Community 69 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+58 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (63): itAgent(), itDiagnostics(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+55 more)

### Community 71 - ".emit"
Cohesion: 0.06
Nodes (41): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+33 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.27
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, MAX_CONTEXT_READ_MS, sameContextFile() (+4 more)

### Community 73 - "projects.ts"
Cohesion: 0.07
Nodes (51): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema (+43 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+15 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.08
Nodes (44): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+36 more)

### Community 77 - "post-conflict-preparation.ts"
Cohesion: 0.09
Nodes (49): SavedCandidateAdmission, assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+41 more)

### Community 78 - "time-readback.ts"
Cohesion: 0.14
Nodes (16): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+8 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.18
Nodes (16): operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), GitHubWriteOptions, Identified (+8 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.10
Nodes (31): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+23 more)

### Community 81 - ".transaction"
Cohesion: 0.14
Nodes (24): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+16 more)

### Community 82 - "Store"
Cohesion: 0.04
Nodes (47): ExistingPublicationConflict, CorrectionStep, GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, GitHubOperations, bound, executeGitHubWrite() (+39 more)

### Community 83 - "workKey"
Cohesion: 0.15
Nodes (25): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+17 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.08
Nodes (39): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+31 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): decidedFor(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause(), IncidentCollector (+45 more)

### Community 87 - "office-client.ts"
Cohesion: 0.12
Nodes (22): FailureAnswer, HaltAnswer, realMachine(), bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped (+14 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (49): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+41 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (18): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+10 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS (+14 more)

### Community 91 - "quota-governor.ts"
Cohesion: 0.13
Nodes (23): boardReadFailure(), refusedByRateLimit(), GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS (+15 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 93 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+26 more)

### Community 96 - "cec.ts"
Cohesion: 0.05
Nodes (59): intakeMembership(), movedHeadNote(), cecPrompt(), cecReadbackPrompt(), cecTransitionPrompt(), plainResume(), resolvedDecisionNote(), stageInstructions (+51 more)

### Community 97 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (25): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+17 more)

### Community 98 - "builder-recipe.ts"
Cohesion: 0.14
Nodes (24): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+16 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.08
Nodes (45): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+37 more)

### Community 101 - "installation-token.ts"
Cohesion: 0.11
Nodes (20): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+12 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+44 more)

### Community 103 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 104 - "deploy.ts"
Cohesion: 0.10
Nodes (43): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+35 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "deploy-context.ts"
Cohesion: 0.16
Nodes (21): DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, DeployContext, DeployTimings, readDeployToken(), removeDeployToken() (+13 more)

### Community 107 - "Ticket"
Cohesion: 0.08
Nodes (41): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+33 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus (+13 more)

### Community 111 - "work-summary.ts"
Cohesion: 0.08
Nodes (47): jiraQueueProgress(), nextStage(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_LABELS, interactive (+39 more)

### Community 112 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 113 - "index.tsx"
Cohesion: 0.12
Nodes (44): SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), OfficePreferencesForm(), SHORTCUTS, PickupForm(), ProjectForms() (+36 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "DeploymentFence"
Cohesion: 0.40
Nodes (3): assertToken(), Body, DeploymentFence

### Community 120 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (61): maintenancePolicies(), accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource() (+53 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.10
Nodes (24): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+16 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.08
Nodes (60): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+52 more)

### Community 124 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.12
Nodes (27): Decision, requestQAPlanRetry(), configureNotices(), NoticeSettings, retryRecipientLookup(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+19 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 128 - "runner-state.ts"
Cohesion: 0.14
Nodes (20): at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent, PASS_OUTCOMES (+12 more)

### Community 129 - "ref_node_path"
Cohesion: 0.04
Nodes (110): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+102 more)

### Community 130 - "improvement-incident.ts"
Cohesion: 0.90
Nodes (4): distinct(), identity(), improvementIncident(), improvementIncidentKey()

### Community 131 - "runner-report.ts"
Cohesion: 0.08
Nodes (28): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), LINE_LIMIT, RUNNER_PROJECT, forwardFailures() (+20 more)

### Community 132 - "tracking-issue.ts"
Cohesion: 0.12
Nodes (34): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue() (+26 more)

### Community 133 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 135 - "image-inputs.ts"
Cohesion: 0.10
Nodes (22): ALPINE_INDEXES, checkImageInputs(), CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_INPUTS, CODEX_SIGNER, HOSTS, IMAGE_INPUTS (+14 more)

### Community 136 - "knowledge.ts"
Cohesion: 0.05
Nodes (48): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson() (+40 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), waitingForCard() (+34 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.04
Nodes (134): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+126 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+26 more)

### Community 142 - "ref_node_crypto"
Cohesion: 0.05
Nodes (41): packedConsumerPnpmRepair(), sha256(), Clock, systemClock, DELIVERY_CONCURRENCY, InFlightOperations, OfficeCapacity, checkpointLabel() (+33 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "artifact"
Cohesion: 0.05
Nodes (138): containedFile(), acceptStageResult(), StageContext, closeoutReceipt(), unresolvedWorkerFailure(), acceptCorrection(), validCardRead(), assertDraftClaimHistory() (+130 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (70): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost() (+62 more)

### Community 148 - "continue-ownership-read.ts"
Cohesion: 0.19
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 149 - "launcher-state.mjs"
Cohesion: 0.22
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 150 - "it-specialist.ts"
Cohesion: 0.29
Nodes (6): replacedReadback(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays, recoverAttempt()

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 152 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 153 - "record-runner-failure.ts"
Cohesion: 0.12
Nodes (19): incidentNotices(), isNotice(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer() (+11 more)

### Community 154 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob (+14 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "holdReason"
Cohesion: 0.06
Nodes (71): ownershipReadHistory(), ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter (+63 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.27
Nodes (16): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+8 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.26
Nodes (13): githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+5 more)

### Community 160 - "process-group.mjs"
Cohesion: 0.28
Nodes (21): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+13 more)

### Community 161 - "proof-comment.ts"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+13 more)

### Community 162 - "github-delivery.ts"
Cohesion: 0.03
Nodes (183): writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), removeAdoptedClone(), findingsBlock(), namedRepairIds() (+175 more)

### Community 163 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 164 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (68): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+60 more)

### Community 166 - "launch.mjs"
Cohesion: 0.12
Nodes (44): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+36 more)

### Community 167 - "provider-files.ts"
Cohesion: 0.18
Nodes (17): ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, gzipMembers(), sha256(), Admitted, admittedBinaries(), Binary (+9 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "diagnostic-snapshot.ts"
Cohesion: 0.16
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+9 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.13
Nodes (25): childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+17 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (47): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+39 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (32): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+24 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "store-fingerprint.ts"
Cohesion: 0.22
Nodes (15): APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, startEvent(), withoutStartValue(), withoutStartValues() (+7 more)

### Community 179 - "image-tree.ts"
Cohesion: 0.24
Nodes (12): ancestors(), fault(), imageTree(), ImageTreeEntry, ImageTreeError, matches(), Node, PackageContents (+4 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "security.ts"
Cohesion: 0.14
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "trial-result.ts"
Cohesion: 0.29
Nodes (9): CommentReceipt, AppTrialResult, nextStep(), trialResult(), SelectedWriter, EffectOperation, EffectVerification, EffectWriter (+1 more)

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 187 - "digest"
Cohesion: 0.07
Nodes (87): retryRead(), runHarnessStage(), createdContentSha256(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory (+79 more)

### Community 188 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "project-graphql.ts"
Cohesion: 0.10
Nodes (54): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+46 more)

### Community 191 - "context-failure-transport.ts"
Cohesion: 0.29
Nodes (6): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextReadPhase, SessionContextDeadline, sessionInventoryFailureDetail()

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 195 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (55): ChatMarkdown(), Conversation(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), isLessonDecision(), ChatMarkdown (+47 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "gzip-members.ts"
Cohesion: 0.16
Nodes (12): RFC-1952, GZIP_LIMITS, GzipError, GzipMember, headerEnd(), ACCEPTED_CODEC, codecName(), fault() (+4 more)

### Community 198 - "helper.mjs"
Cohesion: 0.60
Nodes (5): isObject(), alone(), helperMain(), send(), tail()

### Community 199 - "inventory-startup-wait.ts"
Cohesion: 0.53
Nodes (5): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "overseer/commands.ts"
Cohesion: 0.08
Nodes (46): guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition, count (+38 more)

### Community 202 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+9 more)

### Community 203 - "ref_zod"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 204 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 205 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 207 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 208 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 210 - "controller-start-check.ts"
Cohesion: 0.50
Nodes (3): CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1625 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `features.ts`, `route-activation.ts`, `shared.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `.getEffect`, `index.ts`, `assignment.ts`, `advance-metadata-park.ts`, `knowledge/routes.ts`, `closeout-supervision-proof.ts`, `goal-reporting.ts`, `judge-resumes.ts`, `dependency-bots/adopt.ts`, `requests.ts`, `assignment-poll.ts`, `time-scope.ts`, `assignments.ts`, `.save`, `Offices`, `pilot-delivery.ts`, `follow-production.ts`, `trial-comment.ts`, `slack-mapping.ts`, `contracts/stale-state.ts`, `weekly-rollup.ts`, `incidents.ts`, `cost-ledger.ts`, `ticket-stage-runner.ts`, `engine.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `.emit`, `project-bindings.ts`, `post-conflict-preparation.ts`, `time-readback.ts`, `write-boundary.ts`, `session-bridge.ts`, `.transaction`, `workKey`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `quota-governor.ts`, `cec.ts`, `reconcileGitHubWrite`, `blocker-followups.ts`, `deploy-context.ts`, `Ticket`, `pr-observation-graphql.ts`, `accessibility-sources.ts`, `daily-cto.ts`, `http/commands.ts`, `ref_node_path`, `improvement-incident.ts`, `tracking-issue.ts`, `unsent-time.ts`, `state-parts.ts`, `knowledge.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `ref_node_crypto`, `artifact`, `run-accounting.ts`, `continue-ownership-read.ts`, `goal-reviews.ts`, `holdReason`, `observe-github-merges.ts`, `push-credentials.ts`, `proof-comment.ts`, `github-delivery.ts`, `validate-stage.ts`, `diagnostic-snapshot.ts`, `remove-candidate.ts`, `digest`, `jira-attempts.ts`, `project-graphql.ts`, `OfficeSnapshot`, `inventory-startup-wait.ts`, `controller-runtime.ts`, `continue-access-only-plan.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0533515731874145 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `ref_node_path`, `agents.ts`, `features.ts`, `incidents/routes.ts`, `provider-observation.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `artifact`, `sandbox-qualification.ts`, `continue-ownership-read.ts`, `jira-time.ts`, `.getEffect`, `index.ts`, `holdReason`, `knowledge/routes.ts`, `proof-comment.ts`, `github-delivery.ts`, `validate-stage.ts`, `judge-resumes.ts`, `requests.ts`, `assignment-poll.ts`, `.save`, `deploy-plan.ts`, `remove-candidate.ts`, `rate-limit-samples.ts`, `pilot-delivery.ts`, `runner-routes.ts`, `digest`, `cost-ledger.ts`, `project-graphql.ts`, `ticket-stage-runner.ts`, `engine.ts`, `controller-runtime.ts`, `service-health.ts`, `project-bindings.ts`, `continue-access-only-plan.ts`, `time-readback.ts`, `session-bridge.ts`, `.transaction`, `controller-start-check.ts`, `CommandRegistry`, `quota-governor.ts`, `reconcileGitHubWrite`, `call-scope.ts`, `deploy-context.ts`, `Ticket`, `accessibility-sources.ts`, `daily-cto.ts`, `deploy-command.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `holdReason()` connect `holdReason` to `ref_node_path`, `shared.ts`, `bot-redo/request.ts`, `artifact`, `continue-ownership-read.ts`, `advance-metadata-park.ts`, `github-delivery.ts`, `dependency-bots/adopt.ts`, `requests.ts`, `assignment-poll.ts`, `.save`, `pilot-delivery.ts`, `trial-comment.ts`, `slack-mapping.ts`, `digest`, `project-graphql.ts`, `ticket-stage-runner.ts`, `resume-arrivals.ts`, `continue-access-only-plan.ts`, `post-conflict-preparation.ts`, `Store`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `blocker-followups.ts`, `Ticket`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03479365079365079 - nodes in this community are weakly interconnected._