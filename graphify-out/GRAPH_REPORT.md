# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1776 files · ~787,166 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9720 nodes · 44602 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1363 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65080b88`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pilot-delivery.ts
- worker-runtime.ts
- digest
- board-preflight.ts
- repair-selection.ts
- covered-alert/observe.ts
- report-evidence.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- observe-prs.ts
- AssignmentKnowledge.tsx
- repair-case.ts
- currentAssignment
- handsOff
- .transaction
- App.tsx
- constellation-runtime.ts
- ref_node_crypto
- judge-resumes.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- team-conversation-pump.ts
- authorize.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- Execute
- incidents.ts
- scheduled-work.ts
- it-specialist.ts
- stopped-record.ts
- engine.ts
- source-review-evidence.ts
- lesson-digest.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- github-readiness.ts
- projectPolicy
- deploy-command.ts
- cms-handoff/capture.ts
- vendor-review-readback.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- Coordinator
- ref_zod
- MaintenanceRun
- .getEffect
- tracking-issue.ts
- call-scope.ts
- Store
- repair-activation.ts
- project-graphql.ts
- deploy-plan.ts
- sanitize
- restart-writer.ts
- scheduled-captures.ts
- shared.ts
- backlog-status.ts
- handoff-admission.ts
- record-trigger.ts
- weekly-rollup.ts
- officeTime
- sign-in-unpark.ts
- maintenance/maintenance.ts
- jira-azure/issue-publication.ts
- projects.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- publish-pr.ts
- brain-maintenance.ts
- backup-stores.ts
- Ticket
- read-only-stop.ts
- blocker-followups.ts
- read-inventory.ts
- github-check-selection.ts
- ownedPath
- daily-cto.ts
- scheduler.ts
- index.tsx
- classify-marked-commits.ts
- jiraBinding
- wiki-graph.cjs
- write-boundary.ts
- knowledge-retrieval.ts
- merge-wiki-sync.cjs
- retire-history.ts
- time-scope.ts
- features.ts
- observe-github-merges.ts
- app-config.ts
- linked-pickup.ts
- recover-it-handoff.ts
- security.ts
- retrospective-subject.ts
- coordination.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- setup-stop-cap.ts
- marker-correction.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- store/effects.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- release-marker-check.ts
- archive-plan.cjs
- .emit
- conversations/conversations.ts
- command
- call-ledger.ts
- features/commands.ts
- github-delivery.ts
- cost-ledger.ts
- poll-timings.ts
- github-backlog.ts
- session-bridge.ts
- harness-baseline.ts
- local-config.ts
- accessibility-sources.ts
- notifications.ts
- indeterminate
- redact-evidence.ts
- project-policy.ts
- project-bindings.ts
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- owner-merged-stopped.ts
- SourceScanArchive
- dependencies.ts
- session-scope.ts
- run.ts
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- provider-evidence.ts
- audit.ts
- vendor-issue.ts
- compare-handoffs.ts
- release-unpark.ts
- replay.ts
- source-scan-archive.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- RepairAction
- RecoveryReadEvidence
- canonical
- claude-session-inventory.ts
- incident-command.ts
- common.cjs
- workflow-log/capture.ts
- reconcile-merges.cjs
- jira-to-do.ts
- refresh-issue-state.cjs
- restoreInPlace
- dependency-bots/adopt.ts
- useLiveTiming.ts
- admit-improvement.ts
- transport.ts
- GitHubDelivery
- office-time.ts
- accept-stage-result.ts
- original-evidence.ts
- cms-source-coverage.ts
- offices.ts
- retire-backlogged.ts
- interrupted-work-recovery.ts
- packed-consumer-pnpm.ts
- validate_pr_body.cjs
- jira-attempts.ts
- CommandRegistry
- GitHubOperations
- push-credentials.ts
- extract-worker.mjs
- request-contract.ts
- validate_wiki_pr_body.cjs
- metadata-park-words.ts
- pr-conversation-comment.ts
- OfficeConfigView.tsx
- marker-correction-task.ts
- ticket-evidence.ts
- original-git.ts
- LessonReviewState.tsx
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- launch-profile.ts
- vendor-readback-ownership.ts
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- unblock-brief.ts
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
10. `workKey()` - 141 edges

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

### Community 0 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (35): admissionBlocker(), intakeControls(), IntakeRequest, approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature() (+27 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (79): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), pendingQuotaWriter(), QuotaRestartAuthorization (+71 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (118): ctoInputIdentityMatches(), hasUncertainEffects(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+110 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.07
Nodes (83): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+75 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.08
Nodes (32): ModelRoute, effort, pin, policy, provider, RepairPolicy, RepairRoute, repairRoutes() (+24 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (98): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+90 more)

### Community 6 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+15 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (105): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+97 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (111): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, stoppedDeliveryTitle(), writerOutbox(), legacyPRInventoryCountError, jiraQueueProgress() (+103 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (42): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+34 more)

### Community 10 - "observe-prs.ts"
Cohesion: 0.21
Nodes (18): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+10 more)

### Community 11 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (19): guidanceExcerpt(), ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText() (+11 more)

### Community 12 - "repair-case.ts"
Cohesion: 0.11
Nodes (30): FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), authorizeRepair(), Check (+22 more)

### Community 13 - "currentAssignment"
Cohesion: 0.05
Nodes (71): assessDeliveryAuthority(), accounting, DeliverySubject, nonDelivery, originalReads, resolveDeliveryWork(), HarnessControl, scheduledReconciliation() (+63 more)

### Community 14 - "handsOff"
Cohesion: 0.04
Nodes (114): findingsBlock(), OPEN_FINDINGS_STOP, handsOff(), DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE, assertRecoveredImplementationApproach() (+106 more)

### Community 15 - ".transaction"
Cohesion: 0.10
Nodes (38): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS (+30 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (80): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), App() (+72 more)

### Community 17 - "constellation-runtime.ts"
Cohesion: 0.06
Nodes (54): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview() (+46 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.11
Nodes (64): ReleasedBy, writerReleaseEvidence(), DeliveryAuthorityInput, admissible(), canonical(), assessResumes(), Standing, CheckpointEligibility (+56 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (37): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+29 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (25): ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+17 more)

### Community 21 - "work.ts"
Cohesion: 0.11
Nodes (22): effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+14 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), decidedFor(), boundedEvidence() (+57 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (31): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+23 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+47 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (98): assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+90 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (20): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+12 more)

### Community 27 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (37): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+29 more)

### Community 28 - "authorize.ts"
Cohesion: 0.09
Nodes (49): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+41 more)

### Community 29 - "service-health.ts"
Cohesion: 0.12
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+13 more)

### Community 30 - "index.ts"
Cohesion: 0.04
Nodes (61): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+53 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (58): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+50 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+59 more)

### Community 33 - "Execute"
Cohesion: 0.09
Nodes (47): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, Execute, protectedAlertOriginal() (+39 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (58): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, lastFailedMailCheck() (+50 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+43 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "engine.ts"
Cohesion: 0.06
Nodes (32): noQuotaHold, ResumeProject, enableNightly(), drainMaintenance(), reconcileMaintenance(), requestMaintenance(), officeCapacity(), Azure (+24 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (30): readRetainedSource(), checkedScope, comparison, immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readCapturedVersion() (+22 more)

### Community 40 - "lesson-digest.ts"
Cohesion: 0.31
Nodes (8): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS, pendingLessonDecisions()

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), ObservedPR (+45 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (65): remember(), Checkpoint, database(), pending(), project, readCheckpoint(), backupDependencies(), record() (+57 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (65): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+57 more)

### Community 44 - "github-readiness.ts"
Cohesion: 0.12
Nodes (33): assessDeliveryEligibility(), deliveryHumanHeld(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire() (+25 more)

### Community 45 - "projectPolicy"
Cohesion: 0.16
Nodes (22): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+14 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.06
Nodes (76): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+68 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 48 - "vendor-review-readback.ts"
Cohesion: 0.14
Nodes (20): investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource() (+12 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.05
Nodes (67): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout (+59 more)

### Community 50 - "EffectIntent"
Cohesion: 0.11
Nodes (20): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher (+12 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (61): currentOutbox(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+53 more)

### Community 52 - "Coordinator"
Cohesion: 0.08
Nodes (4): savePickup(), coordination(), Coordinator, PickupPolicy

### Community 53 - "ref_zod"
Cohesion: 0.08
Nodes (39): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), exists() (+31 more)

### Community 54 - "MaintenanceRun"
Cohesion: 0.08
Nodes (34): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+26 more)

### Community 55 - ".getEffect"
Cohesion: 0.09
Nodes (56): activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), AlertIssue (+48 more)

### Community 56 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (49): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+41 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.06
Nodes (59): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+51 more)

### Community 58 - "Store"
Cohesion: 0.03
Nodes (124): outputs, interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+116 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.08
Nodes (55): ActiveEntry, GitHubAppConfig, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+47 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.11
Nodes (48): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+40 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (34): runningRevision(), runningRevision(), ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+26 more)

### Community 62 - "sanitize"
Cohesion: 0.12
Nodes (26): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery() (+18 more)

### Community 63 - "restart-writer.ts"
Cohesion: 0.12
Nodes (29): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+21 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+37 more)

### Community 65 - "shared.ts"
Cohesion: 0.05
Nodes (76): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+68 more)

### Community 66 - "backlog-status.ts"
Cohesion: 0.11
Nodes (21): disqualifiedPlacements, initialBacklogStatus(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline() (+13 more)

### Community 67 - "handoff-admission.ts"
Cohesion: 0.14
Nodes (31): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+23 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.09
Nodes (47): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+39 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (29): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+21 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (118): officeTime(), checkpointWorkHistory(), Conversation(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure() (+110 more)

### Community 71 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (31): file, folder, logs, root, qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings (+23 more)

### Community 73 - "jira-azure/issue-publication.ts"
Cohesion: 0.16
Nodes (8): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription()

### Community 74 - "projects.ts"
Cohesion: 0.09
Nodes (37): [id, job, ...extra], project, escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), azureSchema (+29 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (37): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+29 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.08
Nodes (51): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+43 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "Ticket"
Cohesion: 0.05
Nodes (53): carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), JiraOperations, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote() (+45 more)

### Community 83 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+27 more)

### Community 84 - "blocker-followups.ts"
Cohesion: 0.21
Nodes (23): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+15 more)

### Community 85 - "read-inventory.ts"
Cohesion: 0.09
Nodes (33): [cmd,...rawArgs], AppTrialCommandIO, readActiveRelease(), INVENTORY_FILE, recordActive(), releasePaths(), approvedTargets(), checked() (+25 more)

### Community 86 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+20 more)

### Community 87 - "ownedPath"
Cohesion: 0.05
Nodes (66): readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+58 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (41): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+33 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (112): lessonDecisionState(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review() (+104 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.13
Nodes (25): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+17 more)

### Community 92 - "jiraBinding"
Cohesion: 0.09
Nodes (59): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), JiraCredential (+51 more)

### Community 93 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): connections(), fs, main(), path, slash(), collect(), add(), frontmatterTarget() (+9 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.07
Nodes (47): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, AMBIENT_TOKENS, appCredential(), ChildCredential (+39 more)

### Community 95 - "knowledge-retrieval.ts"
Cohesion: 0.13
Nodes (15): LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), EvidenceSelection, KnowledgeAssignment (+7 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "retire-history.ts"
Cohesion: 0.33
Nodes (7): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), HistoryRetirement, HistoryRetirementIntent

### Community 98 - "time-scope.ts"
Cohesion: 0.11
Nodes (37): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), publishableEntry(), settlementPending() (+29 more)

### Community 99 - "features.ts"
Cohesion: 0.08
Nodes (44): FeaturePlanningBindings, normalizeRound(), pendingQuestions(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument (+36 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "app-config.ts"
Cohesion: 0.09
Nodes (32): effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp(), positive() (+24 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (76): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, Admission, admit(), admitReadyCards(), IntakeContext (+68 more)

### Community 103 - "recover-it-handoff.ts"
Cohesion: 0.27
Nodes (18): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+10 more)

### Community 104 - "security.ts"
Cohesion: 0.04
Nodes (82): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+74 more)

### Community 105 - "retrospective-subject.ts"
Cohesion: 0.14
Nodes (18): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+10 more)

### Community 106 - "coordination.ts"
Cohesion: 0.09
Nodes (50): pendingCoveredBinding(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+42 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "setup-stop-cap.ts"
Cohesion: 0.12
Nodes (27): currentEnvironmentWait(), environmentWait(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, isSetupStop() (+19 more)

### Community 110 - "marker-correction.ts"
Cohesion: 0.21
Nodes (15): readQuotaCandidate(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), remoteRefs(), localGitRunner() (+7 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.09
Nodes (30): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 113 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 114 - "Offices"
Cohesion: 0.08
Nodes (11): project, [projectId, jobId, ...extra], QuestionNotifications, file, project, root, InFlightOperations, recoveryReadProject() (+3 more)

### Community 115 - "knowledge.ts"
Cohesion: 0.07
Nodes (31): curateLesson(), Curation, CurationAction, mergeEvidence(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+23 more)

### Community 116 - "store/effects.ts"
Cohesion: 0.18
Nodes (18): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+10 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (31): fs, main(), path, { spawnSync }, ensureInside(), hasSymlinkComponent(), substantive(), fieldSpan() (+23 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (16): sourceGap, savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, OpenSourceReview (+8 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (41): officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+33 more)

### Community 120 - "release-marker-check.ts"
Cohesion: 0.15
Nodes (29): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+21 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (41): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback() (+33 more)

### Community 123 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (15): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+7 more)

### Community 124 - "command"
Cohesion: 0.06
Nodes (45): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+37 more)

### Community 125 - "call-ledger.ts"
Cohesion: 0.11
Nodes (12): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+4 more)

### Community 126 - "features/commands.ts"
Cohesion: 0.21
Nodes (20): commandFeature(), reviewQuestions(), assertEnrollable(), applyHarnessAction(), HarnessActionInput, harnessQuestion(), recoveryPreconditions(), recoveryTarget() (+12 more)

### Community 127 - "github-delivery.ts"
Cohesion: 0.04
Nodes (110): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+102 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (33): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+25 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), TriageSettings

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "local-config.ts"
Cohesion: 0.13
Nodes (26): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+18 more)

### Community 134 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (28): previouslyAssigned(), original(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+20 more)

### Community 135 - "notifications.ts"
Cohesion: 0.09
Nodes (29): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+21 more)

### Community 136 - "indeterminate"
Cohesion: 0.15
Nodes (30): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), pullRequestObservation() (+22 more)

### Community 137 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (16): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), ResumeArrivalsInput, absent(), NEVER_ENABLED (+8 more)

### Community 138 - "project-policy.ts"
Cohesion: 0.13
Nodes (21): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, CmsSourceHandoffPolicy, OfficeConfigInputs (+13 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.10
Nodes (34): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+26 more)

### Community 140 - "request.ts"
Cohesion: 0.11
Nodes (49): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), readRepo(), assertAutomationEffects(), rebaseComment() (+41 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.25
Nodes (11): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+3 more)

### Community 143 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 144 - "SourceScanArchive"
Cohesion: 0.21
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 145 - "dependencies.ts"
Cohesion: 0.18
Nodes (18): coveredAuthority(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+10 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "run.ts"
Cohesion: 0.15
Nodes (19): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+11 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 150 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 153 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 154 - "audit.ts"
Cohesion: 0.17
Nodes (20): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+12 more)

### Community 155 - "vendor-issue.ts"
Cohesion: 0.18
Nodes (18): closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+10 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "release-unpark.ts"
Cohesion: 0.36
Nodes (6): checking, MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 158 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 159 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (18): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+31 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 163 - "RepairAction"
Cohesion: 0.39
Nodes (3): RepairAction, RepairTransport, Request

### Community 165 - "canonical"
Cohesion: 0.18
Nodes (19): assertActionableFinding(), matchesScannerObservation(), compareSource(), descriptor(), canonical(), missingSourceKey(), observationMarker(), scopeContains() (+11 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 168 - "common.cjs"
Cohesion: 0.10
Nodes (22): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+14 more)

### Community 169 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+18 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "jira-to-do.ts"
Cohesion: 0.24
Nodes (15): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+7 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "dependency-bots/adopt.ts"
Cohesion: 0.22
Nodes (15): closesIssue(), linkedBody(), linkPR(), dependabotPR(), adoptOne(), DependencyBot, Guard, headGuard() (+7 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 177 - "transport.ts"
Cohesion: 0.19
Nodes (10): ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, WorkflowAuditTransport, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 178 - "GitHubDelivery"
Cohesion: 0.03
Nodes (212): deliveryIntakeBlocker(), observePrerequisites(), closeoutReceipt(), GitHubDelivery, resumeReviewedMerge(), refreshMergeReview(), assertCoreCloseoutCoverage(), Assessment (+204 more)

### Community 179 - "office-time.ts"
Cohesion: 0.10
Nodes (26): GoalProgress, clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds (+18 more)

### Community 180 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (74): currentBoundWorker(), readBoundRecovery(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), metadataCarriedAdvisoryIds(), ownedBefore() (+66 more)

### Community 181 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 182 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (11): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+3 more)

### Community 183 - "offices.ts"
Cohesion: 0.27
Nodes (8): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.12
Nodes (20): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), removeCandidate(), AttestedCloseoutWait, harnessCloseout(), PASSING (+12 more)

### Community 185 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 190 - "GitHubOperations"
Cohesion: 0.33
Nodes (5): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint()

### Community 191 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "request-contract.ts"
Cohesion: 0.24
Nodes (11): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+3 more)

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 196 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 197 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 198 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (39): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+31 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 200 - "original-git.ts"
Cohesion: 0.27
Nodes (7): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Options, originalGit()

### Community 201 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 211 - "vendor-readback-ownership.ts"
Cohesion: 0.46
Nodes (6): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim()

### Community 212 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 217 - "agents.ts"
Cohesion: 0.04
Nodes (74): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+66 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pilot-delivery.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `covered-alert/observe.ts`, `incidents/routes.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `currentAssignment`, `handsOff`, `.transaction`, `ref_node_crypto`, `judge-resumes.ts`, `investigations/ledger.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `authorize.ts`, `index.ts`, `deploy.ts`, `Execute`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `engine.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `github-readiness.ts`, `projectPolicy`, `cms-handoff/capture.ts`, `vendor-review-readback.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `MaintenanceRun`, `.getEffect`, `tracking-issue.ts`, `repair-activation.ts`, `project-graphql.ts`, `sanitize`, `restart-writer.ts`, `scheduled-captures.ts`, `shared.ts`, `backlog-status.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `sign-in-unpark.ts`, `maintenance/maintenance.ts`, `jira-azure/issue-publication.ts`, `trial-comment.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `Ticket`, `read-only-stop.ts`, `blocker-followups.ts`, `ownedPath`, `daily-cto.ts`, `scheduler.ts`, `classify-marked-commits.ts`, `jiraBinding`, `write-boundary.ts`, `retire-history.ts`, `time-scope.ts`, `features.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `recover-it-handoff.ts`, `retrospective-subject.ts`, `coordination.ts`, `setup-stop-cap.ts`, `marker-correction.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `store/effects.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `release-marker-check.ts`, `.emit`, `conversations/conversations.ts`, `command`, `features/commands.ts`, `github-delivery.ts`, `cost-ledger.ts`, `github-backlog.ts`, `session-bridge.ts`, `accessibility-sources.ts`, `notifications.ts`, `indeterminate`, `project-bindings.ts`, `request.ts`, `owner-merged-stopped.ts`, `dependencies.ts`, `run.ts`, `vendor-issue.ts`, `release-unpark.ts`, `pre-tool-vendor-readback.ts`, `dependency-bots/adopt.ts`, `admit-improvement.ts`, `GitHubDelivery`, `accept-stage-result.ts`, `original-evidence.ts`, `offices.ts`, `retire-backlogged.ts`, `interrupted-work-recovery.ts`, `jira-attempts.ts`, `GitHubOperations`, `push-credentials.ts`, `request-contract.ts`, `pr-conversation-comment.ts`, `marker-correction-task.ts`, `ticket-evidence.ts`, `original-git.ts`, `vendor-readback-ownership.ts`, `agents.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04103641456582633 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `pilot-delivery.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `covered-alert/observe.ts`, `OfficeSnapshot`, `indeterminate`, `observe-prs.ts`, `request.ts`, `currentAssignment`, `handsOff`, `owner-merged-stopped.ts`, `dependencies.ts`, `ref_node_crypto`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `release-unpark.ts`, `Execute`, `incidents.ts`, `scheduled-work.ts`, `it-specialist.ts`, `github-readiness.ts`, `dependency-bots/adopt.ts`, `GitHubDelivery`, `assignment-poll.ts`, `accept-stage-result.ts`, `original-evidence.ts`, `MaintenanceRun`, `.getEffect`, `retire-backlogged.ts`, `interrupted-work-recovery.ts`, `call-scope.ts`, `project-graphql.ts`, `restart-writer.ts`, `shared.ts`, `record-trigger.ts`, `marker-correction-task.ts`, `sign-in-unpark.ts`, `officeTime`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `publish-pr.ts`, `github-check-selection.ts`, `ownedPath`, `scheduler.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `retrospective-subject.ts`, `coordination.ts`, `marker-correction.ts`, `release-marker-check.ts`, `github-delivery.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05134158926728586 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `session-bridge.ts`, `accessibility-sources.ts`, `notifications.ts`, `incidents/routes.ts`, `redact-evidence.ts`, `project-bindings.ts`, `repair-case.ts`, `currentAssignment`, `.transaction`, `dependencies.ts`, `assignments.ts`, `vendor-issue.ts`, `authorize.ts`, `service-health.ts`, `index.ts`, `source-scan-archive.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `engine.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `github-readiness.ts`, `projectPolicy`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `GitHubDelivery`, `EffectIntent`, `assignment-poll.ts`, `ref_zod`, `MaintenanceRun`, `.getEffect`, `retire-backlogged.ts`, `tracking-issue.ts`, `Store`, `call-scope.ts`, `project-graphql.ts`, `deploy-plan.ts`, `GitHubOperations`, `restart-writer.ts`, `jira-attempts.ts`, `CommandRegistry`, `pr-conversation-comment.ts`, `weekly-rollup.ts`, `ticket-evidence.ts`, `original-git.ts`, `jira-azure/issue-publication.ts`, `projects.ts`, `maintenance/maintenance.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `Ticket`, `agents.ts`, `jiraBinding`, `write-boundary.ts`, `time-scope.ts`, `coordination.ts`, `marker-correction.ts`, `session-bridge.ts`, `.emit`, `github-delivery.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07282666196438017 - nodes in this community are weakly interconnected._
- **Should `repair-selection.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08456659619450317 - nodes in this community are weakly interconnected._