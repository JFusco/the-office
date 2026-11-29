# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1450 files · ~677,663 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 8412 nodes · 35509 edges · 199 communities (187 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1144 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e9dfc474`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- features/commands.ts
- worker-runtime.ts
- features/workflow.ts
- cx
- marker-correction.ts
- budget-ledger.ts
- Button
- incidents/routes.ts
- TelemetryPanel.tsx
- pass.ts
- route-activation.ts
- outbox.ts
- shared.ts
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- run-model.ts
- command-registry.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- IncidentLedger
- security.ts
- Agents
- assignment.ts
- advance-metadata-park.ts
- knowledge/routes.ts
- digest
- github-context.ts
- offices.ts
- ref_node_path
- work.ts
- common.cjs
- pr-observation-shape.ts
- routing.cjs
- entry.ts
- engine.ts
- Outbox.tsx
- time-scope.ts
- assignments.ts
- .save
- Offices
- harness-baseline.ts
- credential-spans.ts
- rate-limit-samples.ts
- continue-ownership-read.ts
- ref_zod
- features.ts
- sanitize
- GitHubDelivery
- trial-comment.ts
- build-overseer-launcher.mjs
- contracts/stale-state.ts
- agents.ts
- weekly-rollup.ts
- lesson-selection.ts
- incidents.ts
- command
- slack-mapping.ts
- OfficeConfigView.tsx
- pilot-delivery.ts
- follow-production.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- Store
- ref_node_crypto
- App.tsx
- OfficeScene.tsx
- process.ts
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- draft-provenance.ts
- call-ledger.ts
- write-boundary.ts
- session-bridge.ts
- stopped-base-validation.ts
- coordination-tick.ts
- workKey
- viewer.js
- publish-pr.ts
- stopped-record.ts
- runner-report.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- resume-after-sign-in.ts
- ticket-evidence.ts
- session-context-client.ts
- plans.cjs
- holdReason
- capture-session-clone.py
- cec-reads.ts
- jiraBinding
- StageResult
- archive-plan.cjs
- call-scope.ts
- identity-runtime.ts
- blocker-followups.ts
- on-merge-sync.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- dependency-bots/adopt.ts
- bareSpans
- pr-observation-graphql.ts
- validate-stage.ts
- OfficeSnapshot
- brain-maintenance.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- timed-statements.ts
- readable-jira-comment.ts
- .transaction
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- .emit
- json-layers.ts
- cec.ts
- commit-object.ts
- verifyRepairCandidate
- GitHubOperations
- bare-value.ts
- release-marker-stop.ts
- enrollment-gate.ts
- state-parts.ts
- triage.ts
- knowledge.ts
- it-specialist.ts
- provider-observation.ts
- scheduled-work.ts
- indeterminate
- metadata-park-words.ts
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- restoreInPlace
- currentAssignment
- run-accounting.ts
- copy.ts
- resume-control.ts
- serve-graph.cjs
- quota-governor.ts
- record-runner-failure.ts
- office/config.ts
- maintenance/maintenance.ts
- recorded-gh-command.ts
- retry-binding.ts
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- redactEvidence
- Ticket
- github-check-selection.ts
- original-git.ts
- telemetry/report.ts
- accessibility-sources.ts
- launch.mjs
- release-marker-policy.ts
- admit-improvement.ts
- JiraWorklogTransport
- history-archive.ts
- deploy-plan.ts
- Coordinator
- marker-correction-task.ts
- remove-candidate.ts
- MaintenanceRun
- checkpoint-retry.ts
- checkpoint-completion.ts
- coordination.ts
- restart-writer.ts
- useOfficePreferences.ts
- fix-identity.ts
- auto-adopt.ts
- session-snapshot-cleanup.ts
- FeatureWorkflow
- conversation-recovery.ts
- advance
- github-delivery.ts
- marker-adoption.ts
- packed-consumer-pnpm.ts
- harnessEffect
- correction-checks.ts
- validate_wiki_pr_body.cjs
- lesson-exposure.ts
- incident-command.ts
- DailyCTO.tsx
- deploy.ts
- cli.ts
- evidenceText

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
- `OwnerStepItem` --references--> `OwnerSteps`  [EXTRACTED]
  server/conversations/owner-step-items.ts → src/contracts/owner-steps.ts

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

## Communities (199 total, 12 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (102): claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+94 more)

### Community 1 - "features/commands.ts"
Cohesion: 0.20
Nodes (19): commandFeature(), reviewQuestions(), GitHubFeaturePublisher, automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+11 more)

### Community 2 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (41): candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), taskBriefing(), clearUnblockBrief(), key(), saveUnblockBrief() (+33 more)

### Community 3 - "features/workflow.ts"
Cohesion: 0.09
Nodes (52): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+44 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (101): Outbox(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups(), LearningCoverage() (+93 more)

### Community 5 - "marker-correction.ts"
Cohesion: 0.18
Nodes (23): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), localGitRunner(), originalGit() (+15 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 7 - "Button"
Cohesion: 0.08
Nodes (57): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+49 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (89): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+81 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 10 - "pass.ts"
Cohesion: 0.04
Nodes (126): FailureEvent, failureLine(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL (+118 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.07
Nodes (60): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+52 more)

### Community 12 - "outbox.ts"
Cohesion: 0.15
Nodes (22): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+14 more)

### Community 13 - "shared.ts"
Cohesion: 0.05
Nodes (70): jiraQueueProgress(), nextStage(), itChatPrompt(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), ProjectReadiness, DailyCTOSummary (+62 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (71): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment() (+63 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (51): accounting, DeliverySubject, nonDelivery, originalReads, createFeature(), assertEnrollable(), enrolled(), assessmentSignal() (+43 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+40 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId() (+31 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "run-model.ts"
Cohesion: 0.03
Nodes (143): LedgerOptions, AttributedFailure, GroupState, groupState(), RotationEvidence, StagedCodex, PassProof, CODEX_LAST_MESSAGE_ARGUMENT (+135 more)

### Community 20 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.13
Nodes (33): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+25 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.07
Nodes (58): Connection, twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+50 more)

### Community 24 - "IncidentLedger"
Cohesion: 0.10
Nodes (33): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+25 more)

### Community 25 - "security.ts"
Cohesion: 0.05
Nodes (68): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), Link, linkFeature(), featureRoute(), readNotices(), close() (+60 more)

### Community 26 - "Agents"
Cohesion: 0.18
Nodes (5): canFileGithubIssue(), githubFollowupPrompt(), knowledgeChatPrompt(), Agents, WorkerRuntime

### Community 27 - "assignment.ts"
Cohesion: 0.11
Nodes (29): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, stagePrompt(), StagePromptInput (+21 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (68): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup(), PICKUP_ASSIGNEE (+60 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+22 more)

### Community 30 - "digest"
Cohesion: 0.07
Nodes (74): interruptedImplementation(), ownershipReadHistory(), recoverCTOInput(), runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit (+66 more)

### Community 31 - "github-context.ts"
Cohesion: 0.11
Nodes (43): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+35 more)

### Community 32 - "offices.ts"
Cohesion: 0.14
Nodes (21): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+13 more)

### Community 33 - "ref_node_path"
Cohesion: 0.05
Nodes (97): containedFile(), Candidate, recordedPush(), completedPreparation(), candidateInput(), children, oldAdoptionBasis(), SavedCandidateAdmission (+89 more)

### Community 34 - "work.ts"
Cohesion: 0.04
Nodes (61): Admission, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+53 more)

### Community 35 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 36 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (21): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+13 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (22): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+14 more)

### Community 39 - "engine.ts"
Cohesion: 0.07
Nodes (13): AzureMonitor, applyIntakeObservation(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), noQuotaHold (+5 more)

### Community 40 - "Outbox.tsx"
Cohesion: 0.06
Nodes (45): OwnerSteps, ChatMarkdown(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+37 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 42 - "assignments.ts"
Cohesion: 0.08
Nodes (33): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+25 more)

### Community 43 - ".save"
Cohesion: 0.11
Nodes (51): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+43 more)

### Community 44 - "Offices"
Cohesion: 0.12
Nodes (6): servedOutbox(), QuestionNotifications, isNotice(), projectById(), Offices, markCaptureStart()

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+15 more)

### Community 48 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 49 - "ref_zod"
Cohesion: 0.13
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, Action, DeploymentFenceRouteContext, Health (+4 more)

### Community 50 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+34 more)

### Community 51 - "sanitize"
Cohesion: 0.05
Nodes (46): channelNoticeAuthorized(), assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+38 more)

### Community 52 - "GitHubDelivery"
Cohesion: 0.07
Nodes (41): assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryIntakeBlocker(), gateRegisteredDelivery(), resolveDeliveryWork(), observePrerequisites(), GitHubDelivery, stopReason() (+33 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 54 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (45): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), owed(), STOPPED, historyMapping (+37 more)

### Community 56 - "agents.ts"
Cohesion: 0.06
Nodes (43): implementationWorkerContext(), QA_STAGES, REFUSED_RECEIPT, RefusedQAResult, Run, SAVE_REFUSALS, savedStageCompletion(), assertContinuableWorktree() (+35 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (29): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+21 more)

### Community 58 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (22): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+14 more)

### Community 59 - "incidents.ts"
Cohesion: 0.08
Nodes (50): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+42 more)

### Community 60 - "command"
Cohesion: 0.10
Nodes (35): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+27 more)

### Community 61 - "slack-mapping.ts"
Cohesion: 0.17
Nodes (22): currentOutbox(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+14 more)

### Community 62 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (36): candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead(), routeConfirmedHead() (+28 more)

### Community 64 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "Store"
Cohesion: 0.05
Nodes (60): deliveryAdmission(), RepairWaitEntry, acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+52 more)

### Community 68 - "ref_node_crypto"
Cohesion: 0.09
Nodes (72): DeliveryAuthorityInput, canonical(), eventId(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+64 more)

### Community 69 - "App.tsx"
Cohesion: 0.05
Nodes (68): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+60 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 71 - "process.ts"
Cohesion: 0.13
Nodes (24): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+16 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "projects.ts"
Cohesion: 0.06
Nodes (62): enumerateIntakeList(), inPickupOrder(), Intake, text(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql() (+54 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 75 - "service-health.ts"
Cohesion: 0.11
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+14 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.09
Nodes (38): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+30 more)

### Community 77 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 78 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.10
Nodes (33): defaultPickupStatus(), appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal() (+25 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 81 - "stopped-base-validation.ts"
Cohesion: 0.42
Nodes (8): continuationNativeReview(), assertStoppedBaseApproach(), stoppedBaseNextStage(), stoppedBasePackedCommands(), assertAcceptedFiles(), assertStoppedBaseMergeReady(), assertStoppedBaseValidation(), stoppedBaseStageProof()

### Community 82 - "coordination-tick.ts"
Cohesion: 0.12
Nodes (17): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), BrainFollowup (+9 more)

### Community 83 - "workKey"
Cohesion: 0.08
Nodes (44): recordCandidateCleanup(), notOwned(), assertMayMutate(), needsReconciliation(), retireBacklogged(), STOPPED, mergedByOwner(), harnessMergeAttempted() (+36 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "publish-pr.ts"
Cohesion: 0.12
Nodes (32): activeRetry(), harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult(), receipt(), commentAuthor() (+24 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.08
Nodes (57): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause() (+49 more)

### Community 87 - "runner-report.ts"
Cohesion: 0.04
Nodes (54): Digest, Evidence, FAILURE_ID, FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), LINE_LIMIT (+46 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (46): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+38 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (18): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+10 more)

### Community 90 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 91 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (32): twgConnection(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState (+24 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.13
Nodes (18): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+10 more)

### Community 93 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), substantive(), walk(), association() (+19 more)

### Community 94 - "holdReason"
Cohesion: 0.05
Nodes (65): closedReadonlyPlan(), Document, document(), entryExists(), inspectClosedQAPlan(), qaPlanEvidenceGap(), qaRunDirectory(), retryCandidateCleanup() (+57 more)

### Community 96 - "cec-reads.ts"
Cohesion: 0.10
Nodes (34): intakeMembership(), cecReadbackPrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText() (+26 more)

### Community 97 - "jiraBinding"
Cohesion: 0.10
Nodes (16): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+8 more)

### Community 98 - "StageResult"
Cohesion: 0.08
Nodes (53): parksInJira(), GATE_REFUSED, gateRefusedPass(), QA_STAGES, refusedQA(), refusedQABlocker(), Carried, findingsOwedToRetest() (+45 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+34 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (44): NO_RECORD, recoveryRecord(), followupRecord(), handoff(), heldForRepair(), reconcileBlockerFollowups(), actionKey(), bindHandoff() (+36 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.13
Nodes (28): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+20 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (30): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+22 more)

### Community 107 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (69): Execute, readBackOrThrow(), IntakeContext, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+61 more)

### Community 108 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.14
Nodes (28): ProgressionItem, OfficeSnapshot, STAGE_LABELS, deliveryRepairProjection(), ACTIVE, maintenanceUpdate(), PMQueueItem, pmQueueItems() (+20 more)

### Community 112 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 113 - "index.tsx"
Cohesion: 0.06
Nodes (74): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+66 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.24
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 119 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 120 - "readable-jira-comment.ts"
Cohesion: 0.15
Nodes (24): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), postDevUpdate(), statusHeld() (+16 more)

### Community 121 - ".transaction"
Cohesion: 0.13
Nodes (13): Write, FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), reconcileGitHubWrite(), EffectOperation (+5 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.10
Nodes (32): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), deployCommand(), DeployCommandOptions (+24 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 125 - ".emit"
Cohesion: 0.08
Nodes (39): assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, Decision, requestQAPlanRetry(), ChannelSettings, configureChannelNotices() (+31 more)

### Community 126 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 127 - "cec.ts"
Cohesion: 0.10
Nodes (27): cecPrompt(), cecReconcilePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, capacityInterruptedRun(), providerSaid() (+19 more)

### Community 128 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 129 - "verifyRepairCandidate"
Cohesion: 0.06
Nodes (64): removeAdoptedClone(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader (+56 more)

### Community 130 - "GitHubOperations"
Cohesion: 0.20
Nodes (10): diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment (+2 more)

### Community 131 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 132 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (13): Classification, MarkerInspection, releaseMarkerStop(), short(), wording(), CorrectionCheckout, CorrectionMapping, ReleaseMarkerCommit (+5 more)

### Community 133 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (23): dispatchNightly(), requestDelivery(), eligibility(), compatible(), issueKey(), PrerequisiteSchema, validatePrerequisites(), assertFeatureGate() (+15 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues(), readSavedState(), LARGE_KEY_CHARS, plain() (+16 more)

### Community 135 - "triage.ts"
Cohesion: 0.04
Nodes (97): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+89 more)

### Community 136 - "knowledge.ts"
Cohesion: 0.05
Nodes (47): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, decideOfficeProposal() (+39 more)

### Community 137 - "it-specialist.ts"
Cohesion: 0.13
Nodes (24): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld() (+16 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+46 more)

### Community 140 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 141 - "metadata-park-words.ts"
Cohesion: 0.19
Nodes (17): OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field(), FIELDS (+9 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.11
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 146 - "currentAssignment"
Cohesion: 0.06
Nodes (99): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+91 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (69): BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact(), reasonOf(), backfillClaudeCost(), CompletionReader, add() (+61 more)

### Community 148 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 149 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 150 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 151 - "quota-governor.ts"
Cohesion: 0.17
Nodes (17): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaHold, quotaLow() (+9 more)

### Community 152 - "record-runner-failure.ts"
Cohesion: 0.10
Nodes (30): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+22 more)

### Community 153 - "office/config.ts"
Cohesion: 0.13
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget(), confirmBrief() (+22 more)

### Community 154 - "maintenance/maintenance.ts"
Cohesion: 0.13
Nodes (19): sourceFindings, sourceReview(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger(), CmsFollowUpContext, cmsFollowUpInstructions() (+11 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "retry-binding.ts"
Cohesion: 0.18
Nodes (21): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), queuedRetry(), scopedRetry() (+13 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.27
Nodes (12): githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+4 more)

### Community 160 - "redactEvidence"
Cohesion: 0.09
Nodes (33): deliveryRetryDecisions(), lastFailedMailCheck(), lastMailCheckOutcome(), mailboxFreeze(), LANES, observeProjects(), Projected, AWS_KEY_ID (+25 more)

### Community 161 - "Ticket"
Cohesion: 0.15
Nodes (17): carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped, owedUnderScope(), scopeBase() (+9 more)

### Community 162 - "github-check-selection.ts"
Cohesion: 0.07
Nodes (58): queueMergeNotice(), observe(), observeAutomationMerge(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE (+50 more)

### Community 163 - "original-git.ts"
Cohesion: 0.37
Nodes (13): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), WalkedCommit, ancestor() (+5 more)

### Community 164 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 165 - "accessibility-sources.ts"
Cohesion: 0.21
Nodes (19): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+11 more)

### Community 166 - "launch.mjs"
Cohesion: 0.06
Nodes (100): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+92 more)

### Community 167 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 168 - "admit-improvement.ts"
Cohesion: 0.12
Nodes (28): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), improvementEligible(), distinct(), identity() (+20 more)

### Community 170 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+32 more)

### Community 173 - "marker-correction-task.ts"
Cohesion: 0.21
Nodes (20): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+12 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.19
Nodes (13): interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), CandidateRemoval (+5 more)

### Community 175 - "MaintenanceRun"
Cohesion: 0.22
Nodes (14): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+6 more)

### Community 176 - "checkpoint-retry.ts"
Cohesion: 0.26
Nodes (9): completeNativeCheckpoint(), BrainStatusSchema, identity, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy (+1 more)

### Community 177 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (9): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+1 more)

### Community 178 - "coordination.ts"
Cohesion: 0.27
Nodes (11): checkpointWindow(), dueAt(), localDay(), ReviewResult, deferNonReady(), preparePR(), recheck(), recheckCandidate() (+3 more)

### Community 179 - "restart-writer.ts"
Cohesion: 0.17
Nodes (19): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+11 more)

### Community 180 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 181 - "fix-identity.ts"
Cohesion: 0.32
Nodes (8): inHistoryOf(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), IncidentRepair

### Community 182 - "auto-adopt.ts"
Cohesion: 0.33
Nodes (8): NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), projectSettingsSummary(), resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 185 - "conversation-recovery.ts"
Cohesion: 0.56
Nodes (8): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations()

### Community 186 - "advance"
Cohesion: 0.18
Nodes (22): fenceTokenDigest(), DEPLOY_PROJECT, abandon(), advance(), operationPaths(), createDeployToken(), readDeployToken(), removeDeployToken() (+14 more)

### Community 187 - "github-delivery.ts"
Cohesion: 0.05
Nodes (99): writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore() (+91 more)

### Community 188 - "marker-adoption.ts"
Cohesion: 0.21
Nodes (18): ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 190 - "harnessEffect"
Cohesion: 0.09
Nodes (50): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+42 more)

### Community 191 - "correction-checks.ts"
Cohesion: 0.29
Nodes (7): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), VerifiedMapping, Evidence

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 195 - "DailyCTO.tsx"
Cohesion: 0.22
Nodes (13): GoalProgress, CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList() (+5 more)

### Community 199 - "deploy.ts"
Cohesion: 0.12
Nodes (35): controllerStartFailure(), controllerOf(), Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts (+27 more)

### Community 208 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-9562`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1491 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `features/commands.ts`, `worker-runtime.ts`, `features/workflow.ts`, `marker-correction.ts`, `incidents/routes.ts`, `route-activation.ts`, `shared.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `security.ts`, `Agents`, `assignment.ts`, `advance-metadata-park.ts`, `knowledge/routes.ts`, `digest`, `github-context.ts`, `offices.ts`, `ref_node_path`, `work.ts`, `engine.ts`, `time-scope.ts`, `assignments.ts`, `.save`, `Offices`, `continue-ownership-read.ts`, `sanitize`, `GitHubDelivery`, `trial-comment.ts`, `contracts/stale-state.ts`, `agents.ts`, `weekly-rollup.ts`, `lesson-selection.ts`, `command`, `slack-mapping.ts`, `pilot-delivery.ts`, `follow-production.ts`, `ref_node_crypto`, `OfficeScene.tsx`, `project-bindings.ts`, `draft-provenance.ts`, `write-boundary.ts`, `session-bridge.ts`, `stopped-base-validation.ts`, `coordination-tick.ts`, `workKey`, `publish-pr.ts`, `superseded-wiki-pr.ts`, `resume-after-sign-in.ts`, `ticket-evidence.ts`, `holdReason`, `cec-reads.ts`, `jiraBinding`, `StageResult`, `identity-runtime.ts`, `blocker-followups.ts`, `controller-runtime.ts`, `dependency-bots/adopt.ts`, `pr-observation-graphql.ts`, `validate-stage.ts`, `OfficeSnapshot`, `brain-maintenance.ts`, `readable-jira-comment.ts`, `.transaction`, `daily-cto.ts`, `.emit`, `cec.ts`, `verifyRepairCandidate`, `GitHubOperations`, `enrollment-gate.ts`, `state-parts.ts`, `knowledge.ts`, `it-specialist.ts`, `provider-observation.ts`, `scheduled-work.ts`, `indeterminate`, `scheduler.ts`, `currentAssignment`, `run-accounting.ts`, `copy.ts`, `quota-governor.ts`, `office/config.ts`, `maintenance/maintenance.ts`, `retry-binding.ts`, `observe-github-merges.ts`, `push-credentials.ts`, `redactEvidence`, `Ticket`, `github-check-selection.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `Coordinator`, `marker-correction-task.ts`, `remove-candidate.ts`, `checkpoint-retry.ts`, `checkpoint-completion.ts`, `coordination.ts`, `restart-writer.ts`, `auto-adopt.ts`, `FeatureWorkflow`, `conversation-recovery.ts`, `github-delivery.ts`, `marker-adoption.ts`, `harnessEffect`, `correction-checks.ts`, `lesson-exposure.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `RFC-9562` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04520592020592021 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `verifyRepairCandidate`, `features/commands.ts`, `features/workflow.ts`, `GitHubOperations`, `enrollment-gate.ts`, `worker-runtime.ts`, `incidents/routes.ts`, `provider-observation.ts`, `bot-redo/request.ts`, `scheduler.ts`, `currentAssignment`, `run-model.ts`, `copy.ts`, `command-registry.ts`, `delivery-retry.ts`, `quota-governor.ts`, `IncidentLedger`, `security.ts`, `maintenance/maintenance.ts`, `Agents`, `jira-time.ts`, `knowledge/routes.ts`, `digest`, `github-context.ts`, `Ticket`, `ref_node_path`, `original-git.ts`, `accessibility-sources.ts`, `launch.mjs`, `engine.ts`, `admit-improvement.ts`, `.save`, `deploy-plan.ts`, `Coordinator`, `remove-candidate.ts`, `rate-limit-samples.ts`, `continue-ownership-read.ts`, `checkpoint-completion.ts`, `coordination.ts`, `sanitize`, `restart-writer.ts`, `fix-identity.ts`, `GitHubDelivery`, `agents.ts`, `FeatureWorkflow`, `weekly-rollup.ts`, `github-delivery.ts`, `advance`, `harnessEffect`, `pilot-delivery.ts`, `Store`, `deploy.ts`, `process.ts`, `service-health.ts`, `project-bindings.ts`, `write-boundary.ts`, `session-bridge.ts`, `coordination-tick.ts`, `workKey`, `publish-pr.ts`, `ticket-evidence.ts`, `holdReason`, `jiraBinding`, `StageResult`, `call-scope.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `validate-stage.ts`, `brain-maintenance.ts`, `readable-jira-comment.ts`, `deploy-command.ts`, `.emit`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06604324956165984 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `verifyRepairCandidate`, `worker-runtime.ts`, `release-marker-stop.ts`, `marker-correction.ts`, `cx`, `it-specialist.ts`, `scheduled-work.ts`, `outbox.ts`, `shared.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `currentAssignment`, `scheduler.ts`, `delivery-retry.ts`, `assignment.ts`, `retry-binding.ts`, `observe-github-merges.ts`, `digest`, `advance-metadata-park.ts`, `github-context.ts`, `ref_node_path`, `github-check-selection.ts`, `offices.ts`, `marker-correction-task.ts`, `remove-candidate.ts`, `MaintenanceRun`, `restart-writer.ts`, `GitHubDelivery`, `trial-comment.ts`, `marker-adoption.ts`, `harnessEffect`, `Store`, `ref_node_crypto`, `App.tsx`, `draft-provenance.ts`, `stopped-base-validation.ts`, `coordination-tick.ts`, `workKey`, `publish-pr.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `holdReason`, `StageResult`, `call-scope.ts`, `dependency-bots/adopt.ts`, `validate-stage.ts`, `OfficeSnapshot`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `features/workflow.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08881064162754304 - nodes in this community are weakly interconnected._