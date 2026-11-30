# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1578 files · ~748,032 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9503 nodes · 39922 edges · 207 communities (197 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1252 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `64c92865`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- requests.ts
- workKey
- write-boundary.ts
- route-activation.ts
- TicketJob
- triage.ts
- cx
- Store
- launch.mjs
- launcher-run.ts
- outbox.ts
- artifact
- office/config.ts
- MapView.tsx
- worker-sandbox-run.ts
- scheduled-captures.ts
- Button
- record-trigger.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- features/publication.ts
- recovery/stopped-base-update.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
- .activeClaims
- stopped-record.ts
- app-config.ts
- OfficeScene.tsx
- jiraBinding
- Conversation.tsx
- assignment-poll.ts
- OfficeSnapshot
- projects.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- jiraBinding
- poll-timings.ts
- budget-ledger.ts
- harness-baseline.ts
- blocker-followups.ts
- Goals
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- overseer/commands.ts
- run-directories.ts
- command
- provider-observation.ts
- .transaction
- pass.ts
- lesson-selection.ts
- Refused
- installation-token.ts
- knowledge.ts
- superseded-wiki-pr.ts
- QuestionStepper.tsx
- deploy-plan.ts
- contracts/stale-state.ts
- Role
- sanitize
- scheduled-work.ts
- agents.ts
- publish-pr.ts
- refresh-issue-state.cjs
- incidents.ts
- guest-identity.ts
- tarEntries
- constellation-runtime.ts
- claude-session-context.ts
- investigations/ledger.ts
- owner-merged-stopped.ts
- incident-command.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- scope.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- halt-report.ts
- backup-stores.ts
- office-lessons.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- install-service.mjs
- office-client.ts
- unblock-brief.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- metered-runner.ts
- offices.ts
- common.cjs
- classify-marked-commits.ts
- restoreInPlace
- ITFollowUps.tsx
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- qa-plan-retry.ts
- session-context-client.ts
- change-scope.ts
- cost-ledger.ts
- ref_node_child_process
- lesson-selection.ts
- LaunchDescription.swift
- outbox.ts
- features.ts
- .emit
- weekly-rollup.ts
- time-scope.ts
- jira-attempts.ts
- release-marker-check.ts
- viewer.js
- Ticket
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- office/readiness.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- github-calls.ts
- useOfficePreferences.ts
- admit-improvement.ts
- provider-files.ts
- control-store.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- security.ts
- reader.ts
- build-guest-image.mjs
- refresh-evidence.ts
- retrospective-subject.ts
- accessibility-sources.ts
- fact-bounds.ts
- ref_zod
- DataPack
- fault
- hashlib
- reader_result.py
- reconcile-merges.cjs
- call-ledger.ts
- holdReason
- metadata-park-words.ts
- observe-github-merges.ts
- shared.ts
- packet-image.ts
- session-coverage.ts
- inventoryFault
- resume-control.ts
- release-marker-policy.ts
- telemetry/report.ts
- cpio-newc.ts
- timed-statements.ts
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- draft-provenance.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- repoRoot
- MachineConfiguration.swift
- CommandRegistry
- validate_pr_body.cjs
- OfficeConfigView.tsx
- extract-worker.mjs
- deploy-command.ts
- salvage-worktree.ts
- session-snapshot-cleanup.ts
- derive_material
- routing.js
- identity-runtime.ts
- unsent-draft.ts
- slack-supersession.ts
- incidents/routes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- cli.ts
- Store
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 559 edges
2. `TicketJob` - 298 edges
3. `digest()` - 212 edges
4. `command()` - 169 edges
5. `GitHubDelivery` - 161 edges
6. `holdReason()` - 157 edges
7. `artifact()` - 133 edges
8. `currentAssignment()` - 133 edges
9. `OfficeSnapshot` - 125 edges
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

## Communities (207 total, 10 thin omitted)

### Community 0 - "requests.ts"
Cohesion: 0.07
Nodes (56): closeoutReceipt(), boardPreflightCandidate(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+48 more)

### Community 1 - "workKey"
Cohesion: 0.06
Nodes (79): recordJobApproach(), PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+71 more)

### Community 2 - "write-boundary.ts"
Cohesion: 0.10
Nodes (33): CommentReceipt, featureEffectGate(), GitHubAppConfig, AppTrialResult, nextStep(), trialResult(), operatorRollbackCredential(), WriteCredential (+25 more)

### Community 3 - "route-activation.ts"
Cohesion: 0.15
Nodes (28): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+20 more)

### Community 4 - "TicketJob"
Cohesion: 0.03
Nodes (152): writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), removeAdoptedClone(), findingsBlock(), runHarnessStage(), harnessDelivers() (+144 more)

### Community 5 - "triage.ts"
Cohesion: 0.04
Nodes (102): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+94 more)

### Community 6 - "cx"
Cohesion: 0.06
Nodes (111): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Conversation(), SendMessage, groups, Outbox(), OutboxMaintenanceStatus() (+103 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (57): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+49 more)

### Community 8 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (61): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+53 more)

### Community 11 - "artifact"
Cohesion: 0.06
Nodes (100): closeoutCheckpoint(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, coreCloseoutNative(), partialLocalCleanupCandidate(), savedActivationFailure(), allowed, continuationArtifacts() (+92 more)

### Community 12 - "office/config.ts"
Cohesion: 0.16
Nodes (26): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), IntakeView, confirmBrief(), classifyFeatureFailure() (+18 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.07
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 14 - "worker-sandbox-run.ts"
Cohesion: 0.07
Nodes (58): timeoutsValid(), GuestLaunchInput, RunDirectories, ValidatedRunnerPaths, BatteryExpected, ProviderIdentity, Qualification, PROVIDER_DIRECTORY (+50 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (98): initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+90 more)

### Community 16 - "Button"
Cohesion: 0.09
Nodes (49): releaseSoundEvents, themeColor, SaveFeedback(), TONE, GoalNoticeForm(), HumanAssigneeForm(), MergeCloseoutForm(), OfficePreferencesForm() (+41 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.06
Nodes (46): maintenancePolicies(), captureMaintenanceStep(), sourceFindings, sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+38 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (83): attemptKnowledge(), candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+75 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (75): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+67 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (72): sourceVersions(), eventId(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), admitRepairWaits(), COVERING (+64 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.09
Nodes (75): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+67 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.06
Nodes (83): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), MISSING_NATIVE_LINK, routeExisting(), approveMerge(), AdoptionBinding (+75 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (77): ProjectCard, assertDeliveryMayMutate(), admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+69 more)

### Community 24 - "features/publication.ts"
Cohesion: 0.14
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 25 - "recovery/stopped-base-update.ts"
Cohesion: 0.09
Nodes (47): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), CoverageRow, Hash (+39 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (79): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+71 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+64 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.05
Nodes (62): implementationContinuationRoute(), qaPlanRetryRoute(), assignableUsers(), close(), config, itSpecialist, loadedRevision, offices (+54 more)

### Community 30 - ".activeClaims"
Cohesion: 0.12
Nodes (26): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), consumeQAPlanRetry(), continueAccessOnlyPlan(), entryExists(), continueOwnershipRead() (+18 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+53 more)

### Community 32 - "app-config.ts"
Cohesion: 0.14
Nodes (23): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+15 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (53): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+45 more)

### Community 34 - "jiraBinding"
Cohesion: 0.08
Nodes (57): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+49 more)

### Community 35 - "Conversation.tsx"
Cohesion: 0.08
Nodes (41): ConversationDraft, createConversationDrafts(), DAYS, easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+33 more)

### Community 36 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (80): queueMergeNotice(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), confirmedGone(), goneQuery(), STOPPED (+72 more)

### Community 37 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (42): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), act() (+34 more)

### Community 38 - "projects.ts"
Cohesion: 0.07
Nodes (63): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, EffectiveAutoAdopt (+55 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (57): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+49 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, systemClock, operationsSlot(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork() (+8 more)

### Community 41 - "deploy.ts"
Cohesion: 0.11
Nodes (43): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+35 more)

### Community 42 - "jiraBinding"
Cohesion: 0.04
Nodes (90): CommentPage, commentReadback(), devUpdate(), HEADLINE, intakeMembership(), Assignment, jiraRecord(), unpack() (+82 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (61): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+53 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.09
Nodes (18): contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription(), GitHubFeaturePublisher (+10 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (62): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), conversationResolved() (+54 more)

### Community 47 - "Goals"
Cohesion: 0.14
Nodes (19): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus, goalKey() (+11 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.06
Nodes (85): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+77 more)

### Community 49 - "App.tsx"
Cohesion: 0.04
Nodes (90): isFollowed(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, App(), BrainWorkspace (+82 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (47): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+39 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (49): requestDelivery(), accounting, DeliverySubject, nonDelivery, originalReads, enrolled(), assessmentSignal(), AssessmentSignals (+41 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (18): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema, FreshDailyResultSchema (+10 more)

### Community 53 - "overseer/commands.ts"
Cohesion: 0.06
Nodes (68): guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), privateDirectories() (+60 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.11
Nodes (43): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+35 more)

### Community 55 - "command"
Cohesion: 0.12
Nodes (30): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+22 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), Azure, AzureRead, containedIn() (+33 more)

### Community 57 - ".transaction"
Cohesion: 0.13
Nodes (28): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+20 more)

### Community 58 - "pass.ts"
Cohesion: 0.06
Nodes (61): FailureEvent, failureLine(), LOOPBACK, RUNNER_DEFAULTS, RunnerLimits, RunnerPaths, appendFailureLine(), JournalRefused (+53 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "installation-token.ts"
Cohesion: 0.16
Nodes (15): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, InstallationTokens (+7 more)

### Community 62 - "knowledge.ts"
Cohesion: 0.09
Nodes (31): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+23 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.07
Nodes (69): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+61 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 65 - "deploy-plan.ts"
Cohesion: 0.19
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken() (+6 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (59): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+51 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 68 - "sanitize"
Cohesion: 0.04
Nodes (61): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), assertConversationReadback(), ConversationResultSchema, Conversations (+53 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), withAmendmentOwnership(), metadataRequestResolved() (+36 more)

### Community 70 - "agents.ts"
Cohesion: 0.03
Nodes (90): implementationWorkerContext(), stageInstructions, RefusedQAResult, CECReadbackSchema, READBACK_OWNER_SCOPE, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE (+82 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.09
Nodes (74): unsettledFor(), activeRetry(), createdContentSha256(), draftProvenanceRead(), harnessDraft(), assertExistingPublication(), ExistingPublicationConflict, Candidate (+66 more)

### Community 72 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 73 - "incidents.ts"
Cohesion: 0.05
Nodes (96): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), invalidateDismissals(), PacketInput (+88 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "tarEntries"
Cohesion: 0.44
Nodes (8): checksumOk(), normalizedPath(), octal(), paxRecords(), TAR_LIMITS, tarEntries(), TarError, text()

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (42): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+34 more)

### Community 79 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+14 more)

### Community 80 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 81 - "run-model.ts"
Cohesion: 0.07
Nodes (47): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, RotationEvidence, PassProof, claudeOutcome() (+39 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.05
Nodes (52): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput() (+44 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "scope.ts"
Cohesion: 0.06
Nodes (73): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), handsOff(), Admission (+65 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (33): file, project, root, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+25 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (30): RFC-9580, admitInputs(), InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack, builderDataPack() (+22 more)

### Community 89 - "build-image.ts"
Cohesion: 0.11
Nodes (29): BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), buildGuestImage(), BuildOptions, BuildReport (+21 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (46): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+38 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.07
Nodes (35): servedOutbox(), absent(), IncidentLedger, incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS (+27 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (75): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+67 more)

### Community 93 - "halt-report.ts"
Cohesion: 0.08
Nodes (29): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, RUNNER_PROJECT (+21 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "office-lessons.ts"
Cohesion: 0.11
Nodes (20): normalizeStatement(), decideOfficeProposal(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input, promoteNoteLesson(), Kind (+12 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.13
Nodes (27): RFC-1952, AdmittedInput, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord (+19 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 100 - "office-client.ts"
Cohesion: 0.12
Nodes (21): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped, officeReader() (+13 more)

### Community 101 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+43 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.14
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (43): initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+35 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.07
Nodes (55): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+47 more)

### Community 108 - "offices.ts"
Cohesion: 0.18
Nodes (7): QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, InFlightOperations

### Community 109 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 110 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 111 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 112 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 117 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 118 - "change-scope.ts"
Cohesion: 0.09
Nodes (37): applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+29 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+21 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 121 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (24): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE (+16 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "outbox.ts"
Cohesion: 0.08
Nodes (36): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems(), sameOwnerSteps() (+28 more)

### Community 124 - "features.ts"
Cohesion: 0.13
Nodes (32): dispatchNightly(), eligibility(), bindDelivery(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight (+24 more)

### Community 125 - ".emit"
Cohesion: 0.15
Nodes (24): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput() (+16 more)

### Community 126 - "weekly-rollup.ts"
Cohesion: 0.15
Nodes (25): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+17 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.12
Nodes (35): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), publishableEntry(), settlementPending() (+27 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 129 - "release-marker-check.ts"
Cohesion: 0.18
Nodes (17): Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), MarkerObservation (+9 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "Ticket"
Cohesion: 0.05
Nodes (25): AzureMonitor, carriedNotRepeated(), changeScopeNote(), Scoped, enumerateIntakeList(), inPickupOrder(), Intake, text() (+17 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.06
Nodes (67): Carried, findingsOwedToRetest(), missingRetestDispositions(), qaPlanEvidenceGap(), containedFile(), publicationEvidenceGap(), stageResultGap(), namedRepairIds() (+59 more)

### Community 137 - "office/readiness.ts"
Cohesion: 0.21
Nodes (12): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, BlockedCause (+4 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (41): TelemetryReport, LiveAnchor, LiveAgentTask(), Props, RunningTask(), text(), BreakdownTable(), CostBar() (+33 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (33): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+25 more)

### Community 145 - "github-calls.ts"
Cohesion: 0.09
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+11 more)

### Community 146 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 147 - "admit-improvement.ts"
Cohesion: 0.16
Nodes (22): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+14 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.18
Nodes (16): ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries(), Binary, BWRAP_PATH (+8 more)

### Community 150 - "control-store.ts"
Cohesion: 0.08
Nodes (24): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, readSavedState(), LARGE_KEY_CHARS, plain() (+16 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 155 - "security.ts"
Cohesion: 0.08
Nodes (46): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+38 more)

### Community 156 - "reader.ts"
Cohesion: 0.07
Nodes (41): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+33 more)

### Community 157 - "build-guest-image.mjs"
Cohesion: 0.12
Nodes (21): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+13 more)

### Community 159 - "refresh-evidence.ts"
Cohesion: 0.33
Nodes (10): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+2 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 163 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (52): deliveryIntakeBlocker(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry() (+44 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "ref_zod"
Cohesion: 0.12
Nodes (20): Assessment, diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery(), scopeNote() (+12 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 174 - "holdReason"
Cohesion: 0.09
Nodes (42): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WRITER_STAGES, WriterRestartCandidate (+34 more)

### Community 175 - "metadata-park-words.ts"
Cohesion: 0.19
Nodes (17): OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field(), FIELDS (+9 more)

### Community 176 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 177 - "shared.ts"
Cohesion: 0.08
Nodes (34): currentOutbox(), itChatPrompt(), interruptAdoptions(), interruptCorrectionAtStartup(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), assignmentDiagnostics() (+26 more)

### Community 179 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 180 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 187 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 188 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 192 - "draft-provenance.ts"
Cohesion: 0.07
Nodes (41): forwardUpdate(), hasForwardReceipt(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one() (+33 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 197 - "repoRoot"
Cohesion: 0.15
Nodes (17): main(), parse(), fs, main(), parse(), path, atomicWrite(), repoRoot() (+9 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "OfficeConfigView.tsx"
Cohesion: 0.36
Nodes (8): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.10
Nodes (41): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+33 more)

### Community 205 - "salvage-worktree.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, KeychainKeySource, Execute, keychainKeySource(), bound (+16 more)

### Community 214 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (46): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+38 more)

### Community 229 - "Store"
Cohesion: 0.05
Nodes (73): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+65 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1656 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `requests.ts`, `workKey`, `write-boundary.ts`, `route-activation.ts`, `TicketJob`, `Store`, `outbox.ts`, `artifact`, `office/config.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `features/publication.ts`, `recovery/stopped-base-update.ts`, `run-accounting.ts`, `index.ts`, `.activeClaims`, `stopped-record.ts`, `jiraBinding`, `assignment-poll.ts`, `OfficeSnapshot`, `trial-comment.ts`, `scheduler.ts`, `jiraBinding`, `poll-timings.ts`, `harness-baseline.ts`, `blocker-followups.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `command`, `provider-observation.ts`, `.transaction`, `knowledge.ts`, `superseded-wiki-pr.ts`, `contracts/stale-state.ts`, `sanitize`, `scheduled-work.ts`, `agents.ts`, `publish-pr.ts`, `incidents.ts`, `investigations/ledger.ts`, `owner-merged-stopped.ts`, `record-trigger.ts`, `scope.ts`, `controller-runtime.ts`, `jira-time.ts`, `record-runner-failure.ts`, `office-lessons.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `offices.ts`, `classify-marked-commits.ts`, `session-bridge.ts`, `cost-ledger.ts`, `lesson-selection.ts`, `features.ts`, `.emit`, `weekly-rollup.ts`, `time-scope.ts`, `jira-attempts.ts`, `release-marker-check.ts`, `Ticket`, `currentAssignment`, `goal-reviews.ts`, `sign-in-unpark.ts`, `admit-improvement.ts`, `control-store.ts`, `security.ts`, `reader.ts`, `refresh-evidence.ts`, `retrospective-subject.ts`, `accessibility-sources.ts`, `ref_zod`, `holdReason`, `observe-github-merges.ts`, `shared.ts`, `draft-provenance.ts`, `identity-runtime.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `requests.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06716417910447761 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `requests.ts`, `workKey`, `release-marker-check.ts`, `cx`, `currentAssignment`, `outbox.ts`, `artifact`, `scheduled-captures.ts`, `sign-in-unpark.ts`, `record-trigger.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `recovery/stopped-base-update.ts`, `.activeClaims`, `stopped-record.ts`, `retrospective-subject.ts`, `accessibility-sources.ts`, `assignment-poll.ts`, `ref_zod`, `fact-bounds.ts`, `trial-comment.ts`, `holdReason`, `blocker-followups.ts`, `observe-github-merges.ts`, `marker-correction.ts`, `shared.ts`, `scheduled-captures.ts`, `App.tsx`, `superseded-wiki-pr.ts`, `draft-provenance.ts`, `sanitize`, `scheduled-work.ts`, `agents.ts`, `publish-pr.ts`, `salvage-worktree.ts`, `owner-merged-stopped.ts`, `record-trigger.ts`, `scope.ts`, `Store`, `remove-candidate.ts`, `metered-runner.ts`, `outbox.ts`, `features.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.06164089347079038 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `requests.ts`, `workKey`, `jira-attempts.ts`, `Ticket`, `TicketJob`, `Store`, `currentAssignment`, `outbox.ts`, `office/config.ts`, `worker-sandbox-run.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `admit-improvement.ts`, `judge-resumes.ts`, `bot-redo/request.ts`, `features/publication.ts`, `security.ts`, `reader.ts`, `index.ts`, `.activeClaims`, `jiraBinding`, `accessibility-sources.ts`, `assignment-poll.ts`, `ref_zod`, `trial-comment.ts`, `jiraBinding`, `poll-timings.ts`, `harness-baseline.ts`, `marker-correction.ts`, `provider-observation.ts`, `sanitize`, `agents.ts`, `publish-pr.ts`, `CommandRegistry`, `deploy-command.ts`, `salvage-worktree.ts`, `scope.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `incidents/routes.ts`, `jira-time.ts`, `deploy-plan.ts`, `Store`, `extract-worker.mjs`, `remove-candidate.ts`, `metered-runner.ts`, `session-bridge.ts`, `change-scope.ts`, `cost-ledger.ts`, `.emit`, `weekly-rollup.ts`, `time-scope.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `write-boundary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10104529616724739 - nodes in this community are weakly interconnected._