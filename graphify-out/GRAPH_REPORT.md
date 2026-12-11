# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1724 files · ~766,316 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9423 nodes · 43390 edges · 197 communities (186 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94bb8428`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- artifact
- Store
- digest
- currentAssignment
- index.tsx
- HistoryRefusal
- officeTime
- assignments.ts
- OfficeSnapshot
- run-retrospective.ts
- project-graphql.ts
- constellation-runtime.ts
- officeTime
- worker-runtime.ts
- decide-review.ts
- sanitize
- App.tsx
- metadata-recheck-cards.ts
- resume-arrivals.ts
- jiraBinding
- accept-stage-result.ts
- retired-completion.ts
- stopped-record.ts
- jira-reads.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- superseded-wiki-pr.ts
- shared.ts
- scheduled-captures.ts
- incidents/routes.ts
- resume-after-sign-in.ts
- deploy.ts
- OfficeScene.tsx
- github-delivery.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- coordination.ts
- source-review-evidence.ts
- backlog-promotion.ts
- pr-observation-graphql.ts
- incidents.ts
- ticket-stage-runner.ts
- .transaction
- judge-resumes.ts
- deploy-command.ts
- producer.ts
- follow-up-alerts.ts
- run-accounting.ts
- activeEffectId
- ref_zod
- pr-observation-graphql.ts
- command
- knowledge.ts
- covered-alert/observe.ts
- enrollment-gate.ts
- call-scope.ts
- sanitizeObject
- http/commands.ts
- TicketJob
- deploy-plan.ts
- engine.ts
- requests.ts
- scheduled-captures.ts
- record-trigger.ts
- holdReason
- maintenance/maintenance.ts
- record-trigger.ts
- features.ts
- recovery-read-scope.ts
- LessonReviewState.tsx
- ticket-evidence.ts
- retire-backlogged.ts
- deploy-plan.ts
- demand-facts.ts
- recovery-read-scope.ts
- Role
- ref_node_sqlite
- history-budget.ts
- write-boundary.ts
- backup-stores.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- work.ts
- cost-ledger.ts
- it-specialist.ts
- ControlStore
- scheduler.ts
- quota-writer-attribution.ts
- indeterminate
- OfficeSnapshot
- common.cjs
- replay.ts
- blocker-followups.ts
- recovery-ledger.ts
- source-scan-archive.ts
- deploy-plan.ts
- retrospective-subject.ts
- cost-ledger.ts
- canonical
- source-comparison.ts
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
- telemetry.ts
- Button
- on-merge-sync.cjs
- weekly-rollup.ts
- github.ts
- indeterminate
- serve-graph.cjs
- park-unadmitted-metadata.ts
- lesson-selection.ts
- accessibility-sources.ts
- readBoundedBytesNoFollowSync
- observe-metadata-patch.ts
- state-parts.ts
- time-scope.ts
- poll-timings.ts
- redact-evidence.ts
- session-bridge.ts
- harness-baseline.ts
- jira-attempts.ts
- it-report.ts
- run.ts
- time-ledger.ts
- merge-wiki-sync.cjs
- marker-correction.ts
- interrupted-work-recovery.ts
- features/commands.ts
- cms-handoff/capture.ts
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- OfficeConfigView.tsx
- session-scope.ts
- refresh-issue-state.cjs
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- .getEffect
- codex-rollout.ts
- RecoveryReadEvidence
- cms-source-coverage.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- FeatureWorkflow
- source-review-boundary.ts
- CommandRegistry
- ref_node_child_process
- cms-handoff/selection.ts
- server/cli.ts
- incident-command.ts
- run-usage.ts
- ref_node_crypto
- cms-handoff/ledger.ts
- draft-provenance.ts
- pre-tool-command-inventory.ts
- extraction.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- call-ledger.ts
- push-credentials.ts
- resume-control.ts
- digest
- improvement-incident.ts
- closeout-supervision-proof.ts
- SessionBridge
- claude-session-inventory.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- restart-writer.ts
- unit-test-scope.mjs
- restoreInPlace
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts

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

## Communities (197 total, 11 thin omitted)

### Community 0 - "artifact"
Cohesion: 0.06
Nodes (101): DeliveryAuthorityInput, closeoutReceipt(), verifyQuotaWriterReview(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+93 more)

### Community 1 - "Store"
Cohesion: 0.04
Nodes (79): ConversationRetry, assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter(), SessionRoots (+71 more)

### Community 2 - "digest"
Cohesion: 0.06
Nodes (104): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+96 more)

### Community 3 - "currentAssignment"
Cohesion: 0.06
Nodes (85): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite() (+77 more)

### Community 4 - "index.tsx"
Cohesion: 0.07
Nodes (68): lessonDecisionState(), OutboxLessonDecision(), lessonIssueFeedback(), LABELS, LessonReviewActions(), submit(), useLessonReviewState(), SaveFeedback() (+60 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.09
Nodes (47): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+39 more)

### Community 6 - "officeTime"
Cohesion: 0.03
Nodes (104): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+96 more)

### Community 7 - "assignments.ts"
Cohesion: 0.08
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+29 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (90): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+82 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (54): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+46 more)

### Community 10 - "project-graphql.ts"
Cohesion: 0.10
Nodes (46): readQuotaEffects(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), originalBoardWrite() (+38 more)

### Community 11 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (132): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+124 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (85): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+77 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (98): RefusalPickupParkFailure, admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, suppliedInstructionsBlock(), DISCOVERY_GUIDANCE (+90 more)

### Community 15 - "sanitize"
Cohesion: 0.03
Nodes (130): capabilityBlockedReviews(), latestReviews(), assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+122 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (73): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+65 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.03
Nodes (112): reconcileConversation(), autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig() (+104 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (62): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+54 more)

### Community 19 - "jiraBinding"
Cohesion: 0.06
Nodes (93): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+85 more)

### Community 20 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (97): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+89 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.13
Nodes (17): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest, file (+9 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (67): decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck (+59 more)

### Community 23 - "jira-reads.ts"
Cohesion: 0.10
Nodes (34): PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation() (+26 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (41): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+33 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.05
Nodes (121): NOT_AT_TARGET, BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, laneName() (+113 more)

### Community 26 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (144): accountedWrite(), publishedHead(), sha(), abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError (+136 more)

### Community 27 - "shared.ts"
Cohesion: 0.05
Nodes (72): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), recheckBasePreflight(), activeRetry(), withdrawRetry(), assertNoModelFallback(), enterBoundRetry() (+64 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+49 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (88): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+80 more)

### Community 30 - "resume-after-sign-in.ts"
Cohesion: 0.07
Nodes (43): parksInJira(), currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), hasPendingDelivery(), resumeAfterSignIn() (+35 more)

### Community 31 - "deploy.ts"
Cohesion: 0.11
Nodes (40): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+32 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (55): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+47 more)

### Community 33 - "github-delivery.ts"
Cohesion: 0.03
Nodes (114): queueMergeNotice(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+106 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+40 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (44): stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+36 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.12
Nodes (35): handoff(), actionKey(), bindHandoff(), bindings(), bound(), CATEGORIZED, claimed(), Entry (+27 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "coordination.ts"
Cohesion: 0.05
Nodes (29): reconcileNoticeConfirmations(), savePickup(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint() (+21 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (27): original(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, archiveBinding, coverage (+19 more)

### Community 40 - "backlog-promotion.ts"
Cohesion: 0.06
Nodes (90): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+82 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (44): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+36 more)

### Community 42 - "incidents.ts"
Cohesion: 0.07
Nodes (43): candidateBranchMoved(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+35 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (86): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+78 more)

### Community 44 - ".transaction"
Cohesion: 0.14
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+24 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (42): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), exclusively() (+34 more)

### Community 47 - "producer.ts"
Cohesion: 0.11
Nodes (26): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+18 more)

### Community 48 - "follow-up-alerts.ts"
Cohesion: 0.23
Nodes (13): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+5 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.17
Nodes (18): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), COMPLETION_MAX_BYTES (+10 more)

### Community 50 - "activeEffectId"
Cohesion: 0.05
Nodes (102): cardStatus(), setCardStatus(), coveredIssueReadback(), closure(), comment(), activeEffectId(), HarnessEffect, harnessEffect() (+94 more)

### Community 51 - "ref_zod"
Cohesion: 0.07
Nodes (58): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+50 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 53 - "command"
Cohesion: 0.06
Nodes (43): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+35 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (44): normalizeStatement(), decideOfficeProposal(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input, promoteNoteLesson(), BRAIN_SCOPE (+36 more)

### Community 55 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (46): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), AlertContext, observeCoveredAlert() (+38 more)

### Community 56 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (20): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+12 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.07
Nodes (58): graphqlCounts(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), GitHubOperation, gitHubSourcePinned() (+50 more)

### Community 58 - "sanitizeObject"
Cohesion: 0.08
Nodes (42): githubPRDescription(), az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+34 more)

### Community 59 - "http/commands.ts"
Cohesion: 0.07
Nodes (39): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+31 more)

### Community 60 - "TicketJob"
Cohesion: 0.07
Nodes (77): hasOrdinaryLaneWrite(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized (+69 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (38): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+30 more)

### Community 62 - "engine.ts"
Cohesion: 0.05
Nodes (36): noQuotaHold, ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+28 more)

### Community 63 - "requests.ts"
Cohesion: 0.07
Nodes (53): hasSavedPrerequisiteResult(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+45 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+46 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (34): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+26 more)

### Community 66 - "holdReason"
Cohesion: 0.04
Nodes (124): requeueSpentPreflight(), notOwned(), retryCandidateCleanup(), coveredAuthority(), coveringOwner(), deliveryAdmission(), implementationLane(), confirmedGone() (+116 more)

### Community 67 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (70): maintenancePolicies(), HISTORICAL_ASSIGNEE, captureMaintenanceStep(), closingPull(), sourceReview(), sourceReviewFindings, assignProducedIssue(), ProducedIssue (+62 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (40): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+32 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+31 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (39): TelemetryReport, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask(), text(), Agent (+31 more)

### Community 71 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (26): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+18 more)

### Community 73 - "retire-backlogged.ts"
Cohesion: 0.12
Nodes (28): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+20 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.14
Nodes (7): AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, Resource, view()

### Community 75 - "demand-facts.ts"
Cohesion: 0.11
Nodes (27): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+19 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.13
Nodes (24): quotaLinkedPR(), openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+16 more)

### Community 77 - "Role"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 79 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.03
Nodes (106): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+98 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (38): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+30 more)

### Community 83 - "own-work.ts"
Cohesion: 0.09
Nodes (42): Classification, correctionChecks(), requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun (+34 more)

### Community 84 - "common.cjs"
Cohesion: 0.22
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 85 - "work.ts"
Cohesion: 0.08
Nodes (41): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+33 more)

### Community 86 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId() (+17 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.19
Nodes (15): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+7 more)

### Community 88 - "ControlStore"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 90 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (15): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+7 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (27): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+19 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (53): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage (+45 more)

### Community 93 - "common.cjs"
Cohesion: 0.09
Nodes (50): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+42 more)

### Community 94 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 95 - "blocker-followups.ts"
Cohesion: 0.30
Nodes (16): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+8 more)

### Community 96 - "recovery-ledger.ts"
Cohesion: 0.17
Nodes (14): OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), diagnosticSnapshot(), nativeDeliveryResolved() (+6 more)

### Community 97 - "source-scan-archive.ts"
Cohesion: 0.14
Nodes (17): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+9 more)

### Community 98 - "deploy-plan.ts"
Cohesion: 0.33
Nodes (12): fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable(), writeDurable() (+4 more)

### Community 99 - "retrospective-subject.ts"
Cohesion: 0.11
Nodes (28): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+20 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "canonical"
Cohesion: 0.21
Nodes (15): assertActionableFinding(), compareSource(), canonical(), missingSourceKey(), scopeContains(), assertCurrentSourceAcceptance(), baselineLinksMatch(), checkedOrigin() (+7 more)

### Community 102 - "source-comparison.ts"
Cohesion: 0.14
Nodes (17): readRetainedSource(), checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead (+9 more)

### Community 103 - "service-health.ts"
Cohesion: 0.09
Nodes (32): failed(), githubAuthError(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), ClaudeLoginRefusal (+24 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.15
Nodes (17): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+9 more)

### Community 106 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (32): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+24 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (43): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+35 more)

### Community 109 - "ITDeskBlockers.tsx"
Cohesion: 0.15
Nodes (21): assignmentDiagnostics(), diagnosticContext(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+13 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.13
Nodes (23): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+15 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "audit.ts"
Cohesion: 0.06
Nodes (64): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+56 more)

### Community 113 - "routing.cjs"
Cohesion: 0.11
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.08
Nodes (8): QuestionNotifications, bindGitHubRunner(), GitHubCalls, CommittedBrain, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "telemetry.ts"
Cohesion: 0.14
Nodes (14): comparable(), EvidenceOutcome, recordRunEvidence(), recordQuotaWriterSettings(), CostCompleteness, CostLedgerState, ProviderBasis, RunAccounting (+6 more)

### Community 116 - "Button"
Cohesion: 0.06
Nodes (74): guidanceExcerpt(), KnowledgeReference, KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, authors, FeatureConversation() (+66 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (29): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+21 more)

### Community 118 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 119 - "github.ts"
Cohesion: 0.11
Nodes (26): boardReadFailure(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), issueBoardValue(), closingDirectives(), restPR(), Api (+18 more)

### Community 120 - "indeterminate"
Cohesion: 0.13
Nodes (38): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), admitMarkedPush() (+30 more)

### Community 121 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 122 - "park-unadmitted-metadata.ts"
Cohesion: 0.26
Nodes (13): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+5 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.15
Nodes (13): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+5 more)

### Community 124 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (37): disqualifiedPlacements, initialBacklogStatus(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+29 more)

### Community 125 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (42): auditGhOptions, ghConfigIsCurrent(), auditLogInput(), captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination() (+34 more)

### Community 126 - "observe-metadata-patch.ts"
Cohesion: 0.24
Nodes (13): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+5 more)

### Community 127 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 128 - "time-scope.ts"
Cohesion: 0.14
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "redact-evidence.ts"
Cohesion: 0.12
Nodes (18): BARE_CREDENTIAL, URL_USERINFO, clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+10 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 134 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 135 - "run.ts"
Cohesion: 0.14
Nodes (19): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidenceDigests(), investigationHeld(), OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix() (+11 more)

### Community 136 - "time-ledger.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 137 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 138 - "marker-correction.ts"
Cohesion: 0.16
Nodes (22): readQuotaCandidate(), readSuffix(), applyCorrection(), CorrectionInput, CorrectionOutcome, retain(), remoteRefs(), localGitRunner() (+14 more)

### Community 139 - "interrupted-work-recovery.ts"
Cohesion: 0.25
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 140 - "features/commands.ts"
Cohesion: 0.22
Nodes (19): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+11 more)

### Community 141 - "cms-handoff/capture.ts"
Cohesion: 0.24
Nodes (11): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+8 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (24): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+16 more)

### Community 145 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.09
Nodes (30): assessOriginal(), privatePath(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), pushArguments(), Event (+22 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.15
Nodes (23): substantive(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+15 more)

### Community 151 - ".getEffect"
Cohesion: 0.07
Nodes (44): settleNotLanded(), rejectStalePromotions(), reconcileBacklogPromotions(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), assertFieldSettled() (+36 more)

### Community 152 - "codex-rollout.ts"
Cohesion: 0.31
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 154 - "cms-source-coverage.ts"
Cohesion: 0.29
Nodes (10): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageReport (+2 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.22
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.09
Nodes (43): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, describe() (+35 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "cms-handoff/selection.ts"
Cohesion: 0.31
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 163 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 164 - "run-usage.ts"
Cohesion: 0.38
Nodes (5): CodexRollout, claudeCrashZero(), claudeUsage(), count(), RunUsage

### Community 165 - "ref_node_crypto"
Cohesion: 0.06
Nodes (46): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), originalRefusalResult(), assessment, caseAssessment, commit (+38 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.16
Nodes (21): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+13 more)

### Community 167 - "draft-provenance.ts"
Cohesion: 0.14
Nodes (23): closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+15 more)

### Community 168 - "pre-tool-command-inventory.ts"
Cohesion: 0.09
Nodes (21): file, folder, logs, root, qualify(), historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+13 more)

### Community 169 - "extraction.ts"
Cohesion: 0.33
Nodes (3): extractDocument, Extraction, Extractor

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TimeLedgerState, Continuation, Coordination, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.23
Nodes (12): advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes() (+4 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 175 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 176 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 177 - "digest"
Cohesion: 0.08
Nodes (39): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+31 more)

### Community 178 - "improvement-incident.ts"
Cohesion: 0.90
Nodes (4): distinct(), identity(), improvementIncident(), improvementIncidentKey()

### Community 179 - "closeout-supervision-proof.ts"
Cohesion: 0.20
Nodes (10): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+2 more)

### Community 182 - "SessionBridge"
Cohesion: 0.52
Nodes (5): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectById()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (36): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+28 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `artifact`, `digest`, `currentAssignment`, `HistoryRefusal`, `officeTime`, `assignments.ts`, `run-retrospective.ts`, `project-graphql.ts`, `worker-runtime.ts`, `decide-review.ts`, `sanitize`, `metadata-recheck-cards.ts`, `resume-arrivals.ts`, `jiraBinding`, `accept-stage-result.ts`, `retired-completion.ts`, `stopped-record.ts`, `jira-reads.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `shared.ts`, `scheduled-captures.ts`, `incidents/routes.ts`, `resume-after-sign-in.ts`, `github-delivery.ts`, `scheduled-work.ts`, `coordination.ts`, `source-review-evidence.ts`, `backlog-promotion.ts`, `pr-observation-graphql.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `judge-resumes.ts`, `run-accounting.ts`, `activeEffectId`, `ref_zod`, `pr-observation-graphql.ts`, `command`, `knowledge.ts`, `covered-alert/observe.ts`, `enrollment-gate.ts`, `sanitizeObject`, `http/commands.ts`, `TicketJob`, `engine.ts`, `requests.ts`, `scheduled-captures.ts`, `holdReason`, `maintenance/maintenance.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `retire-backlogged.ts`, `demand-facts.ts`, `Role`, `ref_node_sqlite`, `write-boundary.ts`, `ticket-evidence.ts`, `own-work.ts`, `work.ts`, `cost-ledger.ts`, `it-specialist.ts`, `ControlStore`, `scheduler.ts`, `indeterminate`, `OfficeSnapshot`, `blocker-followups.ts`, `recovery-ledger.ts`, `retrospective-subject.ts`, `cost-ledger.ts`, `controller-runtime.ts`, `ITDeskBlockers.tsx`, `session-bridge.ts`, `audit.ts`, `session-context-client.ts`, `telemetry.ts`, `weekly-rollup.ts`, `github.ts`, `indeterminate`, `lesson-selection.ts`, `accessibility-sources.ts`, `readBoundedBytesNoFollowSync`, `observe-metadata-patch.ts`, `state-parts.ts`, `time-scope.ts`, `session-bridge.ts`, `jira-attempts.ts`, `run.ts`, `time-ledger.ts`, `marker-correction.ts`, `interrupted-work-recovery.ts`, `features/commands.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `refresh-issue-state.cjs`, `.getEffect`, `FeatureWorkflow`, `source-review-boundary.ts`, `ref_node_crypto`, `cms-handoff/ledger.ts`, `draft-provenance.ts`, `push-credentials.ts`, `digest`, `improvement-incident.ts`, `closeout-supervision-proof.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `artifact` be split into smaller, more focused modules?**
  _Cohesion score 0.06104224976675996 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `artifact`, `Store`, `digest`, `currentAssignment`, `HistoryRefusal`, `OfficeSnapshot`, `marker-correction.ts`, `project-graphql.ts`, `interrupted-work-recovery.ts`, `worker-runtime.ts`, `decide-review.ts`, `sanitize`, `App.tsx`, `officeTime`, `resume-arrivals.ts`, `refresh-issue-state.cjs`, `accept-stage-result.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `shared.ts`, `readiness/failed-check-diagnosis.ts`, `github-delivery.ts`, `scheduled-work.ts`, `ref_node_crypto`, `draft-provenance.ts`, `backlog-promotion.ts`, `digest`, `activeEffectId`, `ref_zod`, `closeout-supervision-proof.ts`, `covered-alert/observe.ts`, `enrollment-gate.ts`, `call-scope.ts`, `requests.ts`, `holdReason`, `restart-writer.ts`, `record-trigger.ts`, `retire-backlogged.ts`, `recovery-read-scope.ts`, `Role`, `own-work.ts`, `it-specialist.ts`, `scheduler.ts`, `retrospective-subject.ts`, `cost-ledger.ts`, `ITDeskBlockers.tsx`, `audit.ts`, `indeterminate`, `park-unadmitted-metadata.ts`, `readBoundedBytesNoFollowSync`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.038679245283018866 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `artifact`, `Store`, `digest`, `currentAssignment`, `session-bridge.ts`, `jira-attempts.ts`, `officeTime`, `assignments.ts`, `time-ledger.ts`, `project-graphql.ts`, `cms-handoff/capture.ts`, `worker-runtime.ts`, `metadata-recheck-cards.ts`, `refresh-issue-state.cjs`, `accept-stage-result.ts`, `jiraBinding`, `retired-completion.ts`, `.getEffect`, `metadata-recheck-cards.ts`, `superseded-wiki-pr.ts`, `shared.ts`, `scheduled-captures.ts`, `FeatureWorkflow`, `incidents/routes.ts`, `CommandRegistry`, `github-delivery.ts`, `ref_node_crypto`, `coordination.ts`, `draft-provenance.ts`, `cms-handoff/ledger.ts`, `pre-tool-command-inventory.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `.transaction`, `source-review-evidence.ts`, `deploy-command.ts`, `producer.ts`, `resume-control.ts`, `digest`, `activeEffectId`, `ref_zod`, `pr-observation-graphql.ts`, `covered-alert/observe.ts`, `call-scope.ts`, `sanitizeObject`, `http/commands.ts`, `deploy-plan.ts`, `engine.ts`, `requests.ts`, `holdReason`, `restart-writer.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `retire-backlogged.ts`, `ref_node_sqlite`, `write-boundary.ts`, `common.cjs`, `cost-ledger.ts`, `source-scan-archive.ts`, `source-comparison.ts`, `service-health.ts`, `controller-runtime.ts`, `session-bridge.ts`, `weekly-rollup.ts`, `github.ts`, `indeterminate`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05578146178709206 - nodes in this community are weakly interconnected._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.05839317165695705 - nodes in this community are weakly interconnected._