# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1834 files · ~822,393 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10185 nodes · 46959 edges · 212 communities (203 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1451 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `45c6fdec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Conversation.tsx
- worker-runtime.ts
- digest
- .getEffect
- repair-selection.ts
- HistoryRefusal
- coordination.ts
- currentAssignment
- OfficeSnapshot
- vendor-readback-action.ts
- constellation-runtime.ts
- MapView.tsx
- observed.ts
- ref_node_path
- accept-stage-result.ts
- knowledge.ts
- App.tsx
- http/context.ts
- resume-arrivals.ts
- command
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- ref_node_crypto
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- notifications.ts
- incidents.ts
- scheduled-work.ts
- stopped-card/eligible.ts
- stopped-record.ts
- github-workflows.ts
- requests.ts
- jira-stage.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- knowledge/routes.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- cms-handoff/capture.ts
- trial-proof.ts
- TicketJob
- activeEffectId
- setup-stop-cap.ts
- clock.ts
- ref_zod
- queue-repairs.ts
- unsettledEffects
- owner-merged-stopped.ts
- features/commands.ts
- Ticket
- repair-activation.ts
- covered-alert/observe.ts
- service-plist.ts
- WorkClaim
- enrollment-gate.ts
- scheduled-captures.ts
- shared.ts
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- app-config.ts
- maintenance/maintenance.ts
- JiraIssuePublisher
- local-config.ts
- subjectKey
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- commit-object.ts
- assignment-context.ts
- backup-stores.ts
- projects.ts
- owned-artifact.ts
- trial-provider.ts
- readBoundedBytesNoFollowSync
- controller-runtime.ts
- jira-to-do.ts
- ControlStore
- scheduler.ts
- index.tsx
- indeterminate
- .emit
- common.cjs
- store/effects.ts
- quota-writer-attribution.ts
- merge-wiki-sync.cjs
- recover-source-scan.ts
- sanitize
- process.ts
- observe-github-merges.ts
- assign-unowned-issue.ts
- linked-pickup.ts
- QuestionStepper.tsx
- security.ts
- write-boundary.ts
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- engine.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- recover-it-handoff.ts
- on-merge-sync.cjs
- accessibility-sources.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- outbox.ts
- github-check-selection.ts
- OfficeSnapshot
- EffectIntent
- observe-prs.ts
- cost-ledger.ts
- poll-timings.ts
- featureById
- session-bridge.ts
- harness-baseline.ts
- recovery-read-scope.ts
- recover-native.ts
- readiness/failed-check-diagnosis.ts
- timed-statements.ts
- own-work.ts
- control-store.ts
- sanitizeObject
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- Store
- redact-evidence.ts
- advance-recovery.ts
- session-scope.ts
- workflow-log/assignment.ts
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- quota/reconcile.ts
- audit.ts
- resume-after-sign-in.ts
- pr-body.ts
- failed-check-execution.ts
- push-credentials.ts
- merge-scanner-retry.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- resume-control.ts
- call-scope.ts
- original-evidence.ts
- claude-session-inventory.ts
- board-preflight.ts
- repoRoot
- intake-owner.ts
- reconcile-merges.cjs
- seeded-office-lessons.ts
- refresh-issue-state.cjs
- restoreInPlace
- compare-handoffs.ts
- bound-writer.ts
- admit-improvement.ts
- source-comparison-packet.ts
- assertDeliveryMayMutate
- salvage-worktree.ts
- maintenance-verified-draft.ts
- LiveSession
- transport.ts
- install-service.mjs
- effect.ts
- .activeClaims
- workflow-log/capture.ts
- validate_pr_body.cjs
- judge-resumes.ts
- unit-test-scope.mjs
- executable-acl.ts
- workflow-recovery-audit.ts
- extract-worker.mjs
- harness-parked-card.ts
- validate_wiki_pr_body.cjs
- packed-consumer-pnpm.ts
- DeploymentFence
- InFlightOperations
- marker-correction.ts
- ticket-evidence.ts
- command-registry.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- Execute
- session-snapshot-cleanup.ts
- assignment-poll.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 711 edges
2. `TicketJob` - 404 edges
3. `digest()` - 305 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 202 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 153 edges
9. `OfficeSnapshot` - 153 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (212 total, 9 thin omitted)

### Community 0 - "Conversation.tsx"
Cohesion: 0.12
Nodes (30): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+22 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (35): candidateWorkspaceEnvironment(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), LOCAL_BINDINGS (+27 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (113): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+105 more)

### Community 3 - ".getEffect"
Cohesion: 0.07
Nodes (70): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), quotaEffects(), readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+62 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (40): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), effort (+32 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (63): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+55 more)

### Community 6 - "coordination.ts"
Cohesion: 0.08
Nodes (57): MergeNotifications, reconcileNoticeConfirmations(), pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission() (+49 more)

### Community 7 - "currentAssignment"
Cohesion: 0.04
Nodes (169): inspect(), resumeReviewedMerge(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+161 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (95): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+87 more)

### Community 9 - "vendor-readback-action.ts"
Cohesion: 0.06
Nodes (68): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), currentTerminalCandidates(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+60 more)

### Community 10 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 12 - "observed.ts"
Cohesion: 0.06
Nodes (75): DeclaredReviewInput, WriterHandoff, commit(), positiveProviderId(), workflowComparison(), lessonInProject(), synchronizeMethods(), checkInput() (+67 more)

### Community 13 - "ref_node_path"
Cohesion: 0.04
Nodes (91): ctoInputIdentityMatches(), ctoInputRecovered(), outputs, Candidate, recordedPush(), readRejection(), settledPushBoundary(), ghLogCacheEvidence() (+83 more)

### Community 14 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (114): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), unownedFinding(), DECISION_KINDS, needsDecision(), acceptStageResult() (+106 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.09
Nodes (38): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), Binding (+30 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (56): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+48 more)

### Community 17 - "http/context.ts"
Cohesion: 0.17
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (68): restartStoppedWriters(), unchangedSinceAccepted(), coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites() (+60 more)

### Community 19 - "command"
Cohesion: 0.05
Nodes (73): CitationSchema, SourceVersions, inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+65 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+43 more)

### Community 21 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), WRITER_STAGES, ActionStores, currentContract(), Finding, finding(), readback (+58 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.10
Nodes (32): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), routeFault(), authorizeRepair() (+24 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+49 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (96): ProjectCard, effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+88 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+31 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (54): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+46 more)

### Community 28 - "ref_node_crypto"
Cohesion: 0.05
Nodes (66): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+58 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+15 more)

### Community 30 - "index.ts"
Cohesion: 0.06
Nodes (52): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+44 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (87): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), CONTROLLER_RUNTIME, ControllerStartCheck (+79 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 33 - "notifications.ts"
Cohesion: 0.06
Nodes (39): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+31 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+39 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (61): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+53 more)

### Community 36 - "stopped-card/eligible.ts"
Cohesion: 0.07
Nodes (44): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), writerRestartPending(), hasLaneEffect(), readBackLegacyLane() (+36 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 39 - "requests.ts"
Cohesion: 0.05
Nodes (75): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+67 more)

### Community 40 - "jira-stage.ts"
Cohesion: 0.07
Nodes (47): jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA(), QACoverage (+39 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody() (+45 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (57): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+49 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (81): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+73 more)

### Community 44 - "knowledge/routes.ts"
Cohesion: 0.11
Nodes (20): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+12 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.18
Nodes (13): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, decode(), instant, observation, positive, sha256 (+5 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (38): checkRepairTarget(), health, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin, Pin (+30 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (65): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+57 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.13
Nodes (37): keychainKeySource(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+29 more)

### Community 49 - "TicketJob"
Cohesion: 0.04
Nodes (85): writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+77 more)

### Community 50 - "activeEffectId"
Cohesion: 0.08
Nodes (75): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+67 more)

### Community 51 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (31): waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA() (+23 more)

### Community 52 - "clock.ts"
Cohesion: 0.18
Nodes (13): dailyReviewDate(), reviewWeekday(), SeenReports, WAITING, waitingReport(), EASTERN, easternDay(), easternDayFormatter (+5 more)

### Community 53 - "ref_zod"
Cohesion: 0.05
Nodes (78): ActionFact, ActionFactSchema, DATA, checkIncidents(), incident, ledger, ObservedIncident, Owners (+70 more)

### Community 54 - "queue-repairs.ts"
Cohesion: 0.10
Nodes (39): removeAdoptedClone(), namedRepairIds(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), originalReview(), diagnosisStop (+31 more)

### Community 55 - "unsettledEffects"
Cohesion: 0.13
Nodes (24): deliveryRetryDecisions(), quotaReplayBlocker(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate(), WriterEvidence (+16 more)

### Community 56 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.19
Nodes (22): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+14 more)

### Community 58 - "Ticket"
Cohesion: 0.07
Nodes (51): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+43 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.12
Nodes (43): ActiveEntry, RouteEntry, checkpointPublisher(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+35 more)

### Community 60 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (102): Execute, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment() (+94 more)

### Community 61 - "service-plist.ts"
Cohesion: 0.12
Nodes (28): releaseIdentity(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+20 more)

### Community 62 - "WorkClaim"
Cohesion: 0.09
Nodes (34): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+26 more)

### Community 63 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (19): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+11 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (56): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+48 more)

### Community 65 - "shared.ts"
Cohesion: 0.06
Nodes (70): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), GoalInput, DailyCTOSummary, GoalProgress (+62 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (76): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+68 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+45 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.06
Nodes (48): BoundedRead, CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES, CacheWriteDuration, CODEX_ROWS, codexPriceRef() (+40 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.07
Nodes (109): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+101 more)

### Community 71 - "app-config.ts"
Cohesion: 0.10
Nodes (31): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+23 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (54): qualify(), maintenancePolicies(), CheckpointEligibility, reconcileSourceScan(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+46 more)

### Community 73 - "JiraIssuePublisher"
Cohesion: 0.13
Nodes (9): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain() (+1 more)

### Community 74 - "local-config.ts"
Cohesion: 0.09
Nodes (41): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+33 more)

### Community 75 - "subjectKey"
Cohesion: 0.09
Nodes (42): actionFacts(), citationFault(), sourceVersions(), dismiss(), dismissalLapse(), invalidateDismissals(), eventId(), recordIncidentEvent() (+34 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview() (+16 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (52): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+44 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (62): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+54 more)

### Community 79 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 80 - "assignment-context.ts"
Cohesion: 0.11
Nodes (23): assertUnpublishedEffects(), casePacket(), originalCase(), refusal, assessment, caseAssessment, commit, readCaseAssessment() (+15 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "projects.ts"
Cohesion: 0.09
Nodes (32): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, CmsSourceHandoffPolicy, officeConfigRoute() (+24 more)

### Community 83 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (25): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done() (+17 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.14
Nodes (37): OFFICE_REPOSITORY, Bot, positive(), repo, requireProof(), sha(), TrialGitHub, web (+29 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, alive(), ControllerMachine, option(), realMachine() (+7 more)

### Community 87 - "jira-to-do.ts"
Cohesion: 0.24
Nodes (15): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+7 more)

### Community 88 - "ControlStore"
Cohesion: 0.17
Nodes (5): DailyCTO, Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (95): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery() (+87 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - ".emit"
Cohesion: 0.08
Nodes (60): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+52 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "store/effects.ts"
Cohesion: 0.14
Nodes (11): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback, EffectVerification (+3 more)

### Community 95 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "recover-source-scan.ts"
Cohesion: 0.08
Nodes (29): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, CaptureRecipient (+21 more)

### Community 98 - "sanitize"
Cohesion: 0.14
Nodes (26): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+18 more)

### Community 99 - "process.ts"
Cohesion: 0.09
Nodes (45): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence() (+37 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 101 - "assign-unowned-issue.ts"
Cohesion: 0.10
Nodes (33): defaultPickupStatus(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+25 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (85): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+77 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 104 - "security.ts"
Cohesion: 0.04
Nodes (82): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+74 more)

### Community 105 - "write-boundary.ts"
Cohesion: 0.06
Nodes (62): GitHubAppConfig, appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp (+54 more)

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (22): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, RollupResult (+14 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.03
Nodes (83): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+75 more)

### Community 110 - "engine.ts"
Cohesion: 0.05
Nodes (41): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+33 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 116 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (87): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+79 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (70): guidanceExcerpt(), digest(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext(), LessonBrainAudit, LessonBrainOverlap (+62 more)

### Community 120 - "original-git.ts"
Cohesion: 0.11
Nodes (46): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+38 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.05
Nodes (59): configureNotices(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+51 more)

### Community 123 - "outbox.ts"
Cohesion: 0.06
Nodes (51): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+43 more)

### Community 124 - "github-check-selection.ts"
Cohesion: 0.23
Nodes (18): checksFailed(), checksPassed(), checksPending(), CheckStillFinishing, CurrentChecksWait, currentMergeChecks(), pass(), pending() (+10 more)

### Community 125 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (46): NO_RECORD, knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+38 more)

### Community 126 - "EffectIntent"
Cohesion: 0.07
Nodes (45): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, number() (+37 more)

### Community 127 - "observe-prs.ts"
Cohesion: 0.14
Nodes (27): retireBotClosedPRs(), intentState(), observeMetadataParks(), sentState(), resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait() (+19 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.07
Nodes (65): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), costLedger(), summary() (+57 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "featureById"
Cohesion: 0.18
Nodes (10): featureById(), Link, linkFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, featureRoute() (+2 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (43): quotaLinkedPR(), openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap (+35 more)

### Community 134 - "recover-native.ts"
Cohesion: 0.06
Nodes (48): project, [projectId, jobId, ...extra], [id, job, ...extra], project, harperReviewed(), maintenanceAction(), BrainStatusSchema, identity (+40 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (20): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+12 more)

### Community 136 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 137 - "own-work.ts"
Cohesion: 0.16
Nodes (19): nextAttemptAt(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld (+11 more)

### Community 138 - "control-store.ts"
Cohesion: 0.15
Nodes (8): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 139 - "sanitizeObject"
Cohesion: 0.09
Nodes (37): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+29 more)

### Community 140 - "request.ts"
Cohesion: 0.09
Nodes (61): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), REBASE, rebaseArgs() (+53 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "Store"
Cohesion: 0.03
Nodes (112): pendingQuotaWriter(), NOT_RETRYABLE, StoppedWriter, WriterRestartCandidate, writerRestarted(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+104 more)

### Community 144 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (17): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+9 more)

### Community 145 - "advance-recovery.ts"
Cohesion: 0.23
Nodes (13): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+5 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "workflow-log/assignment.ts"
Cohesion: 0.40
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), inspectWorkflowLog(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "quota/reconcile.ts"
Cohesion: 0.38
Nodes (9): quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), assertOwnership(), boundCodexArguments() (+1 more)

### Community 154 - "audit.ts"
Cohesion: 0.14
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 155 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 156 - "pr-body.ts"
Cohesion: 0.29
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 157 - "failed-check-execution.ts"
Cohesion: 0.32
Nodes (10): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+2 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.21
Nodes (13): KeychainKeySource, Execute, assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+5 more)

### Community 159 - "merge-scanner-retry.ts"
Cohesion: 0.44
Nodes (8): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs()

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (33): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+25 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 163 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 164 - "call-scope.ts"
Cohesion: 0.05
Nodes (71): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+63 more)

### Community 165 - "original-evidence.ts"
Cohesion: 0.12
Nodes (24): decode(), Native, NativeRead, nativeReads(), attemptArchive(), Original, originalCacheObservation(), earliestWorkers() (+16 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "board-preflight.ts"
Cohesion: 0.10
Nodes (39): hasOrdinaryLaneWrite(), restoreBlockedDecision(), assertBoardAdmissionClaim(), blockedBoardEpisodeId(), blockedBoardHistory(), blockedBoardId(), completedBoardContinuation(), completedRequestClaim() (+31 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "intake-owner.ts"
Cohesion: 0.38
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded()

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 175 - "bound-writer.ts"
Cohesion: 0.09
Nodes (31): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+23 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (60): GitHubOperations, writerRefused(), writerSuccessor(), hasIssueBody(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+52 more)

### Community 177 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 178 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (63): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+55 more)

### Community 179 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 180 - "maintenance-verified-draft.ts"
Cohesion: 0.52
Nodes (5): maintenanceVerifiedDraft(), returnDraftToPromotion(), latestProposalGroup(), settledDraftStep(), Step

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 183 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 184 - "effect.ts"
Cohesion: 0.08
Nodes (43): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+35 more)

### Community 185 - ".activeClaims"
Cohesion: 0.12
Nodes (25): recoverCTOInput(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+17 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (23): logArchiveLimit, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+15 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (39): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+31 more)

### Community 189 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 190 - "executable-acl.ts"
Cohesion: 0.38
Nodes (5): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 191 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 196 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 198 - "marker-correction.ts"
Cohesion: 0.09
Nodes (49): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+41 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "Execute"
Cohesion: 0.24
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (35): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+27 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `worker-runtime.ts`, `digest`, `.getEffect`, `HistoryRefusal`, `coordination.ts`, `currentAssignment`, `vendor-readback-action.ts`, `observed.ts`, `ref_node_path`, `accept-stage-result.ts`, `knowledge.ts`, `resume-arrivals.ts`, `command`, `investigations/ledger.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `ref_node_crypto`, `index.ts`, `OfficeScene.tsx`, `notifications.ts`, `scheduled-work.ts`, `stopped-card/eligible.ts`, `github-workflows.ts`, `requests.ts`, `jira-stage.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `knowledge/routes.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `trial-proof.ts`, `TicketJob`, `activeEffectId`, `setup-stop-cap.ts`, `clock.ts`, `ref_zod`, `queue-repairs.ts`, `unsettledEffects`, `owner-merged-stopped.ts`, `features/commands.ts`, `Ticket`, `repair-activation.ts`, `covered-alert/observe.ts`, `WorkClaim`, `enrollment-gate.ts`, `scheduled-captures.ts`, `shared.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `maintenance/maintenance.ts`, `JiraIssuePublisher`, `subjectKey`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `assignment-context.ts`, `owned-artifact.ts`, `trial-provider.ts`, `scheduler.ts`, `indeterminate`, `.emit`, `store/effects.ts`, `recover-source-scan.ts`, `sanitize`, `process.ts`, `observe-github-merges.ts`, `assign-unowned-issue.ts`, `linked-pickup.ts`, `write-boundary.ts`, `weekly-rollup.ts`, `agents.ts`, `engine.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `recover-it-handoff.ts`, `accessibility-sources.ts`, `lesson-selection.ts`, `original-git.ts`, `http/commands.ts`, `outbox.ts`, `OfficeSnapshot`, `EffectIntent`, `cost-ledger.ts`, `featureById`, `recover-native.ts`, `readiness/failed-check-diagnosis.ts`, `own-work.ts`, `control-store.ts`, `sanitizeObject`, `request.ts`, `advance-recovery.ts`, `workflow-log/assignment.ts`, `resume-after-sign-in.ts`, `pr-body.ts`, `push-credentials.ts`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `original-evidence.ts`, `board-preflight.ts`, `intake-owner.ts`, `bound-writer.ts`, `admit-improvement.ts`, `source-comparison-packet.ts`, `assertDeliveryMayMutate`, `maintenance-verified-draft.ts`, `effect.ts`, `.activeClaims`, `workflow-log/capture.ts`, `judge-resumes.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `Execute`, `assignment-poll.ts`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `Conversation.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11522198731501057 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `digest`, `.getEffect`, `recovery-read-scope.ts`, `HistoryRefusal`, `coordination.ts`, `currentAssignment`, `vendor-readback-action.ts`, `readiness/failed-check-diagnosis.ts`, `OfficeSnapshot`, `request.ts`, `ref_node_path`, `accept-stage-result.ts`, `Store`, `App.tsx`, `resume-arrivals.ts`, `workflow-log/assignment.ts`, `stopped-record.ts`, `delivery-retry.ts`, `quota/reconcile.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `pr-body.ts`, `merge-scanner-retry.ts`, `notifications.ts`, `scheduled-work.ts`, `stopped-card/eligible.ts`, `original-evidence.ts`, `call-scope.ts`, `board-preflight.ts`, `requests.ts`, `recover-native.ts`, `bound-writer.ts`, `assertDeliveryMayMutate`, `activeEffectId`, `maintenance-verified-draft.ts`, `queue-repairs.ts`, `unsettledEffects`, `effect.ts`, `owner-merged-stopped.ts`, `workflow-log/capture.ts`, `covered-alert/observe.ts`, `WorkClaim`, `enrollment-gate.ts`, `harness-parked-card.ts`, `run-retrospective.ts`, `shared.ts`, `marker-correction.ts`, `officeTime`, `assignment-context.ts`, `Execute`, `scheduler.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `original-git.ts`, `outbox.ts`, `github-check-selection.ts`, `OfficeSnapshot`, `observe-prs.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061581920903954805 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `worker-runtime.ts`, `digest`, `readiness/failed-check-diagnosis.ts`, `own-work.ts`, `vendor-readback-action.ts`, `sanitizeObject`, `ref_node_path`, `knowledge.ts`, `redact-evidence.ts`, `Store`, `resume-arrivals.ts`, `investigations/ledger.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `service-health.ts`, `index.ts`, `notifications.ts`, `spawn-command.ts`, `scheduled-work.ts`, `github-workflows.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `unsettledEffects`, `Ticket`, `pnpm-age-violation.ts`, `marker-correction.ts`, `subjectKey`, `trial-comment.ts`, `.emit`, `store/effects.ts`, `process.ts`, `linked-pickup.ts`, `security.ts`, `agents.ts`, `recover-it-handoff.ts`, `outbox.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.053210325225980806 - nodes in this community are weakly interconnected._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.07192982456140351 - nodes in this community are weakly interconnected._