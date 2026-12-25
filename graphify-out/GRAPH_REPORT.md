# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 1976 files · ~896,379 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10886 nodes · 51564 edges · 214 communities (206 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `99c0d22e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- assignment-poll.ts
- officeTime
- request.ts
- digest
- engine.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- park-writes.ts
- AssignmentKnowledge.tsx
- read-only-stop.ts
- App.tsx
- lesson-selection.ts
- activeEffectId
- office/readiness.ts
- decide-review.ts
- Execute
- retrospective-subject.ts
- TeamSettings.tsx
- coordination.ts
- time-ledger.ts
- linked-pickup.ts
- notifications.ts
- Ticket
- github-delivery.ts
- setup-stop-cap.ts
- knowledge/routes.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- work.ts
- admit-improvement.ts
- observed.ts
- StageResult
- agents.ts
- ref_node_sqlite
- worker-runtime.ts
- ticket-stage-runner.ts
- outbox.ts
- control-store.ts
- source-scan-archive.ts
- incidents.ts
- stage-result-schema.ts
- quota-writer-attribution.ts
- deploy-command.ts
- Offices
- queue-repairs.ts
- stopped-record.ts
- it-specialist.ts
- windowFor
- intent.ts
- pr-observation-graphql.ts
- config.ts
- ticket-evidence.ts
- failed-native-archive.ts
- github-readiness.ts
- CommandFailure
- conversations/conversations.ts
- ref_zod
- project-graphql.ts
- local-config.ts
- jira-azure/issue-publication.ts
- jiraBinding
- OfficeScene.tsx
- Coordinator
- ITDeskBlockers.tsx
- process.ts
- DeploymentFence
- dependencies.ts
- scan.ts
- goal-reviews.ts
- credential-spans.ts
- push-destination.ts
- jira-to-do.ts
- reconcileGitHubWrite
- MapView.tsx
- run.ts
- Outbox.tsx
- .emit
- write-boundary.ts
- board-preflight.ts
- delivery-retry.ts
- original-git.ts
- draft-provenance.ts
- state-parts.ts
- retire-bot-closed-pr.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- command
- accessibility-sources.ts
- features.ts
- knowledge.ts
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- release-marker-stop.ts
- action-facts.ts
- useLiveTiming.ts
- observe-github-merges.ts
- recovery-read-scope.ts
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
- cto-collector.ts
- owned-artifact.ts
- investigations/ledger.ts
- accounted-write.ts
- sign-in-unpark.ts
- ControlStore
- shared.ts
- audit.ts
- evidence-artifacts.ts
- MaintenanceRun
- projects.ts
- display-check.ts
- bareSpans
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- OfficeConfigView.tsx
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- project-bindings.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- pnpm-age-violation.ts
- WorkTime
- enrollment-gate.ts
- preferences-store.ts
- timing/timing.ts
- readiness/failed-check-diagnosis.ts
- json-layers.ts
- cms-handoff/capture.ts
- security.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- source-comparison-packet.ts
- ref_node_child_process
- claude-session-inventory.ts
- brain/brain-maintenance.ts
- pr-conversation-comment.ts
- .getEffect
- github-context.ts
- history-budget.ts
- scheduled
- reconcile-merges.cjs
- pre-push-boundary.ts
- reuse-quality.mjs
- retry-candidate-cleanup.ts
- publish-refresh.cjs
- recover-read-only.ts
- .transaction
- bare-value.ts
- lifecycle/contract.ts
- work-results.ts
- continueAccessOnlyPlan
- JiraWorklogTransport
- spawn-command.ts
- incidents/routes.ts
- daily-cto.ts
- session-inventory-worker.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- session-coverage.ts
- release-marker-policy.ts
- project-policy.ts
- detail-html.cjs
- compare-handoffs.ts
- provider-observation.ts
- serve-graph.cjs
- offices.ts
- index.ts
- SessionBridge
- settle-incidents.ts
- wiki-check.ts
- api-routes.ts
- command-registry.ts
- timed-statements.ts
- readBoundedBytesNoFollowSync
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- packed-consumer-pnpm.ts
- vendor-issue-operator.ts
- hours-history.ts
- ref_node_path

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 462 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 248 edges
5. `command()` - 216 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (214 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+42 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), unsettledAlert() (+40 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (89): packageAgeDetail(), withoutPackageAgeDetail(), clockOptions, day, Instant, milliseconds, minutes, officeDate() (+81 more)

### Community 4 - "request.ts"
Cohesion: 0.15
Nodes (32): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), adoptionFor(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo() (+24 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (165): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), recoverMetadataPark() (+157 more)

### Community 6 - "engine.ts"
Cohesion: 0.03
Nodes (45): bindGitHubRunner(), Runner, GitHubCalls, GitHubMonitor, AppPrincipals, credentialOptions(), issueBoardValue(), ISSUE_PAGE (+37 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+51 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (111): Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), authors, FeatureConversation() (+103 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (104): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+96 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (29): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+21 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.08
Nodes (71): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+63 more)

### Community 12 - "AssignmentKnowledge.tsx"
Cohesion: 0.14
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+12 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (65): nextAttemptAt(), jiraReconcilePrompt(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies() (+57 more)

### Community 14 - "App.tsx"
Cohesion: 0.03
Nodes (80): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), CONNECTION, CONNECTION_DOT, dockItemVariants (+72 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (52): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+44 more)

### Community 16 - "activeEffectId"
Cohesion: 0.04
Nodes (106): coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), assertOriginalClaims() (+98 more)

### Community 17 - "office/readiness.ts"
Cohesion: 0.20
Nodes (12): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, BlockedCause (+4 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (92): TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+84 more)

### Community 19 - "Execute"
Cohesion: 0.08
Nodes (44): Execute, readBackOrThrow(), retryRead(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR() (+36 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (47): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+39 more)

### Community 21 - "TeamSettings.tsx"
Cohesion: 0.10
Nodes (30): TeamView, Briefing(), EmployeeJournal(), MemoryRow(), ReviewTable(), Thread(), activity, modes (+22 more)

### Community 22 - "coordination.ts"
Cohesion: 0.07
Nodes (61): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+53 more)

### Community 23 - "time-ledger.ts"
Cohesion: 0.10
Nodes (31): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded() (+23 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (85): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+77 more)

### Community 25 - "notifications.ts"
Cohesion: 0.06
Nodes (44): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+36 more)

### Community 26 - "Ticket"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.02
Nodes (186): BasePreflightBoardRetry, currentBoundWorker(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+178 more)

### Community 28 - "setup-stop-cap.ts"
Cohesion: 0.19
Nodes (16): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), confirmSetupStopCap(), consecutiveSetupStops(), Counted (+8 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.05
Nodes (54): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+46 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (44): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered, COVERING (+36 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (84): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+76 more)

### Community 34 - "work.ts"
Cohesion: 0.09
Nodes (77): coveredAuthority(), dependencyEligibility(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+69 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (90): hasIssueBody(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+82 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (85): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+77 more)

### Community 37 - "StageResult"
Cohesion: 0.10
Nodes (28): readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+20 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (74): ConversationResultSchema, ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+66 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (74): assessmentSubject(), originalWriter(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, backupObserver() (+66 more)

### Community 40 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (58): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+50 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+63 more)

### Community 42 - "outbox.ts"
Cohesion: 0.06
Nodes (50): ctoInputIdentityMatches(), ctoInputRecovered(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+42 more)

### Community 43 - "control-store.ts"
Cohesion: 0.15
Nodes (8): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 45 - "incidents.ts"
Cohesion: 0.06
Nodes (67): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+59 more)

### Community 46 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (52): ApproachSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope() (+44 more)

### Community 47 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (25): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+17 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.23
Nodes (16): readControllerPin(), writeControllerPin(), controllerOf(), deployCommand(), report(), status(), deployPaths(), readDeployStop() (+8 more)

### Community 49 - "Offices"
Cohesion: 0.13
Nodes (5): QuestionNotifications, hasUnsavedOfficeMirror(), proposeOfficeLessons(), InFlightOperations, Offices

### Community 50 - "queue-repairs.ts"
Cohesion: 0.11
Nodes (32): CheckoutMismatch, removeAdoptedClone(), namedRepairIds(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure (+24 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), retryableMarkerStop(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+57 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.09
Nodes (32): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture() (+24 more)

### Community 53 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 54 - "intent.ts"
Cohesion: 0.07
Nodes (43): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+35 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "config.ts"
Cohesion: 0.10
Nodes (60): discoveryPrompt(), planPrompt(), assertEnrollable(), automaticIntakeWait(), planningContext(), reserveReplacement(), stageBudget(), confirmBrief() (+52 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (33): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+25 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (48): project, [projectId, jobId, ...extra], [id, job, ...extra], project, dailyCheckpointRoute(), file, project, root (+40 more)

### Community 59 - "github-readiness.ts"
Cohesion: 0.05
Nodes (85): mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+77 more)

### Community 60 - "CommandFailure"
Cohesion: 0.10
Nodes (23): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+15 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (44): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+36 more)

### Community 62 - "ref_zod"
Cohesion: 0.06
Nodes (37): file, run, runs, safeComparison(), sha, time, Fetch, NpmPublication (+29 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.05
Nodes (106): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane (+98 more)

### Community 64 - "local-config.ts"
Cohesion: 0.12
Nodes (28): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+20 more)

### Community 65 - "jira-azure/issue-publication.ts"
Cohesion: 0.07
Nodes (28): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher, number() (+20 more)

### Community 66 - "jiraBinding"
Cohesion: 0.09
Nodes (64): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+56 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 68 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+10 more)

### Community 70 - "process.ts"
Cohesion: 0.09
Nodes (57): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+49 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "dependencies.ts"
Cohesion: 0.08
Nodes (50): pendingQuotaWriter(), cleanupDeliveryScratch(), notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), ClaimStore, originalClaims(), pendingCoveredBinding() (+42 more)

### Community 73 - "scan.ts"
Cohesion: 0.11
Nodes (40): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+32 more)

### Community 74 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 76 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 77 - "jira-to-do.ts"
Cohesion: 0.20
Nodes (18): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+10 more)

### Community 78 - "reconcileGitHubWrite"
Cohesion: 0.06
Nodes (74): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+66 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.04
Nodes (82): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+74 more)

### Community 80 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.05
Nodes (61): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+53 more)

### Community 82 - ".emit"
Cohesion: 0.08
Nodes (38): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+30 more)

### Community 83 - "write-boundary.ts"
Cohesion: 0.03
Nodes (116): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+108 more)

### Community 84 - "board-preflight.ts"
Cohesion: 0.08
Nodes (66): pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), assertAutomationEffects(), guardBoardMerge(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, assertBoardAdmissionBinding() (+58 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (49): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+41 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (29): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+21 more)

### Community 87 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 88 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 89 - "retire-bot-closed-pr.ts"
Cohesion: 0.22
Nodes (19): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+11 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (115): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+107 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (58): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+50 more)

### Community 94 - "command"
Cohesion: 0.07
Nodes (29): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+21 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (90): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison() (+82 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (42): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument (+34 more)

### Community 97 - "knowledge.ts"
Cohesion: 0.07
Nodes (45): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), recordCitations() (+37 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (19): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+11 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (30): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+22 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+44 more)

### Community 103 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (28): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+20 more)

### Community 104 - "action-facts.ts"
Cohesion: 0.10
Nodes (32): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+24 more)

### Community 105 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "recovery-read-scope.ts"
Cohesion: 0.04
Nodes (95): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), boardReadFailure(), add(), addSource() (+87 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (46): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+38 more)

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
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (59): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe() (+51 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "cto-collector.ts"
Cohesion: 0.24
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.20
Nodes (15): read(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf() (+7 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (38): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+30 more)

### Community 124 - "accounted-write.ts"
Cohesion: 0.26
Nodes (12): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox() (+4 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 126 - "ControlStore"
Cohesion: 0.20
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 127 - "shared.ts"
Cohesion: 0.04
Nodes (121): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+113 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift() (+1 more)

### Community 130 - "MaintenanceRun"
Cohesion: 0.05
Nodes (73): ProducedIssue, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals (+65 more)

### Community 131 - "projects.ts"
Cohesion: 0.07
Nodes (52): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, escaped(), IntakeBinding, intakeEnumeration() (+44 more)

### Community 132 - "display-check.ts"
Cohesion: 0.07
Nodes (64): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+56 more)

### Community 133 - "bareSpans"
Cohesion: 0.24
Nodes (11): apostropheEnd(), bareSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd(), nextAssignmentAt() (+3 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (44): qualify(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+36 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (23): sourceGap, receipt, recheckProof(), sourceRechecked(), sourceStop(), supersedablePriorRuns(), accessibilitySources(), Project (+15 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "project-bindings.ts"
Cohesion: 0.11
Nodes (31): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+23 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+45 more)

### Community 144 - "it-request.ts"
Cohesion: 0.18
Nodes (31): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+23 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.26
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 146 - "WorkTime"
Cohesion: 0.04
Nodes (133): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+125 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.34
Nodes (13): compatible(), validatePrerequisites(), prerequisitesMet(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight (+5 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "timing/timing.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (32): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+24 more)

### Community 151 - "json-layers.ts"
Cohesion: 0.23
Nodes (11): nonStringSpans(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "security.ts"
Cohesion: 0.10
Nodes (24): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+16 more)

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
Cohesion: 0.13
Nodes (13): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+5 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "brain/brain-maintenance.ts"
Cohesion: 0.15
Nodes (14): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+6 more)

### Community 161 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 162 - ".getEffect"
Cohesion: 0.06
Nodes (45): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), retirePreparedParkWrites(), published(), observeMetadataPatch() (+37 more)

### Community 163 - "github-context.ts"
Cohesion: 0.05
Nodes (117): reviewedImplementer(), scratchInstructions(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach() (+109 more)

### Community 164 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

### Community 165 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 169 - "retry-candidate-cleanup.ts"
Cohesion: 0.42
Nodes (6): recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, removeCandidate(), cleanupDue(), retryCandidateCleanup()

### Community 170 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 172 - ".transaction"
Cohesion: 0.08
Nodes (22): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview(), FeatureWorkflow (+14 more)

### Community 173 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.24
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 175 - "work-results.ts"
Cohesion: 0.11
Nodes (34): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+26 more)

### Community 176 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 178 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+16 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (46): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+38 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.17
Nodes (13): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+5 more)

### Community 182 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 183 - "deploy-plan.ts"
Cohesion: 0.07
Nodes (64): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), runtimeRevision(), ActiveRelease (+56 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 187 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "project-policy.ts"
Cohesion: 0.07
Nodes (39): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+31 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "offices.ts"
Cohesion: 0.11
Nodes (22): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS, OfficeCapacity, PROJECT_LOCAL (+14 more)

### Community 195 - "index.ts"
Cohesion: 0.07
Nodes (27): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+19 more)

### Community 196 - "SessionBridge"
Cohesion: 0.16
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 198 - "settle-incidents.ts"
Cohesion: 0.08
Nodes (34): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+26 more)

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "api-routes.ts"
Cohesion: 0.11
Nodes (32): followupAction(), respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), officeConfigRoute(), officeConfigSummary() (+24 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 205 - "readBoundedBytesNoFollowSync"
Cohesion: 0.19
Nodes (14): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, config(), ghLaunchProfile(), verify() (+6 more)

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 219 - "vendor-issue-operator.ts"
Cohesion: 0.16
Nodes (18): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+10 more)

### Community 224 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+14 more)

### Community 228 - "ref_node_path"
Cohesion: 0.02
Nodes (284): AdmissionOwners, matchingOwner(), idle(), closeoutReceipt(), GitHubDelivery, readAttestedLeadResult(), assertCoreCloseoutCoverage(), Assessment (+276 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `assignment-poll.ts`, `request.ts`, `digest`, `engine.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `park-writes.ts`, `read-only-stop.ts`, `lesson-selection.ts`, `activeEffectId`, `decide-review.ts`, `Execute`, `retrospective-subject.ts`, `coordination.ts`, `time-ledger.ts`, `linked-pickup.ts`, `notifications.ts`, `Ticket`, `github-delivery.ts`, `knowledge/routes.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `work.ts`, `admit-improvement.ts`, `observed.ts`, `StageResult`, `agents.ts`, `ref_node_sqlite`, `worker-runtime.ts`, `ticket-stage-runner.ts`, `outbox.ts`, `control-store.ts`, `Offices`, `queue-repairs.ts`, `stopped-record.ts`, `it-specialist.ts`, `intent.ts`, `config.ts`, `ticket-evidence.ts`, `failed-native-archive.ts`, `github-readiness.ts`, `CommandFailure`, `conversations/conversations.ts`, `ref_zod`, `project-graphql.ts`, `jira-azure/issue-publication.ts`, `jiraBinding`, `OfficeScene.tsx`, `ITDeskBlockers.tsx`, `process.ts`, `dependencies.ts`, `goal-reviews.ts`, `reconcileGitHubWrite`, `run.ts`, `.emit`, `write-boundary.ts`, `board-preflight.ts`, `delivery-retry.ts`, `original-git.ts`, `draft-provenance.ts`, `state-parts.ts`, `retire-bot-closed-pr.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `indeterminate`, `scheduled-captures.ts`, `command`, `accessibility-sources.ts`, `knowledge.ts`, `time-scope.ts`, `remove-candidate.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `release-marker-stop.ts`, `action-facts.ts`, `observe-github-merges.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `accounted-write.ts`, `sign-in-unpark.ts`, `evidence-artifacts.ts`, `MaintenanceRun`, `projects.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `project-bindings.ts`, `run-accounting.ts`, `it-request.ts`, `WorkTime`, `enrollment-gate.ts`, `cms-handoff/capture.ts`, `source-comparison-packet.ts`, `brain/brain-maintenance.ts`, `pr-conversation-comment.ts`, `.getEffect`, `github-context.ts`, `history-budget.ts`, `retry-candidate-cleanup.ts`, `recover-read-only.ts`, `.transaction`, `incidents/routes.ts`, `sanitize`, `project-policy.ts`, `provider-observation.ts`, `offices.ts`, `SessionBridge`, `api-routes.ts`, `hours-history.ts`, `ref_node_path`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06939890710382514 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `MaintenanceRun`, `park-writes.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `activeEffectId`, `WorkTime`, `Execute`, `readiness/failed-check-diagnosis.ts`, `github-delivery.ts`, `.getEffect`, `github-context.ts`, `observed.ts`, `StageResult`, `ref_node_sqlite`, `worker-runtime.ts`, `outbox.ts`, `recover-read-only.ts`, `quota-writer-attribution.ts`, `queue-repairs.ts`, `it-specialist.ts`, `intent.ts`, `sanitize`, `github-readiness.ts`, `release-marker-policy.ts`, `project-policy.ts`, `failed-native-archive.ts`, `project-graphql.ts`, `wiki-check.ts`, `dependencies.ts`, `.emit`, `board-preflight.ts`, `draft-provenance.ts`, `trial-pr-edit.ts`, `accessibility-sources.ts`, `knowledge.ts`, `ref_node_path`, `covered-alert/observe.ts`, `shared.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11933395004625347 - nodes in this community are weakly interconnected._
- **Why does `IncidentLedger` connect `judge-resumes.ts` to `work.ts`, `offices.ts`, `SessionBridge`, `display-check.ts`, `settle-incidents.ts`, `incidents.ts`, `incidents/routes.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `assignment-poll.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0679563492063492 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06836581709145427 - nodes in this community are weakly interconnected._