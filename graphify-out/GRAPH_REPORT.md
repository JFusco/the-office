# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1821 files · ~814,029 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10085 nodes · 46457 edges · 205 communities (196 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1430 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9231a73c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- InspectorContent.tsx
- worker-runtime.ts
- metadata-admission.ts
- board-preflight.ts
- repair-selection.ts
- HistoryRefusal
- qa/assignment.ts
- requests.ts
- OfficeSnapshot
- retrospective-subject.ts
- implementation-recovery.ts
- MapView.tsx
- office-lessons.ts
- ref_node_crypto
- decide-review.ts
- checkedProjectKey
- App.tsx
- AssignmentKnowledge.tsx
- resume-arrivals.ts
- judge-resumes.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- currentAssignment
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- process.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- .emit
- incidents.ts
- scheduled-work.ts
- closeout-recovery.ts
- stopped-record.ts
- provider-observation.ts
- accessibility-sources.ts
- ITDeskBlockers.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- Ticket
- bot-redo/ledger.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- cms-handoff/capture.ts
- trial-proof.ts
- TicketJob
- activeEffectId
- coordination-pump.ts
- time-scope.ts
- trial-checkpoint.ts
- queue-repairs.ts
- restart-writer.ts
- shared.ts
- features/commands.ts
- jiraBinding
- office-authors.ts
- tracking-issue.ts
- deploy-plan.ts
- covered-alert/observe.ts
- pilot-delivery.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- accept-retrospective.ts
- ref_zod
- jira-azure/issue-publication.ts
- local-config.ts
- repair-publisher.ts
- call-scope.ts
- trial-comment.ts
- jira-time.ts
- publication.ts
- useLiveTiming.ts
- backup-stores.ts
- OfficeProject
- own-work.ts
- trial-provider.ts
- review-dependencies.ts
- project-graphql.ts
- Engine
- daily-cto.ts
- scheduler.ts
- index.tsx
- classify-marked-commits.ts
- .getEffect
- common.cjs
- write-boundary.ts
- observed.ts
- merge-wiki-sync.cjs
- source-scan-archive.ts
- digest
- .transaction
- observe-github-merges.ts
- draft-provenance.ts
- linked-pickup.ts
- QuestionStepper.tsx
- security.ts
- identity-runtime.ts
- continue-access-only-plan.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- jira-stage.ts
- quota-governor.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- offices.ts
- source-review-boundary.ts
- time-readback.ts
- on-merge-sync.cjs
- source-review-evidence.ts
- knowledge.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- outbox.ts
- dates.cjs
- Outbox.tsx
- github/issue-publication.ts
- history-archive.ts
- cost-ledger.ts
- poll-timings.ts
- sealed-source-capture.ts
- session-bridge.ts
- harness-baseline.ts
- RecoveryReadEvidence
- metadata-park-words.ts
- readiness/failed-check-diagnosis.ts
- detail-html.cjs
- GitHubOperations
- bot-redo/reconcile.ts
- azure.ts
- request.ts
- record-push.ts
- session-context-file.ts
- github-delivery.ts
- weekly-rollup.ts
- reuse-quality.mjs
- session-scope.ts
- hasUncertainEffects
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- projects.ts
- audit.ts
- sign-in-unpark.ts
- inventory-startup-wait.ts
- contract.ts
- app-config.ts
- readBoundedNoFollowSync
- ref_node_child_process
- ref_node_path
- spawn-command.ts
- settle-incidents.ts
- recovery-read-scope.ts
- provider-evidence.ts
- claude-session-inventory.ts
- ref_node_util
- serve-graph.cjs
- call-ledger.ts
- reconcile-merges.cjs
- github.ts
- repoRoot
- restoreInPlace
- JiraWorklogTransport
- admit-improvement.ts
- StageResult
- dependencies.ts
- session-coverage.ts
- launch-profile.ts
- retire-backlogged.ts
- ownedPath
- workflow-log/capture.ts
- validate_pr_body.cjs
- unit-test-scope.mjs
- transport.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- incidents/routes.ts
- schema-refusal.ts
- marker-correction.ts
- ticket-evidence.ts
- CommandRegistry
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- Execute
- session-snapshot-cleanup.ts
- agents.ts
- assignment-poll.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 699 edges
2. `TicketJob` - 403 edges
3. `digest()` - 294 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 199 edges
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
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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

## Communities (205 total, 9 thin omitted)

### Community 0 - "InspectorContent.tsx"
Cohesion: 0.07
Nodes (67): officeDate(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), ApprovalPreview(), loadPreview() (+59 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (45): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), LOCAL_BINDINGS, contextPacket(), checkDirectory(), boundCodexResult() (+37 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (104): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+96 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.06
Nodes (85): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+77 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.06
Nodes (43): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, qaPolicyRoute(), resolveModelRoute() (+35 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+50 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 7 - "requests.ts"
Cohesion: 0.04
Nodes (114): issueKey(), observePrerequisites(), savedActivationFailure(), continuationNativeReview(), continuationWorktree(), dependencyVersion(), handoffSavedPrerequisites(), hasSavedPrerequisiteResult() (+106 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+92 more)

### Community 9 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), deliveryMetrics(), median(), LEARNING_BASELINES, ownerDecision() (+29 more)

### Community 10 - "implementation-recovery.ts"
Cohesion: 0.08
Nodes (55): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+47 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (77): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), BrainWorkspace(), KnowledgeMotion (+69 more)

### Community 12 - "office-lessons.ts"
Cohesion: 0.11
Nodes (42): commit(), positiveProviderId(), workflowComparison(), officeKnowledgeSnapshot(), lessonInProject(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, synchronizeMethods() (+34 more)

### Community 13 - "ref_node_crypto"
Cohesion: 0.11
Nodes (28): packedConsumerPnpmRepair(), sha256(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+20 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.04
Nodes (110): OPEN_FINDINGS_STOP, DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), APPROACH_GUARD_REJECTION, ApproachSchema, assertRecoveredImplementationApproach(), recordJobApproach() (+102 more)

### Community 15 - "checkedProjectKey"
Cohesion: 0.07
Nodes (43): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), fits() (+35 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (76): createConversationDrafts(), SendMessage, BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish() (+68 more)

### Community 17 - "AssignmentKnowledge.tsx"
Cohesion: 0.14
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (74): coveredAuthority(), pendingCoveredBinding(), deliveryAdmission(), DeliveryAuthorityInput, compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet() (+66 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (98): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+90 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (56): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+48 more)

### Community 21 - "work.ts"
Cohesion: 0.07
Nodes (40): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+32 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES (+45 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.10
Nodes (32): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), REPAIR_WAIT_MS, authorizeRepair() (+24 more)

### Community 24 - "currentAssignment"
Cohesion: 0.06
Nodes (97): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+89 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (98): laneName(), movableLane(), moveLane(), effectIdGuard(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner() (+90 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (67): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+59 more)

### Community 28 - "process.ts"
Cohesion: 0.06
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), GitHubFeaturePublisher (+42 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+15 more)

### Community 30 - "index.ts"
Cohesion: 0.06
Nodes (52): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+44 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+55 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (57): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+49 more)

### Community 33 - ".emit"
Cohesion: 0.07
Nodes (41): comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt (+33 more)

### Community 34 - "incidents.ts"
Cohesion: 0.05
Nodes (89): actionFacts(), currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+81 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+41 more)

### Community 36 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (40): assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint(), closeoutProviderEvidence() (+32 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 39 - "accessibility-sources.ts"
Cohesion: 0.14
Nodes (28): original(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+20 more)

### Community 40 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (17): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+9 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+51 more)

### Community 43 - "Ticket"
Cohesion: 0.05
Nodes (79): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+71 more)

### Community 44 - "bot-redo/ledger.ts"
Cohesion: 0.24
Nodes (18): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), prefix() (+10 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.07
Nodes (65): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+57 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.11
Nodes (44): keychainKeySource(), bindCheckpointPublisher(), privateIdentity(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview() (+36 more)

### Community 49 - "TicketJob"
Cohesion: 0.06
Nodes (56): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+48 more)

### Community 50 - "activeEffectId"
Cohesion: 0.08
Nodes (63): recheckBasePreflight(), hasLaneEffect(), readBackLegacyLane(), Route, resolveLane(), cardStatus(), projectCards(), setCardStatus() (+55 more)

### Community 51 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (62): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+54 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.13
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), publishableEntry(), settlementPending() (+20 more)

### Community 53 - "trial-checkpoint.ts"
Cohesion: 0.07
Nodes (53): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, subject (+45 more)

### Community 54 - "queue-repairs.ts"
Cohesion: 0.10
Nodes (38): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+30 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.10
Nodes (41): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+33 more)

### Community 56 - "shared.ts"
Cohesion: 0.04
Nodes (69): recognized, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), interruptAdoptions(), mergedByOwner() (+61 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.16
Nodes (25): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction() (+17 more)

### Community 58 - "jiraBinding"
Cohesion: 0.06
Nodes (60): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+52 more)

### Community 59 - "office-authors.ts"
Cohesion: 0.11
Nodes (44): ActiveEntry, RollbackEntry, RouteEntry, checkpointPublisher(), appSelected(), discoveredAuthor(), expectedAuthor(), appHistory() (+36 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (78): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody() (+70 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+32 more)

### Community 62 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (28): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+20 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (47): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+39 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+36 more)

### Community 65 - "Role"
Cohesion: 0.10
Nodes (43): DeliverySlot, label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+35 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (89): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), withDemand(), learningDigest(), improvementIntakeGate() (+81 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (63): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), heldFor() (+55 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader (+64 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.07
Nodes (100): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+92 more)

### Community 71 - "accept-retrospective.ts"
Cohesion: 0.08
Nodes (38): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+30 more)

### Community 72 - "ref_zod"
Cohesion: 0.03
Nodes (81): qualify(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership (+73 more)

### Community 73 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (14): JiraFeaturePublisher, FeatureError, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+6 more)

### Community 74 - "local-config.ts"
Cohesion: 0.11
Nodes (36): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), projectListScope(), jiraIntakePrompt(), assertAlertAssessors() (+28 more)

### Community 75 - "repair-publisher.ts"
Cohesion: 0.16
Nodes (8): TrialProvider, RepairAction, repairAction(), Bot, Access, repairPublisher(), RepairTransport, Request

### Community 76 - "call-scope.ts"
Cohesion: 0.10
Nodes (40): failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner() (+32 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+47 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.08
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 79 - "publication.ts"
Cohesion: 0.13
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 80 - "useLiveTiming.ts"
Cohesion: 0.13
Nodes (23): labels, toolActivity(), workerActivity(), LiveAnchor, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props (+15 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "OfficeProject"
Cohesion: 0.15
Nodes (19): AUTO_ADOPT_BOTS, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, CmsSourceHandoffPolicy, OfficeConfigInputs, officeConfigRoute() (+11 more)

### Community 83 - "own-work.ts"
Cohesion: 0.11
Nodes (26): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+18 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.15
Nodes (36): OFFICE_REPOSITORY, positive(), repo, requireProof(), sha(), TrialGitHub, web, beforeIssue() (+28 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+48 more)

### Community 86 - "project-graphql.ts"
Cohesion: 0.08
Nodes (44): cardFieldValuesFrom(), cardsAtStatus(), cardStatusFrom(), Execute, IncompleteCardStatusRead, projectGraphql(), SelectedFieldValue, StatusTarget (+36 more)

### Community 87 - "Engine"
Cohesion: 0.08
Nodes (11): OPERATOR_LOGIN, ResumeProject, assignProducedIssue(), ProducedIssue, Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner() (+3 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (42): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+34 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (84): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), QuestionRound(), lessonIssueFeedback(), LessonShape(), LABELS (+76 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 92 - ".getEffect"
Cohesion: 0.08
Nodes (62): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+54 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.11
Nodes (35): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime (+27 more)

### Community 95 - "observed.ts"
Cohesion: 0.06
Nodes (57): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+49 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (13): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse (+5 more)

### Community 98 - "digest"
Cohesion: 0.08
Nodes (39): ClaimStore, originalClaimIds(), originalClaims(), originalAlertClaimRows(), enqueueMetadataRecovery(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA() (+31 more)

### Community 99 - ".transaction"
Cohesion: 0.08
Nodes (59): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), document(), featureRoot(), DiscoverySchema, FeatureCommandSchema (+51 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "draft-provenance.ts"
Cohesion: 0.15
Nodes (22): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+14 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (95): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+87 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 104 - "security.ts"
Cohesion: 0.04
Nodes (82): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+74 more)

### Community 105 - "identity-runtime.ts"
Cohesion: 0.06
Nodes (41): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceAppPrincipals (+33 more)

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
Nodes (62): slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, savePickup(), TRIAGE_CHAT, intakeMembership(), movedHeadNote() (+54 more)

### Community 110 - "quota-governor.ts"
Cohesion: 0.09
Nodes (21): bindGitHubRunner(), Runner, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope, CORE_RESERVE (+13 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "offices.ts"
Cohesion: 0.08
Nodes (15): ConversationRetry, reconcileConversation(), QuestionNotifications, GitHubCalls, leadershipContext(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), knowledgeEntries() (+7 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): savedSourceEvidence(), accessibilitySources(), dailyCheckpointRoute(), Project, assertSourceReviewCommand(), contains(), identity, inventory (+10 more)

### Community 116 - "time-readback.ts"
Cohesion: 0.20
Nodes (9): Attempt, Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime() (+1 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (54): BaselineClaim, readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+46 more)

### Community 119 - "knowledge.ts"
Cohesion: 0.09
Nodes (51): guidanceExcerpt(), LessonBrainAudit, LessonBrainOverlap, lessonForProject(), INSTALLED, installedLesson(), appliesAtStage(), appliesToProject() (+43 more)

### Community 120 - "original-git.ts"
Cohesion: 0.11
Nodes (45): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+37 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.14
Nodes (21): configureNotices(), retryRecipientLookup(), lookupSentNothing(), requeueWaitedImplement(), declineLessonIssue(), reactivateLesson(), retireLesson(), decideOfficeProposal() (+13 more)

### Community 123 - "outbox.ts"
Cohesion: 0.06
Nodes (60): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+52 more)

### Community 124 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.08
Nodes (29): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+21 more)

### Community 126 - "github/issue-publication.ts"
Cohesion: 0.09
Nodes (39): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same(), closingPull() (+31 more)

### Community 127 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 128 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (31): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "sealed-source-capture.ts"
Cohesion: 0.27
Nodes (10): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+2 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (32): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+24 more)

### Community 136 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 137 - "GitHubOperations"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 138 - "bot-redo/reconcile.ts"
Cohesion: 0.26
Nodes (17): matchesRedo(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+9 more)

### Community 139 - "azure.ts"
Cohesion: 0.11
Nodes (31): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+23 more)

### Community 140 - "request.ts"
Cohesion: 0.13
Nodes (29): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload (+21 more)

### Community 141 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 143 - "github-delivery.ts"
Cohesion: 0.04
Nodes (138): currentBoundWorker(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+130 more)

### Community 144 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (29): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson() (+21 more)

### Community 145 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "hasUncertainEffects"
Cohesion: 0.12
Nodes (25): Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks() (+17 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.17
Nodes (18): awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts(), ISSUE_KEY, Acc, bump() (+10 more)

### Community 153 - "projects.ts"
Cohesion: 0.08
Nodes (25): project, [projectId, jobId, ...extra], [id, job, ...extra], project, intakeLocation(), DATA, LEGACY_JIRA_CONNECTION, file (+17 more)

### Community 154 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 155 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (25): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait() (+17 more)

### Community 156 - "inventory-startup-wait.ts"
Cohesion: 0.38
Nodes (6): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedReviewRepair()

### Community 157 - "contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 158 - "app-config.ts"
Cohesion: 0.09
Nodes (33): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+25 more)

### Community 159 - "readBoundedNoFollowSync"
Cohesion: 0.12
Nodes (22): ghLogCacheEvidence(), done(), readBoundedNoFollowSync(), contractCli(), accountKey(), attachments, classifyRefusal(), confirmedRefusal() (+14 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 161 - "ref_node_path"
Cohesion: 0.05
Nodes (60): file, folder, logs, root, recoverCTOInput(), Candidate, MISSING_SAVED_PLAN, historicalApprovals (+52 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.16
Nodes (16): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+8 more)

### Community 163 - "settle-incidents.ts"
Cohesion: 0.11
Nodes (23): ActionStores, assessResumes(), Standing, recoveryBreakdown(), admittedId(), resumeAdmitted(), absent(), NEVER_ENABLED (+15 more)

### Community 164 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 165 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "ref_node_util"
Cohesion: 0.06
Nodes (54): verifyQuotaWriterReview(), quotaProposal(), effectId, input, sha256, verifyOriginalLead(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+46 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "github.ts"
Cohesion: 0.15
Nodes (15): boardReadFailure(), withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription() (+7 more)

### Community 172 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 176 - "admit-improvement.ts"
Cohesion: 0.10
Nodes (50): hasIssueBody(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue(), find() (+42 more)

### Community 178 - "StageResult"
Cohesion: 0.06
Nodes (62): NOT_AT_TARGET, activeRetry(), CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions() (+54 more)

### Community 180 - "dependencies.ts"
Cohesion: 0.12
Nodes (33): requireDeliveryAuthority(), assertMayMutate(), legacyRecovery(), botAccount(), LABEL, readBotClosure(), retirable(), retire() (+25 more)

### Community 181 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.14
Nodes (22): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+14 more)

### Community 185 - "ownedPath"
Cohesion: 0.05
Nodes (65): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), NativeAction, passiveEvents, passiveItems (+57 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (25): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+17 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 189 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 190 - "transport.ts"
Cohesion: 0.12
Nodes (18): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+10 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 196 - "incidents/routes.ts"
Cohesion: 0.10
Nodes (22): DISMISSAL_CITATIONS, dismissalRequest(), PACKET_EVENTS, ResolvedWrite, WriteRequest, readRepairIssue(), incidentsRoute(), packetOf() (+14 more)

### Community 197 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 198 - "marker-correction.ts"
Cohesion: 0.07
Nodes (64): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+56 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (25): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+17 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.05
Nodes (53): ConversationResultSchema, followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), canFileGithubIssue(), implementationWorkerContext() (+45 more)

### Community 221 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (65): noticeState(), queueMergeNotice(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+57 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `worker-runtime.ts`, `metadata-admission.ts`, `board-preflight.ts`, `HistoryRefusal`, `requests.ts`, `OfficeSnapshot`, `retrospective-subject.ts`, `implementation-recovery.ts`, `office-lessons.ts`, `ref_node_crypto`, `decide-review.ts`, `checkedProjectKey`, `resume-arrivals.ts`, `judge-resumes.ts`, `investigations/ledger.ts`, `stopped-record.ts`, `currentAssignment`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `process.ts`, `index.ts`, `deploy.ts`, `.emit`, `incidents.ts`, `scheduled-work.ts`, `closeout-recovery.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `ITDeskBlockers.tsx`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `Ticket`, `bot-redo/ledger.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `trial-proof.ts`, `TicketJob`, `activeEffectId`, `coordination-pump.ts`, `time-scope.ts`, `trial-checkpoint.ts`, `queue-repairs.ts`, `restart-writer.ts`, `features/commands.ts`, `jiraBinding`, `office-authors.ts`, `tracking-issue.ts`, `covered-alert/observe.ts`, `pilot-delivery.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `accept-retrospective.ts`, `ref_zod`, `jira-azure/issue-publication.ts`, `repair-publisher.ts`, `trial-comment.ts`, `jira-time.ts`, `publication.ts`, `own-work.ts`, `trial-provider.ts`, `project-graphql.ts`, `Engine`, `daily-cto.ts`, `scheduler.ts`, `classify-marked-commits.ts`, `.getEffect`, `write-boundary.ts`, `observed.ts`, `digest`, `.transaction`, `observe-github-merges.ts`, `draft-provenance.ts`, `linked-pickup.ts`, `identity-runtime.ts`, `continue-access-only-plan.ts`, `jira-stage.ts`, `session-bridge.ts`, `state-parts.ts`, `offices.ts`, `source-review-boundary.ts`, `time-readback.ts`, `source-review-evidence.ts`, `knowledge.ts`, `original-git.ts`, `http/commands.ts`, `outbox.ts`, `github/issue-publication.ts`, `cost-ledger.ts`, `GitHubOperations`, `bot-redo/reconcile.ts`, `azure.ts`, `request.ts`, `record-push.ts`, `github-delivery.ts`, `weekly-rollup.ts`, `hasUncertainEffects`, `sign-in-unpark.ts`, `inventory-startup-wait.ts`, `app-config.ts`, `readBoundedNoFollowSync`, `ref_node_path`, `ref_node_util`, `github.ts`, `admit-improvement.ts`, `StageResult`, `dependencies.ts`, `retire-backlogged.ts`, `ownedPath`, `marker-correction.ts`, `ticket-evidence.ts`, `Execute`, `agents.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `InspectorContent.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06713688610240334 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `cost-ledger.ts`, `worker-runtime.ts`, `board-preflight.ts`, `requests.ts`, `GitHubOperations`, `implementation-recovery.ts`, `azure.ts`, `request.ts`, `record-push.ts`, `ref_node_crypto`, `github-delivery.ts`, `checkedProjectKey`, `weekly-rollup.ts`, `judge-resumes.ts`, `projects.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `readBoundedNoFollowSync`, `ref_node_path`, `settle-incidents.ts`, `closeout-recovery.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `Ticket`, `github.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `TicketJob`, `StageResult`, `coordination-pump.ts`, `dependencies.ts`, `activeEffectId`, `queue-repairs.ts`, `restart-writer.ts`, `retire-backlogged.ts`, `shared.ts`, `jiraBinding`, `ownedPath`, `tracking-issue.ts`, `deploy-plan.ts`, `pilot-delivery.ts`, `incidents/routes.ts`, `ticket-evidence.ts`, `ref_zod`, `jira-azure/issue-publication.ts`, `CommandRegistry`, `repair-publisher.ts`, `call-scope.ts`, `jira-time.ts`, `publication.ts`, `trial-provider.ts`, `project-graphql.ts`, `Engine`, `agents.ts`, `.getEffect`, `assignment-poll.ts`, `source-scan-archive.ts`, `digest`, `.transaction`, `observe-github-merges.ts`, `identity-runtime.ts`, `continue-access-only-plan.ts`, `quota-governor.ts`, `session-bridge.ts`, `trial-proof.ts`, `time-readback.ts`, `source-review-evidence.ts`, `original-git.ts`, `http/commands.ts`, `github/issue-publication.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.060694579681921455 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `worker-runtime.ts`, `metadata-admission.ts`, `board-preflight.ts`, `HistoryRefusal`, `readiness/failed-check-diagnosis.ts`, `requests.ts`, `retrospective-subject.ts`, `implementation-recovery.ts`, `bot-redo/reconcile.ts`, `request.ts`, `record-push.ts`, `decide-review.ts`, `github-delivery.ts`, `OfficeSnapshot`, `resume-arrivals.ts`, `hasUncertainEffects`, `currentAssignment`, `metadata-recheck-cards.ts`, `sign-in-unpark.ts`, `conversations/conversations.ts`, `readBoundedNoFollowSync`, `ref_node_path`, `incidents.ts`, `scheduled-work.ts`, `recovery-read-scope.ts`, `closeout-recovery.ts`, `ref_node_util`, `bot-redo/ledger.ts`, `activeEffectId`, `StageResult`, `coordination-pump.ts`, `dependencies.ts`, `queue-repairs.ts`, `restart-writer.ts`, `shared.ts`, `ownedPath`, `retire-backlogged.ts`, `tracking-issue.ts`, `covered-alert/observe.ts`, `pilot-delivery.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `marker-correction.ts`, `officeTime`, `ref_zod`, `call-scope.ts`, `trial-comment.ts`, `project-graphql.ts`, `scheduler.ts`, `assignment-poll.ts`, `digest`, `observe-github-merges.ts`, `draft-provenance.ts`, `linked-pickup.ts`, `original-git.ts`, `outbox.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056427015250544665 - nodes in this community are weakly interconnected._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06161518661518661 - nodes in this community are weakly interconnected._