# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1773 files · ~785,985 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9702 nodes · 44511 edges · 207 communities (196 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1363 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a546b3fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-features.ts
- worker-runtime.ts
- digest
- board-preflight.ts
- repair-selection.ts
- HistoryRefusal
- report-evidence.ts
- judge-resumes.ts
- OfficeSnapshot
- run-retrospective.ts
- github-delivery.ts
- ref_react
- incidents/routes.ts
- intent.ts
- decide-review.ts
- github-workflows.ts
- App.tsx
- constellation-runtime.ts
- ref_node_crypto
- dependabot-tracker-timeline.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- knowledge/routes.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TimeBook.tsx
- conversations/conversations.ts
- features.ts
- service-health.ts
- security.ts
- deploy.ts
- OfficeScene.tsx
- shared.ts
- incidents.ts
- scheduled-work.ts
- it-specialist.ts
- stopped-record.ts
- command
- accessibility-sources.ts
- OfficeSnapshot
- pr-observation-graphql.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- retry-entry.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- cms-handoff/capture.ts
- run.ts
- telemetry.ts
- vendor-issue.ts
- assignment-poll.ts
- Coordinator
- command.ts
- follow-up-alerts.ts
- Store
- assign-unowned-issue.ts
- call-scope.ts
- ref_node_util
- repair-activation.ts
- activeEffectId
- deploy-plan.ts
- sanitize
- assignments.ts
- scheduled-captures.ts
- record-trigger.ts
- backlog-status.ts
- handoff-admission.ts
- record-trigger.ts
- weekly-rollup.ts
- officeTime
- sign-in-unpark.ts
- maintenance/maintenance.ts
- jiraBinding
- projects.ts
- github-check-selection.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- publish-pr.ts
- coordination.ts
- backup-stores.ts
- qa/assignment.ts
- own-work.ts
- blocker-followups.ts
- controller-runtime.ts
- run-accounting.ts
- covered-alert/observe.ts
- daily-cto.ts
- scheduler.ts
- index.tsx
- indeterminate
- .save
- common.cjs
- .getEffect
- task-briefing.ts
- merge-wiki-sync.cjs
- GitHubDelivery
- time-scope.ts
- QuestionStepper.tsx
- observe-github-merges.ts
- identity-runtime.ts
- linked-pickup.ts
- recover-it-handoff.ts
- credential-spans.ts
- retrospective-subject.ts
- coordination-pump.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- app-config.ts
- HistoryBudget
- session-bridge.ts
- state-parts.ts
- routing.cjs
- offices.ts
- knowledge.ts
- vendor-issue-operator.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- stage-result-schema.ts
- transition-readback.ts
- bareSpans
- json-layers.ts
- ref_node_path
- cost-ledger.ts
- poll-timings.ts
- github-backlog.ts
- session-bridge.ts
- harness-baseline.ts
- write-inventory.ts
- proof-comment-qualification.ts
- notifications.ts
- applyCorrection
- resume-control.ts
- currentAssignment
- preflight-pr-read.ts
- github-readiness.ts
- pre-push-boundary.ts
- session-context-file.ts
- workKey
- source-scan-archive.ts
- quota-writer-attribution.ts
- session-scope.ts
- change-scope.ts
- recorded-gh-command.ts
- SoundPlayer
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- checkout-status.ts
- pr-body.ts
- conflict-refresh-budget.ts
- compare-handoffs.ts
- release-unpark.ts
- source-comparison-packet.ts
- pre-tool-command-inventory.ts
- ref_node_child_process
- MaintenanceRun
- process.ts
- repair-publisher.ts
- RecoveryReadEvidence
- codex-rollout.ts
- claude-session-inventory.ts
- incident-command.ts
- repoRoot
- owned-artifact.ts
- reconcile-merges.cjs
- ITFollowUps.tsx
- refresh-issue-state.cjs
- restoreInPlace
- bare-value.ts
- released.ts
- admit-improvement.ts
- contract.ts
- holdReason
- evidence-text.ts
- accept-stage-result.ts
- wait-idle.ts
- redact-evidence.ts
- run-evidence.ts
- retire-backlogged.ts
- postProofComment
- packed-consumer-pnpm.ts
- validate_pr_body.cjs
- unsent-time.ts
- command-registry.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- install-service.mjs
- marker-correction.ts
- ticket-evidence.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-coverage.ts
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 676 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 191 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 139 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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

## Communities (207 total, 11 thin omitted)

### Community 0 - "scheduled-features.ts"
Cohesion: 0.36
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+7 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (74): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), diagnosticContext(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure() (+66 more)

### Community 2 - "digest"
Cohesion: 0.06
Nodes (91): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), isAttestedMetadataFinding(), retainsMetadataAdvisories() (+83 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.06
Nodes (87): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+79 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.09
Nodes (30): ModelRoute, effort, pin, policy, provider, RepairPolicy, RepairRoute, repairRoutes() (+22 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.09
Nodes (49): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+41 more)

### Community 6 - "report-evidence.ts"
Cohesion: 0.26
Nodes (15): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+7 more)

### Community 7 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (74): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+66 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (116): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+108 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (38): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+30 more)

### Community 10 - "github-delivery.ts"
Cohesion: 0.05
Nodes (64): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+56 more)

### Community 11 - "ref_react"
Cohesion: 0.06
Nodes (67): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+59 more)

### Community 12 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (76): citationFault(), CitationSchema, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+68 more)

### Community 13 - "intent.ts"
Cohesion: 0.07
Nodes (48): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+40 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.08
Nodes (78): assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+70 more)

### Community 15 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, outcome(), run() (+12 more)

### Community 16 - "App.tsx"
Cohesion: 0.03
Nodes (71): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, Context, keyOf() (+63 more)

### Community 17 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (60): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+52 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.12
Nodes (59): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+51 more)

### Community 19 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+2 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (25): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+17 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (46): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+38 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+58 more)

### Community 23 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (19): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+11 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (51): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+43 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (95): assertDeliveryMayMutate(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+87 more)

### Community 26 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (33): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+25 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (53): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+45 more)

### Community 28 - "features.ts"
Cohesion: 0.05
Nodes (107): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertFeatureDependencyOrder() (+99 more)

### Community 29 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 30 - "security.ts"
Cohesion: 0.03
Nodes (91): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, close(), config, itSpecialist (+83 more)

### Community 31 - "deploy.ts"
Cohesion: 0.08
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+55 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+52 more)

### Community 33 - "shared.ts"
Cohesion: 0.03
Nodes (143): LEGACY_LIMIT, quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), requireAssignedCandidate() (+135 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+41 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (50): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), Ownership, ownershipContext, refreshDeliveryOwnership() (+42 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.12
Nodes (23): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+15 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "command"
Cohesion: 0.03
Nodes (63): [id, job, ...extra], project, FeatureReviewRunner, FeatureWorkflow, withGitHubOperation(), withGitHubSource(), GitHubMonitor, issueBoardValue() (+55 more)

### Community 39 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (81): original(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+73 more)

### Community 40 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (41): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, knowledgeOutbox(), archiveByMonth(), archiveHistory(), archiveMonth() (+33 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (65): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+57 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.07
Nodes (67): originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+59 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (88): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+80 more)

### Community 44 - "retry-entry.ts"
Cohesion: 0.13
Nodes (29): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+21 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (18): GitHubOperations, closeNativeRefresh(), fingerprint(), captureEvidence, CmsHandoffObservation, instant, observation, positive (+10 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (46): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+38 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.10
Nodes (25): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+17 more)

### Community 50 - "vendor-issue.ts"
Cohesion: 0.10
Nodes (26): PublicationReceipt, GitHubIssuePublisher, number(), same(), closingPull(), unrelatedStoppedNightly(), cmsOwns(), maintenanceIntakeOwner() (+18 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.10
Nodes (30): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, SettleInputs, settleStoppedReviews() (+22 more)

### Community 53 - "command.ts"
Cohesion: 0.10
Nodes (35): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+27 more)

### Community 54 - "follow-up-alerts.ts"
Cohesion: 0.21
Nodes (13): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+5 more)

### Community 55 - "Store"
Cohesion: 0.05
Nodes (85): ConversationRetry, Execute, trackingIdentity(), coveredIssueReadback(), closure(), comment(), readBackOrThrow(), retryRead() (+77 more)

### Community 56 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (28): boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+20 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.04
Nodes (81): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+73 more)

### Community 58 - "ref_node_util"
Cohesion: 0.06
Nodes (57): ctoInputIdentityMatches(), ctoInputRecovered(), readWriterReceipts(), read(), actionInventory(), NativeAction, passiveEvents, passiveItems (+49 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.12
Nodes (41): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held() (+33 more)

### Community 60 - "activeEffectId"
Cohesion: 0.08
Nodes (77): recheckBasePreflight(), hasLaneEffect(), readBackLegacyLane(), Route, Lane, laneName(), MOVABLE, movableLane() (+69 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.07
Nodes (58): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+50 more)

### Community 62 - "sanitize"
Cohesion: 0.13
Nodes (25): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+17 more)

### Community 63 - "assignments.ts"
Cohesion: 0.11
Nodes (25): assignmentKnowledge(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+17 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (65): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals (+57 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (33): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+25 more)

### Community 66 - "backlog-status.ts"
Cohesion: 0.19
Nodes (12): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), Field, Option, Project, accessibilitySources(), dailyCheckpointRoute() (+4 more)

### Community 67 - "handoff-admission.ts"
Cohesion: 0.11
Nodes (30): actionKey(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing(), Execution (+22 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (40): bindLegacyRetries(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+32 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (29): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+21 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (159): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+151 more)

### Community 71 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): qualify(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+30 more)

### Community 73 - "jiraBinding"
Cohesion: 0.10
Nodes (17): FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assignment, contentSchema(), JiraIssuePublisher (+9 more)

### Community 74 - "projects.ts"
Cohesion: 0.07
Nodes (54): assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+46 more)

### Community 75 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (71): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+63 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+31 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.13
Nodes (35): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+27 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.07
Nodes (49): twgProfile(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+41 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.08
Nodes (48): CARD_STATUS_QUERY, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessControl, withHarnessWork(), runHarnessStage() (+40 more)

### Community 80 - "coordination.ts"
Cohesion: 0.10
Nodes (25): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+17 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 82 - "qa/assignment.ts"
Cohesion: 0.23
Nodes (7): officePreviewGuidance, BROWSER_ATTACH_RULE, LATER_STAGE_GATES, BROWSER_QA_LIMIT_MS, qaTimeLimit(), REPAIR_LIMIT_MS, stageTimeLimit()

### Community 83 - "own-work.ts"
Cohesion: 0.16
Nodes (19): nextAttemptAt(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld (+11 more)

### Community 84 - "blocker-followups.ts"
Cohesion: 0.19
Nodes (25): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+17 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+7 more)

### Community 86 - "run-accounting.ts"
Cohesion: 0.12
Nodes (26): BoundedRead, done(), readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting() (+18 more)

### Community 87 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (58): notOwned(), OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal() (+50 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.07
Nodes (24): stageRole(), Clock, systemClock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler (+16 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (77): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+69 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - ".save"
Cohesion: 0.06
Nodes (76): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+68 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - ".getEffect"
Cohesion: 0.07
Nodes (59): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+51 more)

### Community 95 - "task-briefing.ts"
Cohesion: 0.15
Nodes (17): LessonBrainAudit, LessonBrainOverlap, LessonSelection, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), boundEvidence() (+9 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "GitHubDelivery"
Cohesion: 0.04
Nodes (58): reconcileConversation(), recoverCTOInput(), resumeLinkedDelivery(), savePickup(), GitHubDelivery, queueAttestedMetadataReview(), verifyOriginalLead(), Assessment (+50 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.12
Nodes (29): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRound, FeatureRoundAuthor, OutboxQuestionRound(), send() (+21 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (67): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+59 more)

### Community 103 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 105 - "retrospective-subject.ts"
Cohesion: 0.16
Nodes (17): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+9 more)

### Community 106 - "coordination-pump.ts"
Cohesion: 0.11
Nodes (35): reconcileNoticeConfirmations(), admitQueuedReview(), reviewAdmission(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites() (+27 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.07
Nodes (27): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry (+19 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "offices.ts"
Cohesion: 0.05
Nodes (25): project, [projectId, jobId, ...extra], QuestionNotifications, GitHubCalls, LANES, leadershipContext(), knowledgeEntries(), knowledgeOfficeState() (+17 more)

### Community 115 - "knowledge.ts"
Cohesion: 0.11
Nodes (21): BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema (+13 more)

### Community 116 - "vendor-issue-operator.ts"
Cohesion: 0.21
Nodes (15): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (39): guidanceExcerpt(), digest(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonText(), MAINTENANCE (+31 more)

### Community 120 - "original-git.ts"
Cohesion: 0.10
Nodes (49): readQuotaCandidate(), Classification, ClassifyInput, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption() (+41 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.12
Nodes (27): configureNotices(), noticeState(), retryRecipientLookup(), normalizeStatement(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson() (+19 more)

### Community 123 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (26): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 124 - "transition-readback.ts"
Cohesion: 0.10
Nodes (32): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+24 more)

### Community 125 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 126 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 127 - "ref_node_path"
Cohesion: 0.06
Nodes (55): removeAdoptedClone(), suppliedInstructionsReference(), pushArguments(), Candidate, recordedPush(), readRejection(), rejectedDraftPushes(), settledPushBoundary() (+47 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "github-backlog.ts"
Cohesion: 0.48
Nodes (6): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard, TriageSettings

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "write-inventory.ts"
Cohesion: 0.13
Nodes (13): boardAction(), InventoryEntry, Publisher, worker(), WRITE_INVENTORY, MUTATIONS, WriteMutation, adapters (+5 more)

### Community 134 - "proof-comment-qualification.ts"
Cohesion: 0.20
Nodes (13): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), AppTrialResult, nextStep() (+5 more)

### Community 135 - "notifications.ts"
Cohesion: 0.05
Nodes (51): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), finishLegacyItReadback(), clamp(), LIMITS (+43 more)

### Community 136 - "applyCorrection"
Cohesion: 0.30
Nodes (12): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+4 more)

### Community 137 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 138 - "currentAssignment"
Cohesion: 0.06
Nodes (60): DeliveryAuthorityInput, needsReconciliation(), accountQuotaWait(), assertUnpublishedEffects(), resumeReviewedMerge(), refreshMergeReview(), deliveryEffectsSettled(), guard() (+52 more)

### Community 139 - "preflight-pr-read.ts"
Cohesion: 0.18
Nodes (16): az(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead, nativeRead(), preflightPRs() (+8 more)

### Community 140 - "github-readiness.ts"
Cohesion: 0.06
Nodes (84): accountedWrite(), publishedHead(), sha(), CommentIntent, botAccount(), LABEL, readBotClosure(), retirable() (+76 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 143 - "workKey"
Cohesion: 0.06
Nodes (86): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+78 more)

### Community 144 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+13 more)

### Community 145 - "quota-writer-attribution.ts"
Cohesion: 0.20
Nodes (14): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "change-scope.ts"
Cohesion: 0.30
Nodes (12): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+4 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 153 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 154 - "pr-body.ts"
Cohesion: 0.30
Nodes (10): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+2 more)

### Community 155 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "release-unpark.ts"
Cohesion: 0.24
Nodes (10): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, unparkReleasedWaits(), compare(), highestStableAtLeast(), parts() (+2 more)

### Community 158 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 159 - "pre-tool-command-inventory.ts"
Cohesion: 0.20
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+6 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "MaintenanceRun"
Cohesion: 0.07
Nodes (53): ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId (+45 more)

### Community 162 - "process.ts"
Cohesion: 0.05
Nodes (49): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), Execute, installDependencies() (+41 more)

### Community 163 - "repair-publisher.ts"
Cohesion: 0.23
Nodes (7): RepairAction, repairAction(), Bot, Access, repairPublisher(), RepairTransport, Request

### Community 165 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "owned-artifact.ts"
Cohesion: 0.03
Nodes (110): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, retainedCheckLog() (+102 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ITFollowUps.tsx"
Cohesion: 0.24
Nodes (10): OwnerStepItem, ownerStepItems(), signIn(), OwnerSteps, OutboxOwnerSteps(), itFollowUpView(), sessionVisibilityCopy(), date() (+2 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 175 - "released.ts"
Cohesion: 0.60
Nodes (4): pilotReleaseAtOrAfter(), pilotReleasedAt(), RELEASE_RECEIPT, verifiedReleases()

### Community 176 - "admit-improvement.ts"
Cohesion: 0.10
Nodes (31): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), improvementEligible(), curateLesson(), Curation (+23 more)

### Community 177 - "contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 178 - "holdReason"
Cohesion: 0.04
Nodes (136): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+128 more)

### Community 179 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 180 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (82): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+74 more)

### Community 181 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 182 - "redact-evidence.ts"
Cohesion: 0.13
Nodes (18): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+10 more)

### Community 183 - "run-evidence.ts"
Cohesion: 0.67
Nodes (3): comparable(), EvidenceOutcome, recordRunEvidence()

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (25): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+17 more)

### Community 185 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "unsent-time.ts"
Cohesion: 0.11
Nodes (26): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, settlementPending(), superseded(), ticketUnresolved(), Ledger, Read (+18 more)

### Community 189 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (47): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, assertCorrectionCheckout() (+39 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 212 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 217 - "agents.ts"
Cohesion: 0.03
Nodes (108): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+100 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-features.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `judge-resumes.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `github-delivery.ts`, `intent.ts`, `decide-review.ts`, `github-workflows.ts`, `ref_node_crypto`, `dependabot-tracker-timeline.ts`, `investigations/ledger.ts`, `stopped-record.ts`, `knowledge/routes.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `features.ts`, `security.ts`, `deploy.ts`, `shared.ts`, `scheduled-work.ts`, `it-specialist.ts`, `command`, `accessibility-sources.ts`, `OfficeSnapshot`, `pr-observation-graphql.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `retry-entry.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `run.ts`, `vendor-issue.ts`, `assignment-poll.ts`, `command.ts`, `assign-unowned-issue.ts`, `ref_node_util`, `repair-activation.ts`, `activeEffectId`, `sanitize`, `assignments.ts`, `scheduled-captures.ts`, `backlog-status.ts`, `handoff-admission.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `sign-in-unpark.ts`, `maintenance/maintenance.ts`, `jiraBinding`, `trial-comment.ts`, `jira-time.ts`, `publish-pr.ts`, `coordination.ts`, `own-work.ts`, `blocker-followups.ts`, `controller-runtime.ts`, `run-accounting.ts`, `covered-alert/observe.ts`, `daily-cto.ts`, `scheduler.ts`, `indeterminate`, `.save`, `.getEffect`, `task-briefing.ts`, `GitHubDelivery`, `time-scope.ts`, `observe-github-merges.ts`, `identity-runtime.ts`, `linked-pickup.ts`, `recover-it-handoff.ts`, `retrospective-subject.ts`, `coordination-pump.ts`, `session-bridge.ts`, `state-parts.ts`, `offices.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `http/commands.ts`, `transition-readback.ts`, `ref_node_path`, `cost-ledger.ts`, `github-backlog.ts`, `session-bridge.ts`, `proof-comment-qualification.ts`, `notifications.ts`, `currentAssignment`, `preflight-pr-read.ts`, `github-readiness.ts`, `workKey`, `pr-body.ts`, `release-unpark.ts`, `source-comparison-packet.ts`, `MaintenanceRun`, `process.ts`, `repair-publisher.ts`, `owned-artifact.ts`, `admit-improvement.ts`, `holdReason`, `accept-stage-result.ts`, `run-evidence.ts`, `retire-backlogged.ts`, `unsent-time.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0392156862745098 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `notifications.ts`, `OfficeSnapshot`, `github-delivery.ts`, `currentAssignment`, `github-readiness.ts`, `decide-review.ts`, `workKey`, `App.tsx`, `ref_node_crypto`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `pr-body.ts`, `conflict-refresh-budget.ts`, `conversations/conversations.ts`, `release-unpark.ts`, `scheduled-work.ts`, `it-specialist.ts`, `OfficeSnapshot`, `owned-artifact.ts`, `ticket-stage-runner.ts`, `retry-entry.ts`, `holdReason`, `accept-stage-result.ts`, `Store`, `retire-backlogged.ts`, `call-scope.ts`, `ref_node_util`, `activeEffectId`, `record-trigger.ts`, `marker-correction.ts`, `sign-in-unpark.ts`, `officeTime`, `github-check-selection.ts`, `recovery-read-scope.ts`, `publish-pr.ts`, `covered-alert/observe.ts`, `scheduler.ts`, `.getEffect`, `GitHubDelivery`, `observe-github-merges.ts`, `linked-pickup.ts`, `retrospective-subject.ts`, `coordination-pump.ts`, `original-git.ts`, `ref_node_path`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.06447534766118837 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `worker-runtime.ts`, `board-preflight.ts`, `session-bridge.ts`, `notifications.ts`, `judge-resumes.ts`, `resume-control.ts`, `github-delivery.ts`, `currentAssignment`, `github-readiness.ts`, `incidents/routes.ts`, `intent.ts`, `workKey`, `source-scan-archive.ts`, `change-scope.ts`, `knowledge/routes.ts`, `pr-body.ts`, `features.ts`, `service-health.ts`, `security.ts`, `pre-tool-command-inventory.ts`, `deploy.ts`, `MaintenanceRun`, `process.ts`, `scheduled-work.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `retry-entry.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `holdReason`, `vendor-issue.ts`, `accept-stage-result.ts`, `Store`, `retire-backlogged.ts`, `assign-unowned-issue.ts`, `call-scope.ts`, `activeEffectId`, `deploy-plan.ts`, `unsent-time.ts`, `command-registry.ts`, `weekly-rollup.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `jiraBinding`, `jira-time.ts`, `publish-pr.ts`, `coordination.ts`, `controller-runtime.ts`, `agents.ts`, `scheduler.ts`, `.save`, `.getEffect`, `GitHubDelivery`, `identity-runtime.ts`, `session-bridge.ts`, `original-git.ts`, `http/commands.ts`, `transition-readback.ts`, `ref_node_path`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06361556064073226 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08780487804878048 - nodes in this community are weakly interconnected._