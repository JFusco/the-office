# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 1977 files · ~897,208 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10894 nodes · 51634 edges · 231 communities (220 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1504 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f77a91c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- assignment-poll.ts
- officeTime
- bot-redo/reconcile.ts
- digest
- github.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- matchingOwner
- FeatureWorkspace.tsx
- read-only-stop.ts
- App.tsx
- worker-runtime.ts
- tracking-issue.ts
- work.ts
- decide-review.ts
- trial-pr-edit.ts
- retrospective-subject.ts
- DailyCTO.tsx
- coordination-pump.ts
- time-ledger.ts
- linked-pickup.ts
- notifications.ts
- readable-jira-comment.ts
- TicketJob
- setup-stop-cap.ts
- knowledge-snapshot.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- file-lesson-issue.ts
- observed.ts
- WorkTime
- agents.ts
- ref_node_sqlite
- assignment-prompt.ts
- ticket-stage-runner.ts
- outbox.ts
- jira-stage.ts
- source-scan-archive.ts
- incidents.ts
- qa/assignment.ts
- quota-writer-attribution.ts
- deploy-command.ts
- offices.ts
- queue-repairs.ts
- stopped-record.ts
- it-specialist.ts
- windowFor
- intent.ts
- pr-observation-graphql.ts
- config.ts
- jira-azure/issue-publication.ts
- failed-native-archive.ts
- github-context.ts
- CommandFailure
- conversations/conversations.ts
- retired-completion.ts
- .getEffect
- local-config.ts
- JiraIssuePublisher
- jiraBinding
- OfficeScene.tsx
- coordination.ts
- ITDeskBlockers.tsx
- features/workflow.ts
- DeploymentFence
- action-facts.ts
- scan.ts
- restart-writer.ts
- credential-spans.ts
- push-credentials.ts
- Ticket
- project-graphql.ts
- MapView.tsx
- run.ts
- Outbox.tsx
- http/commands.ts
- app-config.ts
- ref_node_util
- delivery-retry.ts
- original-git.ts
- recovery-read-scope.ts
- rate-limit-samples.ts
- bot-redo/ledger.ts
- trial-comment.ts
- poll-timings.ts
- npm-inventory.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- knowledge.ts
- time-scope.ts
- store/effects.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- marker-correction.ts
- eligibility.ts
- workKey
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
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- features/commands.ts
- readBoundedNoFollowSync
- route-activation.ts
- admit-improvement.ts
- resume-after-sign-in.ts
- projectPolicy
- shared.ts
- audit.ts
- writer-admission.ts
- MaintenanceRun
- projects.ts
- process.ts
- turn.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- run-accounting.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- project-bindings.ts
- retired-links.cjs
- telemetry.ts
- it-request.ts
- pnpm-age-violation.ts
- harnessDelivers
- pilot-delivery.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- covered-alert/observe.ts
- cms-handoff/capture.ts
- security.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- source-comparison-packet.ts
- ref_node_child_process
- claude-session-inventory.ts
- local-history.ts
- request.ts
- Store
- handsOff
- history-budget.ts
- jira-attempts.ts
- reconcile-merges.cjs
- record-push.ts
- continue-ownership-read.ts
- replay.ts
- publish-refresh.cjs
- recover-read-only.ts
- Engine
- read-command.ts
- lifecycle/contract.ts
- repair.ts
- project-binding-blocks.ts
- JiraWorklogTransport
- spawn-command.ts
- installation-token.ts
- incidents/routes.ts
- daily-cto.ts
- features/publication.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- pr-observation-query.ts
- release-marker-policy.ts
- cms-handoff/ledger.ts
- detail-html.cjs
- compare-handoffs.ts
- resolve-recipient.ts
- serve-graph.cjs
- .emit
- proof-comment.ts
- SessionBridge
- contracts/write-identity.ts
- initiative/candidate.ts
- authorization.ts
- index.ts
- CommandRegistry
- control-store.ts
- interrupted-work-recovery.ts
- marker-interruption.ts
- owned-artifact.ts
- package-impact.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- lesson-digest.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- sealed-source-capture.ts
- packed-consumer-pnpm.ts
- LessonReviewState.tsx
- vendor-issue.ts
- shipped-paths.ts
- merge-ceiling.ts
- seeded-office-lessons.ts
- cms-handoff/selection.ts
- hours-history.ts
- server/cli.ts
- quota/routes.ts
- restoreInPlace
- ref_node_path
- wait-idle.ts
- assignment-transition.ts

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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (231 total, 11 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+34 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+29 more)

### Community 2 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (76): requeueSpentPreflight(), initialBacklog(), initialManualStart(), ProjectProgress, maintenanceCandidate(), removeCandidate(), cleanupDue(), retryCandidateCleanup() (+68 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (98): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+90 more)

### Community 4 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (134): runHarnessStage(), assertParkDecision(), assertParkLocal(), assertMetadataRecheckCardsCurrent(), verifyPublishedMetadataComment(), recoverMetadataPark(), assertDescriptionScope(), Binding (+126 more)

### Community 6 - "github.ts"
Cohesion: 0.13
Nodes (18): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaHold (+10 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.05
Nodes (94): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+86 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (82): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, LinkedFeatures(), Briefing(), EmployeeJournal(), MemoryRow() (+74 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (108): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+100 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (33): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+25 more)

### Community 11 - "matchingOwner"
Cohesion: 0.08
Nodes (72): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark() (+64 more)

### Community 12 - "FeatureWorkspace.tsx"
Cohesion: 0.07
Nodes (45): ChatMarkdown(), ChatMarkdown, MessageText(), FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+37 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+25 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (70): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+62 more)

### Community 15 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (89): candidateWorkspaceEnvironment(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+81 more)

### Community 16 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (87): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), deliveryHumanHeld(), readBackOrThrow(), AlertIssue (+79 more)

### Community 17 - "work.ts"
Cohesion: 0.07
Nodes (41): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+33 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+92 more)

### Community 19 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (36): PIN_COURIER_PR_QUERY, bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState() (+28 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (50): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+42 more)

### Community 21 - "DailyCTO.tsx"
Cohesion: 0.17
Nodes (16): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), InlineText() (+8 more)

### Community 22 - "coordination-pump.ts"
Cohesion: 0.17
Nodes (21): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), observePrerequisites(), BrainFollowup, reconcileContinuations(), pruneCompletedReads(), pruneStoredReads() (+13 more)

### Community 23 - "time-ledger.ts"
Cohesion: 0.16
Nodes (18): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, dueReadback() (+10 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (84): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+76 more)

### Community 25 - "notifications.ts"
Cohesion: 0.09
Nodes (29): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+21 more)

### Community 26 - "readable-jira-comment.ts"
Cohesion: 0.12
Nodes (28): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+20 more)

### Community 27 - "TicketJob"
Cohesion: 0.03
Nodes (158): BasePreflightBoardRetry, currentBoundWorker(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+150 more)

### Community 28 - "setup-stop-cap.ts"
Cohesion: 0.11
Nodes (30): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops() (+22 more)

### Community 29 - "knowledge-snapshot.ts"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+24 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (53): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+45 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): record(), INVENTORY_FILE, writeDurableIfAbsent(), recoveryFile(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (89): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+81 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.11
Nodes (65): coveredAuthority(), deliveryAdmission(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+57 more)

### Community 35 - "file-lesson-issue.ts"
Cohesion: 0.06
Nodes (75): writerRefused(), writerSuccessor(), proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap() (+67 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (102): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt() (+94 more)

### Community 37 - "WorkTime"
Cohesion: 0.06
Nodes (41): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, ClaimStore, originalClaims(), originalWriterPull() (+33 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (53): ConversationResultSchema, followupReadOnly(), itChatPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, canFileGithubIssue(), implementationWorkerContext() (+45 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.05
Nodes (83): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+75 more)

### Community 40 - "assignment-prompt.ts"
Cohesion: 0.16
Nodes (16): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+8 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (58): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+50 more)

### Community 42 - "outbox.ts"
Cohesion: 0.06
Nodes (52): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+44 more)

### Community 43 - "jira-stage.ts"
Cohesion: 0.06
Nodes (60): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+52 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (12): CaptureRecipient, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse, events (+4 more)

### Community 45 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FLAGS, incidentCommand() (+47 more)

### Community 46 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (31): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), isQAStage() (+23 more)

### Community 47 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+15 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.12
Nodes (26): readControllerPin(), controllerOf(), deployCommand(), report(), status(), exclusively(), unfinishedDeployments(), acquireDeployLock() (+18 more)

### Community 49 - "offices.ts"
Cohesion: 0.09
Nodes (11): QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS, InFlightOperations (+3 more)

### Community 50 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (71): readQuotaCandidate(), CheckoutMismatch, cleanupDeliveryScratch(), removeAdoptedClone(), namedRepairIds(), assertDeliveryMayMutate(), assertMayMutate(), decisionMarker() (+63 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+60 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.09
Nodes (33): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture() (+25 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "intent.ts"
Cohesion: 0.12
Nodes (22): nativeGitRead(), savedImplementation(), ContinuationIO, continueImplementation(), nativeIO, absent(), candidateParent(), copySavedImplementation() (+14 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "config.ts"
Cohesion: 0.10
Nodes (44): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), planningContext(), DELAYS, MAX_EXECUTIONS (+36 more)

### Community 57 - "jira-azure/issue-publication.ts"
Cohesion: 0.06
Nodes (57): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+49 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (45): harperRequests(), dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative() (+37 more)

### Community 59 - "github-context.ts"
Cohesion: 0.07
Nodes (61): resumeProviderReviews(), observe(), checkJobAgreement(), isKnownCheckStatus(), checksFailed(), checksPassed(), checksPending(), checksReadAgain() (+53 more)

### Community 60 - "CommandFailure"
Cohesion: 0.11
Nodes (23): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+15 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (49): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+41 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.12
Nodes (22): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion (+14 more)

### Community 63 - ".getEffect"
Cohesion: 0.06
Nodes (103): recheckBasePreflight(), hasLaneEffect(), readBackLegacyLane(), Route, Lane, laneName(), MOVABLE, movableLane() (+95 more)

### Community 64 - "local-config.ts"
Cohesion: 0.21
Nodes (17): AlertContext, assertFeaturePlanningConfig(), FeaturePlanningBindings, goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys() (+9 more)

### Community 65 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (8): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 66 - "jiraBinding"
Cohesion: 0.09
Nodes (62): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+54 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "coordination.ts"
Cohesion: 0.05
Nodes (24): savePickup(), withGitHubSource(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy (+16 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.25
Nodes (13): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+5 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+42 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "action-facts.ts"
Cohesion: 0.09
Nodes (44): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), adoptedQuotaWriter(), incompleteDeliveryWriters(), originalAlertClaimRows(), DependencyStores, clearPlanningOwner() (+36 more)

### Community 73 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 74 - "restart-writer.ts"
Cohesion: 0.08
Nodes (52): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+44 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "push-credentials.ts"
Cohesion: 0.19
Nodes (14): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+6 more)

### Community 77 - "Ticket"
Cohesion: 0.10
Nodes (27): carriedNotRepeated(), changeScopeNote(), Scoped, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+19 more)

### Community 78 - "project-graphql.ts"
Cohesion: 0.06
Nodes (79): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+71 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.04
Nodes (81): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace(), KnowledgeMotion (+73 more)

### Community 80 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.06
Nodes (63): checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, isLessonDecision(), outboxStop() (+55 more)

### Community 82 - "http/commands.ts"
Cohesion: 0.12
Nodes (26): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+18 more)

### Community 83 - "app-config.ts"
Cohesion: 0.10
Nodes (32): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+24 more)

### Community 84 - "ref_node_util"
Cohesion: 0.07
Nodes (67): hasOrdinaryLaneWrite(), GitHubDelivery, restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId() (+59 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (26): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+18 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (44): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+36 more)

### Community 88 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (27): GraphqlAnswer, graphqlAnswer(), responseBody(), AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+19 more)

### Community 89 - "bot-redo/ledger.ts"
Cohesion: 0.19
Nodes (27): observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), merge(), harnessMayMerge() (+19 more)

### Community 90 - "trial-comment.ts"
Cohesion: 0.08
Nodes (45): CommentReceipt, ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision (+37 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+36 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (71): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff() (+63 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+32 more)

### Community 97 - "knowledge.ts"
Cohesion: 0.06
Nodes (53): learningMetrics(), learningSignals(), Binding, LookupJournal, recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation() (+45 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "store/effects.ts"
Cohesion: 0.10
Nodes (29): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+21 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (42): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+34 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.08
Nodes (64): Classification, classifyMarkedCommits(), readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts() (+56 more)

### Community 104 - "eligibility.ts"
Cohesion: 0.10
Nodes (30): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), deliveryNextStage(), casePacket() (+22 more)

### Community 105 - "workKey"
Cohesion: 0.11
Nodes (30): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+22 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (49): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+41 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.12
Nodes (34): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+26 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "features/commands.ts"
Cohesion: 0.22
Nodes (28): commandFeature(), reviewQuestions(), automaticIntakeWait(), POLICY_VERSION, draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture() (+20 more)

### Community 122 - "readBoundedNoFollowSync"
Cohesion: 0.20
Nodes (15): savedStageCompletion(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+7 more)

### Community 123 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), admitBound(), appHistory(), bindingMatches(), configuredBinding() (+23 more)

### Community 124 - "admit-improvement.ts"
Cohesion: 0.14
Nodes (26): initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), knownImprovement() (+18 more)

### Community 125 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 126 - "projectPolicy"
Cohesion: 0.09
Nodes (27): file, run, runs, safeComparison(), sha, time, publisherReviewEvidence(), ReviewStart (+19 more)

### Community 127 - "shared.ts"
Cohesion: 0.05
Nodes (67): pendingQuotaBaseRecovery(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+59 more)

### Community 128 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 129 - "writer-admission.ts"
Cohesion: 0.19
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+20 more)

### Community 130 - "MaintenanceRun"
Cohesion: 0.07
Nodes (59): ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+51 more)

### Community 131 - "projects.ts"
Cohesion: 0.07
Nodes (33): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, ITSpecialist, LEGACY_JIRA_CONNECTION (+25 more)

### Community 132 - "process.ts"
Cohesion: 0.05
Nodes (92): boundGitHubRunner(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+84 more)

### Community 133 - "turn.ts"
Cohesion: 0.17
Nodes (25): gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish() (+17 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+30 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 137 - "run-accounting.ts"
Cohesion: 0.13
Nodes (24): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting() (+16 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (45): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+37 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (15): priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "project-bindings.ts"
Cohesion: 0.06
Nodes (57): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+49 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "harnessDelivers"
Cohesion: 0.04
Nodes (120): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+112 more)

### Community 147 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (37): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+29 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (34): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+26 more)

### Community 151 - "covered-alert/observe.ts"
Cohesion: 0.18
Nodes (23): [id, job, ...extra], project, matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers() (+15 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 153 - "security.ts"
Cohesion: 0.15
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 154 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 158 - "ref_node_child_process"
Cohesion: 0.10
Nodes (19): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+11 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "local-history.ts"
Cohesion: 0.12
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 161 - "request.ts"
Cohesion: 0.16
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 162 - "Store"
Cohesion: 0.04
Nodes (96): ConversationRetry, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), account, answer, Binding (+88 more)

### Community 163 - "handsOff"
Cohesion: 0.06
Nodes (100): recoverCompletedQuota(), reviewedImplementer(), handsOff(), needsDecision(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction() (+92 more)

### Community 164 - "history-budget.ts"
Cohesion: 0.19
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute

### Community 165 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 168 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 169 - "replay.ts"
Cohesion: 0.11
Nodes (23): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+15 more)

### Community 170 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 172 - "Engine"
Cohesion: 0.08
Nodes (5): FeatureReviewRunner, FeatureWorkflow, ResumeProject, AzureMonitor, Engine

### Community 173 - "read-command.ts"
Cohesion: 0.14
Nodes (20): NOT_AT_TARGET, cardStatusFrom(), readBackSavedDraftUpdates(), publicationClosingQuery, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+12 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.22
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 175 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 176 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.13
Nodes (21): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+13 more)

### Community 179 - "installation-token.ts"
Cohesion: 0.15
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (72): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+64 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.05
Nodes (54): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+46 more)

### Community 182 - "features/publication.ts"
Cohesion: 0.22
Nodes (10): featureById(), assertEnrollable(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), EffectUncertainError (+2 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), runtimeRevision(), BUILD_ENV (+39 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.12
Nodes (41): directions, meetingBrief(), changeTeam(), id, patch, revision, text, contradictedAssignments() (+33 more)

### Community 187 - "pr-observation-query.ts"
Cohesion: 0.12
Nodes (18): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, CHILD_PAGE, HEAD_QUERY, NODE_LIMIT (+10 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - ".emit"
Cohesion: 0.08
Nodes (24): reconcileConversation(), createFeature(), saveHumanAssignee(), queueGoalEvidenceRequest(), reconcileNativeDelivery(), Clock, OfficeCapacity, applyDisposition() (+16 more)

### Community 195 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+7 more)

### Community 196 - "SessionBridge"
Cohesion: 0.16
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 197 - "contracts/write-identity.ts"
Cohesion: 0.29
Nodes (12): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), SelectedWriter, PatchObservation, PatchSnapshot (+4 more)

### Community 198 - "initiative/candidate.ts"
Cohesion: 0.31
Nodes (12): checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), narrowScope() (+4 more)

### Community 199 - "authorization.ts"
Cohesion: 0.35
Nodes (11): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), advanceProposal(), mergedCandidate(), assessed(), boundSource() (+3 more)

### Community 200 - "index.ts"
Cohesion: 0.07
Nodes (50): featureRoute(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+42 more)

### Community 202 - "control-store.ts"
Cohesion: 0.07
Nodes (26): DATA, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, PartRow, partSize() (+18 more)

### Community 203 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 204 - "marker-interruption.ts"
Cohesion: 0.42
Nodes (9): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+1 more)

### Community 205 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (19): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+11 more)

### Community 206 - "package-impact.ts"
Cohesion: 0.29
Nodes (8): Change, Impact, Inventories, namedEntries(), packageImpact(), listed(), PackagePaths, PATHS

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "lesson-digest.ts"
Cohesion: 0.31
Nodes (8): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 216 - "sealed-source-capture.ts"
Cohesion: 0.29
Nodes (9): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), payload, readPrivateKey(), recipientFingerprint(), sealed (+1 more)

### Community 218 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 219 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (43): retryRead(), Execute, promoteReady(), PublicationReceipt, changeDigest(), GitHubIssuePublisher, hasIssueBody(), number() (+35 more)

### Community 220 - "shipped-paths.ts"
Cohesion: 0.39
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 221 - "merge-ceiling.ts"
Cohesion: 0.39
Nodes (5): approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertHarnessMayMerge(), HUMAN_MERGE

### Community 222 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 223 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 224 - "hours-history.ts"
Cohesion: 0.19
Nodes (20): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+12 more)

### Community 226 - "quota/routes.ts"
Cohesion: 0.38
Nodes (6): validModelSetting(), QuotaRoute, QuotaSetting, setting, settings, stage

### Community 227 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 228 - "ref_node_path"
Cohesion: 0.03
Nodes (261): recoverCTOInput(), closeoutReceipt(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+253 more)

### Community 229 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `assignment-poll.ts`, `bot-redo/reconcile.ts`, `digest`, `github.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `matchingOwner`, `read-only-stop.ts`, `worker-runtime.ts`, `tracking-issue.ts`, `work.ts`, `decide-review.ts`, `trial-pr-edit.ts`, `retrospective-subject.ts`, `coordination-pump.ts`, `time-ledger.ts`, `linked-pickup.ts`, `notifications.ts`, `readable-jira-comment.ts`, `TicketJob`, `setup-stop-cap.ts`, `knowledge-snapshot.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `ref_node_crypto`, `file-lesson-issue.ts`, `observed.ts`, `WorkTime`, `agents.ts`, `ref_node_sqlite`, `assignment-prompt.ts`, `ticket-stage-runner.ts`, `outbox.ts`, `jira-stage.ts`, `qa/assignment.ts`, `offices.ts`, `queue-repairs.ts`, `stopped-record.ts`, `it-specialist.ts`, `intent.ts`, `config.ts`, `jira-azure/issue-publication.ts`, `failed-native-archive.ts`, `github-context.ts`, `CommandFailure`, `conversations/conversations.ts`, `retired-completion.ts`, `.getEffect`, `JiraIssuePublisher`, `jiraBinding`, `coordination.ts`, `ITDeskBlockers.tsx`, `features/workflow.ts`, `action-facts.ts`, `restart-writer.ts`, `push-credentials.ts`, `project-graphql.ts`, `run.ts`, `http/commands.ts`, `app-config.ts`, `ref_node_util`, `delivery-retry.ts`, `original-git.ts`, `bot-redo/ledger.ts`, `trial-comment.ts`, `poll-timings.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `knowledge.ts`, `time-scope.ts`, `store/effects.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `eligibility.ts`, `workKey`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `features/commands.ts`, `readBoundedNoFollowSync`, `route-activation.ts`, `admit-improvement.ts`, `resume-after-sign-in.ts`, `shared.ts`, `audit.ts`, `writer-admission.ts`, `MaintenanceRun`, `process.ts`, `turn.ts`, `promotion-pr.ts`, `run-accounting.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `project-bindings.ts`, `it-request.ts`, `harnessDelivers`, `pilot-delivery.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `cms-handoff/capture.ts`, `source-comparison-packet.ts`, `request.ts`, `handsOff`, `history-budget.ts`, `jira-attempts.ts`, `record-push.ts`, `continue-ownership-read.ts`, `recover-read-only.ts`, `Engine`, `read-command.ts`, `incidents/routes.ts`, `daily-cto.ts`, `features/publication.ts`, `sanitize`, `cms-handoff/ledger.ts`, `.emit`, `proof-comment.ts`, `SessionBridge`, `initiative/candidate.ts`, `authorization.ts`, `index.ts`, `control-store.ts`, `interrupted-work-recovery.ts`, `marker-interruption.ts`, `vendor-issue.ts`, `shipped-paths.ts`, `merge-ceiling.ts`, `hours-history.ts`, `ref_node_path`, `assignment-transition.ts`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `assignment-poll.ts`, `MaintenanceRun`, `run-accounting.ts`, `maintenance/maintenance.ts`, `matchingOwner`, `worker-runtime.ts`, `tracking-issue.ts`, `harnessDelivers`, `trial-pr-edit.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `TicketJob`, `Store`, `handsOff`, `observed.ts`, `WorkTime`, `ref_node_sqlite`, `record-push.ts`, `continue-ownership-read.ts`, `outbox.ts`, `recover-read-only.ts`, `quota-writer-attribution.ts`, `queue-repairs.ts`, `it-specialist.ts`, `intent.ts`, `failed-native-archive.ts`, `github-context.ts`, `release-marker-policy.ts`, `cms-handoff/ledger.ts`, `conversations/conversations.ts`, `.getEffect`, `initiative/candidate.ts`, `authorization.ts`, `action-facts.ts`, `restart-writer.ts`, `ref_node_util`, `bot-redo/ledger.ts`, `trial-comment.ts`, `source-review-evidence.ts`, `knowledge.ts`, `ref_node_path`, `marker-correction.ts`, `eligibility.ts`, `shared.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11207729468599034 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `writer-admission.ts`, `assignment-poll.ts`, `audit.ts`, `bot-redo/reconcile.ts`, `digest`, `officeTime`, `run-retrospective.ts`, `matchingOwner`, `App.tsx`, `tracking-issue.ts`, `harnessDelivers`, `decide-review.ts`, `pilot-delivery.ts`, `retrospective-subject.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `linked-pickup.ts`, `coordination-pump.ts`, `request.ts`, `Store`, `handsOff`, `ref_node_crypto`, `WorkTime`, `agents.ts`, `ref_node_sqlite`, `record-push.ts`, `observed.ts`, `outbox.ts`, `read-command.ts`, `queue-repairs.ts`, `stopped-record.ts`, `it-specialist.ts`, `daily-cto.ts`, `github-context.ts`, `CommandFailure`, `retired-completion.ts`, `.getEffect`, `.emit`, `proof-comment.ts`, `initiative/candidate.ts`, `authorization.ts`, `action-facts.ts`, `scan.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `marker-interruption.ts`, `project-graphql.ts`, `Outbox.tsx`, `ref_node_util`, `delivery-retry.ts`, `recovery-read-scope.ts`, `bot-redo/ledger.ts`, `vendor-issue.ts`, `merge-ceiling.ts`, `knowledge.ts`, `store/effects.ts`, `ref_node_path`, `workflow-log/capture.ts`, `marker-correction.ts`, `eligibility.ts`, `workKey`, `observe-github-merges.ts`, `call-scope.ts`, `HistoryRefusal`, `projectPolicy`, `shared.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `assignment-poll.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04397487150199886 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07024448419797256 - nodes in this community are weakly interconnected._