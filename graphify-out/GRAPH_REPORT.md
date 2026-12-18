# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2077 files · ~951,513 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11607 nodes · 55175 edges · 221 communities (211 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1656 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13a7eab3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- project-graphql.ts
- officeTime
- request.ts
- TicketJob
- trial-proof.ts
- repair.ts
- index.tsx
- run-retrospective.ts
- shared.ts
- unsettledEffects
- team-conversation-pump.ts
- Ticket
- App.tsx
- constellation-runtime.ts
- conversations/conversations.ts
- checkpoint-completion.ts
- decide-review.ts
- .getEffect
- retrospective-subject.ts
- repair-activation.ts
- investigations/ledger.ts
- index.ts
- assignment-poll.ts
- .emit
- conversations/slack.ts
- accept-stage-result.ts
- offices.ts
- failed-native-files.ts
- judge-resumes.ts
- ref_node_path
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- command.ts
- agents.ts
- ref_node_sqlite
- deploy-command.ts
- ticket-stage-runner.ts
- jira-azure/issue-publication.ts
- state-parts.ts
- incidents.ts
- stopped-record.ts
- github.ts
- requireProof
- repair-tip.ts
- Offices
- follow-up-alerts.ts
- work.ts
- delivery-repairs.ts
- read-only-stop.ts
- write-boundary.ts
- pr-observation-graphql.ts
- readBoundedNoFollowSync
- covered-alert/observe.ts
- source-scan-archive.ts
- marker-correction.ts
- checkedProjectKey
- repair-selection.ts
- failed-native-archive.ts
- DrawerTopic.tsx
- park-writes.ts
- trial-pr-edit.ts
- .save
- OfficeScene.tsx
- owned-artifact.ts
- ITDeskBlockers.tsx
- ref_node_crypto
- daily-cto.ts
- engine.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- stage-result-schema.ts
- MaintenanceRun
- activeEffectId
- accessibility-sources.ts
- indeterminate
- workKey
- remove-candidate.ts
- lifecycle/contract.ts
- run-accounting.ts
- recover-source-scan.ts
- original-git.ts
- redact-evidence.ts
- repair-session.ts
- Outbox.tsx
- follow-deploy.ts
- OfficeProject
- repair-session-receipt.ts
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- readiness/failed-check-diagnosis.ts
- cost-ledger.ts
- telemetry.ts
- recorded-gh-command.ts
- assignment-prompt.ts
- pr-observation-graphql.ts
- recovery-route.ts
- transport.ts
- observe-metadata-patch.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- .pump
- security.ts
- action-facts.ts
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- display-check.ts
- move-aside.ts
- failed-check-execution.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- provider-observation.ts
- intent.ts
- audit.ts
- process.ts
- github-delivery.ts
- local-config.ts
- evidence-artifacts.ts
- incidents/routes.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- recover-native.ts
- knowledge.ts
- telemetry/report.ts
- outbox.ts
- pnpm-age-violation.ts
- currentAssignment
- RecoveryReadEvidence
- useOfficePreferences.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- hasUncertainEffects
- ref_zod
- recover-read-only.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- effect.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- unsent-time.ts
- history-budget.ts
- delivery-subject.ts
- worker-runtime.ts
- project-policy.ts
- follow-operations.ts
- reconcile-merges.cjs
- coordination.ts
- scan.ts
- poll-timings.ts
- features.ts
- on-merge-sync.cjs
- it-specialist.ts
- cms-handoff/ledger.ts
- work-results/scheduled.ts
- commit-object.ts
- discovery-recovery.ts
- incident-command.ts
- projects.ts
- ITFollowUps.tsx
- pre-push-boundary.ts
- codex-rollout.ts
- handover-cms.ts
- candidate-workspace.ts
- time-readback.ts
- validate_pr_body.cjs
- sanitize
- time-scope.ts
- release-marker-policy.ts
- windowFor
- detail-html.cjs
- compare-handoffs.ts
- inspect.ts
- serve-graph.cjs
- .transaction
- DeploymentFence
- excerpts.ts
- validate_wiki_pr_body.cjs
- unit-test-scope.mjs
- SessionBridge
- session-snapshot-cleanup.ts
- restoreInPlace
- follow-worker.ts
- QuestionNotifications
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- schema-refusal.ts
- command
- wait-idle.ts
- restart-writer.ts
- enrollment-gate.ts
- JiraWorklogTransport
- packed-consumer-pnpm.ts
- ref_node_util

## God Nodes (most connected - your core abstractions)
1. `Store` - 813 edges
2. `TicketJob` - 459 edges
3. `digest()` - 406 edges
4. `GitHubDelivery` - 248 edges
5. `command()` - 246 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 181 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 155 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (221 total, 10 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (56): vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+48 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.06
Nodes (88): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+80 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (121): summary, clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime() (+113 more)

### Community 4 - "request.ts"
Cohesion: 0.09
Nodes (58): AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+50 more)

### Community 5 - "TicketJob"
Cohesion: 0.04
Nodes (158): retryRead(), runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+150 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.07
Nodes (50): KeychainKeySource, Execute, keychainKeySource(), fetchTransport(), changeDigest(), appTrial(), preview(), qualify() (+42 more)

### Community 7 - "repair.ts"
Cohesion: 0.08
Nodes (58): Source, Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes (+50 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (90): filingGap(), reviewWindow, lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+82 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (107): harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+99 more)

### Community 10 - "shared.ts"
Cohesion: 0.04
Nodes (100): currentOutbox(), ConversationRetry, quotaEffects(), readQuotaEffects(), expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate() (+92 more)

### Community 11 - "unsettledEffects"
Cohesion: 0.06
Nodes (79): ATTEMPT_DELAYS_MS, BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), decidedFor(), DeliveryRetryDecision, deliveryRetryDecision() (+71 more)

### Community 12 - "team-conversation-pump.ts"
Cohesion: 0.07
Nodes (53): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), pump(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT (+45 more)

### Community 13 - "Ticket"
Cohesion: 0.06
Nodes (51): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, unpack(), parksInJira(), jiraReadbackPrompt(), plainResume() (+43 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (54): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+46 more)

### Community 15 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (29): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+21 more)

### Community 17 - "checkpoint-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+11 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (102): writerOutbox(), DailyCTOSummary, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+94 more)

### Community 19 - ".getEffect"
Cohesion: 0.04
Nodes (69): settleNotLanded(), rejectStalePromotions(), published(), PublicationReceipt, GitHubOperations, Assign, Board, Content (+61 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (95): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+87 more)

### Community 22 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (55): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+47 more)

### Community 23 - "index.ts"
Cohesion: 0.08
Nodes (37): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+29 more)

### Community 24 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (131): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane(), firstBacklog() (+123 more)

### Community 25 - ".emit"
Cohesion: 0.06
Nodes (55): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+47 more)

### Community 26 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (26): channelNoticeAuthorized(), finishLegacyItReadback(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack() (+18 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (99): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+91 more)

### Community 28 - "offices.ts"
Cohesion: 0.10
Nodes (61): reconcileConversation(), commandFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext() (+53 more)

### Community 29 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (64): absent(), IncidentLedger, isOpen(), admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId() (+56 more)

### Community 31 - "ref_node_path"
Cohesion: 0.03
Nodes (227): deliveryIntakeBlocker(), idle(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+219 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (55): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+47 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (70): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+62 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (70): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+62 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (86): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+78 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (87): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), lessonInProject(), hasUnsavedOfficeMirror() (+79 more)

### Community 37 - "command.ts"
Cohesion: 0.08
Nodes (32): ledger, ObservedIncident, Owners, RecoveryTarget, exists(), observerCommand(), ObserverIO, recoveryKey() (+24 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (73): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+65 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.05
Nodes (89): project, [projectId, jobId, ...extra], privateInventory(), projectData(), checkpoint(), remember(), observe(), outcome() (+81 more)

### Community 40 - "deploy-command.ts"
Cohesion: 0.11
Nodes (41): writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), report(), status(), unfinishedDeployments(), Commit (+33 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 42 - "jira-azure/issue-publication.ts"
Cohesion: 0.12
Nodes (12): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 43 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 44 - "incidents.ts"
Cohesion: 0.07
Nodes (61): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+53 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (68): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+60 more)

### Community 46 - "github.ts"
Cohesion: 0.10
Nodes (24): checkProvenance(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, Api (+16 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (67): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, scope, withWriteCredential() (+59 more)

### Community 48 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 49 - "Offices"
Cohesion: 0.10
Nodes (6): connectInitiative(), CommittedBrain, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "follow-up-alerts.ts"
Cohesion: 0.17
Nodes (17): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup() (+9 more)

### Community 51 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, NO_RECORD, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+15 more)

### Community 52 - "delivery-repairs.ts"
Cohesion: 0.06
Nodes (64): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), outputs (+56 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.07
Nodes (47): nextAttemptAt(), finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback() (+39 more)

### Community 54 - "write-boundary.ts"
Cohesion: 0.08
Nodes (40): appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp, requireIssuer() (+32 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "readBoundedNoFollowSync"
Cohesion: 0.25
Nodes (12): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+4 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (38): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+30 more)

### Community 58 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (25): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+17 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CheckoutMismatch, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection() (+53 more)

### Community 60 - "checkedProjectKey"
Cohesion: 0.04
Nodes (101): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+93 more)

### Community 61 - "repair-selection.ts"
Cohesion: 0.09
Nodes (31): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairSessionInput, ModelRoute, effort, pin (+23 more)

### Community 62 - "failed-native-archive.ts"
Cohesion: 0.15
Nodes (21): [id, job, ...extra], project, nativeRecoveryAuthority(), projectById(), readHistoryScope(), applyDisposition(), hash, historicalRecordDigest() (+13 more)

### Community 63 - "DrawerTopic.tsx"
Cohesion: 0.14
Nodes (27): createConversationDrafts(), SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb() (+19 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.07
Nodes (78): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker(), activeMetadataPark() (+70 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (95): commentId(), CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+87 more)

### Community 66 - ".save"
Cohesion: 0.09
Nodes (61): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+53 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (65): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+57 more)

### Community 68 - "owned-artifact.ts"
Cohesion: 0.18
Nodes (17): read(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), readOwnedSessionArtifact() (+9 more)

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.20
Nodes (15): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+7 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+50 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.04
Nodes (63): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+55 more)

### Community 72 - "engine.ts"
Cohesion: 0.06
Nodes (27): noQuotaHold, ResumeProject, AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+19 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (35): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+27 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (46): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+38 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (54): ApproachSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope() (+46 more)

### Community 77 - "MaintenanceRun"
Cohesion: 0.07
Nodes (56): vendorRetrospective(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+48 more)

### Community 78 - "activeEffectId"
Cohesion: 0.06
Nodes (106): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+98 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (20): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding(), noImpact (+12 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "workKey"
Cohesion: 0.13
Nodes (27): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+19 more)

### Community 82 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (47): initialBacklog(), initialManualStart(), recordCandidateCleanup(), repositoryOf(), cleanupDeliveryScratch(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate() (+39 more)

### Community 83 - "lifecycle/contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 84 - "run-accounting.ts"
Cohesion: 0.13
Nodes (23): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting() (+15 more)

### Community 85 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (27): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+19 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (27): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+19 more)

### Community 87 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 88 - "repair-session.ts"
Cohesion: 0.19
Nodes (16): reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), repairSession(), proposalArgs(), sessionRoot() (+8 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+34 more)

### Community 90 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (55): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+47 more)

### Community 91 - "OfficeProject"
Cohesion: 0.07
Nodes (49): IntakeView, archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+41 more)

### Community 92 - "repair-session-receipt.ts"
Cohesion: 0.22
Nodes (11): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), claudeArguments(), claudeDiscussionArguments(), claudeRepairArguments() (+3 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (65): admissionBlocker(), intakeControls(), IntakeRequest, automaticPickupStatus(), promotionWait(), createFeature(), assertFeatureGate(), bindFeature() (+57 more)

### Community 94 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+16 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (63): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation() (+55 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.22
Nodes (17): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+9 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+20 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "assignment-prompt.ts"
Cohesion: 0.19
Nodes (17): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+9 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+43 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.05
Nodes (90): PlanningOwner, planningOwner(), referInvestigation(), withoutProviderOccurrence(), hoursApproval(), HoursActions, investigateHours(), caseContext() (+82 more)

### Community 104 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 105 - "observe-metadata-patch.ts"
Cohesion: 0.18
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (65): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+57 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - ".pump"
Cohesion: 0.18
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 114 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.08
Nodes (42): planningRejection(), ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback (+34 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+37 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, LiveSession (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "display-check.ts"
Cohesion: 0.08
Nodes (35): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+27 more)

### Community 122 - "move-aside.ts"
Cohesion: 0.42
Nodes (11): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+3 more)

### Community 123 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): az(), correlatedBuild(), currentEnvironmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines() (+34 more)

### Community 127 - "intent.ts"
Cohesion: 0.07
Nodes (47): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+39 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "process.ts"
Cohesion: 0.12
Nodes (20): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+12 more)

### Community 130 - "github-delivery.ts"
Cohesion: 0.02
Nodes (186): readBoundRecovery(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+178 more)

### Community 131 - "local-config.ts"
Cohesion: 0.07
Nodes (53): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+45 more)

### Community 132 - "evidence-artifacts.ts"
Cohesion: 0.32
Nodes (10): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+2 more)

### Community 133 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (112): citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory() (+104 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (41): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+33 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.18
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+9 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "recover-native.ts"
Cohesion: 0.33
Nodes (12): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryEvidence(), nightly() (+4 more)

### Community 142 - "knowledge.ts"
Cohesion: 0.11
Nodes (30): learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult (+22 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 144 - "outbox.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS (+57 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "currentAssignment"
Cohesion: 0.05
Nodes (93): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), readBoundResult(), inspect(), unsettledFor() (+85 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (41): TelemetryReport, TelemetryRow, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel() (+33 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (33): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+25 more)

### Community 151 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (129): recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), handsOff(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), APPROACH_GUARD_REJECTION (+121 more)

### Community 152 - "ref_zod"
Cohesion: 0.05
Nodes (64): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+56 more)

### Community 153 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "effect.ts"
Cohesion: 0.05
Nodes (97): Execute, closure(), comment(), CommentIntent, HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+89 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "unsent-time.ts"
Cohesion: 0.20
Nodes (12): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), markUnsent() (+4 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 162 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 163 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (52): candidateWorkspaceEnvironment(), withHarnessWork(), suppliedInstructionsCodexArguments(), resolveModelRoute(), toolActivity(), workerActivity(), checkDirectory(), boundCodexResult() (+44 more)

### Community 164 - "project-policy.ts"
Cohesion: 0.11
Nodes (22): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, covered(), inventory(), Mode (+14 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (95): OPERATOR_LOGIN, displayEnabled(), parseUniqueJson(), selectedDisplay(), stat(), OFFICE_REPOSITORY, authorizeRepair(), Check (+87 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "coordination.ts"
Cohesion: 0.04
Nodes (80): MergeNotifications, pendingCoveredBinding(), BACKLOG_PROMOTION, defaultPickupStatus(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+72 more)

### Community 168 - "scan.ts"
Cohesion: 0.11
Nodes (20): ITSpecialist, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+12 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "features.ts"
Cohesion: 0.09
Nodes (25): GitHubFeaturePublisher, FeaturePlanningConfig, FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff (+17 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "it-specialist.ts"
Cohesion: 0.12
Nodes (26): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext (+18 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 174 - "work-results/scheduled.ts"
Cohesion: 0.29
Nodes (10): runEvidence(), group(), ExaminedRun, earlier(), Lineage, Root, runKey(), scheduled() (+2 more)

### Community 175 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 176 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (9): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+1 more)

### Community 177 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 178 - "projects.ts"
Cohesion: 0.09
Nodes (32): implementationContinuationRoute(), goalHistory(), DATA, apiRoute(), codeGraphBlob(), exec, Git, git() (+24 more)

### Community 179 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 180 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 181 - "codex-rollout.ts"
Cohesion: 0.23
Nodes (10): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+2 more)

### Community 182 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 183 - "candidate-workspace.ts"
Cohesion: 0.15
Nodes (22): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+14 more)

### Community 184 - "time-readback.ts"
Cohesion: 0.10
Nodes (29): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+21 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.06
Nodes (98): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), checkEmployeeTarget(), employeeTargetChanged, hasSource() (+90 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "windowFor"
Cohesion: 0.43
Nodes (7): carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - ".transaction"
Cohesion: 0.07
Nodes (30): helperTelemetry(), observeHelperGroups(), stopHelperGroups(), stopReview(), dispatchExposure(), prepareExposure(), Clock, systemClock (+22 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 196 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 199 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "follow-worker.ts"
Cohesion: 0.06
Nodes (57): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+49 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+56 more)

### Community 216 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 218 - "command"
Cohesion: 0.06
Nodes (42): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+34 more)

### Community 219 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 220 - "restart-writer.ts"
Cohesion: 0.22
Nodes (17): quotaReplayBlocker(), writerRestartInstruction(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+9 more)

### Community 221 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (22): assertEnrollable(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), FeaturePublisher, publishFeature(), DeliveryPreflight (+14 more)

### Community 228 - "ref_node_util"
Cohesion: 0.04
Nodes (86): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+78 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `project-graphql.ts`, `request.ts`, `TicketJob`, `trial-proof.ts`, `run-retrospective.ts`, `unsettledEffects`, `team-conversation-pump.ts`, `Ticket`, `conversations/conversations.ts`, `checkpoint-completion.ts`, `decide-review.ts`, `.getEffect`, `retrospective-subject.ts`, `repair-activation.ts`, `investigations/ledger.ts`, `assignment-poll.ts`, `.emit`, `conversations/slack.ts`, `accept-stage-result.ts`, `offices.ts`, `judge-resumes.ts`, `ref_node_path`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `state-parts.ts`, `stopped-record.ts`, `github.ts`, `requireProof`, `Offices`, `follow-up-alerts.ts`, `delivery-repairs.ts`, `read-only-stop.ts`, `write-boundary.ts`, `readBoundedNoFollowSync`, `covered-alert/observe.ts`, `marker-correction.ts`, `checkedProjectKey`, `failed-native-archive.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `.save`, `owned-artifact.ts`, `ITDeskBlockers.tsx`, `ref_node_crypto`, `daily-cto.ts`, `engine.ts`, `hours-history.ts`, `blocker-followups.ts`, `MaintenanceRun`, `activeEffectId`, `accessibility-sources.ts`, `indeterminate`, `workKey`, `remove-candidate.ts`, `run-accounting.ts`, `recover-source-scan.ts`, `original-git.ts`, `redact-evidence.ts`, `OfficeProject`, `scheduled-captures.ts`, `source-review-evidence.ts`, `readiness/failed-check-diagnosis.ts`, `cost-ledger.ts`, `assignment-prompt.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `observe-metadata-patch.ts`, `observe-github-merges.ts`, `jira-time.ts`, `action-facts.ts`, `HistoryRefusal`, `session-bridge.ts`, `provider-observation.ts`, `intent.ts`, `github-delivery.ts`, `evidence-artifacts.ts`, `incidents/routes.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `recover-native.ts`, `knowledge.ts`, `outbox.ts`, `currentAssignment`, `ticket-evidence.ts`, `hasUncertainEffects`, `ref_zod`, `recover-read-only.ts`, `effect.ts`, `unsent-time.ts`, `history-budget.ts`, `delivery-subject.ts`, `worker-runtime.ts`, `follow-operations.ts`, `coordination.ts`, `scan.ts`, `poll-timings.ts`, `features.ts`, `it-specialist.ts`, `cms-handoff/ledger.ts`, `discovery-recovery.ts`, `projects.ts`, `candidate-workspace.ts`, `time-readback.ts`, `sanitize`, `time-scope.ts`, `inspect.ts`, `.transaction`, `SessionBridge`, `QuestionNotifications`, `command`, `restart-writer.ts`, `enrollment-gate.ts`, `ref_node_util`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06335403726708075 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `project-graphql.ts`, `request.ts`, `TicketJob`, `trial-proof.ts`, `shared.ts`, `unsettledEffects`, `Ticket`, `checkpoint-completion.ts`, `.getEffect`, `repair-activation.ts`, `index.ts`, `.emit`, `ref_node_path`, `deploy.ts`, `admit-improvement.ts`, `observed.ts`, `command.ts`, `agents.ts`, `ref_node_sqlite`, `deploy-command.ts`, `ticket-stage-runner.ts`, `jira-azure/issue-publication.ts`, `github.ts`, `requireProof`, `repair-tip.ts`, `delivery-repairs.ts`, `source-scan-archive.ts`, `checkedProjectKey`, `repair-selection.ts`, `failed-native-archive.ts`, `.save`, `ref_node_crypto`, `daily-cto.ts`, `engine.ts`, `hours-history.ts`, `stage-result-schema.ts`, `MaintenanceRun`, `activeEffectId`, `accessibility-sources.ts`, `remove-candidate.ts`, `recover-source-scan.ts`, `original-git.ts`, `redact-evidence.ts`, `repair-session.ts`, `follow-deploy.ts`, `OfficeProject`, `service-health.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `recovery-route.ts`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `move-aside.ts`, `provider-observation.ts`, `intent.ts`, `process.ts`, `github-delivery.ts`, `incidents/routes.ts`, `maintenance/maintenance.ts`, `recover-native.ts`, `ticket-evidence.ts`, `ref_zod`, `effect.ts`, `unsent-time.ts`, `worker-runtime.ts`, `follow-operations.ts`, `coordination.ts`, `poll-timings.ts`, `features.ts`, `cms-handoff/ledger.ts`, `projects.ts`, `candidate-workspace.ts`, `time-readback.ts`, `sanitize`, `SessionBridge`, `follow-worker.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11207729468599034 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `project-graphql.ts`, `github-delivery.ts`, `request.ts`, `officeTime`, `index.tsx`, `run-retrospective.ts`, `shared.ts`, `unsettledEffects`, `team-conversation-pump.ts`, `App.tsx`, `outbox.ts`, `conversations/conversations.ts`, `decide-review.ts`, `currentAssignment`, `retrospective-subject.ts`, `hasUncertainEffects`, `assignment-poll.ts`, `accept-stage-result.ts`, `effect.ts`, `ref_node_path`, `delivery-subject.ts`, `worker-runtime.ts`, `resume-arrivals.ts`, `coordination.ts`, `scan.ts`, `ticket-stage-runner.ts`, `it-specialist.ts`, `stopped-record.ts`, `discovery-recovery.ts`, `work.ts`, `delivery-repairs.ts`, `read-only-stop.ts`, `covered-alert/observe.ts`, `sanitize`, `marker-correction.ts`, `park-writes.ts`, `inspect.ts`, `.transaction`, `activeEffectId`, `workKey`, `remove-candidate.ts`, `original-git.ts`, `restart-writer.ts`, `enrollment-gate.ts`, `readiness/failed-check-diagnosis.ts`, `ref_node_util`, `observe-github-merges.ts`, `call-scope.ts`, `action-facts.ts`, `HistoryRefusal`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06053268765133172 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05469309768330547 - nodes in this community are weakly interconnected._