# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1719 files · ~763,229 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9380 nodes · 43245 edges · 219 communities (209 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1342 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a048d66c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- digest
- shared.ts
- MapView.tsx
- office-authors.ts
- metadata-admission.ts
- project-graphql.ts
- officeTime
- OfficeSnapshot
- superseded-wiki-pr.ts
- handsOff
- PMQueue.tsx
- change-scope.ts
- App.tsx
- request.ts
- metadata-park-words.ts
- MapView.tsx
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- team-conversation-pump.ts
- trial-comment.ts
- authorize.ts
- publish-pr.ts
- features/commands.ts
- Ticket
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- github-delivery.ts
- EffectIntent
- pre-tool-vendor-readback.ts
- assignments.ts
- HistoryRefusal
- stopped-record.ts
- handsOff
- daily-cto.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- transition-readback.ts
- github-check-selection.ts
- incidents/routes.ts
- blocker-followups.ts
- outbox.ts
- delivery-retry.ts
- Store
- pr-observation-graphql.ts
- release-marker-stop.ts
- ref_zod
- dependabot-tracker-timeline.ts
- inspect.ts
- azure.ts
- covered-alert/observe.ts
- deploy-plan.ts
- agents.ts
- Outbox.tsx
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- run.ts
- recovery-read-scope.ts
- retire-backlogged.ts
- audit.ts
- recovery-read-scope.ts
- assignment-poll.ts
- .emit
- coordination.ts
- deploy-plan.ts
- GitHubDelivery
- quota-governor.ts
- Role
- ref_node_sqlite
- bounded-diagnostics.ts
- ref_node_child_process
- reconcileGitHubWrite
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- bareSpans
- .transaction
- Offices
- sanitize
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- dependency-bots/adopt.ts
- bound-writer.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- jira-to-do.ts
- activeEffectId
- cost-ledger.ts
- security.ts
- observe-github-merges.ts
- jira-time.ts
- identity-runtime.ts
- restart-writer.ts
- telemetry.ts
- backup-stores.ts
- source-scan-archive.ts
- easternDay
- run-accounting.ts
- time-readback.ts
- session-context-file.ts
- CommittedBrain
- session-context-client.ts
- clock.ts
- conversations/conversations.ts
- app-config.ts
- landed-fix.ts
- on-merge-sync.cjs
- ControlStore
- classify-marked-commits.ts
- TelemetryPanel.tsx
- draft-provenance.ts
- source-review-boundary.ts
- features.ts
- unsent-time.ts
- transport.ts
- write-boundary.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- ITDeskBlockers.tsx
- JiraIssuePublisher
- session-context-file.ts
- vendor-handoff.ts
- model-routes.ts
- local-config.ts
- spawn-command.ts
- deploy-plan.ts
- scheduler.ts
- on-merge-sync.cjs
- publish-pr.ts
- .activeClaims
- source-review-evidence.ts
- accessibility-sources.ts
- preferences-store.ts
- refresh-issue-state.cjs
- lesson-selection.ts
- task-briefing.ts
- interrupted-work-recovery.ts
- json-layers.ts
- bot-redo/ledger.ts
- return-to-pickup.ts
- call-ledger.ts
- harness-baseline.ts
- process.ts
- viewer.js
- bot-redo/reconcile.ts
- session-scope.ts
- resume-after-sign-in.ts
- plans.cjs
- RecoveryReadEvidence
- timed-statements.ts
- call-outcome.ts
- it-specialist.ts
- offices.ts
- cms-source-coverage.ts
- bare-value.ts
- reconcile-merges.cjs
- adoptionFor
- release-marker-policy.ts
- lane-effect.ts
- contract.ts
- connectWith
- LearningSubject
- continueAccessOnlyPlan
- useLiveTiming.ts
- workflow-log/assignment.ts
- resume-control.ts
- wait-idle.ts
- history-budget.ts
- serve-graph.cjs
- excerpts.ts
- validate_pr_body.cjs
- evidence.ts
- claude-session-inventory.ts
- pre-push-boundary.ts
- dates.cjs
- auto-adopt.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- push-credentials.ts
- SessionBridge
- sealed-source-capture.ts
- reconcile-merges.cjs
- install-service.mjs
- HistoryBudget
- proof-comment.ts
- lesson-issue-ready.ts
- session-snapshot-cleanup.ts
- handover-cms.ts
- wiki-containment.ts
- requeue-returned.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- mailbox.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- server/cli.ts
- reuse-quality.mjs
- ProjectProgress
- restoreInPlace
- live-reach.ts
- harness-parked-card.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 663 edges
2. `TicketJob` - 402 edges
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

## Communities (219 total, 10 thin omitted)

### Community 0 - "digest"
Cohesion: 0.03
Nodes (219): recoverCTOInput(), assessmentSubject(), assessOriginal(), privatePath(), closeoutReceipt(), recordedPush(), resumeReviewedMerge(), assertCoreCloseoutCoverage() (+211 more)

### Community 1 - "shared.ts"
Cohesion: 0.03
Nodes (131): pendingQuotaWriter(), unreplayableQuotaWriter(), pendingCoveredBinding(), recognized, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+123 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.06
Nodes (57): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+49 more)

### Community 3 - "office-authors.ts"
Cohesion: 0.12
Nodes (37): ActiveEntry, RollbackEntry, RouteEntry, admitTrial(), githubIdentity(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+29 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (118): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), runHarnessStage(), harnessStageResult(), acceptedConflictUpdate(), Binding (+110 more)

### Community 5 - "project-graphql.ts"
Cohesion: 0.17
Nodes (35): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+27 more)

### Community 6 - "officeTime"
Cohesion: 0.06
Nodes (129): PipelineChange, OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds (+121 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (107): OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+99 more)

### Community 8 - "superseded-wiki-pr.ts"
Cohesion: 0.15
Nodes (41): abandon(), assertOpenSnapshot(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep, continueSupersededWikiPR() (+33 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (87): admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+79 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (86): packageAgeDetail(), TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+78 more)

### Community 11 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+28 more)

### Community 12 - "App.tsx"
Cohesion: 0.03
Nodes (93): jiraQueueProgress(), nextStage(), JiraQueueProgress, Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus() (+85 more)

### Community 13 - "request.ts"
Cohesion: 0.11
Nodes (36): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs() (+28 more)

### Community 14 - "metadata-park-words.ts"
Cohesion: 0.18
Nodes (17): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+9 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (81): ProjectCard, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+73 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (56): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+48 more)

### Community 19 - "jiraBinding"
Cohesion: 0.05
Nodes (87): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment() (+79 more)

### Community 20 - "team-conversation-pump.ts"
Cohesion: 0.13
Nodes (32): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+24 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.10
Nodes (43): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+35 more)

### Community 22 - "authorize.ts"
Cohesion: 0.12
Nodes (30): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), Link (+22 more)

### Community 23 - "publish-pr.ts"
Cohesion: 0.05
Nodes (70): readQuotaCandidate(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+62 more)

### Community 24 - "features/commands.ts"
Cohesion: 0.11
Nodes (44): dependencyEligibility(), commandFeature(), reviewQuestions(), assertEnrollable(), currentApproval(), featureGate(), automaticIntakeWait(), reserveReplacement() (+36 more)

### Community 25 - "Ticket"
Cohesion: 0.05
Nodes (68): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume() (+60 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.03
Nodes (110): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+102 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (63): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled() (+55 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.11
Nodes (64): ReleasedBy, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+56 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (45): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+37 more)

### Community 32 - "github-delivery.ts"
Cohesion: 0.03
Nodes (143): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), writerRestartInstruction(), findingsBlock(), requireDeliveryAuthority() (+135 more)

### Community 33 - "EffectIntent"
Cohesion: 0.07
Nodes (50): Write, featureById(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+42 more)

### Community 34 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 35 - "assignments.ts"
Cohesion: 0.09
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+24 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.11
Nodes (39): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+31 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.08
Nodes (52): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+44 more)

### Community 38 - "handsOff"
Cohesion: 0.08
Nodes (72): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+64 more)

### Community 39 - "daily-cto.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+16 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (58): IntakeView, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive() (+50 more)

### Community 42 - "incidents.ts"
Cohesion: 0.07
Nodes (62): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint() (+54 more)

### Community 43 - "deploy.ts"
Cohesion: 0.11
Nodes (43): abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, append(), assertNext(), DeployJournalView (+35 more)

### Community 44 - "index.ts"
Cohesion: 0.03
Nodes (91): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+83 more)

### Community 45 - "transition-readback.ts"
Cohesion: 0.09
Nodes (39): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), jiraChatPrompt(), READABLE_REPLY (+31 more)

### Community 46 - "github-check-selection.ts"
Cohesion: 0.07
Nodes (64): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+56 more)

### Community 47 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (99): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+91 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), investigatesFollowUp() (+48 more)

### Community 49 - "outbox.ts"
Cohesion: 0.07
Nodes (62): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+54 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (87): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+79 more)

### Community 51 - "Store"
Cohesion: 0.03
Nodes (119): outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents (+111 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+44 more)

### Community 53 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (29): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+21 more)

### Community 54 - "ref_zod"
Cohesion: 0.10
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+36 more)

### Community 55 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+3 more)

### Community 56 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 57 - "azure.ts"
Cohesion: 0.06
Nodes (54): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+46 more)

### Community 58 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (30): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix() (+22 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (36): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+28 more)

### Community 60 - "agents.ts"
Cohesion: 0.04
Nodes (65): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+57 more)

### Community 61 - "Outbox.tsx"
Cohesion: 0.06
Nodes (53): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, SendMessage, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek() (+45 more)

### Community 62 - "work.ts"
Cohesion: 0.09
Nodes (34): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+26 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (38): SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), concernsInvestigation(), investigationFollowUpRequest(), assignmentSubject(), LOCAL_BINDINGS, contextPacket() (+30 more)

### Community 64 - "indeterminate"
Cohesion: 0.19
Nodes (24): ClassifyInput, fetchMissingTips(), Execute, hasCommit(), isSha(), Options, shallowBoundaries(), unreadable() (+16 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.08
Nodes (43): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+35 more)

### Community 66 - "run.ts"
Cohesion: 0.20
Nodes (15): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidenceDigests(), OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), requeueInvestigationEvidence() (+7 more)

### Community 67 - "recovery-read-scope.ts"
Cohesion: 0.13
Nodes (35): failed(), graphqlCounts(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned() (+27 more)

### Community 68 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (26): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+18 more)

### Community 69 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (28): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, PollOutcome, ReadVerdict (+20 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (67): noticeState(), queueMergeNotice(), Execute, rejectStalePromotions(), disqualifiedPlacements, initialBacklogStatus(), confirmedGone(), goneQuery() (+59 more)

### Community 72 - ".emit"
Cohesion: 0.06
Nodes (53): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+45 more)

### Community 73 - "coordination.ts"
Cohesion: 0.06
Nodes (33): MergeNotifications, savePickup(), compatible(), dependencyCompletionKey(), DependencyStores, issueKey(), observePrerequisites(), PrerequisiteSchema (+25 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.07
Nodes (50): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+42 more)

### Community 75 - "GitHubDelivery"
Cohesion: 0.05
Nodes (65): hasOrdinaryLaneWrite(), DeliveryAuthorityInput, retiredStageClaim(), admissionMarker(), ClaimStore, hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+57 more)

### Community 76 - "quota-governor.ts"
Cohesion: 0.08
Nodes (29): bindGitHubRunner(), Runner, GitHubCalls, GraphqlAnswer, graphqlAnswer(), responseBody(), AppPrincipals, WriteCredential (+21 more)

### Community 77 - "Role"
Cohesion: 0.10
Nodes (40): WorkSlot, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (33): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+25 more)

### Community 79 - "bounded-diagnostics.ts"
Cohesion: 0.40
Nodes (5): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 80 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 81 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (59): AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+51 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+22 more)

### Community 83 - "own-work.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+24 more)

### Community 84 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.11
Nodes (20): privateInventory(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+12 more)

### Community 86 - "bareSpans"
Cohesion: 0.24
Nodes (11): apostropheEnd(), bareSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd(), nextAssignmentAt() (+3 more)

### Community 87 - ".transaction"
Cohesion: 0.08
Nodes (44): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot() (+36 more)

### Community 88 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 89 - "sanitize"
Cohesion: 0.11
Nodes (24): comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt (+16 more)

### Community 90 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+16 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.21
Nodes (24): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+16 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.12
Nodes (34): quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+26 more)

### Community 93 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (40): observeCoveredAlert(), fixedPrewriter(), closeAlertIssue(), ALERT_GRACE_MS, DependabotAlert, dependabotAlert(), unansweredAlerts(), updates() (+32 more)

### Community 94 - "bound-writer.ts"
Cohesion: 0.09
Nodes (30): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+22 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.13
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.13
Nodes (27): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+19 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 98 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (14): applyIntakeObservation(), jiraIssueRows(), afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), jiraId(), readJiraTriageMatch() (+6 more)

### Community 99 - "activeEffectId"
Cohesion: 0.12
Nodes (40): protectedAlertOriginal(), activeEffectId(), HarnessEffect, NEEDS_EFFECT_ID, runGuard(), MetadataPatchObserver, PatchRead, assertBoardAdmissionBinding() (+32 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): NOT_LANDED_SETTLE_MS, settleNotLanded(), captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled() (+23 more)

### Community 101 - "security.ts"
Cohesion: 0.10
Nodes (24): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+16 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.09
Nodes (41): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+33 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (27): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+19 more)

### Community 105 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 106 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (13): CaptureRecipient, maximumSealedCapture, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse (+5 more)

### Community 109 - "easternDay"
Cohesion: 0.50
Nodes (7): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), easternDay()

### Community 110 - "run-accounting.ts"
Cohesion: 0.08
Nodes (48): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost() (+40 more)

### Community 111 - "time-readback.ts"
Cohesion: 0.15
Nodes (14): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+6 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 115 - "clock.ts"
Cohesion: 0.09
Nodes (18): Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, checkpointLabel(), applyConnectionSettings(), closeConnection() (+10 more)

### Community 116 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (33): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+25 more)

### Community 117 - "app-config.ts"
Cohesion: 0.14
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 118 - "landed-fix.ts"
Cohesion: 0.35
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.11
Nodes (19): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+11 more)

### Community 120 - "ControlStore"
Cohesion: 0.14
Nodes (11): DailyCTO, EvidenceRequestConflict, dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 123 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 124 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, priorComparisons(), savedSourceEvidence(), accessibilitySources(), assertSourceReviewCommand(), contains(), identity, inventory (+10 more)

### Community 125 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+33 more)

### Community 126 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 127 - "transport.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+13 more)

### Community 128 - "write-boundary.ts"
Cohesion: 0.12
Nodes (23): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+15 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.29
Nodes (10): assignmentDiagnostics(), diagnosticContext(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps() (+2 more)

### Community 133 - "JiraIssuePublisher"
Cohesion: 0.21
Nodes (5): contentSchema(), JiraIssuePublisher, descriptionPreimage(), plain(), publicationDescription()

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "vendor-handoff.ts"
Cohesion: 0.16
Nodes (18): closingPull(), assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+10 more)

### Community 136 - "model-routes.ts"
Cohesion: 0.21
Nodes (10): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+2 more)

### Community 137 - "local-config.ts"
Cohesion: 0.08
Nodes (45): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership() (+37 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.17
Nodes (13): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+5 more)

### Community 139 - "deploy-plan.ts"
Cohesion: 0.21
Nodes (19): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+11 more)

### Community 140 - "scheduler.ts"
Cohesion: 0.16
Nodes (13): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+5 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (31): fs, main(), path, { spawnSync }, remoteSlug(), slugify(), fieldSpan(), frontmatterProblems() (+23 more)

### Community 142 - "publish-pr.ts"
Cohesion: 0.10
Nodes (36): retryRead(), publicationClosingQuery, publishedClosingIssues(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), linkDraftIssue() (+28 more)

### Community 143 - ".activeClaims"
Cohesion: 0.09
Nodes (37): savedImplementation(), ContinuationIO, continueImplementation(), nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, implementationPreview() (+29 more)

### Community 144 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+49 more)

### Community 145 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (28): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), actionable(), affectedScopes, assignedAsExpected(), Finding (+20 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "lesson-selection.ts"
Cohesion: 0.15
Nodes (16): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+8 more)

### Community 149 - "task-briefing.ts"
Cohesion: 0.19
Nodes (16): recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, assertBriefingScope(), boundEvidence(), EvidenceSelection (+8 more)

### Community 150 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 151 - "json-layers.ts"
Cohesion: 0.23
Nodes (11): nonStringSpans(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 152 - "bot-redo/ledger.ts"
Cohesion: 0.23
Nodes (18): observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), belongsTo(), botOf(), prefix() (+10 more)

### Community 153 - "return-to-pickup.ts"
Cohesion: 0.23
Nodes (19): assertCommentIntent(), commentAuthor(), CommentReceipt, issueUrl(), ParkComment, parkCommentAuthor(), parkCommentKey(), readParkComment() (+11 more)

### Community 154 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.22
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 156 - "process.ts"
Cohesion: 0.07
Nodes (28): GitHubFeaturePublisher, JiraFeaturePublisher, jiraText(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+20 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "bot-redo/reconcile.ts"
Cohesion: 0.24
Nodes (19): MISSING_NATIVE_LINK, matchesRedo(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos() (+11 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 160 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 161 - "plans.cjs"
Cohesion: 0.11
Nodes (25): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+17 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 164 - "call-outcome.ts"
Cohesion: 0.16
Nodes (16): boardReadFailure(), githubAuthError(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), GitHubOperation, classify() (+8 more)

### Community 165 - "it-specialist.ts"
Cohesion: 0.08
Nodes (35): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), followUpPicture() (+27 more)

### Community 166 - "offices.ts"
Cohesion: 0.06
Nodes (18): ConversationRetry, reconcileConversation(), FeatureReviewRunner, FeatureWorkflow, noQuotaHold, ResumeProject, enableNightly(), leadershipContext() (+10 more)

### Community 167 - "cms-source-coverage.ts"
Cohesion: 0.19
Nodes (15): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+7 more)

### Community 168 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "adoptionFor"
Cohesion: 0.35
Nodes (14): awaitingContainment(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), adoptionFor(), redoFor() (+6 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "lane-effect.ts"
Cohesion: 0.11
Nodes (49): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), cardFieldValuesFrom() (+41 more)

### Community 173 - "contract.ts"
Cohesion: 0.24
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 174 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 175 - "LearningSubject"
Cohesion: 0.23
Nodes (10): clip(), MISSED_QUERY_LIMIT, missedQueries(), decodeLookupJournal(), LookupJournal, KnowledgeAssignment, LearningSubject, LessonExposure (+2 more)

### Community 176 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 177 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 178 - "workflow-log/assignment.ts"
Cohesion: 0.29
Nodes (11): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 180 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 181 - "history-budget.ts"
Cohesion: 0.14
Nodes (14): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+6 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "excerpts.ts"
Cohesion: 0.52
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "evidence.ts"
Cohesion: 0.22
Nodes (10): investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), launchPolicyFacts() (+2 more)

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 188 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 189 - "auto-adopt.ts"
Cohesion: 0.30
Nodes (9): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), projectSettingsSummary(), resolveProjectPolicy() (+1 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 192 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 193 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 194 - "sealed-source-capture.ts"
Cohesion: 0.27
Nodes (9): captureRecipient(), cmsCaptureRecipient(), openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+1 more)

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 197 - "HistoryBudget"
Cohesion: 0.33
Nodes (3): HistoryBudget, closure(), comment()

### Community 198 - "proof-comment.ts"
Cohesion: 0.53
Nodes (10): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+2 more)

### Community 199 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectById()

### Community 202 - "wiki-containment.ts"
Cohesion: 0.25
Nodes (8): Containment, Entry, GENERATED, GENERATOR, STATUSES, tree(), usablePath(), WikiContainmentProof

### Community 203 - "requeue-returned.ts"
Cohesion: 0.43
Nodes (7): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), revisionTime(), recheckCandidate(), requeueCandidateReview()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 207 - "mailbox.ts"
Cohesion: 0.39
Nodes (7): enumerateIntakeList(), inPickupOrder(), text(), checkMail(), drainMail(), requestMail(), ingest()

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 218 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `digest`, `shared.ts`, `office-authors.ts`, `metadata-admission.ts`, `project-graphql.ts`, `OfficeSnapshot`, `superseded-wiki-pr.ts`, `handsOff`, `request.ts`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `team-conversation-pump.ts`, `trial-comment.ts`, `authorize.ts`, `publish-pr.ts`, `features/commands.ts`, `Ticket`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `github-delivery.ts`, `EffectIntent`, `pre-tool-vendor-readback.ts`, `assignments.ts`, `HistoryRefusal`, `handsOff`, `daily-cto.ts`, `cms-handoff/capture.ts`, `incidents.ts`, `index.ts`, `transition-readback.ts`, `incidents/routes.ts`, `blocker-followups.ts`, `outbox.ts`, `delivery-retry.ts`, `pr-observation-graphql.ts`, `release-marker-stop.ts`, `dependabot-tracker-timeline.ts`, `inspect.ts`, `azure.ts`, `covered-alert/observe.ts`, `agents.ts`, `work.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `run.ts`, `retire-backlogged.ts`, `assignment-poll.ts`, `.emit`, `coordination.ts`, `deploy-plan.ts`, `GitHubDelivery`, `Role`, `reconcileGitHubWrite`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `.transaction`, `Offices`, `sanitize`, `writer-admission.ts`, `restart-writer.ts`, `dependency-bots/adopt.ts`, `bound-writer.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `jira-to-do.ts`, `activeEffectId`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `identity-runtime.ts`, `restart-writer.ts`, `easternDay`, `run-accounting.ts`, `time-readback.ts`, `clock.ts`, `conversations/conversations.ts`, `on-merge-sync.cjs`, `classify-marked-commits.ts`, `draft-provenance.ts`, `source-review-boundary.ts`, `unsent-time.ts`, `write-boundary.ts`, `poll-timings.ts`, `ITDeskBlockers.tsx`, `vendor-handoff.ts`, `scheduler.ts`, `publish-pr.ts`, `.activeClaims`, `source-review-evidence.ts`, `accessibility-sources.ts`, `lesson-selection.ts`, `task-briefing.ts`, `interrupted-work-recovery.ts`, `bot-redo/ledger.ts`, `return-to-pickup.ts`, `harness-baseline.ts`, `process.ts`, `bot-redo/reconcile.ts`, `resume-after-sign-in.ts`, `it-specialist.ts`, `offices.ts`, `adoptionFor`, `lane-effect.ts`, `LearningSubject`, `workflow-log/assignment.ts`, `evidence.ts`, `auto-adopt.ts`, `push-credentials.ts`, `SessionBridge`, `proof-comment.ts`, `lesson-issue-ready.ts`, `wiki-containment.ts`, `requeue-returned.ts`, `ProjectProgress`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.03366211202606099 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `digest`, `metadata-admission.ts`, `project-graphql.ts`, `officeTime`, `OfficeSnapshot`, `superseded-wiki-pr.ts`, `handsOff`, `PMQueue.tsx`, `scheduler.ts`, `request.ts`, `publish-pr.ts`, `App.tsx`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `bot-redo/ledger.ts`, `return-to-pickup.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `bot-redo/reconcile.ts`, `github-delivery.ts`, `it-specialist.ts`, `handsOff`, `adoptionFor`, `incidents.ts`, `lane-effect.ts`, `github-check-selection.ts`, `outbox.ts`, `delivery-retry.ts`, `Store`, `workflow-log/assignment.ts`, `release-marker-stop.ts`, `inspect.ts`, `covered-alert/observe.ts`, `indeterminate`, `record-trigger.ts`, `recovery-read-scope.ts`, `retire-backlogged.ts`, `recovery-read-scope.ts`, `proof-comment.ts`, `assignment-poll.ts`, `coordination.ts`, `deploy-plan.ts`, `GitHubDelivery`, `requeue-returned.ts`, `Role`, `reconcileGitHubWrite`, `ProjectProgress`, `harness-parked-card.ts`, `writer-admission.ts`, `restart-writer.ts`, `dependency-bots/adopt.ts`, `bound-writer.ts`, `activeEffectId`, `observe-github-merges.ts`, `landed-fix.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.029954663212435232 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `digest`, `poll-timings.ts`, `metadata-admission.ts`, `project-graphql.ts`, `vendor-handoff.ts`, `change-scope.ts`, `request.ts`, `publish-pr.ts`, `.activeClaims`, `source-review-evidence.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `jiraBinding`, `authorize.ts`, `publish-pr.ts`, `Ticket`, `maintenance/maintenance.ts`, `github-delivery.ts`, `EffectIntent`, `pre-tool-vendor-readback.ts`, `assignments.ts`, `offices.ts`, `cms-handoff/capture.ts`, `deploy.ts`, `lane-effect.ts`, `index.ts`, `transition-readback.ts`, `incidents/routes.ts`, `connectWith`, `delivery-retry.ts`, `Store`, `resume-control.ts`, `ref_zod`, `azure.ts`, `covered-alert/observe.ts`, `deploy-plan.ts`, `agents.ts`, `worker-runtime.ts`, `indeterminate`, `SessionBridge`, `recovery-read-scope.ts`, `retire-backlogged.ts`, `assignment-poll.ts`, `.emit`, `coordination.ts`, `lesson-issue-ready.ts`, `GitHubDelivery`, `quota-governor.ts`, `reconcileGitHubWrite`, `ticket-evidence.ts`, `ProjectProgress`, `.transaction`, `service-health.ts`, `restart-writer.ts`, `bound-writer.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `jira-time.ts`, `identity-runtime.ts`, `source-scan-archive.ts`, `easternDay`, `time-readback.ts`, `on-merge-sync.cjs`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06468858593958834 - nodes in this community are weakly interconnected._
- **Should `office-authors.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12181616832779624 - nodes in this community are weakly interconnected._