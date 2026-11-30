# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1596 files · ~754,509 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9571 nodes · 40409 edges · 226 communities (214 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1264 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a3a28cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- holdReason
- workKey
- github-check-selection.ts
- write-boundary.ts
- github-delivery.ts
- triage.ts
- cx
- ref_node_crypto
- install-overseer.mjs
- vm-service.ts
- outbox.ts
- ref_node_path
- packed-consumer-pnpm.ts
- MapView.tsx
- worker-sandbox-run.ts
- scheduled-captures.ts
- index.tsx
- record-trigger.ts
- pilot-delivery.ts
- digest
- work.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- cec/issue-publication.ts
- TicketJob
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- security.ts
- agents.ts
- stopped-record.ts
- OfficeSnapshot
- OfficeScene.tsx
- jiraBinding
- recovery/stopped-base-update.ts
- assignment-poll.ts
- Outbox.tsx
- projects.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- readable-jira-comment.ts
- poll-timings.ts
- budget-ledger.ts
- judge-resumes.ts
- blocker-followups.ts
- coordination.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- launcher-state.ts
- run-directories.ts
- prompts/conversations.ts
- provider-observation.ts
- .transaction
- runner-state.ts
- lesson-selection.ts
- Refused
- wiki-sync.ts
- assignments.ts
- superseded-wiki-pr.ts
- QuestionStepper.tsx
- DeploymentFence
- contracts/stale-state.ts
- shared.ts
- sanitize
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- task-briefing.ts
- subjectKey
- guest-identity.ts
- .emit
- constellation-runtime.ts
- track-alerts.ts
- investigations/ledger.ts
- launcher-run.ts
- outbox.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- coordination-pump.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- pass.ts
- backup-stores.ts
- knowledge.ts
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
- call-scope.ts
- store.ts
- common.cjs
- classify-marked-commits.ts
- preparation-readback.ts
- brain-maintenance.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- cec.ts
- cost-ledger.ts
- ref_node_child_process
- runner-root.ts
- LaunchDescription.swift
- slack-mapping.ts
- scheduled-features.ts
- process-group.mjs
- publish-pr.ts
- time-scope.ts
- time-ledger.ts
- original-git.ts
- viewer.js
- pr-observation-shape.ts
- Store
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- report-evidence.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- lesson-selection.ts
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- launcher-state.mjs
- SoundPlayer
- launch.mjs
- provider-files.ts
- release-verification.mjs
- ref_node_sqlite
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- wiki-graph.cjs
- project-bindings.ts
- brain/reader.ts
- reader-profiles.ts
- deploy-journal.ts
- ticket-evidence.ts
- run.ts
- it-report.ts
- retrospective-subject.ts
- kill-switch.ts
- fact-bounds.ts
- MaintenanceRun
- DataPack
- run-accounting.ts
- fault
- hashlib
- restart-writer.ts
- reader_result.py
- reconcile-merges.cjs
- check.cjs
- metadata-park-words.ts
- ForwardingState
- pr-discovery.ts
- diagnostic-snapshot.ts
- closing-issues.ts
- packet-image.ts
- SessionBridge
- inventoryFault
- resume-control.ts
- stage-prompts.ts
- release-marker-policy.ts
- telemetry/report.ts
- draft-provenance.ts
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
- conversation-recovery.ts
- MachineConfiguration.swift
- forwarding-status.ts
- validate_pr_body.cjs
- interrupted-work-recovery.ts
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- release-unpark.ts
- JiraWorklogTransport
- release-floor.ts
- extraction.ts
- session-snapshot-cleanup.ts
- derive_material
- TeamMessage
- routing.js
- identity-runtime.ts
- save-report.ts
- slack-supersession.ts
- incidents.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- wait-idle.ts
- delivery-ownership.ts
- qa-plan-retry.ts
- qa-case-attestation.ts
- retire-history.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 567 edges
2. `TicketJob` - 306 edges
3. `digest()` - 226 edges
4. `GitHubDelivery` - 171 edges
5. `command()` - 169 edges
6. `holdReason()` - 157 edges
7. `currentAssignment()` - 141 edges
8. `artifact()` - 137 edges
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

## Communities (226 total, 12 thin omitted)

### Community 0 - "holdReason"
Cohesion: 0.05
Nodes (99): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+91 more)

### Community 1 - "workKey"
Cohesion: 0.06
Nodes (72): PrerequisitesSchema, adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related (+64 more)

### Community 2 - "github-check-selection.ts"
Cohesion: 0.07
Nodes (52): notOwned(), AdmissionOwners, matchingOwner(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge() (+44 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (109): GitHubOperations, ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only() (+101 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.04
Nodes (123): containedFile(), writerRestartInstruction(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+115 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (106): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+98 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (102): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Outbox(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp() (+94 more)

### Community 7 - "ref_node_crypto"
Cohesion: 0.05
Nodes (113): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+105 more)

### Community 8 - "install-overseer.mjs"
Cohesion: 0.20
Nodes (21): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+13 more)

### Community 9 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (62): DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+54 more)

### Community 11 - "ref_node_path"
Cohesion: 0.06
Nodes (99): qaPlanEvidenceGap(), recoverCTOInput(), forwardUpdate(), Candidate, recordedPush(), readRejection(), settledPushBoundary(), completedPreparation() (+91 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 14 - "worker-sandbox-run.ts"
Cohesion: 0.10
Nodes (44): within(), matchesPolicy(), profileEligibility(), workerEnvironment(), checkKind(), checkPolicyDirectories(), checkPolicyInputs(), code() (+36 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (96): initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+88 more)

### Community 16 - "index.tsx"
Cohesion: 0.05
Nodes (95): SendMessage, ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+87 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.08
Nodes (49): humanDefaultAssignee(), captureMaintenanceStep(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull(), Finding, handoffIssue() (+41 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.04
Nodes (91): attemptKnowledge(), candidateBranchMoved(), carriedNotRepeated(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, changeScopeNote() (+83 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (75): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+67 more)

### Community 20 - "work.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.08
Nodes (83): canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), admitRepairWaits(), COVERING, expiryEvent() (+75 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.06
Nodes (82): awaitingContainment(), publicationReadArgs(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects() (+74 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (73): admittedOwners(), defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+65 more)

### Community 24 - "cec/issue-publication.ts"
Cohesion: 0.06
Nodes (42): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), GitHubFeaturePublisher (+34 more)

### Community 25 - "TicketJob"
Cohesion: 0.06
Nodes (67): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+59 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (80): claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+72 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.07
Nodes (37): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+29 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "security.ts"
Cohesion: 0.04
Nodes (81): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), assignableUsers(), readNotices(), redactUnquoted(), close(), config (+73 more)

### Community 30 - "agents.ts"
Cohesion: 0.08
Nodes (32): implementationWorkerContext(), stageInstructions, RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS (+24 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+53 more)

### Community 32 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): jiraQueueProgress(), nextStage(), WorkSlot, labels, deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance (+41 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.08
Nodes (63): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+55 more)

### Community 35 - "recovery/stopped-base-update.ts"
Cohesion: 0.10
Nodes (39): closeoutRequestResolved(), metadataRequestResolved(), preparationRequestResolved(), scopeRepairRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion() (+31 more)

### Community 36 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (57): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+49 more)

### Community 37 - "Outbox.tsx"
Cohesion: 0.06
Nodes (48): Conversation(), send(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+40 more)

### Community 38 - "projects.ts"
Cohesion: 0.05
Nodes (66): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), cecIntakePrompt(), AUTO_ADOPT_BOTS (+58 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+52 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.13
Nodes (13): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+5 more)

### Community 41 - "deploy.ts"
Cohesion: 0.16
Nodes (31): DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), RollbackFacts, operationPaths(), ROLLED_BACK, createDeployToken() (+23 more)

### Community 42 - "readable-jira-comment.ts"
Cohesion: 0.13
Nodes (25): CommentPage, commentReadback(), devUpdate(), HEADLINE, parksInJira(), postDevUpdate(), OUTCOME, qaComment() (+17 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.16
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.10
Nodes (23): absent(), IncidentLedger, judgeResumes(), JudgeResumesInput, Open, openSubjects(), checkpointRetried(), movedByHand() (+15 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (46): followupRecord(), handoff(), heldForRepair(), reconcileBlockerFollowups(), actionKey(), bindHandoff(), bindings(), bound() (+38 more)

### Community 47 - "coordination.ts"
Cohesion: 0.06
Nodes (25): reconcileNoticeConfirmations(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy (+17 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.08
Nodes (59): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+51 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (69): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+61 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (58): continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), approvedDelivery() (+50 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.10
Nodes (27): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), lastFriday(), rollupDue() (+19 more)

### Community 53 - "launcher-state.ts"
Cohesion: 0.14
Nodes (16): base, count, Current, guardStanding(), iso, LAUNCH_KINDS, LauncherState, LaunchRecord (+8 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.07
Nodes (60): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+52 more)

### Community 55 - "prompts/conversations.ts"
Cohesion: 0.08
Nodes (26): intakeMembership(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance(), CECReadbackSchema, READBACK_OWNER_SCOPE (+18 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 57 - ".transaction"
Cohesion: 0.15
Nodes (18): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), stageBudget(), wakeFeature(), recoverFeatures(), helperInstallation() (+10 more)

### Community 58 - "runner-state.ts"
Cohesion: 0.15
Nodes (18): at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent, PASS_OUTCOMES (+10 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "wiki-sync.ts"
Cohesion: 0.18
Nodes (7): memoDigest(), REFUSAL_MEMO_MS, RefusalMemo, ACTIONS, OWNER, RETRIED, DependabotAdoption

### Community 62 - "assignments.ts"
Cohesion: 0.11
Nodes (24): assignmentKnowledge(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups (+16 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.13
Nodes (46): abandon(), assertOpenSnapshot(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep, continueSupersededWikiPR() (+38 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.19
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+10 more)

### Community 65 - "DeploymentFence"
Cohesion: 0.30
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (43): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), conversationMapping, messageDigest(), owed(), STOPPED (+35 more)

### Community 67 - "shared.ts"
Cohesion: 0.05
Nodes (71): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, label(), personaContext() (+63 more)

### Community 68 - "sanitize"
Cohesion: 0.06
Nodes (44): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+36 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), gateFeatureWork(), itRecoveryRequest() (+35 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (36): candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), catalogLine(), assertBriefingScope(), contextPacket(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL (+28 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.15
Nodes (43): unsettledFor(), draftProvenanceRead(), harnessDraft(), Execute, checkEpisodeOwner(), PublishedTargetMoved, resumeEpisode(), admitStaleDraft() (+35 more)

### Community 72 - "task-briefing.ts"
Cohesion: 0.16
Nodes (20): committedNotePage(), guidanceExcerpt(), digest(), recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), officeSearch() (+12 more)

### Community 73 - "subjectKey"
Cohesion: 0.06
Nodes (72): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+64 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - ".emit"
Cohesion: 0.05
Nodes (56): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+48 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "track-alerts.ts"
Cohesion: 0.19
Nodes (18): alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), issueTarget(), listOwnIssues() (+10 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (21): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), implementationReplacementResolution() (+13 more)

### Community 79 - "launcher-run.ts"
Cohesion: 0.09
Nodes (31): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+23 more)

### Community 80 - "outbox.ts"
Cohesion: 0.14
Nodes (22): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+14 more)

### Community 81 - "run-model.ts"
Cohesion: 0.09
Nodes (35): AttributedFailure, InvocationResult, NotDispatched, GroupState, retireStaged(), RotationEvidence, claudeOutcome(), codexOutcome() (+27 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.06
Nodes (41): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, ALLOW_PROBES, Binding, boundTo() (+33 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.09
Nodes (42): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+34 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (56): MergeNotifications, Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+48 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (23): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+15 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+26 more)

### Community 89 - "build-image.ts"
Cohesion: 0.08
Nodes (35): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions (+27 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+34 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.07
Nodes (39): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+31 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (71): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+63 more)

### Community 93 - "pass.ts"
Cohesion: 0.07
Nodes (52): FailureEvent, failureLine(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, appendFailureLine(), JournalRefused (+44 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.09
Nodes (22): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+14 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+22 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 100 - "office-client.ts"
Cohesion: 0.11
Nodes (21): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped, OfficeReader (+13 more)

### Community 101 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+18 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.11
Nodes (25): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers (+17 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.12
Nodes (26): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+18 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (64): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+56 more)

### Community 108 - "store.ts"
Cohesion: 0.04
Nodes (36): servedOutbox(), QuestionNotifications, isNotice(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock (+28 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 111 - "preparation-readback.ts"
Cohesion: 0.14
Nodes (25): assertPostConflictOwnership(), readPostConflictPreparationFacts(), bindPreparationBoardOrigins(), claimSchema, eventSchema, PreparationBoardOrigin, readPreparationBoardOrigins(), updateSchema (+17 more)

### Community 112 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (18): maintenancePolicies(), HISTORICAL_ASSIGNEE, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+10 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.14
Nodes (22): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+14 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 118 - "cec.ts"
Cohesion: 0.12
Nodes (25): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, waitText(), applies(), interruptedRunNote() (+17 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+16 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "runner-root.ts"
Cohesion: 0.11
Nodes (43): overseerCommand(), reconcileArgs(), resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), RUNNER_DEFAULTS (+35 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "slack-mapping.ts"
Cohesion: 0.16
Nodes (23): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+15 more)

### Community 124 - "scheduled-features.ts"
Cohesion: 0.51
Nodes (11): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+3 more)

### Community 125 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 126 - "publish-pr.ts"
Cohesion: 0.10
Nodes (40): retryRead(), hasForwardReceipt(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, publicationRefs(), pullRequestObservation(), remoteRefs() (+32 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 128 - "time-ledger.ts"
Cohesion: 0.12
Nodes (26): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Ledger (+18 more)

### Community 129 - "original-git.ts"
Cohesion: 0.12
Nodes (36): Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+28 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 132 - "Store"
Cohesion: 0.03
Nodes (39): ContinuationIO, nativeIO, absent(), candidateParent(), copySavedImplementation(), Saved, sha(), assertCandidateIdle() (+31 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.05
Nodes (77): closedReadonlyPlan(), Document, document(), consumeQAPlanRetry(), entryExists(), inspectClosedQAPlan(), deliveryAdmission(), assessDeliveryAuthority() (+69 more)

### Community 137 - "report-evidence.ts"
Cohesion: 0.21
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (20): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+12 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS, waitingStep() (+13 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (18): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), MAX_PID (+10 more)

### Community 147 - "launch.mjs"
Cohesion: 0.19
Nodes (17): LOOPBACK, isObject(), message(), alone(), helperMain(), send(), tail(), DEFAULT_LAUNCHER_FILE (+9 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 149 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 150 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+10 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 155 - "project-bindings.ts"
Cohesion: 0.10
Nodes (35): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+27 more)

### Community 156 - "brain/reader.ts"
Cohesion: 0.11
Nodes (17): knowledgeActivity(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+9 more)

### Community 157 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+19 more)

### Community 158 - "deploy-journal.ts"
Cohesion: 0.20
Nodes (16): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, readDeployJournal() (+8 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (39): jiraRecord(), unpack(), statusHeld(), metadataDigest(), verifiedTransition(), verifyAlreadyAtStatus(), twgConnection(), assetDownloader() (+31 more)

### Community 160 - "run.ts"
Cohesion: 0.14
Nodes (21): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+13 more)

### Community 161 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (19): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+11 more)

### Community 163 - "kill-switch.ts"
Cohesion: 0.19
Nodes (16): guardPresent(), runnerStatus(), bounded(), ControlRead, Halt, Pause, pauseRunner(), readControl() (+8 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "MaintenanceRun"
Cohesion: 0.10
Nodes (28): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+20 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "run-accounting.ts"
Cohesion: 0.09
Nodes (38): acceptedCheckpointResult(), BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), comparable() (+30 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+10 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 174 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 176 - "pr-discovery.ts"
Cohesion: 0.14
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+16 more)

### Community 177 - "diagnostic-snapshot.ts"
Cohesion: 0.21
Nodes (13): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date() (+5 more)

### Community 178 - "closing-issues.ts"
Cohesion: 0.50
Nodes (4): appendPage(), publicationClosingQuery, publishedClosingIssues(), verifyPR()

### Community 179 - "packet-image.ts"
Cohesion: 0.16
Nodes (18): bootPart(), readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry (+10 more)

### Community 180 - "SessionBridge"
Cohesion: 0.23
Nodes (10): DesktopSessions, claudeSessions(), LiveSession, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "stage-prompts.ts"
Cohesion: 0.22
Nodes (10): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), BROWSER_QA_LIMIT_MS, qaTimeLimit(), qaTimeLimitGuidance() (+2 more)

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.12
Nodes (26): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+18 more)

### Community 186 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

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
Cohesion: 0.26
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 197 - "conversation-recovery.ts"
Cohesion: 0.64
Nodes (7): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations()

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "forwarding-status.ts"
Cohesion: 0.29
Nodes (7): Condition, count, ForwardingSummary, Halt, Item, readForwardingStatus(), uuid

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "interrupted-work-recovery.ts"
Cohesion: 0.26
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.09
Nodes (48): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+40 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "release-unpark.ts"
Cohesion: 0.43
Nodes (5): MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 207 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 208 - "extraction.ts"
Cohesion: 0.40
Nodes (4): createExtractor(), extractDocument, Extraction, Extractor

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "TeamMessage"
Cohesion: 0.53
Nodes (4): ctoInputIdentityMatches(), ctoInputRecovered(), HandoffEvidence, TeamMessage

### Community 213 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (38): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+30 more)

### Community 214 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "incidents.ts"
Cohesion: 0.05
Nodes (97): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+89 more)

### Community 221 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 222 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 223 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 229 - "retire-history.ts"
Cohesion: 0.06
Nodes (57): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), assertOwnership() (+49 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1673 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `holdReason`, `workKey`, `github-check-selection.ts`, `write-boundary.ts`, `github-delivery.ts`, `ref_node_crypto`, `outbox.ts`, `ref_node_path`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `cec/issue-publication.ts`, `TicketJob`, `security.ts`, `agents.ts`, `stopped-record.ts`, `OfficeSnapshot`, `jiraBinding`, `recovery/stopped-base-update.ts`, `assignment-poll.ts`, `trial-comment.ts`, `scheduler.ts`, `readable-jira-comment.ts`, `judge-resumes.ts`, `blocker-followups.ts`, `coordination.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `prompts/conversations.ts`, `provider-observation.ts`, `.transaction`, `wiki-sync.ts`, `assignments.ts`, `superseded-wiki-pr.ts`, `contracts/stale-state.ts`, `sanitize`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `task-briefing.ts`, `subjectKey`, `.emit`, `track-alerts.ts`, `investigations/ledger.ts`, `record-trigger.ts`, `coordination-pump.ts`, `controller-runtime.ts`, `jira-time.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `store.ts`, `classify-marked-commits.ts`, `preparation-readback.ts`, `brain-maintenance.ts`, `session-bridge.ts`, `it-specialist.ts`, `cec.ts`, `cost-ledger.ts`, `slack-mapping.ts`, `scheduled-features.ts`, `publish-pr.ts`, `time-scope.ts`, `time-ledger.ts`, `original-git.ts`, `currentAssignment`, `lesson-selection.ts`, `goal-reviews.ts`, `sign-in-unpark.ts`, `ref_node_sqlite`, `project-bindings.ts`, `brain/reader.ts`, `ticket-evidence.ts`, `run.ts`, `retrospective-subject.ts`, `MaintenanceRun`, `run-accounting.ts`, `restart-writer.ts`, `pr-discovery.ts`, `diagnostic-snapshot.ts`, `closing-issues.ts`, `stage-prompts.ts`, `telemetry/report.ts`, `draft-provenance.ts`, `conversation-recovery.ts`, `interrupted-work-recovery.ts`, `release-unpark.ts`, `identity-runtime.ts`, `incidents.ts`, `retire-history.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.04939881211067652 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `holdReason`, `original-git.ts`, `workKey`, `write-boundary.ts`, `github-delivery.ts`, `time-ledger.ts`, `ref_node_crypto`, `currentAssignment`, `ref_node_path`, `worker-sandbox-run.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `bot-redo/request.ts`, `cec/issue-publication.ts`, `TicketJob`, `project-bindings.ts`, `brain/reader.ts`, `security.ts`, `agents.ts`, `ticket-evidence.ts`, `jiraBinding`, `assignment-poll.ts`, `MaintenanceRun`, `deploy.ts`, `readable-jira-comment.ts`, `restart-writer.ts`, `coordination.ts`, `marker-correction.ts`, `daily-cto.ts`, `provider-observation.ts`, `worker-runtime.ts`, `.emit`, `deploy-command.ts`, `release-floor.ts`, `coordination-pump.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `incidents.ts`, `jira-time.ts`, `deploy-plan.ts`, `record-runner-failure.ts`, `retire-history.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `call-scope.ts`, `brain-maintenance.ts`, `session-bridge.ts`, `cost-ledger.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.059822361546499475 - nodes in this community are weakly interconnected._
- **Why does `sceneColors()` connect `OfficeScene.tsx` to `constellation-runtime.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `github-check-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07272727272727272 - nodes in this community are weakly interconnected._