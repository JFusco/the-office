# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1724 files · ~766,668 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9424 nodes · 43393 edges · 215 communities (207 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2786ff5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- shared.ts
- digest
- .getEffect
- index.tsx
- HistoryRefusal
- officeTime
- assignments.ts
- OfficeSnapshot
- run-retrospective.ts
- project-graphql.ts
- MapView.tsx
- officeTime
- worker-runtime.ts
- decide-review.ts
- .emit
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- accept-stage-result.ts
- MaintenanceRun
- stopped-record.ts
- project-binding-blocks.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- superseded-wiki-pr.ts
- publish-pr.ts
- scheduled-captures.ts
- incidents/routes.ts
- jira-stage.ts
- deploy.ts
- OfficeScene.tsx
- github-delivery.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- Coordinator
- source-review-evidence.ts
- handsOff
- pr-observation-graphql.ts
- incidents.ts
- ticket-stage-runner.ts
- .transaction
- judge-resumes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- owned-artifact.ts
- tracking-issue.ts
- workKey
- pr-observation-graphql.ts
- accessibility-sources.ts
- knowledge.ts
- covered-alert/observe.ts
- store/effects.ts
- call-scope.ts
- sanitizeObject
- notifications.ts
- currentAssignment
- deploy-plan.ts
- provider-observation.ts
- jira-azure/issue-publication.ts
- scheduled-captures.ts
- record-trigger.ts
- coordination-pump.ts
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- recovery-read-scope.ts
- redactEvidence
- ticket-evidence.ts
- TicketJob
- deploy-plan.ts
- demand-facts.ts
- recovery-read-scope.ts
- Role
- ref_node_sqlite
- history-budget.ts
- write-boundary.ts
- backup-stores.ts
- ticket-evidence.ts
- marker-correction.ts
- source-scan-archive.ts
- work.ts
- cost-ledger.ts
- it-specialist.ts
- ControlStore
- scheduler.ts
- conversations/conversations.ts
- indeterminate
- OfficeSnapshot
- common.cjs
- replay.ts
- bot-redo/reconcile.ts
- routing.ts
- request.ts
- deploy-plan.ts
- vendor-readback-action.ts
- cost-ledger.ts
- coordination.ts
- linked-pickup.ts
- service-health.ts
- credential-spans.ts
- telemetry.ts
- controller-runtime.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- ITDeskBlockers.tsx
- spawn-command.ts
- session-bridge.ts
- audit.ts
- routing.cjs
- session-context-client.ts
- projects.ts
- LoadingState
- on-merge-sync.cjs
- clock.ts
- assignment-poll.ts
- original-git.ts
- archive-plan.cjs
- conversations/slack.ts
- lesson-selection.ts
- backlog-status.ts
- workflow-log/capture.ts
- observe-metadata-patch.ts
- state-parts.ts
- time-scope.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- pilot-delivery.ts
- sanitize
- qa/assignment.ts
- http/commands.ts
- merge-wiki-sync.cjs
- quota/reconcile.ts
- interrupted-work-recovery.ts
- features/commands.ts
- Execute
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- pr-observation-shape.ts
- session-scope.ts
- pre-push-boundary.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- reconcileGitHubWrite
- Ticket
- RecoveryReadEvidence
- cms-source-coverage.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- command
- source-review-boundary.ts
- command-registry.ts
- ref_node_child_process
- cms-handoff/selection.ts
- server/cli.ts
- assign-unowned-issue.ts
- daily-cto.ts
- qa-case/selection.ts
- cms-handoff/ledger.ts
- draft-provenance.ts
- pre-tool-command-inventory.ts
- provider-evidence.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- call-ledger.ts
- brain/reader.ts
- resume-control.ts
- continue-unsealed-qa.ts
- admit-improvement.ts
- readBoundedBytesNoFollowSync
- local-config.ts
- resume-after-sign-in.ts
- pre-tool-vendor-readback.ts
- weekly-rollup.ts
- wiki-inventory-claim.ts
- observe-prs.ts
- claude-session-inventory.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- marker-interruption.ts
- track-alerts.ts
- control-store.ts
- extract-worker.mjs
- dependabot-tracker-timeline.ts
- .now
- writer-recovery-view.ts
- unit-test-scope.mjs
- restoreInPlace
- excerpts.ts
- vendor-readback-ownership.ts
- merge-notice-evidence.ts
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- executable-acl.ts
- ref_zod
- unblock-brief.ts
- session-snapshot-cleanup.ts
- evidence-text.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 666 edges
2. `TicketJob` - 405 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 189 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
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

## Communities (215 total, 8 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 1 - "shared.ts"
Cohesion: 0.03
Nodes (152): recoverCTOInput(), outputs, originalQuotaReceipts(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents, passiveItems (+144 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (125): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), METADATA_PARKS_PER_OBSERVATION, recoverMetadataPark() (+117 more)

### Community 3 - ".getEffect"
Cohesion: 0.07
Nodes (67): recheckBasePreflight(), hasLaneEffect(), readBackLegacyLane(), Route, resolveLane(), cardStatus(), projectCards(), setCardStatus() (+59 more)

### Community 4 - "index.tsx"
Cohesion: 0.04
Nodes (114): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+106 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.09
Nodes (46): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+38 more)

### Community 6 - "officeTime"
Cohesion: 0.04
Nodes (71): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+63 more)

### Community 7 - "assignments.ts"
Cohesion: 0.11
Nodes (22): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), guidanceExcerpt(), KnowledgeContext, knowledgeSnapshot(), officeKnowledgeSnapshot(), lessonForProject() (+14 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (93): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+85 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (59): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+51 more)

### Community 10 - "project-graphql.ts"
Cohesion: 0.07
Nodes (70): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog(), laneEffectKey() (+62 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (107): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+99 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (50): itChatPrompt(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+42 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (104): RefusalPickupParkFailure, admitTechnicalReviewPark(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions (+96 more)

### Community 15 - ".emit"
Cohesion: 0.07
Nodes (49): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext() (+41 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (75): createConversationDrafts(), BrainDrawer(), keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), releaseSoundEvents (+67 more)

### Community 17 - "index.ts"
Cohesion: 0.06
Nodes (51): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+43 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+56 more)

### Community 19 - "jiraBinding"
Cohesion: 0.10
Nodes (57): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+49 more)

### Community 20 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (67): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), legacyRecovery() (+59 more)

### Community 21 - "MaintenanceRun"
Cohesion: 0.07
Nodes (36): reconcileNoticeConfirmations(), CheckpointEligibility, BrainFollowup, Result, BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema (+28 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+45 more)

### Community 23 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (66): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+58 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (85): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneName(), movableLane(), moveLane(), AdmissionOwners (+77 more)

### Community 26 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (49): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+41 more)

### Community 27 - "publish-pr.ts"
Cohesion: 0.09
Nodes (39): NOT_AT_TARGET, readBackSavedDraftUpdates(), retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate() (+31 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (60): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+52 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (51): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+43 more)

### Community 30 - "jira-stage.ts"
Cohesion: 0.06
Nodes (52): waitingStep(), intakeMembership(), movedHeadNote(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote() (+44 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (37): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+29 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "github-delivery.ts"
Cohesion: 0.05
Nodes (82): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+74 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (54): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, PacketInput, digest(), incidentId() (+46 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+40 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), priorConversationResolution() (+53 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "Coordinator"
Cohesion: 0.07
Nodes (13): deliveryIntakeBlocker(), savePickup(), applyIntakeObservation(), jiraIssueRows(), coordination(), Coordinator, PollTrace, jiraId() (+5 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (60): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+52 more)

### Community 40 - "handsOff"
Cohesion: 0.11
Nodes (47): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+39 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (32): GraphqlAnswer, graphqlAnswer(), responseBody(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf() (+24 more)

### Community 42 - "incidents.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (57): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+49 more)

### Community 44 - ".transaction"
Cohesion: 0.10
Nodes (35): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+27 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (42): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+34 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 48 - "outbox.ts"
Cohesion: 0.07
Nodes (46): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+38 more)

### Community 49 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (54): readWriterReceipts(), read(), BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+46 more)

### Community 50 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (75): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+67 more)

### Community 51 - "workKey"
Cohesion: 0.04
Nodes (166): closeoutRecoveryCandidate(), partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+158 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 53 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (75): defaultPickupStatus(), Write, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher (+67 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (37): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+29 more)

### Community 55 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (50): project, [projectId, jobId, ...extra], [id, job, ...extra], project, OwnerCloseoutBoard, assessmentSubject(), assessOriginal(), privatePath() (+42 more)

### Community 56 - "store/effects.ts"
Cohesion: 0.13
Nodes (28): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature(), currentApproval() (+20 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.10
Nodes (37): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+29 more)

### Community 58 - "sanitizeObject"
Cohesion: 0.08
Nodes (40): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+32 more)

### Community 59 - "notifications.ts"
Cohesion: 0.14
Nodes (20): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+12 more)

### Community 60 - "currentAssignment"
Cohesion: 0.04
Nodes (124): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), unreplayableQuotaWriter(), requeueSpentPreflight(), latestWriterRun(), NOT_RETRYABLE (+116 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (36): runningRevision(), runningRevision(), DATA, ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease() (+28 more)

### Community 62 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 63 - "jira-azure/issue-publication.ts"
Cohesion: 0.08
Nodes (27): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+19 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (50): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+42 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 66 - "coordination-pump.ts"
Cohesion: 0.11
Nodes (46): implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+38 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (23): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), GitHubMaintenance, MaintenanceSchema (+15 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.12
Nodes (34): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId() (+26 more)

### Community 69 - "features.ts"
Cohesion: 0.10
Nodes (35): FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+27 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 71 - "redactEvidence"
Cohesion: 0.09
Nodes (32): invalidateDismissals(), eventId(), absent(), IncidentLedger, isOpen(), redactEvidence(), admitRepairWaits(), Covered (+24 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+25 more)

### Community 73 - "TicketJob"
Cohesion: 0.04
Nodes (95): initialManualStart(), recordCandidateCleanup(), Execute, installDependencies(), major(), interruptedRemoval(), maintenanceCandidate(), moveAside() (+87 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (23): bindGitHubRunner(), Runner, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential(), ChildCredential (+15 more)

### Community 75 - "demand-facts.ts"
Cohesion: 0.11
Nodes (32): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+24 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "Role"
Cohesion: 0.09
Nodes (58): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+50 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 79 - "history-budget.ts"
Cohesion: 0.11
Nodes (17): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+9 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.04
Nodes (96): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+88 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (38): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop() (+30 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.10
Nodes (40): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+32 more)

### Community 84 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): sourceReview(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+14 more)

### Community 85 - "work.ts"
Cohesion: 0.13
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 86 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (37): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+29 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.16
Nodes (20): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+12 more)

### Community 88 - "ControlStore"
Cohesion: 0.13
Nodes (10): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest(), SeenReports, WAITING, waitingReport() (+2 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 90 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (28): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+20 more)

### Community 91 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (33): checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS, dueLessonDecisions() (+25 more)

### Community 93 - "common.cjs"
Cohesion: 0.09
Nodes (40): main(), parse(), connections(), fs, main(), path, fs, main() (+32 more)

### Community 94 - "replay.ts"
Cohesion: 0.11
Nodes (24): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+16 more)

### Community 95 - "bot-redo/reconcile.ts"
Cohesion: 0.14
Nodes (40): MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor() (+32 more)

### Community 96 - "routing.ts"
Cohesion: 0.10
Nodes (24): LOCAL_BINDINGS, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+16 more)

### Community 97 - "request.ts"
Cohesion: 0.10
Nodes (36): notOwned(), accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload (+28 more)

### Community 98 - "deploy-plan.ts"
Cohesion: 0.17
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+17 more)

### Community 99 - "vendor-readback-action.ts"
Cohesion: 0.35
Nodes (9): ActionState, vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint(), VENDOR_READBACK_PENDING, VendorReadbackDisposition, vendorRejectionRun() (+1 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.21
Nodes (15): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, MergeNoticeEvidence, isMergeCommit() (+7 more)

### Community 101 - "coordination.ts"
Cohesion: 0.09
Nodes (29): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+21 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.14
Nodes (29): hasTriagePromotion(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), refusal() (+21 more)

### Community 103 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+17 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.11
Nodes (22): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+14 more)

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (29): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+21 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 109 - "ITDeskBlockers.tsx"
Cohesion: 0.12
Nodes (28): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+20 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.07
Nodes (41): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+33 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.09
Nodes (30): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 112 - "audit.ts"
Cohesion: 0.15
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+15 more)

### Community 113 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.08
Nodes (15): ConversationRetry, reconcileConversation(), QuestionNotifications, GitHubCalls, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+7 more)

### Community 115 - "projects.ts"
Cohesion: 0.10
Nodes (30): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, CmsSourceHandoffPolicy, LEGACY_JIRA_CONNECTION, OfficeConfigInputs (+22 more)

### Community 116 - "LoadingState"
Cohesion: 0.08
Nodes (43): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+35 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, { spawnSync }, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "clock.ts"
Cohesion: 0.18
Nodes (18): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), lastFriday(), rollupDue() (+10 more)

### Community 119 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (50): currentOutbox(), refreshBacklogPromotionOutbox(), retryCandidateCleanup(), promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone(), goneQuery() (+42 more)

### Community 120 - "original-git.ts"
Cohesion: 0.11
Nodes (43): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+35 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "conversations/slack.ts"
Cohesion: 0.12
Nodes (16): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema (+8 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.15
Nodes (16): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+8 more)

### Community 124 - "backlog-status.ts"
Cohesion: 0.11
Nodes (17): PromotionTarget, disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+9 more)

### Community 125 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (22): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+14 more)

### Community 126 - "observe-metadata-patch.ts"
Cohesion: 0.24
Nodes (13): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+5 more)

### Community 127 - "state-parts.ts"
Cohesion: 0.15
Nodes (12): sanitizeObject(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+4 more)

### Community 128 - "time-scope.ts"
Cohesion: 0.07
Nodes (49): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), JiraAttempt, JiraWorklogExpected (+41 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.12
Nodes (18): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+10 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (15): noQuotaHold, ResumeProject, dispatchNightly(), drainDelivery(), enableNightly(), requestDelivery(), startPilot(), OfficeQAHandoffInput (+7 more)

### Community 134 - "sanitize"
Cohesion: 0.13
Nodes (26): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+18 more)

### Community 135 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.14
Nodes (22): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), normalizeStatement(), baselineLearning(), configureKnowledge(), declineLessonIssue(), reactivateLesson() (+14 more)

### Community 137 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 138 - "quota/reconcile.ts"
Cohesion: 0.30
Nodes (12): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+4 more)

### Community 139 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 140 - "features/commands.ts"
Cohesion: 0.14
Nodes (26): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+18 more)

### Community 141 - "Execute"
Cohesion: 0.15
Nodes (24): Execute, openJobOwner(), commentAuthor(), CommentReceipt, issueUrl(), ParkComment, readParkComment(), assertReturnEffect() (+16 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.25
Nodes (11): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+3 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.19
Nodes (9): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+1 more)

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (50): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+42 more)

### Community 145 - "pr-observation-shape.ts"
Cohesion: 0.16
Nodes (22): withGitHubOperation(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR, enumValue(), graphqlPR() (+14 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 151 - "reconcileGitHubWrite"
Cohesion: 0.14
Nodes (19): diagnosticProof(), recoverDiscovery(), scopeNote(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack() (+11 more)

### Community 152 - "Ticket"
Cohesion: 0.14
Nodes (15): candidateBranchMoved(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, unpack(), Carried, findingsOwedToRetest() (+7 more)

### Community 154 - "cms-source-coverage.ts"
Cohesion: 0.36
Nodes (8): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageView

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.09
Nodes (45): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+37 more)

### Community 157 - "command"
Cohesion: 0.13
Nodes (30): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+22 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): sourceGap, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 161 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 163 - "assign-unowned-issue.ts"
Cohesion: 0.18
Nodes (18): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+10 more)

### Community 164 - "daily-cto.ts"
Cohesion: 0.12
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, applyGoalReview(), DailyResultSchema, DeliveryJob (+15 more)

### Community 165 - "qa-case/selection.ts"
Cohesion: 0.29
Nodes (7): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.15
Nodes (23): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+15 more)

### Community 167 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 168 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 175 - "brain/reader.ts"
Cohesion: 0.13
Nodes (11): committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+3 more)

### Community 176 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 177 - "continue-unsealed-qa.ts"
Cohesion: 0.15
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 178 - "admit-improvement.ts"
Cohesion: 0.22
Nodes (15): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+7 more)

### Community 179 - "readBoundedBytesNoFollowSync"
Cohesion: 0.17
Nodes (14): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, readWorkflowBinary(), config(), ghLaunchProfile(), verify() (+6 more)

### Community 180 - "local-config.ts"
Cohesion: 0.21
Nodes (17): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+9 more)

### Community 181 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 182 - "pre-tool-vendor-readback.ts"
Cohesion: 0.18
Nodes (19): inspectHistoricalCommands(), bindOriginalComments(), readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers(), assignment(), inOrder() (+11 more)

### Community 183 - "weekly-rollup.ts"
Cohesion: 0.16
Nodes (15): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), RollupResult, harperFolder(), KnowledgeRunner (+7 more)

### Community 184 - "wiki-inventory-claim.ts"
Cohesion: 0.35
Nodes (13): wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), redoFor(), observeInventoryWait(), requeue() (+5 more)

### Community 185 - "observe-prs.ts"
Cohesion: 0.24
Nodes (14): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), refreshConflicted(), refreshSettled(), admissible(), cachedConflict() (+6 more)

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "marker-interruption.ts"
Cohesion: 0.20
Nodes (15): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+7 more)

### Community 190 - "track-alerts.ts"
Cohesion: 0.25
Nodes (12): AlertContext, observeCoveredAlert(), fixedPrewriter(), ALERT_GRACE_MS, DependabotAlert, dependabotAlert(), unansweredAlerts(), updates() (+4 more)

### Community 191 - "control-store.ts"
Cohesion: 0.21
Nodes (7): Briefing, saveReviewBriefing(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 194 - ".now"
Cohesion: 0.18
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 195 - "writer-recovery-view.ts"
Cohesion: 0.11
Nodes (28): restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WRITER_STAGES, writerRestartCandidate() (+20 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 199 - "vendor-readback-ownership.ts"
Cohesion: 0.44
Nodes (7): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim(), vendorCheckpointMirror()

### Community 200 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 201 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "executable-acl.ts"
Cohesion: 0.38
Nodes (5): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 211 - "ref_zod"
Cohesion: 0.33
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 212 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `owner-merged-stopped.ts`, `digest`, `.getEffect`, `HistoryRefusal`, `officeTime`, `assignments.ts`, `run-retrospective.ts`, `project-graphql.ts`, `worker-runtime.ts`, `decide-review.ts`, `.emit`, `index.ts`, `resume-arrivals.ts`, `jiraBinding`, `accept-stage-result.ts`, `MaintenanceRun`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `scheduled-captures.ts`, `jira-stage.ts`, `OfficeScene.tsx`, `github-delivery.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `source-review-evidence.ts`, `handsOff`, `pr-observation-graphql.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `owned-artifact.ts`, `tracking-issue.ts`, `workKey`, `pr-observation-graphql.ts`, `accessibility-sources.ts`, `covered-alert/observe.ts`, `store/effects.ts`, `sanitizeObject`, `notifications.ts`, `currentAssignment`, `provider-observation.ts`, `jira-azure/issue-publication.ts`, `scheduled-captures.ts`, `coordination-pump.ts`, `maintenance/maintenance.ts`, `record-trigger.ts`, `redactEvidence`, `ticket-evidence.ts`, `TicketJob`, `demand-facts.ts`, `Role`, `ref_node_sqlite`, `history-budget.ts`, `write-boundary.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `cost-ledger.ts`, `it-specialist.ts`, `scheduler.ts`, `conversations/conversations.ts`, `indeterminate`, `OfficeSnapshot`, `bot-redo/reconcile.ts`, `routing.ts`, `request.ts`, `cost-ledger.ts`, `coordination.ts`, `linked-pickup.ts`, `controller-runtime.ts`, `ITDeskBlockers.tsx`, `spawn-command.ts`, `session-bridge.ts`, `session-context-client.ts`, `clock.ts`, `assignment-poll.ts`, `original-git.ts`, `conversations/slack.ts`, `lesson-selection.ts`, `backlog-status.ts`, `observe-metadata-patch.ts`, `state-parts.ts`, `time-scope.ts`, `session-bridge.ts`, `pilot-delivery.ts`, `sanitize`, `http/commands.ts`, `quota/reconcile.ts`, `interrupted-work-recovery.ts`, `features/commands.ts`, `Execute`, `investigations/ledger.ts`, `reconcileGitHubWrite`, `Ticket`, `readiness/failed-check-diagnosis.ts`, `command`, `source-review-boundary.ts`, `assign-unowned-issue.ts`, `daily-cto.ts`, `qa-case/selection.ts`, `cms-handoff/ledger.ts`, `draft-provenance.ts`, `continue-unsealed-qa.ts`, `admit-improvement.ts`, `resume-after-sign-in.ts`, `pre-tool-vendor-readback.ts`, `weekly-rollup.ts`, `wiki-inventory-claim.ts`, `marker-interruption.ts`, `track-alerts.ts`, `control-store.ts`, `dependabot-tracker-timeline.ts`, `.now`, `writer-recovery-view.ts`, `vendor-readback-ownership.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.030977821675496096 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `shared.ts`, `digest`, `.getEffect`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `project-graphql.ts`, `quota/reconcile.ts`, `interrupted-work-recovery.ts`, `Execute`, `decide-review.ts`, `.emit`, `App.tsx`, `officeTime`, `resume-arrivals.ts`, `accept-stage-result.ts`, `MaintenanceRun`, `stopped-record.ts`, `reconcileGitHubWrite`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `github-delivery.ts`, `scheduled-work.ts`, `draft-provenance.ts`, `handsOff`, `outbox.ts`, `tracking-issue.ts`, `workKey`, `covered-alert/observe.ts`, `wiki-inventory-claim.ts`, `observe-prs.ts`, `store/effects.ts`, `call-scope.ts`, `currentAssignment`, `marker-interruption.ts`, `track-alerts.ts`, `coordination-pump.ts`, `writer-recovery-view.ts`, `record-trigger.ts`, `merge-notice-evidence.ts`, `recovery-read-scope.ts`, `Role`, `marker-correction.ts`, `it-specialist.ts`, `scheduler.ts`, `bot-redo/reconcile.ts`, `routing.ts`, `request.ts`, `cost-ledger.ts`, `linked-pickup.ts`, `ITDeskBlockers.tsx`, `assignment-poll.ts`, `original-git.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04819277108433735 - nodes in this community are weakly interconnected._
- **Why does `Engine` connect `pilot-delivery.ts` to `shared.ts`, `session-bridge.ts`, `officeTime`, `resume-arrivals.ts`, `MaintenanceRun`, `reconcileGitHubWrite`, `Ticket`, `scheduled-captures.ts`, `github-delivery.ts`, `assign-unowned-issue.ts`, `scheduled-work.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `continue-unsealed-qa.ts`, `workKey`, `sanitizeObject`, `notifications.ts`, `provider-observation.ts`, `jira-azure/issue-publication.ts`, `scheduled-captures.ts`, `maintenance/maintenance.ts`, `TicketJob`, `conversations/conversations.ts`, `coordination.ts`, `session-context-client.ts`, `conversations/slack.ts`, `backlog-status.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04076367389060888 - nodes in this community are weakly interconnected._