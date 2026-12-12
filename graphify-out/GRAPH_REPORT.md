# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1787 files · ~795,037 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9830 nodes · 45174 edges · 223 communities (213 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1384 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea76ab44`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pilot-delivery.ts
- worker-runtime.ts
- digest
- ref_node_util
- repair-selection.ts
- HistoryRefusal
- qa/assignment.ts
- ownedPath
- OfficeSnapshot
- run-retrospective.ts
- refusal.ts
- MapView.tsx
- incidents.ts
- intent.ts
- accept-stage-result.ts
- assignments.ts
- App.tsx
- constellation-runtime.ts
- resume-arrivals.ts
- judge-resumes.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- project-bindings.ts
- features/workflow.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- sanitize
- incidents.ts
- scheduled-work.ts
- it-specialist.ts
- stopped-record.ts
- provider-observation.ts
- source-review-evidence.ts
- ServiceHealthPanel.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- bot-redo/ledger.ts
- projectPolicy
- deploy-command.ts
- cms-handoff/capture.ts
- stage-result-schema.ts
- run-cost.ts
- accessibility-sources.ts
- assignment-poll.ts
- time-scope.ts
- command.ts
- interrupted-work-recovery.ts
- TicketJob
- trackingIssueMatcher
- ref_node_crypto
- shared.ts
- repair-activation.ts
- activeEffectId
- deploy-plan.ts
- covered-alert/observe.ts
- writer-recovery-view.ts
- scheduled-captures.ts
- OfficeSnapshot
- record-trigger.ts
- outbox.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- setup-stop-cap.ts
- maintenance/maintenance.ts
- goal-reviews.ts
- projects.ts
- repair-publisher.ts
- call-scope.ts
- trial-comment.ts
- jira-time.ts
- link-draft-issue.ts
- brain-maintenance.ts
- backup-stores.ts
- production-status.ts
- read-only-stop.ts
- writer-admission.ts
- readBoundedBytesNoFollowSync
- quota-writer-attribution.ts
- api-routes.ts
- daily-cto.ts
- scheduler.ts
- index.tsx
- indeterminate
- .getEffect
- common.cjs
- write-boundary.ts
- worker-result.ts
- merge-wiki-sync.cjs
- refused-qa-result.ts
- unpublished-candidate.ts
- .transaction
- observe-github-merges.ts
- jira-azure/workflow.ts
- handsOff
- QuestionStepper.tsx
- credential-spans.ts
- installation-token.ts
- draft-provenance.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- jira-stage.ts
- project-bindings-config.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- sign-in-unpark.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- security.ts
- metadata-park-words.ts
- transport.ts
- GitHubIssuePublisher
- GitHubDelivery
- cost-ledger.ts
- poll-timings.ts
- timed-statements.ts
- session-bridge.ts
- harness-baseline.ts
- controller-runtime.ts
- codex-rollout.ts
- readiness/failed-check-diagnosis.ts
- reconcileGitHubWrite
- GitHubOperations
- bot-redo/reconcile.ts
- sanitizeObject
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- workKey
- clock.ts
- control-store.ts
- session-scope.ts
- run.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- provider-evidence.ts
- audit.ts
- vendor-issue-operator.ts
- compare-handoffs.ts
- contract.ts
- app-config.ts
- owned-artifact.ts
- ref_node_child_process
- MaintenanceRun
- spawn-command.ts
- http/context.ts
- recovery-read-scope.ts
- evidence.ts
- claude-session-inventory.ts
- original-evidence.ts
- repoRoot
- inspect.ts
- reconcile-merges.cjs
- engine.ts
- refresh-issue-state.cjs
- restoreInPlace
- change-scope.ts
- useLiveTiming.ts
- admit-improvement.ts
- retire-history.ts
- ref_node_path
- model-routes.ts
- github-delivery.ts
- LiveSession
- checkout-status.ts
- commit-object.ts
- retire-backlogged.ts
- source-comparison-packet.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- lesson-digest.ts
- jiraBinding
- provider-limit-resolution.ts
- push-credentials.ts
- extract-worker.mjs
- install-service.mjs
- validate_wiki_pr_body.cjs
- jira-attempts.ts
- DeploymentFence
- readOriginalWriter
- marker-correction.ts
- ticket-evidence.ts
- preparation-board-provenance.ts
- command-registry.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- pr-body.ts
- HistoryBudget
- FeatureWorkflow
- session-snapshot-cleanup.ts
- seeded-office-lessons.ts
- unit-test-scope.mjs
- unowned-findings.ts
- agents.ts
- bounded-diagnostics.ts
- controller-start-check.ts
- JiraWorklogTransport
- highestStableAtLeast
- TechnicalReviewRuntime

## God Nodes (most connected - your core abstractions)
1. `Store` - 681 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 191 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 141 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `OwnerStepItem` --references--> `OwnerSteps`  [EXTRACTED]
  server/conversations/owner-step-items.ts → src/contracts/owner-steps.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (223 total, 10 thin omitted)

### Community 0 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (29): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+21 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (38): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), assertBriefingScope(), resolveModelRoute(), labels, toolActivity(), workerActivity() (+30 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (128): runHarnessStage(), finishMetadataPark(), assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent() (+120 more)

### Community 3 - "ref_node_util"
Cohesion: 0.06
Nodes (98): resumeBasePreflightBoard(), NOT_AT_TARGET, hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+90 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.08
Nodes (33): ModelRoute, effort, pin, policy, provider, RepairPolicy, RepairRoute, repairRoutes() (+25 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.08
Nodes (51): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+43 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.09
Nodes (36): stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage() (+28 more)

### Community 7 - "ownedPath"
Cohesion: 0.04
Nodes (107): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, checkAdoption() (+99 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (95): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), clockOptions, day, Instant (+87 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (59): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), withDemand(), learningDigest(), improvementIntakeGate() (+51 more)

### Community 10 - "refusal.ts"
Cohesion: 0.16
Nodes (11): accountKey(), currentSubscription(), Subscription, QuotaAssignment, attachments, classifyRefusal(), confirmedRefusal(), metadata (+3 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (66): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+58 more)

### Community 12 - "incidents.ts"
Cohesion: 0.03
Nodes (120): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+112 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 14 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (119): currentBoundWorker(), needsDecision(), acceptStageResult(), openFindingsStop(), acceptConflictRepair(), approachApplies(), assertRecoveredImplementationApproach(), recordJobApproach() (+111 more)

### Community 15 - "assignments.ts"
Cohesion: 0.07
Nodes (34): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), fits() (+26 more)

### Community 16 - "App.tsx"
Cohesion: 0.03
Nodes (101): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), Context (+93 more)

### Community 17 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): deliveryRetryDecisions(), quotaObserver(), writer(), coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema (+67 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (44): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+36 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (21): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+13 more)

### Community 21 - "work.ts"
Cohesion: 0.08
Nodes (38): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+30 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (53): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+45 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.14
Nodes (26): routeFault(), authorizeRepair(), Check, manual(), Merge, positive(), Publication, RepairAdmission (+18 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (68): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+60 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (96): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneName(), movableLane(), moveLane(), cardsAtStatus() (+88 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.16
Nodes (24): CostCompleteness, TelemetryReport, TelemetryRow, UsageCompleteness, UsageSource, ValuationSource, BreakdownTable(), CostBar() (+16 more)

### Community 27 - "project-bindings.ts"
Cohesion: 0.08
Nodes (43): assertConversationReadback(), pump(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+35 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.08
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+49 more)

### Community 29 - "service-health.ts"
Cohesion: 0.14
Nodes (19): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), ProviderStatusChecks, claudeSignedOut(), claudeStatus() (+11 more)

### Community 30 - "index.ts"
Cohesion: 0.09
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (77): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+69 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 33 - "sanitize"
Cohesion: 0.10
Nodes (24): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt (+16 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (60): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, lastFailedMailCheck() (+52 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (51): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), gateRegisteredDelivery(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+43 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.17
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+11 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+16 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (69): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+61 more)

### Community 40 - "ServiceHealthPanel.tsx"
Cohesion: 0.09
Nodes (40): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, Conversation(), Outbox() (+32 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+45 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (64): remember(), Checkpoint, database(), pending(), project, readCheckpoint(), backupDependencies(), record() (+56 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (50): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+42 more)

### Community 44 - "bot-redo/ledger.ts"
Cohesion: 0.27
Nodes (18): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), botOf(), matchesRedo() (+10 more)

### Community 45 - "projectPolicy"
Cohesion: 0.10
Nodes (34): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+26 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (38): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+30 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (64): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+56 more)

### Community 48 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (23): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields (+15 more)

### Community 49 - "run-cost.ts"
Cohesion: 0.11
Nodes (21): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+13 more)

### Community 50 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (35): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+27 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (76): MergeNotifications, reconcileNoticeConfirmations(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+68 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (34): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), exists() (+26 more)

### Community 54 - "interrupted-work-recovery.ts"
Cohesion: 0.08
Nodes (29): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), BrainStatusSchema, brainCheckpointCompletion(), coverageSchema (+21 more)

### Community 55 - "TicketJob"
Cohesion: 0.05
Nodes (70): pendingQuotaWriter(), unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), NOT_RETRYABLE, StoppedWriter (+62 more)

### Community 56 - "trackingIssueMatcher"
Cohesion: 0.60
Nodes (5): issueTarget(), ownTracking(), trackingIssueAuthor(), trackingIssueMatcher(), trackingMarker()

### Community 57 - "ref_node_crypto"
Cohesion: 0.08
Nodes (42): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction() (+34 more)

### Community 58 - "shared.ts"
Cohesion: 0.03
Nodes (96): [id, job, ...extra], project, ConversationRetry, comparableSlackText(), labelIsUrl(), outputs, originalQuotaReceipts(), readWriterReceipts() (+88 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.10
Nodes (46): ActiveEntry, GitHubAppConfig, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+38 more)

### Community 60 - "activeEffectId"
Cohesion: 0.05
Nodes (116): recheckBasePreflight(), Lane, MOVABLE, resolveLane(), cardStatus(), Execute, projectCards(), projectGraphql() (+108 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+36 more)

### Community 62 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (36): coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+28 more)

### Community 63 - "writer-recovery-view.ts"
Cohesion: 0.13
Nodes (23): restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WRITER_STAGES, writerRestartCandidate() (+15 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+37 more)

### Community 65 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (63): jiraQueueProgress(), nextStage(), WorkSlot, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+55 more)

### Community 66 - "record-trigger.ts"
Cohesion: 0.08
Nodes (55): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+47 more)

### Community 67 - "outbox.ts"
Cohesion: 0.03
Nodes (129): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), Conversations, GoalChangeSchema (+121 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.14
Nodes (23): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), readCodexRollout(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), recordQuotaWriterSettings() (+15 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (104): officeDate(), officeTime(), FeatureList(), labels, ServiceHealthRow(), BlockerFollowups(), evidenceText(), field() (+96 more)

### Community 71 - "setup-stop-cap.ts"
Cohesion: 0.13
Nodes (25): rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, isSetupStop(), SETUP_STOP_CAP, setupStopCapConfirmed() (+17 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (33): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+25 more)

### Community 73 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+15 more)

### Community 74 - "projects.ts"
Cohesion: 0.06
Nodes (62): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+54 more)

### Community 75 - "repair-publisher.ts"
Cohesion: 0.12
Nodes (17): InstallationTokens, boardAction(), routeOf(), adapters, body, branch, pr, RepairAction (+9 more)

### Community 76 - "call-scope.ts"
Cohesion: 0.04
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (53): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+45 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 79 - "link-draft-issue.ts"
Cohesion: 0.14
Nodes (25): CARD_STATUS_QUERY, cardStatusFrom(), harnessStageResult(), receipt(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication(), CARD_READ_ARGS (+17 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.10
Nodes (26): maintenancePolicies(), completeNativeCheckpoint(), reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+18 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "production-status.ts"
Cohesion: 0.13
Nodes (26): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+18 more)

### Community 83 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+25 more)

### Community 84 - "writer-admission.ts"
Cohesion: 0.28
Nodes (20): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+12 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.09
Nodes (52): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+44 more)

### Community 86 - "quota-writer-attribution.ts"
Cohesion: 0.20
Nodes (13): createdAt(), dayDirs(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), nativeThread(), QuotaAttribution (+5 more)

### Community 87 - "api-routes.ts"
Cohesion: 0.14
Nodes (20): implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git(), Project (+12 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.11
Nodes (17): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema (+9 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.18
Nodes (12): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+4 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (101): OwnerSteps, checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), outboxStop(), groups, ctoInputFailure(), OutboxCTOInput() (+93 more)

### Community 91 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 92 - ".getEffect"
Cohesion: 0.10
Nodes (38): settleReceiptlessPromotion(), resolveBlockedTransition(), jiraCollection(), findComment(), LiveIssue, readIssue(), readIssues(), jira() (+30 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.09
Nodes (40): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING (+32 more)

### Community 95 - "worker-result.ts"
Cohesion: 0.09
Nodes (35): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), LessonBrainAudit (+27 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "refused-qa-result.ts"
Cohesion: 0.23
Nodes (13): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), deliveryEffectsSettled(), retireRefusedQA() (+5 more)

### Community 98 - "unpublished-candidate.ts"
Cohesion: 0.42
Nodes (6): readQuotaCandidate(), remoteRefs(), Candidate, readUnpublishedCheckout(), Candidate, ownerCompletionCheckout()

### Community 99 - ".transaction"
Cohesion: 0.09
Nodes (42): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+34 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "jira-azure/workflow.ts"
Cohesion: 0.17
Nodes (20): Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership (+12 more)

### Community 102 - "handsOff"
Cohesion: 0.05
Nodes (109): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+101 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 105 - "installation-token.ts"
Cohesion: 0.13
Nodes (17): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+9 more)

### Community 106 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "jira-stage.ts"
Cohesion: 0.07
Nodes (49): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, changeScopeNote(), intakeEnumeration() (+41 more)

### Community 110 - "project-bindings-config.ts"
Cohesion: 0.14
Nodes (29): assignableUsers(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), document() (+21 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, file, project, root, InFlightOperations, projectById(), Offices

### Community 115 - "knowledge.ts"
Cohesion: 0.07
Nodes (39): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind (+31 more)

### Community 116 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): MAX_SIGN_IN_UNPARKS, hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.16
Nodes (20): sourceGap, coverage, sourceMarker, accessibilitySources(), dailyCheckpointRoute(), Project, assertSourceReviewCommand(), contains() (+12 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (44): guidanceExcerpt(), officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+36 more)

### Community 120 - "original-git.ts"
Cohesion: 0.14
Nodes (39): StageContext, readSuffix(), fetchMissingTips(), Candidate, Owner, CorrectionAcceptance, admitMarkedPush(), Candidate (+31 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.06
Nodes (54): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+46 more)

### Community 123 - "security.ts"
Cohesion: 0.14
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 124 - "metadata-park-words.ts"
Cohesion: 0.15
Nodes (19): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+11 more)

### Community 125 - "transport.ts"
Cohesion: 0.21
Nodes (10): Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+2 more)

### Community 126 - "GitHubIssuePublisher"
Cohesion: 0.17
Nodes (10): FeaturePublisher, PublicationReceipt, publishFeature(), GitHubIssuePublisher, hasIssueBody(), number(), same(), resolveVendorIssue() (+2 more)

### Community 127 - "GitHubDelivery"
Cohesion: 0.04
Nodes (87): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), Execute, installDependencies(), major(), removeAdoptedClone() (+79 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (40): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+32 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine (+9 more)

### Community 134 - "codex-rollout.ts"
Cohesion: 0.26
Nodes (10): attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same() (+2 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (27): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+19 more)

### Community 136 - "reconcileGitHubWrite"
Cohesion: 0.13
Nodes (25): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+17 more)

### Community 137 - "GitHubOperations"
Cohesion: 0.19
Nodes (13): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint(), independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate() (+5 more)

### Community 138 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (17): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+9 more)

### Community 139 - "sanitizeObject"
Cohesion: 0.07
Nodes (47): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+39 more)

### Community 140 - "request.ts"
Cohesion: 0.14
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "workKey"
Cohesion: 0.06
Nodes (58): closesIssue(), linkedBody(), linkPR(), dependabotPR(), adoptOne(), DependencyBot, Guard, headGuard() (+50 more)

### Community 144 - "clock.ts"
Cohesion: 0.16
Nodes (16): project, [projectId, jobId, ...extra], originalWriter(), privateInventory(), expireLessons(), expiring(), graduateLessons(), graduating() (+8 more)

### Community 145 - "control-store.ts"
Cohesion: 0.16
Nodes (9): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "run.ts"
Cohesion: 0.21
Nodes (16): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidenceDigests(), OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), requeueInvestigationEvidence() (+8 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 153 - "provider-evidence.ts"
Cohesion: 0.15
Nodes (14): id, job, pageSchema, repository, RunBinding, runSchema, sha, step (+6 more)

### Community 154 - "audit.ts"
Cohesion: 0.15
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+15 more)

### Community 155 - "vendor-issue-operator.ts"
Cohesion: 0.20
Nodes (16): changeDigest(), hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue() (+8 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 158 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 159 - "owned-artifact.ts"
Cohesion: 0.17
Nodes (19): acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf() (+11 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "MaintenanceRun"
Cohesion: 0.08
Nodes (48): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+40 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.13
Nodes (20): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), GIT_NETWORK (+12 more)

### Community 163 - "http/context.ts"
Cohesion: 0.16
Nodes (8): ITSpecialist, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 164 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (49): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaOriginal(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+41 more)

### Community 165 - "evidence.ts"
Cohesion: 0.20
Nodes (11): investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), launchPolicyFacts() (+3 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "engine.ts"
Cohesion: 0.05
Nodes (40): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option (+32 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "change-scope.ts"
Cohesion: 0.32
Nodes (11): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+3 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (66): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+58 more)

### Community 177 - "retire-history.ts"
Cohesion: 0.20
Nodes (9): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), Admission, AdmissionKind, HistoryRetirement (+1 more)

### Community 178 - "ref_node_path"
Cohesion: 0.04
Nodes (147): qualify(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+139 more)

### Community 179 - "model-routes.ts"
Cohesion: 0.19
Nodes (12): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, qaPolicyRoute(), validModelSetting(), DEVELOPER_EFFORT, QuotaRoute (+4 more)

### Community 180 - "github-delivery.ts"
Cohesion: 0.04
Nodes (122): BasePreflightBoardRetry, writerRestartInstruction(), createCandidate(), readCandidate(), repositoryOf(), findingsBlock(), OPEN_FINDINGS_STOP, harnessDelivers() (+114 more)

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 183 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (38): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+30 more)

### Community 185 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (20): supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap (+12 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "lesson-digest.ts"
Cohesion: 0.27
Nodes (9): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+1 more)

### Community 189 - "jiraBinding"
Cohesion: 0.09
Nodes (28): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+20 more)

### Community 190 - "provider-limit-resolution.ts"
Cohesion: 0.33
Nodes (7): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), exitFailure(), MONTHS, providerLimit()

### Community 191 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+18 more)

### Community 196 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 197 - "readOriginalWriter"
Cohesion: 0.27
Nodes (9): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+1 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (54): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+46 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+24 more)

### Community 200 - "preparation-board-provenance.ts"
Cohesion: 0.24
Nodes (8): claimSchema, eventSchema, PreparationBoardOrigin, timestamp, updateSchema, Kind, PreparationReceiptBinding, Receipt

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "pr-body.ts"
Cohesion: 0.39
Nodes (8): commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent, prContent(), quotaProposal()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 216 - "unowned-findings.ts"
Cohesion: 0.60
Nodes (5): draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding()

### Community 217 - "agents.ts"
Cohesion: 0.06
Nodes (36): ConversationResultSchema, followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE (+28 more)

### Community 218 - "bounded-diagnostics.ts"
Cohesion: 0.40
Nodes (5): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 219 - "controller-start-check.ts"
Cohesion: 0.40
Nodes (4): CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS

### Community 221 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `pilot-delivery.ts`, `worker-runtime.ts`, `digest`, `ref_node_util`, `HistoryRefusal`, `qa/assignment.ts`, `ownedPath`, `run-retrospective.ts`, `incidents.ts`, `intent.ts`, `accept-stage-result.ts`, `assignments.ts`, `resume-arrivals.ts`, `judge-resumes.ts`, `investigations/ledger.ts`, `work.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-bindings.ts`, `features/workflow.ts`, `index.ts`, `deploy.ts`, `OfficeScene.tsx`, `sanitize`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `provider-observation.ts`, `source-review-evidence.ts`, `ServiceHealthPanel.tsx`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `bot-redo/ledger.ts`, `projectPolicy`, `cms-handoff/capture.ts`, `accessibility-sources.ts`, `assignment-poll.ts`, `time-scope.ts`, `interrupted-work-recovery.ts`, `TicketJob`, `ref_node_crypto`, `repair-activation.ts`, `activeEffectId`, `covered-alert/observe.ts`, `writer-recovery-view.ts`, `scheduled-captures.ts`, `OfficeSnapshot`, `record-trigger.ts`, `outbox.ts`, `run-accounting.ts`, `setup-stop-cap.ts`, `maintenance/maintenance.ts`, `goal-reviews.ts`, `repair-publisher.ts`, `call-scope.ts`, `trial-comment.ts`, `jira-time.ts`, `link-draft-issue.ts`, `brain-maintenance.ts`, `production-status.ts`, `read-only-stop.ts`, `writer-admission.ts`, `api-routes.ts`, `scheduler.ts`, `indeterminate`, `.getEffect`, `write-boundary.ts`, `worker-result.ts`, `refused-qa-result.ts`, `unpublished-candidate.ts`, `.transaction`, `observe-github-merges.ts`, `jira-azure/workflow.ts`, `handsOff`, `draft-provenance.ts`, `jira-stage.ts`, `project-bindings-config.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `knowledge.ts`, `sign-in-unpark.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `GitHubDelivery`, `cost-ledger.ts`, `session-bridge.ts`, `controller-runtime.ts`, `readiness/failed-check-diagnosis.ts`, `reconcileGitHubWrite`, `GitHubOperations`, `bot-redo/reconcile.ts`, `sanitizeObject`, `request.ts`, `workKey`, `clock.ts`, `control-store.ts`, `run.ts`, `owned-artifact.ts`, `MaintenanceRun`, `evidence.ts`, `original-evidence.ts`, `inspect.ts`, `engine.ts`, `admit-improvement.ts`, `retire-history.ts`, `ref_node_path`, `github-delivery.ts`, `retire-backlogged.ts`, `source-comparison-packet.ts`, `jiraBinding`, `provider-limit-resolution.ts`, `push-credentials.ts`, `jira-attempts.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `preparation-board-provenance.ts`, `pr-body.ts`, `FeatureWorkflow`, `unowned-findings.ts`, `agents.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08080808080808081 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `pilot-delivery.ts`, `digest`, `ref_node_util`, `HistoryRefusal`, `qa/assignment.ts`, `ownedPath`, `reconcileGitHubWrite`, `readiness/failed-check-diagnosis.ts`, `bot-redo/reconcile.ts`, `OfficeSnapshot`, `request.ts`, `accept-stage-result.ts`, `workKey`, `App.tsx`, `resume-arrivals.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-bindings.ts`, `incidents.ts`, `scheduled-work.ts`, `recovery-read-scope.ts`, `it-specialist.ts`, `original-evidence.ts`, `inspect.ts`, `ticket-stage-runner.ts`, `bot-redo/ledger.ts`, `ref_node_path`, `assignment-poll.ts`, `github-delivery.ts`, `interrupted-work-recovery.ts`, `retire-backlogged.ts`, `shared.ts`, `activeEffectId`, `covered-alert/observe.ts`, `writer-recovery-view.ts`, `OfficeSnapshot`, `record-trigger.ts`, `outbox.ts`, `marker-correction.ts`, `officeTime`, `preparation-board-provenance.ts`, `call-scope.ts`, `link-draft-issue.ts`, `pr-body.ts`, `writer-admission.ts`, `unowned-findings.ts`, `scheduler.ts`, `index.tsx`, `refused-qa-result.ts`, `unpublished-candidate.ts`, `observe-github-merges.ts`, `jira-azure/workflow.ts`, `handsOff`, `draft-provenance.ts`, `sign-in-unpark.ts`, `original-git.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.048557867834976266 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `shared.ts` to `cost-ledger.ts`, `worker-runtime.ts`, `ref_node_util`, `session-bridge.ts`, `controller-runtime.ts`, `ownedPath`, `reconcileGitHubWrite`, `refusal.ts`, `sanitizeObject`, `request.ts`, `incidents.ts`, `intent.ts`, `assignments.ts`, `clock.ts`, `resume-arrivals.ts`, `features/workflow.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `MaintenanceRun`, `provider-observation.ts`, `source-review-evidence.ts`, `engine.ts`, `ticket-stage-runner.ts`, `projectPolicy`, `change-scope.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `deploy-command.ts`, `ref_node_path`, `accessibility-sources.ts`, `github-delivery.ts`, `command.ts`, `interrupted-work-recovery.ts`, `assignment-poll.ts`, `retire-backlogged.ts`, `activeEffectId`, `jiraBinding`, `deploy-plan.ts`, `writer-recovery-view.ts`, `jira-attempts.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `command-registry.ts`, `call-scope.ts`, `jira-time.ts`, `link-draft-issue.ts`, `brain-maintenance.ts`, `pr-body.ts`, `FeatureWorkflow`, `api-routes.ts`, `agents.ts`, `controller-start-check.ts`, `write-boundary.ts`, `.transaction`, `project-bindings-config.ts`, `session-bridge.ts`, `original-git.ts`, `.emit`, `GitHubDelivery`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `ref_node_util` be split into smaller, more focused modules?**
  _Cohesion score 0.05905511811023622 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._