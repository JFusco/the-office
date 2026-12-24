# Graph Report - the-office  (2026-12-24)

## Corpus Check
- 1975 files · ~895,327 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10874 nodes · 51526 edges · 221 communities (215 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1502 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed77db67`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- assignment-poll.ts
- officeTime
- bot-redo/reconcile.ts
- digest
- github.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- metadata-recheck-cards.ts
- AssignmentKnowledge.tsx
- read-only-stop.ts
- App.tsx
- lesson-selection.ts
- Execute
- repairWaitFor
- decide-review.ts
- JiraIssuePublisher
- retrospective-subject.ts
- Goals.tsx
- coordination.ts
- board-recovery-draft.ts
- linked-pickup.ts
- notifications.ts
- readable-jira-comment.ts
- accept-stage-result.ts
- jira-stage.ts
- learningDigest
- judge-resumes.ts
- cost-ledger.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- knowledge.ts
- activeEffectId
- agents.ts
- ref_node_sqlite
- worker-runtime.ts
- ticket-stage-runner.ts
- outbox.ts
- ref_node_sqlite
- npm-inventory.ts
- incidents.ts
- change-scope.ts
- write-boundary.ts
- deploy-command.ts
- Offices
- delivery-repairs.ts
- work.ts
- it-specialist.ts
- windowFor
- shared.ts
- pr-observation-graphql.ts
- config.ts
- ticket-evidence.ts
- failed-native-archive.ts
- github-delivery.ts
- routing.ts
- conversations/conversations.ts
- ref_zod
- project-graphql.ts
- Conversation.tsx
- github/issue-publication.ts
- jiraBinding
- OfficeScene.tsx
- verify-retirement.ts
- ITDeskBlockers.tsx
- process.ts
- deployment-fence.ts
- writer-admission.ts
- repair.ts
- audit.ts
- credential-spans.ts
- scoped-reads.ts
- accessibility-sources.ts
- lane-effect.ts
- MapView.tsx
- run.ts
- OfficeSnapshot
- .emit
- route-activation.ts
- assignment-context.ts
- delivery-retry.ts
- release-marker-check.ts
- workKey
- state-parts.ts
- retire-bot-closed-pr.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- retrospective-result.ts
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- release-marker-stop.ts
- action-facts.ts
- .activeClaims
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- original-cache.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- investigations/evidence.ts
- readBoundedNoFollowSync
- investigations/ledger.ts
- identity-runtime.ts
- sign-in-unpark.ts
- interrupted-work-recovery.ts
- TicketJob
- provider-evidence.ts
- evidence-artifacts.ts
- pre-tool-command-inventory.ts
- local-config.ts
- command
- assignment-poll-interval.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- history-archive.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- projects.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- pnpm-age-violation.ts
- stale-base-update.ts
- enrollment-gate.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- json-layers.ts
- cms-handoff/capture.ts
- security.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- publisher-wait.ts
- install-service.mjs
- claude-session-inventory.ts
- MaintenanceRun
- request.ts
- writerSuccessor
- decide-review.ts
- classify-marked-commits.ts
- scheduled
- reconcile-merges.cjs
- pre-push-boundary.ts
- reuse-quality.mjs
- schema-refusal.ts
- ref_node_child_process
- handover-cms.ts
- .transaction
- bare-value.ts
- lifecycle/contract.ts
- delivery.ts
- proof-comment.ts
- transport.ts
- spawn-command.ts
- queue-repairs.ts
- incidents/routes.ts
- daily-cto.ts
- session-inventory-worker.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- authorization.ts
- session-coverage.ts
- release-marker-policy.ts
- cms-handoff/ledger.ts
- detail-html.cjs
- compare-handoffs.ts
- engine.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- offices.ts
- validate_wiki_pr_body.cjs
- settle-incidents.ts
- wiki-check.ts
- api-routes.ts
- command-registry.ts
- scan.ts
- wait-idle.ts
- controller-start-check.ts
- launch-profile.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- packed-consumer-pnpm.ts
- .getEffect
- hours-history.ts
- failed-check-execution.ts
- GitHubDelivery
- controller-runtime.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 462 edges
3. `digest()` - 399 edges
4. `GitHubDelivery` - 248 edges
5. `command()` - 216 edges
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

## Communities (221 total, 6 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): readOnlyHistory(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 1 - "Role"
Cohesion: 0.08
Nodes (51): Contribution, employeeDecision(), Experience, Limits, Mode, Specialty, TeamView, trialTargets (+43 more)

### Community 2 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (64): cleanupDeliveryScratch(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), refusal() (+56 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (121): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+113 more)

### Community 4 - "bot-redo/reconcile.ts"
Cohesion: 0.26
Nodes (17): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), BOT_LOGIN, closedWithRedo(), executorActive() (+9 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (148): checkCompetingCheckout(), runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+140 more)

### Community 6 - "github.ts"
Cohesion: 0.06
Nodes (46): withGitHubOperation(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+38 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), currentOutbox(), vendorReadbackConversationHistory() (+51 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (107): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+99 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), captureLearning() (+95 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (27): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+19 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (80): ProjectCard, effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark() (+72 more)

### Community 12 - "AssignmentKnowledge.tsx"
Cohesion: 0.12
Nodes (22): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+14 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (57): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, isSetupStop() (+49 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (66): OfficeProposal, RetrospectiveRecord, WeeklyRollup, outboxSummary(), activity, modes, TeamSettings(), TrialSummary() (+58 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.13
Nodes (32): knowledgeChatPrompt(), chatRecords(), lessonRank(), priority(), normal(), words(), appliesAtStage(), appliesToProject() (+24 more)

### Community 16 - "Execute"
Cohesion: 0.06
Nodes (73): Execute, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody() (+65 more)

### Community 17 - "repairWaitFor"
Cohesion: 0.19
Nodes (13): effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+5 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (84): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+76 more)

### Community 19 - "JiraIssuePublisher"
Cohesion: 0.16
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (48): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+40 more)

### Community 21 - "Goals.tsx"
Cohesion: 0.12
Nodes (23): SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+15 more)

### Community 22 - "coordination.ts"
Cohesion: 0.05
Nodes (51): Admission, automaticPickupStatus(), boundDashboard(), dashboardBlock(), dashboardReasons, ProviderIssue, savePickup(), admitQueuedReview() (+43 more)

### Community 23 - "board-recovery-draft.ts"
Cohesion: 0.16
Nodes (20): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), harnessStageResult(), receipt(), publicationClosingQuery (+12 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (86): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+78 more)

### Community 25 - "notifications.ts"
Cohesion: 0.06
Nodes (46): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+38 more)

### Community 26 - "readable-jira-comment.ts"
Cohesion: 0.15
Nodes (22): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+14 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (118): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+110 more)

### Community 28 - "jira-stage.ts"
Cohesion: 0.07
Nodes (47): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+39 more)

### Community 29 - "learningDigest"
Cohesion: 0.04
Nodes (87): addTeam(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems (+79 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (46): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+38 more)

### Community 31 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (38): NOT_LANDED_SETTLE_MS, settleNotLanded(), Attempt, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress() (+30 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), writeDurableIfAbsent() (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (69): fenceTokenDigest(), controllerStartFailure(), abandon(), advance(), DeployContext, DeployTimings, deploy(), exclusively() (+61 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (60): coveredAuthority(), dependencyEligibility(), validatePrerequisites(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility (+52 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (79): proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+71 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.05
Nodes (91): positiveProviderId(), assessments(), forLesson(), attemptedFiling(), confirmedBy(), approvedGap(), coverageGuidance(), coverageInputs() (+83 more)

### Community 37 - "activeEffectId"
Cohesion: 0.10
Nodes (47): coveredIssueReadback(), closure(), comment(), activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+39 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (71): followupReadOnly(), itChatPrompt(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema (+63 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+51 more)

### Community 40 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (64): candidateWorkspaceEnvironment(), recall(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+56 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (68): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+60 more)

### Community 42 - "outbox.ts"
Cohesion: 0.09
Nodes (33): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+25 more)

### Community 43 - "ref_node_sqlite"
Cohesion: 0.12
Nodes (19): Clock, applyConnectionSettings(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema(), NAMED (+11 more)

### Community 44 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 45 - "incidents.ts"
Cohesion: 0.08
Nodes (42): groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync() (+34 more)

### Community 46 - "change-scope.ts"
Cohesion: 0.08
Nodes (41): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+33 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.09
Nodes (35): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+27 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.09
Nodes (33): ControllerEffects, controllerEffects(), DEPLOY_PROJECT, readControllerPin(), controllerOf(), deployCommand(), DeployCommandOptions, report() (+25 more)

### Community 49 - "Offices"
Cohesion: 0.09
Nodes (7): QuestionNotifications, GitHubCalls, employeeDecisionCount(), CommittedBrain, InFlightOperations, recoveryReadProject(), Offices

### Community 50 - "delivery-repairs.ts"
Cohesion: 0.11
Nodes (31): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), withHarnessWork(), Check (+23 more)

### Community 51 - "work.ts"
Cohesion: 0.05
Nodes (86): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, OUTRANKS (+78 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.14
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery() (+11 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "shared.ts"
Cohesion: 0.02
Nodes (237): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), actionInventory(), NativeAction, passiveEvents (+229 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "config.ts"
Cohesion: 0.13
Nodes (48): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), confirmBrief(), FeaturePlanningBindings (+40 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (39): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+31 more)

### Community 58 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (32): checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+24 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.03
Nodes (140): readBoundRecovery(), scratchInstructions(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+132 more)

### Community 60 - "routing.ts"
Cohesion: 0.10
Nodes (27): validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+19 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (40): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+32 more)

### Community 62 - "ref_zod"
Cohesion: 0.08
Nodes (30): Fetch, NpmPublication, statementSchema, commit, comparison, sha, BrainStatusSchema, identity (+22 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.10
Nodes (54): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+46 more)

### Community 64 - "Conversation.tsx"
Cohesion: 0.12
Nodes (31): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+23 more)

### Community 65 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (49): assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+41 more)

### Community 66 - "jiraBinding"
Cohesion: 0.08
Nodes (65): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+57 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 68 - "verify-retirement.ts"
Cohesion: 0.12
Nodes (29): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assessmentSubject(), coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims() (+21 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.16
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+12 more)

### Community 70 - "process.ts"
Cohesion: 0.07
Nodes (54): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+46 more)

### Community 71 - "deployment-fence.ts"
Cohesion: 0.27
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceRouteContext

### Community 72 - "writer-admission.ts"
Cohesion: 0.18
Nodes (27): ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+19 more)

### Community 73 - "repair.ts"
Cohesion: 0.17
Nodes (26): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+18 more)

### Community 74 - "audit.ts"
Cohesion: 0.16
Nodes (21): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+13 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 76 - "scoped-reads.ts"
Cohesion: 0.12
Nodes (23): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+15 more)

### Community 77 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (40): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), humanDefaultAssignee(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected() (+32 more)

### Community 78 - "lane-effect.ts"
Cohesion: 0.07
Nodes (61): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+53 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.05
Nodes (72): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ActivityTimeline(), KnowledgeMotion, KnowledgeReveal() (+64 more)

### Community 80 - "run.ts"
Cohesion: 0.21
Nodes (16): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidenceDigests(), OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), requeueInvestigationEvidence() (+8 more)

### Community 81 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (47): knowledgeOutbox(), DailyCTOSummary, checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek() (+39 more)

### Community 82 - ".emit"
Cohesion: 0.11
Nodes (35): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), bindDiscoveryResume() (+27 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+55 more)

### Community 84 - "assignment-context.ts"
Cohesion: 0.13
Nodes (41): hasOrdinaryLaneWrite(), publishedStep(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId() (+33 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+56 more)

### Community 86 - "release-marker-check.ts"
Cohesion: 0.21
Nodes (21): classifyMarkedCommits(), fetchMissingTips(), hasCommit(), originalGit(), shallowBoundaries(), unreadable(), walkCommits(), checkReleaseMarkers() (+13 more)

### Community 87 - "workKey"
Cohesion: 0.08
Nodes (40): draftStoppedByInvestigation(), isInvestigationClaim(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue() (+32 more)

### Community 88 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 89 - "retire-bot-closed-pr.ts"
Cohesion: 0.19
Nodes (22): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+14 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (73): CommentReceipt, ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState() (+65 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "indeterminate"
Cohesion: 0.21
Nodes (18): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), indeterminate() (+10 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (58): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+50 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (30): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+22 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (77): original(), BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+69 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+32 more)

### Community 97 - "retrospective-result.ts"
Cohesion: 0.13
Nodes (15): brainMaintenance(), PUBLICATION_EVIDENCE, Input, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind (+7 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.10
Nodes (41): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+33 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.08
Nodes (49): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+41 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.16
Nodes (17): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+9 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+40 more)

### Community 103 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (25): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+17 more)

### Community 104 - "action-facts.ts"
Cohesion: 0.19
Nodes (14): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+6 more)

### Community 105 - ".activeClaims"
Cohesion: 0.12
Nodes (26): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+18 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+45 more)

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
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 114 - "original-cache.ts"
Cohesion: 0.20
Nodes (12): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+4 more)

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (73): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+65 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "investigations/evidence.ts"
Cohesion: 0.23
Nodes (10): investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), ROOT (+2 more)

### Community 122 - "readBoundedNoFollowSync"
Cohesion: 0.21
Nodes (15): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+7 more)

### Community 123 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (45): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), acceptedCompletionResolution() (+37 more)

### Community 124 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.12
Nodes (25): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait() (+17 more)

### Community 126 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 127 - "TicketJob"
Cohesion: 0.03
Nodes (162): readBoundResult(), inspect(), boardOnly(), DraftAdmission, draftRetryAdmission(), ref(), retryable(), unsettledFor() (+154 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 129 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift() (+1 more)

### Community 130 - "pre-tool-command-inventory.ts"
Cohesion: 0.21
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+6 more)

### Community 131 - "local-config.ts"
Cohesion: 0.06
Nodes (56): AlertContext, autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+48 more)

### Community 132 - "command"
Cohesion: 0.05
Nodes (89): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+81 more)

### Community 133 - "assignment-poll-interval.ts"
Cohesion: 0.27
Nodes (9): BACKLOG_PROMOTION, unsettledAlert(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS, PollFacts (+1 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+32 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "projects.ts"
Cohesion: 0.07
Nodes (45): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), intakeLocation(), ProviderPR (+37 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.05
Nodes (73): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+65 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.28
Nodes (14): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+6 more)

### Community 146 - "stale-base-update.ts"
Cohesion: 0.06
Nodes (73): readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), Execute, keptWork(), Read (+65 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.30
Nodes (17): bindFeature(), currentApproval(), featureGate(), predecessorComplete(), classifyFeatureFailure(), automaticFeature(), recoverFailure(), recoveryHeld() (+9 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (41): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+33 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (23): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+15 more)

### Community 151 - "json-layers.ts"
Cohesion: 0.14
Nodes (19): apostropheEnd(), credentialSpans(), labelBefore(), nameEnd(), nonStringSpans(), ordered(), quotedEnd(), quotedSpans() (+11 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 154 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 158 - "install-service.mjs"
Cohesion: 0.21
Nodes (8): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "MaintenanceRun"
Cohesion: 0.08
Nodes (34): HISTORICAL_ASSIGNEE, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), Handoff, independentBrainIssueHandoff() (+26 more)

### Community 161 - "request.ts"
Cohesion: 0.12
Nodes (33): assertAutomationAuthority(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox() (+25 more)

### Community 162 - "writerSuccessor"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 163 - "decide-review.ts"
Cohesion: 0.05
Nodes (110): pendingQuotaBaseRecovery(), reviewedImplementer(), assertRecoveredImplementationApproach(), recordJobApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+102 more)

### Community 164 - "classify-marked-commits.ts"
Cohesion: 0.17
Nodes (16): Classification, ClassifyInput, Git, WalkedCommit, Change, commitChanges(), Impact, Inventories (+8 more)

### Community 165 - "scheduled"
Cohesion: 0.48
Nodes (7): interval(), runEvidence(), earlier(), runKey(), scheduled(), lineage(), root()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 169 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 170 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 172 - ".transaction"
Cohesion: 0.15
Nodes (17): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+9 more)

### Community 173 - "bare-value.ts"
Cohesion: 0.22
Nodes (16): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+8 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 175 - "delivery.ts"
Cohesion: 0.11
Nodes (31): Checks, ChecksForHead, labels, Observation, observations(), terminal, check, Coverage (+23 more)

### Community 176 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 177 - "transport.ts"
Cohesion: 0.14
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, file, hash, LogReceipt (+5 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.14
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+10 more)

### Community 179 - "queue-repairs.ts"
Cohesion: 0.07
Nodes (56): recoverSuccessorPublication(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+48 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (52): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+44 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.05
Nodes (57): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+49 more)

### Community 182 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 183 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (48): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+40 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "authorization.ts"
Cohesion: 0.07
Nodes (79): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+71 more)

### Community 187 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (40): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+32 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "engine.ts"
Cohesion: 0.05
Nodes (37): ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), observeDeliveryMethods() (+29 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.14
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 195 - "index.ts"
Cohesion: 0.08
Nodes (35): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+27 more)

### Community 196 - "offices.ts"
Cohesion: 0.06
Nodes (40): ConversationRetry, reconcileConversation(), WriterEvidence, attributedRecords(), foldsItsRun(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+32 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "settle-incidents.ts"
Cohesion: 0.08
Nodes (35): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+27 more)

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "api-routes.ts"
Cohesion: 0.14
Nodes (19): implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git() (+11 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "scan.ts"
Cohesion: 0.12
Nodes (22): RequestContext, ServiceContext, Source, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport (+14 more)

### Community 203 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 204 - "controller-start-check.ts"
Cohesion: 0.50
Nodes (3): CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS

### Community 205 - "launch-profile.ts"
Cohesion: 0.27
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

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

### Community 219 - ".getEffect"
Cohesion: 0.10
Nodes (32): settleReceiptlessPromotion(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch() (+24 more)

### Community 224 - "hours-history.ts"
Cohesion: 0.19
Nodes (20): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+12 more)

### Community 225 - "failed-check-execution.ts"
Cohesion: 0.26
Nodes (12): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+4 more)

### Community 228 - "GitHubDelivery"
Cohesion: 0.03
Nodes (196): DeliveryAuthorityInput, closeoutReceipt(), deliveryNextStage(), GitHubDelivery, assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+188 more)

### Community 240 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, alive(), ControllerMachine, option() (+7 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `assignment-poll.ts`, `bot-redo/reconcile.ts`, `digest`, `github.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `metadata-recheck-cards.ts`, `read-only-stop.ts`, `lesson-selection.ts`, `Execute`, `JiraIssuePublisher`, `retrospective-subject.ts`, `coordination.ts`, `board-recovery-draft.ts`, `linked-pickup.ts`, `notifications.ts`, `readable-jira-comment.ts`, `accept-stage-result.ts`, `jira-stage.ts`, `learningDigest`, `judge-resumes.ts`, `cost-ledger.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `knowledge.ts`, `activeEffectId`, `agents.ts`, `ref_node_sqlite`, `worker-runtime.ts`, `ticket-stage-runner.ts`, `outbox.ts`, `ref_node_sqlite`, `write-boundary.ts`, `deploy-command.ts`, `Offices`, `delivery-repairs.ts`, `work.ts`, `it-specialist.ts`, `config.ts`, `ticket-evidence.ts`, `failed-native-archive.ts`, `github-delivery.ts`, `routing.ts`, `conversations/conversations.ts`, `ref_zod`, `project-graphql.ts`, `github/issue-publication.ts`, `jiraBinding`, `verify-retirement.ts`, `ITDeskBlockers.tsx`, `process.ts`, `writer-admission.ts`, `scoped-reads.ts`, `accessibility-sources.ts`, `lane-effect.ts`, `run.ts`, `OfficeSnapshot`, `.emit`, `route-activation.ts`, `assignment-context.ts`, `delivery-retry.ts`, `release-marker-check.ts`, `workKey`, `state-parts.ts`, `retire-bot-closed-pr.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `indeterminate`, `scheduled-captures.ts`, `source-review-evidence.ts`, `retrospective-result.ts`, `time-scope.ts`, `remove-candidate.ts`, `pr-observation-graphql.ts`, `release-marker-stop.ts`, `action-facts.ts`, `.activeClaims`, `observe-github-merges.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `investigations/evidence.ts`, `readBoundedNoFollowSync`, `investigations/ledger.ts`, `identity-runtime.ts`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `TicketJob`, `evidence-artifacts.ts`, `command`, `assignment-poll-interval.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `projects.ts`, `run-accounting.ts`, `it-request.ts`, `stale-base-update.ts`, `enrollment-gate.ts`, `cms-handoff/capture.ts`, `MaintenanceRun`, `request.ts`, `writerSuccessor`, `decide-review.ts`, `classify-marked-commits.ts`, `.transaction`, `proof-comment.ts`, `queue-repairs.ts`, `incidents/routes.ts`, `daily-cto.ts`, `authorization.ts`, `cms-handoff/ledger.ts`, `engine.ts`, `scheduler.ts`, `index.ts`, `offices.ts`, `api-routes.ts`, `.getEffect`, `hours-history.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06892230576441102 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `assignment-poll.ts`, `bot-redo/reconcile.ts`, `blocker-followups.ts`, `maintenance/maintenance.ts`, `metadata-recheck-cards.ts`, `stale-base-update.ts`, `readiness/failed-check-diagnosis.ts`, `accept-stage-result.ts`, `learningDigest`, `decide-review.ts`, `knowledge.ts`, `worker-runtime.ts`, `outbox.ts`, `delivery-repairs.ts`, `queue-repairs.ts`, `shared.ts`, `authorization.ts`, `github-delivery.ts`, `release-marker-policy.ts`, `cms-handoff/ledger.ts`, `failed-native-archive.ts`, `project-graphql.ts`, `engine.ts`, `verify-retirement.ts`, `wiki-check.ts`, `audit.ts`, `.emit`, `assignment-context.ts`, `delivery-retry.ts`, `workKey`, `trial-pr-edit.ts`, `.getEffect`, `source-review-evidence.ts`, `GitHubDelivery`, `.activeClaims`, `covered-alert/observe.ts`, `TicketJob`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.08125 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `assignment-poll.ts`, `officeTime`, `bot-redo/reconcile.ts`, `digest`, `assignment-poll-interval.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `Execute`, `stale-base-update.ts`, `decide-review.ts`, `enrollment-gate.ts`, `retrospective-subject.ts`, `readiness/failed-check-diagnosis.ts`, `board-recovery-draft.ts`, `linked-pickup.ts`, `coordination.ts`, `accept-stage-result.ts`, `request.ts`, `resume-arrivals.ts`, `decide-review.ts`, `activeEffectId`, `agents.ts`, `ticket-stage-runner.ts`, `outbox.ts`, `proof-comment.ts`, `delivery-repairs.ts`, `queue-repairs.ts`, `work.ts`, `daily-cto.ts`, `shared.ts`, `authorization.ts`, `github-delivery.ts`, `routing.ts`, `ref_zod`, `project-graphql.ts`, `scheduler.ts`, `verify-retirement.ts`, `offices.ts`, `writer-admission.ts`, `scan.ts`, `lane-effect.ts`, `assignment-context.ts`, `delivery-retry.ts`, `release-marker-check.ts`, `workKey`, `retire-bot-closed-pr.ts`, `remove-candidate.ts`, `GitHubDelivery`, `release-marker-stop.ts`, `observe-github-merges.ts`, `call-scope.ts`, `recovery-read-scope.ts`, `covered-alert/observe.ts`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `assignment-poll.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054336468129571575 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.058355226494705835 - nodes in this community are weakly interconnected._