# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1861 files · ~838,567 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10361 nodes · 47905 edges · 210 communities (201 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1492 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05e50aa0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- digest
- holdReason
- repair-session.ts
- HistoryRefusal
- .emit
- ref_node_util
- OfficeSnapshot
- retrospective-subject.ts
- MapView.tsx
- PanelHeader
- redactEvidence
- continue-ownership-read.ts
- deliveryInputSha256
- knowledge.ts
- App.tsx
- rate-limit-samples.ts
- resume-arrivals.ts
- Incident
- store.ts
- work.ts
- stopped-record.ts
- follow-operations.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- authorize.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- conversations/slack.ts
- incidents.ts
- scheduled-work.ts
- .getEffect
- stopped-record.ts
- sanitize
- lesson-selection.ts
- qa/assignment.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- assignments.ts
- hasUncertainEffects
- follow-deploy.ts
- ref_zod
- trial-proof.ts
- github-delivery.ts
- project-graphql.ts
- read-only-stop.ts
- time-scope.ts
- follow-checkpoint.ts
- remove-candidate.ts
- restart-writer.ts
- metadata-recheck-cards.ts
- features/commands.ts
- readable-jira-comment.ts
- repair-activation.ts
- tracking-issue.ts
- service-plist.ts
- record-trigger.ts
- features.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- vendor-review-readback.ts
- maintenance/maintenance.ts
- ticket-evidence.ts
- local-config.ts
- jira-attempts.ts
- control-store.ts
- trial-comment.ts
- jira-time.ts
- installation-token.ts
- ownedPath
- backup-stores.ts
- RecoveryReadEvidence
- ref_node_path
- requireProof
- review-dependencies.ts
- controller-runtime.ts
- jira-azure/issue-publication.ts
- recovery-route.ts
- Store
- index.tsx
- indeterminate
- jiraBinding
- common.cjs
- RepairAction
- quota-writer-attribution.ts
- merge-wiki-sync.cjs
- goal-reviews.ts
- original-cache.ts
- .transaction
- observe-github-merges.ts
- api-routes.ts
- linked-pickup.ts
- QuestionStepper.tsx
- security.ts
- write-boundary.ts
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- github.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- recover-it-handoff.ts
- on-merge-sync.cjs
- accessibility-sources.ts
- observed.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- dependencies.ts
- bare-value.ts
- outbox.ts
- vendor-issue.ts
- retire-bot-closed-pr.ts
- cost-ledger.ts
- poll-timings.ts
- publication.ts
- session-bridge.ts
- harness-baseline.ts
- recovery-read-report.ts
- recover-native.ts
- readiness/failed-check-diagnosis.ts
- timed-statements.ts
- vendor-issue-operator.ts
- Ticket
- project-bindings.ts
- request.ts
- ServiceHealthPanel.tsx
- session-context-file.ts
- github-context.ts
- incidents/routes.ts
- advance-recovery.ts
- session-scope.ts
- call-ledger.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- sign-in-unpark.ts
- telemetry/report.ts
- refresh-issue-state.cjs
- audit.ts
- draft-provenance.ts
- useLiveTiming.ts
- Execute
- candidate-workspace.ts
- pr-conversation-comment.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- process.ts
- resume-control.ts
- call-outcome.ts
- command
- claude-session-inventory.ts
- it-specialist.ts
- repoRoot
- quota-governor.ts
- reconcile-merges.cjs
- pr-observation-shape.ts
- unsent-time.ts
- restoreInPlace
- compare-handoffs.ts
- release-marker-policy.ts
- admit-improvement.ts
- original-evidence.ts
- GitHubDelivery
- reuse-quality.mjs
- incident-command.ts
- LiveSession
- transport.ts
- projects.ts
- shared.ts
- intent.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- judge-resumes.ts
- commit-object.ts
- inspect.ts
- recovery-read-scope.ts
- extract-worker.mjs
- offices.ts
- recover-read-only.ts
- JiraWorklogTransport
- DeploymentFence
- candidate-sandbox.ts
- marker-correction.ts
- LessonReviewState.tsx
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
1. `Store` - 719 edges
2. `TicketJob` - 404 edges
3. `digest()` - 309 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 215 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 155 edges
9. `OfficeSnapshot` - 154 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (210 total, 9 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (29): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), ClaimStore (+21 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (75): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LOCAL_BINDINGS (+67 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (131): assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), recoverMetadataPark() (+123 more)

### Community 3 - "holdReason"
Cohesion: 0.05
Nodes (97): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+89 more)

### Community 4 - "repair-session.ts"
Cohesion: 0.07
Nodes (48): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession(), RepairSessionInput (+40 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.08
Nodes (54): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+46 more)

### Community 6 - ".emit"
Cohesion: 0.02
Nodes (109): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), currentOutbox(), clamp(), LIMITS (+101 more)

### Community 7 - "ref_node_util"
Cohesion: 0.03
Nodes (242): recoverCTOInput(), AdmissionOwners, matchingOwner(), PrerequisitesSchema, closeoutReceipt(), verifyQuotaWriterReview(), assertCoreCloseoutCoverage(), Assessment (+234 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (93): writerOutbox(), TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+85 more)

### Community 9 - "retrospective-subject.ts"
Cohesion: 0.11
Nodes (26): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+18 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 11 - "PanelHeader"
Cohesion: 0.08
Nodes (43): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), FeatureList(), Activity(), ActivityTimeline() (+35 more)

### Community 12 - "redactEvidence"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), digest(), fingerprint(), FailedMailCheck, lastFailedMailCheck() (+40 more)

### Community 13 - "continue-ownership-read.ts"
Cohesion: 0.40
Nodes (9): continueOwnershipRead(), expiredOwnershipRead(), ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate, readOwnershipCandidate(), ReadOwnershipView (+1 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (84): assertRecoveredImplementationApproach(), recordJobApproach(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+76 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.09
Nodes (34): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+26 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (86): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, BrainDrawer(), blank(), Goals(), resetDraft() (+78 more)

### Community 17 - "rate-limit-samples.ts"
Cohesion: 0.12
Nodes (13): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+5 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+56 more)

### Community 19 - "Incident"
Cohesion: 0.07
Nodes (50): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+42 more)

### Community 20 - "store.ts"
Cohesion: 0.08
Nodes (37): ctoInputIdentityMatches(), ctoInputRecovered(), diagnosticContext(), diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution() (+29 more)

### Community 21 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (46): expectedWait(), StopFacts, failureOutranks(), OUTRANKS, repairWaitFor(), standingStop(), Stands, Work (+38 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.05
Nodes (66): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+58 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.06
Nodes (81): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+73 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.09
Nodes (70): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+62 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.21
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (43): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+35 more)

### Community 28 - "authorize.ts"
Cohesion: 0.08
Nodes (47): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+39 more)

### Community 29 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), ProviderStatusChecks (+12 more)

### Community 30 - "index.ts"
Cohesion: 0.09
Nodes (31): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+23 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (62): Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), ControllerEffects, abandon(), advance(), DeployContext (+54 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 33 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (28): comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema (+20 more)

### Community 34 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, eventId(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): settledSlackReadback(), slackRequestSettled(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+41 more)

### Community 36 - ".getEffect"
Cohesion: 0.14
Nodes (32): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+24 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "sanitize"
Cohesion: 0.07
Nodes (50): afterDraft(), firstBuildStage(), plannedNext(), correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed() (+42 more)

### Community 39 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (43): guidanceExcerpt(), knowledgeSnapshot(), visibleHeldLesson(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), lessonForProject(), INSTALLED (+35 more)

### Community 40 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+50 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (81): missingApproachStage(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification(), enqueueRepairDiagnosis(), jiraRepairable(), heldApproachLevels() (+73 more)

### Community 44 - "assignments.ts"
Cohesion: 0.06
Nodes (44): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+36 more)

### Community 45 - "hasUncertainEffects"
Cohesion: 0.16
Nodes (27): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), boardOnly(), DraftAdmission, draftRetryAdmission() (+19 more)

### Community 46 - "follow-deploy.ts"
Cohesion: 0.11
Nodes (40): activatedFollow(), buildRunner(), deployFollow(), invalid(), pinnedPnpm(), directory(), checkRepairTarget(), health (+32 more)

### Community 47 - "ref_zod"
Cohesion: 0.05
Nodes (79): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+71 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.09
Nodes (51): keychainKeySource(), fetchTransport(), canonicalDigest(), canonicalJson(), changeDigest(), appTrial(), preview(), qualify() (+43 more)

### Community 49 - "github-delivery.ts"
Cohesion: 0.03
Nodes (157): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+149 more)

### Community 50 - "project-graphql.ts"
Cohesion: 0.08
Nodes (61): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane (+53 more)

### Community 51 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (62): nextAttemptAt(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted (+54 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "follow-checkpoint.ts"
Cohesion: 0.05
Nodes (83): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+75 more)

### Community 54 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (22): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+14 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.11
Nodes (36): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+28 more)

### Community 56 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (64): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+56 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.16
Nodes (25): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, applyHarnessAction(), HarnessActionInput (+17 more)

### Community 58 - "readable-jira-comment.ts"
Cohesion: 0.14
Nodes (23): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+15 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.05
Nodes (89): harnessMergeAttempted(), mergeEffects(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject (+81 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (99): Execute, coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+91 more)

### Community 61 - "service-plist.ts"
Cohesion: 0.13
Nodes (23): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts(), satisfiesRange() (+15 more)

### Community 62 - "record-trigger.ts"
Cohesion: 0.10
Nodes (47): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+39 more)

### Community 63 - "features.ts"
Cohesion: 0.14
Nodes (29): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+21 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+43 more)

### Community 65 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (78): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+70 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (64): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), vendorReadbackConversationHistory() (+56 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+47 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (115): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+107 more)

### Community 71 - "vendor-review-readback.ts"
Cohesion: 0.10
Nodes (32): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult (+24 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (59): defaultPickupStatus(), maintenancePolicies(), captureMaintenanceStep(), closingPull(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+51 more)

### Community 73 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (41): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+33 more)

### Community 74 - "local-config.ts"
Cohesion: 0.07
Nodes (56): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+48 more)

### Community 75 - "jira-attempts.ts"
Cohesion: 0.09
Nodes (29): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+21 more)

### Community 76 - "control-store.ts"
Cohesion: 0.08
Nodes (20): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+12 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.11
Nodes (39): twgProfile(), health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects() (+31 more)

### Community 79 - "installation-token.ts"
Cohesion: 0.11
Nodes (18): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceIdentity (+10 more)

### Community 80 - "ownedPath"
Cohesion: 0.09
Nodes (38): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessOriginal(), privatePath() (+30 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 83 - "ref_node_path"
Cohesion: 0.05
Nodes (56): file, folder, logs, root, qualify(), originalQuotaReceipts(), readWriterReceipts(), read() (+48 more)

### Community 84 - "requireProof"
Cohesion: 0.13
Nodes (42): operatorRollbackCredential(), OPERATOR_LOGIN, OFFICE_REPOSITORY, inspectRepair(), publicationEvidence(), publicationReader(), Bot, positive() (+34 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (57): readActiveRelease(), INVENTORY_FILE, writeDurableIfAbsent(), releasePaths(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (48): project, [projectId, jobId, ...extra], DATA, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive() (+40 more)

### Community 87 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 88 - "recovery-route.ts"
Cohesion: 0.08
Nodes (25): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), ITSpecialist, ROOT, RequestContext (+17 more)

### Community 89 - "Store"
Cohesion: 0.07
Nodes (25): RepairWaitEntry, Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork() (+17 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (99): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), authors, FeatureConversation() (+91 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jiraBinding"
Cohesion: 0.08
Nodes (66): plainWords(), tidy(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition() (+58 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 94 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 95 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+8 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+15 more)

### Community 98 - "original-cache.ts"
Cohesion: 0.24
Nodes (10): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 99 - ".transaction"
Cohesion: 0.11
Nodes (38): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), helperTelemetry(), DELAYS (+30 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "api-routes.ts"
Cohesion: 0.14
Nodes (21): assertQuestionVisibility(), implementationPreview(), implementationContinuationRoute(), goalHistory(), saveGoal(), apiRoute(), codeGraphBlob(), exec (+13 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (95): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, deliveryIntakeBlocker(), Admission, admit(), admitReadyCards() (+87 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+11 more)

### Community 104 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 105 - "write-boundary.ts"
Cohesion: 0.07
Nodes (47): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AMBIENT_TOKENS, appCredential(), ChildCredential (+39 more)

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson() (+22 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.03
Nodes (95): ConversationResultSchema, ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+87 more)

### Community 110 - "github.ts"
Cohesion: 0.16
Nodes (15): withGitHubOperation(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, Api (+7 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 114 - "Offices"
Cohesion: 0.11
Nodes (4): QuestionNotifications, InFlightOperations, Offices, SessionBridge

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 116 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (17): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+9 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 118 - "accessibility-sources.ts"
Cohesion: 0.03
Nodes (138): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable() (+130 more)

### Community 119 - "observed.ts"
Cohesion: 0.04
Nodes (98): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), officeKnowledgeSnapshot(), lessonInProject(), decideOfficeProposal(), hasUnsavedOfficeMirror() (+90 more)

### Community 120 - "original-git.ts"
Cohesion: 0.10
Nodes (51): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+43 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.12
Nodes (25): configureNotices(), noticeState(), retryRecipientLookup(), lookupSentNothing(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation() (+17 more)

### Community 123 - "dependencies.ts"
Cohesion: 0.32
Nodes (11): coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), FreezeReads (+3 more)

### Community 124 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 125 - "outbox.ts"
Cohesion: 0.04
Nodes (72): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), priorConversationResolution() (+64 more)

### Community 126 - "vendor-issue.ts"
Cohesion: 0.09
Nodes (27): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+19 more)

### Community 127 - "retire-bot-closed-pr.ts"
Cohesion: 0.14
Nodes (22): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), botAccount(), LABEL (+14 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "publication.ts"
Cohesion: 0.13
Nodes (14): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+6 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.11
Nodes (25): [cmd,...rawArgs], AppTrialCommandIO, BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row() (+17 more)

### Community 133 - "recovery-read-report.ts"
Cohesion: 0.13
Nodes (23): openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+15 more)

### Community 134 - "recover-native.ts"
Cohesion: 0.08
Nodes (40): harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, parseBrainStatus(), acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+32 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (33): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+25 more)

### Community 136 - "timed-statements.ts"
Cohesion: 0.14
Nodes (17): snapshot(), snapshotText(), redactedText(), StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText() (+9 more)

### Community 137 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 138 - "Ticket"
Cohesion: 0.09
Nodes (28): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), JiraOperations, checkMail(), drainMail(), requestMail() (+20 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.07
Nodes (48): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+40 more)

### Community 140 - "request.ts"
Cohesion: 0.12
Nodes (45): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), adoptionFor(), belongsTo(), botOf(), matchesRedo(), prefix() (+37 more)

### Community 141 - "ServiceHealthPanel.tsx"
Cohesion: 0.17
Nodes (18): followUpPicture(), publishITReport(), DailyCTOSummary, blockedSummary(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date() (+10 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "github-context.ts"
Cohesion: 0.07
Nodes (66): intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resume(), resumeProviderReviews(), observe(), approveMerge() (+58 more)

### Community 144 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (61): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+53 more)

### Community 145 - "advance-recovery.ts"
Cohesion: 0.21
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+6 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+15 more)

### Community 151 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage (+12 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 153 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.09
Nodes (38): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+30 more)

### Community 155 - "draft-provenance.ts"
Cohesion: 0.24
Nodes (14): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+6 more)

### Community 156 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 157 - "Execute"
Cohesion: 0.25
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 158 - "candidate-workspace.ts"
Cohesion: 0.18
Nodes (18): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+10 more)

### Community 159 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 162 - "process.ts"
Cohesion: 0.06
Nodes (51): Execute, major(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one() (+43 more)

### Community 163 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 164 - "call-outcome.ts"
Cohesion: 0.12
Nodes (22): boardReadFailure(), githubAuthError(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), GitHubOperation, classify() (+14 more)

### Community 165 - "command"
Cohesion: 0.07
Nodes (22): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), [id, job, ...extra], project, diagnosticProof(), recoverDiscovery() (+14 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "it-specialist.ts"
Cohesion: 0.16
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+11 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "quota-governor.ts"
Cohesion: 0.20
Nodes (11): CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS, quotaLow(), QuotaRefusal, RefusalDeadline, quotaRefusal() (+3 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (20): githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR(), mapped() (+12 more)

### Community 172 - "unsent-time.ts"
Cohesion: 0.25
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), clearUnsent(), dueUnsent(), markUnsent(), releaseUnsent() (+4 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (54): writerRefused(), writerSuccessor(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), digest() (+46 more)

### Community 177 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 178 - "GitHubDelivery"
Cohesion: 0.04
Nodes (96): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), NOT_AT_TARGET, activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite() (+88 more)

### Community 179 - "reuse-quality.mjs"
Cohesion: 0.19
Nodes (11): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), { execFileSync }, hasCanonicalWikiBody() (+3 more)

### Community 180 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 181 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "transport.ts"
Cohesion: 0.15
Nodes (11): ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, file, hash, LogReceipt, number (+3 more)

### Community 183 - "projects.ts"
Cohesion: 0.19
Nodes (12): LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs() (+4 more)

### Community 184 - "shared.ts"
Cohesion: 0.05
Nodes (73): originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission(), originalAlertClaimRows(), busy(), resumeRefusalParks() (+65 more)

### Community 185 - "intent.ts"
Cohesion: 0.11
Nodes (20): ContinuationIO, nativeIO, ImplementationDecision, OwnershipRead, assertCandidateIdle(), Read, continueUnsealedQA(), entry() (+12 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.21
Nodes (13): auditGhOptions, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap (+5 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (44): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+36 more)

### Community 189 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 190 - "inspect.ts"
Cohesion: 0.19
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 191 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): failed(), graphqlCounts(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned() (+30 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "offices.ts"
Cohesion: 0.35
Nodes (7): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY

### Community 194 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 197 - "candidate-sandbox.ts"
Cohesion: 0.35
Nodes (9): assertionReport(), regression(), verifyCandidate(), ancestors(), candidateCheck(), literal(), testArgs(), Tool (+1 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.09
Nodes (46): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput, CorrectionOutcome (+38 more)

### Community 199 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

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
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `covered-alert/observe.ts`, `worker-runtime.ts`, `digest`, `holdReason`, `HistoryRefusal`, `.emit`, `ref_node_util`, `OfficeSnapshot`, `retrospective-subject.ts`, `redactEvidence`, `continue-ownership-read.ts`, `deliveryInputSha256`, `knowledge.ts`, `resume-arrivals.ts`, `Incident`, `store.ts`, `stopped-record.ts`, `follow-operations.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `authorize.ts`, `conversations/slack.ts`, `scheduled-work.ts`, `.getEffect`, `sanitize`, `lesson-selection.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `assignments.ts`, `hasUncertainEffects`, `ref_zod`, `trial-proof.ts`, `github-delivery.ts`, `project-graphql.ts`, `read-only-stop.ts`, `time-scope.ts`, `follow-checkpoint.ts`, `remove-candidate.ts`, `restart-writer.ts`, `metadata-recheck-cards.ts`, `features/commands.ts`, `readable-jira-comment.ts`, `repair-activation.ts`, `tracking-issue.ts`, `record-trigger.ts`, `features.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `vendor-review-readback.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `local-config.ts`, `jira-attempts.ts`, `control-store.ts`, `trial-comment.ts`, `jira-time.ts`, `ownedPath`, `ref_node_path`, `requireProof`, `controller-runtime.ts`, `jira-azure/issue-publication.ts`, `recovery-route.ts`, `indeterminate`, `jiraBinding`, `goal-reviews.ts`, `.transaction`, `observe-github-merges.ts`, `api-routes.ts`, `linked-pickup.ts`, `write-boundary.ts`, `weekly-rollup.ts`, `agents.ts`, `github.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `recover-it-handoff.ts`, `accessibility-sources.ts`, `observed.ts`, `original-git.ts`, `http/commands.ts`, `dependencies.ts`, `vendor-issue.ts`, `retire-bot-closed-pr.ts`, `cost-ledger.ts`, `publication.ts`, `session-bridge.ts`, `recover-native.ts`, `Ticket`, `project-bindings.ts`, `request.ts`, `github-context.ts`, `incidents/routes.ts`, `advance-recovery.ts`, `sign-in-unpark.ts`, `telemetry/report.ts`, `draft-provenance.ts`, `Execute`, `candidate-workspace.ts`, `pr-conversation-comment.ts`, `pre-tool-vendor-readback.ts`, `process.ts`, `command`, `it-specialist.ts`, `unsent-time.ts`, `admit-improvement.ts`, `original-evidence.ts`, `GitHubDelivery`, `shared.ts`, `intent.ts`, `judge-resumes.ts`, `inspect.ts`, `offices.ts`, `recover-read-only.ts`, `marker-correction.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04016521862982481 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `covered-alert/observe.ts`, `worker-runtime.ts`, `digest`, `holdReason`, `recovery-read-report.ts`, `HistoryRefusal`, `ref_node_util`, `.emit`, `readiness/failed-check-diagnosis.ts`, `retrospective-subject.ts`, `OfficeSnapshot`, `request.ts`, `redactEvidence`, `deliveryInputSha256`, `github-context.ts`, `App.tsx`, `resume-arrivals.ts`, `sign-in-unpark.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `draft-provenance.ts`, `conversations/slack.ts`, `process.ts`, `scheduled-work.ts`, `.getEffect`, `recover-native.ts`, `it-specialist.ts`, `ticket-stage-runner.ts`, `hasUncertainEffects`, `github-delivery.ts`, `GitHubDelivery`, `project-graphql.ts`, `original-evidence.ts`, `remove-candidate.ts`, `restart-writer.ts`, `metadata-recheck-cards.ts`, `repair-activation.ts`, `tracking-issue.ts`, `record-trigger.ts`, `inspect.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `officeTime`, `trial-comment.ts`, `ownedPath`, `ref_node_path`, `Store`, `observe-github-merges.ts`, `linked-pickup.ts`, `write-boundary.ts`, `original-git.ts`, `dependencies.ts`, `outbox.ts`, `retire-bot-closed-pr.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.045973921225971236 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `worker-runtime.ts`, `publication.ts`, `session-bridge.ts`, `repair-session.ts`, `holdReason`, `.emit`, `ref_node_util`, `recover-native.ts`, `Ticket`, `project-bindings.ts`, `continue-ownership-read.ts`, `github-context.ts`, `incidents/routes.ts`, `Incident`, `follow-operations.ts`, `authorize.ts`, `service-health.ts`, `index.ts`, `pr-conversation-comment.ts`, `candidate-workspace.ts`, `pre-tool-vendor-readback.ts`, `process.ts`, `deploy.ts`, `sanitize`, `ticket-stage-runner.ts`, `assignments.ts`, `follow-deploy.ts`, `ref_zod`, `admit-improvement.ts`, `github-delivery.ts`, `GitHubDelivery`, `project-graphql.ts`, `trial-proof.ts`, `remove-candidate.ts`, `metadata-recheck-cards.ts`, `shared.ts`, `intent.ts`, `repair-activation.ts`, `readable-jira-comment.ts`, `tracking-issue.ts`, `service-plist.ts`, `recovery-read-scope.ts`, `candidate-sandbox.ts`, `marker-correction.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `jira-attempts.ts`, `jira-time.ts`, `ownedPath`, `ref_node_path`, `requireProof`, `controller-runtime.ts`, `jira-azure/issue-publication.ts`, `Store`, `jiraBinding`, `.transaction`, `api-routes.ts`, `weekly-rollup.ts`, `agents.ts`, `github.ts`, `session-bridge.ts`, `Offices`, `accessibility-sources.ts`, `observed.ts`, `original-git.ts`, `http/commands.ts`, `dependencies.ts`, `vendor-issue.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.04695813092759658 - nodes in this community are weakly interconnected._
- **Should `repair-session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06558118498417007 - nodes in this community are weakly interconnected._