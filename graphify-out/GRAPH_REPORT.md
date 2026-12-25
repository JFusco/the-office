# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 1987 files · ~900,076 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 10953 nodes · 51730 edges · 210 communities (203 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1505 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d97b7c1e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- assignment-poll.ts
- officeTime
- DrawerTopic.tsx
- digest
- Agents
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- metadata-recheck-cards.ts
- model-launches/inventory.ts
- read-only-stop.ts
- App.tsx
- lesson-selection.ts
- tracking-issue.ts
- work.ts
- decide-review.ts
- restart-writer.ts
- retrospective-subject.ts
- Goals.tsx
- coordination-pump.ts
- unsent-time.ts
- reconcileGitHubWrite
- notifications.ts
- exercise.cjs
- checkedProjectKey
- setup-stop-cap.ts
- knowledge-snapshot.ts
- judge-resumes.ts
- .emit
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- shared.ts
- agents.ts
- ref_node_sqlite
- assignment-prompt.ts
- Ticket
- outbox.ts
- prompts/conversations.ts
- source-scan-archive.ts
- incidents.ts
- goal-reviews.ts
- ref_zod
- deploy-command.ts
- Offices
- harnessDelivers
- stopped-record.ts
- it-specialist.ts
- windowFor
- intent.ts
- pr-observation-graphql.ts
- .transaction
- ticket-evidence.ts
- failed-native-archive.ts
- github-delivery.ts
- worker-runtime.ts
- conversations/conversations.ts
- retired-completion.ts
- .getEffect
- coordination.ts
- JiraIssuePublisher
- jiraBinding
- OfficeScene.tsx
- Coordinator
- ITDeskBlockers.tsx
- authorize.ts
- DeploymentFence
- action-facts.ts
- scan.ts
- GitHubDelivery
- credential-spans.ts
- push-destination.ts
- state-parts.ts
- track-alerts.ts
- MapView.tsx
- investigations/ledger.ts
- Outbox.tsx
- control-store.ts
- write-boundary.ts
- board-preflight.ts
- delivery-retry.ts
- original-git.ts
- recovery-read-scope.ts
- retire-bot-closed-pr.ts
- request.ts
- trial-pr-edit.ts
- poll-timings.ts
- npm-inventory.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- SessionBridge
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- transport.ts
- pr-observation-graphql.ts
- marker-correction.ts
- wiki-check.ts
- owner-merged-stopped.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- RecoveryReadEvidence
- excerpts.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- features/commands.ts
- owned-artifact.ts
- cost-totals.ts
- connectWith
- sign-in-unpark.ts
- accounted-write.ts
- currentAssignment
- workflow-audit/audit.ts
- writer-admission.ts
- MaintenanceRun
- salvage-worktree.ts
- incidents/routes.ts
- initiative.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- incident-command.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- common.cjs
- projects.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- pnpm-age-violation.ts
- http/commands.ts
- dependencies.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- verify-retirement.ts
- cms-handoff/capture.ts
- security.ts
- unit-test-scope.mjs
- session-scope.ts
- recorded-gh-command.ts
- source-comparison-packet.ts
- validate_wiki_pr_body.cjs
- claude-session-inventory.ts
- reuse-quality.mjs
- pr-conversation-comment.ts
- accessibility-sources.ts
- accept-stage-result.ts
- history-budget.ts
- jira-attempts.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- delivery-ownership.ts
- legacy-repair-binding.ts
- ref_node_child_process
- engine.ts
- Store
- repair.ts
- local-config.ts
- JiraWorklogTransport
- spawn-command.ts
- redactEvidence
- daily-cto.ts
- ref_node_fs
- telemetry/report.ts
- validate_pr_body.cjs
- records.ts
- project-policy.ts
- detail-html.cjs
- compare-handoffs.ts
- resolve-recipient.ts
- serve-graph.cjs
- scheduler.ts
- resume-control.ts
- authorization.ts
- index.ts
- command-registry.ts
- timed-statements.ts
- interrupted-work-recovery.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- ref_node_crypto
- EffectIntent
- cms-handoff/selection.ts
- controller-runtime.ts
- restoreInPlace
- holdReason
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 463 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 249 edges
5. `command()` - 216 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (210 total, 7 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (54): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+46 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (35): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+27 more)

### Community 2 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (62): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings, pinCourier (+54 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (128): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+120 more)

### Community 4 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (58): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+50 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (146): checkCompetingCheckout(), assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+138 more)

### Community 6 - "Agents"
Cohesion: 0.11
Nodes (13): ConversationResultSchema, followupReadOnly(), slackVerifyPrompt(), coherentSendReceipt(), Receipt, SlackMessages, canFileGithubIssue(), followupAction() (+5 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (99): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+91 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (107): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction(), learningDigest(), captureLearning() (+99 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.05
Nodes (67): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, brainMaintenance(), PUBLICATION_EVIDENCE, curateLesson(), Curation (+59 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (73): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark() (+65 more)

### Community 12 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (80): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation() (+72 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (64): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+56 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (66): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+58 more)

### Community 16 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (83): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody() (+75 more)

### Community 17 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (94): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+86 more)

### Community 19 - "restart-writer.ts"
Cohesion: 0.15
Nodes (22): writerRestartInstruction(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter(), stoppedWriterRun() (+14 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (55): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+47 more)

### Community 21 - "Goals.tsx"
Cohesion: 0.12
Nodes (23): SendMessage, CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+15 more)

### Community 22 - "coordination-pump.ts"
Cohesion: 0.19
Nodes (20): dependencyCompletionKey(), BrainFollowup, reconcileContinuations(), pruneCompletedReads(), pruneStoredReads(), READ_OPERATIONS, RETAINED_PER_ACTION, pump() (+12 more)

### Community 23 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 24 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (102): refreshBacklogPromotionOutbox(), originalBoardWrite(), settleOriginalBoard(), hasStatusWriteReceipt(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog() (+94 more)

### Community 25 - "notifications.ts"
Cohesion: 0.10
Nodes (22): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+14 more)

### Community 26 - "exercise.cjs"
Cohesion: 0.08
Nodes (13): assert, { execFileSync }, exercise(), assert, { connect }, { readFileSync }, socket, { spawnSync } (+5 more)

### Community 27 - "checkedProjectKey"
Cohesion: 0.21
Nodes (18): assessLessonGap(), assessment, sentence, checkExistingWork(), read(), verifyCitation(), approvedGap(), coverageGuidance() (+10 more)

### Community 28 - "setup-stop-cap.ts"
Cohesion: 0.12
Nodes (24): plainWords(), tidy(), devUpdate(), HEADLINE, parksInJira(), readbackDispatchGuidance(), OUTCOME, qaComment() (+16 more)

### Community 29 - "knowledge-snapshot.ts"
Cohesion: 0.06
Nodes (47): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+39 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (45): absent(), IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names() (+37 more)

### Community 31 - ".emit"
Cohesion: 0.08
Nodes (51): resumeParked(), OPERATOR_LOGIN, ticketNumber(), costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId() (+43 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (61): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), writeDurableIfAbsent() (+53 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (74): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), controllerOf() (+66 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (72): restartStoppedWriters(), unchangedSinceAccepted(), live(), retirementHold(), settledWrites(), canonical(), assessResumes(), Standing (+64 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (59): discoveredAuthor(), writerRefused(), writerSuccessor(), proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+51 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (96): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson() (+88 more)

### Community 37 - "shared.ts"
Cohesion: 0.03
Nodes (127): ctoInputIdentityMatches(), ctoInputRecovered(), outputs, cleanupDeliveryScratch(), actionInventory(), NativeAction, passiveEvents, passiveItems (+119 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (96): jiraChatPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema (+88 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (57): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+49 more)

### Community 40 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (21): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+13 more)

### Community 41 - "Ticket"
Cohesion: 0.06
Nodes (73): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+65 more)

### Community 42 - "outbox.ts"
Cohesion: 0.09
Nodes (37): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved(), projectOutbox() (+29 more)

### Community 43 - "prompts/conversations.ts"
Cohesion: 0.13
Nodes (17): ctoChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+9 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (12): CaptureRecipient, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse, events (+4 more)

### Community 45 - "incidents.ts"
Cohesion: 0.07
Nodes (59): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId() (+51 more)

### Community 46 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (19): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+11 more)

### Community 47 - "ref_zod"
Cohesion: 0.13
Nodes (18): Fetch, NpmPublication, statementSchema, attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES (+10 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.19
Nodes (19): readControllerPin(), writeControllerPin(), deployCommand(), DeployCommandOptions, report(), status(), deployPaths(), DeployStop (+11 more)

### Community 49 - "Offices"
Cohesion: 0.11
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "harnessDelivers"
Cohesion: 0.06
Nodes (69): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), file, run, runs, safeComparison() (+61 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.08
Nodes (54): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+46 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.13
Nodes (24): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+16 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "intent.ts"
Cohesion: 0.07
Nodes (45): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+37 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - ".transaction"
Cohesion: 0.08
Nodes (53): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot(), readEvidence() (+45 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (53): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), address, github (+45 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (42): projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase() (+34 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.03
Nodes (127): BasePreflightBoardRetry, scratchInstructions(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), resumeProviderReviews() (+119 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (69): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), prepareExposure(), assertBriefingScope(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+61 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (58): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+50 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.11
Nodes (22): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+14 more)

### Community 63 - ".getEffect"
Cohesion: 0.05
Nodes (130): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+122 more)

### Community 64 - "coordination.ts"
Cohesion: 0.17
Nodes (18): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation(), checkpointWindow() (+10 more)

### Community 65 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 66 - "jiraBinding"
Cohesion: 0.07
Nodes (77): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+69 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 68 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+9 more)

### Community 70 - "authorize.ts"
Cohesion: 0.07
Nodes (52): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+44 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 72 - "action-facts.ts"
Cohesion: 0.16
Nodes (20): clearPlanningOwner(), planningRejection(), rejectedDecision(), ActionFact, ActionStores, currentContract(), Finding, finding() (+12 more)

### Community 73 - "scan.ts"
Cohesion: 0.17
Nodes (19): Checks, ChecksForHead, labels, Observation, terminal, incident, Incident, alternatingIndex() (+11 more)

### Community 74 - "GitHubDelivery"
Cohesion: 0.05
Nodes (75): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), identity, input, publishedConflict() (+67 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 77 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 78 - "track-alerts.ts"
Cohesion: 0.20
Nodes (16): observeCoveredAlert(), fixedPrewriter(), ALERT_SCAN_INTERVAL_MS, alertScanDue(), recordAlertScan(), scanned, ALERT_GRACE_MS, DependabotAlert (+8 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.06
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+53 more)

### Community 80 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (62): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence() (+54 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.07
Nodes (43): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+35 more)

### Community 82 - "control-store.ts"
Cohesion: 0.18
Nodes (9): DATA, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 83 - "write-boundary.ts"
Cohesion: 0.03
Nodes (127): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+119 more)

### Community 84 - "board-preflight.ts"
Cohesion: 0.08
Nodes (71): unreplayableQuotaWriter(), requeueSpentPreflight(), hasOrdinaryLaneWrite(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission() (+63 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (52): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+44 more)

### Community 86 - "original-git.ts"
Cohesion: 0.07
Nodes (62): Classification, ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, Git (+54 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+33 more)

### Community 88 - "retire-bot-closed-pr.ts"
Cohesion: 0.24
Nodes (12): deliveryHumanHeld(), pinCourierAccount(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), botAccount(), LABEL, readBotClosure(), retirable() (+4 more)

### Community 89 - "request.ts"
Cohesion: 0.10
Nodes (57): MISSING_NATIVE_LINK, AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge() (+49 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (119): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+111 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 92 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (65): Admission, admit(), admissionBlocker(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait(), boundDashboard() (+57 more)

### Community 94 - "service-health.ts"
Cohesion: 0.06
Nodes (43): unsettledAlert(), args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay (+35 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (71): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff() (+63 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 97 - "SessionBridge"
Cohesion: 0.22
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 98 - "time-scope.ts"
Cohesion: 0.22
Nodes (19): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), scopeSelector(), measureHours(), midnight(), TicketDay, ticketDayTotals(), captureTime() (+11 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (33): recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+25 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "transport.ts"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+33 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (58): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+50 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.08
Nodes (61): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+53 more)

### Community 104 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 105 - "owner-merged-stopped.ts"
Cohesion: 0.19
Nodes (18): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), settle(), settleOwnerMergedStopped() (+10 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.29
Nodes (14): slash(), collect(), add(), frontmatterTarget(), fs, kind(), normalizeWikiRoot(), path (+6 more)

### Community 111 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, substantive(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (54): assessOriginal(), privatePath(), coveredAuthority(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace() (+46 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+15 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "features/commands.ts"
Cohesion: 0.22
Nodes (28): commandFeature(), reviewQuestions(), automaticIntakeWait(), POLICY_VERSION, draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture() (+20 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (20): acceptedCheckpointResult(), maximumSealedCapture, payload, readPrivateKey(), recipientFingerprint(), sealed, origin, BoundedBytes (+12 more)

### Community 123 - "cost-totals.ts"
Cohesion: 0.29
Nodes (9): isModelWork(), isTicketModelWork(), ScopePolicy, awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts() (+1 more)

### Community 124 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 126 - "accounted-write.ts"
Cohesion: 0.50
Nodes (6): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), checkboxArgs(), renovateControl()

### Community 127 - "currentAssignment"
Cohesion: 0.05
Nodes (83): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+75 more)

### Community 128 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "writer-admission.ts"
Cohesion: 0.18
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+20 more)

### Community 130 - "MaintenanceRun"
Cohesion: 0.06
Nodes (61): currentOutbox(), vendorRetrospective(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair (+53 more)

### Community 131 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 132 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (95): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss() (+87 more)

### Community 133 - "initiative.ts"
Cohesion: 0.12
Nodes (36): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+28 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 137 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (49): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+41 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 140 - "common.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 141 - "projects.ts"
Cohesion: 0.05
Nodes (73): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, archiveOldReports(), RETAINED_REPORTS (+65 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.05
Nodes (63): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+55 more)

### Community 144 - "it-request.ts"
Cohesion: 0.14
Nodes (38): pumpIT(), queuedITMessage(), priorConversationResolution(), itChatPrompt(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), send() (+30 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "http/commands.ts"
Cohesion: 0.04
Nodes (107): recoverCTOInput(), readBoundResult(), inspect(), clearOwnership(), quotaRestartDecision(), assertQuotaEffectsSettled(), inheritedOverrides, inspectionEnv (+99 more)

### Community 147 - "dependencies.ts"
Cohesion: 0.16
Nodes (29): intakeControls(), compatible(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet() (+21 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+27 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (34): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+26 more)

### Community 151 - "verify-retirement.ts"
Cohesion: 0.09
Nodes (35): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assessmentDomain, assessmentSubject(), hash, payload (+27 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 153 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 154 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 155 - "session-scope.ts"
Cohesion: 0.19
Nodes (16): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+12 more)

### Community 157 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 158 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 161 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 162 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (39): diagnosticProof(), recoverDiscovery(), GitHubOperations, captureMaintenanceStep(), actionable(), affectedScopes, assignedAsExpected(), closingPull() (+31 more)

### Community 163 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (217): currentBoundWorker(), readBoundRecovery(), reviewedImplementer(), AlertContext, findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+209 more)

### Community 164 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

### Community 165 - "jira-attempts.ts"
Cohesion: 0.14
Nodes (18): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+10 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 169 - "legacy-repair-binding.ts"
Cohesion: 0.50
Nodes (3): commit, LegacyRepairBinding, path

### Community 170 - "ref_node_child_process"
Cohesion: 0.09
Nodes (27): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+19 more)

### Community 172 - "engine.ts"
Cohesion: 0.06
Nodes (36): noQuotaHold, ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+28 more)

### Community 173 - "Store"
Cohesion: 0.04
Nodes (68): reconcileNoticeConfirmations(), ConversationRetry, comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), NOT_AT_TARGET, readBackSavedDraftUpdates(), publicationClosingQuery (+60 more)

### Community 175 - "repair.ts"
Cohesion: 0.08
Nodes (58): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+50 more)

### Community 176 - "local-config.ts"
Cohesion: 0.08
Nodes (41): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+33 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.07
Nodes (37): NOTIFY_HELPER, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure() (+29 more)

### Community 180 - "redactEvidence"
Cohesion: 0.06
Nodes (74): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+66 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.10
Nodes (19): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+11 more)

### Community 183 - "ref_node_fs"
Cohesion: 0.08
Nodes (57): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+49 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "records.ts"
Cohesion: 0.16
Nodes (27): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+19 more)

### Community 189 - "project-policy.ts"
Cohesion: 0.07
Nodes (49): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+41 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.12
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 196 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 199 - "authorization.ts"
Cohesion: 0.18
Nodes (25): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), assertCandidateScope() (+17 more)

### Community 200 - "index.ts"
Cohesion: 0.05
Nodes (56): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+48 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 203 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 217 - "ref_node_crypto"
Cohesion: 0.26
Nodes (10): packedConsumerPnpmRepair(), sha256(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+2 more)

### Community 219 - "EffectIntent"
Cohesion: 0.06
Nodes (57): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+49 more)

### Community 223 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 225 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, file, project, root, projectData(), StoreDatabase, controllerEffects() (+10 more)

### Community 227 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 228 - "holdReason"
Cohesion: 0.03
Nodes (198): deliveryIntakeBlocker(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+190 more)

### Community 229 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `assignment-poll.ts`, `digest`, `Agents`, `blocker-followups.ts`, `run-retrospective.ts`, `knowledge.ts`, `metadata-recheck-cards.ts`, `read-only-stop.ts`, `lesson-selection.ts`, `tracking-issue.ts`, `decide-review.ts`, `restart-writer.ts`, `retrospective-subject.ts`, `coordination-pump.ts`, `unsent-time.ts`, `reconcileGitHubWrite`, `notifications.ts`, `checkedProjectKey`, `knowledge-snapshot.ts`, `judge-resumes.ts`, `.emit`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `shared.ts`, `agents.ts`, `ref_node_sqlite`, `assignment-prompt.ts`, `Ticket`, `outbox.ts`, `prompts/conversations.ts`, `incidents.ts`, `goal-reviews.ts`, `Offices`, `harnessDelivers`, `it-specialist.ts`, `intent.ts`, `.transaction`, `ticket-evidence.ts`, `failed-native-archive.ts`, `github-delivery.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `retired-completion.ts`, `.getEffect`, `coordination.ts`, `jiraBinding`, `ITDeskBlockers.tsx`, `authorize.ts`, `action-facts.ts`, `GitHubDelivery`, `state-parts.ts`, `track-alerts.ts`, `investigations/ledger.ts`, `control-store.ts`, `write-boundary.ts`, `board-preflight.ts`, `delivery-retry.ts`, `original-git.ts`, `retire-bot-closed-pr.ts`, `request.ts`, `trial-pr-edit.ts`, `scheduled-captures.ts`, `service-health.ts`, `source-review-evidence.ts`, `SessionBridge`, `time-scope.ts`, `remove-candidate.ts`, `transport.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `owner-merged-stopped.ts`, `observe-github-merges.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `features/commands.ts`, `owned-artifact.ts`, `sign-in-unpark.ts`, `accounted-write.ts`, `currentAssignment`, `writer-admission.ts`, `MaintenanceRun`, `incidents/routes.ts`, `initiative.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `projects.ts`, `run-accounting.ts`, `it-request.ts`, `http/commands.ts`, `dependencies.ts`, `readiness/failed-check-diagnosis.ts`, `verify-retirement.ts`, `cms-handoff/capture.ts`, `source-comparison-packet.ts`, `pr-conversation-comment.ts`, `accessibility-sources.ts`, `accept-stage-result.ts`, `jira-attempts.ts`, `engine.ts`, `spawn-command.ts`, `redactEvidence`, `telemetry/report.ts`, `records.ts`, `project-policy.ts`, `scheduler.ts`, `resume-control.ts`, `authorization.ts`, `index.ts`, `interrupted-work-recovery.ts`, `ref_node_crypto`, `EffectIntent`, `controller-runtime.ts`, `holdReason`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0673076923076923 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `writer-admission.ts`, `assignment-poll.ts`, `MaintenanceRun`, `officeTime`, `digest`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `tracking-issue.ts`, `decide-review.ts`, `restart-writer.ts`, `http/commands.ts`, `dependencies.ts`, `readiness/failed-check-diagnosis.ts`, `verify-retirement.ts`, `reconcileGitHubWrite`, `retrospective-subject.ts`, `coordination-pump.ts`, `resume-arrivals.ts`, `accept-stage-result.ts`, `observed.ts`, `agents.ts`, `outbox.ts`, `Store`, `incidents.ts`, `harnessDelivers`, `it-specialist.ts`, `github-delivery.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `.getEffect`, `scheduler.ts`, `authorization.ts`, `action-facts.ts`, `scan.ts`, `GitHubDelivery`, `interrupted-work-recovery.ts`, `track-alerts.ts`, `board-preflight.ts`, `delivery-retry.ts`, `original-git.ts`, `recovery-read-scope.ts`, `retire-bot-closed-pr.ts`, `request.ts`, `trial-pr-edit.ts`, `EffectIntent`, `scheduled-captures.ts`, `service-health.ts`, `remove-candidate.ts`, `holdReason`, `transport.ts`, `marker-correction.ts`, `owner-merged-stopped.ts`, `observe-github-merges.ts`, `call-scope.ts`, `covered-alert/observe.ts`, `sign-in-unpark.ts`, `accounted-write.ts`, `currentAssignment`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.113107822410148 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `assignment-poll.ts`, `salvage-worktree.ts`, `incidents/routes.ts`, `digest`, `initiative.ts`, `MaintenanceRun`, `knowledge.ts`, `maintenance/maintenance.ts`, `projects.ts`, `tracking-issue.ts`, `http/commands.ts`, `dependencies.ts`, `verify-retirement.ts`, `cms-handoff/capture.ts`, `notifications.ts`, `checkedProjectKey`, `knowledge-snapshot.ts`, `.emit`, `pr-conversation-comment.ts`, `accessibility-sources.ts`, `accept-stage-result.ts`, `admit-improvement.ts`, `shared.ts`, `agents.ts`, `observed.ts`, `ref_node_sqlite`, `Ticket`, `deploy.ts`, `prompts/conversations.ts`, `source-scan-archive.ts`, `engine.ts`, `deploy-command.ts`, `redactEvidence`, `intent.ts`, `ref_node_fs`, `.transaction`, `ticket-evidence.ts`, `failed-native-archive.ts`, `github-delivery.ts`, `worker-runtime.ts`, `project-policy.ts`, `retired-completion.ts`, `.getEffect`, `coordination.ts`, `jiraBinding`, `resume-control.ts`, `authorize.ts`, `authorization.ts`, `index.ts`, `command-registry.ts`, `GitHubDelivery`, `write-boundary.ts`, `original-git.ts`, `EffectIntent`, `service-health.ts`, `source-review-evidence.ts`, `controller-runtime.ts`, `remove-candidate.ts`, `holdReason`, `marker-correction.ts`, `wiki-check.ts`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `connectWith`, `currentAssignment`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `assignment-poll.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05030525030525031 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05757575757575758 - nodes in this community are weakly interconnected._