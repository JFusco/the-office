# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1498 files · ~715,227 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9133 nodes · 37548 edges · 210 communities (201 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1191 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5bd1c21`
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
- MapView.tsx
- incidents/routes.ts
- TelemetryPanel.tsx
- runner-root.ts
- route-activation.ts
- outbox.ts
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
- security.ts
- app-config.ts
- shared.ts
- advance-metadata-park.ts
- lesson-selection.ts
- digest
- build-image.ts
- fact-bounds.ts
- apk-package.ts
- service-ticks.ts
- common.cjs
- pr-observation-shape.ts
- routing.cjs
- entry.ts
- ref_node_crypto
- assignment-poll.ts
- time-scope.ts
- assignments.ts
- .save
- Offices
- harness-baseline.ts
- credential-spans.ts
- rate-limit-samples.ts
- coordination.ts
- pass.ts
- features.ts
- sanitize
- triage.ts
- trial-comment.ts
- indeterminate
- contracts/stale-state.ts
- reader-result.ts
- weekly-rollup.ts
- proof-comment.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- useOfficePreferences.ts
- pilot-delivery.ts
- Store
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- work.ts
- App.tsx
- OfficeScene.tsx
- live-reach.ts
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- jiraBinding
- artifact
- call-outcome.ts
- write-boundary.ts
- session-bridge.ts
- office/readiness.ts
- reconcileGitHubWrite
- owner-merged-stopped.ts
- viewer.js
- builder-recipe.ts
- stopped-record.ts
- office-client.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- evidence-artifacts.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- Ticket
- cec/issue-publication.ts
- currentAssignment
- archive-plan.cjs
- call-scope.ts
- installation-token.ts
- blocker-followups.ts
- on-merge-sync.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- tracking-issue.ts
- builder_init.py
- pr-observation-graphql.ts
- retry-binding.ts
- OfficeSnapshot
- handoff-admission.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- deployment-fence.ts
- brain-maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- .emit
- MachineRun
- packet-image.ts
- goal-reviews.ts
- ref_node_path
- admit-improvement.ts
- runner-report.ts
- alert-issue.ts
- features/workflow.ts
- state-parts.ts
- reader-profiles.ts
- knowledge.ts
- Coordinator
- github-workflows.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- workKey
- run-accounting.ts
- store.ts
- auto-adopt.ts
- it-specialist.ts
- quota-governor.ts
- resume-control.ts
- record-runner-failure.ts
- maintenance/maintenance.ts
- recorded-gh-command.ts
- salvage-worktree.ts
- notifications.ts
- push-credentials.ts
- routing.js
- office-authors.ts
- draft-provenance.ts
- github-delivery.ts
- coordination-tick.ts
- telemetry.ts
- launcher-run.ts
- launch.mjs
- operationPaths
- build-overseer-launcher.mjs
- diagnostic-snapshot.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- single_executable
- remove-candidate.ts
- reader_result.py
- DataPack
- it-report.ts
- admit-repair-waits.ts
- run.ts
- kernel_image.py
- redact-evidence.ts
- fault
- session-snapshot-cleanup.ts
- cpio-newc.ts
- incident-command.ts
- OfficeConfigView.tsx
- GitHubDelivery
- owner-step-items.ts
- cpio_newc
- accessibility-sources.ts
- launcher-state.ts
- validate_wiki_pr_body.cjs
- inventoryFault
- metadata-park-words.ts
- Outbox.tsx
- Foundation
- kernel-image.ts
- provider-limit-resolution.ts
- deploy.ts
- MachineConfiguration.swift
- overseer/commands.ts
- cli.ts
- wait-idle.ts
- harness-parked-card.ts
- check-job-agreement.ts
- JiraWorklogTransport
- restoreInPlace
- evidenceText
- qa-plan-retry.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 515 edges
2. `TicketJob` - 263 edges
3. `digest()` - 183 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 149 edges
6. `holdReason()` - 149 edges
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

## Communities (210 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.04
Nodes (102): LedgerOptions, AttributedFailure, NotDispatched, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+94 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.04
Nodes (71): implementationWorkerContext(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+63 more)

### Community 3 - "authorize.ts"
Cohesion: 0.07
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+42 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (100): Outbox(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups(), LearningCoverage() (+92 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.06
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+53 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (61): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+53 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 10 - "runner-root.ts"
Cohesion: 0.14
Nodes (30): resolveCliRoot(), LOOPBACK, privateDirectories(), RUNNER_DEFAULTS, RunnerPaths, runnerPaths(), officeDataRoot, realMachine() (+22 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.16
Nodes (27): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+19 more)

### Community 12 - "outbox.ts"
Cohesion: 0.16
Nodes (19): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), settledSlackReadback() (+11 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (68): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf() (+60 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (49): dispatchNightly(), requestDelivery(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+41 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (59): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+51 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId() (+30 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (89): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, within(), ALLOW_PROBES (+81 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.07
Nodes (59): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+51 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.14
Nodes (33): ATTEMPT_DELAYS_MS, nextAttemptAt(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+25 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.06
Nodes (62): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+54 more)

### Community 24 - ".getEffect"
Cohesion: 0.08
Nodes (27): MergeNotifications, comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema (+19 more)

### Community 25 - "security.ts"
Cohesion: 0.04
Nodes (75): implementationContinuationRoute(), qaPlanRetryRoute(), runningRevision(), runningRevision(), close(), config, itSpecialist, loadedRevision (+67 more)

### Community 26 - "app-config.ts"
Cohesion: 0.14
Nodes (23): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+15 more)

### Community 27 - "shared.ts"
Cohesion: 0.05
Nodes (63): applyIntakeObservation(), latestQA(), QACoverage, qaCoverage(), same(), Tested, QA_STAGES, Carried (+55 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (64): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), PICKUP_ASSIGNEE (+56 more)

### Community 29 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (48): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+40 more)

### Community 30 - "digest"
Cohesion: 0.05
Nodes (101): retryRead(), acceptStageResult(), StageContext, unresolvedWorkerFailure(), acceptCorrection(), createdContentSha256(), Binding, historyBeforeWrite() (+93 more)

### Community 31 - "build-image.ts"
Cohesion: 0.07
Nodes (39): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage() (+31 more)

### Community 32 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (18): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+10 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.10
Nodes (34): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+26 more)

### Community 34 - "service-ticks.ts"
Cohesion: 0.12
Nodes (34): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+26 more)

### Community 35 - "common.cjs"
Cohesion: 0.10
Nodes (38): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+30 more)

### Community 36 - "pr-observation-shape.ts"
Cohesion: 0.25
Nodes (16): closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member(), MERGEABLE (+8 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 39 - "ref_node_crypto"
Cohesion: 0.08
Nodes (43): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), FeatureCommandSchema, helperTelemetry() (+35 more)

### Community 40 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (65): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), Execute, maintenanceCandidate(), retryCandidateCleanup(), confirmedGone() (+57 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.18
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+16 more)

### Community 42 - "assignments.ts"
Cohesion: 0.09
Nodes (28): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+20 more)

### Community 43 - ".save"
Cohesion: 0.09
Nodes (60): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+52 more)

### Community 44 - "Offices"
Cohesion: 0.10
Nodes (12): GitHubCalls, normalizeStatement(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input (+4 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.17
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (18): bindGitHubRunner(), Runner, GraphqlAnswer, graphqlAnswer(), responseBody(), AppPrincipals, serviceAppPrincipals, WriteCredential (+10 more)

### Community 48 - "coordination.ts"
Cohesion: 0.09
Nodes (35): admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores (+27 more)

### Community 49 - "pass.ts"
Cohesion: 0.09
Nodes (45): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+37 more)

### Community 50 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessOption, FeatureOption, FeaturePhase (+31 more)

### Community 51 - "sanitize"
Cohesion: 0.05
Nodes (57): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), Azure, AzureRead, containedIn(), followProduction() (+49 more)

### Community 52 - "triage.ts"
Cohesion: 0.04
Nodes (101): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+93 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.12
Nodes (36): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+28 more)

### Community 54 - "indeterminate"
Cohesion: 0.07
Nodes (67): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF() (+59 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (65): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+57 more)

### Community 56 - "reader-result.ts"
Cohesion: 0.18
Nodes (13): InvocationResult, claudeOutcome(), codexOutcome(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome, ReaderStream (+5 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (24): learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RollupResult, RollupResultSchema (+16 more)

### Community 58 - "proof-comment.ts"
Cohesion: 0.18
Nodes (23): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+15 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (86): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+78 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (38): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+30 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (50): Admission, IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names() (+42 more)

### Community 62 - "useOfficePreferences.ts"
Cohesion: 0.09
Nodes (20): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+12 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (67): candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+59 more)

### Community 64 - "Store"
Cohesion: 0.04
Nodes (19): CorrectionStep, GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, ResumeProject, Result, Assessment (+11 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.22
Nodes (14): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution(), investigationResolution() (+6 more)

### Community 68 - "work.ts"
Cohesion: 0.09
Nodes (80): restartStoppedWriters(), unchangedSinceAccepted(), canonical(), redactEvidence(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume() (+72 more)

### Community 69 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+58 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 71 - "live-reach.ts"
Cohesion: 0.60
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 72 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 73 - "projects.ts"
Cohesion: 0.04
Nodes (68): escaped(), IntakeBinding, intakeEnumeration(), intakeLocation(), intakeMembership(), projectListScope(), cecIntakePrompt(), cecReadbackPrompt() (+60 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 76 - "jiraBinding"
Cohesion: 0.06
Nodes (58): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), checkMail(), drainMail() (+50 more)

### Community 77 - "artifact"
Cohesion: 0.04
Nodes (183): containedFile(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+175 more)

### Community 78 - "call-outcome.ts"
Cohesion: 0.16
Nodes (17): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+9 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.09
Nodes (33): GitHubAppConfig, AppReadiness, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+25 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.09
Nodes (32): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+24 more)

### Community 81 - "office/readiness.ts"
Cohesion: 0.23
Nodes (11): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, CountedCause (+3 more)

### Community 82 - "reconcileGitHubWrite"
Cohesion: 0.21
Nodes (13): GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker() (+5 more)

### Community 83 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (19): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), officePublished(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack (+26 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.08
Nodes (55): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause() (+47 more)

### Community 87 - "office-client.ts"
Cohesion: 0.11
Nodes (22): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped, OfficeReader (+14 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.09
Nodes (23): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+15 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.23
Nodes (14): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, BrowserPage, browserPages(), ReadPages, SignInState (+6 more)

### Community 91 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requestReplan() (+3 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 93 - "plans.cjs"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, remoteSlug(), walk(), association(), auditedDigests() (+15 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 96 - "Ticket"
Cohesion: 0.05
Nodes (62): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions (+54 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.11
Nodes (18): intakeJql(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain() (+10 more)

### Community 98 - "currentAssignment"
Cohesion: 0.14
Nodes (23): NOT_AT_TARGET, assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), requireDeliveryAuthority(), stopReason(), CARD_READ_ARGS (+15 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.11
Nodes (29): graphqlCounts(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), GitHubOperation, scopes (+21 more)

### Community 101 - "installation-token.ts"
Cohesion: 0.16
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+7 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.21
Nodes (23): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+15 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.21
Nodes (21): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), FILE_STATUSES (+13 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (32): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+24 more)

### Community 107 - "tracking-issue.ts"
Cohesion: 0.30
Nodes (13): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+5 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (19): build_initrd(), build_squashfs(), _covers(), derive_material(), file_sha256(), main(), part_from_cmdline(), _pem() (+11 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "retry-binding.ts"
Cohesion: 0.16
Nodes (23): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), queuedRetry(), scopedRetry() (+15 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (45): isFollowed(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, OfficeSnapshot, ROLE_NAMES (+37 more)

### Community 112 - "handoff-admission.ts"
Cohesion: 0.15
Nodes (26): actionKey(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing(), Execution (+18 more)

### Community 113 - "index.tsx"
Cohesion: 0.05
Nodes (80): OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), FeatureDelivery(), FeatureDocuments(), views (+72 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "deployment-fence.ts"
Cohesion: 0.29
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext

### Community 120 - "brain-maintenance.ts"
Cohesion: 0.06
Nodes (49): maintenancePolicies(), CheckpointEligibility, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema (+41 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.06
Nodes (37): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+29 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.12
Nodes (29): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+21 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 125 - ".emit"
Cohesion: 0.18
Nodes (22): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput() (+14 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 128 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob (+14 more)

### Community 129 - "ref_node_path"
Cohesion: 0.06
Nodes (60): MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+52 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.13
Nodes (24): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+16 more)

### Community 131 - "runner-report.ts"
Cohesion: 0.08
Nodes (31): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, RUNNER_PROJECT (+23 more)

### Community 132 - "alert-issue.ts"
Cohesion: 0.19
Nodes (21): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+13 more)

### Community 133 - "features/workflow.ts"
Cohesion: 0.12
Nodes (38): eligibility(), featureById(), discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait() (+30 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 135 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (28): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+20 more)

### Community 136 - "knowledge.ts"
Cohesion: 0.07
Nodes (32): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, LessonSelection, CONSOLIDATED (+24 more)

### Community 138 - "github-workflows.ts"
Cohesion: 0.15
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (53): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+45 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.06
Nodes (78): Classification, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Candidate (+70 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (56): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), parksInJira(), OUTCOME (+48 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.10
Nodes (19): Clock, systemClock, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+11 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "workKey"
Cohesion: 0.06
Nodes (69): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext() (+61 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.06
Nodes (59): BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), add(), CodexRequest (+51 more)

### Community 148 - "store.ts"
Cohesion: 0.03
Nodes (108): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+100 more)

### Community 149 - "auto-adopt.ts"
Cohesion: 0.25
Nodes (11): autoAdopts(), NOT_YET, waitsQuietly(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), projectSettingsSummary() (+3 more)

### Community 150 - "it-specialist.ts"
Cohesion: 0.20
Nodes (13): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+5 more)

### Community 151 - "quota-governor.ts"
Cohesion: 0.12
Nodes (25): withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS (+17 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.27
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "record-runner-failure.ts"
Cohesion: 0.14
Nodes (19): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration() (+11 more)

### Community 154 - "maintenance/maintenance.ts"
Cohesion: 0.12
Nodes (21): reviewInstructions(), GITHUB_ISSUE_SKILL, sourceReview(), candidateOwner(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger() (+13 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 157 - "notifications.ts"
Cohesion: 0.12
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+22 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 160 - "office-authors.ts"
Cohesion: 0.31
Nodes (11): harnessMergeAttempted(), mergeEffects(), officeMerge(), githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+3 more)

### Community 161 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 162 - "github-delivery.ts"
Cohesion: 0.04
Nodes (138): writerRestartInstruction(), WRITER_STAGES, findingsBlock(), assertDeliveryMayMutate(), HarnessControl, withHarnessWork(), runHarnessStage(), handsOff() (+130 more)

### Community 163 - "coordination-tick.ts"
Cohesion: 0.23
Nodes (10): reconcileNoticeConfirmations(), checkpointOutcome(), Outcome, legacy, reconcileContinuations(), pruneCompletedReads(), READ_OPERATIONS, RETAINED_PER_ACTION (+2 more)

### Community 164 - "telemetry.ts"
Cohesion: 0.11
Nodes (25): comparable(), EvidenceOutcome, recordRunEvidence(), CostCompleteness, CostComponent, CostEntry, ProviderBasis, RunAccounting (+17 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "operationPaths"
Cohesion: 0.24
Nodes (12): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), operationPaths(), createDeployToken() (+4 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.22
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "diagnostic-snapshot.ts"
Cohesion: 0.22
Nodes (13): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date() (+5 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.15
Nodes (20): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+12 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (39): releaseIdentity(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+31 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 173 - "single_executable"
Cohesion: 0.15
Nodes (4): DeviceSlice, single_executable(), tree_tar(), TreeSources

### Community 174 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (25): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+17 more)

### Community 175 - "reader_result.py"
Cohesion: 0.18
Nodes (8): claude_verdict(), codex_verdict(), frame(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 178 - "admit-repair-waits.ts"
Cohesion: 0.24
Nodes (13): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+5 more)

### Community 179 - "run.ts"
Cohesion: 0.20
Nodes (15): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), OFFICE_SOURCE_PATHS, investigationReady(), requeueInvestigationEvidence() (+7 more)

### Community 180 - "kernel_image.py"
Cohesion: 0.21
Nodes (4): build_kernel(), _gunzip(), kernel_image(), KernelImageError

### Community 181 - "redact-evidence.ts"
Cohesion: 0.10
Nodes (25): deliveryRetryDecisions(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS (+17 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 187 - "GitHubDelivery"
Cohesion: 0.07
Nodes (44): removeAdoptedClone(), namedRepairIds(), GitHubDelivery, checksFailed(), stoppedBaseCheckout(), stoppedBasePackageInstruction(), adoptedReviewCandidate(), queueCIDiagnosis() (+36 more)

### Community 188 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (64): activeRetry(), effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+56 more)

### Community 191 - "launcher-state.ts"
Cohesion: 0.14
Nodes (16): base, count, Current, guardStanding(), iso, LAUNCH_KINDS, LauncherState, LaunchRecord (+8 more)

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 195 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+34 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 198 - "provider-limit-resolution.ts"
Cohesion: 0.39
Nodes (6): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), MONTHS, providerLimit()

### Community 199 - "deploy.ts"
Cohesion: 0.12
Nodes (44): abandon(), advance(), controllerOf(), deploy(), exclusively(), unfinishedDeployments(), DEPLOY_STEPS, DeployFacts (+36 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "overseer/commands.ts"
Cohesion: 0.09
Nodes (38): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition (+30 more)

### Community 203 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 204 - "harness-parked-card.ts"
Cohesion: 0.80
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 205 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 207 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 208 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 209 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1601 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `authorize.ts`, `route-activation.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `.getEffect`, `security.ts`, `shared.ts`, `advance-metadata-park.ts`, `lesson-selection.ts`, `digest`, `fact-bounds.ts`, `service-ticks.ts`, `ref_node_crypto`, `assignment-poll.ts`, `time-scope.ts`, `assignments.ts`, `.save`, `Offices`, `coordination.ts`, `sanitize`, `trial-comment.ts`, `indeterminate`, `contracts/stale-state.ts`, `weekly-rollup.ts`, `proof-comment.ts`, `incidents.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `investigations/ledger.ts`, `work.ts`, `projects.ts`, `jiraBinding`, `artifact`, `write-boundary.ts`, `session-bridge.ts`, `reconcileGitHubWrite`, `owner-merged-stopped.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `evidence-artifacts.ts`, `Ticket`, `cec/issue-publication.ts`, `currentAssignment`, `blocker-followups.ts`, `controller-runtime.ts`, `tracking-issue.ts`, `pr-observation-graphql.ts`, `retry-binding.ts`, `OfficeSnapshot`, `brain-maintenance.ts`, `daily-cto.ts`, `.emit`, `goal-reviews.ts`, `ref_node_path`, `admit-improvement.ts`, `alert-issue.ts`, `features/workflow.ts`, `state-parts.ts`, `knowledge.ts`, `github-workflows.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `scheduler.ts`, `workKey`, `run-accounting.ts`, `store.ts`, `auto-adopt.ts`, `it-specialist.ts`, `quota-governor.ts`, `maintenance/maintenance.ts`, `notifications.ts`, `push-credentials.ts`, `office-authors.ts`, `draft-provenance.ts`, `github-delivery.ts`, `coordination-tick.ts`, `telemetry.ts`, `diagnostic-snapshot.ts`, `remove-candidate.ts`, `admit-repair-waits.ts`, `run.ts`, `redact-evidence.ts`, `GitHubDelivery`, `accessibility-sources.ts`, `provider-limit-resolution.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04420350291909925 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `ref_node_path`, `agents.ts`, `authorize.ts`, `admit-improvement.ts`, `features/workflow.ts`, `incidents/routes.ts`, `ticket-evidence.ts`, `bot-redo/request.ts`, `workKey`, `sandbox-qualification.ts`, `store.ts`, `quota-governor.ts`, `jira-time.ts`, `security.ts`, `maintenance/maintenance.ts`, `salvage-worktree.ts`, `notifications.ts`, `digest`, `lesson-selection.ts`, `github-delivery.ts`, `service-ticks.ts`, `ref_node_crypto`, `assignment-poll.ts`, `.save`, `deploy-plan.ts`, `remove-candidate.ts`, `coordination.ts`, `indeterminate`, `GitHubDelivery`, `cost-ledger.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `projects.ts`, `service-health.ts`, `jiraBinding`, `artifact`, `write-boundary.ts`, `session-bridge.ts`, `reconcileGitHubWrite`, `cec/issue-publication.ts`, `currentAssignment`, `call-scope.ts`, `controller-runtime.ts`, `brain-maintenance.ts`, `daily-cto.ts`, `deploy-command.ts`, `.emit`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `ref_node_path`, `cx`, `features/workflow.ts`, `state-parts.ts`, `MapView.tsx`, `TelemetryPanel.tsx`, `outbox.ts`, `PeoplePanel.tsx`, `record-trigger.ts`, `store.ts`, `it-specialist.ts`, `quota-governor.ts`, `.getEffect`, `security.ts`, `maintenance/maintenance.ts`, `shared.ts`, `fact-bounds.ts`, `github-delivery.ts`, `assignment-poll.ts`, `diagnostic-snapshot.ts`, `harness-baseline.ts`, `it-report.ts`, `sanitize`, `contracts/stale-state.ts`, `incidents.ts`, `judge-resumes.ts`, `useOfficePreferences.ts`, `Store`, `investigations/ledger.ts`, `work.ts`, `Outbox.tsx`, `App.tsx`, `OfficeScene.tsx`, `service-health.ts`, `jiraBinding`, `office/readiness.ts`, `stopped-record.ts`, `index.tsx`, `brain-maintenance.ts`, `daily-cto.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.043680838672102505 - nodes in this community are weakly interconnected._