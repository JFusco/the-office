# Graph Report - the-office  (2026-12-22)

## Corpus Check
- 1972 files · ~894,133 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10864 nodes · 51462 edges · 241 communities (232 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1500 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e739a48f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- OrgChart.tsx
- covered-alert/observe.ts
- cx
- bot-redo/reconcile.ts
- metadata-admission.ts
- assignment-poll-interval.ts
- currentAssignment
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- .api
- MapView.tsx
- read-only-stop.ts
- App.tsx
- lesson-selection.ts
- tracking-issue.ts
- work.ts
- decide-review.ts
- github/issue-publication.ts
- retrospective-facts.ts
- OfficeSnapshot
- blocker-followups.ts
- LessonsPanel.tsx
- handsOff
- notifications.ts
- Ticket
- TicketJob
- redactEvidence
- knowledge/routes.ts
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- admit-improvement.ts
- knowledge.ts
- store.ts
- agents.ts
- ref_node_sqlite
- server/cli.ts
- ticket-stage-runner.ts
- jira-stage.ts
- control-store.ts
- indeterminate
- incidents.ts
- .emit
- recover.ts
- deploy-command.ts
- Offices
- queue-repairs.ts
- stopped-record.ts
- it-specialist.ts
- windowFor
- canonical
- pr-observation-graphql.ts
- offices.ts
- ticket-evidence.ts
- failed-native-files.ts
- accept-stage-result.ts
- worker-runtime.ts
- change-scope.ts
- checkpoint-completion.ts
- project-graphql.ts
- .getEffect
- vendor-issue.ts
- jiraBinding
- OfficeScene.tsx
- goal-reviews.ts
- ITDeskBlockers.tsx
- features/workflow.ts
- DeploymentFence
- uncertain-effects.ts
- display-check.ts
- rate-limit-samples.ts
- credential-spans.ts
- trial-pr-edit.ts
- pre-tool-vendor-readback.ts
- board-preflight.ts
- Conversation.tsx
- run.ts
- outbox.ts
- open-issue-list.ts
- route-activation.ts
- http/commands.ts
- delivery-retry.ts
- original-git.ts
- remove-candidate.ts
- SourceScanArchive
- bot-redo/ledger.ts
- trial-comment.ts
- poll-timings.ts
- restart-writer.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- provider-observation.ts
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- marker-correction.ts
- RecoveryReadEvidence
- preparation-readback.ts
- observe-github-merges.ts
- metered-runner.ts
- on-merge-sync.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- transport.ts
- replay.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- original-evidence.ts
- vendor-readback-action.ts
- investigations/ledger.ts
- installation-token.ts
- sign-in-unpark.ts
- delivery-task.ts
- shared.ts
- audit.ts
- source-scan-archive.ts
- holdReason
- ref_zod
- deployed-fixes.ts
- security.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- coordination-pump.ts
- accessibility-sources.ts
- source-review-boundary.ts
- common.cjs
- sanitize
- retired-links.cjs
- telemetry.ts
- it-request.ts
- pnpm-age-violation.ts
- stale-base-update.ts
- pilot-delivery.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- jira-to-do.ts
- cms-handoff/capture.ts
- time-ledger.ts
- landed-fix.ts
- session-scope.ts
- recorded-gh-command.ts
- store/effects.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- coordination.ts
- request.ts
- write-boundary.ts
- decide-review.ts
- push-credentials.ts
- conversations/conversations.ts
- reconcile-merges.cjs
- rejected-draft-push.ts
- publish-pr.ts
- projectPolicy
- ref_node_child_process
- app-config.ts
- Store
- cms-handoff/ledger.ts
- lifecycle/contract.ts
- repair.ts
- supersedingDelivery
- readBoundedBytesNoFollowSync
- spawn-command.ts
- CommandFailure
- incidents/routes.ts
- daily-cto.ts
- trial-packet.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- Role
- call-ledger.ts
- release-marker-policy.ts
- project-policy.ts
- detail-html.cjs
- compare-handoffs.ts
- engine.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- resume-control.ts
- validate_wiki_pr_body.cjs
- migrations.ts
- wiki-check.ts
- digest
- history-archive.ts
- scan.ts
- command-registry.ts
- session-inventory-worker.ts
- continue-access-only-plan.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- cms-source-coverage.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- move-aside.ts
- packed-consumer-pnpm.ts
- checkout-status.ts
- contracts/write-identity.ts
- retired-completion.ts
- failed-native-archive.ts
- SessionBridge
- dates.cjs
- hours-history.ts
- failed-check-execution.ts
- scoped-reads.ts
- workflow-log/assignment.ts
- ref_node_path
- failed-native-provider.ts
- provider-email.ts
- fresh-instructions.ts
- source-comparison-packet.ts
- vendor-readback-ownership.ts
- cms-handoff/selection.ts
- executable-acl.ts
- schema-refusal.ts
- handover-cms.ts
- github-progress-action.ts
- wait-idle.ts
- covered-alert-inventory.ts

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
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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

## Communities (241 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership (+40 more)

### Community 1 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+24 more)

### Community 2 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (29): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal() (+21 more)

### Community 3 - "cx"
Cohesion: 0.07
Nodes (97): SendMessage, FeatureList(), reportHistory(), ServiceHealthPanel(), labels, ServiceHealthRow(), BrainSuggestions(), Page (+89 more)

### Community 4 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (108): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), assertAttestedSelection(), attestedPredecessor() (+100 more)

### Community 6 - "assignment-poll-interval.ts"
Cohesion: 0.22
Nodes (10): cleanupDue(), defaultPickupStatus(), listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS (+2 more)

### Community 7 - "currentAssignment"
Cohesion: 0.11
Nodes (42): assertOriginal(), recoverCompletedQuota(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld(), resolveDeliveryWork(), idle() (+34 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (91): authors, FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+83 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (127): harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+119 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (40): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+32 more)

### Community 11 - ".api"
Cohesion: 0.07
Nodes (90): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+82 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.04
Nodes (89): KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), DocumentPreview(), empty (+81 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (58): nextAttemptAt(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP, setupStopCapConfirmed() (+50 more)

### Community 14 - "App.tsx"
Cohesion: 0.07
Nodes (49): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), App(), BrainWorkspace, CONNECTION (+41 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (62): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+54 more)

### Community 16 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (82): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+74 more)

### Community 17 - "work.ts"
Cohesion: 0.13
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (110): writerOutbox(), jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail() (+102 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (28): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+20 more)

### Community 20 - "retrospective-facts.ts"
Cohesion: 0.07
Nodes (47): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, clip() (+39 more)

### Community 21 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): knowledgeOutbox(), officeDate(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+41 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 23 - "LessonsPanel.tsx"
Cohesion: 0.07
Nodes (50): filingGap(), lessonDecisionState(), OutboxLessonDecision(), followUp(), BlockerFollowups(), save(), evidenceText(), field() (+42 more)

### Community 24 - "handsOff"
Cohesion: 0.05
Nodes (106): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+98 more)

### Community 25 - "notifications.ts"
Cohesion: 0.07
Nodes (36): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+28 more)

### Community 26 - "Ticket"
Cohesion: 0.07
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 27 - "TicketJob"
Cohesion: 0.03
Nodes (122): BasePreflightBoardRetry, harnessCloseoutStop(), readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), writerRestartInstruction() (+114 more)

### Community 28 - "redactEvidence"
Cohesion: 0.06
Nodes (49): groupCandidates(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), mailboxFreeze() (+41 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+24 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (52): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+44 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+55 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.12
Nodes (60): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+52 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (79): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+71 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (119): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), attemptedFiling(), confirmedBy(), coverageGuidance() (+111 more)

### Community 37 - "store.ts"
Cohesion: 0.05
Nodes (76): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), quotaEffects(), readQuotaEffects(), expiredRefusal() (+68 more)

### Community 38 - "agents.ts"
Cohesion: 0.06
Nodes (51): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, REPAIR_DIAGNOSIS, canFileGithubIssue(), implementationWorkerContext() (+43 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+59 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.10
Nodes (45): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable(), externalPlanGap() (+37 more)

### Community 42 - "jira-stage.ts"
Cohesion: 0.06
Nodes (59): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+51 more)

### Community 43 - "control-store.ts"
Cohesion: 0.06
Nodes (31): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 44 - "indeterminate"
Cohesion: 0.08
Nodes (46): Classification, ClassifyInput, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF() (+38 more)

### Community 45 - "incidents.ts"
Cohesion: 0.09
Nodes (43): attributedRecords(), foldsItsRun(), ObservedIncident, ObservedSubject, digest(), incidentId(), details(), frozenKey() (+35 more)

### Community 46 - ".emit"
Cohesion: 0.05
Nodes (43): currentOutbox(), cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+35 more)

### Community 47 - "recover.ts"
Cohesion: 0.18
Nodes (16): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+8 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (59): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+51 more)

### Community 49 - "Offices"
Cohesion: 0.10
Nodes (11): connectInitiative(), hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations (+3 more)

### Community 50 - "queue-repairs.ts"
Cohesion: 0.09
Nodes (50): removeAdoptedClone(), checksFailed(), checksPassed(), checksPending(), CheckStillFinishing, CurrentChecksWait, currentHeadChecks(), currentMergeChecks() (+42 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+56 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.14
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+13 more)

### Community 53 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 54 - "canonical"
Cohesion: 0.21
Nodes (15): assertActionableFinding(), issueSource(), compareSource(), canonical(), missingSourceKey(), scopeContains(), assertCurrentSourceAcceptance(), baselineLinksMatch() (+7 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "offices.ts"
Cohesion: 0.10
Nodes (59): discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), planningContext(), reserveReplacement(), stageBudget(), confirmBrief() (+51 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+19 more)

### Community 58 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 59 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (114): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, withoutReviewAdvisories(), draftNoteIds(), Job, lastBefore(), leadOpenIds() (+106 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (88): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), EvidenceSelection, taskBriefing() (+80 more)

### Community 61 - "change-scope.ts"
Cohesion: 0.07
Nodes (49): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), heldApproachLevels(), LEVELS, applyChangeScope() (+41 more)

### Community 62 - "checkpoint-completion.ts"
Cohesion: 0.24
Nodes (12): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), publishedBrainCompletion(), retiredBrainCompletion() (+4 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.06
Nodes (85): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+77 more)

### Community 64 - ".getEffect"
Cohesion: 0.05
Nodes (87): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, Execute (+79 more)

### Community 65 - "vendor-issue.ts"
Cohesion: 0.14
Nodes (23): assignProducedIssue(), Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), readBackRepairAssignments(), repairInPickupLane() (+15 more)

### Community 66 - "jiraBinding"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+57 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+59 more)

### Community 68 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (31): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+23 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+16 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (63): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+55 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 72 - "uncertain-effects.ts"
Cohesion: 0.13
Nodes (27): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), field() (+19 more)

### Community 73 - "display-check.ts"
Cohesion: 0.08
Nodes (32): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+24 more)

### Community 74 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (25): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+17 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "trial-pr-edit.ts"
Cohesion: 0.17
Nodes (31): bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+23 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (38): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+30 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.07
Nodes (85): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+77 more)

### Community 79 - "Conversation.tsx"
Cohesion: 0.10
Nodes (34): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+26 more)

### Community 80 - "run.ts"
Cohesion: 0.11
Nodes (28): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+20 more)

### Community 81 - "outbox.ts"
Cohesion: 0.06
Nodes (47): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+39 more)

### Community 82 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 83 - "route-activation.ts"
Cohesion: 0.09
Nodes (44): ActiveEntry, GitHubAppConfig, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+36 more)

### Community 84 - "http/commands.ts"
Cohesion: 0.06
Nodes (53): recoverCTOInput(), clearOwnership(), quotaRestartDecision(), admitPublisherRecovery(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate() (+45 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (77): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+69 more)

### Community 86 - "original-git.ts"
Cohesion: 0.14
Nodes (38): classifyMarkedCommits(), readSuffix(), fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation (+30 more)

### Community 87 - "remove-candidate.ts"
Cohesion: 0.22
Nodes (13): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+5 more)

### Community 88 - "SourceScanArchive"
Cohesion: 0.18
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, buildSourcePacket(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 89 - "bot-redo/ledger.ts"
Cohesion: 0.26
Nodes (18): observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), botOf(), matchesRedo(), prefix() (+10 more)

### Community 90 - "trial-comment.ts"
Cohesion: 0.17
Nodes (28): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+20 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.15
Nodes (25): restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+17 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (49): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), createFeature(), assessmentSignal() (+41 more)

### Community 94 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, providers, ProviderStatusChecks (+16 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (42): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+34 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (40): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 97 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.07
Nodes (50): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost() (+42 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (23): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+15 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+40 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.07
Nodes (56): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+48 more)

### Community 105 - "preparation-readback.ts"
Cohesion: 0.14
Nodes (22): bindPreparationBoardOrigins(), claimSchema, eventSchema, PreparationBoardOrigin, readPreparationBoardOrigins(), timestamp, updateSchema, nativeCompletion() (+14 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+33 more)

### Community 108 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (43): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+35 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (42): openPullInventory(), CallCounts, boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned(), scopes (+34 more)

### Community 114 - "transport.ts"
Cohesion: 0.18
Nodes (13): Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, logArchiveLimit, ProviderRead, ReadGap (+5 more)

### Community 115 - "replay.ts"
Cohesion: 0.13
Nodes (21): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+13 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.08
Nodes (46): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), passive, TraceEvent (+38 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 122 - "vendor-readback-action.ts"
Cohesion: 0.15
Nodes (19): ActionState, vendorReadbackRoute(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+11 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (35): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+27 more)

### Community 124 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (28): itChatPrompt(), MAX_SIGN_IN_UNPARKS, waitingStep(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+20 more)

### Community 126 - "delivery-task.ts"
Cohesion: 0.20
Nodes (13): scratchInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), ReviewInstructionsSnapshot (+5 more)

### Community 127 - "shared.ts"
Cohesion: 0.05
Nodes (79): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+71 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (39): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+31 more)

### Community 129 - "source-scan-archive.ts"
Cohesion: 0.14
Nodes (17): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+9 more)

### Community 130 - "holdReason"
Cohesion: 0.06
Nodes (74): checkAdoption(), savedActivationFailure(), continuationScope(), continuationGuard(), brainImplementationCandidate(), BrainReadback, digest(), implementationRecoveryCandidate() (+66 more)

### Community 131 - "ref_zod"
Cohesion: 0.05
Nodes (61): Fetch, NpmPublication, statementSchema, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS (+53 more)

### Community 132 - "deployed-fixes.ts"
Cohesion: 0.08
Nodes (60): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+52 more)

### Community 133 - "security.ts"
Cohesion: 0.14
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (50): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+42 more)

### Community 138 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (54): qualify(), disqualifiedPlacements, initialBacklogStatus(), maintenancePolicies(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected() (+46 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 140 - "common.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "sanitize"
Cohesion: 0.08
Nodes (46): IntakeView, githubPRDescription(), az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+38 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), ConversationState (+28 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "stale-base-update.ts"
Cohesion: 0.07
Nodes (64): readBoundRecovery(), readBoundResult(), inspect(), assertQuotaEffectsSettled(), inheritedOverrides, inspectionOverrides(), namedRepairIds(), retiredStageClaim() (+56 more)

### Community 147 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (42): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+34 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (17): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+9 more)

### Community 151 - "jira-to-do.ts"
Cohesion: 0.26
Nodes (13): deliveryIntakeBlocker(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+5 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.10
Nodes (31): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+23 more)

### Community 153 - "time-ledger.ts"
Cohesion: 0.18
Nodes (17): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified() (+9 more)

### Community 154 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 157 - "store/effects.ts"
Cohesion: 0.06
Nodes (32): ConversationResultSchema, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+24 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "coordination.ts"
Cohesion: 0.10
Nodes (26): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+18 more)

### Community 161 - "request.ts"
Cohesion: 0.15
Nodes (25): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+17 more)

### Community 162 - "write-boundary.ts"
Cohesion: 0.07
Nodes (42): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+34 more)

### Community 163 - "decide-review.ts"
Cohesion: 0.05
Nodes (108): pendingQuotaBaseRecovery(), reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes() (+100 more)

### Community 164 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 165 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (33): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+25 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "rejected-draft-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 168 - "publish-pr.ts"
Cohesion: 0.14
Nodes (24): retryRead(), createdContentSha256(), assertCandidate(), Candidate, Execute, Publication, publishCandidate(), pushOnce() (+16 more)

### Community 169 - "projectPolicy"
Cohesion: 0.24
Nodes (15): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), cmsHandoffHistory(), cmsHandoffSubject(), cmsIssueBinding() (+7 more)

### Community 170 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 171 - "app-config.ts"
Cohesion: 0.27
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 172 - "Store"
Cohesion: 0.05
Nodes (34): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), JiraFeaturePublisher, EvidenceSchema (+26 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.16
Nodes (15): captureEvidence, CmsHandoffObservation, instant, observation, positive, sha256, cmsIssueOwner, cmsSourceHandoffPolicy (+7 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 175 - "repair.ts"
Cohesion: 0.07
Nodes (67): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+59 more)

### Community 176 - "supersedingDelivery"
Cohesion: 0.27
Nodes (9): finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+1 more)

### Community 177 - "readBoundedBytesNoFollowSync"
Cohesion: 0.21
Nodes (12): ghConfigIsCurrent(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, byteIdentity() (+4 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.16
Nodes (16): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+8 more)

### Community 179 - "CommandFailure"
Cohesion: 0.25
Nodes (11): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+3 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (69): ActionFact, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source (+61 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.08
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+17 more)

### Community 182 - "trial-packet.ts"
Cohesion: 0.09
Nodes (32): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry(), AppTrialPacket (+24 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (39): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+31 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 187 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "project-policy.ts"
Cohesion: 0.12
Nodes (21): ReviewStart, oid(), publisherBase(), publisherTarget(), PublisherTargetNotClean, requireClean(), Target, covered() (+13 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "engine.ts"
Cohesion: 0.05
Nodes (32): withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project, Api, terminalPRs() (+24 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 195 - "index.ts"
Cohesion: 0.05
Nodes (66): followupAction(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+58 more)

### Community 196 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "migrations.ts"
Cohesion: 0.21
Nodes (10): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, seedProjectLessons(), GoalInput, saveGoal(), queueGoalNotice(), migrateSnapshot() (+2 more)

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "digest"
Cohesion: 0.06
Nodes (58): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+50 more)

### Community 201 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 202 - "scan.ts"
Cohesion: 0.33
Nodes (12): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, ExaminedRun, isRow(), maintenance() (+4 more)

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

### Community 210 - "cms-source-coverage.ts"
Cohesion: 0.26
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, CmsSourceCoverageMode (+4 more)

### Community 216 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 218 - "checkout-status.ts"
Cohesion: 0.18
Nodes (12): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, trustedInstallation(), AS_COMMITTED, Execute (+4 more)

### Community 219 - "contracts/write-identity.ts"
Cohesion: 0.38
Nodes (9): botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot, EffectWriter, WriteActivation (+1 more)

### Community 220 - "retired-completion.ts"
Cohesion: 0.18
Nodes (10): BrainStatusSchema, identity, completion, digest, file, followup, pr, publicPath (+2 more)

### Community 221 - "failed-native-archive.ts"
Cohesion: 0.25
Nodes (12): projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+4 more)

### Community 222 - "SessionBridge"
Cohesion: 0.22
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 223 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 224 - "hours-history.ts"
Cohesion: 0.09
Nodes (38): changeDigest(), Attempt, correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers() (+30 more)

### Community 225 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 226 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 227 - "workflow-log/assignment.ts"
Cohesion: 0.38
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 228 - "ref_node_path"
Cohesion: 0.04
Nodes (153): closeoutReceipt(), effectId, input, sha256, verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+145 more)

### Community 229 - "failed-native-provider.ts"
Cohesion: 0.33
Nodes (7): dailyCheckpointRoute(), Project, checkout(), page(), positive(), sha(), verifyFailedCatalog()

### Community 230 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 231 - "fresh-instructions.ts"
Cohesion: 0.36
Nodes (8): Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT, suppliedInstructionsBlock(), suppliedInstructionsReference(), CIInstructions, readCIInstructions()

### Community 232 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 233 - "vendor-readback-ownership.ts"
Cohesion: 0.44
Nodes (7): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim(), vendorCheckpointMirror()

### Community 234 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 235 - "executable-acl.ts"
Cohesion: 0.38
Nodes (5): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 236 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 237 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 238 - "github-progress-action.ts"
Cohesion: 0.50
Nodes (3): legacyPRInventoryCountError, credentialFailure, GitHubState

### Community 239 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `covered-alert/observe.ts`, `bot-redo/reconcile.ts`, `metadata-admission.ts`, `assignment-poll-interval.ts`, `currentAssignment`, `run-retrospective.ts`, `weekly-rollup.ts`, `.api`, `read-only-stop.ts`, `lesson-selection.ts`, `tracking-issue.ts`, `decide-review.ts`, `github/issue-publication.ts`, `retrospective-facts.ts`, `OfficeSnapshot`, `blocker-followups.ts`, `handsOff`, `notifications.ts`, `Ticket`, `TicketJob`, `redactEvidence`, `knowledge/routes.ts`, `judge-resumes.ts`, `cost-ledger.ts`, `deploy.ts`, `ref_node_crypto`, `admit-improvement.ts`, `knowledge.ts`, `store.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `jira-stage.ts`, `control-store.ts`, `indeterminate`, `.emit`, `recover.ts`, `Offices`, `queue-repairs.ts`, `stopped-record.ts`, `it-specialist.ts`, `offices.ts`, `ticket-evidence.ts`, `accept-stage-result.ts`, `worker-runtime.ts`, `change-scope.ts`, `checkpoint-completion.ts`, `project-graphql.ts`, `.getEffect`, `vendor-issue.ts`, `jiraBinding`, `goal-reviews.ts`, `ITDeskBlockers.tsx`, `features/workflow.ts`, `uncertain-effects.ts`, `trial-pr-edit.ts`, `pre-tool-vendor-readback.ts`, `board-preflight.ts`, `run.ts`, `outbox.ts`, `route-activation.ts`, `http/commands.ts`, `delivery-retry.ts`, `original-git.ts`, `remove-candidate.ts`, `bot-redo/ledger.ts`, `trial-comment.ts`, `restart-writer.ts`, `scheduled-captures.ts`, `source-review-evidence.ts`, `provider-observation.ts`, `time-scope.ts`, `run-accounting.ts`, `workflow-log/capture.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `preparation-readback.ts`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `original-evidence.ts`, `vendor-readback-action.ts`, `investigations/ledger.ts`, `sign-in-unpark.ts`, `delivery-task.ts`, `shared.ts`, `audit.ts`, `holdReason`, `deployed-fixes.ts`, `promotion-pr.ts`, `coordination-pump.ts`, `accessibility-sources.ts`, `source-review-boundary.ts`, `sanitize`, `it-request.ts`, `stale-base-update.ts`, `pilot-delivery.ts`, `readiness/failed-check-diagnosis.ts`, `jira-to-do.ts`, `cms-handoff/capture.ts`, `time-ledger.ts`, `store/effects.ts`, `coordination.ts`, `request.ts`, `write-boundary.ts`, `decide-review.ts`, `push-credentials.ts`, `conversations/conversations.ts`, `rejected-draft-push.ts`, `publish-pr.ts`, `projectPolicy`, `cms-handoff/ledger.ts`, `supersedingDelivery`, `CommandFailure`, `incidents/routes.ts`, `daily-cto.ts`, `trial-packet.ts`, `Role`, `engine.ts`, `scheduler.ts`, `index.ts`, `resume-control.ts`, `migrations.ts`, `digest`, `continue-access-only-plan.ts`, `retired-completion.ts`, `failed-native-archive.ts`, `SessionBridge`, `hours-history.ts`, `scoped-reads.ts`, `workflow-log/assignment.ts`, `ref_node_path`, `failed-native-provider.ts`, `fresh-instructions.ts`, `source-comparison-packet.ts`, `vendor-readback-ownership.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07199032062915911 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `audit.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `holdReason`, `bot-redo/reconcile.ts`, `metadata-admission.ts`, `assignment-poll-interval.ts`, `currentAssignment`, `cx`, `coordination-pump.ts`, `run-retrospective.ts`, `.api`, `tracking-issue.ts`, `stale-base-update.ts`, `pilot-delivery.ts`, `decide-review.ts`, `readiness/failed-check-diagnosis.ts`, `handsOff`, `landed-fix.ts`, `store/effects.ts`, `request.ts`, `write-boundary.ts`, `decide-review.ts`, `ref_node_crypto`, `store.ts`, `rejected-draft-push.ts`, `publish-pr.ts`, `Store`, `recover.ts`, `queue-repairs.ts`, `CommandFailure`, `stopped-record.ts`, `it-specialist.ts`, `Role`, `accept-stage-result.ts`, `worker-runtime.ts`, `change-scope.ts`, `project-policy.ts`, `project-graphql.ts`, `.getEffect`, `goal-reviews.ts`, `ITDeskBlockers.tsx`, `migrations.ts`, `uncertain-effects.ts`, `digest`, `scan.ts`, `board-preflight.ts`, `outbox.ts`, `http/commands.ts`, `delivery-retry.ts`, `original-git.ts`, `remove-candidate.ts`, `bot-redo/ledger.ts`, `trial-comment.ts`, `restart-writer.ts`, `scheduled-captures.ts`, `workflow-log/assignment.ts`, `ref_node_path`, `workflow-log/capture.ts`, `fresh-instructions.ts`, `marker-correction.ts`, `preparation-readback.ts`, `observe-github-merges.ts`, `recovery-read-scope.ts`, `original-evidence.ts`, `sign-in-unpark.ts`, `delivery-task.ts`, `shared.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `OrgChart.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12179487179487179 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `covered-alert/observe.ts`, `holdReason`, `metadata-admission.ts`, `currentAssignment`, `.api`, `stale-base-update.ts`, `readiness/failed-check-diagnosis.ts`, `TicketJob`, `decide-review.ts`, `knowledge.ts`, `store.ts`, `rejected-draft-push.ts`, `publish-pr.ts`, `projectPolicy`, `cms-handoff/ledger.ts`, `queue-repairs.ts`, `trial-packet.ts`, `canonical`, `Role`, `accept-stage-result.ts`, `release-marker-policy.ts`, `failed-native-files.ts`, `worker-runtime.ts`, `project-graphql.ts`, `.getEffect`, `wiki-check.ts`, `uncertain-effects.ts`, `trial-pr-edit.ts`, `pre-tool-vendor-readback.ts`, `board-preflight.ts`, `outbox.ts`, `http/commands.ts`, `delivery-retry.ts`, `bot-redo/ledger.ts`, `scheduled-captures.ts`, `failed-native-archive.ts`, `source-review-evidence.ts`, `workflow-log/assignment.ts`, `ref_node_path`, `run-accounting.ts`, `marker-correction.ts`, `preparation-readback.ts`, `original-evidence.ts`, `vendor-readback-action.ts`, `delivery-task.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.06800832755031229 - nodes in this community are weakly interconnected._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05394066526820498 - nodes in this community are weakly interconnected._