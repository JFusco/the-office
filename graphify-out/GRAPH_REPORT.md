# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1864 files · ~841,455 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10398 nodes · 48087 edges · 187 communities (179 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1494 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `870d89c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- verify-retirement.ts
- worker-runtime.ts
- digest
- currentAssignment
- repair-session.ts
- covered-alert/observe.ts
- coordination.ts
- ref_node_path
- OfficeSnapshot
- InspectorContent.tsx
- constellation-runtime.ts
- ref_react
- redactEvidence
- jira-stage.ts
- decide-review.ts
- source-scan-archive.ts
- App.tsx
- writer-admission.ts
- resume-arrivals.ts
- Incident
- investigations/ledger.ts
- shared.ts
- stopped-record.ts
- follow-operations.ts
- outbox.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- sanitize
- authorize.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- notifications.ts
- incidents.ts
- scheduled-work.ts
- accessibility-sources.ts
- stopped-record.ts
- provider-observation.ts
- lesson-selection.ts
- qa/assignment.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- LearningSubject
- OfficeProject
- follow-deploy.ts
- ref_zod
- trial-proof.ts
- accept-stage-result.ts
- holdReason
- read-only-stop.ts
- time-scope.ts
- follow-checkpoint.ts
- metadata-park-words.ts
- dependencies.ts
- activeEffectId
- ref_node_crypto
- Ticket
- write-boundary.ts
- tracking-issue.ts
- wiki-check.ts
- record-trigger.ts
- enrollment-gate.ts
- scheduled-captures.ts
- OrgChart.tsx
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- index.tsx
- vendor-readback-action.ts
- maintenance/maintenance.ts
- ticket-evidence.ts
- projects.ts
- jira-attempts.ts
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- connectWith
- source-comparison-packet.ts
- backup-stores.ts
- RecoveryReadEvidence
- owned-artifact.ts
- requireProof
- ref_node_fs
- deploy-command.ts
- JiraIssuePublisher
- OfficeConfigView.tsx
- scheduler.ts
- Button
- indeterminate
- jiraBinding
- common.cjs
- command-registry.ts
- quota-writer-attribution.ts
- merge-wiki-sync.cjs
- handover-cms.ts
- excerpts.ts
- .transaction
- observe-github-merges.ts
- api-routes.ts
- linked-pickup.ts
- features.ts
- continue-access-only-plan.ts
- validate_wiki_pr_body.cjs
- knowledge.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- assignment-poll.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- offices.ts
- source-review-boundary.ts
- delivery-subject.ts
- on-merge-sync.cjs
- source-review-evidence.ts
- observed.ts
- original-git.ts
- archive-plan.cjs
- .emit
- workflow-recovery-audit.ts
- credential-spans.ts
- Outbox.tsx
- store/effects.ts
- cost-ledger.ts
- poll-timings.ts
- FeatureWorkflow
- session-bridge.ts
- harness-baseline.ts
- failed-native-archive.ts
- readiness/failed-check-diagnosis.ts
- engine.ts
- security.ts
- request.ts
- ServiceHealthPanel.tsx
- session-context-file.ts
- github-delivery.ts
- incidents/routes.ts
- advance-recovery.ts
- session-scope.ts
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- sign-in-unpark.ts
- telemetry/report.ts
- refresh-issue-state.cjs
- audit.ts
- useLiveTiming.ts
- history-budget.ts
- record-push.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- Store
- claude-session-inventory.ts
- serve-graph.cjs
- reconcile-merges.cjs
- time-ledger.ts
- release-marker-policy.ts
- admit-improvement.ts
- TicketJob
- reuse-quality.mjs
- SessionBridge
- owner-merged-stopped.ts
- intent.ts
- transport.ts
- validate_pr_body.cjs
- work.ts
- workflow-log/capture.ts
- recovery-read-scope.ts
- extract-worker.mjs
- deployment-fence.ts
- candidate-sandbox.ts
- marker-correction.ts
- seeded-office-lessons.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 721 edges
2. `TicketJob` - 404 edges
3. `digest()` - 315 edges
4. `command()` - 218 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 154 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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

## Communities (187 total, 8 thin omitted)

### Community 0 - "verify-retirement.ts"
Cohesion: 0.21
Nodes (18): matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds() (+10 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (62): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), contextPacket(), files(), invalid() (+54 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (117): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, acceptedConflictUpdate(), Binding, Content (+109 more)

### Community 3 - "currentAssignment"
Cohesion: 0.09
Nodes (53): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+45 more)

### Community 4 - "repair-session.ts"
Cohesion: 0.08
Nodes (39): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession(), RepairSessionInput (+31 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+50 more)

### Community 6 - "coordination.ts"
Cohesion: 0.05
Nodes (59): deliveryIntakeBlocker(), Admission, admit(), adoptDependabot(), dashboardBlock(), savePickup(), admitQueuedReview(), reviewAdmission() (+51 more)

### Community 7 - "ref_node_path"
Cohesion: 0.03
Nodes (276): originalWriterPull(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), SessionRoots, WriterStore, PrerequisitesSchema (+268 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (70): writerOutbox(), deliveryRoles, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+62 more)

### Community 9 - "InspectorContent.tsx"
Cohesion: 0.08
Nodes (79): SendMessage, FeatureList(), goalKey(), GoalList(), card(), blank(), goalInput, Goals() (+71 more)

### Community 10 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+27 more)

### Community 11 - "ref_react"
Cohesion: 0.07
Nodes (58): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+50 more)

### Community 12 - "redactEvidence"
Cohesion: 0.08
Nodes (57): WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), digest(), fingerprint(), FailedMailCheck (+49 more)

### Community 13 - "jira-stage.ts"
Cohesion: 0.05
Nodes (57): movedHeadNote(), parksInJira(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), readbackDispatchGuidance(), REVIEW_FINDINGS_RULE (+49 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (103): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+95 more)

### Community 15 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): recoverSourceScan(), CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+11 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (75): BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState (+67 more)

### Community 17 - "writer-admission.ts"
Cohesion: 0.17
Nodes (30): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+22 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (63): canonical(), REPAIR_SUBJECTS, assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+55 more)

### Community 19 - "Incident"
Cohesion: 0.06
Nodes (62): citationFault(), sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+54 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (53): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+45 more)

### Community 21 - "shared.ts"
Cohesion: 0.04
Nodes (62): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), effectiveCause(), REPLACED, knowledgeOutbox(), goalNoticeNeverDispatched() (+54 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.10
Nodes (34): actionFacts(), currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+26 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.05
Nodes (66): TrialProvider, authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+58 more)

### Community 24 - "outbox.ts"
Cohesion: 0.05
Nodes (81): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+73 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (98): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker(), activeMetadataPark() (+90 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.15
Nodes (27): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+19 more)

### Community 27 - "sanitize"
Cohesion: 0.05
Nodes (78): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, pumpCTO(), queueCTOHandoff(), saveGoals(), ctoInputIdentityMatches() (+70 more)

### Community 28 - "authorize.ts"
Cohesion: 0.08
Nodes (46): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+38 more)

### Community 29 - "service-health.ts"
Cohesion: 0.06
Nodes (47): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+39 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (52): incidentsRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+44 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (76): fenceTokenDigest(), absentAdmission(), compareAdmissions(), StoreDatabase, health, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+68 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (57): Directory(), withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair() (+49 more)

### Community 33 - "notifications.ts"
Cohesion: 0.09
Nodes (26): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+18 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (42): ObservedIncident, ObservedSubject, incidentId(), FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE (+34 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (53): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+45 more)

### Community 36 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), readRepo(), boardStatusIdentity(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+20 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.08
Nodes (43): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure (+35 more)

### Community 39 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (65): guidanceExcerpt(), digest(), LessonBrainAudit, LessonBrainOverlap, prepareExposure(), INSTALLED, installedLesson(), appliesAtStage() (+57 more)

### Community 40 - "qa/assignment.ts"
Cohesion: 0.17
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+12 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+47 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriter() (+59 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 44 - "LearningSubject"
Cohesion: 0.07
Nodes (36): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+28 more)

### Community 45 - "OfficeProject"
Cohesion: 0.07
Nodes (53): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+45 more)

### Community 46 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (60): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, FollowPolicy (+52 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.13
Nodes (41): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+33 more)

### Community 49 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (73): currentBoundWorker(), readBoundRecovery(), AlertContext, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+65 more)

### Community 50 - "holdReason"
Cohesion: 0.12
Nodes (28): assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking, due() (+20 more)

### Community 51 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (38): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop() (+30 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "follow-checkpoint.ts"
Cohesion: 0.04
Nodes (90): ActionFact, ActionFactSchema, SubjectFixSchema, incident, ledger, ObservedIncident, Owners, RecoveryTarget (+82 more)

### Community 54 - "metadata-park-words.ts"
Cohesion: 0.25
Nodes (13): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+5 more)

### Community 55 - "dependencies.ts"
Cohesion: 0.07
Nodes (67): quotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+59 more)

### Community 56 - "activeEffectId"
Cohesion: 0.04
Nodes (153): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), basePreflightLaneId(), hasOrdinaryLaneWrite() (+145 more)

### Community 57 - "ref_node_crypto"
Cohesion: 0.10
Nodes (46): packedConsumerPnpmRepair(), sha256(), commandFeature(), createFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), assertEnrollable() (+38 more)

### Community 58 - "Ticket"
Cohesion: 0.11
Nodes (25): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), carriedNotRepeated(), changeScopeNote() (+17 more)

### Community 59 - "write-boundary.ts"
Cohesion: 0.03
Nodes (133): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+125 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (61): observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+53 more)

### Community 61 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 62 - "record-trigger.ts"
Cohesion: 0.08
Nodes (57): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), currentTerminalCandidates(), LEARNING_BASELINES, maintainLearning(), recordTerminalCandidate() (+49 more)

### Community 63 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (17): featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight() (+9 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+46 more)

### Community 65 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (33): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+25 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (80): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+72 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.06
Nodes (48): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+40 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "index.tsx"
Cohesion: 0.08
Nodes (66): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, labels (+58 more)

### Community 71 - "vendor-readback-action.ts"
Cohesion: 0.12
Nodes (32): currentOutbox(), vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions (+24 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (41): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+33 more)

### Community 73 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (36): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+28 more)

### Community 74 - "projects.ts"
Cohesion: 0.06
Nodes (58): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+50 more)

### Community 75 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (24): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+16 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.08
Nodes (58): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+50 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.11
Nodes (36): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+28 more)

### Community 79 - "connectWith"
Cohesion: 0.29
Nodes (7): followOffice(), health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 80 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 83 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (21): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow() (+13 more)

### Community 84 - "requireProof"
Cohesion: 0.08
Nodes (63): operatorRollbackCredential(), OPERATOR_LOGIN, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), PULL, OFFICE_REPOSITORY (+55 more)

### Community 85 - "ref_node_fs"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+50 more)

### Community 86 - "deploy-command.ts"
Cohesion: 0.11
Nodes (44): controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deploy(), exclusively() (+36 more)

### Community 87 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 88 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+5 more)

### Community 90 - "Button"
Cohesion: 0.10
Nodes (51): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+43 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jiraBinding"
Cohesion: 0.07
Nodes (75): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+67 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 95 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+15 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 98 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 99 - ".transaction"
Cohesion: 0.11
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), document(), featureRoot(), manifestFromPlan(), readEvidence(), helperTelemetry(), DELAYS (+25 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "api-routes.ts"
Cohesion: 0.11
Nodes (22): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), implementationPreview(), implementationContinuationRoute(), goalHistory(), ROOT, apiRoute() (+14 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (96): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest, WAIT_STATUSES (+88 more)

### Community 103 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+30 more)

### Community 104 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 105 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 106 - "knowledge.ts"
Cohesion: 0.06
Nodes (47): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), Input, BRAIN_SCOPE, retired() (+39 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.03
Nodes (101): ConversationResultSchema, ReplySchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt() (+93 more)

### Community 110 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (55): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), SettleInputs, settleStoppedReviews(), boardReadFailure() (+47 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): redactedText(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+18 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "offices.ts"
Cohesion: 0.09
Nodes (15): ConversationRetry, reconcileConversation(), QuestionNotifications, LANES, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState() (+7 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.11
Nodes (27): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, sourceGap, receipt (+19 more)

### Community 116 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (69): baseline, BaselineClaim, checkSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+61 more)

### Community 119 - "observed.ts"
Cohesion: 0.06
Nodes (76): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), knowledgeSnapshot(), officeKnowledgeSnapshot(), checkedProjectKey(), lessonForProject() (+68 more)

### Community 120 - "original-git.ts"
Cohesion: 0.12
Nodes (42): readQuotaCandidate(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (41): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery() (+33 more)

### Community 123 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 124 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.07
Nodes (43): ChatMarkdown(), checkpointWorkHistory(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, isLessonDecision(), ChatMarkdown (+35 more)

### Community 126 - "store/effects.ts"
Cohesion: 0.06
Nodes (51): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+43 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (29): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+21 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "failed-native-archive.ts"
Cohesion: 0.04
Nodes (78): [id, job, ...extra], project, harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+70 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (22): CheckJobAgreement, describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive() (+14 more)

### Community 138 - "engine.ts"
Cohesion: 0.07
Nodes (14): noQuotaHold, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+6 more)

### Community 139 - "security.ts"
Cohesion: 0.07
Nodes (51): archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+43 more)

### Community 140 - "request.ts"
Cohesion: 0.07
Nodes (65): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+57 more)

### Community 141 - "ServiceHealthPanel.tsx"
Cohesion: 0.08
Nodes (37): followUpPicture(), publishITReport(), officeDate(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+29 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "github-delivery.ts"
Cohesion: 0.03
Nodes (134): BasePreflightBoardRetry, writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, deliveryHumanHeld(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+126 more)

### Community 144 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (48): ActionStores, CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+40 more)

### Community 145 - "advance-recovery.ts"
Cohesion: 0.21
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+6 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 151 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.19
Nodes (17): telemetryRoute(), TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 153 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.08
Nodes (50): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+42 more)

### Community 156 - "useLiveTiming.ts"
Cohesion: 0.17
Nodes (19): LiveAnchor, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, lastWall (+11 more)

### Community 157 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

### Community 158 - "record-push.ts"
Cohesion: 0.07
Nodes (38): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+30 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 165 - "Store"
Cohesion: 0.03
Nodes (99): CARD_STATUS_QUERY, cardsAtStatus(), cardStatusFrom(), Execute, SelectedFieldValue, readBackSavedDraftUpdates(), coveredEffects(), NEEDS_EFFECT_ID (+91 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 172 - "time-ledger.ts"
Cohesion: 0.21
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, clearUnsent(), dueUnsent() (+6 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (63): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+55 more)

### Community 178 - "TicketJob"
Cohesion: 0.03
Nodes (144): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+136 more)

### Community 179 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 181 - "SessionBridge"
Cohesion: 0.33
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 184 - "owner-merged-stopped.ts"
Cohesion: 0.19
Nodes (17): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), settle(), settleOwnerMergedStopped() (+9 more)

### Community 185 - "intent.ts"
Cohesion: 0.06
Nodes (51): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+43 more)

### Community 186 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "work.ts"
Cohesion: 0.05
Nodes (57): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+49 more)

### Community 190 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 191 - "recovery-read-scope.ts"
Cohesion: 0.04
Nodes (105): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), add(), addSource(), busiest(), CallLedger (+97 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 196 - "deployment-fence.ts"
Cohesion: 0.27
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceRouteContext

### Community 197 - "candidate-sandbox.ts"
Cohesion: 0.21
Nodes (13): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), assertionReport(), regression(), verifyCandidate(), ancestors() (+5 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.07
Nodes (64): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+56 more)

### Community 200 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `verify-retirement.ts`, `worker-runtime.ts`, `digest`, `currentAssignment`, `covered-alert/observe.ts`, `coordination.ts`, `ref_node_path`, `OfficeSnapshot`, `redactEvidence`, `jira-stage.ts`, `decide-review.ts`, `writer-admission.ts`, `resume-arrivals.ts`, `Incident`, `investigations/ledger.ts`, `shared.ts`, `stopped-record.ts`, `follow-operations.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `sanitize`, `authorize.ts`, `service-health.ts`, `deploy.ts`, `notifications.ts`, `scheduled-work.ts`, `accessibility-sources.ts`, `provider-observation.ts`, `lesson-selection.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `LearningSubject`, `OfficeProject`, `ref_zod`, `trial-proof.ts`, `accept-stage-result.ts`, `holdReason`, `read-only-stop.ts`, `time-scope.ts`, `follow-checkpoint.ts`, `dependencies.ts`, `activeEffectId`, `ref_node_crypto`, `Ticket`, `write-boundary.ts`, `tracking-issue.ts`, `record-trigger.ts`, `enrollment-gate.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `vendor-readback-action.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `jira-attempts.ts`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `source-comparison-packet.ts`, `owned-artifact.ts`, `requireProof`, `scheduler.ts`, `indeterminate`, `jiraBinding`, `.transaction`, `observe-github-merges.ts`, `api-routes.ts`, `linked-pickup.ts`, `continue-access-only-plan.ts`, `knowledge.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `state-parts.ts`, `offices.ts`, `source-review-boundary.ts`, `delivery-subject.ts`, `source-review-evidence.ts`, `observed.ts`, `original-git.ts`, `.emit`, `store/effects.ts`, `cost-ledger.ts`, `FeatureWorkflow`, `failed-native-archive.ts`, `readiness/failed-check-diagnosis.ts`, `engine.ts`, `security.ts`, `request.ts`, `github-delivery.ts`, `advance-recovery.ts`, `sign-in-unpark.ts`, `telemetry/report.ts`, `audit.ts`, `history-budget.ts`, `record-push.ts`, `pre-tool-vendor-readback.ts`, `time-ledger.ts`, `admit-improvement.ts`, `TicketJob`, `owner-merged-stopped.ts`, `intent.ts`, `work.ts`, `workflow-log/capture.ts`, `marker-correction.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.042767295597484274 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `verify-retirement.ts`, `worker-runtime.ts`, `digest`, `currentAssignment`, `covered-alert/observe.ts`, `coordination.ts`, `ref_node_path`, `OfficeSnapshot`, `readiness/failed-check-diagnosis.ts`, `InspectorContent.tsx`, `request.ts`, `redactEvidence`, `decide-review.ts`, `github-delivery.ts`, `ServiceHealthPanel.tsx`, `writer-admission.ts`, `resume-arrivals.ts`, `App.tsx`, `shared.ts`, `sign-in-unpark.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `sanitize`, `history-budget.ts`, `record-push.ts`, `service-health.ts`, `scheduled-work.ts`, `Store`, `ref_node_sqlite`, `accept-stage-result.ts`, `holdReason`, `dependencies.ts`, `activeEffectId`, `owner-merged-stopped.ts`, `tracking-issue.ts`, `record-trigger.ts`, `recovery-read-scope.ts`, `workflow-log/capture.ts`, `enrollment-gate.ts`, `marker-correction.ts`, `index.tsx`, `trial-comment.ts`, `owned-artifact.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `delivery-subject.ts`, `original-git.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05177828707240472 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `index.tsx` to `cost-ledger.ts`, `coordination.ts`, `ref_node_path`, `readiness/failed-check-diagnosis.ts`, `InspectorContent.tsx`, `OfficeSnapshot`, `ref_react`, `request.ts`, `ServiceHealthPanel.tsx`, `github-delivery.ts`, `App.tsx`, `outbox.ts`, `TelemetryPanel.tsx`, `sanitize`, `service-health.ts`, `deploy.ts`, `Store`, `dependencies.ts`, `activeEffectId`, `work.ts`, `daily-cto.ts`, `assignment-poll.ts`, `.emit`, `Outbox.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.08732394366197183 - nodes in this community are weakly interconnected._
- **Should `repair-session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07922077922077922 - nodes in this community are weakly interconnected._