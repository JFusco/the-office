# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1716 files · ~762,714 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9377 nodes · 43209 edges · 202 communities (194 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f380dc00`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- judge-resumes.ts
- project-graphql.ts
- activeEffectId
- sanitize
- metadata-admission.ts
- board-preflight.ts
- deliveryInputSha256
- index.ts
- Store
- index.tsx
- officeTime
- write-boundary.ts
- command
- route-activation.ts
- ticket-stage-runner.ts
- resume-reconciliation.ts
- holdReason
- jiraBinding
- state-parts.ts
- App.tsx
- OfficeSnapshot
- stopped-record.ts
- park-writes.ts
- superseded-wiki-pr.ts
- bot-redo/reconcile.ts
- recovery-read-scope.ts
- MaintenanceRun
- .getEffect
- PMQueue.tsx
- store.ts
- admit-repair-waits.ts
- ref_zod
- record-trigger.ts
- source-scan-archive.ts
- ref_node_crypto
- incidents.ts
- handsOff
- daily-cto.ts
- HistoryRefusal
- coordination.ts
- features/workflow.ts
- MapView.tsx
- trial-comment.ts
- pre-tool-vendor-readback.ts
- app-readiness.ts
- original-cache.ts
- Conversation.tsx
- cx
- owned-artifact.ts
- outbox.ts
- security.ts
- .emit
- dependency-bots/adopt.ts
- scheduler.ts
- jira-time.ts
- deploy.ts
- scheduled-captures.ts
- readback-evidence.ts
- blocker-followups.ts
- request.ts
- weekly-rollup.ts
- cms-handoff/capture.ts
- OfficeScene.tsx
- features.ts
- delivery-retry.ts
- assignments.ts
- JiraIssuePublisher
- continuation-evidence.ts
- assignment-poll.ts
- source-review-evidence.ts
- own-work.ts
- api-routes.ts
- quota-writer-attribution.ts
- deploy-command.ts
- deploy-plan.ts
- github.ts
- Offices
- feature-handoff.ts
- delivery-authority.ts
- cost-ledger.ts
- inspect.ts
- lesson-selection.ts
- backup-stores.ts
- commit-object.ts
- work.ts
- retire-backlogged.ts
- credential-patterns.ts
- shared.ts
- workflow-log/assignment.ts
- serve-graph.cjs
- original-git.ts
- dependabot-tracker-timeline.ts
- RecoveryReadEvidence
- command-registry.ts
- TelemetryPanel.tsx
- redact-evidence.ts
- server/cli.ts
- provider-observation.ts
- call-scope.ts
- install-service.mjs
- TicketJob
- ref_node_child_process
- wait-idle.ts
- conflict-refresh-budget.ts
- ticket-evidence.ts
- restart-writer.ts
- marker-correction.ts
- backup-stores.ts
- service-health.ts
- highestStableAtLeast
- Ticket
- harnessDelivers
- session-context-file.ts
- investigations/ledger.ts
- run-accounting.ts
- engine.ts
- QuestionDialogHost.tsx
- local-config.ts
- store/effects.ts
- on-merge-sync.cjs
- .save
- projects.ts
- archive-plan.cjs
- marker-adoption.ts
- observe-github-merges.ts
- office-config.ts
- scheduled-work.ts
- projectPolicy
- pilot-delivery.ts
- Coordinator
- session-bridge.ts
- audit-plan-candidates.cjs
- digest
- follow-production.ts
- maintenance/maintenance.ts
- Execute
- pre-tool-command-inventory.py
- hashlib
- github-check-selection.ts
- Goals.tsx
- knowledge.ts
- process.ts
- indeterminate
- validate-stage.ts
- LaunchDescription.swift
- telemetry/report.ts
- refresh-issue-state.cjs
- ref_node_crypto
- writer-admission.ts
- sign-in-unpark.ts
- harness-baseline.ts
- viewer.js
- release-marker-policy.ts
- worker-runtime.ts
- timed-statements.ts
- bare-value.ts
- common.cjs
- source-review-boundary.ts
- operationPaths
- checkout-status.ts
- WorkerRuntime
- Refused
- session-scope.ts
- audit.ts
- Library.tsx
- credential-spans.ts
- session-context-lines.ts
- write-credential-scope.ts
- unit-test-scope.mjs
- interrupted-work-recovery.ts
- call-ledger.ts
- currentAssignment
- reconcile-merges.cjs
- LiveSession
- incident-command.ts
- on-merge-sync.cjs
- transport.ts
- pre-push-boundary.ts
- agents.ts
- session-snapshot-cleanup.ts
- demand-facts.ts
- bounded-diagnostics.ts
- unblock-brief.ts
- restoreInPlace
- preferences-store.ts
- validate_pr_body.cjs
- ref_node_path
- claude-session-inventory.ts
- controller-runtime.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- .transaction
- admit-improvement.ts
- DeploymentFence
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 661 edges
2. `TicketJob` - 399 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 143 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (202 total, 8 thin omitted)

### Community 0 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 1 - "project-graphql.ts"
Cohesion: 0.06
Nodes (93): recheckBasePreflight(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), LaneOperation (+85 more)

### Community 2 - "activeEffectId"
Cohesion: 0.08
Nodes (61): coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), observeOriginal() (+53 more)

### Community 3 - "sanitize"
Cohesion: 0.05
Nodes (67): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+59 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (111): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+103 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.10
Nodes (61): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), laneEffectKey(), readStatusEffect(), hasStatusWriteReceipt(), restoreBlockedDecision(), blockEffects(), BlockReadPhase (+53 more)

### Community 6 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (84): assertRecoveredImplementationApproach(), deliveryTask(), DISCOVERY_GUIDANCE, quotaWriterReview(), verifyQuotaWriterReview(), compactSteps(), byteDigest(), pathWithin() (+76 more)

### Community 7 - "index.ts"
Cohesion: 0.07
Nodes (33): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+25 more)

### Community 8 - "Store"
Cohesion: 0.07
Nodes (54): protectedAlertOriginal(), recognized, DependencyBot, RefusalMemo, checking, MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, busy() (+46 more)

### Community 9 - "index.tsx"
Cohesion: 0.05
Nodes (94): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+86 more)

### Community 10 - "officeTime"
Cohesion: 0.06
Nodes (117): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+109 more)

### Community 11 - "write-boundary.ts"
Cohesion: 0.06
Nodes (48): TrackerEffects, GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute (+40 more)

### Community 12 - "command"
Cohesion: 0.05
Nodes (62): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+54 more)

### Community 13 - "route-activation.ts"
Cohesion: 0.08
Nodes (51): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+43 more)

### Community 14 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (57): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+49 more)

### Community 15 - "resume-reconciliation.ts"
Cohesion: 0.13
Nodes (22): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), recordedReadOnlyStop(), Attempt, LOCAL_STAGES, needsResumeReconciliation() (+14 more)

### Community 16 - "holdReason"
Cohesion: 0.04
Nodes (161): idle(), observePrerequisites(), PrerequisitesSchema, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+153 more)

### Community 17 - "jiraBinding"
Cohesion: 0.06
Nodes (69): blocks(), commentMarkdown(), commentWords(), markdownWords(), storedWords(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY (+61 more)

### Community 18 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 19 - "App.tsx"
Cohesion: 0.05
Nodes (55): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+47 more)

### Community 20 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 21 - "stopped-record.ts"
Cohesion: 0.08
Nodes (54): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+46 more)

### Community 22 - "park-writes.ts"
Cohesion: 0.06
Nodes (96): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+88 more)

### Community 23 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (46): abandon(), assertOpenSnapshot(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep, continueSupersededWikiPR() (+38 more)

### Community 24 - "bot-redo/reconcile.ts"
Cohesion: 0.10
Nodes (52): awaitingContainment(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB (+44 more)

### Community 25 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+33 more)

### Community 26 - "MaintenanceRun"
Cohesion: 0.08
Nodes (33): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+25 more)

### Community 27 - ".getEffect"
Cohesion: 0.04
Nodes (99): defaultPickupStatus(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry() (+91 more)

### Community 28 - "PMQueue.tsx"
Cohesion: 0.05
Nodes (89): writerOutbox(), jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress (+81 more)

### Community 29 - "store.ts"
Cohesion: 0.04
Nodes (104): currentBoundWorker(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+96 more)

### Community 30 - "admit-repair-waits.ts"
Cohesion: 0.07
Nodes (61): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+53 more)

### Community 31 - "ref_zod"
Cohesion: 0.14
Nodes (20): savedStageCompletion(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus (+12 more)

### Community 32 - "record-trigger.ts"
Cohesion: 0.09
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+31 more)

### Community 33 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (17): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, sealed, ArchiveBinding, origin, ScanOrigin (+9 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.13
Nodes (58): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+50 more)

### Community 35 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+44 more)

### Community 36 - "handsOff"
Cohesion: 0.08
Nodes (73): backlogPromotionActionFields(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest (+65 more)

### Community 37 - "daily-cto.ts"
Cohesion: 0.07
Nodes (33): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+25 more)

### Community 38 - "HistoryRefusal"
Cohesion: 0.08
Nodes (55): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+47 more)

### Community 39 - "coordination.ts"
Cohesion: 0.11
Nodes (33): reconcileNoticeConfirmations(), automaticPickupStatus(), compatible(), dependencyCompletionKey(), issueKey(), PrerequisiteSchema, validatePrerequisites(), BrainFollowup (+25 more)

### Community 40 - "features/workflow.ts"
Cohesion: 0.08
Nodes (61): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+53 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 42 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 43 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (49): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+41 more)

### Community 44 - "app-readiness.ts"
Cohesion: 0.08
Nodes (17): GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+9 more)

### Community 45 - "original-cache.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 46 - "Conversation.tsx"
Cohesion: 0.11
Nodes (31): ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage() (+23 more)

### Community 47 - "cx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 48 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (26): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), accountKey(), currentSubscription() (+18 more)

### Community 49 - "outbox.ts"
Cohesion: 0.12
Nodes (36): githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved() (+28 more)

### Community 50 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 51 - ".emit"
Cohesion: 0.08
Nodes (39): configureChannelNotices(), configureNotices(), recoverCTOInput(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+31 more)

### Community 52 - "dependency-bots/adopt.ts"
Cohesion: 0.09
Nodes (30): closesIssue(), linkPR(), dependabotPR(), ensureTrackingIssue(), findTrackingIssue(), issueTarget(), receipt(), trackingIssueBody() (+22 more)

### Community 53 - "scheduler.ts"
Cohesion: 0.06
Nodes (29): Clock, systemClock, OfficeCapacity, checkpointLabel(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler (+21 more)

### Community 54 - "jira-time.ts"
Cohesion: 0.06
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 55 - "deploy.ts"
Cohesion: 0.10
Nodes (38): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+30 more)

### Community 56 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (43): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), createFeature(), assessmentSignal(), AssessmentSignals (+35 more)

### Community 57 - "readback-evidence.ts"
Cohesion: 0.05
Nodes (74): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents (+66 more)

### Community 58 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (68): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+60 more)

### Community 59 - "request.ts"
Cohesion: 0.12
Nodes (33): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+25 more)

### Community 60 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (31): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+23 more)

### Community 61 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 62 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (55): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+47 more)

### Community 63 - "features.ts"
Cohesion: 0.12
Nodes (27): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+19 more)

### Community 64 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+49 more)

### Community 65 - "assignments.ts"
Cohesion: 0.08
Nodes (34): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+26 more)

### Community 66 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 67 - "continuation-evidence.ts"
Cohesion: 0.07
Nodes (77): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+69 more)

### Community 68 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (45): currentOutbox(), refreshBacklogPromotionOutbox(), retryCandidateCleanup(), promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone(), goneQuery() (+37 more)

### Community 69 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (60): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+52 more)

### Community 70 - "own-work.ts"
Cohesion: 0.11
Nodes (26): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+18 more)

### Community 71 - "api-routes.ts"
Cohesion: 0.16
Nodes (18): implementationContinuationRoute(), goalHistory(), saveGoal(), apiRoute(), codeGraphBlob(), exec, Git, git() (+10 more)

### Community 72 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+14 more)

### Community 73 - "deploy-command.ts"
Cohesion: 0.09
Nodes (37): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+29 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (37): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+29 more)

### Community 75 - "github.ts"
Cohesion: 0.05
Nodes (75): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+67 more)

### Community 76 - "Offices"
Cohesion: 0.10
Nodes (6): QuestionNotifications, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart(), SessionBridge

### Community 77 - "feature-handoff.ts"
Cohesion: 0.15
Nodes (20): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+12 more)

### Community 78 - "delivery-authority.ts"
Cohesion: 0.22
Nodes (13): outputs, quotaObserver(), writer(), pendingQuotaWriter(), writerRestarted(), coveredAuthority(), deliveryAdmission(), adoptedQuotaWriter() (+5 more)

### Community 79 - "cost-ledger.ts"
Cohesion: 0.05
Nodes (77): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), captureCost(), costLedger() (+69 more)

### Community 80 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 81 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (28): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+20 more)

### Community 82 - "backup-stores.ts"
Cohesion: 0.26
Nodes (10): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+2 more)

### Community 83 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 84 - "work.ts"
Cohesion: 0.14
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+10 more)

### Community 85 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (35): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+27 more)

### Community 86 - "credential-patterns.ts"
Cohesion: 0.11
Nodes (17): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+9 more)

### Community 87 - "shared.ts"
Cohesion: 0.04
Nodes (75): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, knowledgeOutbox() (+67 more)

### Community 88 - "workflow-log/assignment.ts"
Cohesion: 0.27
Nodes (12): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+4 more)

### Community 89 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 90 - "original-git.ts"
Cohesion: 0.18
Nodes (28): Classification, fetchMissingTips(), Git, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+20 more)

### Community 91 - "dependabot-tracker-timeline.ts"
Cohesion: 0.31
Nodes (8): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor(), trackerStatusEventFields

### Community 93 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 94 - "TelemetryPanel.tsx"
Cohesion: 0.12
Nodes (30): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+22 more)

### Community 95 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (17): deliveryRetryDecisions(), WriterEvidence, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, ProjectObservation, LANES (+9 more)

### Community 97 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 98 - "call-scope.ts"
Cohesion: 0.08
Nodes (50): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+42 more)

### Community 99 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 100 - "TicketJob"
Cohesion: 0.04
Nodes (92): writerRestartInstruction(), assertNoModelFallback(), originalBoardWrite(), settleOriginalBoard(), AlertContext, pendingCoveredBinding(), BOARD_RULE, conflictRefreshInstruction() (+84 more)

### Community 101 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 102 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 103 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 104 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 105 - "restart-writer.ts"
Cohesion: 0.12
Nodes (34): quotaEffects(), readQuotaEffects(), quotaOriginal(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker(), restartStoppedWriters() (+26 more)

### Community 106 - "marker-correction.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+44 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 108 - "service-health.ts"
Cohesion: 0.06
Nodes (44): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+36 more)

### Community 109 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 110 - "Ticket"
Cohesion: 0.07
Nodes (41): stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations (+33 more)

### Community 111 - "harnessDelivers"
Cohesion: 0.07
Nodes (63): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite() (+55 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 113 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (50): diagnosticSnapshot(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+42 more)

### Community 114 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+44 more)

### Community 115 - "engine.ts"
Cohesion: 0.07
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 116 - "QuestionDialogHost.tsx"
Cohesion: 0.28
Nodes (12): FeatureQuestionProjection, OutboxQuestionRound(), send(), nextQuestion(), orderedQuestions(), questionKey(), questionUrl(), QuestionDialogHost() (+4 more)

### Community 117 - "local-config.ts"
Cohesion: 0.09
Nodes (39): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeJql(), projectListScope(), goalEvidencePath(), AlertAssessor, assertAlertAssessors() (+31 more)

### Community 118 - "store/effects.ts"
Cohesion: 0.06
Nodes (40): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+32 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 120 - ".save"
Cohesion: 0.07
Nodes (71): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+63 more)

### Community 121 - "projects.ts"
Cohesion: 0.10
Nodes (21): project, [projectId, jobId, ...extra], [id, job, ...extra], project, intakeLocation(), LEGACY_JIRA_CONNECTION, file, project (+13 more)

### Community 122 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 123 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "office-config.ts"
Cohesion: 0.23
Nodes (12): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), OfficeConfigInputs, officeConfigSummary(), projectSettingsSummary() (+4 more)

### Community 127 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+38 more)

### Community 128 - "projectPolicy"
Cohesion: 0.09
Nodes (41): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+33 more)

### Community 129 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (44): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+36 more)

### Community 130 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 132 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 133 - "digest"
Cohesion: 0.07
Nodes (52): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+44 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 135 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (49): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+41 more)

### Community 136 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 138 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 139 - "hashlib"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 140 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (69): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+61 more)

### Community 141 - "Goals.tsx"
Cohesion: 0.11
Nodes (24): GoalProgress, officeDate(), SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load() (+16 more)

### Community 142 - "knowledge.ts"
Cohesion: 0.06
Nodes (38): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+30 more)

### Community 143 - "process.ts"
Cohesion: 0.10
Nodes (29): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+21 more)

### Community 145 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 147 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 149 - "LaunchDescription.swift"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 150 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 151 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 152 - "ref_node_crypto"
Cohesion: 0.17
Nodes (18): packedConsumerPnpmRepair(), sha256(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, harnessQuestion() (+10 more)

### Community 153 - "writer-admission.ts"
Cohesion: 0.17
Nodes (30): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+22 more)

### Community 154 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (44): plainWords(), tidy(), ReadableComment, MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), devUpdate(), HEADLINE (+36 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 158 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 159 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (55): candidateWorkspaceEnvironment(), ApproachSchema, followupAction(), githubFollowupPrompt(), concernsInvestigation(), HandoffEvidence, assignmentSubject(), Hash (+47 more)

### Community 164 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 166 - "bare-value.ts"
Cohesion: 0.16
Nodes (18): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), SIMPLE, Unit (+10 more)

### Community 170 - "common.cjs"
Cohesion: 0.11
Nodes (36): connections(), fs, main(), path, fs, main(), parse(), path (+28 more)

### Community 172 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 174 - "operationPaths"
Cohesion: 0.34
Nodes (10): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken(), removeDeployToken(), endDeployment() (+2 more)

### Community 176 - "checkout-status.ts"
Cohesion: 0.22
Nodes (8): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation()

### Community 177 - "WorkerRuntime"
Cohesion: 0.22
Nodes (3): FeatureReviewRunner, FeatureWorkflow, WorkerRuntime

### Community 178 - "Refused"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 180 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 183 - "audit.ts"
Cohesion: 0.08
Nodes (41): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+33 more)

### Community 184 - "Library.tsx"
Cohesion: 0.09
Nodes (36): guidanceExcerpt(), KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+28 more)

### Community 185 - "credential-spans.ts"
Cohesion: 0.11
Nodes (33): queryValue(), separatorEscapeAt(), apostropheEnd(), BARE, bareSpans(), credentialSpans(), genuineGap(), HEADER_VALUE (+25 more)

### Community 188 - "session-context-lines.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 189 - "write-credential-scope.ts"
Cohesion: 0.20
Nodes (15): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+7 more)

### Community 191 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 192 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 193 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 194 - "currentAssignment"
Cohesion: 0.10
Nodes (32): assessDeliveryAuthority(), resolveDeliveryWork(), accountQuotaWait(), assertUnpublishedEffects(), completedPreparation(), casePacket(), refusal, assessment (+24 more)

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 198 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 201 - "on-merge-sync.cjs"
Cohesion: 0.21
Nodes (21): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), FILE_STATUSES (+13 more)

### Community 203 - "transport.ts"
Cohesion: 0.13
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 204 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 207 - "agents.ts"
Cohesion: 0.04
Nodes (71): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+63 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 212 - "demand-facts.ts"
Cohesion: 0.11
Nodes (24): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), clip(), DEMAND_LIMIT, demandFacts(), key() (+16 more)

### Community 216 - "bounded-diagnostics.ts"
Cohesion: 0.33
Nodes (6): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 217 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 218 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 223 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 225 - "ref_node_path"
Cohesion: 0.07
Nodes (50): removeAdoptedClone(), Candidate, recordedPush(), readRejection(), settledPushBoundary(), adoptedReviewCandidate(), queueCIDiagnosis(), ciCheckout() (+42 more)

### Community 227 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 228 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (42): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+34 more)

### Community 230 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 232 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 234 - ".transaction"
Cohesion: 0.08
Nodes (41): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), DELAYS (+33 more)

### Community 238 - "admit-improvement.ts"
Cohesion: 0.22
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 240 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 247 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 248 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `judge-resumes.ts`, `project-graphql.ts`, `activeEffectId`, `sanitize`, `metadata-admission.ts`, `board-preflight.ts`, `deliveryInputSha256`, `write-boundary.ts`, `command`, `route-activation.ts`, `ticket-stage-runner.ts`, `resume-reconciliation.ts`, `holdReason`, `jiraBinding`, `state-parts.ts`, `OfficeSnapshot`, `park-writes.ts`, `superseded-wiki-pr.ts`, `bot-redo/reconcile.ts`, `MaintenanceRun`, `.getEffect`, `PMQueue.tsx`, `store.ts`, `admit-repair-waits.ts`, `ref_zod`, `record-trigger.ts`, `ref_node_crypto`, `handsOff`, `daily-cto.ts`, `HistoryRefusal`, `coordination.ts`, `features/workflow.ts`, `trial-comment.ts`, `pre-tool-vendor-readback.ts`, `cx`, `owned-artifact.ts`, `outbox.ts`, `.emit`, `dependency-bots/adopt.ts`, `scheduler.ts`, `jira-time.ts`, `deploy.ts`, `scheduled-captures.ts`, `readback-evidence.ts`, `blocker-followups.ts`, `request.ts`, `weekly-rollup.ts`, `cms-handoff/capture.ts`, `OfficeScene.tsx`, `delivery-retry.ts`, `assignments.ts`, `JiraIssuePublisher`, `continuation-evidence.ts`, `assignment-poll.ts`, `source-review-evidence.ts`, `own-work.ts`, `api-routes.ts`, `github.ts`, `Offices`, `feature-handoff.ts`, `delivery-authority.ts`, `cost-ledger.ts`, `inspect.ts`, `lesson-selection.ts`, `retire-backlogged.ts`, `shared.ts`, `workflow-log/assignment.ts`, `original-git.ts`, `dependabot-tracker-timeline.ts`, `redact-evidence.ts`, `provider-observation.ts`, `TicketJob`, `ticket-evidence.ts`, `restart-writer.ts`, `marker-correction.ts`, `service-health.ts`, `Ticket`, `harnessDelivers`, `investigations/ledger.ts`, `run-accounting.ts`, `engine.ts`, `store/effects.ts`, `.save`, `marker-adoption.ts`, `observe-github-merges.ts`, `scheduled-work.ts`, `projectPolicy`, `pilot-delivery.ts`, `session-bridge.ts`, `digest`, `follow-production.ts`, `maintenance/maintenance.ts`, `Execute`, `github-check-selection.ts`, `process.ts`, `indeterminate`, `validate-stage.ts`, `LaunchDescription.swift`, `telemetry/report.ts`, `ref_node_crypto`, `writer-admission.ts`, `sign-in-unpark.ts`, `worker-runtime.ts`, `source-review-boundary.ts`, `WorkerRuntime`, `write-credential-scope.ts`, `interrupted-work-recovery.ts`, `currentAssignment`, `agents.ts`, `demand-facts.ts`, `ref_node_path`, `controller-runtime.ts`, `.transaction`, `admit-improvement.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `judge-resumes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06918238993710692 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `activeEffectId`, `pilot-delivery.ts`, `metadata-admission.ts`, `board-preflight.ts`, `deliveryInputSha256`, `sanitize`, `Store`, `officeTime`, `github-check-selection.ts`, `holdReason`, `validate-stage.ts`, `App.tsx`, `stopped-record.ts`, `park-writes.ts`, `superseded-wiki-pr.ts`, `bot-redo/reconcile.ts`, `recovery-read-scope.ts`, `writer-admission.ts`, `sign-in-unpark.ts`, `PMQueue.tsx`, `store.ts`, `.getEffect`, `worker-runtime.ts`, `record-trigger.ts`, `MaintenanceRun`, `ref_node_crypto`, `handsOff`, `HistoryRefusal`, `coordination.ts`, `trial-comment.ts`, `outbox.ts`, `dependency-bots/adopt.ts`, `scheduler.ts`, `scheduled-captures.ts`, `readback-evidence.ts`, `request.ts`, `OfficeScene.tsx`, `delivery-retry.ts`, `interrupted-work-recovery.ts`, `currentAssignment`, `continuation-evidence.ts`, `assignment-poll.ts`, `feature-handoff.ts`, `delivery-authority.ts`, `inspect.ts`, `demand-facts.ts`, `retire-backlogged.ts`, `shared.ts`, `workflow-log/assignment.ts`, `original-git.ts`, `redact-evidence.ts`, `ref_node_path`, `call-scope.ts`, `conflict-refresh-budget.ts`, `restart-writer.ts`, `marker-correction.ts`, `service-health.ts`, `Ticket`, `harnessDelivers`, `marker-adoption.ts`, `observe-github-merges.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059028167433509145 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `projectPolicy`, `project-graphql.ts`, `pilot-delivery.ts`, `session-bridge.ts`, `digest`, `index.ts`, `maintenance/maintenance.ts`, `write-boundary.ts`, `ticket-stage-runner.ts`, `process.ts`, `holdReason`, `jiraBinding`, `validate-stage.ts`, `LaunchDescription.swift`, `MaintenanceRun`, `.getEffect`, `store.ts`, `admit-repair-waits.ts`, `worker-runtime.ts`, `source-scan-archive.ts`, `coordination.ts`, `features/workflow.ts`, `pre-tool-vendor-readback.ts`, `owned-artifact.ts`, `WorkerRuntime`, `.emit`, `jira-time.ts`, `deploy.ts`, `readback-evidence.ts`, `request.ts`, `weekly-rollup.ts`, `cms-handoff/capture.ts`, `write-credential-scope.ts`, `assignments.ts`, `JiraIssuePublisher`, `continuation-evidence.ts`, `source-review-evidence.ts`, `api-routes.ts`, `deploy-command.ts`, `deploy-plan.ts`, `github.ts`, `Offices`, `agents.ts`, `cost-ledger.ts`, `retire-backlogged.ts`, `original-git.ts`, `command-registry.ts`, `ref_node_path`, `provider-observation.ts`, `call-scope.ts`, `TicketJob`, `controller-runtime.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `service-health.ts`, `Ticket`, `harnessDelivers`, `admit-improvement.ts`, `engine.ts`, `store/effects.ts`, `.save`, `projects.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.07552973342447027 - nodes in this community are weakly interconnected._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.050505050505050504 - nodes in this community are weakly interconnected._