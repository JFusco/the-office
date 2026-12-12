# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1726 files · ~765,074 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9396 nodes · 43255 edges · 200 communities (189 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1348 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d0ed21d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- TicketJob
- digest
- project-graphql.ts
- index.tsx
- HistoryRefusal
- change-scope.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- CommandFailure
- constellation-runtime.ts
- officeTime
- sign-in-unpark.ts
- accept-stage-result.ts
- engine.ts
- App.tsx
- index.ts
- ref_node_crypto
- dependencies.ts
- restoreInPlace
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- backlog-promotion.ts
- process.ts
- service-health.ts
- github.ts
- deploy.ts
- OfficeScene.tsx
- currentAssignment
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- jira-azure/issue-publication.ts
- source-review-evidence.ts
- dependabot-tracker-timeline.ts
- pr-observation-graphql.ts
- backup-stores.ts
- ticket-stage-runner.ts
- features/commands.ts
- jiraBinding
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- brain-maintenance.ts
- Coordinator
- projects.ts
- covered-alert/observe.ts
- review-run.ts
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- tracking-issue.ts
- release-manifest.ts
- sanitize
- Store
- scheduled-captures.ts
- record-trigger.ts
- original-writer.ts
- coordination-pump.ts
- MaintenanceRun
- JiraIssuePublisher
- TimeBook.tsx
- source-scan-archive.ts
- vendor-readback-ownership.ts
- server/cli.ts
- identity-runtime.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- deploy-plan.ts
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- route-activation.ts
- controller-runtime.ts
- publish-pr.ts
- it-specialist.ts
- daily-cto.ts
- .emit
- Outbox.tsx
- classify-marked-commits.ts
- store/effects.ts
- wiki-graph.cjs
- knowledge.ts
- salvage-worktree.ts
- merge-wiki-sync.cjs
- incident-command.ts
- app-config.ts
- write-boundary.ts
- observe-github-merges.ts
- ref_zod
- linked-pickup.ts
- notifications.ts
- credential-spans.ts
- conversations/conversations.ts
- highestStableAtLeast
- backup-stores.ts
- audit-plan-candidates.cjs
- retired-completion.ts
- RecoveryReadEvidence
- session-bridge.ts
- state-parts.ts
- routing.cjs
- session-context-client.ts
- .getEffect
- work.ts
- on-merge-sync.cjs
- owned-artifact.ts
- Conversation.tsx
- original-git.ts
- common.cjs
- http/commands.ts
- worker-result.ts
- enrollment-gate.ts
- draft-provenance.ts
- unsent-time.ts
- OfficeConfigView.tsx
- cost-ledger.ts
- poll-timings.ts
- command
- session-bridge.ts
- harness-baseline.ts
- audit.ts
- Ticket
- team-conversation-pump.ts
- retire-backlogged.ts
- offices.ts
- json-layers.ts
- OfficeProject
- request.ts
- record-push.ts
- session-context-file.ts
- bare-value.ts
- security.ts
- time-readback.ts
- session-scope.ts
- document.ts
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- statusField
- telemetry/report.ts
- projectOutbox
- supersedingDelivery
- workflow-log/capture.ts
- lesson-selection.ts
- quotedSpans
- discovery-recovery.ts
- command-registry.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- weekly-rollup.ts
- jira-attempts.ts
- activeEffectId
- push-destination.ts
- local-config.ts
- readBoundedBytesNoFollowSync
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- ITDeskBlockers.tsx
- refresh-issue-state.cjs
- release-marker-policy.ts
- interrupted-work-recovery.ts
- connectWith
- JiraWorklogTransport
- spawn-command.ts
- shared.ts
- admit-improvement.ts
- metadata-park-words.ts
- packed-consumer-pnpm.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- features.ts
- ref_node_url
- extract-worker.mjs
- inspect.ts
- ticket-evidence.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 146 edges
9. `StageResult` - 145 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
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

## Communities (200 total, 11 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (21): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+13 more)

### Community 1 - "TicketJob"
Cohesion: 0.03
Nodes (164): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), assertNoModelFallback(), enterBoundRetry() (+156 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (123): metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), stagePrompt(), acceptedConflictUpdate(), Binding, Content (+115 more)

### Community 3 - "project-graphql.ts"
Cohesion: 0.07
Nodes (73): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+65 more)

### Community 4 - "index.tsx"
Cohesion: 0.04
Nodes (124): ChatMarkdown(), lessonDecisionState(), ChatMarkdown, MessageText(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision() (+116 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.06
Nodes (62): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+54 more)

### Community 6 - "change-scope.ts"
Cohesion: 0.10
Nodes (37): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+29 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (71): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+63 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (106): ADOPTION_STALLED_MS, BacklogPromotionAction, WriterReads, writerOutbox(), jiraQueueProgress(), deliveryRoles, JiraQueueProgress, TicketProgress (+98 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 10 - "CommandFailure"
Cohesion: 0.11
Nodes (21): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 11 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (59): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget() (+51 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (139): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+131 more)

### Community 13 - "sign-in-unpark.ts"
Cohesion: 0.05
Nodes (66): MAX_SIGN_IN_UNPARKS, waitingStep(), implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha() (+58 more)

### Community 14 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (157): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+149 more)

### Community 15 - "engine.ts"
Cohesion: 0.05
Nodes (36): noQuotaHold, ResumeProject, AzureMonitor, correlatedBuild(), requestMail(), enableNightly(), resumeAfterSignIn(), drainMaintenance() (+28 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (73): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+65 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (71): assertQuestionVisibility(), incidentsRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices (+63 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.11
Nodes (66): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+58 more)

### Community 19 - "dependencies.ts"
Cohesion: 0.13
Nodes (23): Admission, admit(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, boundDashboard(), dashboardBindings (+15 more)

### Community 20 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 21 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (55): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+47 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+57 more)

### Community 23 - "assignments.ts"
Cohesion: 0.05
Nodes (65): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), fits() (+57 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+47 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+68 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (37): candidateWorkspaceEnvironment(), assignmentSubject(), LessonSelection, catalogLine(), ModelRoute, labels, toolActivity(), workerActivity() (+29 more)

### Community 27 - "backlog-promotion.ts"
Cohesion: 0.18
Nodes (22): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+14 more)

### Community 28 - "process.ts"
Cohesion: 0.09
Nodes (48): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+40 more)

### Community 29 - "service-health.ts"
Cohesion: 0.08
Nodes (32): githubProgressAction(), resolveGitHubInventoryAction(), githubAuthError(), legacyPRInventoryCountError, quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords() (+24 more)

### Community 30 - "github.ts"
Cohesion: 0.10
Nodes (25): withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, githubPRDescription() (+17 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (36): abandon(), advance(), DeployContext, DeployTimings, deploy(), DEPLOY_STEPS, DeployFacts, startDeployJournal() (+28 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "currentAssignment"
Cohesion: 0.03
Nodes (232): assessOriginal(), privatePath(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+224 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+41 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+40 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "jira-azure/issue-publication.ts"
Cohesion: 0.09
Nodes (41): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+33 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (60): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+52 more)

### Community 40 - "dependabot-tracker-timeline.ts"
Cohesion: 0.23
Nodes (12): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+4 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (43): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+35 more)

### Community 42 - "backup-stores.ts"
Cohesion: 0.16
Nodes (17): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+9 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (54): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+46 more)

### Community 44 - "features/commands.ts"
Cohesion: 0.20
Nodes (21): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+13 more)

### Community 45 - "jiraBinding"
Cohesion: 0.10
Nodes (36): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+28 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+46 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (63): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+55 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+43 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+67 more)

### Community 50 - "EffectIntent"
Cohesion: 0.08
Nodes (39): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, number() (+31 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.10
Nodes (38): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+30 more)

### Community 52 - "brain-maintenance.ts"
Cohesion: 0.09
Nodes (26): captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+18 more)

### Community 53 - "Coordinator"
Cohesion: 0.07
Nodes (5): savePickup(), coordination(), Coordinator, PollTrace, ReadAttempt

### Community 54 - "projects.ts"
Cohesion: 0.10
Nodes (33): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, LEGACY_JIRA_CONNECTION, DEFAULT_STAGE_STATUSES, intakeStatus (+25 more)

### Community 55 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (43): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assessmentSubject(), coveredAuthority(), matchesCoveredCloseIntent(), coveredIssueReadback() (+35 more)

### Community 56 - "review-run.ts"
Cohesion: 0.12
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+26 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (45): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+37 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (22): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope (+14 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (62): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+54 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.15
Nodes (20): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+12 more)

### Community 62 - "sanitize"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 63 - "Store"
Cohesion: 0.03
Nodes (153): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), readBoundRecovery(), readBoundResult(), inspect() (+145 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (64): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature() (+56 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+28 more)

### Community 66 - "original-writer.ts"
Cohesion: 0.10
Nodes (28): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, hash, payload (+20 more)

### Community 67 - "coordination-pump.ts"
Cohesion: 0.20
Nodes (29): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+21 more)

### Community 68 - "MaintenanceRun"
Cohesion: 0.07
Nodes (59): bindLegacyRetries(), LEGACY_LIMIT, learningDigest(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+51 more)

### Community 69 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 70 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (31): TelemetryReport, AzureBuild, CostBar(), coverage(), tokens(), usd(), KpiTiles(), command() (+23 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): sourceReview(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+14 more)

### Community 72 - "vendor-readback-ownership.ts"
Cohesion: 0.44
Nodes (7): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim(), vendorCheckpointMirror()

### Community 74 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (50): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+42 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.10
Nodes (45): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+37 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.15
Nodes (31): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+23 more)

### Community 79 - "deploy-plan.ts"
Cohesion: 0.16
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+17 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (46): maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime() (+38 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "own-work.ts"
Cohesion: 0.06
Nodes (59): nextAttemptAt(), readbackDispatchGuidance(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap() (+51 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (66): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+58 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (18): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+10 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.08
Nodes (51): NOT_AT_TARGET, activeRetry(), readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead() (+43 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.08
Nodes (36): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+28 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.06
Nodes (37): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+29 more)

### Community 89 - ".emit"
Cohesion: 0.06
Nodes (33): reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+25 more)

### Community 90 - "Outbox.tsx"
Cohesion: 0.09
Nodes (24): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+16 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 92 - "store/effects.ts"
Cohesion: 0.07
Nodes (67): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+59 more)

### Community 93 - "wiki-graph.cjs"
Cohesion: 0.26
Nodes (15): connections(), fs, main(), path, remoteSlug(), slash(), collect(), add() (+7 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.09
Nodes (27): BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema (+19 more)

### Community 95 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 98 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 99 - "write-boundary.ts"
Cohesion: 0.12
Nodes (24): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+16 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 101 - "ref_zod"
Cohesion: 0.33
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 102 - "linked-pickup.ts"
Cohesion: 0.09
Nodes (56): deliveryIntakeBlocker(), admitReadyCards(), intakeControls(), automaticLane(), firstBacklog(), hasTriagePromotion(), appendPage(), boundQuery (+48 more)

### Community 103 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.07
Nodes (35): BareValue, AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE (+27 more)

### Community 105 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (35): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+27 more)

### Community 106 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "retired-completion.ts"
Cohesion: 0.11
Nodes (21): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+13 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (9): CommittedBrain, file, project, root, InFlightOperations, recoveryReadProject(), projectById(), deliveryTeamQueue() (+1 more)

### Community 115 - ".getEffect"
Cohesion: 0.05
Nodes (88): AdmissionOwners, disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), DashboardDisposition, dashboardDisposition(), observeDashboard(), Assignment (+80 more)

### Community 116 - "work.ts"
Cohesion: 0.10
Nodes (24): effectiveCause(), REPLACED, NO_RECORD, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+16 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (36): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+28 more)

### Community 118 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (26): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), invocationSource(), sections, savedSourceEvidence(), BoundedBytes (+18 more)

### Community 119 - "Conversation.tsx"
Cohesion: 0.15
Nodes (17): FeatureRound, ConversationDraft, handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), draftKey(), readDraft() (+9 more)

### Community 120 - "original-git.ts"
Cohesion: 0.17
Nodes (29): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), Git, hasCommit() (+21 more)

### Community 121 - "common.cjs"
Cohesion: 0.10
Nodes (40): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+32 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.09
Nodes (30): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), normalizeStatement(), decideOfficeProposal(), mirrorOfficeKnowledge() (+22 more)

### Community 123 - "worker-result.ts"
Cohesion: 0.12
Nodes (20): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), originalCase(), refusal (+12 more)

### Community 124 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (23): featureById(), currentApproval(), featureGate(), predecessorComplete(), Link, linkFeature(), recoveryHeld(), DeliveryPreflight (+15 more)

### Community 125 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 126 - "unsent-time.ts"
Cohesion: 0.14
Nodes (18): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, ScopeRow, clearUnsent() (+10 more)

### Community 127 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+20 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "command"
Cohesion: 0.11
Nodes (39): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+31 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "audit.ts"
Cohesion: 0.14
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+15 more)

### Community 134 - "Ticket"
Cohesion: 0.05
Nodes (49): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+41 more)

### Community 135 - "team-conversation-pump.ts"
Cohesion: 0.13
Nodes (30): assertConversationReadback(), finishLegacyItReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+22 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (27): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack() (+19 more)

### Community 137 - "offices.ts"
Cohesion: 0.16
Nodes (9): ConversationRetry, QuestionNotifications, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, LEGACY_AUTOMATION (+1 more)

### Community 138 - "json-layers.ts"
Cohesion: 0.22
Nodes (11): nameEnd(), nonStringSpans(), decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 139 - "OfficeProject"
Cohesion: 0.13
Nodes (29): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+21 more)

### Community 140 - "request.ts"
Cohesion: 0.08
Nodes (70): MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+62 more)

### Community 141 - "record-push.ts"
Cohesion: 0.20
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "bare-value.ts"
Cohesion: 0.30
Nodes (14): bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt(), SIMPLE (+6 more)

### Community 144 - "security.ts"
Cohesion: 0.11
Nodes (23): URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted() (+15 more)

### Community 145 - "time-readback.ts"
Cohesion: 0.16
Nodes (15): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, hoursReadbackPending(), Ledger, Read, dueReadback(), missedSinceVerified() (+7 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+18 more)

### Community 151 - "statusField"
Cohesion: 0.12
Nodes (45): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+37 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 153 - "projectOutbox"
Cohesion: 0.21
Nodes (15): metadataParkAction(), projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), decidedFor(), deliveryRetryPending(), checkpointHasMaintenanceAlert() (+7 more)

### Community 154 - "supersedingDelivery"
Cohesion: 0.26
Nodes (11): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, supersedeSlackDelivery(), replacementContext() (+3 more)

### Community 155 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image() (+13 more)

### Community 156 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (15): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), lessonText(), MAINTENANCE, MAX_LESSONS (+7 more)

### Community 157 - "quotedSpans"
Cohesion: 0.40
Nodes (5): apostropheEnd(), labelBefore(), quotedEnd(), quotedSpans(), unresolvedAt()

### Community 158 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (8): Assessment, diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery(), scopeNote()

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (30): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+22 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+32 more)

### Community 162 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (32): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+24 more)

### Community 163 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 164 - "activeEffectId"
Cohesion: 0.09
Nodes (48): hasLaneEffect(), readBackLegacyLane(), Route, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects() (+40 more)

### Community 165 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 166 - "local-config.ts"
Cohesion: 0.09
Nodes (36): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), FeaturePlanningBindings (+28 more)

### Community 167 - "readBoundedBytesNoFollowSync"
Cohesion: 0.14
Nodes (18): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+10 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ITDeskBlockers.tsx"
Cohesion: 0.21
Nodes (15): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+7 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (13): atomicWrite(), advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed() (+5 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 175 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 177 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno (+19 more)

### Community 178 - "shared.ts"
Cohesion: 0.03
Nodes (101): recoverCTOInput(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal() (+93 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 184 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 186 - "coordination.ts"
Cohesion: 0.11
Nodes (29): dependencyCompletionKey(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations(), dailyCheckpointRoute(), pruneCompletedReads(), READ_OPERATIONS (+21 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "features.ts"
Cohesion: 0.09
Nodes (32): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction (+24 more)

### Community 191 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.04
Nodes (63): followupReadOnly(), itChatPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), canFileGithubIssue(), followupAction() (+55 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `TicketJob`, `digest`, `project-graphql.ts`, `HistoryRefusal`, `incidents/routes.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `CommandFailure`, `sign-in-unpark.ts`, `accept-stage-result.ts`, `engine.ts`, `index.ts`, `ref_node_crypto`, `dependencies.ts`, `judge-resumes.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `backlog-promotion.ts`, `process.ts`, `github.ts`, `currentAssignment`, `scheduled-work.ts`, `blocker-followups.ts`, `jira-azure/issue-publication.ts`, `source-review-evidence.ts`, `dependabot-tracker-timeline.ts`, `pr-observation-graphql.ts`, `ticket-stage-runner.ts`, `features/commands.ts`, `jiraBinding`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `brain-maintenance.ts`, `covered-alert/observe.ts`, `review-run.ts`, `time-scope.ts`, `tracking-issue.ts`, `sanitize`, `scheduled-captures.ts`, `original-writer.ts`, `coordination-pump.ts`, `MaintenanceRun`, `JiraIssuePublisher`, `vendor-readback-ownership.ts`, `identity-runtime.ts`, `trial-comment.ts`, `jira-time.ts`, `maintenance/maintenance.ts`, `own-work.ts`, `marker-correction.ts`, `route-activation.ts`, `controller-runtime.ts`, `publish-pr.ts`, `it-specialist.ts`, `daily-cto.ts`, `.emit`, `classify-marked-commits.ts`, `store/effects.ts`, `write-boundary.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `notifications.ts`, `conversations/conversations.ts`, `retired-completion.ts`, `session-bridge.ts`, `state-parts.ts`, `session-context-client.ts`, `.getEffect`, `owned-artifact.ts`, `original-git.ts`, `http/commands.ts`, `worker-result.ts`, `enrollment-gate.ts`, `draft-provenance.ts`, `unsent-time.ts`, `cost-ledger.ts`, `Ticket`, `team-conversation-pump.ts`, `retire-backlogged.ts`, `offices.ts`, `OfficeProject`, `request.ts`, `record-push.ts`, `time-readback.ts`, `statusField`, `supersedingDelivery`, `lesson-selection.ts`, `discovery-recovery.ts`, `pre-tool-vendor-readback.ts`, `weekly-rollup.ts`, `jira-attempts.ts`, `activeEffectId`, `ITDeskBlockers.tsx`, `interrupted-work-recovery.ts`, `shared.ts`, `admit-improvement.ts`, `coordination.ts`, `inspect.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.02682597676179191 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `digest`, `project-graphql.ts`, `HistoryRefusal`, `team-conversation-pump.ts`, `OfficeSnapshot`, `retire-backlogged.ts`, `request.ts`, `sign-in-unpark.ts`, `accept-stage-result.ts`, `record-push.ts`, `officeTime`, `ref_node_crypto`, `dependencies.ts`, `stopped-record.ts`, `statusField`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `discovery-recovery.ts`, `currentAssignment`, `scheduled-work.ts`, `activeEffectId`, `interrupted-work-recovery.ts`, `shared.ts`, `covered-alert/observe.ts`, `call-scope.ts`, `coordination.ts`, `tracking-issue.ts`, `Store`, `scheduled-captures.ts`, `inspect.ts`, `original-writer.ts`, `coordination-pump.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `.emit`, `observe-github-merges.ts`, `linked-pickup.ts`, `retired-completion.ts`, `.getEffect`, `original-git.ts`, `worker-result.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04680754374005908 - nodes in this community are weakly interconnected._
- **Why does `DeploymentFence` connect `index.ts` to `offices.ts`, `deploy-plan.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07412491420727522 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04308702791461412 - nodes in this community are weakly interconnected._