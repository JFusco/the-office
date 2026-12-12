# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1801 files · ~801,607 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9944 nodes · 45769 edges · 216 communities (207 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1426 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `81a17b48`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- config.ts
- worker-runtime.ts
- metadata-admission.ts
- board-preflight.ts
- repair-selection.ts
- covered-alert/observe.ts
- report-evidence.ts
- ownedPath
- OfficeSnapshot
- run-retrospective.ts
- bound-writer.ts
- MapView.tsx
- incidents/routes.ts
- intent.ts
- decide-review.ts
- assignments.ts
- App.tsx
- DrawerTopic.tsx
- resume-arrivals.ts
- judge-resumes.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- Store
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- team-conversation-pump.ts
- features.ts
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
- ITDeskBlockers.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- Ticket
- bot-redo/ledger.ts
- project-policy.ts
- deploy-command.ts
- cms-handoff/capture.ts
- trial-proof.ts
- telemetry.ts
- accessibility-sources.ts
- coordination.ts
- time-scope.ts
- trial-checkpoint.ts
- MaintenanceRun
- shared.ts
- notifications.ts
- features/commands.ts
- process.ts
- repair-activation.ts
- .getEffect
- deploy-plan.ts
- verify-retirement.ts
- redactEvidence
- scheduled-captures.ts
- Role
- retrospective-subject.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- closeout-recovery.ts
- maintenance/maintenance.ts
- conversations/conversations.ts
- projects.ts
- RepairAction
- call-scope.ts
- trial-comment.ts
- jira-time.ts
- publish-pr.ts
- brain-maintenance.ts
- backup-stores.ts
- follow-production.ts
- read-only-stop.ts
- trial-provider.ts
- review-dependencies.ts
- record-trigger.ts
- engine.ts
- daily-cto.ts
- offices.ts
- index.tsx
- classify-marked-commits.ts
- .emit
- common.cjs
- write-boundary.ts
- worker-result.ts
- merge-wiki-sync.cjs
- source-scan-archive.ts
- continue-unsealed-qa.ts
- .transaction
- observe-github-merges.ts
- scope-repair-resume.ts
- assignment-poll.ts
- QuestionStepper.tsx
- security.ts
- installation-token.ts
- ref_node_path
- backup-stores.ts
- audit-plan-candidates.cjs
- jira-stage.ts
- rate-limit-samples.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- github-check-selection.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- indeterminate
- archive-plan.cjs
- http/commands.ts
- vendor-issue.ts
- github-readiness.ts
- recover-it-handoff.ts
- GitHubIssuePublisher
- requests.ts
- cost-ledger.ts
- poll-timings.ts
- Coordinator
- session-bridge.ts
- harness-baseline.ts
- RecoveryReadEvidence
- unsent-time.ts
- readiness/failed-check-diagnosis.ts
- prompts/conversations.ts
- GitHubOperations
- request.ts
- sanitizeObject
- pr-conversation-comment.ts
- pre-push-boundary.ts
- session-context-file.ts
- workKey
- weekly-rollup.ts
- control-store.ts
- session-scope.ts
- run.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- Conversation.tsx
- audit.ts
- vendor-issue-operator.ts
- compare-handoffs.ts
- contract.ts
- app-config.ts
- ref_zod
- publish-refresh.cjs
- pre-tool-vendor-readback.ts
- spawn-command.ts
- resume-control.ts
- recovery-read-scope.ts
- dates.cjs
- claude-session-inventory.ts
- original-evidence.ts
- serve-graph.cjs
- call-ledger.ts
- reconcile-merges.cjs
- github.ts
- repoRoot
- restoreInPlace
- evidence-packet.ts
- record-quota-writer-settings.ts
- admit-improvement.ts
- digest
- artifact
- OfficeProject
- TicketJob
- LiveSession
- checkout-status.ts
- OfficeConfigView.tsx
- retire-backlogged.ts
- connectWith
- transport.ts
- validate_pr_body.cjs
- OfficeSnapshot
- JiraIssuePublisher
- excerpts.ts
- write-credential-scope.ts
- extract-worker.mjs
- qa-case/selection.ts
- ref_node_child_process
- jira-attempts.ts
- DeploymentFence
- unblock-brief.ts
- marker-correction.ts
- ticket-evidence.ts
- delivery-ownership.ts
- CommandRegistry
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- evidence-text.ts
- Execute
- publication.ts
- session-snapshot-cleanup.ts
- agents.ts
- highestStableAtLeast

## God Nodes (most connected - your core abstractions)
1. `Store` - 689 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 197 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 141 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (216 total, 9 thin omitted)

### Community 0 - "config.ts"
Cohesion: 0.21
Nodes (19): discoveryPrompt(), planPrompt(), automaticIntakeWait(), classifyFeatureFailure(), automaticEnabled(), automaticFeature(), FeaturePlanningConfig, POLICY_VERSION (+11 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (32): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope(), resolveModelRoute() (+24 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (101): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+93 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.06
Nodes (87): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+79 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (41): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), effort (+33 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (65): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+57 more)

### Community 6 - "report-evidence.ts"
Cohesion: 0.13
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+17 more)

### Community 7 - "ownedPath"
Cohesion: 0.06
Nodes (84): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+76 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (94): clockOptions, day, Instant, milliseconds, minutes, seconds, TicketProgress, WriterRecoveryView (+86 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (46): BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+38 more)

### Community 10 - "bound-writer.ts"
Cohesion: 0.09
Nodes (30): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey() (+22 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (58): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+50 more)

### Community 12 - "incidents/routes.ts"
Cohesion: 0.09
Nodes (37): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+29 more)

### Community 13 - "intent.ts"
Cohesion: 0.12
Nodes (28): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+20 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (105): readBoundRecovery(), acceptConflictRepair(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), nextJobStage(), recordJobApproach(), reviewInstructions(), deliveryTask() (+97 more)

### Community 15 - "assignments.ts"
Cohesion: 0.08
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+17 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (61): keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), lessonsView(), App(), BrainWorkspace (+53 more)

### Community 17 - "DrawerTopic.tsx"
Cohesion: 0.06
Nodes (56): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+48 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (58): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+50 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (44): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered, COVERING (+36 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (23): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+15 more)

### Community 21 - "work.ts"
Cohesion: 0.05
Nodes (51): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+43 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (57): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+49 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.10
Nodes (32): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), repairSubject(), authorizeRepair() (+24 more)

### Community 24 - "Store"
Cohesion: 0.04
Nodes (108): currentOutbox(), ConversationRetry, ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads() (+100 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (81): laneName(), movableLane(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark() (+73 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (48): TelemetryReport, LiveAnchor, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text() (+40 more)

### Community 27 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (36): assertConversationReadback(), finishSupersededReadback(), pump(), githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+28 more)

### Community 28 - "features.ts"
Cohesion: 0.06
Nodes (65): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+57 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+17 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (58): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+50 more)

### Community 31 - "deploy.ts"
Cohesion: 0.08
Nodes (62): Body, DeploymentFenceState, fenceTokenDigest(), checkRepairTarget(), abandon(), advance(), controllerOf(), DeployContext (+54 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (56): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+48 more)

### Community 33 - "sanitize"
Cohesion: 0.21
Nodes (14): finishLegacyItReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery() (+6 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (57): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck (+49 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (39): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), gateFeatureWork() (+31 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.10
Nodes (33): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld() (+25 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+33 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (56): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+48 more)

### Community 40 - "ITDeskBlockers.tsx"
Cohesion: 0.23
Nodes (13): assignmentDiagnostics(), diagnosticContext(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps() (+5 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): project, [projectId, jobId, ...extra], privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+56 more)

### Community 43 - "Ticket"
Cohesion: 0.05
Nodes (93): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+85 more)

### Community 44 - "bot-redo/ledger.ts"
Cohesion: 0.26
Nodes (14): MISSING_NATIVE_LINK, assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor() (+6 more)

### Community 45 - "project-policy.ts"
Cohesion: 0.09
Nodes (37): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+29 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.06
Nodes (64): StoreDatabase, health, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin, Pin (+56 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.10
Nodes (46): KeychainKeySource, Execute, keychainKeySource(), checkpointRoutes, fetchTransport(), canonicalDigest(), changeDigest(), appTrial() (+38 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+21 more)

### Community 50 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (21): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+13 more)

### Community 51 - "coordination.ts"
Cohesion: 0.06
Nodes (71): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+63 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.13
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 53 - "trial-checkpoint.ts"
Cohesion: 0.08
Nodes (46): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+38 more)

### Community 54 - "MaintenanceRun"
Cohesion: 0.09
Nodes (33): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+25 more)

### Community 55 - "shared.ts"
Cohesion: 0.04
Nodes (117): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal() (+109 more)

### Community 56 - "notifications.ts"
Cohesion: 0.08
Nodes (31): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+23 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.19
Nodes (18): commandFeature(), reviewQuestions(), harnessQuestion(), recoveryPreconditions(), normalizeRound(), pendingQuestions(), canReleaseOrdinary(), offerOrdinaryRelease() (+10 more)

### Community 58 - "process.ts"
Cohesion: 0.05
Nodes (54): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+46 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.13
Nodes (37): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+29 more)

### Community 60 - ".getEffect"
Cohesion: 0.04
Nodes (160): recheckBasePreflight(), Lane, MOVABLE, resolveLane(), cardFieldValuesFrom(), cardsAtStatus(), cardStatus(), cardStatusFrom() (+152 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+34 more)

### Community 62 - "verify-retirement.ts"
Cohesion: 0.28
Nodes (14): coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers() (+6 more)

### Community 63 - "redactEvidence"
Cohesion: 0.10
Nodes (43): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+35 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), assertEnrollable(), currentApproval(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+49 more)

### Community 65 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 66 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (51): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), currentTerminalCandidates(), LEARNING_BASELINES (+43 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+46 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.09
Nodes (43): BoundedRead, readBoundedNoFollow(), attributedThread(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+35 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (112): officeDate(), officeTime(), SendMessage, FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date() (+104 more)

### Community 71 - "closeout-recovery.ts"
Cohesion: 0.10
Nodes (47): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+39 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (28): ApproachSchema, maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+20 more)

### Community 73 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (26): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+18 more)

### Community 74 - "projects.ts"
Cohesion: 0.07
Nodes (46): [id, job, ...extra], project, azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, LEGACY_JIRA_CONNECTION (+38 more)

### Community 75 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 76 - "call-scope.ts"
Cohesion: 0.09
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (50): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, conversationUrl() (+42 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.10
Nodes (34): CARD_STATUS_QUERY, retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+26 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.14
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "follow-production.ts"
Cohesion: 0.15
Nodes (22): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+14 more)

### Community 83 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.15
Nodes (35): positive(), repo, requireProof(), sha(), TrialGitHub, web, beforeIssue(), createIssue() (+27 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (55): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest (+47 more)

### Community 86 - "record-trigger.ts"
Cohesion: 0.12
Nodes (38): isBlocking(), learningDigest(), improvementIntakeGate(), captureLearning(), recordLearningOpportunity(), expireLearningPackets(), packetReferences(), maintenanceStopKey() (+30 more)

### Community 87 - "engine.ts"
Cohesion: 0.07
Nodes (13): ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+5 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 89 - "offices.ts"
Cohesion: 0.07
Nodes (28): reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock, DELIVERY_CONCURRENCY, OfficeCapacity (+20 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (78): lessonDecisionState(), OutboxLessonDecision(), LinkedFeatures(), LearningCoverage(), lessonIssueFeedback(), Evidence(), LessonCard(), LessonShape() (+70 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 92 - ".emit"
Cohesion: 0.07
Nodes (76): retryCaseLaneReadback(), enqueueCaseReadback(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake (+68 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.07
Nodes (57): GitHubAppConfig, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, bindCheckpointPublisher(), checkpointPublisher() (+49 more)

### Community 95 - "worker-result.ts"
Cohesion: 0.09
Nodes (38): readWriterReceipts(), read(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes() (+30 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (16): CaptureRecipient, maximumSealedCapture, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, assertCurrentSourceAcceptance() (+8 more)

### Community 98 - "continue-unsealed-qa.ts"
Cohesion: 0.13
Nodes (25): itChatPrompt(), featureGate(), predecessorComplete(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead() (+17 more)

### Community 99 - ".transaction"
Cohesion: 0.14
Nodes (20): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 101 - "scope-repair-resume.ts"
Cohesion: 0.29
Nodes (14): Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership (+6 more)

### Community 102 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (152): refreshBacklogPromotionOutbox(), retryCandidateCleanup(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+144 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.14
Nodes (23): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), authors, FeatureConversation(), draftKey(), readDraft() (+15 more)

### Community 104 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 105 - "installation-token.ts"
Cohesion: 0.17
Nodes (14): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, normalized() (+6 more)

### Community 106 - "ref_node_path"
Cohesion: 0.06
Nodes (45): ctoInputIdentityMatches(), ctoInputRecovered(), quotaProposal(), Candidate, recordedPush(), readRejection(), settledPushBoundary(), closeoutRequestResolved() (+37 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "jira-stage.ts"
Cohesion: 0.05
Nodes (76): jiraChatPrompt(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+68 more)

### Community 110 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (14): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+6 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (25): snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+17 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, InFlightOperations, recoveryReadProject(), deliveryTeamQueue(), Offices

### Community 115 - "knowledge.ts"
Cohesion: 0.09
Nodes (25): curateLesson(), Curation, CurationAction, mergeEvidence(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+17 more)

### Community 116 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+19 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (42): digest(), officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+34 more)

### Community 120 - "indeterminate"
Cohesion: 0.10
Nodes (57): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+49 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.11
Nodes (26): configureNotices(), requeueWaitedImplement(), normalizeStatement(), declineLessonIssue(), reactivateLesson(), retireLesson(), decideOfficeProposal(), mirrorOfficeKnowledge() (+18 more)

### Community 123 - "vendor-issue.ts"
Cohesion: 0.15
Nodes (21): closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+13 more)

### Community 124 - "github-readiness.ts"
Cohesion: 0.25
Nodes (16): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), merge() (+8 more)

### Community 125 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 126 - "GitHubIssuePublisher"
Cohesion: 0.17
Nodes (11): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), Issue, readVendorIssueCreator(), SavedCreate (+3 more)

### Community 127 - "requests.ts"
Cohesion: 0.08
Nodes (33): DeliveryAuthorityInput, savedActivationFailure(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact() (+25 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (22): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+14 more)

### Community 136 - "prompts/conversations.ts"
Cohesion: 0.12
Nodes (19): ctoChatPrompt(), READABLE_REPLY, defaultPickupStatus(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+11 more)

### Community 137 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 138 - "request.ts"
Cohesion: 0.15
Nodes (31): RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo(), awaitOutcome(), BOT_LOGIN (+23 more)

### Community 139 - "sanitizeObject"
Cohesion: 0.13
Nodes (29): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+21 more)

### Community 140 - "pr-conversation-comment.ts"
Cohesion: 0.29
Nodes (10): REBASE, rebaseArgs(), rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl() (+2 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "workKey"
Cohesion: 0.05
Nodes (65): namedRepairIds(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+57 more)

### Community 144 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 145 - "control-store.ts"
Cohesion: 0.19
Nodes (8): DATA, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "run.ts"
Cohesion: 0.14
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult (+16 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 153 - "Conversation.tsx"
Cohesion: 0.22
Nodes (12): ChatMarkdown(), Conversation(), ConversationDraft, handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus(), SlackDeliveryCard() (+4 more)

### Community 154 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 155 - "vendor-issue-operator.ts"
Cohesion: 0.21
Nodes (15): hasMarker(), IncompleteIssueInventory, invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "contract.ts"
Cohesion: 0.24
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 158 - "app-config.ts"
Cohesion: 0.11
Nodes (29): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+21 more)

### Community 159 - "ref_zod"
Cohesion: 0.05
Nodes (58): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+50 more)

### Community 160 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (48): Hash, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+40 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+16 more)

### Community 163 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 164 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+33 more)

### Community 165 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "original-evidence.ts"
Cohesion: 0.31
Nodes (9): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap, originalWorkflowEvidence() (+1 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "github.ts"
Cohesion: 0.09
Nodes (30): withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+22 more)

### Community 172 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "evidence-packet.ts"
Cohesion: 0.21
Nodes (11): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+3 more)

### Community 175 - "record-quota-writer-settings.ts"
Cohesion: 0.24
Nodes (6): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), recordQuotaWriterSettings(), RunAccounting

### Community 176 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (61): discoveredAuthor(), writerRefused(), writerSuccessor(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+53 more)

### Community 177 - "digest"
Cohesion: 0.11
Nodes (36): recoverCTOInput(), assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment(), validateSaved(), metadataClaim() (+28 more)

### Community 178 - "artifact"
Cohesion: 0.07
Nodes (75): verifyOriginalLead(), completedPreparation(), allowed, continuationNativeReview(), continuationWorkerProof(), negativeWorker(), assertPostConflictFiles(), assertPostConflictOwnership() (+67 more)

### Community 179 - "OfficeProject"
Cohesion: 0.13
Nodes (27): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), goalEvidencePath() (+19 more)

### Community 180 - "TicketJob"
Cohesion: 0.03
Nodes (208): BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), currentBoundWorker(), readBoundResult(), inspect(), pendingQuotaWriter() (+200 more)

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 183 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (34): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+26 more)

### Community 185 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 186 - "transport.ts"
Cohesion: 0.08
Nodes (40): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+32 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (76): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+68 more)

### Community 189 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 190 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 191 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "qa-case/selection.ts"
Cohesion: 0.33
Nodes (5): laneRefusal, commit, evidence, selection, sha

### Community 194 - "ref_node_child_process"
Cohesion: 0.09
Nodes (20): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+12 more)

### Community 195 - "jira-attempts.ts"
Cohesion: 0.13
Nodes (21): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+13 more)

### Community 196 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 197 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (49): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+41 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+26 more)

### Community 200 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 211 - "Execute"
Cohesion: 0.23
Nodes (6): boundedOutput(), HistoryBudget, coveredIssueReadback(), closure(), comment(), Execute

### Community 212 - "publication.ts"
Cohesion: 0.14
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.05
Nodes (53): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, declaredReviewInputSchema (+45 more)

### Community 221 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `config.ts`, `worker-runtime.ts`, `metadata-admission.ts`, `board-preflight.ts`, `covered-alert/observe.ts`, `ownedPath`, `run-retrospective.ts`, `bound-writer.ts`, `intent.ts`, `decide-review.ts`, `assignments.ts`, `resume-arrivals.ts`, `judge-resumes.ts`, `investigations/ledger.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `features.ts`, `index.ts`, `sanitize`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `provider-observation.ts`, `source-review-evidence.ts`, `ITDeskBlockers.tsx`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `Ticket`, `bot-redo/ledger.ts`, `project-policy.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `trial-proof.ts`, `accessibility-sources.ts`, `coordination.ts`, `time-scope.ts`, `trial-checkpoint.ts`, `MaintenanceRun`, `shared.ts`, `notifications.ts`, `features/commands.ts`, `process.ts`, `repair-activation.ts`, `.getEffect`, `verify-retirement.ts`, `redactEvidence`, `scheduled-captures.ts`, `retrospective-subject.ts`, `blocker-followups.ts`, `run-accounting.ts`, `closeout-recovery.ts`, `maintenance/maintenance.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `follow-production.ts`, `read-only-stop.ts`, `trial-provider.ts`, `record-trigger.ts`, `engine.ts`, `daily-cto.ts`, `offices.ts`, `classify-marked-commits.ts`, `.emit`, `write-boundary.ts`, `worker-result.ts`, `continue-unsealed-qa.ts`, `.transaction`, `observe-github-merges.ts`, `scope-repair-resume.ts`, `assignment-poll.ts`, `ref_node_path`, `jira-stage.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `lesson-selection.ts`, `indeterminate`, `http/commands.ts`, `vendor-issue.ts`, `github-readiness.ts`, `recover-it-handoff.ts`, `GitHubIssuePublisher`, `requests.ts`, `cost-ledger.ts`, `session-bridge.ts`, `unsent-time.ts`, `readiness/failed-check-diagnosis.ts`, `prompts/conversations.ts`, `GitHubOperations`, `request.ts`, `sanitizeObject`, `pr-conversation-comment.ts`, `workKey`, `weekly-rollup.ts`, `control-store.ts`, `run.ts`, `audit.ts`, `ref_zod`, `pre-tool-vendor-readback.ts`, `original-evidence.ts`, `github.ts`, `record-quota-writer-settings.ts`, `admit-improvement.ts`, `digest`, `artifact`, `TicketJob`, `retire-backlogged.ts`, `transport.ts`, `OfficeSnapshot`, `JiraIssuePublisher`, `write-credential-scope.ts`, `qa-case/selection.ts`, `jira-attempts.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `publication.ts`, `agents.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07337526205450734 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `worker-runtime.ts`, `metadata-admission.ts`, `board-preflight.ts`, `covered-alert/observe.ts`, `ownedPath`, `readiness/failed-check-diagnosis.ts`, `OfficeSnapshot`, `request.ts`, `bound-writer.ts`, `decide-review.ts`, `workKey`, `App.tsx`, `resume-arrivals.ts`, `Store`, `metadata-recheck-cards.ts`, `audit.ts`, `team-conversation-pump.ts`, `ref_zod`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `original-evidence.ts`, `ITDeskBlockers.tsx`, `Ticket`, `bot-redo/ledger.ts`, `digest`, `artifact`, `coordination.ts`, `shared.ts`, `retire-backlogged.ts`, `transport.ts`, `.getEffect`, `OfficeSnapshot`, `verify-retirement.ts`, `retrospective-subject.ts`, `marker-correction.ts`, `closeout-recovery.ts`, `officeTime`, `call-scope.ts`, `publish-pr.ts`, `record-trigger.ts`, `offices.ts`, `observe-github-merges.ts`, `scope-repair-resume.ts`, `assignment-poll.ts`, `ref_node_path`, `github-check-selection.ts`, `indeterminate`, `github-readiness.ts`, `requests.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.053304904051172705 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `config.ts`, `cost-ledger.ts`, `worker-runtime.ts`, `board-preflight.ts`, `session-bridge.ts`, `unsent-time.ts`, `ownedPath`, `prompts/conversations.ts`, `GitHubOperations`, `bound-writer.ts`, `sanitizeObject`, `pr-conversation-comment.ts`, `incidents/routes.ts`, `intent.ts`, `assignments.ts`, `weekly-rollup.ts`, `Store`, `features.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `resume-control.ts`, `provider-observation.ts`, `source-review-evidence.ts`, `Ticket`, `github.ts`, `project-policy.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `trial-proof.ts`, `accessibility-sources.ts`, `coordination.ts`, `TicketJob`, `trial-checkpoint.ts`, `MaintenanceRun`, `shared.ts`, `notifications.ts`, `retire-backlogged.ts`, `connectWith`, `.getEffect`, `JiraIssuePublisher`, `deploy-plan.ts`, `redactEvidence`, `jira-attempts.ts`, `closeout-recovery.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `projects.ts`, `CommandRegistry`, `call-scope.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `publication.ts`, `trial-provider.ts`, `engine.ts`, `agents.ts`, `offices.ts`, `.emit`, `write-boundary.ts`, `source-scan-archive.ts`, `continue-unsealed-qa.ts`, `.transaction`, `assignment-poll.ts`, `ref_node_path`, `session-bridge.ts`, `indeterminate`, `http/commands.ts`, `vendor-issue.ts`, `github-readiness.ts`, `GitHubIssuePublisher`, `requests.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06221889055472264 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07088989441930618 - nodes in this community are weakly interconnected._