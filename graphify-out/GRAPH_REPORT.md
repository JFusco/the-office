# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1814 files · ~809,109 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10017 nodes · 46134 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1425 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b3748d72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-features.ts
- worker-runtime.ts
- digest
- .getEffect
- repair-selection.ts
- HistoryRefusal
- change-scope.ts
- holdReason
- OfficeSnapshot
- run-retrospective.ts
- CommandFailure
- MapView.tsx
- incidents/routes.ts
- intent.ts
- shared.ts
- knowledge/routes.ts
- App.tsx
- Conversation.tsx
- resume-arrivals.ts
- judge-resumes.ts
- store.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- sanitize
- ref_node_crypto
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- conversations/slack.ts
- incidents.ts
- scheduled-work.ts
- it-specialist.ts
- stopped-record.ts
- provider-observation.ts
- accessibility-sources.ts
- ITDeskBlockers.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- bot-redo/ledger.ts
- projectPolicy
- deploy-command.ts
- cms-handoff/capture.ts
- trial-proof.ts
- queue-repairs.ts
- activeEffectId
- writer-admission.ts
- time-scope.ts
- trial-checkpoint.ts
- retired-completion.ts
- restart-writer.ts
- notifications.ts
- features.ts
- transition-readback.ts
- repair-activation.ts
- tracking-issue.ts
- ref_zod
- covered-alert/observe.ts
- pilot-delivery.ts
- scheduled-captures.ts
- Role
- record-trigger.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- coordination.ts
- maintenance/maintenance.ts
- goal-reviews.ts
- projects.ts
- repair-publisher.ts
- call-scope.ts
- trial-comment.ts
- jira-time.ts
- publish-pr.ts
- brain-maintenance.ts
- backup-stores.ts
- follow-production.ts
- read-only-stop.ts
- trial-provider.ts
- readBoundedBytesNoFollowSync
- project-graphql.ts
- Store
- daily-cto.ts
- scheduler.ts
- index.tsx
- release-marker-stop.ts
- jiraBinding
- common.cjs
- write-boundary.ts
- worker-result.ts
- merge-wiki-sync.cjs
- source-scan-archive.ts
- continue-ownership-read.ts
- .transaction
- observe-github-merges.ts
- bare-value.ts
- linked-pickup.ts
- QuestionStepper.tsx
- security.ts
- installation-token.ts
- continue-access-only-plan.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- jira-stage.ts
- .constructor
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- engine.ts
- failed-check-execution.ts
- on-merge-sync.cjs
- source-observation.ts
- knowledge.ts
- original-git.ts
- archive-plan.cjs
- .emit
- MaintenanceRun
- request.ts
- Outbox.tsx
- EffectIntent
- GitHubDelivery
- cost-ledger.ts
- poll-timings.ts
- Coordinator
- session-bridge.ts
- harness-baseline.ts
- RecoveryReadEvidence
- api-routes.ts
- readiness/failed-check-diagnosis.ts
- defaultPickupStatus
- GitHubOperations
- bot-redo/reconcile.ts
- project-bindings.ts
- pr-conversation-comment.ts
- pre-push-boundary.ts
- session-context-file.ts
- hasUncertainEffects
- weekly-rollup.ts
- stage-result-schema.ts
- session-scope.ts
- owner-merged-stopped.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- sanitizeObject
- controller-runtime.ts
- audit.ts
- sign-in-unpark.ts
- compare-handoffs.ts
- contract.ts
- app-config.ts
- owned-artifact.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- redact-evidence.ts
- recovery-read-scope.ts
- provider-evidence.ts
- claude-session-inventory.ts
- original-evidence.ts
- repoRoot
- call-ledger.ts
- reconcile-merges.cjs
- github.ts
- refresh-issue-state.cjs
- QuotaObservation
- timed-statements.ts
- source-comparison-packet.ts
- admit-improvement.ts
- retire-history.ts
- TicketJob
- accounted-write.ts
- github-delivery.ts
- session-coverage.ts
- launch-profile.ts
- OfficeConfigView.tsx
- retire-backlogged.ts
- assessment.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- outbox.ts
- unit-test-scope.mjs
- transport.ts
- push-credentials.ts
- extract-worker.mjs
- install-service.mjs
- validate_wiki_pr_body.cjs
- live-reach.ts
- DeploymentFence
- schema-refusal.ts
- marker-correction.ts
- ticket-evidence.ts
- delivery-ownership.ts
- command-registry.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- action-inventory.ts
- HistoryBudget
- retest-dispositions.ts
- session-snapshot-cleanup.ts
- packed-consumer-pnpm.ts
- agents.ts
- assignment-poll.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 695 edges
2. `TicketJob` - 403 edges
3. `digest()` - 285 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 197 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 151 edges
9. `workKey()` - 145 edges
10. `StageResult` - 145 edges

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

## Communities (217 total, 9 thin omitted)

### Community 0 - "scheduled-features.ts"
Cohesion: 0.42
Nodes (13): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+5 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (31): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope(), taskBriefing() (+23 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (131): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+123 more)

### Community 3 - ".getEffect"
Cohesion: 0.07
Nodes (83): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+75 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.08
Nodes (34): ModelRoute, effort, pin, policy, provider, RepairPolicy, RepairRoute, repairRoutes() (+26 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+50 more)

### Community 6 - "change-scope.ts"
Cohesion: 0.13
Nodes (26): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+18 more)

### Community 7 - "holdReason"
Cohesion: 0.03
Nodes (238): actionInventory(), originalWriterPull(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), SessionRoots, WriterStore (+230 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (93): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+85 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (46): BLOCKING, BlockingTrigger, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+38 more)

### Community 10 - "CommandFailure"
Cohesion: 0.18
Nodes (18): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, recheckAccount(), requireCurrentQuota() (+10 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (92): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+84 more)

### Community 12 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (64): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+56 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 14 - "shared.ts"
Cohesion: 0.04
Nodes (130): DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest() (+122 more)

### Community 15 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (22): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+14 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (64): keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), releaseSoundEvents, themeColor, App() (+56 more)

### Community 17 - "Conversation.tsx"
Cohesion: 0.09
Nodes (39): ChatMarkdown(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), slackMessageStatus() (+31 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (66): coveredAuthority(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+58 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (75): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+67 more)

### Community 20 - "store.ts"
Cohesion: 0.05
Nodes (70): ctoInputIdentityMatches(), ctoInputRecovered(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), diagnosticSnapshot(), acceptedCompletionResolution() (+62 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (51): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+43 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+55 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.15
Nodes (23): authorizeRepair(), Check, manual(), Merge, positive(), Publication, RepairAdmission, Search (+15 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (95): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+87 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 27 - "sanitize"
Cohesion: 0.06
Nodes (55): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+47 more)

### Community 28 - "ref_node_crypto"
Cohesion: 0.08
Nodes (61): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+53 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, providers, ProviderStatusChecks (+16 more)

### Community 30 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+18 more)

### Community 31 - "deploy.ts"
Cohesion: 0.08
Nodes (74): fenceTokenDigest(), absentAdmission(), compareAdmissions(), ControllerEffects, DEPLOY_PROJECT, controllerStartFailure(), abandon(), advance() (+66 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.06
Nodes (67): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+59 more)

### Community 33 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (21): comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt() (+13 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+45 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved() (+36 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.14
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 39 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (54): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+46 more)

### Community 40 - "ITDeskBlockers.tsx"
Cohesion: 0.24
Nodes (12): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus() (+4 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): privateInventory(), project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+53 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (56): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+48 more)

### Community 44 - "bot-redo/ledger.ts"
Cohesion: 0.24
Nodes (19): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), matchesRedo() (+11 more)

### Community 45 - "projectPolicy"
Cohesion: 0.08
Nodes (43): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+35 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.05
Nodes (80): runningRevision(), runningRevision(), DATA, ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+72 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.11
Nodes (43): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify() (+35 more)

### Community 49 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (69): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+61 more)

### Community 50 - "activeEffectId"
Cohesion: 0.08
Nodes (53): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding(), protectedAlertOriginal() (+45 more)

### Community 51 - "writer-admission.ts"
Cohesion: 0.18
Nodes (28): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+20 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "trial-checkpoint.ts"
Cohesion: 0.11
Nodes (33): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, AgentPaths, escape(), label (+25 more)

### Community 54 - "retired-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+11 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.11
Nodes (37): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+29 more)

### Community 56 - "notifications.ts"
Cohesion: 0.10
Nodes (25): channelNoticeAuthorized(), clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), Identity (+17 more)

### Community 57 - "features.ts"
Cohesion: 0.11
Nodes (22): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+14 more)

### Community 58 - "transition-readback.ts"
Cohesion: 0.09
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.11
Nodes (48): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners (+40 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (68): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), commentId(), CommentIntent, conversation() (+60 more)

### Community 61 - "ref_zod"
Cohesion: 0.09
Nodes (30): ActionFact, ActionFactSchema, Body, DeploymentFenceState, checkIncidents(), incident, ledger, ObservedIncident (+22 more)

### Community 62 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (34): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims() (+26 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (38): Admission, admit(), admissionBlocker(), intakeControls(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait() (+30 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (45): createFeature(), assertEnrollable(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+37 more)

### Community 65 - "Role"
Cohesion: 0.12
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 66 - "record-trigger.ts"
Cohesion: 0.06
Nodes (94): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), blockingTrigger(), isBlocking(), learningDigest(), improvementIntakeGate() (+86 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), MOVED_ON_HANDOFF (+44 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.04
Nodes (75): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), CompletionReader, add(), CodexRequest (+67 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (117): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+109 more)

### Community 71 - "coordination.ts"
Cohesion: 0.13
Nodes (31): reconcileNoticeConfirmations(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), withGitHubSource(), BrainFollowup, Result, legacy (+23 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (31): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+23 more)

### Community 73 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (25): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+17 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (81): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+73 more)

### Community 75 - "repair-publisher.ts"
Cohesion: 0.19
Nodes (6): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request

### Community 76 - "call-scope.ts"
Cohesion: 0.06
Nodes (55): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+47 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): CommentReceipt, ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+31 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (63): Attempt, twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+55 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.16
Nodes (20): createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent, prContent() (+12 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 82 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 83 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+27 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.15
Nodes (35): positive(), repo, requireProof(), sha(), TrialGitHub, web, beforeIssue(), createIssue() (+27 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (55): INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+47 more)

### Community 86 - "project-graphql.ts"
Cohesion: 0.10
Nodes (59): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+51 more)

### Community 87 - "Store"
Cohesion: 0.05
Nodes (23): NOT_AT_TARGET, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), openPublicationReadReceipt(), GitHubFeaturePublisher (+15 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing() (+17 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (102): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+94 more)

### Community 91 - "release-marker-stop.ts"
Cohesion: 0.08
Nodes (39): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+31 more)

### Community 92 - "jiraBinding"
Cohesion: 0.07
Nodes (66): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+58 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.08
Nodes (39): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+31 more)

### Community 95 - "worker-result.ts"
Cohesion: 0.07
Nodes (41): assignmentKnowledge(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), LessonBrainAudit (+33 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+16 more)

### Community 98 - "continue-ownership-read.ts"
Cohesion: 0.16
Nodes (19): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+11 more)

### Community 99 - ".transaction"
Cohesion: 0.07
Nodes (51): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+43 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (111): refreshBacklogPromotionOutbox(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), hasTriagePromotion(), markObservedPromotions(), markTriageReadyObservations() (+103 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 104 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 105 - "installation-token.ts"
Cohesion: 0.13
Nodes (16): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, API_VERSION, HttpsTransport (+8 more)

### Community 106 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "jira-stage.ts"
Cohesion: 0.05
Nodes (67): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, boundedDiagnostics() (+59 more)

### Community 110 - ".constructor"
Cohesion: 0.14
Nodes (4): GitHubCalls, AppPrincipals, QuotaGovernor, recoveryReadProject()

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.12
Nodes (13): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+5 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.09
Nodes (10): writerOutbox(), QuestionNotifications, file, project, root, InFlightOperations, projectById(), deliveryTeamQueue() (+2 more)

### Community 115 - "engine.ts"
Cohesion: 0.11
Nodes (28): compatible(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), enumerateIntakeList(), inPickupOrder() (+20 more)

### Community 116 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-observation.ts"
Cohesion: 0.08
Nodes (40): checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readPublisherVersion() (+32 more)

### Community 119 - "knowledge.ts"
Cohesion: 0.07
Nodes (69): DeclaredReviewInput, digest(), checkedProjectKey(), lessonInProject(), INSTALLED, installedLesson(), appliesAtStage(), Bucket (+61 more)

### Community 120 - "original-git.ts"
Cohesion: 0.14
Nodes (35): readQuotaCandidate(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (40): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), configureNotices(), noticeState(), retryRecipientLookup(), lookupSentNothing() (+32 more)

### Community 123 - "MaintenanceRun"
Cohesion: 0.08
Nodes (44): currentOutbox(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+36 more)

### Community 124 - "request.ts"
Cohesion: 0.20
Nodes (16): approveMerge(), AdoptionBinding, assertAutomationAuthority(), merge(), assertHarnessMayMerge(), HUMAN_MERGE, botOf(), assertRedoRoute() (+8 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.08
Nodes (26): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+18 more)

### Community 126 - "EffectIntent"
Cohesion: 0.05
Nodes (58): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+50 more)

### Community 127 - "GitHubDelivery"
Cohesion: 0.08
Nodes (24): AlertContext, DependencyStores, GitHubDelivery, Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+16 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (38): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+30 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "Coordinator"
Cohesion: 0.07
Nodes (4): savePickup(), coordination(), Coordinator, PollTrace

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "api-routes.ts"
Cohesion: 0.14
Nodes (24): implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, ServiceContext, codeGraphBlob(), exec (+16 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (24): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+16 more)

### Community 136 - "defaultPickupStatus"
Cohesion: 0.16
Nodes (18): defaultPickupStatus(), OPERATOR_LOGIN, firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues() (+10 more)

### Community 137 - "GitHubOperations"
Cohesion: 0.35
Nodes (5): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint()

### Community 138 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.09
Nodes (36): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+28 more)

### Community 140 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 143 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (90): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), resumeLinkedDelivery(), resumeProviderReviews() (+82 more)

### Community 144 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (39): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+31 more)

### Community 145 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (26): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+14 more)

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

### Community 152 - "sanitizeObject"
Cohesion: 0.18
Nodes (18): sanitizeObject(), telemetryRoute(), TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN (+10 more)

### Community 153 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 154 - "audit.ts"
Cohesion: 0.16
Nodes (20): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+12 more)

### Community 155 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage (+12 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "contract.ts"
Cohesion: 0.21
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 158 - "app-config.ts"
Cohesion: 0.11
Nodes (28): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+20 more)

### Community 159 - "owned-artifact.ts"
Cohesion: 0.17
Nodes (19): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+11 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+30 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.17
Nodes (13): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+5 more)

### Community 163 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (13): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), ResumeControl, stated() (+5 more)

### Community 164 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): readQuotaEffects(), quotaLinkedPR(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 165 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "github.ts"
Cohesion: 0.10
Nodes (28): GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), closingDirectives() (+20 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "QuotaObservation"
Cohesion: 0.17
Nodes (3): QuotaAssignment, QuotaObservations, QuotaObservation

### Community 174 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 175 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (65): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+57 more)

### Community 177 - "retire-history.ts"
Cohesion: 0.21
Nodes (9): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), Admission, AdmissionKind, HistoryRetirement (+1 more)

### Community 178 - "TicketJob"
Cohesion: 0.05
Nodes (85): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+77 more)

### Community 179 - "accounted-write.ts"
Cohesion: 0.44
Nodes (7): accountedWrite(), publishedHead(), sha(), RedoPayload, checkboxArgs(), renovateControl(), BotRedoRoute

### Community 180 - "github-delivery.ts"
Cohesion: 0.04
Nodes (111): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore() (+103 more)

### Community 181 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 183 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (30): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack() (+22 more)

### Community 185 - "assessment.ts"
Cohesion: 0.29
Nodes (7): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+18 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "outbox.ts"
Cohesion: 0.08
Nodes (48): capabilityBlockedReviews(), latestReviews(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction() (+40 more)

### Community 189 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 190 - "transport.ts"
Cohesion: 0.16
Nodes (14): Original, originalCacheObservation(), attemptTimestamp(), auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap (+6 more)

### Community 191 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 196 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 197 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 198 - "marker-correction.ts"
Cohesion: 0.07
Nodes (68): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+60 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 200 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "action-inventory.ts"
Cohesion: 0.40
Nodes (4): NativeAction, passiveEvents, passiveItems, passiveRecords

### Community 212 - "retest-dispositions.ts"
Cohesion: 0.67
Nodes (3): Carried, findingsOwedToRetest(), missingRetestDispositions()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.06
Nodes (46): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, featureDeliveryContext(), canFileGithubIssue(), followupAction() (+38 more)

### Community 221 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (60): Execute, retryCandidateCleanup(), readBackOrThrow(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+52 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-features.ts`, `worker-runtime.ts`, `digest`, `.getEffect`, `HistoryRefusal`, `holdReason`, `OfficeSnapshot`, `run-retrospective.ts`, `CommandFailure`, `incidents/routes.ts`, `intent.ts`, `shared.ts`, `knowledge/routes.ts`, `resume-arrivals.ts`, `judge-resumes.ts`, `store.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `sanitize`, `ref_node_crypto`, `deploy.ts`, `OfficeScene.tsx`, `conversations/slack.ts`, `scheduled-work.ts`, `it-specialist.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `ITDeskBlockers.tsx`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `bot-redo/ledger.ts`, `projectPolicy`, `cms-handoff/capture.ts`, `trial-proof.ts`, `queue-repairs.ts`, `activeEffectId`, `writer-admission.ts`, `time-scope.ts`, `trial-checkpoint.ts`, `retired-completion.ts`, `restart-writer.ts`, `notifications.ts`, `transition-readback.ts`, `repair-activation.ts`, `tracking-issue.ts`, `covered-alert/observe.ts`, `pilot-delivery.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `blocker-followups.ts`, `run-accounting.ts`, `coordination.ts`, `maintenance/maintenance.ts`, `goal-reviews.ts`, `repair-publisher.ts`, `trial-comment.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `follow-production.ts`, `read-only-stop.ts`, `trial-provider.ts`, `project-graphql.ts`, `daily-cto.ts`, `scheduler.ts`, `release-marker-stop.ts`, `jiraBinding`, `write-boundary.ts`, `worker-result.ts`, `continue-ownership-read.ts`, `.transaction`, `observe-github-merges.ts`, `linked-pickup.ts`, `continue-access-only-plan.ts`, `jira-stage.ts`, `.constructor`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `engine.ts`, `source-observation.ts`, `knowledge.ts`, `original-git.ts`, `.emit`, `MaintenanceRun`, `request.ts`, `EffectIntent`, `GitHubDelivery`, `cost-ledger.ts`, `api-routes.ts`, `readiness/failed-check-diagnosis.ts`, `defaultPickupStatus`, `GitHubOperations`, `bot-redo/reconcile.ts`, `project-bindings.ts`, `pr-conversation-comment.ts`, `hasUncertainEffects`, `weekly-rollup.ts`, `owner-merged-stopped.ts`, `sanitizeObject`, `controller-runtime.ts`, `audit.ts`, `sign-in-unpark.ts`, `owned-artifact.ts`, `pre-tool-vendor-readback.ts`, `original-evidence.ts`, `github.ts`, `QuotaObservation`, `source-comparison-packet.ts`, `admit-improvement.ts`, `retire-history.ts`, `TicketJob`, `accounted-write.ts`, `github-delivery.ts`, `retire-backlogged.ts`, `assessment.ts`, `outbox.ts`, `push-credentials.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `agents.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07755102040816327 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `cost-ledger.ts`, `worker-runtime.ts`, `.getEffect`, `change-scope.ts`, `holdReason`, `defaultPickupStatus`, `api-routes.ts`, `CommandFailure`, `project-bindings.ts`, `pr-conversation-comment.ts`, `incidents/routes.ts`, `shared.ts`, `hasUncertainEffects`, `intent.ts`, `knowledge/routes.ts`, `weekly-rollup.ts`, `judge-resumes.ts`, `controller-runtime.ts`, `ref_node_crypto`, `service-health.ts`, `index.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `github.ts`, `ticket-stage-runner.ts`, `projectPolicy`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `queue-repairs.ts`, `TicketJob`, `activeEffectId`, `github-delivery.ts`, `trial-checkpoint.ts`, `retired-completion.ts`, `restart-writer.ts`, `retire-backlogged.ts`, `notifications.ts`, `transition-readback.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `coordination.ts`, `maintenance/maintenance.ts`, `command-registry.ts`, `call-scope.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `trial-provider.ts`, `project-graphql.ts`, `agents.ts`, `jiraBinding`, `write-boundary.ts`, `source-scan-archive.ts`, `continue-ownership-read.ts`, `continue-access-only-plan.ts`, `session-bridge.ts`, `trial-proof.ts`, `engine.ts`, `source-observation.ts`, `original-git.ts`, `.emit`, `EffectIntent`, `GitHubDelivery`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04531848242255482 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `digest`, `.getEffect`, `HistoryRefusal`, `holdReason`, `readiness/failed-check-diagnosis.ts`, `run-retrospective.ts`, `bot-redo/reconcile.ts`, `CommandFailure`, `OfficeSnapshot`, `shared.ts`, `hasUncertainEffects`, `App.tsx`, `resume-arrivals.ts`, `owner-merged-stopped.ts`, `store.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `sign-in-unpark.ts`, `sanitize`, `scheduled-work.ts`, `recovery-read-scope.ts`, `it-specialist.ts`, `original-evidence.ts`, `bot-redo/ledger.ts`, `queue-repairs.ts`, `activeEffectId`, `accounted-write.ts`, `github-delivery.ts`, `writer-admission.ts`, `restart-writer.ts`, `retire-backlogged.ts`, `assessment.ts`, `notifications.ts`, `outbox.ts`, `tracking-issue.ts`, `covered-alert/observe.ts`, `pilot-delivery.ts`, `record-trigger.ts`, `marker-correction.ts`, `coordination.ts`, `officeTime`, `call-scope.ts`, `publish-pr.ts`, `project-graphql.ts`, `Store`, `scheduler.ts`, `release-marker-stop.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `original-git.ts`, `MaintenanceRun`, `request.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.07353200493740081 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08456659619450317 - nodes in this community are weakly interconnected._