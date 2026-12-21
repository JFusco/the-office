# Graph Report - the-office  (2026-12-21)

## Corpus Check
- 1971 files · ~893,475 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10859 nodes · 51442 edges · 222 communities (214 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1499 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `911837ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- shared.ts
- covered-alert/observe.ts
- cx
- request.ts
- metadata-admission.ts
- Coordinator
- unsettledEffects
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- knowledge.ts
- MapView.tsx
- Ticket
- App.tsx
- Library.tsx
- .getEffect
- office/readiness.ts
- decide-review.ts
- EffectIntent
- retrospective-subject.ts
- app-config.ts
- blocker-followups.ts
- office-time.ts
- handsOff
- notifications.ts
- Effects
- accept-stage-result.ts
- Engine
- knowledge/routes.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- work.ts
- admit-improvement.ts
- checkedProjectKey
- artifact
- agents.ts
- ref_node_sqlite
- controller-runtime.ts
- ticket-stage-runner.ts
- retire-backlogged.ts
- state-parts.ts
- marker-correction.ts
- incidents.ts
- assignment-poll.ts
- TicketJob
- deploy-command.ts
- Offices
- post-conflict-preparation.ts
- stopped-record.ts
- it-specialist.ts
- closeout-recovery.ts
- identity-runtime.ts
- pr-observation-graphql.ts
- offices.ts
- ticket-evidence.ts
- .emit
- github-delivery.ts
- worker-runtime.ts
- supersedingDelivery
- retired-completion.ts
- link-draft-issue.ts
- activeEffectId
- trial-comment.ts
- jiraBinding
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- process.ts
- jira-azure/workflow.ts
- requests.ts
- hours-history.ts
- quota-governor.ts
- credential-spans.ts
- report-evidence.ts
- pre-tool-vendor-readback.ts
- ref_node_util
- Conversation.tsx
- run.ts
- outbox.ts
- github.ts
- route-activation.ts
- http/commands.ts
- delivery-retry.ts
- original-git.ts
- remove-candidate.ts
- source-scan-archive.ts
- github-readiness.ts
- classify-marked-commits.ts
- poll-timings.ts
- write-boundary.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- readRepo
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- GitHubDelivery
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
- transport.ts
- action-facts.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- assignment-prompt.ts
- owned-artifact.ts
- investigations/ledger.ts
- refresh.cjs
- sign-in-unpark.ts
- github-check-selection.ts
- Execute
- provider-evidence.ts
- history-budget.ts
- release-marker-stop.ts
- projects.ts
- display-check.ts
- JiraIssuePublisher
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- coordination.ts
- accessibility-sources.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- retired-links.cjs
- telemetry.ts
- it-request.ts
- pnpm-age-violation.ts
- digest
- enrollment-gate.ts
- useOfficePreferences.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- holdReason
- ref_zod
- unsent-time.ts
- trial-packet.ts
- session-scope.ts
- recorded-gh-command.ts
- contracts/write-identity.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- brain/brain-maintenance.ts
- pr-conversation-comment.ts
- writerSuccessor
- routing.ts
- model-routes.ts
- conversations/conversations.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- defaultPickupStatus
- incident-command.ts
- publish-refresh.cjs
- on-merge-sync.cjs
- ref_node_path
- cms-handoff/ledger.ts
- workflow-log/assignment.ts
- scan.ts
- comparison-reuse.ts
- launch-profile.ts
- spawn-command.ts
- audit.ts
- incidents/routes.ts
- daily-cto.ts
- trial-pr-edit.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- call-ledger.ts
- release-marker-policy.ts
- publisher-wait.ts
- detail-html.cjs
- compare-handoffs.ts
- pr-transitions.ts
- serve-graph.cjs
- Store
- security.ts
- redact-evidence.ts
- ref_node_child_process
- route-entry.ts
- wiki-check.ts
- .activeClaims
- retry-lane-readback.ts
- bound-writer.ts
- command
- session-inventory-worker.ts
- SoundPlayer
- live-reach.ts
- retire-external-delivery.ts
- qa-plan-retry.ts
- slack-supersession.ts
- salvage-worktree.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- push-destination.ts
- wait-idle.ts
- time-readback.ts
- draft-provenance.ts
- workKey
- reuse-quality.mjs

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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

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

## Communities (222 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot() (+43 more)

### Community 1 - "shared.ts"
Cohesion: 0.06
Nodes (63): jiraQueueProgress(), DailyCTOSummary, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+55 more)

### Community 2 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (48): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), assessmentDomain, assessOriginal(), privatePath(), hash (+40 more)

### Community 3 - "cx"
Cohesion: 0.07
Nodes (107): checkpointWorkHistory(), Conversation(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure(), OutboxMaintenanceStatus() (+99 more)

### Community 4 - "request.ts"
Cohesion: 0.15
Nodes (34): observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), adoptionFor(), restoreRedos(), retirePreparation(), awaitOutcome() (+26 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (125): retryRead(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite() (+117 more)

### Community 6 - "Coordinator"
Cohesion: 0.09
Nodes (4): savePickup(), coordination(), Coordinator, PickupPolicy

### Community 7 - "unsettledEffects"
Cohesion: 0.06
Nodes (62): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+54 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (115): TeamView, GoalProgress, officeDate(), SendMessage, OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply() (+107 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (105): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+97 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (34): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+26 more)

### Community 11 - "knowledge.ts"
Cohesion: 0.05
Nodes (68): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+60 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 13 - "Ticket"
Cohesion: 0.04
Nodes (82): jiraChatPrompt(), decisionHistory(), HISTORY_RULE, nextAttemptAt(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations (+74 more)

### Community 14 - "App.tsx"
Cohesion: 0.06
Nodes (52): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App() (+44 more)

### Community 15 - "Library.tsx"
Cohesion: 0.09
Nodes (36): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+28 more)

### Community 16 - ".getEffect"
Cohesion: 0.08
Nodes (54): readBackOrThrow(), rejectStalePromotions(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+46 more)

### Community 17 - "office/readiness.ts"
Cohesion: 0.22
Nodes (11): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, CountedCause (+3 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (88): packageAgeDetail(), withoutPackageAgeDetail(), officeTime(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+80 more)

### Community 19 - "EffectIntent"
Cohesion: 0.05
Nodes (56): Write, featureById(), GitHubFeaturePublisher, Link, linkFeature(), FeaturePublisher, PublicationReceipt, publishFeature() (+48 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (56): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), Origin, previewResult (+48 more)

### Community 21 - "app-config.ts"
Cohesion: 0.24
Nodes (17): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+9 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), nativeDeliveryResolved() (+41 more)

### Community 23 - "office-time.ts"
Cohesion: 0.09
Nodes (39): clockOptions, day, Instant, milliseconds, minutes, seconds, lessonDecisionState(), OutboxLessonDecision() (+31 more)

### Community 24 - "handsOff"
Cohesion: 0.06
Nodes (83): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+75 more)

### Community 25 - "notifications.ts"
Cohesion: 0.05
Nodes (54): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+46 more)

### Community 26 - "Effects"
Cohesion: 0.10
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (159): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+151 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+24 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (50): dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+42 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (29): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled() (+21 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (55): ghConfigIsCurrent(), INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document (+47 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (59): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+51 more)

### Community 34 - "work.ts"
Cohesion: 0.06
Nodes (104): quotaReplayBlocker(), unreplayableQuotaWriter(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart() (+96 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (78): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+70 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.04
Nodes (125): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), attemptedFiling(), knowledgeChatPrompt(), chatRecords() (+117 more)

### Community 37 - "artifact"
Cohesion: 0.07
Nodes (70): verifyOriginalLead(), completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+62 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (65): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+57 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (69): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+61 more)

### Community 40 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 42 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (33): initialBacklog(), initialManualStart(), notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), deliveryHumanHeld(), botAccount() (+25 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 44 - "marker-correction.ts"
Cohesion: 0.12
Nodes (34): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+26 more)

### Community 45 - "incidents.ts"
Cohesion: 0.07
Nodes (61): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), incidentId(), mailboxFreeze() (+53 more)

### Community 46 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (54): promotionEffects(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), ALERT_SCAN_INTERVAL_MS, alertScanDue() (+46 more)

### Community 47 - "TicketJob"
Cohesion: 0.07
Nodes (49): ProjectProgress, namedRepairIds(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+41 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.08
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+46 more)

### Community 49 - "Offices"
Cohesion: 0.09
Nodes (14): LANES, connectInitiative(), hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+6 more)

### Community 50 - "post-conflict-preparation.ts"
Cohesion: 0.09
Nodes (55): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+47 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (67): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+59 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+13 more)

### Community 53 - "closeout-recovery.ts"
Cohesion: 0.13
Nodes (34): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+26 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.11
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+13 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "offices.ts"
Cohesion: 0.09
Nodes (68): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), ProviderEvidence (+60 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (34): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+26 more)

### Community 58 - ".emit"
Cohesion: 0.06
Nodes (50): recoverCTOInput(), harperRequests(), nativeRecoveryAuthority(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+42 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.03
Nodes (143): BasePreflightBoardRetry, scratchInstructions(), runHarnessStage(), harnessDelivers(), legacyRecovery(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+135 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.10
Nodes (24): candidateWorkspaceEnvironment(), assignmentLookups, LOCAL_BINDINGS, labels, toolActivity(), workerActivity(), boundCodexResult(), claudeArguments() (+16 more)

### Community 61 - "supersedingDelivery"
Cohesion: 0.29
Nodes (9): finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+1 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.11
Nodes (23): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR, publishedWorkCleanedUp() (+15 more)

### Community 63 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (33): pendingQuotaBaseRecovery(), CARD_STATUS_QUERY, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication(), ExistingPublicationConflict (+25 more)

### Community 64 - "activeEffectId"
Cohesion: 0.04
Nodes (170): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+162 more)

### Community 65 - "trial-comment.ts"
Cohesion: 0.18
Nodes (27): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+19 more)

### Community 66 - "jiraBinding"
Cohesion: 0.10
Nodes (57): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+49 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+56 more)

### Community 68 - ".transaction"
Cohesion: 0.12
Nodes (19): helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), helperInstallation(), observeHelperGroups(), stopHelperGroups() (+11 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+16 more)

### Community 70 - "process.ts"
Cohesion: 0.05
Nodes (76): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+68 more)

### Community 71 - "jira-azure/workflow.ts"
Cohesion: 0.14
Nodes (22): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+14 more)

### Community 72 - "requests.ts"
Cohesion: 0.08
Nodes (28): observePrerequisites(), CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known (+20 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.19
Nodes (20): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+12 more)

### Community 74 - "quota-governor.ts"
Cohesion: 0.07
Nodes (31): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+23 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 76 - "report-evidence.ts"
Cohesion: 0.14
Nodes (24): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+16 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (42): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+34 more)

### Community 78 - "ref_node_util"
Cohesion: 0.05
Nodes (128): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+120 more)

### Community 79 - "Conversation.tsx"
Cohesion: 0.09
Nodes (36): coherentSendReceipt(), Receipt, ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+28 more)

### Community 80 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 81 - "outbox.ts"
Cohesion: 0.06
Nodes (65): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+57 more)

### Community 82 - "github.ts"
Cohesion: 0.11
Nodes (23): statusRevisionFrom(), GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+15 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.09
Nodes (43): GitHubAppConfig, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+35 more)

### Community 84 - "http/commands.ts"
Cohesion: 0.13
Nodes (26): boardPreflightCandidate(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueCaseReadback(), recoverBoardPreflights(), declineLessonIssue(), reactivateLesson(), retireLesson() (+18 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (48): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+40 more)

### Community 86 - "original-git.ts"
Cohesion: 0.13
Nodes (40): Classification, classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+32 more)

### Community 87 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (30): recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+22 more)

### Community 88 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (19): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, ArchiveBinding (+11 more)

### Community 89 - "github-readiness.ts"
Cohesion: 0.15
Nodes (25): publishedClosingIssues(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertAutomationEffects(), guardBoardMerge(), currentMergeChecks(), merge() (+17 more)

### Community 90 - "classify-marked-commits.ts"
Cohesion: 0.15
Nodes (19): ClassifyInput, WalkedCommit, Change, Impact, Inventories, namedEntries(), packageImpact(), listed() (+11 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "write-boundary.ts"
Cohesion: 0.13
Nodes (23): assignableUsers(), saveHumanAssignee(), appCredential(), operatorRollbackCredential(), githubIdentity(), GitHubIdentityRuntime, discoveryAuthors(), appToken() (+15 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (49): createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+41 more)

### Community 94 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), ProviderStatusChecks (+15 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (72): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+64 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.19
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+10 more)

### Community 97 - "readRepo"
Cohesion: 0.13
Nodes (27): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), readRepo(), adoptDependencyBot() (+19 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.08
Nodes (47): BoundedRead, done(), readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+39 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.16
Nodes (21): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+13 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "GitHubDelivery"
Cohesion: 0.05
Nodes (73): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), AlertContext, withHarnessWork(), Check (+65 more)

### Community 105 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (42): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+34 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (39): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

### Community 114 - "transport.ts"
Cohesion: 0.17
Nodes (13): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), auditGhOptions, logArchiveLimit, ProviderRead, ReadGap (+5 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.17
Nodes (18): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+10 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+37 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (35): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), read(), savedStageCompletion() (+27 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (37): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+29 more)

### Community 124 - "refresh.cjs"
Cohesion: 0.26
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (48): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA() (+40 more)

### Community 126 - "github-check-selection.ts"
Cohesion: 0.16
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+19 more)

### Community 127 - "Execute"
Cohesion: 0.14
Nodes (26): refreshBacklogPromotionOutbox(), Execute, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore (+18 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 129 - "history-budget.ts"
Cohesion: 0.10
Nodes (19): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+11 more)

### Community 130 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (30): CorrectionInput, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+22 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (75): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+67 more)

### Community 132 - "display-check.ts"
Cohesion: 0.05
Nodes (91): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+83 more)

### Community 133 - "JiraIssuePublisher"
Cohesion: 0.16
Nodes (5): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), publicationDescription()

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 137 - "coordination.ts"
Cohesion: 0.07
Nodes (64): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+56 more)

### Community 138 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (47): maintenancePolicies(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), noImpact (+39 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "OfficeProject"
Cohesion: 0.06
Nodes (56): IntakeView, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+48 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 144 - "it-request.ts"
Cohesion: 0.14
Nodes (38): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+30 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "digest"
Cohesion: 0.04
Nodes (122): readBoundRecovery(), readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR() (+114 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (24): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+16 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.08
Nodes (22): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+14 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+32 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (20): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+12 more)

### Community 151 - "holdReason"
Cohesion: 0.18
Nodes (18): blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), requireProof(), statIdentity(), completedConflictDraftCandidate(), repeatConflictRepairAdmission() (+10 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 153 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), dueUnsent() (+6 more)

### Community 154 - "trial-packet.ts"
Cohesion: 0.15
Nodes (18): QualifyEntry, approvedEntry(), AppTrialPacket, bindPacket(), BoundTrial, common, digest, isPullPacket() (+10 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "contracts/write-identity.ts"
Cohesion: 0.29
Nodes (12): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), SelectedWriter, EffectOperation, PatchObservation (+4 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "brain/brain-maintenance.ts"
Cohesion: 0.16
Nodes (12): BRAIN_DEPENDENCY_MERGES, BrainResult, brainResultStop(), GateMark, MAX_START_RETRIES, neverStarted(), START_RETRY_MS, unstartedCandidate() (+4 more)

### Community 161 - "pr-conversation-comment.ts"
Cohesion: 0.20
Nodes (14): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), Execute, postPrComment() (+6 more)

### Community 162 - "writerSuccessor"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 163 - "routing.ts"
Cohesion: 0.11
Nodes (22): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+14 more)

### Community 164 - "model-routes.ts"
Cohesion: 0.16
Nodes (15): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+7 more)

### Community 165 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (42): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+34 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.21
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 168 - "defaultPickupStatus"
Cohesion: 0.10
Nodes (31): defaultPickupStatus(), ensurePickupCard(), firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues() (+23 more)

### Community 169 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 170 - "publish-refresh.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ref_node_path"
Cohesion: 0.08
Nodes (18): file, folder, logs, root, qualify(), Fetch, NpmPublication, statementSchema (+10 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 174 - "workflow-log/assignment.ts"
Cohesion: 0.27
Nodes (12): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+4 more)

### Community 175 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+81 more)

### Community 176 - "comparison-reuse.ts"
Cohesion: 0.17
Nodes (17): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, observeComparisonInputs(), comparisonEvaluator(), evaluate(), confirmed, ConfirmedWindows (+9 more)

### Community 177 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 179 - "audit.ts"
Cohesion: 0.12
Nodes (30): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+22 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (63): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+55 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.05
Nodes (54): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+46 more)

### Community 182 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (45): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+37 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+32 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 187 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "pr-transitions.ts"
Cohesion: 0.30
Nodes (8): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GOAL_EVIDENCE_LIMITS, GitHubPR

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "Store"
Cohesion: 0.03
Nodes (65): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), CorrectionStep (+57 more)

### Community 195 - "security.ts"
Cohesion: 0.04
Nodes (85): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+77 more)

### Community 196 - "redact-evidence.ts"
Cohesion: 0.12
Nodes (19): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), ResumeArrivalsInput (+11 more)

### Community 197 - "ref_node_child_process"
Cohesion: 0.29
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "route-entry.ts"
Cohesion: 0.33
Nodes (10): assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), canonicalDigest(), canonicalJson(), entryDigest() (+2 more)

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - ".activeClaims"
Cohesion: 0.06
Nodes (54): cleanupDeliveryScratch(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), GitRead, nativeGitRead(), patchArgs (+46 more)

### Community 201 - "retry-lane-readback.ts"
Cohesion: 0.28
Nodes (7): readerStage, laneRefusal, retryCaseLaneReadback(), commit, evidence, selection, sha

### Community 202 - "bound-writer.ts"
Cohesion: 0.46
Nodes (7): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaRoute, quotaRoute()

### Community 203 - "command"
Cohesion: 0.10
Nodes (14): [id, job, ...extra], project, BrainMaintenance, gateMark(), providers, summary, CONTROLLER_RUNTIME, ControllerStartCheck (+6 more)

### Community 204 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 206 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 207 - "retire-external-delivery.ts"
Cohesion: 0.38
Nodes (8): mergedByOfficeBot(), completedPRReview(), completedPRReviews(), eligible(), ownerMergedWorkFinished(), ownerSettles(), retireExternalDeliveries(), settledExternalRepair()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 216 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 217 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 224 - "time-readback.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 226 - "draft-provenance.ts"
Cohesion: 0.14
Nodes (24): closeoutRequestResolved(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), observeRecovery() (+16 more)

### Community 228 - "workKey"
Cohesion: 0.07
Nodes (57): continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+49 more)

### Community 229 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `shared.ts`, `covered-alert/observe.ts`, `request.ts`, `metadata-admission.ts`, `unsettledEffects`, `run-retrospective.ts`, `weekly-rollup.ts`, `knowledge.ts`, `Ticket`, `.getEffect`, `EffectIntent`, `retrospective-subject.ts`, `blocker-followups.ts`, `handsOff`, `notifications.ts`, `Effects`, `accept-stage-result.ts`, `Engine`, `knowledge/routes.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `work.ts`, `admit-improvement.ts`, `checkedProjectKey`, `artifact`, `agents.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `ticket-stage-runner.ts`, `retire-backlogged.ts`, `state-parts.ts`, `marker-correction.ts`, `incidents.ts`, `assignment-poll.ts`, `TicketJob`, `Offices`, `post-conflict-preparation.ts`, `stopped-record.ts`, `it-specialist.ts`, `closeout-recovery.ts`, `identity-runtime.ts`, `offices.ts`, `ticket-evidence.ts`, `.emit`, `github-delivery.ts`, `worker-runtime.ts`, `supersedingDelivery`, `retired-completion.ts`, `link-draft-issue.ts`, `activeEffectId`, `trial-comment.ts`, `jiraBinding`, `OfficeScene.tsx`, `.transaction`, `ITDeskBlockers.tsx`, `process.ts`, `requests.ts`, `hours-history.ts`, `pre-tool-vendor-readback.ts`, `ref_node_util`, `run.ts`, `outbox.ts`, `github.ts`, `route-activation.ts`, `http/commands.ts`, `delivery-retry.ts`, `original-git.ts`, `remove-candidate.ts`, `github-readiness.ts`, `classify-marked-commits.ts`, `poll-timings.ts`, `write-boundary.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `readRepo`, `time-scope.ts`, `run-accounting.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `GitHubDelivery`, `observe-github-merges.ts`, `jira-time.ts`, `action-facts.ts`, `HistoryRefusal`, `session-bridge.ts`, `assignment-prompt.ts`, `owned-artifact.ts`, `investigations/ledger.ts`, `sign-in-unpark.ts`, `Execute`, `release-marker-stop.ts`, `projects.ts`, `display-check.ts`, `JiraIssuePublisher`, `promotion-pr.ts`, `coordination.ts`, `accessibility-sources.ts`, `source-review-boundary.ts`, `OfficeProject`, `it-request.ts`, `digest`, `enrollment-gate.ts`, `readiness/failed-check-diagnosis.ts`, `holdReason`, `ref_zod`, `unsent-time.ts`, `trial-packet.ts`, `brain/brain-maintenance.ts`, `pr-conversation-comment.ts`, `writerSuccessor`, `routing.ts`, `conversations/conversations.ts`, `defaultPickupStatus`, `ref_node_path`, `cms-handoff/ledger.ts`, `workflow-log/assignment.ts`, `comparison-reuse.ts`, `audit.ts`, `incidents/routes.ts`, `daily-cto.ts`, `trial-pr-edit.ts`, `sanitize`, `security.ts`, `redact-evidence.ts`, `.activeClaims`, `retry-lane-readback.ts`, `bound-writer.ts`, `command`, `retire-external-delivery.ts`, `time-readback.ts`, `draft-provenance.ts`, `workKey`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06874669487043893 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `shared.ts`, `covered-alert/observe.ts`, `release-marker-stop.ts`, `request.ts`, `metadata-admission.ts`, `cx`, `unsettledEffects`, `index.tsx`, `run-retrospective.ts`, `coordination.ts`, `knowledge.ts`, `.getEffect`, `digest`, `decide-review.ts`, `enrollment-gate.ts`, `retrospective-subject.ts`, `readiness/failed-check-diagnosis.ts`, `holdReason`, `handsOff`, `notifications.ts`, `accept-stage-result.ts`, `work.ts`, `routing.ts`, `artifact`, `retire-backlogged.ts`, `ref_node_path`, `marker-correction.ts`, `assignment-poll.ts`, `workflow-log/assignment.ts`, `comparison-reuse.ts`, `scan.ts`, `post-conflict-preparation.ts`, `audit.ts`, `stopped-record.ts`, `closeout-recovery.ts`, `it-specialist.ts`, `daily-cto.ts`, `sanitize`, `github-delivery.ts`, `link-draft-issue.ts`, `activeEffectId`, `trial-comment.ts`, `Store`, `.activeClaims`, `requests.ts`, `retry-lane-readback.ts`, `ref_node_util`, `retire-external-delivery.ts`, `outbox.ts`, `delivery-retry.ts`, `original-git.ts`, `remove-candidate.ts`, `github-readiness.ts`, `readRepo`, `draft-provenance.ts`, `workKey`, `workflow-log/capture.ts`, `GitHubDelivery`, `observe-github-merges.ts`, `call-scope.ts`, `action-facts.ts`, `HistoryRefusal`, `sign-in-unpark.ts`, `github-check-selection.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.057967313585291114 - nodes in this community are weakly interconnected._
- **Why does `StageResult` connect `accept-stage-result.ts` to `shared.ts`, `release-marker-stop.ts`, `cx`, `metadata-admission.ts`, `JiraIssuePublisher`, `knowledge.ts`, `Ticket`, `digest`, `decide-review.ts`, `retrospective-subject.ts`, `holdReason`, `handsOff`, `Effects`, `work.ts`, `artifact`, `agents.ts`, `ticket-stage-runner.ts`, `marker-correction.ts`, `ref_node_path`, `TicketJob`, `scan.ts`, `post-conflict-preparation.ts`, `stopped-record.ts`, `closeout-recovery.ts`, `github-delivery.ts`, `worker-runtime.ts`, `activeEffectId`, `jiraBinding`, `Store`, `jira-azure/workflow.ts`, `.activeClaims`, `report-evidence.ts`, `ref_node_util`, `original-git.ts`, `github-readiness.ts`, `workKey`, `GitHubDelivery`, `owned-artifact.ts`, `sign-in-unpark.ts`, `github-check-selection.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09234365867913501 - nodes in this community are weakly interconnected._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.06622236327091928 - nodes in this community are weakly interconnected._