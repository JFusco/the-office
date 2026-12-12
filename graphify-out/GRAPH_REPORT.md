# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1782 files · ~792,907 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9791 nodes · 44972 edges · 211 communities (203 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1367 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d8210fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- features.ts
- worker-runtime.ts
- digest
- Execute
- repair-selection.ts
- history-budget.ts
- qa/assignment.ts
- service-ticks.ts
- OfficeSnapshot
- run-retrospective.ts
- bound-writer.ts
- AssignmentKnowledge.tsx
- incidents.ts
- ref_node_path
- accept-stage-result.ts
- offices.ts
- App.tsx
- MapView.tsx
- ref_node_crypto
- judge-resumes.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- index.tsx
- conversations/conversations.ts
- authorize.ts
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
- source-review-evidence.ts
- OfficeSnapshot
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- automation-merge.ts
- projectPolicy
- deploy-command.ts
- cms-handoff/capture.ts
- stage-result-schema.ts
- telemetry.ts
- accessibility-sources.ts
- assignment-poll.ts
- Engine
- ref_zod
- MaintenanceRun
- activeEffectId
- effect.ts
- features/commands.ts
- shared.ts
- office-authors.ts
- project-graphql.ts
- deploy-plan.ts
- covered-alert/observe.ts
- restart-writer.ts
- scheduled-captures.ts
- Role
- record-trigger.ts
- blocker-followups.ts
- run-accounting.ts
- landed-fix.ts
- officeTime
- unsettledEffects
- maintenance/maintenance.ts
- bare-value.ts
- projects.ts
- github-check-selection.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- github-readiness.ts
- brain-maintenance.ts
- backup-stores.ts
- follow-production.ts
- own-work.ts
- writer-admission.ts
- review-dependencies.ts
- quota-writer-attribution.ts
- observe-prs.ts
- daily-cto.ts
- scheduler.ts
- Button
- indeterminate
- jiraBinding
- common.cjs
- .getEffect
- assignments.ts
- merge-wiki-sync.cjs
- holdReason
- marker-adoption.ts
- .transaction
- observe-github-merges.ts
- replay.ts
- linked-pickup.ts
- QuestionStepper.tsx
- credential-spans.ts
- recover-it-handoff.ts
- coordination-pump.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- Ticket
- jira-to-do.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- resume-after-sign-in.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- security.ts
- readable-jira-comment.ts
- original-cache.ts
- publication.ts
- validate-stage.ts
- cost-ledger.ts
- poll-timings.ts
- dependabot-tracker-timeline.ts
- session-bridge.ts
- harness-baseline.ts
- controller-runtime.ts
- codex-rollout.ts
- readiness/failed-check-diagnosis.ts
- retire-bot-closed-pr.ts
- resume-control.ts
- request.ts
- sanitize
- pr-conversation-comment.ts
- pre-push-boundary.ts
- session-context-file.ts
- owner-merged-stopped.ts
- source-scan-archive.ts
- QAResultsCard.tsx
- session-scope.ts
- vendor-review-readback.ts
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
- accounted-write.ts
- readBoundedNoFollowSync
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- incident-command.ts
- RecoveryReadEvidence
- run-usage.ts
- claude-session-inventory.ts
- live-reach.ts
- repoRoot
- destination.ts
- reconcile-merges.cjs
- engine.ts
- refresh-issue-state.cjs
- restoreInPlace
- dependency-bots/adopt.ts
- useLiveTiming.ts
- admit-improvement.ts
- schema-refusal.ts
- GitHubDelivery
- DrawerTopic.tsx
- github-delivery.ts
- SessionBridge
- cms-source-coverage.ts
- delivery-ownership.ts
- retire-backlogged.ts
- source-comparison-packet.ts
- transport.ts
- validate_pr_body.cjs
- wait-idle.ts
- process.ts
- exit-failure.ts
- write-credential-scope.ts
- extract-worker.mjs
- install-service.mjs
- validate_wiki_pr_body.cjs
- outbox.ts
- packed-consumer-pnpm.ts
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
- launch-profile.ts
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- agents.ts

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
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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

### Community 0 - "features.ts"
Cohesion: 0.12
Nodes (32): dependencyEligibility(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight (+24 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (41): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope() (+33 more)

### Community 2 - "digest"
Cohesion: 0.06
Nodes (106): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), Binding, Content (+98 more)

### Community 3 - "Execute"
Cohesion: 0.07
Nodes (66): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+58 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (41): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), effort (+33 more)

### Community 5 - "history-budget.ts"
Cohesion: 0.08
Nodes (38): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+30 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.19
Nodes (17): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+9 more)

### Community 7 - "service-ticks.ts"
Cohesion: 0.16
Nodes (28): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+20 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (96): jiraQueueProgress(), nextStage(), JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+88 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+40 more)

### Community 10 - "bound-writer.ts"
Cohesion: 0.09
Nodes (30): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey() (+22 more)

### Community 11 - "AssignmentKnowledge.tsx"
Cohesion: 0.13
Nodes (20): guidanceExcerpt(), ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText() (+12 more)

### Community 12 - "incidents.ts"
Cohesion: 0.06
Nodes (64): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+56 more)

### Community 13 - "ref_node_path"
Cohesion: 0.03
Nodes (104): NativeAction, passiveEvents, passiveItems, passiveRecords, maintenanceVerifiedDraft(), returnDraftToPromotion(), readRejection(), Assessment (+96 more)

### Community 14 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (138): currentBoundWorker(), readBoundRecovery(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+130 more)

### Community 15 - "offices.ts"
Cohesion: 0.24
Nodes (8): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, backfillClaudeCost()

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeActivity, Activity(), ActivityTimeline(), BrainWorkspace(), KnowledgeMotion, KnowledgeReveal(), Context, keyOf() (+56 more)

### Community 17 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview() (+55 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.11
Nodes (61): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+53 more)

### Community 19 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (48): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+40 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (32): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), diagnosticSnapshot() (+24 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (48): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+40 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+56 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.11
Nodes (30): FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), routeFault(), authorizeRepair() (+22 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (44): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+36 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (82): ProjectCard, effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark() (+74 more)

### Community 26 - "index.tsx"
Cohesion: 0.11
Nodes (32): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+24 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (48): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+40 more)

### Community 28 - "authorize.ts"
Cohesion: 0.08
Nodes (46): mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), digest(), document(), featureRoot(), DiscoverySchema (+38 more)

### Community 29 - "service-health.ts"
Cohesion: 0.14
Nodes (18): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, claudeSignedOut() (+10 more)

### Community 30 - "index.ts"
Cohesion: 0.04
Nodes (70): followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+62 more)

### Community 31 - "deploy.ts"
Cohesion: 0.09
Nodes (47): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+39 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+58 more)

### Community 33 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (25): ConversationResultSchema, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+17 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+41 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved() (+42 more)

### Community 36 - "it-specialist.ts"
Cohesion: 0.08
Nodes (35): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld() (+27 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.12
Nodes (26): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+18 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (60): original(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource(), IssueEvidence, issueLines(), issueSource() (+52 more)

### Community 40 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (43): assignmentDiagnostics(), diagnosticContext(), knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+35 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (58): comparePatchHistory(), matchesPatchTarget(), withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), closingDirectives() (+50 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (62): assessmentSubject(), privateInventory(), project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+54 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (92): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+84 more)

### Community 44 - "automation-merge.ts"
Cohesion: 0.22
Nodes (17): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), merge() (+9 more)

### Community 45 - "projectPolicy"
Cohesion: 0.14
Nodes (24): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+16 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (62): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+54 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 48 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (26): PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.12
Nodes (22): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+14 more)

### Community 50 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (69): PublicationReceipt, humanDefaultAssignee(), OPERATOR_LOGIN, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+61 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (56): currentOutbox(), requeueSpentPreflight(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+48 more)

### Community 52 - "Engine"
Cohesion: 0.07
Nodes (4): ResumeProject, BrainFollowup, Result, Engine

### Community 53 - "ref_zod"
Cohesion: 0.09
Nodes (40): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+32 more)

### Community 54 - "MaintenanceRun"
Cohesion: 0.11
Nodes (22): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+14 more)

### Community 55 - "activeEffectId"
Cohesion: 0.11
Nodes (43): unreplayableQuotaWriter(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), activeEffectId(), revisionTime(), assertBoardAdmissionBinding() (+35 more)

### Community 56 - "effect.ts"
Cohesion: 0.09
Nodes (46): HarnessEffect, NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle() (+38 more)

### Community 57 - "features/commands.ts"
Cohesion: 0.19
Nodes (19): commandFeature(), reviewQuestions(), assertEnrollable(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), normalizeRound() (+11 more)

### Community 58 - "shared.ts"
Cohesion: 0.03
Nodes (105): NOT_AT_TARGET, outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), actionInventory(), assessmentDomain (+97 more)

### Community 59 - "office-authors.ts"
Cohesion: 0.05
Nodes (80): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+72 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.07
Nodes (73): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+65 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (39): runningRevision(), runningRevision(), DATA, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+31 more)

### Community 62 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (53): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), HistoryRefusal, assertHistoryIdentity() (+45 more)

### Community 63 - "restart-writer.ts"
Cohesion: 0.12
Nodes (34): quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+26 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (57): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+49 more)

### Community 65 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 66 - "record-trigger.ts"
Cohesion: 0.07
Nodes (81): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), improvementIntakeGate() (+73 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.12
Nodes (22): BoundedRead, done(), readBoundedNoFollow(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting() (+14 more)

### Community 69 - "landed-fix.ts"
Cohesion: 0.15
Nodes (16): historyOid(), HistorySource, CoveringPull, MergeAfterAlertFix, verifyLanding(), ambiguous(), commitSeries(), LandedPull (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (123): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+115 more)

### Community 71 - "unsettledEffects"
Cohesion: 0.17
Nodes (21): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightReads(), BOARD_STOP, boardOnly() (+13 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (29): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+21 more)

### Community 73 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (71): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+63 more)

### Community 75 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+20 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.04
Nodes (102): openPullInventory(), boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+94 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (58): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+50 more)

### Community 79 - "github-readiness.ts"
Cohesion: 0.06
Nodes (54): retryRead(), publicationClosingQuery, publishedClosingIssues(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), validCardRead(), createdContentSha256() (+46 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 83 - "own-work.ts"
Cohesion: 0.11
Nodes (26): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+18 more)

### Community 84 - "writer-admission.ts"
Cohesion: 0.22
Nodes (23): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+15 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.09
Nodes (36): [cmd,...rawArgs], AppTrialCommandIO, readActiveRelease(), recordActive(), releasePaths(), approvedTargets(), checked(), digest (+28 more)

### Community 86 - "quota-writer-attribution.ts"
Cohesion: 0.24
Nodes (14): createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), nativeThread() (+6 more)

### Community 87 - "observe-prs.ts"
Cohesion: 0.19
Nodes (19): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+11 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.04
Nodes (72): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+64 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.08
Nodes (22): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+14 more)

### Community 90 - "Button"
Cohesion: 0.05
Nodes (85): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+77 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jiraBinding"
Cohesion: 0.08
Nodes (67): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+59 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - ".getEffect"
Cohesion: 0.04
Nodes (78): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), subjectEffects(), resumeParked(), harnessMergeAttempted(), mergeEffects() (+70 more)

### Community 95 - "assignments.ts"
Cohesion: 0.08
Nodes (34): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+26 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "holdReason"
Cohesion: 0.06
Nodes (66): readBoundResult(), inspect(), hasOrdinaryLaneWrite(), metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds(), withoutReviewAdvisories(), adoptedQuotaWriter() (+58 more)

### Community 98 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (18): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 99 - ".transaction"
Cohesion: 0.10
Nodes (47): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), helperTelemetry(), DELAYS (+39 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (100): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext (+92 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.07
Nodes (48): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+40 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.33
Nodes (16): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+8 more)

### Community 106 - "coordination-pump.ts"
Cohesion: 0.18
Nodes (23): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+15 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "Ticket"
Cohesion: 0.04
Nodes (72): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema (+64 more)

### Community 110 - "jira-to-do.ts"
Cohesion: 0.23
Nodes (15): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), jiraIssueRows(), ingest() (+7 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+18 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.09
Nodes (6): QuestionNotifications, CommittedBrain, InFlightOperations, recoveryReadProject(), projectById(), Offices

### Community 115 - "knowledge.ts"
Cohesion: 0.06
Nodes (45): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore (+37 more)

### Community 116 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (59): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+51 more)

### Community 120 - "original-git.ts"
Cohesion: 0.14
Nodes (37): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+29 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (41): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+33 more)

### Community 123 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 124 - "readable-jira-comment.ts"
Cohesion: 0.11
Nodes (33): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+25 more)

### Community 125 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 126 - "publication.ts"
Cohesion: 0.14
Nodes (15): approveFeature(), featureById(), artifactPath(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication() (+7 more)

### Community 127 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.06
Nodes (69): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), costLedger(), summary() (+61 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "controller-runtime.ts"
Cohesion: 0.17
Nodes (15): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+7 more)

### Community 134 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (36): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+28 more)

### Community 136 - "retire-bot-closed-pr.ts"
Cohesion: 0.31
Nodes (9): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+1 more)

### Community 137 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 138 - "request.ts"
Cohesion: 0.13
Nodes (39): MISSING_NATIVE_LINK, assertAutomationEffects(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor() (+31 more)

### Community 139 - "sanitize"
Cohesion: 0.09
Nodes (41): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+33 more)

### Community 140 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.19
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (23): notOwned(), coveredAuthority(), coveringOwner(), deliveryAdmission(), mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled() (+15 more)

### Community 144 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): sourceReview(), CaptureRecipient, captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+16 more)

### Community 145 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 147 - "vendor-review-readback.ts"
Cohesion: 0.09
Nodes (36): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+28 more)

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
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 153 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 154 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 155 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 158 - "accounted-write.ts"
Cohesion: 0.50
Nodes (6): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), checkboxArgs(), renovateControl()

### Community 159 - "readBoundedNoFollowSync"
Cohesion: 0.23
Nodes (13): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+5 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (27): ProducedIssue, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp() (+19 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.22
Nodes (10): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), workerFailure() (+2 more)

### Community 163 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 165 - "run-usage.ts"
Cohesion: 0.38
Nodes (5): CodexRollout, claudeCrashZero(), claudeUsage(), count(), RunUsage

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "destination.ts"
Cohesion: 0.21
Nodes (12): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+4 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "engine.ts"
Cohesion: 0.08
Nodes (33): GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+25 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "dependency-bots/adopt.ts"
Cohesion: 0.19
Nodes (16): closesIssue(), linkedBody(), linkPR(), dependabotPR(), adoptOne(), DependencyBot, Guard, headGuard() (+8 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (61): writerRefused(), writerSuccessor(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+53 more)

### Community 177 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 178 - "GitHubDelivery"
Cohesion: 0.03
Nodes (226): DeliveryAuthorityInput, closeoutReceipt(), GitHubDelivery, resumeReviewedMerge(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+218 more)

### Community 179 - "DrawerTopic.tsx"
Cohesion: 0.09
Nodes (46): FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody, views (+38 more)

### Community 180 - "github-delivery.ts"
Cohesion: 0.03
Nodes (153): BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite() (+145 more)

### Community 181 - "SessionBridge"
Cohesion: 0.29
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "cms-source-coverage.ts"
Cohesion: 0.16
Nodes (17): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime(), cmsSourceCoverageView() (+9 more)

### Community 183 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 184 - "retire-backlogged.ts"
Cohesion: 0.12
Nodes (24): initialBacklog(), initialManualStart(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+16 more)

### Community 185 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 186 - "transport.ts"
Cohesion: 0.14
Nodes (16): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, file, hash, LogReceipt (+8 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 189 - "process.ts"
Cohesion: 0.07
Nodes (24): GitHubFeaturePublisher, JiraFeaturePublisher, boundGitHubRunner(), credentialOptions(), Assignment, contentSchema(), coverageFields, coverageNode (+16 more)

### Community 190 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

### Community 191 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (12): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+4 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "outbox.ts"
Cohesion: 0.08
Nodes (41): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved() (+33 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (39): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+31 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "launch-profile.ts"
Cohesion: 0.32
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 217 - "agents.ts"
Cohesion: 0.10
Nodes (27): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, REPAIR_DIAGNOSIS, canFileGithubIssue(), GITHUB_ISSUE_SKILL, githubFollowupPrompt(), implementationWorkerContext() (+19 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `features.ts`, `worker-runtime.ts`, `digest`, `Execute`, `history-budget.ts`, `run-retrospective.ts`, `bound-writer.ts`, `ref_node_path`, `accept-stage-result.ts`, `offices.ts`, `ref_node_crypto`, `judge-resumes.ts`, `investigations/ledger.ts`, `work.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `authorize.ts`, `index.ts`, `deploy.ts`, `OfficeScene.tsx`, `conversations/slack.ts`, `scheduled-work.ts`, `it-specialist.ts`, `provider-observation.ts`, `source-review-evidence.ts`, `OfficeSnapshot`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `automation-merge.ts`, `projectPolicy`, `cms-handoff/capture.ts`, `accessibility-sources.ts`, `assignment-poll.ts`, `Engine`, `ref_zod`, `MaintenanceRun`, `activeEffectId`, `effect.ts`, `features/commands.ts`, `office-authors.ts`, `project-graphql.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `blocker-followups.ts`, `run-accounting.ts`, `unsettledEffects`, `maintenance/maintenance.ts`, `trial-comment.ts`, `jira-time.ts`, `github-readiness.ts`, `brain-maintenance.ts`, `follow-production.ts`, `own-work.ts`, `writer-admission.ts`, `daily-cto.ts`, `scheduler.ts`, `indeterminate`, `jiraBinding`, `.getEffect`, `assignments.ts`, `holdReason`, `marker-adoption.ts`, `.transaction`, `observe-github-merges.ts`, `linked-pickup.ts`, `recover-it-handoff.ts`, `coordination-pump.ts`, `Ticket`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `knowledge.ts`, `resume-after-sign-in.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `readable-jira-comment.ts`, `publication.ts`, `validate-stage.ts`, `cost-ledger.ts`, `dependabot-tracker-timeline.ts`, `session-bridge.ts`, `controller-runtime.ts`, `request.ts`, `sanitize`, `pr-conversation-comment.ts`, `vendor-review-readback.ts`, `accounted-write.ts`, `readBoundedNoFollowSync`, `pre-tool-vendor-readback.ts`, `engine.ts`, `dependency-bots/adopt.ts`, `admit-improvement.ts`, `GitHubDelivery`, `github-delivery.ts`, `SessionBridge`, `retire-backlogged.ts`, `source-comparison-packet.ts`, `process.ts`, `write-credential-scope.ts`, `outbox.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `features.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12091038406827881 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `features.ts`, `digest`, `Execute`, `readiness/failed-check-diagnosis.ts`, `retire-bot-closed-pr.ts`, `run-retrospective.ts`, `request.ts`, `bound-writer.ts`, `OfficeSnapshot`, `ref_node_path`, `accept-stage-result.ts`, `owner-merged-stopped.ts`, `QAResultsCard.tsx`, `ref_node_crypto`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `accounted-write.ts`, `conversations/slack.ts`, `scheduled-work.ts`, `it-specialist.ts`, `OfficeSnapshot`, `automation-merge.ts`, `dependency-bots/adopt.ts`, `GitHubDelivery`, `assignment-poll.ts`, `github-delivery.ts`, `MaintenanceRun`, `activeEffectId`, `retire-backlogged.ts`, `effect.ts`, `project-graphql.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `record-trigger.ts`, `outbox.ts`, `landed-fix.ts`, `marker-correction.ts`, `unsettledEffects`, `officeTime`, `github-check-selection.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `github-readiness.ts`, `writer-admission.ts`, `observe-prs.ts`, `scheduler.ts`, `.getEffect`, `holdReason`, `marker-adoption.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `coordination-pump.ts`, `original-git.ts`, `validate-stage.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.062003968253968256 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `cost-ledger.ts`, `worker-runtime.ts`, `Execute`, `session-bridge.ts`, `controller-runtime.ts`, `service-ticks.ts`, `resume-control.ts`, `bound-writer.ts`, `sanitize`, `pr-conversation-comment.ts`, `ref_node_path`, `accept-stage-result.ts`, `incidents.ts`, `source-scan-archive.ts`, `repair-case.ts`, `pre-tool-command-inventory.ts`, `authorize.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `scheduled-work.ts`, `it-specialist.ts`, `provider-observation.ts`, `source-review-evidence.ts`, `engine.ts`, `ticket-stage-runner.ts`, `projectPolicy`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `GitHubDelivery`, `accessibility-sources.ts`, `Engine`, `github-delivery.ts`, `MaintenanceRun`, `assignment-poll.ts`, `effect.ts`, `retire-backlogged.ts`, `shared.ts`, `SessionBridge`, `project-graphql.ts`, `deploy-plan.ts`, `covered-alert/observe.ts`, `restart-writer.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `jira-time.ts`, `github-readiness.ts`, `brain-maintenance.ts`, `daily-cto.ts`, `agents.ts`, `scheduler.ts`, `jiraBinding`, `.getEffect`, `holdReason`, `.transaction`, `coordination-pump.ts`, `Ticket`, `session-bridge.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `readable-jira-comment.ts`, `validate-stage.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.058579284030972956 - nodes in this community are weakly interconnected._
- **Should `Execute` be split into smaller, more focused modules?**
  _Cohesion score 0.07448107448107448 - nodes in this community are weakly interconnected._