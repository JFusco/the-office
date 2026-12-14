# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1927 files · ~872,142 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10750 nodes · 50180 edges · 210 communities (203 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1530 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7faac857`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_util
- workKey
- TicketJob
- TicketJob
- decide-review.ts
- digest
- incidents/routes.ts
- cx
- index.tsx
- activeEffectId
- run-retrospective.ts
- statusField
- deploy.ts
- github-check-selection.ts
- App.tsx
- run-retrospective.ts
- Offices
- observed.ts
- decide-review.ts
- app-config.ts
- inventory-startup-wait.ts
- repair-activation.ts
- features/workflow.ts
- follow-operations.ts
- linked-pickup.ts
- sanitize
- prompts/conversations.ts
- writer-admission.ts
- EffectIntent
- marker-correction.ts
- write-boundary.ts
- admit-improvement.ts
- read-inventory.ts
- reconcileGitHubWrite
- ref_node_sqlite
- assignment-poll.ts
- lesson-selection.ts
- projects.ts
- source-review-evidence.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- continuationWorkerProof
- investigations/ledger.ts
- goal-reporting.ts
- coordination.ts
- credential-spans.ts
- requireProof
- github-readiness.ts
- deploy-command.ts
- change-scope.ts
- enrollment-gate.ts
- incidents.ts
- TelemetryPanel.tsx
- project-bindings.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- knowledge.ts
- Library.tsx
- repair-session.ts
- process.ts
- cms-handoff/capture.ts
- tracking-issue.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- RateLimitSamples
- audit.ts
- index.ts
- setup-stop-cap.ts
- readBoundedBytesNoFollowSync
- jira-stage.ts
- blocker-followups.ts
- effect.ts
- bound-writer.ts
- metered-runner.ts
- .emit
- WorkTime
- original-git.ts
- trial-proof.ts
- run-accounting.ts
- candidate-build.ts
- Incident
- delivery-retry.ts
- Engine
- pre-tool-vendor-proof.ts
- workflow-log/capture.ts
- features.ts
- source-review-evidence.ts
- conversations/conversations.ts
- Store
- outbox.ts
- OfficeSnapshot
- source-scan-archive.ts
- recovery-ledger.ts
- cms-handoff/ledger.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- ticket-evidence.ts
- .getEffect
- pr-observation-graphql.ts
- snapshot-stores.ts
- weekly-rollup.ts
- run-cost.ts
- ref_node_path
- observe-github-merges.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- Goals.tsx
- ref_node_child_process
- audit-plan-candidates.cjs
- brain-maintenance.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- read-only-stop.ts
- ownedPath
- publish-refresh.cjs
- judge-resumes.ts
- repoRoot
- pilot-delivery.ts
- on-merge-sync.cjs
- installation-token.ts
- restart-writer.ts
- goal-reviews.ts
- queue-progress.ts
- digest
- poll-timings.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- project-binding-blocks.ts
- archive-plan.cjs
- sign-in-unpark.ts
- team-conversation-pump.ts
- source-review-boundary.ts
- failed-native-archive.ts
- codex-rollout.ts
- local-config.ts
- preferences-store.ts
- spawn-command.ts
- covered-alert/observe.ts
- QuestionStepper.tsx
- metadata-park-recheck.ts
- dependabot-tracker-timeline.ts
- session-scope.ts
- accessibility-sources.ts
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- office-authors.ts
- source-comparison-packet.ts
- pnpm-age-violation.ts
- knowledge/routes.ts
- request-contract.ts
- plans.cjs
- contract.ts
- excerpts.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- indeterminate
- release-marker-policy.ts
- Ticket
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- identity/write-identity.ts
- security.ts
- dates.cjs
- conflict-refresh-budget.ts
- retrospective-subject.ts
- history-archive.ts
- call-ledger.ts
- price-table.ts
- repair-session-receipt.ts
- serve-graph.cjs
- recovery-route.ts
- detail-html.cjs
- validate_pr_body.cjs
- compare-handoffs.ts
- pre-push-boundary.ts
- deploy-plan.ts
- claude-session-inventory.ts
- reuse-quality.mjs
- delivery-ownership.ts
- open-issue-list.ts
- serve-graph.cjs
- landed-fix.ts
- unit-test-scope.mjs
- quota-writer-attribution.ts
- schema-refusal.ts
- session-snapshot-cleanup.ts
- repair-routes.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- validate_wiki_pr_body.cjs
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 746 edges
2. `TicketJob` - 414 edges
3. `digest()` - 332 edges
4. `command()` - 230 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 193 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (210 total, 7 thin omitted)

### Community 0 - "ref_node_util"
Cohesion: 0.06
Nodes (58): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+50 more)

### Community 1 - "workKey"
Cohesion: 0.05
Nodes (134): observePrerequisites(), completedPreparation(), savedActivationFailure(), assertContinuationWorker(), continuationNativeReview(), continuationScope(), continuationWorktree(), continuationGuard() (+126 more)

### Community 2 - "TicketJob"
Cohesion: 0.03
Nodes (154): BasePreflightBoardRetry, writerRestartInstruction(), ProjectProgress, repositoryOf(), removeAdoptedClone(), AlertContext, OPEN_FINDINGS_STOP, assertDeliveryMayMutate() (+146 more)

### Community 3 - "TicketJob"
Cohesion: 0.06
Nodes (98): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+90 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (115): currentBoundWorker(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult(), openFindingsStop() (+107 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (123): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, assertMetadataRecheckCardsCurrent(), recoverMetadataPark(), acceptedConflictUpdate() (+115 more)

### Community 6 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (95): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+87 more)

### Community 7 - "cx"
Cohesion: 0.08
Nodes (62): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, Outbox(), slackMessageStatus(), SlackDeliveryCard() (+54 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (109): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+101 more)

### Community 9 - "activeEffectId"
Cohesion: 0.05
Nodes (136): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+128 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (92): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), learningDigest(), captureLearning(), recordLearningOpportunity(), baselined(), baselineLearning() (+84 more)

### Community 11 - "statusField"
Cohesion: 0.04
Nodes (143): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane (+135 more)

### Community 12 - "deploy.ts"
Cohesion: 0.06
Nodes (79): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+71 more)

### Community 13 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (70): queueMergeNotice(), resumeProviderReviews(), mergedByOwner(), observeFailedMergeChecks(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects() (+62 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (60): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+52 more)

### Community 15 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (62): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+54 more)

### Community 16 - "Offices"
Cohesion: 0.12
Nodes (5): QuestionNotifications, connectInitiative(), InFlightOperations, deliveryTeamQueue(), Offices

### Community 17 - "observed.ts"
Cohesion: 0.07
Nodes (68): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), checkedProjectKey(), lessonInProject() (+60 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (86): writerOutbox(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), WriterRecoveryView, WriterRepairRelease (+78 more)

### Community 19 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 20 - "inventory-startup-wait.ts"
Cohesion: 0.21
Nodes (8): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedReviewRepair(), SessionBridge, sessionInventoryFailureDetail()

### Community 21 - "repair-activation.ts"
Cohesion: 0.10
Nodes (47): ActiveEntry, GitHubAppConfig, RollbackEntry, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity() (+39 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.05
Nodes (76): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+68 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.04
Nodes (108): DISPLAY_INPUT, DISPLAY_PROBE, displayBinding(), displayBySubject(), displayFailure(), displaySpec(), displayEnabled(), Loaded (+100 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (78): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+70 more)

### Community 25 - "sanitize"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 26 - "prompts/conversations.ts"
Cohesion: 0.16
Nodes (13): ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, boundedDiagnostics(), Diagnostics (+5 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.11
Nodes (37): pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+29 more)

### Community 28 - "EffectIntent"
Cohesion: 0.07
Nodes (45): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+37 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.07
Nodes (65): classifyMarkedCommits(), readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection() (+57 more)

### Community 30 - "write-boundary.ts"
Cohesion: 0.10
Nodes (30): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), GitHubIdentityRuntime, InstallationTokens, appToken(), bindingOf() (+22 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (63): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+55 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (52): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+44 more)

### Community 33 - "reconcileGitHubWrite"
Cohesion: 0.12
Nodes (29): defaultPickupStatus(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+21 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.05
Nodes (103): replacedReadback(), DeliveryAuthorityInput, canonical(), DisplayReading, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+95 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (85): currentOutbox(), cleanupDue(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+77 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (57): knowledgeChatPrompt(), chatRecords(), digest(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), lessonForProject(), INSTALLED (+49 more)

### Community 37 - "projects.ts"
Cohesion: 0.10
Nodes (25): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, intakeLocation(), CmsSourceHandoffPolicy, LEGACY_JIRA_CONNECTION (+17 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (64): BaselineClaim, readRetainedSource(), recoverSourceScan(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+56 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (68): project, [projectId, jobId, ...extra], privateInventory(), projectData(), project, backupDependencies(), record(), RecoveryDependency (+60 more)

### Community 40 - "agents.ts"
Cohesion: 0.05
Nodes (53): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), canFileGithubIssue() (+45 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+45 more)

### Community 42 - "continuationWorkerProof"
Cohesion: 0.08
Nodes (57): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+49 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): diagnosticSnapshot(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+43 more)

### Community 44 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (25): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+17 more)

### Community 45 - "coordination.ts"
Cohesion: 0.05
Nodes (41): MergeNotifications, reconcileNoticeConfirmations(), automaticPickupStatus(), savePickup(), dependencyCompletionKey(), HISTORICAL_ASSIGNEE, BrainFollowup, checkpointOutcome() (+33 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.06
Nodes (96): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+88 more)

### Community 48 - "github-readiness.ts"
Cohesion: 0.04
Nodes (115): interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), CandidateRemoval (+107 more)

### Community 49 - "deploy-command.ts"
Cohesion: 0.08
Nodes (45): ROOT, releaseIdentity(), readActiveRelease(), checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin (+37 more)

### Community 50 - "change-scope.ts"
Cohesion: 0.10
Nodes (38): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+30 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (49): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+41 more)

### Community 52 - "incidents.ts"
Cohesion: 0.05
Nodes (104): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident, ObservedSubject, expectedWait(), StopFacts (+96 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (39): args, build, buildDisplay, confirmed, AzureBuild, BreakdownTable(), CostBar(), coverage() (+31 more)

### Community 54 - "project-bindings.ts"
Cohesion: 0.05
Nodes (69): IntakeView, githubPRDescription(), closingDirectives(), restPR(), az(), AzureMonitor, buildUrl(), prUrl() (+61 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), gateFeatureWork() (+35 more)

### Community 57 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.06
Nodes (88): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+80 more)

### Community 59 - "knowledge.ts"
Cohesion: 0.04
Nodes (71): knowledgeActivity(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+63 more)

### Community 60 - "Library.tsx"
Cohesion: 0.03
Nodes (102): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+94 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (36): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+28 more)

### Community 62 - "process.ts"
Cohesion: 0.05
Nodes (56): boundGitHubRunner(), credentialOptions(), inHistoryOf(), onMain(), PULL, readFix(), readGitHub(), intent (+48 more)

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (63): closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+55 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (53): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+45 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (30): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), dispatchExposure(), prepareExposure(), taskBriefing(), clearUnblockBrief(), key() (+22 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 68 - "RateLimitSamples"
Cohesion: 0.11
Nodes (8): bindGitHubRunner(), Runner, GitHubCalls, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 69 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 70 - "index.ts"
Cohesion: 0.06
Nodes (55): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+47 more)

### Community 71 - "setup-stop-cap.ts"
Cohesion: 0.08
Nodes (38): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA() (+30 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.09
Nodes (45): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+37 more)

### Community 73 - "jira-stage.ts"
Cohesion: 0.09
Nodes (35): jiraChatPrompt(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeMembership(), projectListScope(), movedHeadNote() (+27 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+47 more)

### Community 75 - "effect.ts"
Cohesion: 0.05
Nodes (73): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+65 more)

### Community 76 - "bound-writer.ts"
Cohesion: 0.09
Nodes (30): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+22 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.09
Nodes (39): boardReadFailure(), CallCounts, failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages() (+31 more)

### Community 78 - ".emit"
Cohesion: 0.05
Nodes (57): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+49 more)

### Community 79 - "WorkTime"
Cohesion: 0.09
Nodes (29): readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+21 more)

### Community 80 - "original-git.ts"
Cohesion: 0.14
Nodes (34): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+26 more)

### Community 81 - "trial-proof.ts"
Cohesion: 0.15
Nodes (33): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+25 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.16
Nodes (20): BoundedRead, done(), readBoundedNoFollow(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting(), COMPLETION_MAX_BYTES (+12 more)

### Community 83 - "candidate-build.ts"
Cohesion: 0.08
Nodes (41): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+33 more)

### Community 84 - "Incident"
Cohesion: 0.04
Nodes (98): citationFault(), CitationSchema, SourceVersions, sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+90 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.05
Nodes (110): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+102 more)

### Community 86 - "Engine"
Cohesion: 0.06
Nodes (18): GitHubOperations, writerRefused(), writerSuccessor(), ResumeProject, Assessment, closeNativeRefresh(), fingerprint(), Handoff (+10 more)

### Community 87 - "pre-tool-vendor-proof.ts"
Cohesion: 0.11
Nodes (34): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError() (+26 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.08
Nodes (44): retainedCheckLog(), auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog() (+36 more)

### Community 89 - "features.ts"
Cohesion: 0.11
Nodes (39): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), automaticIntakeWait() (+31 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (35): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+27 more)

### Community 91 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (37): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+29 more)

### Community 92 - "Store"
Cohesion: 0.04
Nodes (66): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), observeHelperGroups() (+58 more)

### Community 93 - "outbox.ts"
Cohesion: 0.05
Nodes (64): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+56 more)

### Community 94 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (29): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+21 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 96 - "recovery-ledger.ts"
Cohesion: 0.33
Nodes (8): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step

### Community 97 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.07
Nodes (30): DATA, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain() (+22 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (46): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome (+38 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (39): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+31 more)

### Community 101 - ".getEffect"
Cohesion: 0.08
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 104 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (34): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+26 more)

### Community 105 - "run-cost.ts"
Cohesion: 0.19
Nodes (14): CodexRollout, codexPriceRef(), basisOf(), claudeCost(), codexCost(), toMicroUsd(), unpriced(), claudeCrashZero() (+6 more)

### Community 106 - "ref_node_path"
Cohesion: 0.05
Nodes (47): file, folder, logs, root, qualify(), ghLogCacheEvidence(), Audit, AuditInput (+39 more)

### Community 107 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.16
Nodes (27): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.05
Nodes (65): Attempt, twgProfile(), health(), attempted(), attemptState(), bound(), covers(), JiraAttempt (+57 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.07
Nodes (53): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+45 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.12
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 114 - "Goals.tsx"
Cohesion: 0.10
Nodes (27): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+19 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.10
Nodes (38): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+30 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.13
Nodes (12): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports (+4 more)

### Community 122 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+28 more)

### Community 123 - "ownedPath"
Cohesion: 0.14
Nodes (29): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, activationAuditResponseSchema() (+21 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (38): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+30 more)

### Community 126 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 127 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (48): deliveryIntakeBlocker(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites(), approvedDelivery() (+40 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.28
Nodes (12): FeatureQuestionProjection, OutboxQuestionRound(), send(), nextQuestion(), orderedQuestions(), questionKey(), questionUrl(), QuestionDialogHost() (+4 more)

### Community 129 - "installation-token.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppPrincipals, AppReadiness (+14 more)

### Community 130 - "restart-writer.ts"
Cohesion: 0.10
Nodes (39): readQuotaCandidate(), quotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+31 more)

### Community 131 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 132 - "queue-progress.ts"
Cohesion: 0.33
Nodes (7): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_ROLE, jiraProgress()

### Community 133 - "digest"
Cohesion: 0.06
Nodes (60): ctoInputIdentityMatches(), ctoInputRecovered(), quotaProposal(), readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), originalReview(), ctoReplacementResolution() (+52 more)

### Community 134 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.10
Nodes (22): sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), MaintenanceSchema, MAINTENANCE_NATIVE_GUIDANCE, maintenanceCoveragePassed() (+14 more)

### Community 139 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 142 - "team-conversation-pump.ts"
Cohesion: 0.09
Nodes (30): assertConversationReadback(), finishLegacyItReadback(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack() (+22 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 144 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (62): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+54 more)

### Community 145 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 146 - "local-config.ts"
Cohesion: 0.20
Nodes (16): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+8 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.14
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+10 more)

### Community 149 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (40): [id, job, ...extra], project, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix(), observeCoveredAlert(), observeOriginal() (+32 more)

### Community 150 - "QuestionStepper.tsx"
Cohesion: 0.20
Nodes (16): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRound, FeatureRoundAuthor, draftKey(), readDraft() (+8 more)

### Community 151 - "metadata-park-recheck.ts"
Cohesion: 0.18
Nodes (16): requeueSpentPreflight(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION (+8 more)

### Community 152 - "dependabot-tracker-timeline.ts"
Cohesion: 0.15
Nodes (16): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+8 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (25): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull() (+17 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (30): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+22 more)

### Community 158 - "office-authors.ts"
Cohesion: 0.16
Nodes (15): githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor(), routeCutover(), routeEntry(), boardAction() (+7 more)

### Community 159 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (11): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+3 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.15
Nodes (25): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), completedPredecessors(), decodeYaml(), nativePredecessors() (+17 more)

### Community 161 - "knowledge/routes.ts"
Cohesion: 0.18
Nodes (6): initiativeRoute(), knowledgeActivityPage(), committedNotePage(), BrainReader, CommittedBrain, knowledgeRoute()

### Community 162 - "request-contract.ts"
Cohesion: 0.20
Nodes (14): savedStageCompletion(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 163 - "plans.cjs"
Cohesion: 0.15
Nodes (21): CostCompleteness, CostEntry, CostLedgerState, TelemetryReport, TelemetryRow, TelemetrySync, UsageCompleteness, UsageSource (+13 more)

### Community 164 - "contract.ts"
Cohesion: 0.23
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 165 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "indeterminate"
Cohesion: 0.09
Nodes (43): ClassifyInput, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+35 more)

### Community 169 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 170 - "Ticket"
Cohesion: 0.18
Nodes (9): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest(), missingRetestDispositions(), ReleasablePilot (+1 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.14
Nodes (22): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+14 more)

### Community 173 - "identity/write-identity.ts"
Cohesion: 0.26
Nodes (13): RouteEntry, activationIdOf(), normalizedProofs(), hold(), operator(), resolveWrite(), trial(), WriteDecision (+5 more)

### Community 174 - "security.ts"
Cohesion: 0.14
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 175 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 176 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 177 - "retrospective-subject.ts"
Cohesion: 0.31
Nodes (9): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), jobSubject(), RetrospectiveSubject, SubjectStepResult, ticketSubject(), ApproachDecision (+1 more)

### Community 178 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 179 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 180 - "price-table.ts"
Cohesion: 0.20
Nodes (8): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates, PriceRef

### Community 181 - "repair-session-receipt.ts"
Cohesion: 0.39
Nodes (6): files(), invalid(), priorSessions(), rollouts(), SLACK_DESKTOP_FEATURES, slackDesktopArguments()

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "recovery-route.ts"
Cohesion: 0.12
Nodes (17): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+9 more)

### Community 184 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 187 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 188 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+34 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 191 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 192 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "quota-writer-attribution.ts"
Cohesion: 0.25
Nodes (14): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+6 more)

### Community 197 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "repair-routes.ts"
Cohesion: 0.11
Nodes (25): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+17 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 223 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_util`, `workKey`, `TicketJob`, `decide-review.ts`, `digest`, `incidents/routes.ts`, `activeEffectId`, `run-retrospective.ts`, `statusField`, `deploy.ts`, `github-check-selection.ts`, `run-retrospective.ts`, `Offices`, `observed.ts`, `decide-review.ts`, `inventory-startup-wait.ts`, `repair-activation.ts`, `features/workflow.ts`, `follow-operations.ts`, `linked-pickup.ts`, `sanitize`, `prompts/conversations.ts`, `writer-admission.ts`, `EffectIntent`, `marker-correction.ts`, `write-boundary.ts`, `admit-improvement.ts`, `reconcileGitHubWrite`, `ref_node_sqlite`, `assignment-poll.ts`, `lesson-selection.ts`, `source-review-evidence.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `continuationWorkerProof`, `investigations/ledger.ts`, `goal-reporting.ts`, `coordination.ts`, `requireProof`, `github-readiness.ts`, `enrollment-gate.ts`, `project-bindings.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `knowledge.ts`, `process.ts`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `ref_node_crypto`, `worker-runtime.ts`, `OfficeScene.tsx`, `audit.ts`, `index.ts`, `setup-stop-cap.ts`, `readBoundedBytesNoFollowSync`, `jira-stage.ts`, `blocker-followups.ts`, `effect.ts`, `bound-writer.ts`, `.emit`, `WorkTime`, `original-git.ts`, `trial-proof.ts`, `run-accounting.ts`, `Incident`, `delivery-retry.ts`, `Engine`, `pre-tool-vendor-proof.ts`, `workflow-log/capture.ts`, `features.ts`, `conversations/conversations.ts`, `outbox.ts`, `OfficeSnapshot`, `cms-handoff/ledger.ts`, `file-lesson-issue.ts`, `ticket-evidence.ts`, `.getEffect`, `pr-observation-graphql.ts`, `weekly-rollup.ts`, `ref_node_path`, `observe-github-merges.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `HistoryRefusal`, `JiraIssuePublisher`, `ref_node_child_process`, `brain-maintenance.ts`, `session-bridge.ts`, `read-only-stop.ts`, `ownedPath`, `judge-resumes.ts`, `pilot-delivery.ts`, `restart-writer.ts`, `goal-reviews.ts`, `digest`, `poll-timings.ts`, `maintenance/maintenance.ts`, `sign-in-unpark.ts`, `team-conversation-pump.ts`, `source-review-boundary.ts`, `failed-native-archive.ts`, `covered-alert/observe.ts`, `metadata-park-recheck.ts`, `dependabot-tracker-timeline.ts`, `accessibility-sources.ts`, `recover-source-scan.ts`, `office-authors.ts`, `source-comparison-packet.ts`, `knowledge/routes.ts`, `request-contract.ts`, `indeterminate`, `Ticket`, `ITDeskBlockers.tsx`, `identity/write-identity.ts`, `retrospective-subject.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `ref_node_util` be split into smaller, more focused modules?**
  _Cohesion score 0.05907172995780591 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `ref_node_util`, `workKey`, `restart-writer.ts`, `TicketJob`, `digest`, `digest`, `incidents/routes.ts`, `poll-timings.ts`, `activeEffectId`, `maintenance/maintenance.ts`, `deploy.ts`, `failed-native-archive.ts`, `observed.ts`, `inventory-startup-wait.ts`, `covered-alert/observe.ts`, `features/workflow.ts`, `repair-activation.ts`, `follow-operations.ts`, `sanitize`, `accessibility-sources.ts`, `EffectIntent`, `marker-correction.ts`, `recover-source-scan.ts`, `admit-improvement.ts`, `reconcileGitHubWrite`, `assignment-poll.ts`, `source-review-evidence.ts`, `agents.ts`, `ticket-stage-runner.ts`, `continuationWorkerProof`, `Ticket`, `coordination.ts`, `requireProof`, `github-readiness.ts`, `deploy-command.ts`, `change-scope.ts`, `repair-session-receipt.ts`, `project-bindings.ts`, `scheduled-work.ts`, `service-health.ts`, `project-bindings-config.ts`, `knowledge.ts`, `deploy-plan.ts`, `repair-session.ts`, `cms-handoff/capture.ts`, `worker-runtime.ts`, `index.ts`, `effect.ts`, `bound-writer.ts`, `.emit`, `original-git.ts`, `trial-proof.ts`, `candidate-build.ts`, `Incident`, `delivery-retry.ts`, `Engine`, `pre-tool-vendor-proof.ts`, `Store`, `outbox.ts`, `source-scan-archive.ts`, `cms-handoff/ledger.ts`, `ticket-evidence.ts`, `.getEffect`, `weekly-rollup.ts`, `ref_node_path`, `audit-plan-candidates.cjs`, `jira-time.ts`, `JiraIssuePublisher`, `brain-maintenance.ts`, `session-bridge.ts`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.04731232267464151 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_node_util`, `workKey`, `restart-writer.ts`, `TicketJob`, `decide-review.ts`, `digest`, `digest`, `queue-progress.ts`, `activeEffectId`, `run-retrospective.ts`, `statusField`, `sign-in-unpark.ts`, `github-check-selection.ts`, `App.tsx`, `failed-native-archive.ts`, `decide-review.ts`, `covered-alert/observe.ts`, `metadata-park-recheck.ts`, `linked-pickup.ts`, `sanitize`, `writer-admission.ts`, `marker-correction.ts`, `pnpm-age-violation.ts`, `ref_node_sqlite`, `assignment-poll.ts`, `ticket-stage-runner.ts`, `continuationWorkerProof`, `goal-reporting.ts`, `coordination.ts`, `ITDeskBlockers.tsx`, `github-readiness.ts`, `conflict-refresh-budget.ts`, `retrospective-subject.ts`, `incidents.ts`, `scheduled-work.ts`, `tracking-issue.ts`, `ref_node_crypto`, `landed-fix.ts`, `audit.ts`, `effect.ts`, `bound-writer.ts`, `WorkTime`, `original-git.ts`, `delivery-retry.ts`, `workflow-log/capture.ts`, `Store`, `outbox.ts`, `classify-marked-commits.ts`, `.getEffect`, `ref_node_path`, `observe-github-merges.ts`, `ownedPath`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.029393305439330542 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.06330005871990604 - nodes in this community are weakly interconnected._