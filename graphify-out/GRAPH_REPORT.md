# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1576 files · ~746,967 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9472 nodes · 39845 edges · 228 communities (218 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1243 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f05f77e9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- closeout-recovery.ts
- ref_node_path
- EffectIntent
- write-boundary.ts
- TicketJob
- triage.ts
- cx
- Store
- install-overseer.mjs
- vm-service.ts
- outbox.ts
- holdReason
- quota-governor.ts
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
- conversations/slack.ts
- requests.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
- agents.ts
- stopped-record.ts
- worker-result.ts
- OfficeScene.tsx
- jiraBinding
- index.tsx
- .emit
- OfficeSnapshot
- projects.ts
- trial-comment.ts
- Store
- deploy.ts
- sanitizeObject
- refused-result.ts
- budget-ledger.ts
- harness-baseline.ts
- blocker-followups.ts
- investigations/evidence.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- overseer/commands.ts
- run-directories.ts
- command
- provider-observation.ts
- offices.ts
- pass.ts
- lesson-selection.ts
- Refused
- StageResult
- assignments.ts
- superseded-wiki-pr.ts
- QuestionStepper.tsx
- deploy-plan.ts
- contracts/stale-state.ts
- Role
- ref_zod
- scheduled-work.ts
- worker-runtime.ts
- publish-pr.ts
- slack-mapping.ts
- incidents.ts
- guest-identity.ts
- reader-profiles.ts
- constellation-runtime.ts
- launcher-run.ts
- investigations/ledger.ts
- workKey
- bare-value.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- reconcileGitHubWrite
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- halt-report.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- pr-observation-shape.ts
- office-client.ts
- launch.mjs
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- metered-runner.ts
- offices.ts
- common.cjs
- classify-marked-commits.ts
- runner-root.ts
- follow-production.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- rate-limit-samples.ts
- session-context-client.ts
- change-scope.ts
- cost-ledger.ts
- ref_node_child_process
- lesson-selection.ts
- LaunchDescription.swift
- outbox.ts
- features.ts
- http/commands.ts
- weekly-rollup.ts
- time-scope.ts
- jira-attempts.ts
- release-marker-check.ts
- viewer.js
- api-routes.ts
- engine.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- delivery-repairs.ts
- work.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- check.cjs
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- github-calls.ts
- preferences-store.ts
- admit-improvement.ts
- provider-files.ts
- time-ledger.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- retry-entry.ts
- security.ts
- knowledge/routes.ts
- build-guest-image.mjs
- follow-up-alerts.ts
- evidence-artifacts.ts
- launcher-state.mjs
- http/context.ts
- retrospective-subject.ts
- .getEffect
- fact-bounds.ts
- checkpoint-completion.ts
- DataPack
- original-git.ts
- fault
- hashlib
- process-group.mjs
- reader_result.py
- reconcile-merges.cjs
- call-ledger.ts
- coordination-pump.ts
- park-unadmitted-metadata.ts
- observe-github-merges.ts
- interrupted-work-recovery.ts
- coordination.ts
- packet-image.ts
- SessionBridge
- inventoryFault
- resume-control.ts
- history-archive.ts
- release-marker-policy.ts
- telemetry/report.ts
- DeploymentFence
- cpio-newc.ts
- timed-statements.ts
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- pre-push-boundary.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- common.cjs
- MachineConfiguration.swift
- command-registry.ts
- validate_pr_body.cjs
- OfficeConfigView.tsx
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- it-specialist.ts
- observe-projects.ts
- delivery-task.ts
- session-snapshot-cleanup.ts
- derive_material
- candidate-child-context.ts
- routing.js
- write-credential-scope.ts
- unsent-draft.ts
- slack-supersession.ts
- incidents/routes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- retry-label.ts
- ref_zod
- card-read.ts
- cli.ts
- SoundPlayer
- .activeClaims
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 559 edges
2. `TicketJob` - 298 edges
3. `digest()` - 212 edges
4. `command()` - 169 edges
5. `GitHubDelivery` - 161 edges
6. `holdReason()` - 157 edges
7. `artifact()` - 133 edges
8. `currentAssignment()` - 131 edges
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

## Communities (228 total, 10 thin omitted)

### Community 0 - "closeout-recovery.ts"
Cohesion: 0.12
Nodes (40): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+32 more)

### Community 1 - "ref_node_path"
Cohesion: 0.04
Nodes (158): recoverCTOInput(), PrerequisitesSchema, forwardUpdate(), pushArguments(), Candidate, recordedPush(), readRejection(), settledPushBoundary() (+150 more)

### Community 2 - "EffectIntent"
Cohesion: 0.11
Nodes (30): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+22 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (93): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+85 more)

### Community 4 - "TicketJob"
Cohesion: 0.03
Nodes (156): containedFile(), writerRestartInstruction(), findingsBlock(), withoutReviewAdvisories(), assertDeliveryMayMutate(), handsOff(), harnessDelivers(), legacyRecovery() (+148 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (103): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+95 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (103): FeatureConversation(), FeatureDocuments(), MarkdownBody, views, FeatureList(), FeatureOverview(), FeatureWorkspace(), phases (+95 more)

### Community 7 - "Store"
Cohesion: 0.07
Nodes (65): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+57 more)

### Community 8 - "install-overseer.mjs"
Cohesion: 0.15
Nodes (31): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+23 more)

### Community 9 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 10 - "outbox.ts"
Cohesion: 0.12
Nodes (35): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+27 more)

### Community 11 - "holdReason"
Cohesion: 0.07
Nodes (73): partialLocalCleanupCandidate(), savedAdmissionUnresolved(), SavedCandidateAdmission, savedCandidateAdmission(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), completedConflictDraftUnresolved() (+65 more)

### Community 12 - "quota-governor.ts"
Cohesion: 0.17
Nodes (17): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaHold, quotaLow() (+9 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.06
Nodes (62): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+54 more)

### Community 14 - "worker-sandbox-run.ts"
Cohesion: 0.11
Nodes (41): matchesPolicy(), profileEligibility(), workerEnvironment(), checkKind(), checkPolicyDirectories(), checkPolicyInputs(), code(), DENIED_DEVICES (+33 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (69): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+61 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (86): groups, Outbox(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), OutboxSavedImplementation() (+78 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.06
Nodes (64): maintenancePolicies(), previouslyAssigned(), captureMaintenanceStep(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull(), Finding (+56 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (73): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed() (+65 more)

### Community 19 - "digest"
Cohesion: 0.09
Nodes (69): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+61 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+46 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (66): SETUP_STOP_CAP, restartStoppedWriters(), unchangedSinceAccepted(), WRITER_STAGES, canonical(), assessResumes(), Standing, CheckpointEligibility (+58 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (65): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, REBASE, rebaseArgs(), rebaseComment(), adoptionFor(), belongsTo() (+57 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (76): ProjectCard, admittedOwners(), matchingOwner(), defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+68 more)

### Community 24 - "conversations/slack.ts"
Cohesion: 0.19
Nodes (11): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, goalNoticeAuthorized(), sendGoalNotice() (+3 more)

### Community 25 - "requests.ts"
Cohesion: 0.04
Nodes (92): nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WriterRestartCandidate, writerRestartCandidate(), writerRestarted() (+84 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (79): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+71 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (65): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+57 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.09
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+17 more)

### Community 30 - "agents.ts"
Cohesion: 0.03
Nodes (114): carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), intakeEnumeration(), intakeMembership(), movedHeadNote(), cecPrompt() (+106 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+43 more)

### Community 32 - "worker-result.ts"
Cohesion: 0.17
Nodes (20): recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation(), knowledgeCitationGuidance, KnowledgeCitationsSchema, captureWorkerKnowledge() (+12 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (53): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+45 more)

### Community 34 - "jiraBinding"
Cohesion: 0.09
Nodes (60): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+52 more)

### Community 35 - "index.tsx"
Cohesion: 0.08
Nodes (39): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+31 more)

### Community 36 - ".emit"
Cohesion: 0.03
Nodes (94): currentOutbox(), queueMergeNotice(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), appendPage(), closingIssues() (+86 more)

### Community 37 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (43): DailyCTOSummary, deliveryRoles, TicketProgress, FeatureWorkspaceProps, OfficeSnapshot, STAGE_LABELS, deliveryRepairProjection(), DependencyNotice() (+35 more)

### Community 38 - "projects.ts"
Cohesion: 0.06
Nodes (58): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+50 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (64): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+56 more)

### Community 40 - "Store"
Cohesion: 0.05
Nodes (43): helperTelemetry(), dispatchExposure(), Clock, systemClock, checkpointLabel(), fifo(), ScheduledWork, Scheduler (+35 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (34): abandon(), advance(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append(), assertNext(), DeployJournalView (+26 more)

### Community 42 - "sanitizeObject"
Cohesion: 0.05
Nodes (70): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), jiraRecord(), unpack(), ProviderPR (+62 more)

### Community 43 - "refused-result.ts"
Cohesion: 0.19
Nodes (13): officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, RefusedQAResult, Run, SAVE_REFUSALS, setupStopOn(), Attempt (+5 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (61): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+53 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+41 more)

### Community 47 - "investigations/evidence.ts"
Cohesion: 0.22
Nodes (11): investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, officeSource(), ROOT, LaunchPolicy, launchPolicyFacts() (+3 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.06
Nodes (78): StageContext, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+70 more)

### Community 49 - "App.tsx"
Cohesion: 0.04
Nodes (65): releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+57 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (47): acceptRetrospective(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery() (+39 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (51): requestDelivery(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled() (+43 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.11
Nodes (18): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema (+10 more)

### Community 53 - "overseer/commands.ts"
Cohesion: 0.07
Nodes (48): header(), readStanding(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), Condition (+40 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.08
Nodes (56): bootPart(), builderFailure(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES (+48 more)

### Community 55 - "command"
Cohesion: 0.07
Nodes (52): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+44 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 57 - "offices.ts"
Cohesion: 0.10
Nodes (42): featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget(), confirmBrief() (+34 more)

### Community 58 - "pass.ts"
Cohesion: 0.08
Nodes (47): FailureEvent, failureLine(), LINE_LIMIT, RunnerLimits, RunnerPaths, appendFailureLine(), JournalRefused, JournalView (+39 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "StageResult"
Cohesion: 0.07
Nodes (42): CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations, parksInJira(), postDevUpdate(), OUTCOME (+34 more)

### Community 62 - "assignments.ts"
Cohesion: 0.14
Nodes (17): assignmentKnowledge(), AssignmentLookups, Binding, lookupInstructions(), clip(), MISSED_QUERY_LIMIT, missedQueries(), decodeLookupJournal() (+9 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 65 - "deploy-plan.ts"
Cohesion: 0.25
Nodes (16): DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable() (+8 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (37): historyMapping, Kind, STOPPED, Mapping, MappingContext, SettlementReceipt, readHistoryScope(), checkHistoryRetirement() (+29 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 68 - "ref_zod"
Cohesion: 0.08
Nodes (34): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+26 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), withAmendmentOwnership(), gateFeatureWork(), itRecoveryRequest() (+37 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (51): savedStageCompletion(), SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentDiagnostics(), diagnosticContext(), assignmentSubject(), catalogLine() (+43 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.10
Nodes (61): unsettledFor(), hasForwardReceipt(), createdContentSha256(), draftProvenanceRead(), harnessDraft(), publicationRefs(), developerPRContent(), officePRContent() (+53 more)

### Community 72 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (20): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+12 more)

### Community 73 - "incidents.ts"
Cohesion: 0.07
Nodes (71): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+63 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "reader-profiles.ts"
Cohesion: 0.13
Nodes (23): ReaderRecipes, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+15 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (59): createConversationDrafts(), BrainDrawer(), ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose (+51 more)

### Community 77 - "launcher-run.ts"
Cohesion: 0.09
Nodes (33): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+25 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (35): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld() (+27 more)

### Community 79 - "workKey"
Cohesion: 0.09
Nodes (35): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), officePublished(), ownerMerged() (+27 more)

### Community 80 - "bare-value.ts"
Cohesion: 0.16
Nodes (22): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+14 more)

### Community 81 - "run-model.ts"
Cohesion: 0.09
Nodes (33): LedgerOptions, AttributedFailure, GroupState, RotationEvidence, PassProof, claudeOutcome(), codexOutcome(), containsCredential() (+25 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.06
Nodes (47): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+39 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (41): bindLegacyRetries(), LEGACY_LIMIT, learningDigest(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+33 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (53): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, AdmissionOwners (+45 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (35): file, project, root, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+27 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.08
Nodes (43): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+35 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.10
Nodes (33): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, pythonTestCases() (+25 more)

### Community 89 - "build-image.ts"
Cohesion: 0.11
Nodes (28): BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, buildGuestImage(), BuildOptions, BuildReport, BuildVariant (+20 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.09
Nodes (35): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+27 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.07
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 93 - "halt-report.ts"
Cohesion: 0.09
Nodes (26): FailureReceipt, haltCondition(), sanitize(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT (+18 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.11
Nodes (33): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+25 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.05
Nodes (51): Accepted, normalizeStatement(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, mergeEvidence() (+43 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.13
Nodes (27): alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+19 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (33): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+25 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 100 - "office-client.ts"
Cohesion: 0.10
Nodes (27): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+19 more)

### Community 101 - "launch.mjs"
Cohesion: 0.17
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+12 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.13
Nodes (24): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+16 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.14
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (25): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+17 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.10
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+31 more)

### Community 108 - "offices.ts"
Cohesion: 0.06
Nodes (27): ConversationRetry, matchingRetry(), reconcileConversation(), servedOutbox(), QuestionNotifications, isNotice(), leadershipContext(), expireLessons() (+19 more)

### Community 109 - "common.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 110 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 111 - "runner-root.ts"
Cohesion: 0.12
Nodes (30): DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), runnerPaths(), PIN_ENTRY, pinCommand(), RunnerPin (+22 more)

### Community 112 - "follow-production.ts"
Cohesion: 0.21
Nodes (16): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), Azure, AzureRead, containedIn(), followProduction() (+8 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+21 more)

### Community 116 - "rate-limit-samples.ts"
Cohesion: 0.15
Nodes (12): GraphqlAnswer, graphqlAnswer(), responseBody(), credentialOptions(), iso(), of(), RateLimitSamples, Reading (+4 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 118 - "change-scope.ts"
Cohesion: 0.09
Nodes (36): levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate(), latestQA() (+28 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+23 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (21): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+13 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "outbox.ts"
Cohesion: 0.07
Nodes (32): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+24 more)

### Community 124 - "features.ts"
Cohesion: 0.11
Nodes (35): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), normalizeRound(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+27 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.12
Nodes (30): Decision, requestQAPlanRetry(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS (+22 more)

### Community 126 - "weekly-rollup.ts"
Cohesion: 0.22
Nodes (14): learningMetrics(), RollupResult, RollupResultSchema, harperFolder(), RETROSPECTIVE_TIMEOUT, lastFriday(), ROLLUP_HISTORY, rollupDue() (+6 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): EASTERN, easternDay(), easternDayFormatter, easternInstant(), easternPartsFormatter, CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork() (+19 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.13
Nodes (21): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+13 more)

### Community 129 - "release-marker-check.ts"
Cohesion: 0.16
Nodes (27): Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), MarkerObservation (+19 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "api-routes.ts"
Cohesion: 0.15
Nodes (23): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), readNotices(), goalHistory(), apiRoute(), codeGraphBlob(), exec (+15 more)

### Community 132 - "engine.ts"
Cohesion: 0.07
Nodes (13): AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), noQuotaHold, ResumeProject (+5 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+5 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "delivery-repairs.ts"
Cohesion: 0.07
Nodes (51): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+43 more)

### Community 137 - "work.ts"
Cohesion: 0.09
Nodes (35): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+27 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (43): TelemetryReport, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild (+35 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.11
Nodes (27): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+19 more)

### Community 140 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (24): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+16 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "github-calls.ts"
Cohesion: 0.12
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+8 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.21
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 147 - "admit-improvement.ts"
Cohesion: 0.25
Nodes (15): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+7 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.13
Nodes (22): RFC-1952, ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, GZIP_LIMITS, GzipError, GzipMember, gzipMembers() (+14 more)

### Community 149 - "time-ledger.ts"
Cohesion: 0.17
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), clearUnsent() (+7 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.11
Nodes (19): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+11 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "retry-entry.ts"
Cohesion: 0.24
Nodes (17): iso(), planDeliveryRetry(), activeRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), queuedRetry() (+9 more)

### Community 155 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 156 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (22): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+14 more)

### Community 157 - "build-guest-image.mjs"
Cohesion: 0.13
Nodes (15): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+7 more)

### Community 158 - "follow-up-alerts.ts"
Cohesion: 0.20
Nodes (14): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), repeatedVendorReviewBlock(), stoppedInVendorReview() (+6 more)

### Community 159 - "evidence-artifacts.ts"
Cohesion: 0.23
Nodes (15): evidenceDirectory(), readEvidence(), CoverageState, EvidenceAttachment, EvidenceSection, ProviderEvidence, canonical(), evidenceDigest() (+7 more)

### Community 160 - "launcher-state.mjs"
Cohesion: 0.24
Nodes (22): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+14 more)

### Community 161 - "http/context.ts"
Cohesion: 0.17
Nodes (9): ITSpecialist, PORT, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.19
Nodes (15): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+7 more)

### Community 163 - ".getEffect"
Cohesion: 0.12
Nodes (13): settleNotLanded(), diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, writerRefused(), writerSuccessor(), Assessment (+5 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "checkpoint-completion.ts"
Cohesion: 0.20
Nodes (11): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+3 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "original-git.ts"
Cohesion: 0.17
Nodes (27): publicationClosingQuery, publishedClosingIssues(), assertExistingPublication(), ExistingPublicationConflict, Candidate, pullRequestObservation(), remoteRefs(), Execute (+19 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 174 - "coordination-pump.ts"
Cohesion: 0.13
Nodes (22): reconcileNoticeConfirmations(), enterBoundRetry(), parentPrerequisite(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites() (+14 more)

### Community 175 - "park-unadmitted-metadata.ts"
Cohesion: 0.32
Nodes (12): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+4 more)

### Community 176 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 177 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 178 - "coordination.ts"
Cohesion: 0.14
Nodes (20): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation(), checkpointWindow() (+12 more)

### Community 179 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 180 - "SessionBridge"
Cohesion: 0.40
Nodes (3): claudeSessions(), SessionBridge, sessionInventoryFailureDetail()

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "history-archive.ts"
Cohesion: 0.36
Nodes (7): RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 186 - "DeploymentFence"
Cohesion: 0.30
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 187 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 188 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 192 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 197 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.11
Nodes (40): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+32 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 206 - "it-specialist.ts"
Cohesion: 0.14
Nodes (20): heldFor(), ITContext, diagnosticSnapshot(), followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport() (+12 more)

### Community 207 - "observe-projects.ts"
Cohesion: 0.33
Nodes (8): deliveryRetryDecisions(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, LANES, observeProjects(), Projected

### Community 208 - "delivery-task.ts"
Cohesion: 0.31
Nodes (7): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), featureDeliveryContext()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "candidate-child-context.ts"
Cohesion: 0.38
Nodes (8): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat()

### Community 213 - "write-credential-scope.ts"
Cohesion: 0.12
Nodes (20): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, KeychainKeySource, Execute, keychainKeySource(), assertPushCredential() (+12 more)

### Community 214 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (70): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+62 more)

### Community 221 - "retry-label.ts"
Cohesion: 0.36
Nodes (7): ReadRetry, QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 222 - "ref_zod"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 223 - "card-read.ts"
Cohesion: 0.36
Nodes (6): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), saved()

### Community 229 - ".activeClaims"
Cohesion: 0.07
Nodes (51): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+43 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1650 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `closeout-recovery.ts`, `ref_node_path`, `EffectIntent`, `write-boundary.ts`, `TicketJob`, `Store`, `outbox.ts`, `holdReason`, `quota-governor.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `conversations/slack.ts`, `requests.ts`, `run-accounting.ts`, `agents.ts`, `worker-result.ts`, `jiraBinding`, `.emit`, `OfficeSnapshot`, `projects.ts`, `trial-comment.ts`, `sanitizeObject`, `harness-baseline.ts`, `blocker-followups.ts`, `investigations/evidence.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `command`, `provider-observation.ts`, `offices.ts`, `StageResult`, `assignments.ts`, `superseded-wiki-pr.ts`, `contracts/stale-state.ts`, `ref_zod`, `scheduled-work.ts`, `worker-runtime.ts`, `publish-pr.ts`, `slack-mapping.ts`, `incidents.ts`, `investigations/ledger.ts`, `workKey`, `record-trigger.ts`, `reconcileGitHubWrite`, `controller-runtime.ts`, `jira-time.ts`, `knowledge.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `offices.ts`, `classify-marked-commits.ts`, `follow-production.ts`, `session-bridge.ts`, `change-scope.ts`, `cost-ledger.ts`, `lesson-selection.ts`, `outbox.ts`, `features.ts`, `http/commands.ts`, `weekly-rollup.ts`, `time-scope.ts`, `jira-attempts.ts`, `release-marker-check.ts`, `api-routes.ts`, `engine.ts`, `delivery-repairs.ts`, `work.ts`, `goal-reviews.ts`, `sign-in-unpark.ts`, `admit-improvement.ts`, `time-ledger.ts`, `state-parts.ts`, `retry-entry.ts`, `knowledge/routes.ts`, `follow-up-alerts.ts`, `evidence-artifacts.ts`, `retrospective-subject.ts`, `.getEffect`, `checkpoint-completion.ts`, `original-git.ts`, `coordination-pump.ts`, `observe-github-merges.ts`, `interrupted-work-recovery.ts`, `coordination.ts`, `SessionBridge`, `telemetry/report.ts`, `it-specialist.ts`, `observe-projects.ts`, `delivery-task.ts`, `candidate-child-context.ts`, `write-credential-scope.ts`, `incidents/routes.ts`, `card-read.ts`, `.activeClaims`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11818181818181818 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `closeout-recovery.ts`, `ref_node_path`, `EffectIntent`, `write-boundary.ts`, `engine.ts`, `TicketJob`, `api-routes.ts`, `Store`, `delivery-repairs.ts`, `jira-attempts.ts`, `quota-governor.ts`, `worker-sandbox-run.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `time-ledger.ts`, `requests.ts`, `knowledge/routes.ts`, `index.ts`, `agents.ts`, `evidence-artifacts.ts`, `jiraBinding`, `.getEffect`, `.emit`, `checkpoint-completion.ts`, `original-git.ts`, `Store`, `trial-comment.ts`, `sanitizeObject`, `harness-baseline.ts`, `coordination-pump.ts`, `marker-correction.ts`, `coordination.ts`, `SessionBridge`, `StageResult`, `worker-runtime.ts`, `publish-pr.ts`, `command-registry.ts`, `deploy-command.ts`, `salvage-worktree.ts`, `reconcileGitHubWrite`, `controller-runtime.ts`, `jira-time.ts`, `incidents/routes.ts`, `deploy-plan.ts`, `card-read.ts`, `.activeClaims`, `extract-worker.mjs`, `remove-candidate.ts`, `metered-runner.ts`, `offices.ts`, `session-bridge.ts`, `rate-limit-samples.ts`, `change-scope.ts`, `cost-ledger.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.041343669250646 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `closeout-recovery.ts`, `ref_node_path`, `EffectIntent`, `release-marker-check.ts`, `cx`, `delivery-repairs.ts`, `outbox.ts`, `holdReason`, `scheduled-captures.ts`, `sign-in-unpark.ts`, `Button`, `pilot-delivery.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `requests.ts`, `retry-entry.ts`, `stopped-record.ts`, `retrospective-subject.ts`, `.emit`, `fact-bounds.ts`, `projects.ts`, `trial-comment.ts`, `Store`, `original-git.ts`, `OfficeSnapshot`, `checkpoint-completion.ts`, `park-unadmitted-metadata.ts`, `observe-github-merges.ts`, `marker-correction.ts`, `interrupted-work-recovery.ts`, `scheduled-captures.ts`, `App.tsx`, `StageResult`, `superseded-wiki-pr.ts`, `ref_zod`, `scheduled-work.ts`, `worker-runtime.ts`, `publish-pr.ts`, `incidents.ts`, `it-specialist.ts`, `workKey`, `delivery-task.ts`, `record-trigger.ts`, `candidate-child-context.ts`, `reconcileGitHubWrite`, `card-read.ts`, `remove-candidate.ts`, `metered-runner.ts`, `change-scope.ts`, `outbox.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `EffectIntent` be split into smaller, more focused modules?**
  _Cohesion score 0.10775510204081633 - nodes in this community are weakly interconnected._