# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1875 files · ~849,783 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10492 nodes · 48642 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd46a8f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- TicketJob
- store.ts
- repair-selection.ts
- HistoryRefusal
- writer-admission.ts
- workKey
- OfficeSnapshot
- write-boundary.ts
- MapView.tsx
- AssignmentKnowledge.tsx
- github-delivery.ts
- resume-reconciliation.ts
- deliveryInputSha256
- ref_zod
- App.tsx
- backlog-promotion.ts
- resume-arrivals.ts
- resume-control.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- follow-operations.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- features.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- .getEffect
- incidents.ts
- scheduled-work.ts
- currentAssignment
- stopped-record.ts
- github-workflows.ts
- knowledge.ts
- stage-result-schema.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- digest
- OfficeProject
- follow-deploy.ts
- cms-handoff/capture.ts
- trial-proof.ts
- post-conflict-preparation.ts
- highestStableAtLeast
- read-only-stop.ts
- process.ts
- follow-checkpoint.ts
- project-bindings.ts
- restart-writer.ts
- follow-worker.ts
- features/commands.ts
- transition-readback.ts
- repair-activation.ts
- tracking-issue.ts
- display-check.ts
- record-trigger.ts
- quota-writer-attribution.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- .activeClaims
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- pickup-owners.ts
- maintenance/maintenance.ts
- publish-pr.ts
- projects.ts
- publication.ts
- daily-cto.ts
- trial-comment.ts
- .save
- github-check-selection.ts
- failed-native-archive.ts
- backup-stores.ts
- recovery-read-scope.ts
- source-scan-archive.ts
- requireProof
- review-dependencies.ts
- enrollment-gate.ts
- candidate-sandbox.ts
- canonical
- restoreInPlace
- index.tsx
- classify-marked-commits.ts
- park-ticket.ts
- common.cjs
- telemetry.ts
- QuotaRouting
- merge-wiki-sync.cjs
- accept-retrospective.ts
- readRepo
- offices.ts
- observe-github-merges.ts
- pr-observation-shape.ts
- linked-pickup.ts
- QuestionStepper.tsx
- readback-evidence.ts
- validate_wiki_pr_body.cjs
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- assignment-poll.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- shared.ts
- on-merge-sync.cjs
- source-review-evidence.ts
- office-lessons.ts
- indeterminate
- archive-plan.cjs
- .emit
- lesson-selection.ts
- credential-spans.ts
- Conversation.tsx
- github/issue-publication.ts
- local-config.ts
- dependency-bots/adopt.ts
- poll-timings.ts
- pilot-delivery.ts
- session-bridge.ts
- harness-baseline.ts
- production-status.ts
- deployed-fixes.ts
- contracts/failed-check-diagnosis.ts
- goal-reviews.ts
- record-push.ts
- scheduler.ts
- security.ts
- request.ts
- it-specialist.ts
- session-context-file.ts
- github-context.ts
- incidents/routes.ts
- accessibility-sources.ts
- session-scope.ts
- jiraBinding
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- assign-unowned-issue.ts
- telemetry/report.ts
- repoRoot
- audit.ts
- RepairAction
- ref_node_path
- wiki-observation.ts
- candidate-workspace.ts
- ITDeskBlockers.tsx
- ref_node_child_process
- ref_node_util
- contract.ts
- SourceScanArchive
- controller-runtime.ts
- retire-backlogged.ts
- claude-session-inventory.ts
- readBoundedNoFollowSync
- serve-graph.cjs
- bot-redo/ledger.ts
- reconcile-merges.cjs
- maintenance/source-comparison.ts
- repair-routes.ts
- publication-identity.ts
- RecoveryReadEvidence
- release-marker-policy.ts
- admit-improvement.ts
- dependabot-tracker-timeline.ts
- GitHubDelivery
- readiness/failed-check-diagnosis.ts
- bareSpans
- frozen-handoff.ts
- RateLimitSamples
- release-manifest.ts
- json-layers.ts
- intent.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- judge-resumes.ts
- ownedPath
- landed-fix.ts
- call-scope.ts
- extract-worker.mjs
- wait-idle.ts
- dates.cjs
- codex-rollout.ts
- DeploymentFence
- bare-value.ts
- marker-correction.ts
- intake-owner.ts
- repair-session-receipt.ts
- lesson-digest.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- pr-conversation-comment.ts
- detail-html.cjs
- digest
- seeded-office-lessons.ts
- reuse-quality.mjs
- delivery-ownership.ts
- live-reach.ts
- spawn-command.ts
- session-snapshot-cleanup.ts
- QuotaGovernor
- save-report.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 721 edges
2. `TicketJob` - 404 edges
3. `digest()` - 315 edges
4. `command()` - 223 edges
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

## Communities (221 total, 8 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (37): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), pinHistory() (+29 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (46): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), checkedProjectKey() (+38 more)

### Community 2 - "TicketJob"
Cohesion: 0.06
Nodes (107): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+99 more)

### Community 3 - "store.ts"
Cohesion: 0.05
Nodes (88): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), boardOnly() (+80 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.12
Nodes (21): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairRoute, claudeRepairArguments(), accountIsCurrent(), Boundary (+13 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (49): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+41 more)

### Community 6 - "writer-admission.ts"
Cohesion: 0.16
Nodes (29): implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+21 more)

### Community 7 - "workKey"
Cohesion: 0.07
Nodes (63): checkAdoption(), partialLocalCleanupCandidate(), continuationScope(), continuationWorktree(), continuationGuard(), brainImplementationCandidate(), BrainReadback, digest() (+55 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (103): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+95 more)

### Community 9 - "write-boundary.ts"
Cohesion: 0.08
Nodes (43): CommentReceipt, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppTrialResult, appCredential(), GitHubIdentityRuntime (+35 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.04
Nodes (81): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+73 more)

### Community 11 - "AssignmentKnowledge.tsx"
Cohesion: 0.14
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 12 - "github-delivery.ts"
Cohesion: 0.04
Nodes (105): currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+97 more)

### Community 13 - "resume-reconciliation.ts"
Cohesion: 0.15
Nodes (19): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), Attempt, LOCAL_STAGES, needsResumeReconciliation(), REVIEW_STAGES (+11 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (94): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+86 more)

### Community 15 - "ref_zod"
Cohesion: 0.07
Nodes (75): effectId, input, sha256, verifyOriginalLead(), completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration() (+67 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (73): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+65 more)

### Community 17 - "backlog-promotion.ts"
Cohesion: 0.13
Nodes (28): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+20 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (61): DeliveryAuthorityInput, canonical(), DISPLAY_STAGE, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+53 more)

### Community 19 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ActionStores, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (46): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+38 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (44): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+36 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (51): decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF (+43 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.06
Nodes (68): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+60 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+37 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (103): ProjectCard, effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+95 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+30 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (53): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+45 more)

### Community 28 - "features.ts"
Cohesion: 0.06
Nodes (64): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+56 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+17 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (59): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+51 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (88): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure() (+80 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (55): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+47 more)

### Community 33 - ".getEffect"
Cohesion: 0.05
Nodes (47): comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt() (+39 more)

### Community 34 - "incidents.ts"
Cohesion: 0.06
Nodes (74): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse() (+66 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.04
Nodes (106): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+98 more)

### Community 36 - "currentAssignment"
Cohesion: 0.04
Nodes (144): resumeBasePreflightBoard(), readBoundResult(), inspect(), recheckBasePreflight(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+136 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "github-workflows.ts"
Cohesion: 0.16
Nodes (18): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, outcome(), run() (+10 more)

### Community 39 - "knowledge.ts"
Cohesion: 0.06
Nodes (59): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+51 more)

### Community 40 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (40): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+32 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (37): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+29 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): Checkpoint, pending(), project, readCheckpoint(), Observation, backupDependencies(), record(), RecoveryDependency (+55 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (60): waitingStep(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+52 more)

### Community 44 - "digest"
Cohesion: 0.12
Nodes (20): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+12 more)

### Community 45 - "OfficeProject"
Cohesion: 0.07
Nodes (43): IntakeView, cmsHandoffCommand(), blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry() (+35 more)

### Community 46 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (48): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), checkRepairTarget(), health, CONTROLLER_ENTRY (+40 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.15
Nodes (32): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+24 more)

### Community 49 - "post-conflict-preparation.ts"
Cohesion: 0.09
Nodes (53): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+45 more)

### Community 50 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 51 - "read-only-stop.ts"
Cohesion: 0.13
Nodes (27): consecutiveReadOnlyStops(), localReadContractStop(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+19 more)

### Community 52 - "process.ts"
Cohesion: 0.05
Nodes (88): Attempt, PublishedPR, validTicket(), CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy (+80 more)

### Community 53 - "follow-checkpoint.ts"
Cohesion: 0.08
Nodes (49): displayEnabled(), stat(), checkpoint(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive (+41 more)

### Community 54 - "project-bindings.ts"
Cohesion: 0.11
Nodes (20): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, boundedDiagnostics() (+12 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.08
Nodes (46): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+38 more)

### Community 56 - "follow-worker.ts"
Cohesion: 0.11
Nodes (29): displayProposalPrompt(), FollowPolicy, grant, hash, path, settings, accountHeld(), diagnosis (+21 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.15
Nodes (27): commandFeature(), reviewQuestions(), assertEnrollable(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+19 more)

### Community 58 - "transition-readback.ts"
Cohesion: 0.11
Nodes (27): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+19 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.05
Nodes (97): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+89 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.24
Nodes (17): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+9 more)

### Community 61 - "display-check.ts"
Cohesion: 0.05
Nodes (78): ActionFact, ActionFactSchema, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+70 more)

### Community 62 - "record-trigger.ts"
Cohesion: 0.06
Nodes (96): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), improvementIntakeGate() (+88 more)

### Community 63 - "quota-writer-attribution.ts"
Cohesion: 0.11
Nodes (14): quotaProposal(), nativeThread(), QuotaAttribution, Receipt, nativeFileIdentity(), boundCheckFiles(), checkDirectory(), directory() (+6 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (58): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+50 more)

### Community 65 - "Role"
Cohesion: 0.08
Nodes (48): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+40 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (41): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), withDemand(), appendLearningFacts() (+33 more)

### Community 67 - ".activeClaims"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), nativeDeliveryResolved() (+46 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.10
Nodes (34): BoundedRead, done(), readBoundedNoFollow(), EvidenceOutcome, backfillClaudeCost(), CompletionReader, codexHome(), createdAt() (+26 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (119): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+111 more)

### Community 71 - "pickup-owners.ts"
Cohesion: 0.19
Nodes (25): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+17 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (76): maintenancePolicies(), CheckpointEligibility, captureLearning(), captureMaintenanceStep(), reconcileSourceScan(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES (+68 more)

### Community 73 - "publish-pr.ts"
Cohesion: 0.08
Nodes (49): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), NOT_AT_TARGET, activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite() (+41 more)

### Community 74 - "projects.ts"
Cohesion: 0.10
Nodes (32): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, LEGACY_JIRA_CONNECTION, DEFAULT_STAGE_STATUSES, intakeStatus (+24 more)

### Community 75 - "publication.ts"
Cohesion: 0.13
Nodes (13): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+5 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.09
Nodes (20): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema (+12 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (52): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+44 more)

### Community 78 - ".save"
Cohesion: 0.06
Nodes (52): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+44 more)

### Community 79 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+19 more)

### Community 80 - "failed-native-archive.ts"
Cohesion: 0.08
Nodes (44): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), completion (+36 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 83 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (18): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 84 - "requireProof"
Cohesion: 0.07
Nodes (84): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+76 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 86 - "enrollment-gate.ts"
Cohesion: 0.10
Nodes (40): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), issueKey(), validatePrerequisites(), prerequisitesMet(), approvedDelivery() (+32 more)

### Community 87 - "candidate-sandbox.ts"
Cohesion: 0.21
Nodes (13): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), assertionReport(), regression(), verifyCandidate(), ancestors() (+5 more)

### Community 88 - "canonical"
Cohesion: 0.35
Nodes (11): assertActionableFinding(), canonical(), scopeContains(), covered(), historicalGap(), verifiedCoverage(), baselineLinksMatch(), checkedOrigin() (+3 more)

### Community 89 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (107): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure() (+99 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (29): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+21 more)

### Community 92 - "park-ticket.ts"
Cohesion: 0.09
Nodes (59): plainWords(), tidy(), assignableUsers(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text() (+51 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 95 - "QuotaRouting"
Cohesion: 0.31
Nodes (4): currentSubscription(), Subscription, QuotaAssignment, QuotaRouting

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "accept-retrospective.ts"
Cohesion: 0.10
Nodes (28): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+20 more)

### Community 98 - "readRepo"
Cohesion: 0.12
Nodes (27): readFixedAlert(), coveredIssueReadback(), closure(), comment(), AlertContext, alertIssueBody(), alertIssueTitle(), alertMarker() (+19 more)

### Community 99 - "offices.ts"
Cohesion: 0.10
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), helperTelemetry(), reserveReplacement() (+33 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "pr-observation-shape.ts"
Cohesion: 0.17
Nodes (21): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+13 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.16
Nodes (25): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery, DEPENDABOT (+17 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 104 - "readback-evidence.ts"
Cohesion: 0.10
Nodes (28): ctoInputIdentityMatches(), ctoInputRecovered(), readRejection(), closeoutRequestResolved(), originalReview(), ctoReplacementResolution(), Document, document() (+20 more)

### Community 105 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+27 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.06
Nodes (60): slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, featureDeliveryContext(), carriedNotRepeated() (+52 more)

### Community 110 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (82): MergeNotifications, reconcileNoticeConfirmations(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+74 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "Offices"
Cohesion: 0.14
Nodes (4): InFlightOperations, recoveryReadProject(), deliveryTeamQueue(), Offices

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 116 - "shared.ts"
Cohesion: 0.04
Nodes (78): ConversationRetry, unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), writerRestartPending(), hasLaneEffect() (+70 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (33): BaselineClaim, IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerAuthored(), scannerIssueEvidence(), SourceIssue (+25 more)

### Community 119 - "office-lessons.ts"
Cohesion: 0.09
Nodes (50): knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext(), lessonForProject(), lessonInProject(), decideOfficeProposal(), hasUnsavedOfficeMirror() (+42 more)

### Community 120 - "indeterminate"
Cohesion: 0.13
Nodes (40): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips() (+32 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - ".emit"
Cohesion: 0.04
Nodes (91): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+83 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (43): guidanceExcerpt(), LessonBrainAudit, LessonBrainOverlap, appliesAtStage(), appliesToProject(), Bucket, LESSON_LIMIT, lessonPurpose() (+35 more)

### Community 124 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 125 - "Conversation.tsx"
Cohesion: 0.10
Nodes (35): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+27 more)

### Community 126 - "github/issue-publication.ts"
Cohesion: 0.08
Nodes (37): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+29 more)

### Community 127 - "local-config.ts"
Cohesion: 0.10
Nodes (36): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), CmsSourceHandoffPolicy (+28 more)

### Community 128 - "dependency-bots/adopt.ts"
Cohesion: 0.17
Nodes (22): closesIssue(), linkedBody(), linkPR(), dependabotPR(), inPickupLane(), openDependabotPulls(), adoptDependencyBot(), adoptOne() (+14 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (37): noQuotaHold, ResumeProject, candidateBranchMoved(), continueImplementation(), OwnershipRead, drainDelivery(), enableNightly(), resume() (+29 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "production-status.ts"
Cohesion: 0.13
Nodes (24): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+16 more)

### Community 134 - "deployed-fixes.ts"
Cohesion: 0.18
Nodes (22): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+14 more)

### Community 135 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 136 - "goal-reviews.ts"
Cohesion: 0.08
Nodes (37): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+29 more)

### Community 137 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 138 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 139 - "security.ts"
Cohesion: 0.05
Nodes (73): nextAttemptAt(), az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+65 more)

### Community 140 - "request.ts"
Cohesion: 0.15
Nodes (32): rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo(), awaitOutcome() (+24 more)

### Community 141 - "it-specialist.ts"
Cohesion: 0.16
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+11 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "github-context.ts"
Cohesion: 0.07
Nodes (54): resumeProviderReviews(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue() (+46 more)

### Community 144 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (72): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+64 more)

### Community 145 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (23): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+15 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 147 - "jiraBinding"
Cohesion: 0.09
Nodes (28): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), Assignment (+20 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "assign-unowned-issue.ts"
Cohesion: 0.20
Nodes (18): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+10 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.06
Nodes (65): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+57 more)

### Community 155 - "RepairAction"
Cohesion: 0.26
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 156 - "ref_node_path"
Cohesion: 0.04
Nodes (45): file, folder, logs, root, qualify(), Execute, keptWork(), Read (+37 more)

### Community 157 - "wiki-observation.ts"
Cohesion: 0.12
Nodes (23): readWriterReceipts(), read(), commit(), positiveProviderId(), workflowComparison(), checks, checkWikiMerge(), earlierChecker (+15 more)

### Community 158 - "candidate-workspace.ts"
Cohesion: 0.16
Nodes (19): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), file(), pushHookChain(), inspect(), unresolved() (+11 more)

### Community 159 - "ITDeskBlockers.tsx"
Cohesion: 0.12
Nodes (25): diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory() (+17 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 161 - "ref_node_util"
Cohesion: 0.07
Nodes (51): Hash, MAINTENANCE_NATIVE_GUIDANCE, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair (+43 more)

### Community 162 - "contract.ts"
Cohesion: 0.24
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 163 - "SourceScanArchive"
Cohesion: 0.16
Nodes (8): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), buildSourcePacket(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 164 - "controller-runtime.ts"
Cohesion: 0.15
Nodes (13): projectData(), StoreDatabase, alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+5 more)

### Community 165 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (33): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+25 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "readBoundedNoFollowSync"
Cohesion: 0.07
Nodes (47): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+39 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "bot-redo/ledger.ts"
Cohesion: 0.25
Nodes (19): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), botOf(), matchesRedo() (+11 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "maintenance/source-comparison.ts"
Cohesion: 0.13
Nodes (21): readRetainedSource(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod (+13 more)

### Community 172 - "repair-routes.ts"
Cohesion: 0.13
Nodes (18): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, effort, pin, policy (+10 more)

### Community 173 - "publication-identity.ts"
Cohesion: 0.12
Nodes (20): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+12 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (54): writerRefused(), writerSuccessor(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+46 more)

### Community 177 - "dependabot-tracker-timeline.ts"
Cohesion: 0.16
Nodes (15): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+7 more)

### Community 178 - "GitHubDelivery"
Cohesion: 0.04
Nodes (102): BasePreflightBoardRetry, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+94 more)

### Community 179 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.22
Nodes (15): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+7 more)

### Community 180 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 181 - "frozen-handoff.ts"
Cohesion: 0.21
Nodes (12): ReviewCandidate, compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict (+4 more)

### Community 182 - "RateLimitSamples"
Cohesion: 0.22
Nodes (4): iso(), of(), RateLimitSamples, view()

### Community 183 - "release-manifest.ts"
Cohesion: 0.11
Nodes (31): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+23 more)

### Community 184 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 185 - "intent.ts"
Cohesion: 0.10
Nodes (29): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+21 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (35): auditGhOptions, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+27 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (56): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+48 more)

### Community 189 - "ownedPath"
Cohesion: 0.05
Nodes (60): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+52 more)

### Community 190 - "landed-fix.ts"
Cohesion: 0.32
Nodes (8): compareFixedAlert(), CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 191 - "call-scope.ts"
Cohesion: 0.06
Nodes (56): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+48 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 194 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 195 - "codex-rollout.ts"
Cohesion: 0.23
Nodes (10): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+2 more)

### Community 196 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 197 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (58): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput (+50 more)

### Community 199 - "intake-owner.ts"
Cohesion: 0.30
Nodes (9): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+1 more)

### Community 200 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 201 - "lesson-digest.ts"
Cohesion: 0.31
Nodes (8): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 211 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 212 - "digest"
Cohesion: 0.10
Nodes (49): closeoutReceipt(), createdContentSha256(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+41 more)

### Community 213 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 215 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 216 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 217 - "spawn-command.ts"
Cohesion: 0.17
Nodes (16): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), workerFailure(), MONTHS (+8 more)

### Community 218 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 220 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `covered-alert/observe.ts`, `worker-runtime.ts`, `TicketJob`, `store.ts`, `HistoryRefusal`, `writer-admission.ts`, `workKey`, `OfficeSnapshot`, `write-boundary.ts`, `github-delivery.ts`, `resume-reconciliation.ts`, `deliveryInputSha256`, `ref_zod`, `backlog-promotion.ts`, `resume-arrivals.ts`, `investigations/ledger.ts`, `work.ts`, `follow-operations.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `features.ts`, `index.ts`, `deploy.ts`, `.getEffect`, `incidents.ts`, `scheduled-work.ts`, `currentAssignment`, `knowledge.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `digest`, `cms-handoff/capture.ts`, `trial-proof.ts`, `post-conflict-preparation.ts`, `read-only-stop.ts`, `process.ts`, `follow-checkpoint.ts`, `project-bindings.ts`, `restart-writer.ts`, `features/commands.ts`, `transition-readback.ts`, `repair-activation.ts`, `tracking-issue.ts`, `display-check.ts`, `record-trigger.ts`, `quota-writer-attribution.ts`, `scheduled-captures.ts`, `Role`, `run-retrospective.ts`, `.activeClaims`, `run-accounting.ts`, `pickup-owners.ts`, `maintenance/maintenance.ts`, `publish-pr.ts`, `publication.ts`, `daily-cto.ts`, `trial-comment.ts`, `.save`, `failed-native-archive.ts`, `requireProof`, `enrollment-gate.ts`, `classify-marked-commits.ts`, `park-ticket.ts`, `accept-retrospective.ts`, `readRepo`, `offices.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `readback-evidence.ts`, `weekly-rollup.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `source-review-evidence.ts`, `office-lessons.ts`, `indeterminate`, `.emit`, `lesson-selection.ts`, `github/issue-publication.ts`, `dependency-bots/adopt.ts`, `pilot-delivery.ts`, `session-bridge.ts`, `production-status.ts`, `goal-reviews.ts`, `record-push.ts`, `scheduler.ts`, `security.ts`, `request.ts`, `it-specialist.ts`, `github-context.ts`, `incidents/routes.ts`, `accessibility-sources.ts`, `jiraBinding`, `assign-unowned-issue.ts`, `audit.ts`, `ref_node_path`, `wiki-observation.ts`, `candidate-workspace.ts`, `ITDeskBlockers.tsx`, `ref_node_util`, `retire-backlogged.ts`, `readBoundedNoFollowSync`, `bot-redo/ledger.ts`, `publication-identity.ts`, `admit-improvement.ts`, `dependabot-tracker-timeline.ts`, `GitHubDelivery`, `intent.ts`, `workflow-log/capture.ts`, `judge-resumes.ts`, `ownedPath`, `marker-correction.ts`, `intake-owner.ts`, `pr-conversation-comment.ts`, `digest`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12790697674418605 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `covered-alert/observe.ts`, `worker-runtime.ts`, `pilot-delivery.ts`, `store.ts`, `repair-selection.ts`, `session-bridge.ts`, `deployed-fixes.ts`, `workKey`, `record-push.ts`, `write-boundary.ts`, `security.ts`, `github-delivery.ts`, `deploy.ts`, `scheduler.ts`, `incidents/routes.ts`, `accessibility-sources.ts`, `resume-control.ts`, `jiraBinding`, `follow-operations.ts`, `features.ts`, `ref_node_path`, `index.ts`, `wiki-observation.ts`, `service-health.ts`, `.getEffect`, `ref_node_util`, `SourceScanArchive`, `currentAssignment`, `retire-backlogged.ts`, `candidate-workspace.ts`, `readBoundedNoFollowSync`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `digest`, `maintenance/source-comparison.ts`, `follow-deploy.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `publication-identity.ts`, `GitHubDelivery`, `trial-proof.ts`, `follow-checkpoint.ts`, `release-manifest.ts`, `follow-worker.ts`, `intent.ts`, `transition-readback.ts`, `repair-activation.ts`, `restart-writer.ts`, `display-check.ts`, `call-scope.ts`, `maintenance/maintenance.ts`, `publish-pr.ts`, `publication.ts`, `.save`, `failed-native-archive.ts`, `pr-conversation-comment.ts`, `source-scan-archive.ts`, `digest`, `requireProof`, `enrollment-gate.ts`, `candidate-sandbox.ts`, `park-ticket.ts`, `offices.ts`, `readback-evidence.ts`, `weekly-rollup.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `shared.ts`, `source-review-evidence.ts`, `indeterminate`, `.emit`, `github/issue-publication.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06335403726708075 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `covered-alert/observe.ts`, `worker-runtime.ts`, `dependency-bots/adopt.ts`, `store.ts`, `writer-admission.ts`, `workKey`, `goal-reviews.ts`, `record-push.ts`, `OfficeSnapshot`, `scheduler.ts`, `github-delivery.ts`, `request.ts`, `deliveryInputSha256`, `ref_zod`, `github-context.ts`, `it-specialist.ts`, `resume-arrivals.ts`, `App.tsx`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `.getEffect`, `incidents.ts`, `scheduled-work.ts`, `currentAssignment`, `retire-backlogged.ts`, `contracts/failed-check-diagnosis.ts`, `bot-redo/ledger.ts`, `post-conflict-preparation.ts`, `GitHubDelivery`, `readiness/failed-check-diagnosis.ts`, `restart-writer.ts`, `workflow-log/capture.ts`, `ownedPath`, `landed-fix.ts`, `record-trigger.ts`, `quota-writer-attribution.ts`, `call-scope.ts`, `run-retrospective.ts`, `marker-correction.ts`, `pickup-owners.ts`, `officeTime`, `publish-pr.ts`, `trial-comment.ts`, `github-check-selection.ts`, `recovery-read-scope.ts`, `digest`, `enrollment-gate.ts`, `index.tsx`, `readRepo`, `observe-github-merges.ts`, `linked-pickup.ts`, `readback-evidence.ts`, `assignment-poll.ts`, `shared.ts`, `indeterminate`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.055458430458430456 - nodes in this community are weakly interconnected._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04985092426952892 - nodes in this community are weakly interconnected._