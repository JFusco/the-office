# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1717 files · ~762,421 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9374 nodes · 43188 edges · 201 communities (189 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1342 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `feff8f04`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- artifact
- github-check-selection.ts
- Library.tsx
- write-boundary.ts
- metadata-admission.ts
- project-graphql.ts
- officeTime
- index.tsx
- superseded-wiki-pr.ts
- handsOff
- PMQueue.tsx
- change-scope.ts
- App.tsx
- request.ts
- holdReason
- MapView.tsx
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- team-conversation-pump.ts
- trial-comment.ts
- authorize.ts
- publish-pr.ts
- ref_node_crypto
- sign-in-unpark.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- TicketJob
- EffectIntent
- MaintenanceRun
- assignments.ts
- HistoryRefusal
- stopped-record.ts
- backlog-promotion.ts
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
- shared.ts
- pr-observation-graphql.ts
- marker-correction.ts
- ref_zod
- dependabot-tracker-timeline.ts
- workflow-log/capture.ts
- sanitize
- covered-alert/observe.ts
- deploy-plan.ts
- agents.ts
- Outbox.tsx
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- investigations/ledger.ts
- metered-runner.ts
- retire-backlogged.ts
- audit.ts
- recovery-read-scope.ts
- assignment-poll.ts
- http/commands.ts
- coordination.ts
- deploy-plan.ts
- GitHubDelivery
- rate-limit-samples.ts
- Role
- ref_node_sqlite
- prompts/conversations.ts
- ref_node_child_process
- tracking-issue.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- bareSpans
- Store
- Offices
- notifications.ts
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- knowledge.ts
- routing.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- jira-to-do.ts
- .getEffect
- cost-ledger.ts
- redactEvidence
- observe-github-merges.ts
- jira-time.ts
- unblock-brief.ts
- restart-writer.ts
- local-config.ts
- backup-stores.ts
- provider-observation.ts
- weekly-rollup.ts
- run-accounting.ts
- time-readback.ts
- session-context-file.ts
- CommittedBrain
- session-context-client.ts
- store.ts
- conversations/conversations.ts
- vendor-readback-action.ts
- pnpm-age-violation.ts
- on-merge-sync.cjs
- dependencies.ts
- classify-marked-commits.ts
- TelemetryPanel.tsx
- draft-provenance.ts
- source-review-boundary.ts
- features.ts
- unsent-time.ts
- transport.ts
- pr-discovery.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- office-time.ts
- recover-it-handoff.ts
- session-context-file.ts
- command-registry.ts
- model-routes.ts
- projects.ts
- process.ts
- deployment-fence.ts
- follow-production.ts
- on-merge-sync.cjs
- publish-pr.ts
- continue-unsealed-qa.ts
- source-review-evidence.ts
- accessibility-sources.ts
- preferences-store.ts
- refresh-issue-state.cjs
- lesson-selection.ts
- intent.ts
- interrupted-work-recovery.ts
- json-layers.ts
- supersedingDelivery
- backlog-promotion-ledger.ts
- call-ledger.ts
- harness-baseline.ts
- command
- viewer.js
- pr-body.ts
- session-scope.ts
- telemetry/report.ts
- plans.cjs
- RecoveryReadEvidence
- original-evidence.ts
- OfficeConfigView.tsx
- delivery-recoveries.ts
- github.ts
- QuotaObservation
- bare-value.ts
- reconcile-merges.cjs
- jira-attempts.ts
- release-marker-policy.ts
- lane-effect.ts
- cms-handoff/selection.ts
- connectWith
- contracts/failed-check-diagnosis.ts
- continue-access-only-plan.ts
- bound-writer.ts
- QuotaGovernor
- JiraWorklogTransport
- wait-idle.ts
- release-floor.ts
- serve-graph.cjs
- excerpts.ts
- validate_pr_body.cjs
- packed-consumer-pnpm.ts
- claude-session-inventory.ts
- record-push.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- reconcile-merges.cjs
- install-service.mjs
- session-snapshot-cleanup.ts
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
2. `TicketJob` - 400 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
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

## Communities (201 total, 12 thin omitted)

### Community 0 - "artifact"
Cohesion: 0.03
Nodes (193): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+185 more)

### Community 1 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (73): assertParkDecision(), resumeProviderReviews(), mergedByOwner(), observeFailedMergeChecks(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects() (+65 more)

### Community 2 - "Library.tsx"
Cohesion: 0.08
Nodes (38): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+30 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (105): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+97 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (112): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+104 more)

### Community 5 - "project-graphql.ts"
Cohesion: 0.09
Nodes (67): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, laneName() (+59 more)

### Community 6 - "officeTime"
Cohesion: 0.07
Nodes (103): officeTime(), Conversation(), FeatureList(), labels, ServiceHealthRow(), BlockerFollowups(), lessonsView(), LessonsPanel() (+95 more)

### Community 7 - "index.tsx"
Cohesion: 0.06
Nodes (86): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+78 more)

### Community 8 - "superseded-wiki-pr.ts"
Cohesion: 0.07
Nodes (73): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+65 more)

### Community 9 - "handsOff"
Cohesion: 0.07
Nodes (87): admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE (+79 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (90): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+82 more)

### Community 11 - "change-scope.ts"
Cohesion: 0.14
Nodes (25): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+17 more)

### Community 12 - "App.tsx"
Cohesion: 0.04
Nodes (90): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), keyOf() (+82 more)

### Community 13 - "request.ts"
Cohesion: 0.07
Nodes (89): notOwned(), accountedWrite(), publishedHead(), sha(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, MISSING_NATIVE_LINK, approveMerge() (+81 more)

### Community 14 - "holdReason"
Cohesion: 0.07
Nodes (73): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundResult(), inspect(), pendingQuotaWriter(), enterBoundRetry(), parentPrerequisite() (+65 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (59): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+51 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (83): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, activeMetadataPark() (+75 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+55 more)

### Community 19 - "jiraBinding"
Cohesion: 0.07
Nodes (64): settleRequestedSlackReplacement(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+56 more)

### Community 20 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (33): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), leadershipContext(), collectCTOFacts(), boundedIntake(), boundedJobs() (+25 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.07
Nodes (63): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+55 more)

### Community 22 - "authorize.ts"
Cohesion: 0.07
Nodes (52): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+44 more)

### Community 23 - "publish-pr.ts"
Cohesion: 0.06
Nodes (54): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+46 more)

### Community 24 - "ref_node_crypto"
Cohesion: 0.09
Nodes (48): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), ProviderEvidence, canonical() (+40 more)

### Community 25 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (45): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid() (+37 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (64): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate() (+56 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (61): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+53 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (40): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 32 - "TicketJob"
Cohesion: 0.04
Nodes (134): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore() (+126 more)

### Community 33 - "EffectIntent"
Cohesion: 0.05
Nodes (58): Write, featureById(), JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+50 more)

### Community 34 - "MaintenanceRun"
Cohesion: 0.08
Nodes (41): CheckpointEligibility, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+33 more)

### Community 35 - "assignments.ts"
Cohesion: 0.06
Nodes (58): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+50 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.06
Nodes (59): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+51 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.07
Nodes (57): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause(), IncidentCollector, failureOutranks() (+49 more)

### Community 38 - "backlog-promotion.ts"
Cohesion: 0.08
Nodes (66): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+58 more)

### Community 39 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 42 - "incidents.ts"
Cohesion: 0.08
Nodes (57): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, lastFailedMailCheck() (+49 more)

### Community 43 - "deploy.ts"
Cohesion: 0.13
Nodes (37): abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, ROLLED_BACK, readDeployToken(), removeDeployToken() (+29 more)

### Community 44 - "index.ts"
Cohesion: 0.05
Nodes (58): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+50 more)

### Community 45 - "transition-readback.ts"
Cohesion: 0.10
Nodes (33): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+25 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (24): actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed(), safeName() (+16 more)

### Community 47 - "cx"
Cohesion: 0.05
Nodes (63): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+55 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), followupReadOnly() (+46 more)

### Community 49 - "outbox.ts"
Cohesion: 0.06
Nodes (56): capabilityBlockedReviews(), latestReviews(), currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+48 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightReads(), decidedFor() (+56 more)

### Community 51 - "shared.ts"
Cohesion: 0.04
Nodes (104): ctoInputIdentityMatches(), ctoInputRecovered(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), NativeAction (+96 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody() (+40 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.07
Nodes (65): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+57 more)

### Community 54 - "ref_zod"
Cohesion: 0.08
Nodes (59): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+51 more)

### Community 55 - "dependabot-tracker-timeline.ts"
Cohesion: 0.27
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect, projectAutomationActor() (+1 more)

### Community 56 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 57 - "sanitize"
Cohesion: 0.07
Nodes (53): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+45 more)

### Community 58 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (62): project, [projectId, jobId, ...extra], [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity() (+54 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (43): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+35 more)

### Community 60 - "agents.ts"
Cohesion: 0.04
Nodes (81): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, stagePrompt(), StagePromptInput, declaredReviewInputSchema, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote() (+73 more)

### Community 61 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): knowledgeOutbox(), FeatureQuestionProjection, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+34 more)

### Community 62 - "work.ts"
Cohesion: 0.08
Nodes (36): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+28 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (28): candidateWorkspaceEnvironment(), assignmentSubject(), LessonSelection, catalogLine(), LOCAL_BINDINGS, labels, toolActivity(), workerActivity() (+20 more)

### Community 64 - "indeterminate"
Cohesion: 0.11
Nodes (44): Classification, ClassifyInput, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+36 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.09
Nodes (36): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId() (+28 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (50): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+42 more)

### Community 67 - "metered-runner.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+34 more)

### Community 68 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (26): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+18 more)

### Community 69 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), adoptDependencyBot() (+40 more)

### Community 72 - "http/commands.ts"
Cohesion: 0.10
Nodes (30): recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+22 more)

### Community 73 - "coordination.ts"
Cohesion: 0.05
Nodes (40): reconcileNoticeConfirmations(), savePickup(), busy(), placedAfterStop(), requeueReturned(), dependencyCompletionKey(), revisionTime(), completeNativeCheckpoint() (+32 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.06
Nodes (50): stoppedDeliveryTitle(), gateRegisteredDelivery(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+42 more)

### Community 75 - "GitHubDelivery"
Cohesion: 0.05
Nodes (47): DeliveryAuthorityInput, observePrerequisites(), GitHubDelivery, CloseoutSupervisionProofRef, Envelope, hash, head, identity (+39 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential() (+8 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 79 - "prompts/conversations.ts"
Cohesion: 0.05
Nodes (43): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), defaultPickupStatus(), PICKUP_CHAT (+35 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 81 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (45): coveredIssueReadback(), closure(), comment(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+37 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (25): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+17 more)

### Community 83 - "own-work.ts"
Cohesion: 0.08
Nodes (39): finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop() (+31 more)

### Community 84 - "common.cjs"
Cohesion: 0.11
Nodes (36): connections(), fs, main(), path, fs, main(), parse(), path (+28 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.10
Nodes (21): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+13 more)

### Community 86 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 87 - "Store"
Cohesion: 0.05
Nodes (45): REFUSAL_MEMO_MS, RefusalMemo, featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+37 more)

### Community 88 - "Offices"
Cohesion: 0.08
Nodes (15): ConversationRetry, reconcileConversation(), QuestionNotifications, queueLessonIssueCheck(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), queueImprovements() (+7 more)

### Community 89 - "notifications.ts"
Cohesion: 0.08
Nodes (34): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+26 more)

### Community 90 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), ProviderStatusChecks (+15 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.18
Nodes (30): pendingCoveredBinding(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+22 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.11
Nodes (38): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+30 more)

### Community 93 - "knowledge.ts"
Cohesion: 0.08
Nodes (27): LessonBrainAudit, LessonBrainOverlap, Input, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema, Stage (+19 more)

### Community 94 - "routing.ts"
Cohesion: 0.19
Nodes (18): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+10 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (36): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+28 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 98 - "jira-to-do.ts"
Cohesion: 0.27
Nodes (14): deliveryIntakeBlocker(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding(), applyIntakeObservation(), jiraIssueRows() (+6 more)

### Community 99 - ".getEffect"
Cohesion: 0.12
Nodes (34): activeEffectId(), HarnessEffect, NEEDS_EFFECT_ID, runGuard(), settleNotLanded(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn() (+26 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (32): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+24 more)

### Community 101 - "redactEvidence"
Cohesion: 0.14
Nodes (28): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+20 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.15
Nodes (31): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+23 more)

### Community 104 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 105 - "restart-writer.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 106 - "local-config.ts"
Cohesion: 0.24
Nodes (16): assertFeaturePlanningConfig(), goalEvidencePath(), assertAlertAssessors(), assertUniqueProjectKeys(), Entry, LocalBindings, localBindings(), ProjectInput (+8 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 109 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), retire() (+22 more)

### Community 110 - "run-accounting.ts"
Cohesion: 0.05
Nodes (68): BoundedRead, done(), readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+60 more)

### Community 111 - "time-readback.ts"
Cohesion: 0.15
Nodes (14): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+6 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 115 - "store.ts"
Cohesion: 0.06
Nodes (36): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+28 more)

### Community 116 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (17): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+9 more)

### Community 117 - "vendor-readback-action.ts"
Cohesion: 0.15
Nodes (25): baselined(), maintainLearning(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+17 more)

### Community 118 - "pnpm-age-violation.ts"
Cohesion: 0.23
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.07
Nodes (22): [cmd,...rawArgs], AppTrialCommandIO, file, project, root, projectData(), StoreDatabase, ControllerEffects (+14 more)

### Community 120 - "dependencies.ts"
Cohesion: 0.19
Nodes (20): coveredAuthority(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+12 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (45): CostCompleteness, TelemetryReport, TelemetryRow, TelemetrySync, UsageCompleteness, UsageSource, ValuationSource, AzureBuild (+37 more)

### Community 123 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 124 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (20): priorComparisons(), savedSourceEvidence(), accessibilitySources(), dailyCheckpointRoute(), Project, readBoundedNoFollowSync(), assertSourceReviewCommand(), contains() (+12 more)

### Community 125 - "features.ts"
Cohesion: 0.11
Nodes (28): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+20 more)

### Community 126 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 127 - "transport.ts"
Cohesion: 0.22
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 128 - "pr-discovery.ts"
Cohesion: 0.18
Nodes (15): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publishedClosingIssues(), discover() (+7 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "office-time.ts"
Cohesion: 0.07
Nodes (41): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), clockOptions, day, Instant (+33 more)

### Community 133 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 135 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 136 - "model-routes.ts"
Cohesion: 0.15
Nodes (15): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+7 more)

### Community 137 - "projects.ts"
Cohesion: 0.06
Nodes (54): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, azureSchema, deploymentSchema (+46 more)

### Community 138 - "process.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 139 - "deployment-fence.ts"
Cohesion: 0.26
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext

### Community 140 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.21
Nodes (21): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), FILE_STATUSES (+13 more)

### Community 142 - "publish-pr.ts"
Cohesion: 0.10
Nodes (37): NOT_AT_TARGET, activeRetry(), CARD_STATUS_QUERY, readBackSavedDraftUpdates(), retryRead(), harnessStageResult(), receipt(), publicationClosingQuery (+29 more)

### Community 143 - "continue-unsealed-qa.ts"
Cohesion: 0.15
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 144 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (82): original(), assertActionableFinding(), sourceReview(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+74 more)

### Community 145 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (28): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+20 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (14): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE, MAX_LESSONS, normalPath() (+6 more)

### Community 149 - "intent.ts"
Cohesion: 0.09
Nodes (29): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+21 more)

### Community 150 - "interrupted-work-recovery.ts"
Cohesion: 0.25
Nodes (10): interruptAdoptions(), interruptCorrectionAtStartup(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+2 more)

### Community 151 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 152 - "supersedingDelivery"
Cohesion: 0.27
Nodes (11): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+3 more)

### Community 153 - "backlog-promotion-ledger.ts"
Cohesion: 0.27
Nodes (12): markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore, promotionEffects(), rejectStalePromotions() (+4 more)

### Community 154 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 155 - "harness-baseline.ts"
Cohesion: 0.18
Nodes (20): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+12 more)

### Community 156 - "command"
Cohesion: 0.06
Nodes (28): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), BrainStatusSchema, identity (+20 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "pr-body.ts"
Cohesion: 0.29
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 160 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 161 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 163 - "original-evidence.ts"
Cohesion: 0.24
Nodes (11): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+3 more)

### Community 164 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 165 - "delivery-recoveries.ts"
Cohesion: 0.12
Nodes (31): blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof(), statIdentity(), completedConflictDraftUnresolved() (+23 more)

### Community 166 - "github.ts"
Cohesion: 0.10
Nodes (27): PromotionTarget, disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field (+19 more)

### Community 168 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "lane-effect.ts"
Cohesion: 0.10
Nodes (46): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+38 more)

### Community 173 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 174 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 175 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 176 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 177 - "bound-writer.ts"
Cohesion: 0.46
Nodes (7): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaRoute, quotaRoute()

### Community 180 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 181 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "record-push.ts"
Cohesion: 0.10
Nodes (28): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+20 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `artifact`, `github-check-selection.ts`, `write-boundary.ts`, `metadata-admission.ts`, `project-graphql.ts`, `superseded-wiki-pr.ts`, `handsOff`, `PMQueue.tsx`, `request.ts`, `holdReason`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `team-conversation-pump.ts`, `trial-comment.ts`, `authorize.ts`, `publish-pr.ts`, `ref_node_crypto`, `sign-in-unpark.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `TicketJob`, `EffectIntent`, `MaintenanceRun`, `assignments.ts`, `HistoryRefusal`, `stopped-record.ts`, `backlog-promotion.ts`, `daily-cto.ts`, `cms-handoff/capture.ts`, `incidents.ts`, `index.ts`, `transition-readback.ts`, `blocker-followups.ts`, `outbox.ts`, `delivery-retry.ts`, `shared.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `dependabot-tracker-timeline.ts`, `workflow-log/capture.ts`, `sanitize`, `covered-alert/observe.ts`, `agents.ts`, `work.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `investigations/ledger.ts`, `retire-backlogged.ts`, `audit.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination.ts`, `deploy-plan.ts`, `GitHubDelivery`, `prompts/conversations.ts`, `tracking-issue.ts`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `Offices`, `notifications.ts`, `writer-admission.ts`, `restart-writer.ts`, `knowledge.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `jira-to-do.ts`, `.getEffect`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `restart-writer.ts`, `provider-observation.ts`, `weekly-rollup.ts`, `run-accounting.ts`, `time-readback.ts`, `store.ts`, `conversations/conversations.ts`, `vendor-readback-action.ts`, `on-merge-sync.cjs`, `dependencies.ts`, `classify-marked-commits.ts`, `draft-provenance.ts`, `source-review-boundary.ts`, `unsent-time.ts`, `pr-discovery.ts`, `poll-timings.ts`, `office-time.ts`, `recover-it-handoff.ts`, `follow-production.ts`, `publish-pr.ts`, `continue-unsealed-qa.ts`, `source-review-evidence.ts`, `accessibility-sources.ts`, `lesson-selection.ts`, `intent.ts`, `interrupted-work-recovery.ts`, `supersedingDelivery`, `backlog-promotion-ledger.ts`, `harness-baseline.ts`, `command`, `pr-body.ts`, `original-evidence.ts`, `delivery-recoveries.ts`, `github.ts`, `QuotaObservation`, `jira-attempts.ts`, `lane-effect.ts`, `continue-access-only-plan.ts`, `bound-writer.ts`, `record-push.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `artifact` be split into smaller, more focused modules?**
  _Cohesion score 0.034276219182317026 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `pr-discovery.ts`, `artifact`, `github-check-selection.ts`, `metadata-admission.ts`, `project-graphql.ts`, `officeTime`, `superseded-wiki-pr.ts`, `handsOff`, `PMQueue.tsx`, `App.tsx`, `request.ts`, `holdReason`, `publish-pr.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `trial-comment.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `sign-in-unpark.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `pr-body.ts`, `MaintenanceRun`, `original-evidence.ts`, `HistoryRefusal`, `delivery-recoveries.ts`, `backlog-promotion.ts`, `incidents.ts`, `lane-effect.ts`, `readiness/failed-check-diagnosis.ts`, `contracts/failed-check-diagnosis.ts`, `outbox.ts`, `delivery-retry.ts`, `shared.ts`, `marker-correction.ts`, `workflow-log/capture.ts`, `covered-alert/observe.ts`, `record-push.ts`, `agents.ts`, `indeterminate`, `record-trigger.ts`, `metered-runner.ts`, `retire-backlogged.ts`, `audit.ts`, `recovery-read-scope.ts`, `assignment-poll.ts`, `coordination.ts`, `deploy-plan.ts`, `GitHubDelivery`, `Store`, `writer-admission.ts`, `restart-writer.ts`, `routing.ts`, `.getEffect`, `observe-github-merges.ts`, `store.ts`, `vendor-readback-action.ts`, `dependencies.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `github-check-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0565684899485741 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `artifact`, `poll-timings.ts`, `write-boundary.ts`, `project-graphql.ts`, `command-registry.ts`, `process.ts`, `change-scope.ts`, `publish-pr.ts`, `continue-unsealed-qa.ts`, `source-review-evidence.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `jiraBinding`, `trial-comment.ts`, `authorize.ts`, `publish-pr.ts`, `ref_node_crypto`, `intent.ts`, `pr-body.ts`, `maintenance/maintenance.ts`, `TicketJob`, `EffectIntent`, `MaintenanceRun`, `assignments.ts`, `delivery-recoveries.ts`, `github.ts`, `cms-handoff/capture.ts`, `deploy.ts`, `lane-effect.ts`, `index.ts`, `transition-readback.ts`, `cx`, `continue-access-only-plan.ts`, `connectWith`, `bound-writer.ts`, `shared.ts`, `marker-correction.ts`, `ref_zod`, `release-floor.ts`, `sanitize`, `covered-alert/observe.ts`, `record-push.ts`, `agents.ts`, `deploy-plan.ts`, `worker-runtime.ts`, `indeterminate`, `metered-runner.ts`, `retire-backlogged.ts`, `http/commands.ts`, `coordination.ts`, `GitHubDelivery`, `rate-limit-samples.ts`, `prompts/conversations.ts`, `tracking-issue.ts`, `ticket-evidence.ts`, `Store`, `notifications.ts`, `service-health.ts`, `restart-writer.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `.getEffect`, `cost-ledger.ts`, `redactEvidence`, `jira-time.ts`, `provider-observation.ts`, `weekly-rollup.ts`, `time-readback.ts`, `on-merge-sync.cjs`, `dependencies.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Library.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08248587570621468 - nodes in this community are weakly interconnected._
- **Should `write-boundary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0384917517674784 - nodes in this community are weakly interconnected._