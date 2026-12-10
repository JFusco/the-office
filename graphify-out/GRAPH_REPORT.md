# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1716 files · ~762,781 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9378 nodes · 43214 edges · 208 communities (195 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ae02cd43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- work.ts
- statusField
- verify-retirement.ts
- sanitize
- metadata-admission.ts
- board-preflight.ts
- decide-review.ts
- index.ts
- activeEffectId
- index.tsx
- officeTime
- identity-runtime.ts
- resume-control.ts
- route-activation.ts
- ticket-stage-runner.ts
- transition-readback.ts
- ref_node_path
- project-bindings.ts
- sanitizeObject
- App.tsx
- Role
- stopped-record.ts
- park-writes.ts
- superseded-wiki-pr.ts
- bot-redo/reconcile.ts
- recovery-read-scope.ts
- process.ts
- vendor-issue.ts
- OfficeSnapshot
- StageResult
- incidents/routes.ts
- conversations/slack.ts
- record-trigger.ts
- prepareComparisonPacket
- ref_node_crypto
- incidents.ts
- handsOff
- daily-cto.ts
- HistoryRefusal
- accessibility-sources.ts
- features/workflow.ts
- MapView.tsx
- trial-comment.ts
- pre-tool-vendor-readback.ts
- quota-governor.ts
- excerpts.ts
- Conversation.tsx
- cx
- bound-writer.ts
- conversations/conversations.ts
- readiness/failed-check-diagnosis.ts
- .emit
- reconcileGitHubWrite
- scheduler.ts
- jira-time.ts
- controller-runtime.ts
- scheduled-captures.ts
- publish-pr.ts
- blocker-followups.ts
- request.ts
- knowledge.ts
- ref_zod
- OfficeScene.tsx
- features.ts
- delivery-retry.ts
- knowledge/routes.ts
- jiraBinding
- GitHubDelivery
- assignment-poll.ts
- source-review-evidence.ts
- own-work.ts
- cost-ledger.ts
- quota-writer-attribution.ts
- deploy-command.ts
- deploy-plan.ts
- pr-observation-graphql.ts
- Offices
- it-specialist.ts
- covered-alert/observe.ts
- time-scope.ts
- app-config.ts
- accepted.ts
- jira-attempts.ts
- marker-correction.ts
- write-boundary.ts
- remove-candidate.ts
- vendor-readback-action.ts
- shared.ts
- draft-provenance.ts
- serve-graph.cjs
- original-git.ts
- project-graphql.ts
- RecoveryReadEvidence
- CommandRegistry
- TelemetryPanel.tsx
- bot-redo/ledger.ts
- server/cli.ts
- provider-observation.ts
- metered-runner.ts
- ref_node_url
- owner-merged-stopped.ts
- ref_node_child_process
- goal-reviews.ts
- control-store.ts
- ticket-evidence.ts
- restart-writer.ts
- marker-correction-task.ts
- backup-stores.ts
- service-health.ts
- notifications.ts
- jira-stage.ts
- TicketJob
- session-context-file.ts
- investigations/ledger.ts
- run-accounting.ts
- Ticket
- GitHubOperations
- projects.ts
- .getEffect
- on-merge-sync.cjs
- project-bindings-config.ts
- verify-covered-alert.ts
- archive-plan.cjs
- report-evidence.ts
- adoptionFor
- observe-github-merges.ts
- office-config.ts
- scheduled-work.ts
- OfficeProject
- enrollment-gate.ts
- proof-comment.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- Store
- clock.ts
- maintenance/maintenance.ts
- Execute
- useLiveTiming.ts
- pre-tool-command-inventory.py
- hashlib
- github-delivery.ts
- Goals.tsx
- Lesson
- spawn-command.ts
- dates.cjs
- indeterminate
- call-scope.ts
- automation-authority.ts
- ROOT
- LaunchDescription.swift
- telemetry/report.ts
- refresh-issue-state.cjs
- features/commands.ts
- coordination-pump.ts
- sign-in-unpark.ts
- harness-baseline.ts
- checkpoint-retry.ts
- viewer.js
- release-marker-policy.ts
- worker-runtime.ts
- .read
- CommittedBrain
- inventory-startup-wait.ts
- JiraWorklogTransport
- timed-statements.ts
- evidence-text.ts
- packed-consumer-pnpm.ts
- common.cjs
- source-review-boundary.ts
- deploy.ts
- checkout-status.ts
- Refused
- session-scope.ts
- audit.ts
- security.ts
- session-context-lines.ts
- write-credential-scope.ts
- call-ledger.ts
- owned-artifact.ts
- reconcile-merges.cjs
- LiveSession
- on-merge-sync.cjs
- transport.ts
- pre-push-boundary.ts
- agents.ts
- session-snapshot-cleanup.ts
- assignments.ts
- prompts/conversations.ts
- unblock-brief.ts
- restoreInPlace
- useOfficePreferences.ts
- validate_pr_body.cjs
- queue-repairs.ts
- claude-session-inventory.ts
- rollback.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- .transaction
- admit-improvement.ts
- DeploymentFence
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 661 edges
2. `TicketJob` - 399 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 143 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts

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

## Communities (208 total, 13 thin omitted)

### Community 0 - "work.ts"
Cohesion: 0.05
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+44 more)

### Community 1 - "statusField"
Cohesion: 0.07
Nodes (67): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), laneWrite(), moveCardOnce() (+59 more)

### Community 2 - "verify-retirement.ts"
Cohesion: 0.13
Nodes (28): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+20 more)

### Community 3 - "sanitize"
Cohesion: 0.09
Nodes (44): assertConversationReadback(), finishLegacyItReadback(), pump(), githubPRDescription(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+36 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (117): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+109 more)

### Community 5 - "board-preflight.ts"
Cohesion: 0.09
Nodes (60): hasOrdinaryLaneWrite(), laneEffectKey(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding() (+52 more)

### Community 6 - "decide-review.ts"
Cohesion: 0.06
Nodes (89): RefusalPickupParkFailure, admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput (+81 more)

### Community 7 - "index.ts"
Cohesion: 0.06
Nodes (48): Link, linkFeature(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices (+40 more)

### Community 8 - "activeEffectId"
Cohesion: 0.14
Nodes (30): activeEffectId(), HarnessEffect, NEEDS_EFFECT_ID, runGuard(), MetadataPatchObserver, PatchRead, settledOriginalBoard(), settledStoppedCard() (+22 more)

### Community 9 - "index.tsx"
Cohesion: 0.05
Nodes (99): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+91 more)

### Community 10 - "officeTime"
Cohesion: 0.08
Nodes (99): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+91 more)

### Community 11 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (33): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppPrincipals (+25 more)

### Community 12 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 13 - "route-activation.ts"
Cohesion: 0.14
Nodes (30): RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+22 more)

### Community 14 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (54): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+46 more)

### Community 15 - "transition-readback.ts"
Cohesion: 0.12
Nodes (29): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+21 more)

### Community 16 - "ref_node_path"
Cohesion: 0.03
Nodes (191): ctoInputIdentityMatches(), ctoInputRecovered(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+183 more)

### Community 17 - "project-bindings.ts"
Cohesion: 0.11
Nodes (32): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), postDevUpdate(), fullActivePRs() (+24 more)

### Community 18 - "sanitizeObject"
Cohesion: 0.13
Nodes (17): archiveOldReports(), RETAINED_REPORTS, sanitizeObject(), archiveByMonth(), archiveHistory(), archiveMonth(), LARGE_KEY_CHARS, plain() (+9 more)

### Community 19 - "App.tsx"
Cohesion: 0.04
Nodes (64): OfficeProposal, RetrospectiveRecord, WeeklyRollup, keyOf(), LessonReviewProvider(), finish(), start(), sendingKey() (+56 more)

### Community 20 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 21 - "stopped-record.ts"
Cohesion: 0.08
Nodes (54): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, MailCheckOutcome (+46 more)

### Community 22 - "park-writes.ts"
Cohesion: 0.08
Nodes (78): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+70 more)

### Community 23 - "superseded-wiki-pr.ts"
Cohesion: 0.06
Nodes (86): observeCoveredAlert(), fixedPrewriter(), abandon(), assertOpenSnapshot(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment() (+78 more)

### Community 24 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (17): matchesRedo(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+9 more)

### Community 25 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): readQuotaEffects(), quotaLinkedPR(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource() (+38 more)

### Community 26 - "process.ts"
Cohesion: 0.09
Nodes (23): JiraFeaturePublisher, boundGitHubRunner(), credentialOptions(), candidateBranchMoved(), brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), completion (+15 more)

### Community 27 - "vendor-issue.ts"
Cohesion: 0.09
Nodes (31): PublicationReceipt, GitHubIssuePublisher, number(), same(), normalized(), text, vendorFinding, VendorFinding (+23 more)

### Community 28 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (96): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+88 more)

### Community 29 - "StageResult"
Cohesion: 0.05
Nodes (78): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), DECISION_KINDS (+70 more)

### Community 30 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (114): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+106 more)

### Community 31 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (22): reconcileNoticeConfirmations(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision() (+14 more)

### Community 32 - "record-trigger.ts"
Cohesion: 0.09
Nodes (42): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+34 more)

### Community 33 - "prepareComparisonPacket"
Cohesion: 0.12
Nodes (18): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, assertCurrentSourceAcceptance(), historyEligibility() (+10 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.10
Nodes (70): admissible(), OWN_RECONCILIATION, STOPPED, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+62 more)

### Community 35 - "incidents.ts"
Cohesion: 0.06
Nodes (64): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+56 more)

### Community 36 - "handsOff"
Cohesion: 0.07
Nodes (81): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, deliveryIntakeBlocker(), handsOff(), Admission, admit() (+73 more)

### Community 37 - "daily-cto.ts"
Cohesion: 0.12
Nodes (13): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing() (+5 more)

### Community 38 - "HistoryRefusal"
Cohesion: 0.08
Nodes (55): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+47 more)

### Community 39 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (24): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+16 more)

### Community 40 - "features/workflow.ts"
Cohesion: 0.07
Nodes (39): featureById(), discoveryPrompt(), planPrompt(), document(), featureRoot(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema (+31 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.03
Nodes (100): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+92 more)

### Community 42 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+32 more)

### Community 43 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (37): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+29 more)

### Community 44 - "quota-governor.ts"
Cohesion: 0.10
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, CORE_RESERVE, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, RefusalDeadline (+11 more)

### Community 45 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 46 - "Conversation.tsx"
Cohesion: 0.11
Nodes (33): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+25 more)

### Community 47 - "cx"
Cohesion: 0.07
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 48 - "bound-writer.ts"
Cohesion: 0.07
Nodes (39): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, failedCodexTurn(), FailedNativeTurn (+31 more)

### Community 49 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (31): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+23 more)

### Community 50 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (33): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+25 more)

### Community 51 - ".emit"
Cohesion: 0.08
Nodes (39): configureChannelNotices(), configureNotices(), recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit (+31 more)

### Community 52 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (68): coveredSubjects(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+60 more)

### Community 53 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 54 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 55 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (37): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+29 more)

### Community 56 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (66): automaticPickupStatus(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal() (+58 more)

### Community 57 - "publish-pr.ts"
Cohesion: 0.10
Nodes (34): retryRead(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute (+26 more)

### Community 58 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+44 more)

### Community 59 - "request.ts"
Cohesion: 0.12
Nodes (32): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), assertRedoRoute(), attempted() (+24 more)

### Community 60 - "knowledge.ts"
Cohesion: 0.08
Nodes (35): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, SUBJECT, Kind, RetrospectiveResultSchema, RollupResult (+27 more)

### Community 61 - "ref_zod"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 62 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (53): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+45 more)

### Community 63 - "features.ts"
Cohesion: 0.08
Nodes (42): FeaturePlanningBindings, assertQuestionVisibility(), normalizeRound(), pendingQuestions(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff (+34 more)

### Community 64 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (67): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightReads(), decidedFor() (+59 more)

### Community 65 - "knowledge/routes.ts"
Cohesion: 0.11
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+20 more)

### Community 66 - "jiraBinding"
Cohesion: 0.14
Nodes (13): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+5 more)

### Community 67 - "GitHubDelivery"
Cohesion: 0.04
Nodes (95): GitHubDelivery, assertUnpublishedEffects(), continuationScope(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate() (+87 more)

### Community 68 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (70): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), defaultPickupStatus(), adoptDependabot() (+62 more)

### Community 69 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (63): assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, captureRecipient() (+55 more)

### Community 70 - "own-work.ts"
Cohesion: 0.10
Nodes (33): classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), Run (+25 more)

### Community 71 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 72 - "quota-writer-attribution.ts"
Cohesion: 0.25
Nodes (13): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+5 more)

### Community 73 - "deploy-command.ts"
Cohesion: 0.10
Nodes (34): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerOf(), deployCommand() (+26 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+36 more)

### Community 75 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (44): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+36 more)

### Community 76 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 77 - "it-specialist.ts"
Cohesion: 0.12
Nodes (23): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+15 more)

### Community 78 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (35): pendingQuotaWriter(), coveredAuthority(), AlertContext, coveringOwner(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission() (+27 more)

### Community 79 - "time-scope.ts"
Cohesion: 0.11
Nodes (38): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), JiraWorklogAttempt, publishableEntry() (+30 more)

### Community 80 - "app-config.ts"
Cohesion: 0.13
Nodes (24): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+16 more)

### Community 81 - "accepted.ts"
Cohesion: 0.27
Nodes (9): recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), LessonReference, KnowledgeOutcome, KnowledgeReference, SuppliedExcerpt (+1 more)

### Community 82 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.22
Nodes (17): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+9 more)

### Community 84 - "write-boundary.ts"
Cohesion: 0.15
Nodes (22): GitHubAppConfig, appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest() (+14 more)

### Community 85 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (18): interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), Execute (+10 more)

### Community 86 - "vendor-readback-action.ts"
Cohesion: 0.16
Nodes (23): currentOutbox(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackAction(), vendorReadbackInvestigation() (+15 more)

### Community 87 - "shared.ts"
Cohesion: 0.03
Nodes (100): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem (+92 more)

### Community 88 - "draft-provenance.ts"
Cohesion: 0.16
Nodes (21): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+13 more)

### Community 89 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 90 - "original-git.ts"
Cohesion: 0.12
Nodes (43): readQuotaCandidate(), fetchMissingTips(), moveBranch(), assertCorrectionCheckout(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+35 more)

### Community 91 - "project-graphql.ts"
Cohesion: 0.09
Nodes (46): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation, cardFieldValuesFrom(), Execute (+38 more)

### Community 94 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 95 - "bot-redo/ledger.ts"
Cohesion: 0.20
Nodes (20): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), harnessMayMerge() (+12 more)

### Community 97 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 98 - "metered-runner.ts"
Cohesion: 0.11
Nodes (35): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+27 more)

### Community 99 - "ref_node_url"
Cohesion: 0.14
Nodes (14): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+6 more)

### Community 100 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 101 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 102 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+13 more)

### Community 103 - "control-store.ts"
Cohesion: 0.14
Nodes (8): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 104 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+24 more)

### Community 105 - "restart-writer.ts"
Cohesion: 0.11
Nodes (40): nextAttemptAt(), quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+32 more)

### Community 106 - "marker-correction-task.ts"
Cohesion: 0.08
Nodes (45): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertMappedCheckout(), bindCorrectionClaim() (+37 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 108 - "service-health.ts"
Cohesion: 0.11
Nodes (25): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+17 more)

### Community 109 - "notifications.ts"
Cohesion: 0.15
Nodes (18): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+10 more)

### Community 110 - "jira-stage.ts"
Cohesion: 0.05
Nodes (74): jiraChatPrompt(), intakeMembership(), movedHeadNote(), parksInJira(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume() (+66 more)

### Community 111 - "TicketJob"
Cohesion: 0.04
Nodes (94): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundRecovery(), readBoundResult(), inspect(), activeRetry(), assertNoModelFallback() (+86 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 113 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (40): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+32 more)

### Community 114 - "run-accounting.ts"
Cohesion: 0.05
Nodes (63): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+55 more)

### Community 115 - "Ticket"
Cohesion: 0.05
Nodes (33): noQuotaHold, ResumeProject, AzureMonitor, carriedNotRepeated(), changeScopeNote(), Scoped, enumerateIntakeList(), inPickupOrder() (+25 more)

### Community 116 - "GitHubOperations"
Cohesion: 0.18
Nodes (11): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+3 more)

### Community 117 - "projects.ts"
Cohesion: 0.07
Nodes (51): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), jiraIntakePrompt() (+43 more)

### Community 118 - ".getEffect"
Cohesion: 0.07
Nodes (50): MergeNotifications, settleNotLanded(), interruptAdoptions(), Write, legacy(), REMOVED_FIELDS, retireLegacyRecovery(), resolveBlockedTransition() (+42 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 120 - "project-bindings-config.ts"
Cohesion: 0.08
Nodes (54): enumerateIntakeBoard(), Intake, IntakeMatch, document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential (+46 more)

### Community 121 - "verify-covered-alert.ts"
Cohesion: 0.18
Nodes (9): project, [projectId, jobId, ...extra], [id, job, ...extra], project, file, project, root, projectById() (+1 more)

### Community 122 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 123 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 124 - "adoptionFor"
Cohesion: 0.35
Nodes (14): awaitingContainment(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, inventoryEffectSnapshot(), recoverableInventoryClaim(), subject(), adoptionFor(), redoFor() (+6 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "office-config.ts"
Cohesion: 0.17
Nodes (11): ServiceContext, OfficeConfigInputs, officeConfigSummary(), projectSettingsSummary(), LegacyJiraConnection, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay (+3 more)

### Community 127 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership (+43 more)

### Community 128 - "OfficeProject"
Cohesion: 0.07
Nodes (48): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, captureEvidence (+40 more)

### Community 129 - "enrollment-gate.ts"
Cohesion: 0.30
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+7 more)

### Community 130 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 132 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 133 - "Store"
Cohesion: 0.04
Nodes (67): ConversationRetry, stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), historicalPrLink(), validDraftBody() (+59 more)

### Community 134 - "clock.ts"
Cohesion: 0.18
Nodes (14): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), EASTERN, easternDay() (+6 more)

### Community 135 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 136 - "Execute"
Cohesion: 0.21
Nodes (7): boundedOutput(), HistoryBudget, coveredIssueReadback(), closure(), comment(), ClassifyInput, Execute

### Community 137 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 138 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 139 - "hashlib"
Cohesion: 0.14
Nodes (24): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle() (+16 more)

### Community 140 - "github-delivery.ts"
Cohesion: 0.04
Nodes (125): BasePreflightBoardRetry, writerRestartInstruction(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), publishedClosingIssues() (+117 more)

### Community 141 - "Goals.tsx"
Cohesion: 0.13
Nodes (21): GoalProgress, SendMessage, CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList() (+13 more)

### Community 142 - "Lesson"
Cohesion: 0.14
Nodes (12): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+4 more)

### Community 143 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+19 more)

### Community 144 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 145 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 146 - "call-scope.ts"
Cohesion: 0.27
Nodes (8): scopes, STAGES, withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 147 - "automation-authority.ts"
Cohesion: 0.36
Nodes (6): approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertHarnessMayMerge(), HUMAN_MERGE, botOf()

### Community 148 - "ROOT"
Cohesion: 0.36
Nodes (6): INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), ROOT

### Community 149 - "LaunchDescription.swift"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 150 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 151 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 152 - "features/commands.ts"
Cohesion: 0.12
Nodes (40): approveFeature(), commandFeature(), createFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+32 more)

### Community 153 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (55): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+47 more)

### Community 154 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 156 - "checkpoint-retry.ts"
Cohesion: 0.46
Nodes (7): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), maintenanceSuperseded()

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 158 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 159 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (67): candidateWorkspaceEnvironment(), concernsInvestigation(), savedStageCompletion(), assignmentSubject(), dispatchExposure(), prepareExposure(), INSTALLED, installedLesson() (+59 more)

### Community 162 - "inventory-startup-wait.ts"
Cohesion: 0.38
Nodes (6): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedReviewRepair()

### Community 164 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 165 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 170 - "common.cjs"
Cohesion: 0.16
Nodes (24): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+16 more)

### Community 172 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 174 - "deploy.ts"
Cohesion: 0.16
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), deploy(), DeployOutcome, concludeOperation() (+17 more)

### Community 176 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

### Community 178 - "Refused"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 180 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 183 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 185 - "security.ts"
Cohesion: 0.04
Nodes (89): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+81 more)

### Community 188 - "session-context-lines.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 189 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 193 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 194 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (15): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done() (+7 more)

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 198 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 201 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 203 - "transport.ts"
Cohesion: 0.08
Nodes (39): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+31 more)

### Community 204 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 207 - "agents.ts"
Cohesion: 0.04
Nodes (55): ConversationResultSchema, followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, featureDeliveryContext(), canFileGithubIssue(), followupAction() (+47 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 212 - "assignments.ts"
Cohesion: 0.11
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, Binding (+14 more)

### Community 216 - "prompts/conversations.ts"
Cohesion: 0.13
Nodes (17): ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+9 more)

### Community 217 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 218 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "useOfficePreferences.ts"
Cohesion: 0.12
Nodes (14): PreferencesRouteContext, PreferencesStore, acceptPreferences(), PreferenceCandidate, PreferenceState, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback (+6 more)

### Community 223 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 225 - "queue-repairs.ts"
Cohesion: 0.07
Nodes (54): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+46 more)

### Community 227 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 228 - "rollback.ts"
Cohesion: 0.13
Nodes (29): controllerStartFailure(), Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts, append() (+21 more)

### Community 230 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 232 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 234 - ".transaction"
Cohesion: 0.10
Nodes (36): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+28 more)

### Community 238 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 240 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 247 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 248 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `statusField`, `verify-retirement.ts`, `sanitize`, `metadata-admission.ts`, `board-preflight.ts`, `decide-review.ts`, `index.ts`, `activeEffectId`, `identity-runtime.ts`, `route-activation.ts`, `ticket-stage-runner.ts`, `transition-readback.ts`, `ref_node_path`, `project-bindings.ts`, `sanitizeObject`, `park-writes.ts`, `superseded-wiki-pr.ts`, `bot-redo/reconcile.ts`, `process.ts`, `vendor-issue.ts`, `OfficeSnapshot`, `StageResult`, `incidents/routes.ts`, `conversations/slack.ts`, `record-trigger.ts`, `ref_node_crypto`, `handsOff`, `HistoryRefusal`, `accessibility-sources.ts`, `features/workflow.ts`, `trial-comment.ts`, `pre-tool-vendor-readback.ts`, `cx`, `bound-writer.ts`, `conversations/conversations.ts`, `readiness/failed-check-diagnosis.ts`, `.emit`, `reconcileGitHubWrite`, `scheduler.ts`, `jira-time.ts`, `controller-runtime.ts`, `scheduled-captures.ts`, `publish-pr.ts`, `blocker-followups.ts`, `request.ts`, `knowledge.ts`, `ref_zod`, `OfficeScene.tsx`, `features.ts`, `delivery-retry.ts`, `knowledge/routes.ts`, `jiraBinding`, `GitHubDelivery`, `assignment-poll.ts`, `source-review-evidence.ts`, `own-work.ts`, `cost-ledger.ts`, `pr-observation-graphql.ts`, `Offices`, `it-specialist.ts`, `covered-alert/observe.ts`, `time-scope.ts`, `accepted.ts`, `jira-attempts.ts`, `write-boundary.ts`, `remove-candidate.ts`, `vendor-readback-action.ts`, `shared.ts`, `draft-provenance.ts`, `original-git.ts`, `project-graphql.ts`, `bot-redo/ledger.ts`, `provider-observation.ts`, `owner-merged-stopped.ts`, `goal-reviews.ts`, `control-store.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `marker-correction-task.ts`, `notifications.ts`, `jira-stage.ts`, `TicketJob`, `investigations/ledger.ts`, `run-accounting.ts`, `Ticket`, `GitHubOperations`, `.getEffect`, `project-bindings-config.ts`, `adoptionFor`, `observe-github-merges.ts`, `scheduled-work.ts`, `OfficeProject`, `enrollment-gate.ts`, `proof-comment.ts`, `session-bridge.ts`, `clock.ts`, `maintenance/maintenance.ts`, `Execute`, `github-delivery.ts`, `indeterminate`, `automation-authority.ts`, `telemetry/report.ts`, `features/commands.ts`, `coordination-pump.ts`, `sign-in-unpark.ts`, `worker-runtime.ts`, `.read`, `inventory-startup-wait.ts`, `source-review-boundary.ts`, `write-credential-scope.ts`, `owned-artifact.ts`, `transport.ts`, `agents.ts`, `assignments.ts`, `prompts/conversations.ts`, `queue-repairs.ts`, `.transaction`, `admit-improvement.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05384615384615385 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `work.ts`, `statusField`, `verify-retirement.ts`, `proof-comment.ts`, `metadata-admission.ts`, `Store`, `decide-review.ts`, `board-preflight.ts`, `activeEffectId`, `sanitize`, `officeTime`, `github-delivery.ts`, `ref_node_path`, `call-scope.ts`, `automation-authority.ts`, `stopped-record.ts`, `park-writes.ts`, `superseded-wiki-pr.ts`, `bot-redo/reconcile.ts`, `recovery-read-scope.ts`, `coordination-pump.ts`, `sign-in-unpark.ts`, `OfficeSnapshot`, `StageResult`, `worker-runtime.ts`, `record-trigger.ts`, `.read`, `ref_node_crypto`, `handsOff`, `HistoryRefusal`, `bound-writer.ts`, `readiness/failed-check-diagnosis.ts`, `reconcileGitHubWrite`, `scheduler.ts`, `scheduled-captures.ts`, `publish-pr.ts`, `request.ts`, `OfficeScene.tsx`, `delivery-retry.ts`, `GitHubDelivery`, `assignment-poll.ts`, `transport.ts`, `it-specialist.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `remove-candidate.ts`, `shared.ts`, `draft-provenance.ts`, `original-git.ts`, `project-graphql.ts`, `bot-redo/ledger.ts`, `queue-repairs.ts`, `owner-merged-stopped.ts`, `restart-writer.ts`, `marker-correction-task.ts`, `.getEffect`, `adoptionFor`, `observe-github-merges.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `statusField` be split into smaller, more focused modules?**
  _Cohesion score 0.06767109295199183 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `OfficeProject`, `statusField`, `session-bridge.ts`, `Store`, `clock.ts`, `index.ts`, `maintenance/maintenance.ts`, `identity-runtime.ts`, `github-delivery.ts`, `resume-control.ts`, `ticket-stage-runner.ts`, `transition-readback.ts`, `ref_node_path`, `project-bindings.ts`, `features/commands.ts`, `coordination-pump.ts`, `vendor-issue.ts`, `StageResult`, `incidents/routes.ts`, `worker-runtime.ts`, `prepareComparisonPacket`, `accessibility-sources.ts`, `features/workflow.ts`, `pre-tool-vendor-readback.ts`, `bound-writer.ts`, `.emit`, `reconcileGitHubWrite`, `scheduler.ts`, `jira-time.ts`, `controller-runtime.ts`, `publish-pr.ts`, `request.ts`, `ref_zod`, `knowledge/routes.ts`, `jiraBinding`, `GitHubDelivery`, `assignment-poll.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `deploy-command.ts`, `deploy-plan.ts`, `agents.ts`, `time-scope.ts`, `jira-attempts.ts`, `remove-candidate.ts`, `original-git.ts`, `project-graphql.ts`, `CommandRegistry`, `queue-repairs.ts`, `provider-observation.ts`, `rollback.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `.transaction`, `service-health.ts`, `notifications.ts`, `admit-improvement.ts`, `TicketJob`, `Ticket`, `GitHubOperations`, `.getEffect`, `project-bindings-config.ts`, `verify-covered-alert.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `verify-retirement.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12802275960170698 - nodes in this community are weakly interconnected._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._