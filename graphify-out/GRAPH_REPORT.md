# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1779 files · ~790,113 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9753 nodes · 44803 edges · 211 communities (203 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1364 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94dc2deb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies.ts
- worker-runtime.ts
- digest
- lane-effect.ts
- repair-selection.ts
- HistoryRefusal
- qa/assignment.ts
- redactEvidence
- OfficeSnapshot
- run-retrospective.ts
- artifact
- Button
- incidents/routes.ts
- .activeClaims
- github-context.ts
- ref_node_crypto
- App.tsx
- MapView.tsx
- resume-arrivals.ts
- incidents.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- timing/timing.ts
- sanitize
- process.ts
- service-health.ts
- index.ts
- ref_zod
- OfficeScene.tsx
- shared.ts
- incidents.ts
- scheduled-work.ts
- it-specialist.ts
- stopped-record.ts
- engine.ts
- source-review-evidence.ts
- Outbox.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- automation-merge.ts
- cms-handoff/ledger.ts
- deploy-command.ts
- cms-handoff/capture.ts
- evidence.ts
- run-accounting.ts
- github/issue-publication.ts
- .emit
- Coordinator
- command.ts
- retired-completion.ts
- activeEffectId
- .getEffect
- call-scope.ts
- TicketJob
- repair-activation.ts
- project-graphql.ts
- deploy-plan.ts
- covered-alert/observe.ts
- restart-writer.ts
- scheduled-captures.ts
- OfficeSnapshot
- record-trigger.ts
- blocker-followups.ts
- retrospective-subject.ts
- app-config.ts
- officeTime
- retry-entry.ts
- maintenance/maintenance.ts
- bare-value.ts
- projects.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- assertDeliveryMayMutate
- brain-maintenance.ts
- backup-stores.ts
- StageResult
- own-work.ts
- writer-admission.ts
- review-dependencies.ts
- quota-writer-attribution.ts
- closeout-recovery.ts
- clock.ts
- scheduler.ts
- index.tsx
- classify-marked-commits.ts
- jiraBinding
- common.cjs
- write-boundary.ts
- LearningSubject
- merge-wiki-sync.cjs
- holdReason
- time-scope.ts
- features.ts
- observe-github-merges.ts
- installation-token.ts
- linked-pickup.ts
- QuestionStepper.tsx
- security.ts
- retrospective-facts.ts
- coordination.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- jira-stage.ts
- local-history.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- unsent-time.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- daily-cto.ts
- Ticket
- quota-governor.ts
- featureById
- GitHubDelivery
- cost-ledger.ts
- poll-timings.ts
- DeploymentFence
- session-bridge.ts
- harness-baseline.ts
- controller-runtime.ts
- accessibility-sources.ts
- pnpm-age-violation.ts
- marker-correction.ts
- redact-evidence.ts
- bot-redo/reconcile.ts
- project-bindings.ts
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- owner-merged-stopped.ts
- prepareComparisonPacket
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
- pre-tool-command-inventory.ts
- compare-handoffs.ts
- contract.ts
- bot-redo/ledger.ts
- readBoundedNoFollowSync
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- store/effects.ts
- RecoveryReadEvidence
- ITDeskBlockers.tsx
- claude-session-inventory.ts
- call-ledger.ts
- repoRoot
- workflow-log/capture.ts
- reconcile-merges.cjs
- .observe
- refresh-issue-state.cjs
- restoreInPlace
- readRepo
- useLiveTiming.ts
- admit-improvement.ts
- original-claims.ts
- workKey
- InspectorContent.tsx
- github-delivery.ts
- SessionBridge
- cms-source-coverage.ts
- contracts/failed-check-diagnosis.ts
- Effects
- source-comparison-packet.ts
- receipt.ts
- validate_pr_body.cjs
- jira-attempts.ts
- command-registry.ts
- json-layers.ts
- write-credential-scope.ts
- extract-worker.mjs
- install-service.mjs
- validate_wiki_pr_body.cjs
- cto-replacement-resolution.ts
- JiraWorklogTransport
- marker-correction-task.ts
- ticket-evidence.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- launch-profile.ts
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 679 edges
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
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (211 total, 8 thin omitted)

### Community 0 - "dependencies.ts"
Cohesion: 0.16
Nodes (28): compatible(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), approvedDelivery(), bindDelivery(), featureEffectGate() (+20 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (67): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), diagnosticContext(), concernsInvestigation(), assignmentSubject(), lessonPurpose() (+59 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (120): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+112 more)

### Community 3 - "lane-effect.ts"
Cohesion: 0.11
Nodes (42): basePreflightLane(), resumeBasePreflightBoard(), readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+34 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.08
Nodes (38): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, effort, pin, policy (+30 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.08
Nodes (47): boundedOutput(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryBudget, HistoryLimits, historyLimits (+39 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 7 - "redactEvidence"
Cohesion: 0.06
Nodes (65): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+57 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (94): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+86 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.11
Nodes (41): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+33 more)

### Community 10 - "artifact"
Cohesion: 0.08
Nodes (60): unchangedSinceAccepted(), parkUnadmittedMetadata(), dispatchLeadAssessment(), unadmitted(), pushArguments(), Candidate, recordedPush(), assertPostConflictFiles() (+52 more)

### Community 11 - "Button"
Cohesion: 0.06
Nodes (62): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), authors, FeatureConversation() (+54 more)

### Community 12 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (74): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+66 more)

### Community 13 - ".activeClaims"
Cohesion: 0.08
Nodes (44): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+36 more)

### Community 14 - "github-context.ts"
Cohesion: 0.06
Nodes (94): RefusalPickupParkFailure, assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+86 more)

### Community 15 - "ref_node_crypto"
Cohesion: 0.08
Nodes (41): ConversationRetry, reconcileConversation(), packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), helperTelemetry() (+33 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (62): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+54 more)

### Community 17 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+53 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): coveredAuthority(), deliveryAdmission(), deliveryHumanHeld(), dependencyEligibility(), live(), retirementHold(), settledWrites(), canonical() (+61 more)

### Community 19 - "incidents.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (23): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+15 more)

### Community 21 - "work.ts"
Cohesion: 0.10
Nodes (26): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+18 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.05
Nodes (83): decidedFor(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector, CheckpointEligibility (+75 more)

### Community 23 - "assignments.ts"
Cohesion: 0.09
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+17 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (43): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+35 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (92): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+84 more)

### Community 26 - "timing/timing.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 27 - "sanitize"
Cohesion: 0.04
Nodes (77): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+69 more)

### Community 28 - "process.ts"
Cohesion: 0.10
Nodes (33): [id, job, ...extra], project, approveFeature(), mutation(), artifactPath(), digest(), document(), featureRoot() (+25 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (27): githubAuthError(), quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure (+19 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (52): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+44 more)

### Community 31 - "ref_zod"
Cohesion: 0.07
Nodes (60): Body, DeploymentFenceState, fenceTokenDigest(), checkRepairTarget(), health, ControllerEffects, DEPLOY_PROJECT, abandon() (+52 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 33 - "shared.ts"
Cohesion: 0.04
Nodes (67): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding() (+59 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (55): deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest() (+47 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.04
Nodes (98): capabilityBlockedReviews(), latestReviews(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction() (+90 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "engine.ts"
Cohesion: 0.04
Nodes (46): nextAttemptAt(), noQuotaHold, ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly() (+38 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (55): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+47 more)

### Community 40 - "Outbox.tsx"
Cohesion: 0.07
Nodes (39): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+31 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (60): project, [projectId, jobId, ...extra], privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+52 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), classifyStop() (+63 more)

### Community 44 - "automation-merge.ts"
Cohesion: 0.22
Nodes (16): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), merge() (+8 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.16
Nodes (21): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+13 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.10
Nodes (48): readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status() (+40 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "evidence.ts"
Cohesion: 0.24
Nodes (11): investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource() (+3 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.06
Nodes (48): BoundedRead, CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES, CacheWriteDuration, CODEX_ROWS, codexPriceRef() (+40 more)

### Community 50 - "github/issue-publication.ts"
Cohesion: 0.05
Nodes (50): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same() (+42 more)

### Community 51 - ".emit"
Cohesion: 0.06
Nodes (61): currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), settle() (+53 more)

### Community 52 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (40): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+32 more)

### Community 54 - "retired-completion.ts"
Cohesion: 0.13
Nodes (18): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 55 - "activeEffectId"
Cohesion: 0.10
Nodes (49): Execute, CommentIntent, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), commentAuthor() (+41 more)

### Community 56 - ".getEffect"
Cohesion: 0.05
Nodes (69): rejectStalePromotions(), ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue (+61 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.11
Nodes (36): boardReadFailure(), failed(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+28 more)

### Community 58 - "TicketJob"
Cohesion: 0.03
Nodes (147): recoverCTOInput(), outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), NativeAction (+139 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.14
Nodes (37): ActiveEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+29 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.09
Nodes (62): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+54 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (45): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+37 more)

### Community 62 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (49): coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert() (+41 more)

### Community 63 - "restart-writer.ts"
Cohesion: 0.11
Nodes (33): quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+25 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (54): admissionBlocker(), automaticPickupStatus(), promotionWait(), dashboardBlock(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+46 more)

### Community 65 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (43): label(), personaContext(), DailyCTOSummary, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+35 more)

### Community 66 - "record-trigger.ts"
Cohesion: 0.13
Nodes (39): isBlocking(), learningDigest(), improvementIntakeGate(), captureLearning(), recordLearningOpportunity(), baselined(), baselineLearning(), expireLearningPackets() (+31 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+51 more)

### Community 68 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (43): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, maintenanceSubject(), MaintenanceSubjectFacts, clip(), maintenanceBlockedId(), MaintenanceCandidate (+35 more)

### Community 69 - "app-config.ts"
Cohesion: 0.11
Nodes (30): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+22 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (107): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+99 more)

### Community 71 - "retry-entry.ts"
Cohesion: 0.17
Nodes (23): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+15 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (31): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+23 more)

### Community 73 - "bare-value.ts"
Cohesion: 0.15
Nodes (26): bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt(), SIMPLE (+18 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (76): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+68 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (27): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+19 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (49): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+41 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 79 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (45): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), assertDeliveryMayMutate() (+37 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "StageResult"
Cohesion: 0.11
Nodes (24): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), unresolvedVerification(), savedQAResult() (+16 more)

### Community 83 - "own-work.ts"
Cohesion: 0.16
Nodes (17): finishedSubjectResolution(), ACTIVE, AttemptBody, AttemptRow, completedStageResult(), hasUnverifiedTransition(), IN_FLIGHT, LIVE_WORKER (+9 more)

### Community 84 - "writer-admission.ts"
Cohesion: 0.21
Nodes (24): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+16 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (38): [cmd,...rawArgs], AppTrialCommandIO, ActiveRelease, readActiveRelease(), INVENTORY_FILE, recordActive(), releasePaths(), approvedTargets() (+30 more)

### Community 86 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (23): done(), readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt() (+15 more)

### Community 87 - "closeout-recovery.ts"
Cohesion: 0.08
Nodes (52): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+44 more)

### Community 88 - "clock.ts"
Cohesion: 0.08
Nodes (25): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+17 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.10
Nodes (20): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+12 more)

### Community 90 - "index.tsx"
Cohesion: 0.07
Nodes (62): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), lessonIssueFeedback(), LABELS, LessonReviewActions(), submit(), useLessonReviewState() (+54 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): Classification, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 92 - "jiraBinding"
Cohesion: 0.06
Nodes (88): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+80 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.08
Nodes (44): GitHubAppConfig, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, AMBIENT_TOKENS, appCredential() (+36 more)

### Community 95 - "LearningSubject"
Cohesion: 0.09
Nodes (35): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), LessonBrainAudit (+27 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "holdReason"
Cohesion: 0.06
Nodes (84): readBoundRecovery(), readBoundResult(), inspect(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+76 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 99 - "features.ts"
Cohesion: 0.06
Nodes (67): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema (+59 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "installation-token.ts"
Cohesion: 0.12
Nodes (18): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+10 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (94): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+86 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 104 - "security.ts"
Cohesion: 0.06
Nodes (46): BareValue, AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 105 - "retrospective-facts.ts"
Cohesion: 0.13
Nodes (22): ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), MaintenancePacketSection, clip(), PACKET_LIMIT (+14 more)

### Community 106 - "coordination.ts"
Cohesion: 0.11
Nodes (30): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), BrainFollowup, legacy, reconcileContinuations(), pruneCompletedReads(), READ_OPERATIONS (+22 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "jira-stage.ts"
Cohesion: 0.05
Nodes (74): MAX_SIGN_IN_UNPARKS, waitingStep(), reviewInstructions(), intakeMembership(), movedHeadNote(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume() (+66 more)

### Community 110 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, file, project, root, InFlightOperations, projectById(), Offices

### Community 115 - "knowledge.ts"
Cohesion: 0.06
Nodes (42): curateLesson(), Curation, CurationAction, mergeEvidence(), deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE (+34 more)

### Community 116 - "unsent-time.ts"
Cohesion: 0.17
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), clearUnsent() (+7 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.14
Nodes (31): digest(), officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection (+23 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (40): readQuotaCandidate(), fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), remoteRefs() (+32 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.07
Nodes (49): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+41 more)

### Community 123 - "daily-cto.ts"
Cohesion: 0.09
Nodes (28): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+20 more)

### Community 124 - "Ticket"
Cohesion: 0.07
Nodes (48): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+40 more)

### Community 125 - "quota-governor.ts"
Cohesion: 0.07
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, CORE_RESERVE, PROBE_INTERVAL_MS, QuotaGovernor (+15 more)

### Community 126 - "featureById"
Cohesion: 0.13
Nodes (11): featureById(), Link, linkFeature(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner (+3 more)

### Community 127 - "GitHubDelivery"
Cohesion: 0.05
Nodes (70): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+62 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "controller-runtime.ts"
Cohesion: 0.15
Nodes (14): projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController() (+6 more)

### Community 134 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (21): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+13 more)

### Community 135 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 136 - "marker-correction.ts"
Cohesion: 0.16
Nodes (25): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+17 more)

### Community 137 - "redact-evidence.ts"
Cohesion: 0.13
Nodes (17): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent() (+9 more)

### Community 138 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.08
Nodes (43): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+35 more)

### Community 140 - "request.ts"
Cohesion: 0.16
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (12): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+12 more)

### Community 144 - "prepareComparisonPacket"
Cohesion: 0.17
Nodes (10): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), historyEligibility(), originalCoverage(), prepareComparisonPacket(), prepareSourceEvidence() (+2 more)

### Community 145 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "run.ts"
Cohesion: 0.22
Nodes (14): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+6 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 153 - "provider-evidence.ts"
Cohesion: 0.10
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 154 - "audit.ts"
Cohesion: 0.20
Nodes (17): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+9 more)

### Community 155 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 158 - "bot-redo/ledger.ts"
Cohesion: 0.34
Nodes (12): assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+4 more)

### Community 159 - "readBoundedNoFollowSync"
Cohesion: 0.17
Nodes (16): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+8 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (27): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+19 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (23): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+15 more)

### Community 163 - "store/effects.ts"
Cohesion: 0.15
Nodes (13): privateIdentity(), RepairAction, repairAction(), Bot, Access, repairPublisher(), RepairTransport, Request (+5 more)

### Community 165 - "ITDeskBlockers.tsx"
Cohesion: 0.38
Nodes (8): followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps()

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "workflow-log/capture.ts"
Cohesion: 0.16
Nodes (17): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+9 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - ".observe"
Cohesion: 0.21
Nodes (7): GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, QuotaGate

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "readRepo"
Cohesion: 0.10
Nodes (38): conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), closesIssue(), linkedBody(), linkPR(), DependabotPR (+30 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 177 - "original-claims.ts"
Cohesion: 0.30
Nodes (10): ClaimStore, originalClaimIds(), originalClaims(), admissionMarker(), ClaimStore, hasDispatchEvidence(), originalAlertClaimRows(), stampAlertAdmissionOnlyClaim() (+2 more)

### Community 178 - "workKey"
Cohesion: 0.04
Nodes (115): assessmentSubject(), assessOriginal(), privatePath(), checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+107 more)

### Community 179 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (75): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), FeatureList(), BrainDrawer() (+67 more)

### Community 180 - "github-delivery.ts"
Cohesion: 0.04
Nodes (146): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), restartStoppedWriters(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job (+138 more)

### Community 181 - "SessionBridge"
Cohesion: 0.29
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "cms-source-coverage.ts"
Cohesion: 0.16
Nodes (17): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime(), cmsSourceCoverageView() (+9 more)

### Community 183 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.44
Nodes (8): describe(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 184 - "Effects"
Cohesion: 0.09
Nodes (34): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+26 more)

### Community 185 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 186 - "receipt.ts"
Cohesion: 0.22
Nodes (8): file, hash, LogReceipt, number, ownerSchema, reasonSchema, receiptSchema, written

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+18 more)

### Community 189 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 190 - "json-layers.ts"
Cohesion: 0.36
Nodes (6): decode(), evenRunBefore(), LayerString, opensValue(), SIMPLE, strings()

### Community 191 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "cto-replacement-resolution.ts"
Cohesion: 0.60
Nodes (3): ctoInputIdentityMatches(), ctoInputRecovered(), ctoReplacementResolution()

### Community 198 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (37): Candidate, Owner, assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep (+29 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "launch-profile.ts"
Cohesion: 0.40
Nodes (7): auditGhOptions, config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 217 - "agents.ts"
Cohesion: 0.03
Nodes (83): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+75 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `dependencies.ts`, `worker-runtime.ts`, `digest`, `lane-effect.ts`, `HistoryRefusal`, `redactEvidence`, `run-retrospective.ts`, `artifact`, `.activeClaims`, `github-context.ts`, `ref_node_crypto`, `resume-arrivals.ts`, `incidents.ts`, `investigations/ledger.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `sanitize`, `process.ts`, `index.ts`, `ref_zod`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `engine.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `automation-merge.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `evidence.ts`, `run-accounting.ts`, `github/issue-publication.ts`, `.emit`, `command.ts`, `retired-completion.ts`, `activeEffectId`, `.getEffect`, `TicketJob`, `repair-activation.ts`, `project-graphql.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `scheduled-captures.ts`, `OfficeSnapshot`, `record-trigger.ts`, `blocker-followups.ts`, `retrospective-subject.ts`, `retry-entry.ts`, `maintenance/maintenance.ts`, `trial-comment.ts`, `jira-time.ts`, `assertDeliveryMayMutate`, `brain-maintenance.ts`, `StageResult`, `own-work.ts`, `writer-admission.ts`, `closeout-recovery.ts`, `clock.ts`, `scheduler.ts`, `classify-marked-commits.ts`, `jiraBinding`, `write-boundary.ts`, `LearningSubject`, `holdReason`, `time-scope.ts`, `features.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `retrospective-facts.ts`, `coordination.ts`, `jira-stage.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `knowledge.ts`, `unsent-time.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `http/commands.ts`, `daily-cto.ts`, `Ticket`, `quota-governor.ts`, `featureById`, `GitHubDelivery`, `cost-ledger.ts`, `session-bridge.ts`, `controller-runtime.ts`, `accessibility-sources.ts`, `marker-correction.ts`, `bot-redo/reconcile.ts`, `project-bindings.ts`, `request.ts`, `control-store.ts`, `run.ts`, `bot-redo/ledger.ts`, `pre-tool-vendor-readback.ts`, `store/effects.ts`, `.observe`, `readRepo`, `admit-improvement.ts`, `original-claims.ts`, `workKey`, `github-delivery.ts`, `SessionBridge`, `Effects`, `source-comparison-packet.ts`, `jira-attempts.ts`, `write-credential-scope.ts`, `cto-replacement-resolution.ts`, `marker-correction-task.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03751023751023751 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `dependencies.ts`, `cost-ledger.ts`, `digest`, `lane-effect.ts`, `session-bridge.ts`, `controller-runtime.ts`, `accessibility-sources.ts`, `redactEvidence`, `marker-correction.ts`, `worker-runtime.ts`, `artifact`, `project-bindings.ts`, `request.ts`, `incidents/routes.ts`, `.activeClaims`, `ref_node_crypto`, `assignments.ts`, `pre-tool-command-inventory.ts`, `service-health.ts`, `index.ts`, `readBoundedNoFollowSync`, `ref_zod`, `shared.ts`, `pre-tool-vendor-readback.ts`, `engine.ts`, `source-review-evidence.ts`, `.observe`, `ticket-stage-runner.ts`, `cms-handoff/ledger.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `workKey`, `.emit`, `github-delivery.ts`, `github/issue-publication.ts`, `retired-completion.ts`, `SessionBridge`, `Effects`, `.getEffect`, `TicketJob`, `call-scope.ts`, `project-graphql.ts`, `deploy-plan.ts`, `jira-attempts.ts`, `restart-writer.ts`, `command-registry.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `jira-time.ts`, `assertDeliveryMayMutate`, `brain-maintenance.ts`, `closeout-recovery.ts`, `clock.ts`, `agents.ts`, `jiraBinding`, `write-boundary.ts`, `holdReason`, `features.ts`, `coordination.ts`, `session-bridge.ts`, `unsent-time.ts`, `original-git.ts`, `http/commands.ts`, `Ticket`, `featureById`, `GitHubDelivery`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04985337243401759 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `dependencies.ts`, `digest`, `lane-effect.ts`, `HistoryRefusal`, `OfficeSnapshot`, `marker-correction.ts`, `artifact`, `bot-redo/reconcile.ts`, `request.ts`, `github-context.ts`, `owner-merged-stopped.ts`, `App.tsx`, `resume-arrivals.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `sanitize`, `bot-redo/ledger.ts`, `shared.ts`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `automation-merge.ts`, `readRepo`, `original-claims.ts`, `workKey`, `.emit`, `github-delivery.ts`, `InspectorContent.tsx`, `activeEffectId`, `Effects`, `call-scope.ts`, `contracts/failed-check-diagnosis.ts`, `project-graphql.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `record-trigger.ts`, `retrospective-subject.ts`, `marker-correction-task.ts`, `retry-entry.ts`, `officeTime`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `assertDeliveryMayMutate`, `StageResult`, `writer-admission.ts`, `closeout-recovery.ts`, `scheduler.ts`, `holdReason`, `observe-github-merges.ts`, `linked-pickup.ts`, `coordination.ts`, `jira-stage.ts`, `original-git.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `lane-effect.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1135593220338983 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07653061224489796 - nodes in this community are weakly interconnected._