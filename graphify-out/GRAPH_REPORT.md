# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2082 files · ~954,433 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11632 nodes · 55360 edges · 228 communities (218 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1656 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0fb53ac5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- shared.ts
- statusField
- officeTime
- request.ts
- .api
- executeGitHubWrite
- scan.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- delivery-retry.ts
- cto-collector.ts
- read-only-stop.ts
- App.tsx
- MapView.tsx
- conversations/conversations.ts
- repair-case.ts
- decide-review.ts
- EffectIntent
- retrospective-subject.ts
- write-boundary.ts
- Store
- index.ts
- linked-pickup.ts
- requests.ts
- .emit
- TicketJob
- features/commands.ts
- checkedProjectKey
- resume-arrivals.ts
- ref_node_path
- read-inventory.ts
- controller-runtime.ts
- ref_node_crypto
- admit-improvement.ts
- knowledge.ts
- command.ts
- agents.ts
- ref_node_sqlite
- deploy.ts
- ticket-stage-runner.ts
- JiraIssuePublisher
- state-parts.ts
- incidents.ts
- stopped-record.ts
- engine.ts
- requireProof
- repair-tip.ts
- Offices
- outbox.ts
- work.ts
- restart-writer.ts
- project-graphql.ts
- identity-runtime.ts
- pr-observation-graphql.ts
- owned-artifact.ts
- covered-alert/observe.ts
- recover-source-scan.ts
- marker-correction.ts
- brain/reader.ts
- repair-session.ts
- failed-native-archive.ts
- draft-provenance.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- .save
- OfficeScene.tsx
- .transaction
- ITDeskBlockers.tsx
- features/workflow.ts
- ControlStore
- enrollment-gate.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- jira-stage.ts
- MaintenanceRun
- board-preflight.ts
- accessibility-sources.ts
- indeterminate
- plan-handoff.ts
- assignment-poll.ts
- sign-in-unpark.ts
- wiki-check.ts
- currentAssignment
- original-git.ts
- rate-limit-samples.ts
- link-draft-issue.ts
- Outbox.tsx
- ref_node_fs
- recovery-route.ts
- continue-unsealed-qa.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- original-evidence.ts
- cost-ledger.ts
- run-accounting.ts
- recorded-gh-command.ts
- accept-retrospective.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- transport.ts
- WorkTime
- observe-github-merges.ts
- metered-runner.ts
- repoRoot
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- notifications.ts
- excerpts.ts
- writer-admission.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- follow-operations.ts
- command
- github-check-selection.ts
- publish-refresh.cjs
- recovery-read-report.ts
- provider-observation.ts
- intent.ts
- audit.ts
- spawn-command.ts
- github-readiness.ts
- projects.ts
- command-registry.ts
- incidents/routes.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- pr-observation-shape.ts
- decide-review.ts
- telemetry/report.ts
- it-request.ts
- readiness/failed-check-diagnosis.ts
- digest
- RecoveryReadEvidence
- useOfficePreferences.ts
- TelemetryPanel.tsx
- process.ts
- recovery-read-scope.ts
- ref_zod
- observe-prs.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- reconcileGitHubWrite
- reuse-quality.mjs
- claude-session-inventory.ts
- owner-merged-stopped.ts
- Execute
- provider-evidence.ts
- worker-runtime.ts
- publisher-wait.ts
- bot-redo/reconcile.ts
- reconcile-merges.cjs
- coordination.ts
- effect.ts
- poll-timings.ts
- dashboard-identity.ts
- on-merge-sync.cjs
- record-push.ts
- cms-handoff/ledger.ts
- features/publication.ts
- offices.ts
- accept-stage-result.ts
- goal-reviews.ts
- control-store.ts
- lifecycle/contract.ts
- resume-control.ts
- daily-cto.ts
- maintenance/source-recheck.ts
- follow-deploy.ts
- dates.cjs
- validate_pr_body.cjs
- ref_node_sqlite
- time-scope.ts
- release-marker-policy.ts
- windowFor
- detail-html.cjs
- compare-handoffs.ts
- destination.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- call-ledger.ts
- ref_node_child_process
- unit-test-scope.mjs
- metadata-park-recheck.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- candidate-build.ts
- closeout-supervision-proof.ts
- recover-read-only.ts
- checkout-status.ts
- retire-bot-closed-pr.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- Library.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- source-comparison-packet.ts
- scan
- metadata-park-words.ts
- evidence-digest.ts
- continue-access-only-plan.ts
- daily-goal-coverage.ts
- handover-cms.ts
- plan-competition.ts
- InFlightOperations
- JiraWorklogTransport
- packed-consumer-pnpm.ts
- .getEffect

## God Nodes (most connected - your core abstractions)
1. `Store` - 815 edges
2. `TicketJob` - 461 edges
3. `digest()` - 410 edges
4. `GitHubDelivery` - 250 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 181 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 156 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (228 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+42 more)

### Community 1 - "shared.ts"
Cohesion: 0.05
Nodes (71): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, knowledgeOutbox() (+63 more)

### Community 2 - "statusField"
Cohesion: 0.16
Nodes (38): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardStatus() (+30 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (95): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+87 more)

### Community 4 - "request.ts"
Cohesion: 0.10
Nodes (44): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo() (+36 more)

### Community 5 - ".api"
Cohesion: 0.04
Nodes (149): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+141 more)

### Community 6 - "executeGitHubWrite"
Cohesion: 0.08
Nodes (48): canonicalDigest(), changeDigest(), executeGitHubWrite(), appTrial(), preview(), qualify(), reconcile(), verify() (+40 more)

### Community 7 - "scan.ts"
Cohesion: 0.07
Nodes (67): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+59 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (101): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+93 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (120): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+112 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (36): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+28 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (47): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+39 more)

### Community 12 - "cto-collector.ts"
Cohesion: 0.20
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (67): jiraReconcilePrompt(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote() (+59 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (82): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+74 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+55 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (36): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+28 more)

### Community 17 - "repair-case.ts"
Cohesion: 0.09
Nodes (38): planningRejection(), ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback (+30 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (91): writerOutbox(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+83 more)

### Community 19 - "EffectIntent"
Cohesion: 0.07
Nodes (48): retryRead(), Execute, promoteReady(), PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher (+40 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (52): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+44 more)

### Community 21 - "write-boundary.ts"
Cohesion: 0.06
Nodes (90): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+82 more)

### Community 22 - "Store"
Cohesion: 0.04
Nodes (78): ConversationRetry, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), RepairWaitEntry, HandlerRules (+70 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (71): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+63 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (86): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane(), firstBacklog() (+78 more)

### Community 25 - "requests.ts"
Cohesion: 0.08
Nodes (39): configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), boardPreflightCandidate(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback() (+31 more)

### Community 26 - ".emit"
Cohesion: 0.10
Nodes (16): slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement(), SlackMessages, SlackResultSchema (+8 more)

### Community 27 - "TicketJob"
Cohesion: 0.03
Nodes (140): BasePreflightBoardRetry, scratchInstructions(), removeAdoptedClone(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+132 more)

### Community 28 - "features/commands.ts"
Cohesion: 0.15
Nodes (44): commandFeature(), reviewQuestions(), reserveReplacement(), stageBudget(), confirmBrief(), FeaturePlanningBindings, FeaturePlanningConfig, POLICY_VERSION (+36 more)

### Community 29 - "checkedProjectKey"
Cohesion: 0.05
Nodes (86): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+78 more)

### Community 30 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (79): sourceVersions(), dismissalLapse(), invalidateDismissals(), confirmsDisplay(), expectedComparison(), eventId(), PacketInput, absent() (+71 more)

### Community 31 - "ref_node_path"
Cohesion: 0.03
Nodes (221): deliveryIntakeBlocker(), closeoutReceipt(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+213 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.09
Nodes (51): deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+43 more)

### Community 33 - "controller-runtime.ts"
Cohesion: 0.07
Nodes (51): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), alive() (+43 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.11
Nodes (58): stoppedWriter(), live(), retirementHold(), settledWrites(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+50 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (77): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), assessLessonGap() (+69 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (115): commit(), positiveProviderId(), workflowComparison(), knowledgeActivity(), knowledgeActivityPage(), assessments(), forLesson(), knowledgeChatPrompt() (+107 more)

### Community 37 - "command.ts"
Cohesion: 0.06
Nodes (56): ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive (+48 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (70): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT (+62 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (53): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+45 more)

### Community 40 - "deploy.ts"
Cohesion: 0.08
Nodes (56): readActiveRelease(), DEPLOY_PROJECT, abandon(), advance(), DEPLOY_STEPS, DeployFacts, append(), assertNext() (+48 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (84): afterDraft(), APPROACH_GUIDANCE, ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+76 more)

### Community 42 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 43 - "state-parts.ts"
Cohesion: 0.09
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (60): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+52 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause() (+53 more)

### Community 46 - "engine.ts"
Cohesion: 0.04
Nodes (42): withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES (+34 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (83): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+75 more)

### Community 48 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 49 - "Offices"
Cohesion: 0.16
Nodes (5): connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "outbox.ts"
Cohesion: 0.07
Nodes (44): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction() (+36 more)

### Community 51 - "work.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 52 - "restart-writer.ts"
Cohesion: 0.09
Nodes (39): nextAttemptAt(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), quotaRestartGuard(), quotaReplayBlocker(), unreplayableQuotaWriter() (+31 more)

### Community 53 - "project-graphql.ts"
Cohesion: 0.08
Nodes (46): ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), LaneOperation, laneWrite() (+38 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (40): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppOnly (+32 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (21): ghLogCacheEvidence(), unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf() (+13 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (56): project, [projectId, jobId, ...extra], [id, job, ...extra], project, OwnerCloseoutBoard, assessmentDomain, assessmentSubject(), assessOriginal() (+48 more)

### Community 58 - "recover-source-scan.ts"
Cohesion: 0.09
Nodes (22): changed, recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, CaptureRecipient, maximumSealedCapture (+14 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.07
Nodes (63): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+55 more)

### Community 60 - "brain/reader.ts"
Cohesion: 0.11
Nodes (15): committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash, Note (+7 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (48): accountHeld(), reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability() (+40 more)

### Community 62 - "failed-native-archive.ts"
Cohesion: 0.04
Nodes (78): harperRequests(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified (+70 more)

### Community 63 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (33): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+25 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (81): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+73 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (102): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, botEditor() (+94 more)

### Community 66 - ".save"
Cohesion: 0.08
Nodes (63): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+55 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 68 - ".transaction"
Cohesion: 0.14
Nodes (17): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, helperInstallation() (+9 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.10
Nodes (27): OwnerStepItem, followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth() (+19 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (55): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+47 more)

### Community 71 - "ControlStore"
Cohesion: 0.19
Nodes (5): DailyCTO, Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 72 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (29): IntakeRequest, approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+21 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (37): Finding, Attempt, spentHours(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+29 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), droppedRetrospectiveSource() (+44 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 76 - "jira-stage.ts"
Cohesion: 0.06
Nodes (58): decisionHistory(), HISTORY_RULE, reviewInstructions(), heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels() (+50 more)

### Community 77 - "MaintenanceRun"
Cohesion: 0.05
Nodes (80): ProducedIssue, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, cmsOwns() (+72 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.10
Nodes (61): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), laneEffectKey(), readStatusEffect(), registeredStatusEffect(), hasStatusWriteReceipt(), restoreBlockedDecision(), blockEffects() (+53 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (24): GitHubOperations, writerRefused(), writerSuccessor(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+16 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "plan-handoff.ts"
Cohesion: 0.07
Nodes (55): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), QuotaRestartAuthorization (+47 more)

### Community 82 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): cleanupDeliveryScratch(), retryCandidateCleanup(), BACKLOG_PROMOTION, confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+39 more)

### Community 83 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (42): plainWords(), tidy(), ReadableComment, MAX_SIGN_IN_UNPARKS, waitingStep(), devUpdate(), HEADLINE, parksInJira() (+34 more)

### Community 84 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 85 - "currentAssignment"
Cohesion: 0.04
Nodes (92): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+84 more)

### Community 86 - "original-git.ts"
Cohesion: 0.19
Nodes (25): Classification, fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+17 more)

### Community 87 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (17): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, appCredential(), serviceIdentity (+9 more)

### Community 88 - "link-draft-issue.ts"
Cohesion: 0.09
Nodes (38): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout() (+30 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.06
Nodes (70): checkpointWorkHistory(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, isLessonDecision(), outboxStop() (+62 more)

### Community 90 - "ref_node_fs"
Cohesion: 0.09
Nodes (38): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, DATA, runtimeRevision(), BUILD_ENV, buildRelease() (+30 more)

### Community 91 - "recovery-route.ts"
Cohesion: 0.10
Nodes (33): actions, advanceRecovery(), Commit, RecoveryActions, approval, binding, commit, entry (+25 more)

### Community 92 - "continue-unsealed-qa.ts"
Cohesion: 0.14
Nodes (23): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+15 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+51 more)

### Community 94 - "service-health.ts"
Cohesion: 0.07
Nodes (41): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoverBoardPreflights(), ITContext, recoveryHeld(), recoveryWait() (+33 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (65): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+57 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 97 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.04
Nodes (77): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+69 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "accept-retrospective.ts"
Cohesion: 0.07
Nodes (40): assignmentDiagnostics(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), Accepted (+32 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.05
Nodes (88): planningOwner(), referInvestigation(), withoutProviderOccurrence(), recoveryKey(), workerPolicy, caseContext(), turnHistory(), investigationOwner (+80 more)

### Community 104 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+17 more)

### Community 105 - "WorkTime"
Cohesion: 0.12
Nodes (13): HandoffEvidence, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome, boundCheckFiles(), directory() (+5 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.10
Nodes (38): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+30 more)

### Community 108 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (51): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "writer-admission.ts"
Cohesion: 0.14
Nodes (30): pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+22 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.09
Nodes (50): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+42 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "follow-operations.ts"
Cohesion: 0.04
Nodes (103): displayEnabled(), parseUniqueJson(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge (+95 more)

### Community 122 - "command"
Cohesion: 0.08
Nodes (39): recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+31 more)

### Community 123 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+20 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "recovery-read-report.ts"
Cohesion: 0.15
Nodes (20): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+12 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 127 - "intent.ts"
Cohesion: 0.09
Nodes (31): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+23 more)

### Community 128 - "audit.ts"
Cohesion: 0.15
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+15 more)

### Community 129 - "spawn-command.ts"
Cohesion: 0.13
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+10 more)

### Community 130 - "github-readiness.ts"
Cohesion: 0.16
Nodes (21): publishedClosingIssues(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertAutomationEffects(), guardBoardMerge(), merge(), verifyPR() (+13 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (64): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), intakeLocation() (+56 more)

### Community 132 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 133 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (114): citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+106 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (43): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+35 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "pr-observation-shape.ts"
Cohesion: 0.14
Nodes (26): githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR(), mapped() (+18 more)

### Community 142 - "decide-review.ts"
Cohesion: 0.05
Nodes (108): admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview() (+100 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.13
Nodes (24): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+16 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (36): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+28 more)

### Community 146 - "digest"
Cohesion: 0.04
Nodes (115): readBoundRecovery(), readBoundResult(), inspect(), expiredRefusal(), outputs, originalQuotaReceipts(), readWriterReceipts(), read() (+107 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (41): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+33 more)

### Community 150 - "process.ts"
Cohesion: 0.04
Nodes (100): blocks(), commentMarkdown(), commentWords(), markdownWords(), storedWords(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY (+92 more)

### Community 151 - "recovery-read-scope.ts"
Cohesion: 0.17
Nodes (27): quotaEffects(), readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), subjectEffects(), openPullInventory(), gitHubSourcePinned(), beginRecoveryReadList() (+19 more)

### Community 152 - "ref_zod"
Cohesion: 0.05
Nodes (67): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+59 more)

### Community 153 - "observe-prs.ts"
Cohesion: 0.15
Nodes (25): resumeProviderReviews(), observe(), maintenanceVerifiedDraft(), returnDraftToPromotion(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait() (+17 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (97): Execute, coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody() (+89 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+12 more)

### Community 161 - "Execute"
Cohesion: 0.27
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 162 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (71): candidateWorkspaceEnvironment(), dispatchExposure(), files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), CODEX_DEFAULT_EFFORT (+63 more)

### Community 164 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 165 - "bot-redo/reconcile.ts"
Cohesion: 0.23
Nodes (19): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), adoptionFor(), redoEffects(), restoreRedos() (+11 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "coordination.ts"
Cohesion: 0.06
Nodes (41): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema (+33 more)

### Community 168 - "effect.ts"
Cohesion: 0.20
Nodes (18): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+10 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "dashboard-identity.ts"
Cohesion: 0.15
Nodes (17): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+9 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 174 - "features/publication.ts"
Cohesion: 0.22
Nodes (8): assertEnrollable(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), EffectUncertainError, FeatureManifestItem

### Community 175 - "offices.ts"
Cohesion: 0.16
Nodes (8): reconcileConversation(), discoveryPrompt(), planPrompt(), planningContext(), QuestionNotifications, DELIVERY_CONCURRENCY, LEGACY_AUTOMATION, LOCAL_BINDINGS

### Community 176 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (70): currentBoundWorker(), OPEN_FINDINGS_STOP, assertMayMutate(), legacyRecovery(), DECISION_KINDS, needsDecision(), assertRefusalInputs(), candidateMatches() (+62 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+7 more)

### Community 178 - "control-store.ts"
Cohesion: 0.18
Nodes (8): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot()

### Community 179 - "lifecycle/contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 180 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.19
Nodes (10): EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports (+2 more)

### Community 182 - "maintenance/source-recheck.ts"
Cohesion: 0.26
Nodes (10): eligibleSourceStop(), receipt, recheckProof(), sourceRechecked(), sourceStop(), supersedablePriorRuns(), accessibilitySources(), sourceLearning() (+2 more)

### Community 183 - "follow-deploy.ts"
Cohesion: 0.10
Nodes (38): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), read(), invalid(), pinnedPnpm() (+30 more)

### Community 184 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (85): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+77 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "destination.ts"
Cohesion: 0.21
Nodes (11): FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants() (+3 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceGateContext

### Community 196 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 197 - "ref_node_child_process"
Cohesion: 0.12
Nodes (14): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+6 more)

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "metadata-park-recheck.ts"
Cohesion: 0.38
Nodes (9): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), queueReassessment(), reassessment() (+1 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-build.ts"
Cohesion: 0.10
Nodes (34): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+26 more)

### Community 203 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 204 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 205 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 206 - "retire-bot-closed-pr.ts"
Cohesion: 0.33
Nodes (10): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+2 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "Library.tsx"
Cohesion: 0.08
Nodes (37): TeamView, KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+29 more)

### Community 216 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 217 - "scan"
Cohesion: 0.29
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 218 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 219 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift(), RequirementPostimage

### Community 220 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 221 - "daily-goal-coverage.ts"
Cohesion: 0.29
Nodes (6): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, GoalEvidenceRequest, GoalStatus

### Community 222 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 223 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 228 - ".getEffect"
Cohesion: 0.08
Nodes (51): requeueSpentPreflight(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), originalWriterPull(), protectedAlertOriginal() (+43 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `shared.ts`, `statusField`, `request.ts`, `.api`, `executeGitHubWrite`, `run-retrospective.ts`, `weekly-rollup.ts`, `delivery-retry.ts`, `read-only-stop.ts`, `conversations/conversations.ts`, `repair-case.ts`, `decide-review.ts`, `EffectIntent`, `retrospective-subject.ts`, `write-boundary.ts`, `index.ts`, `linked-pickup.ts`, `requests.ts`, `.emit`, `TicketJob`, `features/commands.ts`, `checkedProjectKey`, `resume-arrivals.ts`, `ref_node_path`, `controller-runtime.ts`, `ref_node_crypto`, `admit-improvement.ts`, `knowledge.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `JiraIssuePublisher`, `state-parts.ts`, `stopped-record.ts`, `engine.ts`, `requireProof`, `Offices`, `outbox.ts`, `restart-writer.ts`, `project-graphql.ts`, `identity-runtime.ts`, `owned-artifact.ts`, `covered-alert/observe.ts`, `recover-source-scan.ts`, `marker-correction.ts`, `failed-native-archive.ts`, `draft-provenance.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `.save`, `.transaction`, `features/workflow.ts`, `enrollment-gate.ts`, `hours-history.ts`, `blocker-followups.ts`, `jira-stage.ts`, `MaintenanceRun`, `board-preflight.ts`, `accessibility-sources.ts`, `indeterminate`, `plan-handoff.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `currentAssignment`, `original-git.ts`, `link-draft-issue.ts`, `recovery-route.ts`, `continue-unsealed-qa.ts`, `scheduled-captures.ts`, `service-health.ts`, `source-review-evidence.ts`, `original-evidence.ts`, `cost-ledger.ts`, `run-accounting.ts`, `accept-retrospective.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `WorkTime`, `observe-github-merges.ts`, `jira-time.ts`, `notifications.ts`, `writer-admission.ts`, `HistoryRefusal`, `session-bridge.ts`, `follow-operations.ts`, `command`, `provider-observation.ts`, `intent.ts`, `audit.ts`, `github-readiness.ts`, `incidents/routes.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `pr-observation-shape.ts`, `decide-review.ts`, `telemetry/report.ts`, `it-request.ts`, `readiness/failed-check-diagnosis.ts`, `digest`, `process.ts`, `recovery-read-scope.ts`, `ref_zod`, `observe-prs.ts`, `reconcileGitHubWrite`, `owner-merged-stopped.ts`, `Execute`, `worker-runtime.ts`, `bot-redo/reconcile.ts`, `coordination.ts`, `effect.ts`, `poll-timings.ts`, `dashboard-identity.ts`, `record-push.ts`, `cms-handoff/ledger.ts`, `features/publication.ts`, `offices.ts`, `accept-stage-result.ts`, `goal-reviews.ts`, `control-store.ts`, `resume-control.ts`, `maintenance/source-recheck.ts`, `ref_node_sqlite`, `time-scope.ts`, `scheduler.ts`, `metadata-park-recheck.ts`, `closeout-supervision-proof.ts`, `recover-read-only.ts`, `source-comparison-packet.ts`, `scan`, `continue-access-only-plan.ts`, `.getEffect`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06400409626216078 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `audit.ts`, `statusField`, `github-readiness.ts`, `request.ts`, `.api`, `shared.ts`, `scan.ts`, `index.tsx`, `run-retrospective.ts`, `officeTime`, `delivery-retry.ts`, `cto-collector.ts`, `decide-review.ts`, `App.tsx`, `readiness/failed-check-diagnosis.ts`, `digest`, `decide-review.ts`, `EffectIntent`, `repair-case.ts`, `Store`, `recovery-read-scope.ts`, `linked-pickup.ts`, `observe-prs.ts`, `retrospective-subject.ts`, `reconcileGitHubWrite`, `checkedProjectKey`, `ref_node_path`, `owner-merged-stopped.ts`, `ref_node_crypto`, `worker-runtime.ts`, `bot-redo/reconcile.ts`, `coordination.ts`, `effect.ts`, `ticket-stage-runner.ts`, `record-push.ts`, `stopped-record.ts`, `accept-stage-result.ts`, `outbox.ts`, `restart-writer.ts`, `project-graphql.ts`, `owned-artifact.ts`, `covered-alert/observe.ts`, `ref_node_sqlite`, `marker-correction.ts`, `failed-native-archive.ts`, `draft-provenance.ts`, `metadata-recheck-cards.ts`, `scheduler.ts`, `metadata-park-recheck.ts`, `enrollment-gate.ts`, `closeout-supervision-proof.ts`, `retire-bot-closed-pr.ts`, `board-preflight.ts`, `plan-handoff.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `currentAssignment`, `original-git.ts`, `link-draft-issue.ts`, `Outbox.tsx`, `service-health.ts`, `plan-competition.ts`, `original-evidence.ts`, `.getEffect`, `WorkTime`, `observe-github-merges.ts`, `writer-admission.ts`, `HistoryRefusal`, `command`, `github-check-selection.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05216197666437886 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `scheduled-work.ts`, `statusField`, `request.ts`, `.api`, `executeGitHubWrite`, `weekly-rollup.ts`, `EffectIntent`, `Store`, `index.ts`, `requests.ts`, `TicketJob`, `checkedProjectKey`, `resume-arrivals.ts`, `ref_node_path`, `controller-runtime.ts`, `admit-improvement.ts`, `knowledge.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `deploy.ts`, `ticket-stage-runner.ts`, `JiraIssuePublisher`, `engine.ts`, `requireProof`, `repair-tip.ts`, `restart-writer.ts`, `project-graphql.ts`, `identity-runtime.ts`, `covered-alert/observe.ts`, `recover-source-scan.ts`, `marker-correction.ts`, `brain/reader.ts`, `repair-session.ts`, `failed-native-archive.ts`, `draft-provenance.ts`, `.save`, `.transaction`, `features/workflow.ts`, `hours-history.ts`, `jira-stage.ts`, `MaintenanceRun`, `accessibility-sources.ts`, `wiki-check.ts`, `currentAssignment`, `original-git.ts`, `rate-limit-samples.ts`, `link-draft-issue.ts`, `ref_node_fs`, `continue-unsealed-qa.ts`, `service-health.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `investigation/wake.ts`, `jira-time.ts`, `notifications.ts`, `writer-admission.ts`, `session-bridge.ts`, `follow-operations.ts`, `provider-observation.ts`, `intent.ts`, `github-readiness.ts`, `command-registry.ts`, `incidents/routes.ts`, `maintenance/maintenance.ts`, `process.ts`, `ref_zod`, `worker-runtime.ts`, `coordination.ts`, `poll-timings.ts`, `record-push.ts`, `cms-handoff/ledger.ts`, `resume-control.ts`, `follow-deploy.ts`, `ref_node_sqlite`, `candidate-build.ts`, `continue-access-only-plan.ts`, `.getEffect`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06761290322580644 - nodes in this community are weakly interconnected._
- **Should `request.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09954751131221719 - nodes in this community are weakly interconnected._