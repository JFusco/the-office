# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1893 files · ~858,465 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10595 nodes · 49154 edges · 223 communities (215 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1514 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `abc73465`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_path
- github-check-selection.ts
- ref_zod
- TicketJob
- index.tsx
- weekly-rollup.ts
- index.tsx
- OfficeSnapshot
- outbox.ts
- coordination-pump.ts
- EffectIntent
- features.ts
- repair-activation.ts
- jira-stage.ts
- assignment-poll.ts
- deploy.ts
- activeEffectId
- worker-runtime.ts
- decide-review.ts
- call-scope.ts
- request.ts
- run-retrospective.ts
- useOfficePreferences.ts
- MapView.tsx
- queue-repairs.ts
- currentAssignment
- record-trigger.ts
- metadata-recheck-cards.ts
- daily-cto.ts
- effect.ts
- display-check.ts
- api-routes.ts
- run.ts
- ticket-stage-runner.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- index.ts
- requireProof
- incidents.ts
- delivery-retry.ts
- recovery-route.ts
- resume-arrivals.ts
- .transaction
- release-unpark.ts
- Store
- engine.ts
- write-boundary.ts
- investigations/ledger.ts
- agents.ts
- failed-native-files.ts
- pending-questions.ts
- AssignmentKnowledge.tsx
- .getEffect
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- brain/reader.ts
- pre-tool-command-inventory.py
- jiraBinding
- cms-handoff/capture.ts
- conversations/conversations.ts
- publish-pr.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- failed-native-archive.ts
- incidents/routes.ts
- scheduled-work.ts
- control-store.ts
- Ticket
- trial-comment.ts
- continue-unsealed-qa.ts
- cx
- marker-correction.ts
- state-parts.ts
- .emit
- blocker-followups.ts
- project-bindings.ts
- run-accounting.ts
- Role
- bound-writer.ts
- provider-observation.ts
- trial-proof.ts
- work.ts
- committed-proof.ts
- restart-writer.ts
- github.ts
- Conversation.tsx
- covered-alert/observe.ts
- source-review-evidence.ts
- it-specialist.ts
- brain-maintenance.ts
- offices.ts
- retire-backlogged.ts
- repair-session.ts
- github-readiness.ts
- controller-runtime.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- intent.ts
- projectPolicy
- verify-retirement.ts
- service-plist.ts
- local-config.ts
- readiness/failed-check-diagnosis.ts
- qa/assignment.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- cost-ledger.ts
- RecoveryReadEvidence
- owned-artifact.ts
- telemetry.ts
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- installation-token.ts
- packed-consumer-pnpm.ts
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- transport.ts
- shared.ts
- ref_node_fs
- office-config.ts
- config.ts
- on-merge-sync.cjs
- own-work.ts
- Execute
- TicketJob
- useLiveTiming.ts
- QuestionStepper.tsx
- original-git.ts
- model-routes.ts
- project-binding-blocks.ts
- pnpm-age-violation.ts
- spawn-command.ts
- viewer.js
- provider-evidence.ts
- poll-timings.ts
- session-context-file.ts
- original-writer.ts
- TelemetryPanel.tsx
- archive-plan.cjs
- SourceScanArchive
- scheduler.ts
- session-context-file.ts
- repoRoot
- RepairAction
- contract.ts
- pr-body.ts
- session-scope.ts
- github-calls.ts
- audit.ts
- recorded-gh-command.ts
- DeploymentFence
- redact-evidence.ts
- call-ledger.ts
- app-config.ts
- projects.ts
- security.ts
- plans.cjs
- repair-session-receipt.ts
- destination.ts
- sanitize
- observed.ts
- publication.ts
- recover-source-scan.ts
- reconcile-merges.cjs
- bot-redo/ledger.ts
- telemetry/report.ts
- original-cache.ts
- reconcile-merges.cjs
- repair-tip.ts
- backlog-status.ts
- record-push.ts
- release-marker-policy.ts
- compare-handoffs.ts
- discovery-recovery.ts
- pre-tool-vendor-readback.ts
- draft-provenance.ts
- pr-conversation-comment.ts
- OfficeSnapshot
- deliveryInputSha256
- source-comparison-packet.ts
- continue-access-only-plan.ts
- knowledge.ts
- project-graphql.ts
- merge-scanner-retry.ts
- provider-limit-resolution.ts
- follow-deploy.ts
- serve-graph.cjs
- wait-idle.ts
- candidate-build.ts
- command
- validate_pr_body.cjs
- run-evidence.ts
- LessonReviewState.tsx
- claude-session-inventory.ts
- handover-cms.ts
- routing.js
- retire-bot-closed-pr.ts
- evidence-text.ts
- qa-plan-retry.ts
- slack-supersession.ts
- metadata-park-words.ts
- evidence.ts
- delivery-binding.ts
- session-snapshot-cleanup.ts
- incident-command.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- install-service.mjs
- settle-card-adds.ts
- restoreInPlace

## God Nodes (most connected - your core abstractions)
1. `Store` - 727 edges
2. `TicketJob` - 408 edges
3. `digest()` - 323 edges
4. `command()` - 226 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 146 edges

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

## Communities (223 total, 8 thin omitted)

### Community 0 - "ref_node_path"
Cohesion: 0.03
Nodes (250): recoverCTOInput(), StoppedWriter, closeoutReceipt(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+242 more)

### Community 1 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (72): notOwned(), OPEN_FINDINGS_STOP, resumeProviderReviews(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue() (+64 more)

### Community 2 - "ref_zod"
Cohesion: 0.10
Nodes (29): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+21 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (122): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), recoverMetadataPark(), acceptedConflictUpdate(), Binding (+114 more)

### Community 4 - "index.tsx"
Cohesion: 0.06
Nodes (119): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureList() (+111 more)

### Community 5 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (25): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), harperFolder(), KnowledgeRunner (+17 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (92): officeDate(), lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+84 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.03
Nodes (149): writerOutbox(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+141 more)

### Community 8 - "outbox.ts"
Cohesion: 0.09
Nodes (44): ctoInputIdentityMatches(), ctoInputRecovered(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction() (+36 more)

### Community 9 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (49): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+41 more)

### Community 10 - "EffectIntent"
Cohesion: 0.09
Nodes (38): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+30 more)

### Community 11 - "features.ts"
Cohesion: 0.06
Nodes (87): approveFeature(), commandFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+79 more)

### Community 12 - "repair-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, GitHubAppConfig, QualifyEntry, RouteEntry, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners (+55 more)

### Community 13 - "jira-stage.ts"
Cohesion: 0.05
Nodes (72): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, reviewInstructions() (+64 more)

### Community 14 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (138): refreshBacklogPromotionOutbox(), cleanupDue(), retryCandidateCleanup(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+130 more)

### Community 15 - "deploy.ts"
Cohesion: 0.08
Nodes (62): Body, DeploymentFenceState, fenceTokenDigest(), absentAdmission(), compareAdmissions(), ControllerEffects, DEPLOY_PROJECT, abandon() (+54 more)

### Community 16 - "activeEffectId"
Cohesion: 0.06
Nodes (99): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+91 more)

### Community 17 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (34): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), assignmentSubject(), LOCAL_BINDINGS (+26 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview(), verifyQuotaWriterReview() (+82 more)

### Community 19 - "call-scope.ts"
Cohesion: 0.09
Nodes (45): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+37 more)

### Community 20 - "request.ts"
Cohesion: 0.14
Nodes (33): rebaseComment(), matchesRedo(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+25 more)

### Community 21 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (63): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, deliveryMetrics() (+55 more)

### Community 22 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (21): fields, PreferencesPatch, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate, PreferenceState, strip() (+13 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.04
Nodes (89): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+81 more)

### Community 24 - "queue-repairs.ts"
Cohesion: 0.10
Nodes (37): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+29 more)

### Community 25 - "currentAssignment"
Cohesion: 0.04
Nodes (116): resolution(), basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+108 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.06
Nodes (91): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), improvementIntakeGate() (+83 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (69): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), startMetadataParkReadBack(), advanceHistoricalPark() (+61 more)

### Community 28 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 29 - "effect.ts"
Cohesion: 0.05
Nodes (90): Execute, coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), commentId(), CommentIntent, CommentReceipt (+82 more)

### Community 30 - "display-check.ts"
Cohesion: 0.03
Nodes (138): actionFacts(), DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED (+130 more)

### Community 31 - "api-routes.ts"
Cohesion: 0.12
Nodes (28): respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), deploymentFenceRoute(), preferencesRoute(), PreferencesRouteContext (+20 more)

### Community 32 - "run.ts"
Cohesion: 0.18
Nodes (18): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidenceDigests(), INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), OFFICE_SOURCE_PATHS (+10 more)

### Community 33 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (85): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+77 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): assessmentSubject(), privateInventory(), project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+53 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): ghConfigIsCurrent(), INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (39): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+31 more)

### Community 37 - "index.ts"
Cohesion: 0.10
Nodes (18): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+10 more)

### Community 38 - "requireProof"
Cohesion: 0.09
Nodes (62): operatorRollbackCredential(), OPERATOR_LOGIN, currentWriteCredential(), dailyCheckpointRoute(), projectById(), branchQuality(), Candidate, completedJobs() (+54 more)

### Community 39 - "incidents.ts"
Cohesion: 0.05
Nodes (102): capabilityBlockedReviews(), latestReviews(), decidedFor(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident (+94 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+44 more)

### Community 41 - "recovery-route.ts"
Cohesion: 0.05
Nodes (58): hasReaderRecoveryEvidence(), ActionFact, ActionFactSchema, currentContract(), Finding, finding(), readback, Source (+50 more)

### Community 42 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (86): sourceVersions(), DisplayReading, isDisplayRecovery(), eventId(), PacketInput, absent(), IncidentChange, IncidentLedger (+78 more)

### Community 43 - ".transaction"
Cohesion: 0.14
Nodes (20): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), stageBudget(), wakeFeature(), recoverFeatures(), observeHelperGroups() (+12 more)

### Community 44 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 45 - "Store"
Cohesion: 0.08
Nodes (53): ConversationRetry, unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard (+45 more)

### Community 46 - "engine.ts"
Cohesion: 0.07
Nodes (13): noQuotaHold, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), drainMaintenance() (+5 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.08
Nodes (45): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+37 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (21): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+13 more)

### Community 49 - "agents.ts"
Cohesion: 0.04
Nodes (63): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+55 more)

### Community 50 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 51 - "pending-questions.ts"
Cohesion: 0.22
Nodes (12): assertQuestionVisibility(), normalizeRound(), pendingQuestions(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded() (+4 more)

### Community 52 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (19): AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText, DocumentPreview(), empty, EvidencePacket() (+11 more)

### Community 53 - ".getEffect"
Cohesion: 0.05
Nodes (71): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor() (+63 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): qualify(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+29 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 56 - "brain/reader.ts"
Cohesion: 0.11
Nodes (18): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+10 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 58 - "jiraBinding"
Cohesion: 0.06
Nodes (85): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+77 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (54): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+46 more)

### Community 61 - "publish-pr.ts"
Cohesion: 0.10
Nodes (38): NOT_AT_TARGET, activeRetry(), CARD_STATUS_QUERY, readBackSavedDraftUpdates(), retryRead(), harnessStageResult(), receipt(), publicationClosingQuery (+30 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (60): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+52 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (70): currentOutbox(), deliveryRetryDecisions(), restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject() (+62 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (74): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+66 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+23 more)

### Community 66 - "failed-native-archive.ts"
Cohesion: 0.21
Nodes (17): readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), checkFailedNative() (+9 more)

### Community 67 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (76): ActionStores, citationFault(), CitationSchema, SourceVersions, inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+68 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): currentResolution(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report(), single() (+46 more)

### Community 69 - "control-store.ts"
Cohesion: 0.06
Nodes (31): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 70 - "Ticket"
Cohesion: 0.08
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), ReadableComment, storedWords(), waitingStep() (+32 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.12
Nodes (36): ProofComment, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+28 more)

### Community 72 - "continue-unsealed-qa.ts"
Cohesion: 0.13
Nodes (24): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+16 more)

### Community 73 - "cx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 74 - "marker-correction.ts"
Cohesion: 0.08
Nodes (56): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+48 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 76 - ".emit"
Cohesion: 0.07
Nodes (49): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+41 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (83): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), nativeDeliveryResolved() (+75 more)

### Community 78 - "project-bindings.ts"
Cohesion: 0.09
Nodes (41): archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+33 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.10
Nodes (36): BoundedRead, readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, codexHome(), createdAt(), dayDirs(), readCodexRollout() (+28 more)

### Community 80 - "Role"
Cohesion: 0.11
Nodes (36): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+28 more)

### Community 81 - "bound-writer.ts"
Cohesion: 0.09
Nodes (29): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+21 more)

### Community 82 - "provider-observation.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+26 more)

### Community 83 - "trial-proof.ts"
Cohesion: 0.09
Nodes (52): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+44 more)

### Community 84 - "work.ts"
Cohesion: 0.07
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 85 - "committed-proof.ts"
Cohesion: 0.10
Nodes (46): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson() (+38 more)

### Community 86 - "restart-writer.ts"
Cohesion: 0.11
Nodes (35): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+27 more)

### Community 87 - "github.ts"
Cohesion: 0.10
Nodes (26): withGitHubOperation(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, closingDirectives() (+18 more)

### Community 88 - "Conversation.tsx"
Cohesion: 0.10
Nodes (28): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+20 more)

### Community 89 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (70): assessmentDomain, assessOriginal(), privatePath(), hash, payload, row, assertNoCheckoutFilters(), records() (+62 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (92): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+84 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.14
Nodes (20): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+12 more)

### Community 92 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (20): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+12 more)

### Community 93 - "offices.ts"
Cohesion: 0.10
Nodes (11): reconcileConversation(), QuestionNotifications, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY (+3 more)

### Community 94 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (24): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging (+16 more)

### Community 95 - "repair-session.ts"
Cohesion: 0.08
Nodes (42): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+34 more)

### Community 96 - "github-readiness.ts"
Cohesion: 0.20
Nodes (19): publishedClosingIssues(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), finishLeadReview() (+11 more)

### Community 97 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (43): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), controllerStartFailure() (+35 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.10
Nodes (50): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue(), find(), fresh() (+42 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.09
Nodes (45): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+37 more)

### Community 100 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 101 - "projectPolicy"
Cohesion: 0.09
Nodes (36): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+28 more)

### Community 102 - "verify-retirement.ts"
Cohesion: 0.19
Nodes (18): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+10 more)

### Community 103 - "service-plist.ts"
Cohesion: 0.15
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, Execute, releaseCommand(), ReleaseVerification, releaseCommitOf(), renderPlist(), Execute (+7 more)

### Community 104 - "local-config.ts"
Cohesion: 0.19
Nodes (17): assertFeaturePlanningConfig(), ownAzureCheck(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry (+9 more)

### Community 105 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (31): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+23 more)

### Community 106 - "qa/assignment.ts"
Cohesion: 0.07
Nodes (42): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, hasPendingDelivery(), resumeAfterSignIn() (+34 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+17 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 109 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 110 - "cost-ledger.ts"
Cohesion: 0.05
Nodes (81): Attempt, CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), captureCost() (+73 more)

### Community 112 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (29): invocationSource(), sections, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+21 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 114 - "jira-time.ts"
Cohesion: 0.06
Nodes (55): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+47 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 118 - "installation-token.ts"
Cohesion: 0.13
Nodes (17): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, API_VERSION, HttpsTransport (+9 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 121 - "session-bridge.ts"
Cohesion: 0.11
Nodes (27): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+19 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 123 - "transport.ts"
Cohesion: 0.15
Nodes (19): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+11 more)

### Community 124 - "shared.ts"
Cohesion: 0.08
Nodes (41): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+33 more)

### Community 125 - "ref_node_fs"
Cohesion: 0.08
Nodes (42): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+34 more)

### Community 126 - "office-config.ts"
Cohesion: 0.14
Nodes (13): PORT, RequestContext, ServiceContext, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary(), LegacyJiraConnection, DelayHistogram (+5 more)

### Community 127 - "config.ts"
Cohesion: 0.15
Nodes (29): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), readEvidence(), automaticIntakeWait(), automaticEnabled() (+21 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 129 - "own-work.ts"
Cohesion: 0.27
Nodes (12): readOnlyStop(), ACTIVE, AttemptBody, AttemptRow, completedStageResult(), hasUnverifiedTransition(), IN_FLIGHT, LIVE_WORKER (+4 more)

### Community 130 - "Execute"
Cohesion: 0.14
Nodes (11): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, trustedInstallation(), HistoryBudget (+3 more)

### Community 131 - "TicketJob"
Cohesion: 0.04
Nodes (100): exhaustBasePreflight(), writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), candidateIdentity(), candidateSlug(), createCandidate() (+92 more)

### Community 132 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 134 - "original-git.ts"
Cohesion: 0.13
Nodes (38): readQuotaCandidate(), classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+30 more)

### Community 135 - "model-routes.ts"
Cohesion: 0.15
Nodes (17): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+9 more)

### Community 136 - "project-binding-blocks.ts"
Cohesion: 0.15
Nodes (24): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema, jiraSchema (+16 more)

### Community 137 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.13
Nodes (20): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), GIT_NETWORK (+12 more)

### Community 139 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 140 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 141 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 143 - "original-writer.ts"
Cohesion: 0.21
Nodes (13): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+5 more)

### Community 144 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 146 - "SourceScanArchive"
Cohesion: 0.22
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 147 - "scheduler.ts"
Cohesion: 0.11
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 149 - "repoRoot"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 150 - "RepairAction"
Cohesion: 0.24
Nodes (5): TrialProvider, RepairAction, RepairTransport, Request, EffectReadback

### Community 151 - "contract.ts"
Cohesion: 0.22
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 152 - "pr-body.ts"
Cohesion: 0.27
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 154 - "github-calls.ts"
Cohesion: 0.12
Nodes (10): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, credentialOptions(), QuotaGovernor, iso(), of() (+2 more)

### Community 155 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 157 - "DeploymentFence"
Cohesion: 0.20
Nodes (8): assertToken(), DeploymentFence, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action, DeploymentFenceRouteContext

### Community 158 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (17): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+9 more)

### Community 159 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 160 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 161 - "projects.ts"
Cohesion: 0.19
Nodes (12): LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs() (+4 more)

### Community 162 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 163 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 164 - "repair-session-receipt.ts"
Cohesion: 0.23
Nodes (13): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+5 more)

### Community 165 - "destination.ts"
Cohesion: 0.15
Nodes (15): FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants() (+7 more)

### Community 166 - "sanitize"
Cohesion: 0.05
Nodes (46): markdownWords(), MergeNotifications, comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision() (+38 more)

### Community 167 - "observed.ts"
Cohesion: 0.05
Nodes (64): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison() (+56 more)

### Community 168 - "publication.ts"
Cohesion: 0.15
Nodes (11): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+3 more)

### Community 169 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (29): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+21 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "bot-redo/ledger.ts"
Cohesion: 0.41
Nodes (10): assertAutomationEffects(), belongsTo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+2 more)

### Community 172 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 173 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "backlog-status.ts"
Cohesion: 0.12
Nodes (20): disqualifiedPlacements, initialBacklogStatus(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline() (+12 more)

### Community 177 - "record-push.ts"
Cohesion: 0.10
Nodes (31): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+23 more)

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 179 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 180 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (9): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+1 more)

### Community 181 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (43): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+35 more)

### Community 182 - "draft-provenance.ts"
Cohesion: 0.16
Nodes (21): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+13 more)

### Community 183 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 184 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (29): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+21 more)

### Community 185 - "deliveryInputSha256"
Cohesion: 0.11
Nodes (33): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds(), Job (+25 more)

### Community 186 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 187 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 188 - "knowledge.ts"
Cohesion: 0.06
Nodes (51): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+43 more)

### Community 189 - "project-graphql.ts"
Cohesion: 0.08
Nodes (70): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), hasLaneEffect(), readBackLegacyLane(), Route (+62 more)

### Community 190 - "merge-scanner-retry.ts"
Cohesion: 0.44
Nodes (8): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs()

### Community 191 - "provider-limit-resolution.ts"
Cohesion: 0.33
Nodes (7): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), exitFailure(), MONTHS, providerLimit()

### Community 192 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (58): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), supportsGeneratedUpdates(), invalid() (+50 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 194 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 195 - "candidate-build.ts"
Cohesion: 0.16
Nodes (20): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+12 more)

### Community 196 - "command"
Cohesion: 0.06
Nodes (24): verifyFeatureEnhance(), JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+16 more)

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 198 - "run-evidence.ts"
Cohesion: 0.67
Nodes (3): comparable(), EvidenceOutcome, recordRunEvidence()

### Community 199 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 201 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 202 - "routing.js"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 204 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "slack-supersession.ts"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 207 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 208 - "evidence.ts"
Cohesion: 0.39
Nodes (6): investigationEvidence(), InvestigationEvidenceRow, officeSource(), launchPolicyFacts(), lifecycleFacts(), VENDOR_REJECTION_DIAGNOSTIC

### Community 209 - "delivery-binding.ts"
Cohesion: 0.57
Nodes (6): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature()

### Community 210 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 211 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 213 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 214 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 220 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 221 - "settle-card-adds.ts"
Cohesion: 0.47
Nodes (5): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds()

### Community 222 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_path`, `github-check-selection.ts`, `ref_zod`, `TicketJob`, `weekly-rollup.ts`, `OfficeSnapshot`, `outbox.ts`, `coordination-pump.ts`, `EffectIntent`, `features.ts`, `repair-activation.ts`, `jira-stage.ts`, `assignment-poll.ts`, `deploy.ts`, `activeEffectId`, `worker-runtime.ts`, `decide-review.ts`, `request.ts`, `run-retrospective.ts`, `queue-repairs.ts`, `currentAssignment`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `daily-cto.ts`, `effect.ts`, `display-check.ts`, `api-routes.ts`, `run.ts`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `requireProof`, `delivery-retry.ts`, `recovery-route.ts`, `resume-arrivals.ts`, `.transaction`, `release-unpark.ts`, `engine.ts`, `write-boundary.ts`, `investigations/ledger.ts`, `agents.ts`, `pending-questions.ts`, `.getEffect`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `brain/reader.ts`, `jiraBinding`, `cms-handoff/capture.ts`, `conversations/conversations.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `scheduled-work.ts`, `control-store.ts`, `Ticket`, `trial-comment.ts`, `continue-unsealed-qa.ts`, `marker-correction.ts`, `.emit`, `blocker-followups.ts`, `project-bindings.ts`, `run-accounting.ts`, `bound-writer.ts`, `provider-observation.ts`, `trial-proof.ts`, `committed-proof.ts`, `restart-writer.ts`, `github.ts`, `covered-alert/observe.ts`, `source-review-evidence.ts`, `it-specialist.ts`, `brain-maintenance.ts`, `offices.ts`, `retire-backlogged.ts`, `github-readiness.ts`, `controller-runtime.ts`, `file-lesson-issue.ts`, `classify-marked-commits.ts`, `intent.ts`, `projectPolicy`, `verify-retirement.ts`, `readiness/failed-check-diagnosis.ts`, `qa/assignment.ts`, `cost-ledger.ts`, `owned-artifact.ts`, `jira-time.ts`, `observe-github-merges.ts`, `session-bridge.ts`, `shared.ts`, `ref_node_fs`, `config.ts`, `own-work.ts`, `Execute`, `TicketJob`, `original-git.ts`, `poll-timings.ts`, `original-writer.ts`, `scheduler.ts`, `pr-body.ts`, `sanitize`, `observed.ts`, `publication.ts`, `recover-source-scan.ts`, `reconcile-merges.cjs`, `bot-redo/ledger.ts`, `backlog-status.ts`, `record-push.ts`, `discovery-recovery.ts`, `pre-tool-vendor-readback.ts`, `draft-provenance.ts`, `pr-conversation-comment.ts`, `OfficeSnapshot`, `deliveryInputSha256`, `source-comparison-packet.ts`, `continue-access-only-plan.ts`, `knowledge.ts`, `project-graphql.ts`, `provider-limit-resolution.ts`, `command`, `run-evidence.ts`, `evidence.ts`, `delivery-binding.ts`, `settle-card-adds.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.029893571559390326 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `ref_node_path`, `ref_zod`, `TicketJob`, `weekly-rollup.ts`, `original-git.ts`, `coordination-pump.ts`, `EffectIntent`, `features.ts`, `poll-timings.ts`, `assignment-poll.ts`, `deploy.ts`, `activeEffectId`, `worker-runtime.ts`, `call-scope.ts`, `queue-repairs.ts`, `pr-body.ts`, `currentAssignment`, `github-calls.ts`, `effect.ts`, `display-check.ts`, `api-routes.ts`, `ticket-stage-runner.ts`, `index.ts`, `sanitize`, `observed.ts`, `publication.ts`, `recover-source-scan.ts`, `resume-arrivals.ts`, `requireProof`, `engine.ts`, `write-boundary.ts`, `repair-tip.ts`, `record-push.ts`, `agents.ts`, `.getEffect`, `maintenance/maintenance.ts`, `pr-conversation-comment.ts`, `brain/reader.ts`, `pre-tool-vendor-readback.ts`, `jiraBinding`, `continue-access-only-plan.ts`, `cms-handoff/capture.ts`, `publish-pr.ts`, `project-graphql.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `incidents/routes.ts`, `candidate-build.ts`, `follow-deploy.ts`, `Ticket`, `continue-unsealed-qa.ts`, `.emit`, `project-bindings.ts`, `bound-writer.ts`, `provider-observation.ts`, `trial-proof.ts`, `github.ts`, `source-review-evidence.ts`, `brain-maintenance.ts`, `retire-backlogged.ts`, `repair-session.ts`, `github-readiness.ts`, `controller-runtime.ts`, `file-lesson-issue.ts`, `intent.ts`, `projectPolicy`, `verify-retirement.ts`, `service-plist.ts`, `backup-stores.ts`, `cost-ledger.ts`, `owned-artifact.ts`, `jira-time.ts`, `session-bridge.ts`, `ref_node_fs`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `github-check-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05490734385724091 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_node_path`, `github-check-selection.ts`, `Execute`, `TicketJob`, `index.tsx`, `original-git.ts`, `OfficeSnapshot`, `outbox.ts`, `coordination-pump.ts`, `assignment-poll.ts`, `original-writer.ts`, `activeEffectId`, `decide-review.ts`, `call-scope.ts`, `request.ts`, `run-retrospective.ts`, `pr-body.ts`, `currentAssignment`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `queue-repairs.ts`, `effect.ts`, `recovery-read-scope.ts`, `sanitize`, `observed.ts`, `delivery-retry.ts`, `incidents.ts`, `bot-redo/ledger.ts`, `release-unpark.ts`, `Store`, `record-push.ts`, `discovery-recovery.ts`, `.getEffect`, `draft-provenance.ts`, `deliveryInputSha256`, `conversations/conversations.ts`, `publish-pr.ts`, `project-graphql.ts`, `resume-arrivals.ts`, `merge-scanner-retry.ts`, `scheduled-captures.ts`, `scheduled-work.ts`, `marker-correction.ts`, `retire-bot-closed-pr.ts`, `blocker-followups.ts`, `delivery-binding.ts`, `bound-writer.ts`, `restart-writer.ts`, `covered-alert/observe.ts`, `it-specialist.ts`, `retire-backlogged.ts`, `github-readiness.ts`, `verify-retirement.ts`, `readiness/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `shared.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `ref_zod` be split into smaller, more focused modules?**
  _Cohesion score 0.09957325746799431 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.04860248447204969 - nodes in this community are weakly interconnected._