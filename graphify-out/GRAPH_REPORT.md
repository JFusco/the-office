# Graph Report - the-office  (2026-12-10)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9376 nodes · 43212 edges · 213 communities (202 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dab7a20d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_path
- shared.ts
- GitHubDelivery
- write-boundary.ts
- metadata-admission.ts
- activeEffectId
- officeTime
- OfficeSnapshot
- Store
- handsOff
- PMQueue.tsx
- agents.ts
- App.tsx
- request.ts
- board-preflight.ts
- MapView.tsx
- resume-arrivals.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- .emit
- stopped-record.ts
- park-writes.ts
- publish-pr.ts
- .transaction
- investigations/ledger.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- currentAssignment
- EffectIntent
- ref_node_crypto
- worker-result.ts
- HistoryRefusal
- stopped-record.ts
- linked-pickup.ts
- daily-cto.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- transition-readback.ts
- readiness/failed-check-diagnosis.ts
- cx
- blocker-followups.ts
- outbox.ts
- delivery-retry.ts
- stage-result-schema.ts
- pr-observation-graphql.ts
- marker-correction.ts
- ref_zod
- superseded-wiki-pr.ts
- scheduled-captures.ts
- security.ts
- blocker-followups.ts
- deploy-plan.ts
- Ticket
- Library.tsx
- OfficeScene.tsx
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- features/commands.ts
- metered-runner.ts
- notifications.ts
- source-review-evidence.ts
- recovery-read-scope.ts
- assignment-poll.ts
- http/commands.ts
- coordination.ts
- deploy-plan.ts
- Conversation.tsx
- rate-limit-samples.ts
- Role
- ref_node_sqlite
- FeatureError
- ref_node_child_process
- .getEffect
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- lesson-selection.ts
- scheduler.ts
- Offices
- github.ts
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- knowledge.ts
- routing.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- enrollment-gate.ts
- telemetry.ts
- cost-ledger.ts
- ref_node_child_process
- observe-github-merges.ts
- jira-time.ts
- it-specialist.ts
- restart-writer.ts
- OfficeProject
- backup-stores.ts
- provider-observation.ts
- weekly-rollup.ts
- owned-artifact.ts
- jira-attempts.ts
- session-context-file.ts
- goal-reporting.ts
- session-context-client.ts
- sign-in-unpark.ts
- local-config.ts
- continue-ownership-read.ts
- setup-stop-cap.ts
- on-merge-sync.cjs
- remove-candidate.ts
- classify-marked-commits.ts
- archive-plan.cjs
- deployed-fixes.ts
- source-review-boundary.ts
- QuestionStepper.tsx
- installation-token.ts
- accessibility-sources.ts
- SourceScanArchive
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- quota-writer-attribution.ts
- session-context-file.ts
- TelemetryPanel.tsx
- owner-merged-stopped.ts
- project-binding-blocks.ts
- spawn-command.ts
- hashlib
- follow-production.ts
- on-merge-sync.cjs
- link-draft-issue.ts
- return-to-pickup.ts
- source-observation.ts
- source-review-evidence.ts
- preferences-store.ts
- refresh-issue-state.cjs
- marker-adoption.ts
- LaunchDescription.swift
- redact-evidence.ts
- brain/reader.ts
- offices.ts
- draft-provenance.ts
- DeploymentFence
- harness-baseline.ts
- retired-completion.ts
- viewer.js
- timed-statements.ts
- session-scope.ts
- projects.ts
- plans.cjs
- RecoveryReadEvidence
- source-scan-archive.ts
- unsent-time.ts
- contract.ts
- Engine
- model-routes.ts
- useLiveTiming.ts
- reconcile-merges.cjs
- Execute
- release-marker-policy.ts
- retire-backlogged.ts
- dependabot-tracker-timeline.ts
- interrupted-work-recovery.ts
- pre-push-boundary.ts
- telemetry/report.ts
- checkout-status.ts
- Refused
- connectWith
- session-scope.ts
- OfficeConfigView.tsx
- serve-graph.cjs
- excerpts.ts
- validate_pr_body.cjs
- codex-rollout.ts
- claude-session-inventory.ts
- push-destination.ts
- session-context-lines.ts
- seeded-office-lessons.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- backlog-promotion-ledger.ts
- incident-command.ts
- reconcile-merges.cjs
- install-service.mjs
- restoreInPlace
- github-backlog.ts
- failed-codex-turn.ts
- session-snapshot-cleanup.ts
- wait-idle.ts
- JiraWorklogTransport
- document.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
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
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (213 total, 11 thin omitted)

### Community 0 - "ref_node_path"
Cohesion: 0.03
Nodes (187): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), outputs, actionInventory(), NativeAction, passiveEvents (+179 more)

### Community 1 - "shared.ts"
Cohesion: 0.03
Nodes (139): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+131 more)

### Community 2 - "GitHubDelivery"
Cohesion: 0.03
Nodes (134): StoppedWriter, GitHubDelivery, partialLocalCleanupCandidate(), continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume() (+126 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.03
Nodes (143): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+135 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (117): runHarnessStage(), assertParkDecision(), assertParkLocal(), recoverMetadataPark(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision() (+109 more)

### Community 5 - "activeEffectId"
Cohesion: 0.05
Nodes (106): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+98 more)

### Community 6 - "officeTime"
Cohesion: 0.07
Nodes (111): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+103 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (103): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+95 more)

### Community 8 - "Store"
Cohesion: 0.04
Nodes (91): Execute, coveredIssueReadback(), closure(), comment(), AlertIssue, Guard, DependabotPR, dependabotPR() (+83 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (100): handsOff(), DECISION_KINDS, needsDecision(), assertRefusalInputs(), candidateMatches(), Refusal, admitTechnicalReviewPark(), publishTechnicalReviewPark() (+92 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (85): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+77 more)

### Community 11 - "agents.ts"
Cohesion: 0.04
Nodes (70): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+62 more)

### Community 12 - "App.tsx"
Cohesion: 0.04
Nodes (75): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+67 more)

### Community 13 - "request.ts"
Cohesion: 0.07
Nodes (85): wikiInventoryClaim(), WikiInventoryClaimDisplaced, MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy() (+77 more)

### Community 14 - "board-preflight.ts"
Cohesion: 0.07
Nodes (73): hasOrdinaryLaneWrite(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding() (+65 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 16 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (67): SourceVersions, sourceVersions(), invalidateDismissals(), eventId(), PacketInput, absent(), IncidentChange, IncidentLedger (+59 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (75): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+67 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 19 - "jiraBinding"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+57 more)

### Community 20 - ".emit"
Cohesion: 0.06
Nodes (52): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+44 more)

### Community 21 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): namedRepairIds(), observe(), checksFailed(), checksPassed(), checksPending(), checksReadAgain(), CheckStillFinishing, CurrentChecksWait (+60 more)

### Community 22 - "park-writes.ts"
Cohesion: 0.05
Nodes (55): [id, job, ...extra], project, approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+47 more)

### Community 23 - "publish-pr.ts"
Cohesion: 0.06
Nodes (59): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+51 more)

### Community 24 - ".transaction"
Cohesion: 0.08
Nodes (56): reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot(), DiscoverySchema (+48 more)

### Community 25 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (53): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+45 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (60): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), brainOverlap() (+52 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): admissionBlocker(), automaticPickupStatus(), promotionWait(), boundDashboard(), dashboardBlock(), dashboardReasons, ProviderIssue, createFeature() (+51 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (57): restartStoppedWriters(), unchangedSinceAccepted(), DeliveryAuthorityInput, canonical(), expectedWait(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+49 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (47): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+39 more)

### Community 32 - "currentAssignment"
Cohesion: 0.07
Nodes (53): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), pendingQuotaWriter(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), adoptedQuotaWriter() (+45 more)

### Community 33 - "EffectIntent"
Cohesion: 0.07
Nodes (48): Write, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same() (+40 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.07
Nodes (60): currentOutbox(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+52 more)

### Community 35 - "worker-result.ts"
Cohesion: 0.07
Nodes (47): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), assignmentKnowledge(), clip(), DEMAND_LIMIT, demandFacts() (+39 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.09
Nodes (54): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+46 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), StopFacts, digest(), fingerprint(), normalizeCause(), IncidentCollector (+43 more)

### Community 38 - "linked-pickup.ts"
Cohesion: 0.09
Nodes (54): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+46 more)

### Community 39 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 42 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, MailCheckOutcome (+47 more)

### Community 43 - "deploy.ts"
Cohesion: 0.10
Nodes (50): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+42 more)

### Community 44 - "index.ts"
Cohesion: 0.06
Nodes (47): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+39 more)

### Community 45 - "transition-readback.ts"
Cohesion: 0.08
Nodes (47): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+39 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (52): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+44 more)

### Community 47 - "cx"
Cohesion: 0.06
Nodes (51): citationFault(), CitationSchema, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest, dismissalRequest() (+43 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+48 more)

### Community 49 - "outbox.ts"
Cohesion: 0.07
Nodes (46): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved(), priorConversationResolution(), projectOutbox() (+38 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+44 more)

### Community 51 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (52): ApproachSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope() (+44 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+40 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 54 - "ref_zod"
Cohesion: 0.09
Nodes (46): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+38 more)

### Community 55 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (54): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+46 more)

### Community 56 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (44): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog(), writerGap() (+36 more)

### Community 57 - "security.ts"
Cohesion: 0.07
Nodes (46): attemptKnowledge(), az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+38 more)

### Community 58 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (46): OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), AlertContext, observeCoveredAlert(), observeOriginal() (+38 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (43): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+35 more)

### Community 60 - "Ticket"
Cohesion: 0.08
Nodes (35): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor() (+27 more)

### Community 61 - "Library.tsx"
Cohesion: 0.09
Nodes (34): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+26 more)

### Community 62 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (32): candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), labels, toolActivity(), workerActivity(), boundCodexResult() (+24 more)

### Community 64 - "indeterminate"
Cohesion: 0.12
Nodes (46): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+38 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.09
Nodes (46): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+38 more)

### Community 66 - "features/commands.ts"
Cohesion: 0.11
Nodes (29): commandFeature(), featureById(), assertEnrollable(), Link, linkFeature(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+21 more)

### Community 67 - "metered-runner.ts"
Cohesion: 0.08
Nodes (42): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+34 more)

### Community 68 - "notifications.ts"
Cohesion: 0.08
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+22 more)

### Community 69 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (46): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+38 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): quotaLinkedPR(), openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (36): promotionBase(), promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+28 more)

### Community 72 - "http/commands.ts"
Cohesion: 0.08
Nodes (37): configureNotices(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+29 more)

### Community 73 - "coordination.ts"
Cohesion: 0.10
Nodes (35): MergeNotifications, compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites(), PrerequisiteSchema (+27 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (41): deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+33 more)

### Community 75 - "Conversation.tsx"
Cohesion: 0.11
Nodes (34): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+26 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (25): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+17 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 79 - "FeatureError"
Cohesion: 0.11
Nodes (13): JiraFeaturePublisher, FeatureError, FeaturePublisher, Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition (+5 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 81 - ".getEffect"
Cohesion: 0.09
Nodes (21): settleNotLanded(), GitHubOperations, writerRefused(), writerSuccessor(), firstLane(), instruction(), LaneMove, move() (+13 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 83 - "own-work.ts"
Cohesion: 0.09
Nodes (38): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+30 more)

### Community 84 - "common.cjs"
Cohesion: 0.11
Nodes (36): connections(), fs, main(), path, fs, main(), parse(), path (+28 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.10
Nodes (23): project, [projectId, jobId, ...extra], assessmentSubject(), originalWriter(), privateInventory(), projectData(), readSavedState(), LARGE_KEY_CHARS (+15 more)

### Community 86 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), BrainOverlap, guidanceExcerpt(), KnowledgeContext, knowledgeSnapshot(), officeKnowledgeSnapshot(), lessonForProject() (+22 more)

### Community 87 - "scheduler.ts"
Cohesion: 0.10
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 88 - "Offices"
Cohesion: 0.09
Nodes (7): QuestionNotifications, InFlightOperations, recoveryReadProject(), projectById(), Offices, markCaptureStart(), SessionBridge

### Community 89 - "github.ts"
Cohesion: 0.10
Nodes (23): withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, Api (+15 more)

### Community 90 - "service-health.ts"
Cohesion: 0.09
Nodes (27): quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure (+19 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.15
Nodes (31): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+23 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.13
Nodes (31): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+23 more)

### Community 93 - "knowledge.ts"
Cohesion: 0.07
Nodes (31): LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema (+23 more)

### Community 94 - "routing.ts"
Cohesion: 0.11
Nodes (21): LOCAL_BINDINGS, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (30): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+22 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 98 - "enrollment-gate.ts"
Cohesion: 0.18
Nodes (29): deliveryIntakeBlocker(), intakeControls(), openPulls(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld() (+21 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+20 more)

### Community 101 - "ref_node_child_process"
Cohesion: 0.11
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 104 - "it-specialist.ts"
Cohesion: 0.12
Nodes (19): replacedReadback(), GRAPHQL_WORK, ITContext, followUpPicture(), informationalRecovery(), publishITReport(), ITSpecialist, ownAzureCheck() (+11 more)

### Community 105 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 106 - "OfficeProject"
Cohesion: 0.11
Nodes (23): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, ServiceContext (+15 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 109 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 110 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (26): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), backfillClaudeCost(), CompletionReader (+18 more)

### Community 111 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+20 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 113 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (26): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+18 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 115 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 116 - "local-config.ts"
Cohesion: 0.15
Nodes (25): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath(), AlertAssessor (+17 more)

### Community 117 - "continue-ownership-read.ts"
Cohesion: 0.15
Nodes (20): decideImplementation(), continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+12 more)

### Community 118 - "setup-stop-cap.ts"
Cohesion: 0.12
Nodes (24): rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP, setupStopCapConfirmed(), setupStopOn() (+16 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.09
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+9 more)

### Community 120 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (22): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+14 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (25): Classification, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 122 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (20): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), blank() (+12 more)

### Community 123 - "deployed-fixes.ts"
Cohesion: 0.18
Nodes (23): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+15 more)

### Community 124 - "source-review-boundary.ts"
Cohesion: 0.12
Nodes (26): checkedScope, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readPublisherVersion(), readVersionFile() (+18 more)

### Community 125 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 126 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 127 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (25): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+17 more)

### Community 128 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "audit-plan-candidates.cjs"
Cohesion: 0.20
Nodes (16): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+8 more)

### Community 133 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+8 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.21
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 136 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+12 more)

### Community 137 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.15
Nodes (17): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+9 more)

### Community 139 - "hashlib"
Cohesion: 0.19
Nodes (18): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), deliveryRetryDecisions() (+10 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.21
Nodes (21): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), FILE_STATUSES (+13 more)

### Community 142 - "link-draft-issue.ts"
Cohesion: 0.18
Nodes (18): NOT_AT_TARGET, readBackSavedDraftUpdates(), publicationClosingQuery, publishedClosingIssues(), readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+10 more)

### Community 143 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (19): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+11 more)

### Community 144 - "source-observation.ts"
Cohesion: 0.12
Nodes (20): original(), IssueEvidence, readBinding(), scannerIssueEvidence(), SourceIssue, documentProjection, documentVersion, DocumentVersion (+12 more)

### Community 145 - "source-review-evidence.ts"
Cohesion: 0.21
Nodes (22): assertActionableFinding(), readRetainedSource(), matchesScannerObservation(), compareSource(), comparison, readCapturedVersion(), SourceComparison, canonical() (+14 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+3 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 149 - "LaunchDescription.swift"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 150 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 151 - "brain/reader.ts"
Cohesion: 0.12
Nodes (10): committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+2 more)

### Community 152 - "offices.ts"
Cohesion: 0.19
Nodes (13): ConversationRetry, reconcileConversation(), assertQuestionVisibility(), pendingQuestions(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+5 more)

### Community 153 - "draft-provenance.ts"
Cohesion: 0.20
Nodes (18): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+10 more)

### Community 154 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.22
Nodes (15): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+7 more)

### Community 156 - "retired-completion.ts"
Cohesion: 0.14
Nodes (16): brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest, file, followup (+8 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 160 - "projects.ts"
Cohesion: 0.12
Nodes (16): LEGACY_JIRA_CONNECTION, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+8 more)

### Community 161 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 163 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (16): captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+8 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.19
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 165 - "contract.ts"
Cohesion: 0.23
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 167 - "model-routes.ts"
Cohesion: 0.17
Nodes (13): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+5 more)

### Community 168 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "retire-backlogged.ts"
Cohesion: 0.32
Nodes (10): initialManualStart(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED, draftPushEffectId(), readBackRejectedDraftPush() (+2 more)

### Community 173 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 174 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 175 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 176 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 177 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 178 - "Refused"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 179 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 180 - "session-scope.ts"
Cohesion: 0.24
Nodes (10): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, recordDeployStep() (+2 more)

### Community 181 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 188 - "session-context-lines.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 189 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 190 - "extract-worker.mjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 192 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 193 - "backlog-promotion-ledger.ts"
Cohesion: 0.52
Nodes (6): markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, PromotionBefore, reportPromotionWait()

### Community 194 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), TriageSettings

### Community 199 - "failed-codex-turn.ts"
Cohesion: 0.40
Nodes (3): failedCodexTurn(), FailedNativeTurn, publishedTargetFailureRecorder()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_path`, `shared.ts`, `GitHubDelivery`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `OfficeSnapshot`, `handsOff`, `agents.ts`, `request.ts`, `board-preflight.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `.emit`, `stopped-record.ts`, `park-writes.ts`, `publish-pr.ts`, `.transaction`, `investigations/ledger.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `OfficeScene.tsx`, `maintenance/maintenance.ts`, `currentAssignment`, `EffectIntent`, `ref_node_crypto`, `worker-result.ts`, `HistoryRefusal`, `linked-pickup.ts`, `daily-cto.ts`, `cms-handoff/capture.ts`, `deploy.ts`, `index.ts`, `transition-readback.ts`, `readiness/failed-check-diagnosis.ts`, `blocker-followups.ts`, `outbox.ts`, `delivery-retry.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `superseded-wiki-pr.ts`, `scheduled-captures.ts`, `security.ts`, `blocker-followups.ts`, `Ticket`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `features/commands.ts`, `notifications.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination.ts`, `deploy-plan.ts`, `FeatureError`, `.getEffect`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `lesson-selection.ts`, `scheduler.ts`, `Offices`, `github.ts`, `writer-admission.ts`, `restart-writer.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `enrollment-gate.ts`, `cost-ledger.ts`, `ref_node_child_process`, `observe-github-merges.ts`, `jira-time.ts`, `it-specialist.ts`, `restart-writer.ts`, `provider-observation.ts`, `weekly-rollup.ts`, `owned-artifact.ts`, `jira-attempts.ts`, `goal-reporting.ts`, `sign-in-unpark.ts`, `continue-ownership-read.ts`, `setup-stop-cap.ts`, `on-merge-sync.cjs`, `remove-candidate.ts`, `classify-marked-commits.ts`, `source-review-boundary.ts`, `accessibility-sources.ts`, `poll-timings.ts`, `audit-plan-candidates.cjs`, `owner-merged-stopped.ts`, `hashlib`, `follow-production.ts`, `link-draft-issue.ts`, `return-to-pickup.ts`, `source-review-evidence.ts`, `marker-adoption.ts`, `offices.ts`, `draft-provenance.ts`, `harness-baseline.ts`, `retired-completion.ts`, `unsent-time.ts`, `Engine`, `Execute`, `retire-backlogged.ts`, `dependabot-tracker-timeline.ts`, `interrupted-work-recovery.ts`, `Refused`, `session-context-lines.ts`, `backlog-promotion-ledger.ts`, `github-backlog.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03180147058823529 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `ref_node_path`, `GitHubDelivery`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `officeTime`, `OfficeSnapshot`, `Store`, `handsOff`, `owner-merged-stopped.ts`, `hashlib`, `PMQueue.tsx`, `request.ts`, `link-draft-issue.ts`, `board-preflight.ts`, `return-to-pickup.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `App.tsx`, `marker-adoption.ts`, `stopped-record.ts`, `publish-pr.ts`, `draft-provenance.ts`, `run-retrospective.ts`, `dispatch-resume.ts`, `currentAssignment`, `HistoryRefusal`, `stopped-record.ts`, `linked-pickup.ts`, `incidents.ts`, `retire-backlogged.ts`, `readiness/failed-check-diagnosis.ts`, `interrupted-work-recovery.ts`, `outbox.ts`, `delivery-retry.ts`, `marker-correction.ts`, `superseded-wiki-pr.ts`, `scheduled-captures.ts`, `blocker-followups.ts`, `indeterminate`, `record-trigger.ts`, `recovery-read-scope.ts`, `assignment-poll.ts`, `coordination.ts`, `deploy-plan.ts`, `scheduler.ts`, `writer-admission.ts`, `restart-writer.ts`, `routing.ts`, `observe-github-merges.ts`, `it-specialist.ts`, `goal-reporting.ts`, `sign-in-unpark.ts`, `remove-candidate.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03240606587462571 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `officeTime` to `ref_node_path`, `shared.ts`, `audit-plan-candidates.cjs`, `activeEffectId`, `OfficeSnapshot`, `TelemetryPanel.tsx`, `PMQueue.tsx`, `App.tsx`, `request.ts`, `resume-arrivals.ts`, `.emit`, `maintenance/maintenance.ts`, `daily-cto.ts`, `deploy.ts`, `readiness/failed-check-diagnosis.ts`, `delivery-retry.ts`, `Library.tsx`, `OfficeScene.tsx`, `http/commands.ts`, `wait-idle.ts`, `coordination.ts`, `Conversation.tsx`, `.getEffect`, `github.ts`, `service-health.ts`, `restart-writer.ts`, `cost-ledger.ts`, `it-specialist.ts`, `archive-plan.cjs`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.033419706331805195 - nodes in this community are weakly interconnected._
- **Should `write-boundary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03367388089797016 - nodes in this community are weakly interconnected._