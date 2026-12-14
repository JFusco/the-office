# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1927 files · ~871,691 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10746 nodes · 50144 edges · 219 communities (209 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1530 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `495d7b65`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- currentAssignment
- holdReason
- TicketJob
- TicketJob
- decide-review.ts
- digest
- action-facts.ts
- constellation-runtime.ts
- index.tsx
- board-preflight.ts
- run-retrospective.ts
- features.ts
- deploy.ts
- owner-merged-stopped.ts
- App.tsx
- knowledge.ts
- daily-cto.ts
- lesson-selection.ts
- decide-review.ts
- app-config.ts
- activeEffectId
- repair-activation.ts
- features/workflow.ts
- ref_zod
- linked-pickup.ts
- authorization.ts
- project-bindings.ts
- writer-admission.ts
- EffectIntent
- marker-correction.ts
- write-boundary.ts
- admit-improvement.ts
- read-inventory.ts
- .getEffect
- ref_node_sqlite
- assignment-poll.ts
- display-check.ts
- projects.ts
- source-review-evidence.ts
- ref_node_sqlite
- agents.ts
- shared.ts
- display-recheck.ts
- investigations/ledger.ts
- team-conversation-pump.ts
- coordination.ts
- credential-spans.ts
- requireProof
- request.ts
- deploy-command.ts
- stopped-record.ts
- enrollment-gate.ts
- incidents.ts
- TelemetryPanel.tsx
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- task-briefing.ts
- Library.tsx
- repair-session.ts
- repair-tip.ts
- producer.ts
- tracking-issue.ts
- ref_node_crypto
- ref_node_crypto
- OfficeScene.tsx
- RateLimitSamples
- audit.ts
- security.ts
- observe-prs.ts
- readBoundedBytesNoFollowSync
- effect.ts
- blocker-followups.ts
- publish-pr.ts
- process.ts
- metered-runner.ts
- .emit
- features/workflow.ts
- original-git.ts
- trial-proof.ts
- run-accounting.ts
- candidate-workspace.ts
- incidents/routes.ts
- delivery-retry.ts
- engine.ts
- pre-tool-vendor-readback.ts
- workflow-log/capture.ts
- features.ts
- source-review-evidence.ts
- conversations/conversations.ts
- scheduler.ts
- outbox.ts
- Outbox.tsx
- source-scan-archive.ts
- it-specialist.ts
- projectPolicy
- file-lesson-issue.ts
- classify-marked-commits.ts
- ticket-evidence.ts
- readable-jira-comment.ts
- pr-observation-graphql.ts
- snapshot-stores.ts
- readiness/failed-check-diagnosis.ts
- telemetry.ts
- intent.ts
- observe-github-merges.ts
- audit-plan-candidates.cjs
- routing.cjs
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- pr-observation-shape.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- maintenance/maintenance.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- discovery-recovery.ts
- merge-wiki-sync.cjs
- RepairAction
- publish-refresh.cjs
- work.ts
- refresh-issue-state.cjs
- enrollment-gate.ts
- on-merge-sync.cjs
- publication-identity.ts
- restart-writer.ts
- goal-reviews.ts
- follow-production.ts
- Store
- poll-timings.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- retire-bot-closed-pr.ts
- controller-runtime.ts
- archive-plan.cjs
- sign-in-unpark.ts
- supersedingDelivery
- source-review-boundary.ts
- failed-native-archive.ts
- repair-session-receipt.ts
- .save
- preferences-store.ts
- spawn-command.ts
- covered-alert/observe.ts
- jira-attempts.ts
- EffectIntent
- evidence-artifacts.ts
- session-scope.ts
- canonical
- session-scope.ts
- recorded-gh-command.ts
- advance-recovery.ts
- connectWith
- recover-source-scan.ts
- pnpm-age-violation.ts
- replay.ts
- vendor-review-readback.ts
- plans.cjs
- unsent-time.ts
- excerpts.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- indeterminate
- release-marker-policy.ts
- readBoundedNoFollowSync
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- pr-conversation-comment.ts
- quota/reconcile.ts
- project-graphql.ts
- provider-evidence.ts
- install-service.mjs
- transport.ts
- call-ledger.ts
- JiraWorklogTransport
- cms-source-coverage.ts
- serve-graph.cjs
- DeploymentFence
- interrupted-work-recovery.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- pre-push-boundary.ts
- service-plist.ts
- claude-session-inventory.ts
- cms-handoff/capture.ts
- resume-control.ts
- claude.ts
- serve-graph.cjs
- landed-fix.ts
- unit-test-scope.mjs
- codex-rollout-file.ts
- validate_pr_body.cjs
- project-policy-config.ts
- session-snapshot-cleanup.ts
- SessionBridge
- codex.ts
- wiki-check.ts
- highestStableAtLeast
- wait-idle.ts
- packed-consumer-pnpm.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- candidate-sandbox.ts
- CommandRegistry
- launch-profile.ts
- validate_wiki_pr_body.cjs
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 746 edges
2. `TicketJob` - 414 edges
3. `digest()` - 332 edges
4. `command()` - 230 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 193 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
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

## Communities (219 total, 10 thin omitted)

### Community 0 - "currentAssignment"
Cohesion: 0.05
Nodes (70): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundResult(), inspect(), originalQuotaReceipts(), readWriterReceipts(), read() (+62 more)

### Community 1 - "holdReason"
Cohesion: 0.02
Nodes (295): outputs, StoppedWriter, assessmentDomain, assessOriginal(), privatePath(), hash, payload, row (+287 more)

### Community 2 - "TicketJob"
Cohesion: 0.02
Nodes (195): currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job (+187 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (129): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+121 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.06
Nodes (95): assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview() (+87 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (123): namedRepairIds(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+115 more)

### Community 6 - "action-facts.ts"
Cohesion: 0.04
Nodes (75): hasReaderRecoveryEvidence(), ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback (+67 more)

### Community 7 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (102): Experience, TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+94 more)

### Community 9 - "board-preflight.ts"
Cohesion: 0.08
Nodes (70): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+62 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (128): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), deliveryMetrics() (+120 more)

### Community 11 - "features.ts"
Cohesion: 0.06
Nodes (95): StatusWriteReceipt, effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+87 more)

### Community 12 - "deploy.ts"
Cohesion: 0.06
Nodes (97): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+89 more)

### Community 13 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (23): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+15 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (77): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+69 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.08
Nodes (33): learningMetrics(), learningSignals(), Input, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind (+25 more)

### Community 16 - "daily-cto.ts"
Cohesion: 0.03
Nodes (60): QuestionNotifications, connectInitiative(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+52 more)

### Community 17 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (111): assessments(), forLesson(), chatRecords(), confirmedBy(), guidanceExcerpt(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson() (+103 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (105): writerOutbox(), TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+97 more)

### Community 19 - "app-config.ts"
Cohesion: 0.11
Nodes (28): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+20 more)

### Community 20 - "activeEffectId"
Cohesion: 0.11
Nodes (38): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), revisionTime(), settledStoppedCard(), caseProvider(), ownedQACard() (+30 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.10
Nodes (51): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners (+43 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.06
Nodes (66): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+58 more)

### Community 23 - "ref_zod"
Cohesion: 0.04
Nodes (120): DISPLAY_PROBE, displayFailure(), displayIncident(), displaySpec(), parseUniqueJson(), incidentId(), authorizeRepair(), Check (+112 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (96): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+88 more)

### Community 25 - "authorization.ts"
Cohesion: 0.08
Nodes (79): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+71 more)

### Community 26 - "project-bindings.ts"
Cohesion: 0.08
Nodes (33): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema (+25 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.15
Nodes (32): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+24 more)

### Community 28 - "EffectIntent"
Cohesion: 0.09
Nodes (32): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same() (+24 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.09
Nodes (46): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+38 more)

### Community 30 - "write-boundary.ts"
Cohesion: 0.10
Nodes (34): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+26 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): writerRefused(), writerSuccessor(), hasIssueBody(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+65 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (53): INVENTORY_FILE, releaseCommitOf(), releasePaths(), approvedReview(), approvedTargets(), checked(), digest, document (+45 more)

### Community 33 - ".getEffect"
Cohesion: 0.04
Nodes (81): rejectStalePromotions(), disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition() (+73 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (84): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+76 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (78): currentOutbox(), requeueSpentPreflight(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), unsettledAlert() (+70 more)

### Community 36 - "display-check.ts"
Cohesion: 0.09
Nodes (29): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+21 more)

### Community 37 - "projects.ts"
Cohesion: 0.05
Nodes (80): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+72 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.10
Nodes (38): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, issueSource(), matchesScannerObservation() (+30 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+55 more)

### Community 40 - "agents.ts"
Cohesion: 0.03
Nodes (103): followupReadOnly(), SlackResultSchema, SlackVerificationSchema, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+95 more)

### Community 41 - "shared.ts"
Cohesion: 0.03
Nodes (176): DECISION_KINDS, needsDecision(), afterDraft(), APPROACH_GUIDANCE, firstBuildStage(), missingApproachStage(), nextJobStage(), plannedNext() (+168 more)

### Community 42 - "display-recheck.ts"
Cohesion: 0.26
Nodes (14): displayBinding(), eventId(), displayRecheck(), original(), receipts(), verifiedDisplayOutcome(), recoveryBreakdown(), admittedId() (+6 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+44 more)

### Community 44 - "team-conversation-pump.ts"
Cohesion: 0.14
Nodes (29): assertConversationReadback(), pump(), harperHandoff(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+21 more)

### Community 45 - "coordination.ts"
Cohesion: 0.06
Nodes (48): reconcileNoticeConfirmations(), savePickup(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites() (+40 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (78): uneditedDescription(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, credentialOptions() (+70 more)

### Community 48 - "request.ts"
Cohesion: 0.15
Nodes (34): MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), retirePreparation(), awaitOutcome() (+26 more)

### Community 49 - "deploy-command.ts"
Cohesion: 0.12
Nodes (38): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), readActiveRelease(), checkRepairTarget() (+30 more)

### Community 50 - "stopped-record.ts"
Cohesion: 0.12
Nodes (29): StopFacts, LANES, foldMirroredTicketWorkers(), failed(), handedBack(), includes(), INTERRUPTED_RECEIPT, issue() (+21 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+46 more)

### Community 52 - "incidents.ts"
Cohesion: 0.05
Nodes (92): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident, ObservedSubject, DisplayReading, expectedWait() (+84 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.10
Nodes (35): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+27 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (47): readOnlyHistory(), settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership() (+39 more)

### Community 57 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, ProviderStatusChecks, claudeSignedOut() (+14 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.07
Nodes (69): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+61 more)

### Community 59 - "task-briefing.ts"
Cohesion: 0.04
Nodes (85): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+77 more)

### Community 60 - "Library.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+56 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (35): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), repairAvailability() (+27 more)

### Community 62 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 63 - "producer.ts"
Cohesion: 0.11
Nodes (26): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+18 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.05
Nodes (82): coveredIssueReadback(), closure(), comment(), AlertContext, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody() (+74 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.11
Nodes (38): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+30 more)

### Community 66 - "ref_node_crypto"
Cohesion: 0.11
Nodes (40): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), DELAYS (+32 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "RateLimitSamples"
Cohesion: 0.11
Nodes (10): bindGitHubRunner(), GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, reading() (+2 more)

### Community 69 - "audit.ts"
Cohesion: 0.14
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+15 more)

### Community 70 - "security.ts"
Cohesion: 0.04
Nodes (72): followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+64 more)

### Community 71 - "observe-prs.ts"
Cohesion: 0.19
Nodes (18): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), completedClosure(), retirable(), retireCompletedIssues(), retirementRecords() (+10 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.09
Nodes (44): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+36 more)

### Community 73 - "effect.ts"
Cohesion: 0.09
Nodes (36): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+28 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+48 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.05
Nodes (71): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+63 more)

### Community 76 - "process.ts"
Cohesion: 0.05
Nodes (61): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), attributedThread(), nativeThread(), QuotaAttribution, Receipt (+53 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.10
Nodes (35): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+27 more)

### Community 78 - ".emit"
Cohesion: 0.10
Nodes (35): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+27 more)

### Community 79 - "features/workflow.ts"
Cohesion: 0.15
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 80 - "original-git.ts"
Cohesion: 0.09
Nodes (59): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+51 more)

### Community 81 - "trial-proof.ts"
Cohesion: 0.12
Nodes (41): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+33 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.11
Nodes (29): BoundedRead, done(), readBoundedNoFollow(), EvidenceOutcome, backfillClaudeCost(), CompletionReader, codexHome(), readCodexRollout() (+21 more)

### Community 83 - "candidate-workspace.ts"
Cohesion: 0.16
Nodes (20): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+12 more)

### Community 84 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (94): ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory() (+86 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), decidedFor(), DeliveryRetryDecision (+56 more)

### Community 86 - "engine.ts"
Cohesion: 0.09
Nodes (10): ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance(), reconcileMaintenance() (+2 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (36): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+28 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+18 more)

### Community 89 - "features.ts"
Cohesion: 0.16
Nodes (25): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+17 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 91 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (33): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+25 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "outbox.ts"
Cohesion: 0.08
Nodes (44): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+36 more)

### Community 94 - "Outbox.tsx"
Cohesion: 0.11
Nodes (26): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+18 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.21
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 96 - "it-specialist.ts"
Cohesion: 0.09
Nodes (34): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), followUpPicture() (+26 more)

### Community 97 - "projectPolicy"
Cohesion: 0.20
Nodes (17): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+9 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.08
Nodes (48): quotaLinkedPR(), openPullInventory(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boundGitHubRunner(), currentGitHubProject() (+40 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (22): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+14 more)

### Community 101 - "readable-jira-comment.ts"
Cohesion: 0.10
Nodes (32): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+24 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (33): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+25 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.10
Nodes (25): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+17 more)

### Community 106 - "intent.ts"
Cohesion: 0.13
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

### Community 107 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 109 - "routing.cjs"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.13
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 114 - "pr-observation-shape.ts"
Cohesion: 0.16
Nodes (22): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+14 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (67): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+59 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "discovery-recovery.ts"
Cohesion: 0.33
Nodes (5): Assessment, discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash()

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.10
Nodes (35): nextAttemptAt(), az(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses() (+27 more)

### Community 123 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "work.ts"
Cohesion: 0.04
Nodes (67): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+59 more)

### Community 126 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.29
Nodes (17): bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+9 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 129 - "publication-identity.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 130 - "restart-writer.ts"
Cohesion: 0.19
Nodes (20): unreplayableQuotaWriter(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WRITER_STAGES (+12 more)

### Community 131 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 132 - "follow-production.ts"
Cohesion: 0.14
Nodes (24): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+16 more)

### Community 133 - "Store"
Cohesion: 0.02
Nodes (115): currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution(), single() (+107 more)

### Community 134 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "retire-bot-closed-pr.ts"
Cohesion: 0.20
Nodes (21): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+13 more)

### Community 139 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+10 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 142 - "supersedingDelivery"
Cohesion: 0.10
Nodes (18): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement() (+10 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.18
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+9 more)

### Community 144 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (39): dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative(), completedClaim() (+31 more)

### Community 145 - "repair-session-receipt.ts"
Cohesion: 0.18
Nodes (14): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), add(), CodexRequest, CodexTokens (+6 more)

### Community 146 - ".save"
Cohesion: 0.10
Nodes (25): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+17 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 149 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (35): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert() (+27 more)

### Community 150 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (24): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+16 more)

### Community 151 - "EffectIntent"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+13 more)

### Community 152 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift() (+1 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "canonical"
Cohesion: 0.15
Nodes (21): assertActionableFinding(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod (+13 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "advance-recovery.ts"
Cohesion: 0.21
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+6 more)

### Community 158 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 159 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (28): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+20 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 161 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 162 - "vendor-review-readback.ts"
Cohesion: 0.13
Nodes (21): vendorReadbackRoute(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+13 more)

### Community 163 - "plans.cjs"
Cohesion: 0.18
Nodes (17): CostEntry, TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.28
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+2 more)

### Community 165 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 169 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 170 - "readBoundedNoFollowSync"
Cohesion: 0.15
Nodes (17): captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+9 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.31
Nodes (10): assignmentDiagnostics(), diagnosticContext(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps() (+2 more)

### Community 173 - "pr-conversation-comment.ts"
Cohesion: 0.21
Nodes (14): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), Execute, postPrComment() (+6 more)

### Community 174 - "quota/reconcile.ts"
Cohesion: 0.28
Nodes (13): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+5 more)

### Community 175 - "project-graphql.ts"
Cohesion: 0.08
Nodes (72): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), LaneOperation, laneWrite() (+64 more)

### Community 176 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 177 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 178 - "transport.ts"
Cohesion: 0.17
Nodes (12): localCacheRoot(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+4 more)

### Community 179 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 181 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+4 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 184 - "interrupted-work-recovery.ts"
Cohesion: 0.25
Nodes (10): interruptAdoptions(), interruptCorrectionAtStartup(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+2 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 187 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 188 - "service-plist.ts"
Cohesion: 0.14
Nodes (22): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts(), satisfiesRange() (+14 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "cms-handoff/capture.ts"
Cohesion: 0.23
Nodes (12): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+4 more)

### Community 191 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 192 - "claude.ts"
Cohesion: 0.19
Nodes (7): claudeArguments(), claudeDiscussionArguments(), claudeRepairArguments(), invocation(), Boundary, RepairInputs, repairInvocation()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "codex-rollout-file.ts"
Cohesion: 0.42
Nodes (8): createdAt(), dayDirs(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), nativeFileIdentity(), strictCodexFamily()

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "project-policy-config.ts"
Cohesion: 0.32
Nodes (6): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubObjectId, positiveId, parseHolds(), policySchema

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "SessionBridge"
Cohesion: 0.33
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 201 - "codex.ts"
Cohesion: 0.53
Nodes (5): ModelRoute, codexArguments(), codexDiscussionArguments(), codexRepairArguments(), invocation()

### Community 202 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 203 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 204 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 218 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 221 - "launch-profile.ts"
Cohesion: 0.27
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 223 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `currentAssignment`, `holdReason`, `TicketJob`, `decide-review.ts`, `digest`, `action-facts.ts`, `board-preflight.ts`, `run-retrospective.ts`, `features.ts`, `deploy.ts`, `owner-merged-stopped.ts`, `knowledge.ts`, `daily-cto.ts`, `lesson-selection.ts`, `decide-review.ts`, `activeEffectId`, `repair-activation.ts`, `features/workflow.ts`, `ref_zod`, `linked-pickup.ts`, `authorization.ts`, `project-bindings.ts`, `writer-admission.ts`, `EffectIntent`, `marker-correction.ts`, `write-boundary.ts`, `admit-improvement.ts`, `.getEffect`, `ref_node_sqlite`, `assignment-poll.ts`, `source-review-evidence.ts`, `ref_node_sqlite`, `agents.ts`, `shared.ts`, `investigations/ledger.ts`, `team-conversation-pump.ts`, `coordination.ts`, `requireProof`, `request.ts`, `stopped-record.ts`, `enrollment-gate.ts`, `incidents.ts`, `maintenance/maintenance.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `task-briefing.ts`, `tracking-issue.ts`, `ref_node_crypto`, `ref_node_crypto`, `security.ts`, `readBoundedBytesNoFollowSync`, `effect.ts`, `blocker-followups.ts`, `publish-pr.ts`, `process.ts`, `.emit`, `features/workflow.ts`, `original-git.ts`, `trial-proof.ts`, `run-accounting.ts`, `candidate-workspace.ts`, `incidents/routes.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `features.ts`, `conversations/conversations.ts`, `scheduler.ts`, `outbox.ts`, `it-specialist.ts`, `projectPolicy`, `file-lesson-issue.ts`, `ticket-evidence.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `intent.ts`, `observe-github-merges.ts`, `audit-plan-candidates.cjs`, `routing.cjs`, `HistoryRefusal`, `JiraIssuePublisher`, `ref_node_child_process`, `maintenance/maintenance.ts`, `session-bridge.ts`, `discovery-recovery.ts`, `merge-wiki-sync.cjs`, `work.ts`, `enrollment-gate.ts`, `publication-identity.ts`, `restart-writer.ts`, `goal-reviews.ts`, `follow-production.ts`, `poll-timings.ts`, `retire-bot-closed-pr.ts`, `controller-runtime.ts`, `sign-in-unpark.ts`, `supersedingDelivery`, `source-review-boundary.ts`, `failed-native-archive.ts`, `.save`, `covered-alert/observe.ts`, `jira-attempts.ts`, `EffectIntent`, `evidence-artifacts.ts`, `advance-recovery.ts`, `recover-source-scan.ts`, `vendor-review-readback.ts`, `unsent-time.ts`, `indeterminate`, `ITDeskBlockers.tsx`, `pr-conversation-comment.ts`, `quota/reconcile.ts`, `project-graphql.ts`, `interrupted-work-recovery.ts`, `cms-handoff/capture.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.054343434343434346 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `currentAssignment`, `holdReason`, `TicketJob`, `publication-identity.ts`, `poll-timings.ts`, `controller-runtime.ts`, `deploy.ts`, `daily-cto.ts`, `failed-native-archive.ts`, `.save`, `covered-alert/observe.ts`, `features/workflow.ts`, `repair-activation.ts`, `ref_zod`, `authorization.ts`, `canonical`, `jira-attempts.ts`, `EffectIntent`, `marker-correction.ts`, `connectWith`, `admit-improvement.ts`, `recover-source-scan.ts`, `.getEffect`, `ref_node_sqlite`, `assignment-poll.ts`, `unsent-time.ts`, `projects.ts`, `source-review-evidence.ts`, `agents.ts`, `shared.ts`, `readBoundedNoFollowSync`, `coordination.ts`, `pr-conversation-comment.ts`, `project-graphql.ts`, `requireProof`, `deploy-command.ts`, `maintenance/maintenance.ts`, `service-health.ts`, `project-bindings-config.ts`, `task-briefing.ts`, `service-plist.ts`, `repair-session.ts`, `cms-handoff/capture.ts`, `producer.ts`, `repair-tip.ts`, `ref_node_crypto`, `security.ts`, `readBoundedBytesNoFollowSync`, `effect.ts`, `wiki-check.ts`, `publish-pr.ts`, `process.ts`, `.emit`, `features/workflow.ts`, `original-git.ts`, `trial-proof.ts`, `candidate-workspace.ts`, `incidents/routes.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `candidate-sandbox.ts`, `CommandRegistry`, `projectPolicy`, `classify-marked-commits.ts`, `ticket-evidence.ts`, `readable-jira-comment.ts`, `intent.ts`, `audit-plan-candidates.cjs`, `routing.cjs`, `JiraIssuePublisher`, `maintenance/maintenance.ts`, `session-bridge.ts`, `merge-wiki-sync.cjs`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.02495908346972177 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `currentAssignment`, `holdReason`, `restart-writer.ts`, `TicketJob`, `decide-review.ts`, `Store`, `digest`, `index.tsx`, `board-preflight.ts`, `run-retrospective.ts`, `features.ts`, `retire-bot-closed-pr.ts`, `sign-in-unpark.ts`, `owner-merged-stopped.ts`, `App.tsx`, `decide-review.ts`, `activeEffectId`, `covered-alert/observe.ts`, `EffectIntent`, `linked-pickup.ts`, `authorization.ts`, `writer-admission.ts`, `marker-correction.ts`, `ref_node_sqlite`, `assignment-poll.ts`, `agents.ts`, `shared.ts`, `team-conversation-pump.ts`, `coordination.ts`, `quota/reconcile.ts`, `project-graphql.ts`, `request.ts`, `incidents.ts`, `interrupted-work-recovery.ts`, `scheduled-work.ts`, `tracking-issue.ts`, `landed-fix.ts`, `observe-prs.ts`, `effect.ts`, `publish-pr.ts`, `process.ts`, `original-git.ts`, `delivery-retry.ts`, `scheduler.ts`, `outbox.ts`, `it-specialist.ts`, `classify-marked-commits.ts`, `readiness/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `maintenance/maintenance.ts`, `discovery-recovery.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.02455897613282601 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.049367605059159526 - nodes in this community are weakly interconnected._