# Graph Report - the-office  (2026-12-21)

## Corpus Check
- 1972 files · ~893,748 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10863 nodes · 51448 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1500 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91c9cc9a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- covered-alert/observe.ts
- officeTime
- request.ts
- digest
- Coordinator
- unsettledEffects
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- park-writes.ts
- MapView.tsx
- Ticket
- App.tsx
- PanelHeader
- Execute
- work.ts
- decide-review.ts
- jira-azure/issue-publication.ts
- retrospective-subject.ts
- Outbox.tsx
- handoff-admission.ts
- LessonReviewActions.tsx
- linked-pickup.ts
- notifications.ts
- process.ts
- accept-stage-result.ts
- admit-repair-waits.ts
- learningDigest
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- accept-retrospective.ts
- knowledge.ts
- reconcileGitHubWrite
- agents.ts
- ref_node_sqlite
- controller-runtime.ts
- ticket-stage-runner.ts
- retirement-hold.ts
- state-parts.ts
- classify-marked-commits.ts
- incidents.ts
- assignment-poll.ts
- assertDeliveryMayMutate
- deploy-command.ts
- Offices
- http/context.ts
- stopped-record.ts
- it-specialist.ts
- work-results.ts
- accessibility-sources.ts
- pr-observation-graphql.ts
- offices.ts
- evidence-artifacts.ts
- failed-native-archive.ts
- github-delivery.ts
- worker-runtime.ts
- blocker-followups.ts
- retired-completion.ts
- publish-pr.ts
- activeEffectId
- vendor-issue.ts
- .save
- OfficeScene.tsx
- cto-collector.ts
- ITDeskBlockers.tsx
- .transaction
- DeploymentFence
- goal-reporting.ts
- hours-history.ts
- github.ts
- credential-spans.ts
- goal-reviews.ts
- pre-tool-vendor-readback.ts
- currentAssignment
- DrawerTopic.tsx
- run.ts
- outbox.ts
- open-issue-list.ts
- write-boundary.ts
- .emit
- delivery-retry.ts
- indeterminate
- remove-candidate.ts
- source-scan-archive.ts
- bot-redo/ledger.ts
- useLiveTiming.ts
- poll-timings.ts
- control-store.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- adoptionFor
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- delivery-repairs.ts
- RecoveryReadEvidence
- common.cjs
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- readBoundedBytesNoFollowSync
- action-facts.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- original-evidence.ts
- readBoundedNoFollowSync
- investigations/ledger.ts
- refresh.cjs
- sign-in-unpark.ts
- daily-cto.ts
- .getEffect
- provider-evidence.ts
- Execute
- release-marker-stop.ts
- jira-to-do.ts
- display-check.ts
- security.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- coordination-pump.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- engine.ts
- retired-links.cjs
- telemetry.ts
- it-request.ts
- pnpm-age-violation.ts
- harnessDelivers
- enrollment-gate.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- OfficeEntry
- cms-handoff/capture.ts
- unsent-time.ts
- landed-fix.ts
- session-scope.ts
- recorded-gh-command.ts
- interrupted-work-recovery.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- coordination.ts
- pr-conversation-comment.ts
- GitHubOperations
- shared.ts
- local-config.ts
- sanitize
- reconcile-merges.cjs
- pre-push-boundary.ts
- vendor-issue-operator.ts
- incident-command.ts
- publish-refresh.cjs
- on-merge-sync.cjs
- ref_node_child_process
- cms-handoff/ledger.ts
- OfficeConfigView.tsx
- scan.ts
- upstream-window.ts
- launch-profile.ts
- spawn-command.ts
- audit.ts
- incidents/routes.ts
- ControlStore
- trial-pr-edit.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- Role
- call-ledger.ts
- release-marker-policy.ts
- publisher-wait.ts
- detail-html.cjs
- compare-handoffs.ts
- pr-transitions.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- redactEvidence
- validate_wiki_pr_body.cjs
- provider-limit-resolution.ts
- wiki-check.ts
- intent.ts
- history-archive.ts
- scan
- command-registry.ts
- session-inventory-worker.ts
- continue-access-only-plan.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- merge-reads.cjs
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- JiraWorklogTransport
- packed-consumer-pnpm.ts
- time-readback.ts
- draft-provenance.ts
- holdReason

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 460 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 215 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (221 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): readOnlyHistory(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+41 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (38): OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), AlertContext, observeCoveredAlert() (+30 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (94): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+86 more)

### Community 4 - "request.ts"
Cohesion: 0.20
Nodes (22): retirePreparation(), readBackRedo(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), OVERDUE, readBackRequests() (+14 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (142): runHarnessStage(), assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+134 more)

### Community 6 - "Coordinator"
Cohesion: 0.07
Nodes (4): savePickup(), coordination(), Coordinator, PollTrace

### Community 7 - "unsettledEffects"
Cohesion: 0.04
Nodes (82): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightReads() (+74 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (96): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+88 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), captureLearning() (+92 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (28): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt() (+20 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.09
Nodes (66): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+58 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.05
Nodes (65): KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+57 more)

### Community 13 - "Ticket"
Cohesion: 0.04
Nodes (89): nextAttemptAt(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, parksInJira(), jiraReadbackPrompt(), jiraReconcilePrompt() (+81 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (70): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), lessonsView(), releaseSoundEvents, themeColor (+62 more)

### Community 15 - "PanelHeader"
Cohesion: 0.08
Nodes (42): guidanceExcerpt(), ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+34 more)

### Community 16 - "Execute"
Cohesion: 0.05
Nodes (89): Execute, coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+81 more)

### Community 17 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+17 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (94): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+86 more)

### Community 19 - "jira-azure/issue-publication.ts"
Cohesion: 0.06
Nodes (29): JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher (+21 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (46): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+38 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.08
Nodes (48): checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, isLessonDecision(), outboxStop() (+40 more)

### Community 22 - "handoff-admission.ts"
Cohesion: 0.11
Nodes (38): handoff(), actionKey(), bindHandoff(), bindings(), bound(), CATEGORIZED, claimed(), Entry (+30 more)

### Community 23 - "LessonReviewActions.tsx"
Cohesion: 0.10
Nodes (31): knowledgeOutbox(), lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision, PARTS (+23 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (105): refreshBacklogPromotionOutbox(), verifyStatusWrite(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+97 more)

### Community 25 - "notifications.ts"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+32 more)

### Community 26 - "process.ts"
Cohesion: 0.05
Nodes (76): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+68 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (137): currentBoundWorker(), assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+129 more)

### Community 28 - "admit-repair-waits.ts"
Cohesion: 0.08
Nodes (36): dismissalLapse(), invalidateDismissals(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+28 more)

### Community 29 - "learningDigest"
Cohesion: 0.05
Nodes (62): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), common, problems, products, relevantNote(), tokens() (+54 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (47): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+39 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (26): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+46 more)

### Community 33 - "deploy.ts"
Cohesion: 0.09
Nodes (45): ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+37 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.10
Nodes (71): coveredAuthority(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites(), canonical() (+63 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.12
Nodes (24): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+16 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.05
Nodes (102): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+94 more)

### Community 37 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (38): originalBoardWrite(), settleOriginalBoard(), CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), officeMergeProvenance() (+30 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (107): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+99 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (70): assessmentSubject(), originalWriter(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, backupObserver() (+62 more)

### Community 40 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (18): project, [projectId, jobId, ...extra], [id, job, ...extra], project, [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase (+10 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (83): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+75 more)

### Community 42 - "retirement-hold.ts"
Cohesion: 0.38
Nodes (9): scheduleRetiredCheckout(), deliveryHumanHeld(), completedClosure(), retirable(), retireCompletedIssues(), live(), retirementHold(), retirementRecords() (+1 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 44 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (27): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+19 more)

### Community 45 - "incidents.ts"
Cohesion: 0.08
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), digest(), incidentId() (+39 more)

### Community 46 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (64): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts() (+56 more)

### Community 47 - "assertDeliveryMayMutate"
Cohesion: 0.05
Nodes (59): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+51 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (62): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+54 more)

### Community 49 - "Offices"
Cohesion: 0.07
Nodes (14): QuestionNotifications, connectInitiative(), employeeDecisionCount(), CommittedBrain, hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS (+6 more)

### Community 50 - "http/context.ts"
Cohesion: 0.09
Nodes (24): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, runningRevision(), runningRevision(), PORT (+16 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+58 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.14
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 53 - "work-results.ts"
Cohesion: 0.11
Nodes (24): checkProvenance(), carry(), Source, workResults(), safeOrigin(), observations(), instant(), feed (+16 more)

### Community 54 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (24): previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+16 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "offices.ts"
Cohesion: 0.09
Nodes (66): ConversationRetry, reconcileConversation(), commandFeature(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+58 more)

### Community 57 - "evidence-artifacts.ts"
Cohesion: 0.28
Nodes (12): evidenceDirectory(), readEvidence(), storeEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+4 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (52): coveredMaintenanceStop(), file, project, root, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership (+44 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.03
Nodes (160): BasePreflightBoardRetry, assertNoModelFallback(), scratchInstructions(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+152 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (144): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assessLessonGap() (+136 more)

### Community 61 - "blocker-followups.ts"
Cohesion: 0.22
Nodes (18): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), diagnosticSnapshot() (+10 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.10
Nodes (26): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+18 more)

### Community 63 - "publish-pr.ts"
Cohesion: 0.08
Nodes (43): activeRetry(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult(), receipt() (+35 more)

### Community 64 - "activeEffectId"
Cohesion: 0.05
Nodes (118): ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), LaneOperation, laneWrite() (+110 more)

### Community 65 - "vendor-issue.ts"
Cohesion: 0.19
Nodes (18): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), maintenanceSuperseded() (+10 more)

### Community 66 - ".save"
Cohesion: 0.08
Nodes (61): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+53 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 68 - "cto-collector.ts"
Cohesion: 0.18
Nodes (18): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+10 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.15
Nodes (21): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason(), itAgent() (+13 more)

### Community 70 - ".transaction"
Cohesion: 0.06
Nodes (62): approveFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+54 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "goal-reporting.ts"
Cohesion: 0.22
Nodes (15): answersGoalEvidenceRequest(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore, acceptedGoalReport(), GOAL_REPORT_GUIDANCE (+7 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.19
Nodes (19): correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt(), hoursCorrectionId() (+11 more)

### Community 74 - "github.ts"
Cohesion: 0.07
Nodes (32): bindGitHubRunner(), Runner, GitHubCalls, GitHubMonitor, AppPrincipals, serviceAppPrincipals, WriteCredential, credentialOptions() (+24 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+7 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 78 - "currentAssignment"
Cohesion: 0.08
Nodes (77): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), enterBoundRetry(), parentPrerequisite(), hasOrdinaryLaneWrite(), laneEffectKey(), assessDeliveryAuthority() (+69 more)

### Community 79 - "DrawerTopic.tsx"
Cohesion: 0.18
Nodes (23): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState() (+15 more)

### Community 80 - "run.ts"
Cohesion: 0.11
Nodes (27): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+19 more)

### Community 81 - "outbox.ts"
Cohesion: 0.06
Nodes (61): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+53 more)

### Community 82 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 83 - "write-boundary.ts"
Cohesion: 0.03
Nodes (118): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+110 more)

### Community 84 - ".emit"
Cohesion: 0.06
Nodes (53): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), bindDiscoveryResume() (+45 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (48): DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+40 more)

### Community 86 - "indeterminate"
Cohesion: 0.13
Nodes (44): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+36 more)

### Community 87 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (24): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+16 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (20): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+12 more)

### Community 89 - "bot-redo/ledger.ts"
Cohesion: 0.37
Nodes (12): assertAutomationEffects(), belongsTo(), botOf(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor() (+4 more)

### Community 90 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "control-store.ts"
Cohesion: 0.21
Nodes (7): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (50): automaticPickupStatus(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+42 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (27): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+19 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (58): original(), BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+50 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (43): featureItemComplete(), reconcileFeatureCompletion(), normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff (+35 more)

### Community 97 - "adoptionFor"
Cohesion: 0.33
Nodes (11): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), observeRedos(), replacement(), linkState (+3 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.08
Nodes (47): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+39 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "delivery-repairs.ts"
Cohesion: 0.05
Nodes (61): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork() (+53 more)

### Community 105 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (48): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+40 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.10
Nodes (41): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+33 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (39): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, PollOutcome, ReadVerdict (+31 more)

### Community 114 - "readBoundedBytesNoFollowSync"
Cohesion: 0.11
Nodes (21): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+13 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.20
Nodes (14): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+6 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.08
Nodes (50): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+42 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 122 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (32): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+24 more)

### Community 124 - "refresh.cjs"
Cohesion: 0.27
Nodes (11): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+3 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 126 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports, WAITING (+1 more)

### Community 127 - ".getEffect"
Cohesion: 0.08
Nodes (32): NOT_LANDED_SETTLE_MS, settleNotLanded(), PromotionBefore, rejectStalePromotions(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect() (+24 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 129 - "Execute"
Cohesion: 0.29
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 130 - "release-marker-stop.ts"
Cohesion: 0.10
Nodes (36): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection() (+28 more)

### Community 131 - "jira-to-do.ts"
Cohesion: 0.08
Nodes (46): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+38 more)

### Community 132 - "display-check.ts"
Cohesion: 0.06
Nodes (75): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+67 more)

### Community 133 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "coordination-pump.ts"
Cohesion: 0.11
Nodes (42): ATTEMPT_DELAYS_MS, pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+34 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (32): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+24 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.14
Nodes (24): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+16 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "engine.ts"
Cohesion: 0.04
Nodes (61): ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ContinuationIO (+53 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.08
Nodes (32): comparable(), EvidenceOutcome, recordRunEvidence(), CodexRollout, summary(), CacheWriteDuration, CODEX_ROWS, codexPriceRef() (+24 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "harnessDelivers"
Cohesion: 0.04
Nodes (133): readBoundRecovery(), readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR() (+125 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.24
Nodes (19): featureEffectGate(), discoveryPrompt(), planPrompt(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+11 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (27): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+19 more)

### Community 151 - "OfficeEntry"
Cohesion: 0.20
Nodes (9): dailyGoalCoverage(), repeats(), OfficeEntry, DailyCTOBriefing, DailyCTOResult, DailyGoalUpdate, GoalEvidenceRequest, GoalProgress (+1 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 153 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 154 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "interrupted-work-recovery.ts"
Cohesion: 0.33
Nodes (8): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), recover()

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "coordination.ts"
Cohesion: 0.09
Nodes (30): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+22 more)

### Community 161 - "pr-conversation-comment.ts"
Cohesion: 0.14
Nodes (20): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs() (+12 more)

### Community 162 - "GitHubOperations"
Cohesion: 0.44
Nodes (3): GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 163 - "shared.ts"
Cohesion: 0.02
Nodes (197): ctoInputIdentityMatches(), ctoInputRecovered(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs (+189 more)

### Community 164 - "local-config.ts"
Cohesion: 0.18
Nodes (20): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), assertUniqueProjectKeys(), Entry, LocalBindings, localBindings() (+12 more)

### Community 165 - "sanitize"
Cohesion: 0.06
Nodes (43): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+35 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 168 - "vendor-issue-operator.ts"
Cohesion: 0.12
Nodes (23): OPERATOR_LOGIN, assignProducedIssue(), Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), SETTLED, hasMarker() (+15 more)

### Community 169 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 170 - "publish-refresh.cjs"
Cohesion: 0.20
Nodes (10): mapOnly(), { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState() (+2 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ref_node_child_process"
Cohesion: 0.17
Nodes (10): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), file, folder, logs (+2 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 174 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 175 - "scan.ts"
Cohesion: 0.08
Nodes (57): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+49 more)

### Community 176 - "upstream-window.ts"
Cohesion: 0.50
Nodes (3): commit, comparison, sha

### Community 177 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 178 - "spawn-command.ts"
Cohesion: 0.10
Nodes (30): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+22 more)

### Community 179 - "audit.ts"
Cohesion: 0.22
Nodes (16): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+8 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (52): clearPlanningOwner(), PlanningOwner, planningOwner(), citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf() (+44 more)

### Community 181 - "ControlStore"
Cohesion: 0.16
Nodes (7): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 182 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (115): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+107 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (48): Body, DeploymentFenceState, fenceTokenDigest(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+40 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.05
Nodes (127): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+119 more)

### Community 187 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "pr-transitions.ts"
Cohesion: 0.30
Nodes (8): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GOAL_EVIDENCE_LIMITS, GitHubPR

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.10
Nodes (20): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+12 more)

### Community 195 - "index.ts"
Cohesion: 0.05
Nodes (61): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+53 more)

### Community 196 - "redactEvidence"
Cohesion: 0.09
Nodes (31): sourceVersions(), mailboxFreeze(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted() (+23 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "provider-limit-resolution.ts"
Cohesion: 0.33
Nodes (7): investigatesLimitRefusal(), PROVIDER_RECOVERED, providerLimitResolution(), refusedAtLimit(), exitFailure(), MONTHS, providerLimit()

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "intent.ts"
Cohesion: 0.12
Nodes (26): ImplementationDecision, OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+18 more)

### Community 201 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 202 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 203 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 204 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 205 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 206 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 224 - "time-readback.ts"
Cohesion: 0.13
Nodes (22): Attempt, correctionAttempted(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+14 more)

### Community 226 - "draft-provenance.ts"
Cohesion: 0.19
Nodes (18): maintenanceVerifiedDraft(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+10 more)

### Community 228 - "holdReason"
Cohesion: 0.03
Nodes (236): hasLaneEffect(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), handsOff(), resumeRefusalParks() (+228 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `covered-alert/observe.ts`, `request.ts`, `digest`, `unsettledEffects`, `run-retrospective.ts`, `weekly-rollup.ts`, `park-writes.ts`, `Ticket`, `Execute`, `decide-review.ts`, `jira-azure/issue-publication.ts`, `retrospective-subject.ts`, `linked-pickup.ts`, `notifications.ts`, `process.ts`, `accept-stage-result.ts`, `admit-repair-waits.ts`, `learningDigest`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `ref_node_crypto`, `accept-retrospective.ts`, `knowledge.ts`, `reconcileGitHubWrite`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `retirement-hold.ts`, `state-parts.ts`, `classify-marked-commits.ts`, `assignment-poll.ts`, `assertDeliveryMayMutate`, `Offices`, `stopped-record.ts`, `it-specialist.ts`, `accessibility-sources.ts`, `offices.ts`, `evidence-artifacts.ts`, `failed-native-archive.ts`, `github-delivery.ts`, `worker-runtime.ts`, `blocker-followups.ts`, `retired-completion.ts`, `publish-pr.ts`, `activeEffectId`, `vendor-issue.ts`, `.save`, `ITDeskBlockers.tsx`, `.transaction`, `goal-reporting.ts`, `hours-history.ts`, `github.ts`, `goal-reviews.ts`, `pre-tool-vendor-readback.ts`, `currentAssignment`, `run.ts`, `outbox.ts`, `write-boundary.ts`, `.emit`, `delivery-retry.ts`, `indeterminate`, `remove-candidate.ts`, `bot-redo/ledger.ts`, `poll-timings.ts`, `control-store.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `features.ts`, `adoptionFor`, `time-scope.ts`, `run-accounting.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `delivery-repairs.ts`, `observe-github-merges.ts`, `jira-time.ts`, `action-facts.ts`, `HistoryRefusal`, `session-bridge.ts`, `original-evidence.ts`, `readBoundedNoFollowSync`, `investigations/ledger.ts`, `sign-in-unpark.ts`, `.getEffect`, `release-marker-stop.ts`, `promotion-pr.ts`, `coordination-pump.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `engine.ts`, `telemetry.ts`, `it-request.ts`, `harnessDelivers`, `enrollment-gate.ts`, `OfficeEntry`, `cms-handoff/capture.ts`, `unsent-time.ts`, `interrupted-work-recovery.ts`, `coordination.ts`, `pr-conversation-comment.ts`, `GitHubOperations`, `sanitize`, `vendor-issue-operator.ts`, `cms-handoff/ledger.ts`, `incidents/routes.ts`, `trial-pr-edit.ts`, `Role`, `scheduler.ts`, `index.ts`, `redactEvidence`, `provider-limit-resolution.ts`, `intent.ts`, `continue-access-only-plan.ts`, `time-readback.ts`, `draft-provenance.ts`, `holdReason`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06892655367231638 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `covered-alert/observe.ts`, `release-marker-stop.ts`, `request.ts`, `digest`, `officeTime`, `unsettledEffects`, `run-retrospective.ts`, `coordination-pump.ts`, `park-writes.ts`, `Execute`, `work.ts`, `harnessDelivers`, `decide-review.ts`, `enrollment-gate.ts`, `retrospective-subject.ts`, `readiness/failed-check-diagnosis.ts`, `linked-pickup.ts`, `landed-fix.ts`, `accept-stage-result.ts`, `interrupted-work-recovery.ts`, `ref_node_crypto`, `reconcileGitHubWrite`, `agents.ts`, `ticket-stage-runner.ts`, `retirement-hold.ts`, `assignment-poll.ts`, `assertDeliveryMayMutate`, `scan.ts`, `stopped-record.ts`, `it-specialist.ts`, `trial-pr-edit.ts`, `Role`, `github-delivery.ts`, `publish-pr.ts`, `activeEffectId`, `scheduler.ts`, `cto-collector.ts`, `currentAssignment`, `outbox.ts`, `delivery-retry.ts`, `indeterminate`, `remove-candidate.ts`, `bot-redo/ledger.ts`, `adoptionFor`, `draft-provenance.ts`, `holdReason`, `workflow-log/capture.ts`, `delivery-repairs.ts`, `observe-github-merges.ts`, `call-scope.ts`, `recovery-read-scope.ts`, `original-evidence.ts`, `sign-in-unpark.ts`, `.getEffect`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11285846438482887 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `covered-alert/observe.ts`, `unsettledEffects`, `maintenance/maintenance.ts`, `park-writes.ts`, `harnessDelivers`, `readiness/failed-check-diagnosis.ts`, `accept-stage-result.ts`, `shared.ts`, `knowledge.ts`, `ref_node_sqlite`, `cms-handoff/ledger.ts`, `assignment-poll.ts`, `assertDeliveryMayMutate`, `audit.ts`, `trial-pr-edit.ts`, `Role`, `github-delivery.ts`, `release-marker-policy.ts`, `failed-native-archive.ts`, `worker-runtime.ts`, `publish-pr.ts`, `wiki-check.ts`, `intent.ts`, `pre-tool-vendor-readback.ts`, `currentAssignment`, `outbox.ts`, `.emit`, `source-review-evidence.ts`, `adoptionFor`, `draft-provenance.ts`, `run-accounting.ts`, `holdReason`, `delivery-repairs.ts`, `original-evidence.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11378353376503238 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07019354838709678 - nodes in this community are weakly interconnected._