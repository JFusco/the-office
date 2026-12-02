# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1695 files · ~794,341 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10102 nodes · 43283 edges · 229 communities (219 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71f23c25`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- superseded-wiki-pr.ts
- index.tsx
- activeEffectId
- source-review-evidence.ts
- MapView.tsx
- OfficeSnapshot
- cx
- GitHubDelivery
- triage.ts
- outbox.ts
- launch.mjs
- assertDeliveryMayMutate
- worker-runtime.ts
- StageResult
- incidents.ts
- publish-pr.ts
- index.ts
- resume-arrivals.ts
- office-client.ts
- conversations/conversations.ts
- remove-candidate.ts
- bot-redo/request.ts
- ticket-stage-runner.ts
- launcher-run.ts
- Store
- process.ts
- codex-handoff.ts
- overseer-launch.mjs
- reconcileGitHubWrite
- runner-root.ts
- service-ticks.ts
- workKey
- OfficeScene.tsx
- jiraBinding
- overseer-launch.mjs
- .save
- credential-spans.ts
- OfficeScene.tsx
- stopped-record.ts
- App.tsx
- features/commands.ts
- tracking-issue.ts
- unsent-draft/resume.ts
- budget-ledger.ts
- cec/issue-publication.ts
- agents.ts
- jiraBinding
- link-draft-issue.ts
- currentAssignment
- state-parts.ts
- scheduled-captures.ts
- seeded-office-lessons.ts
- control-store.ts
- worker-sandbox-run.ts
- sanitizeObject
- copy.ts
- delivery-retry.ts
- marker-correction.ts
- local-config.ts
- Refused
- deploy-plan.ts
- vm-service.ts
- run-retrospective.ts
- maintenance/maintenance.ts
- .emit
- sandbox-qualification.ts
- dependency-bots/adopt.ts
- outbox.ts
- Coordinator
- incidents/routes.ts
- record-trigger.ts
- intake/admission.ts
- stopped-base-context.ts
- guest-identity.ts
- judge-resumes.ts
- quota-governor.ts
- features.ts
- run-model.ts
- telemetry.ts
- trial-comment.ts
- deploy.ts
- preferences-store.ts
- record-trigger.ts
- cases.ts
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- cx
- scheduler.ts
- cases.ts
- run-accounting.ts
- backup-stores.ts
- refused-qa-result.ts
- notifications.ts
- coordination.ts
- builder_init.py
- build-image.ts
- shared.ts
- check-job-agreement.ts
- pr-observation-graphql.ts
- write-boundary.ts
- backup-stores.ts
- apk-package.ts
- indeterminate
- reader-layout.ts
- api-routes.ts
- time-scope.ts
- it-specialist.ts
- pr-observation-graphql.ts
- spawn-command.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- archive-plan.cjs
- session-context-client.ts
- provider-observation.ts
- cost-ledger.ts
- unsent-draft/facts.ts
- assignment-poll.ts
- LaunchDescription.swift
- observe-github-merges.ts
- Engine
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- Offices
- weekly-rollup.ts
- viewer.js
- features/commands.ts
- diagnostic-snapshot.ts
- harness-baseline.ts
- session-context-file.ts
- retrospective-subject.ts
- entry.ts
- runner-root.ts
- time-ledger.ts
- build-guest-launcher.mjs
- enrollment-gate.ts
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- goal-reviews.ts
- SourceScanArchive
- recorded-gh-command.ts
- session-scope.ts
- accessibility-sources.ts
- pass.ts
- follow-production.ts
- coordination-tick.ts
- redact-evidence.ts
- admit-improvement.ts
- provider-files.ts
- pr-observation-shape.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- resume-after-sign-in.ts
- packet-image.ts
- source_document.py
- projects.ts
- hashlib
- Outbox.tsx
- reader_result.py
- reconcile-merges.cjs
- reconcile-merges.cjs
- release-marker-policy.ts
- inventoryFault
- capture-session-clone.py
- features/publication.ts
- resume-control.ts
- sanitize
- canonical
- inventoryFault
- timed-statements.ts
- SessionBridge
- Foundation
- kernel_image.py
- OfficeProject
- GitHubOperations
- workKey
- genuineGap
- Foundation
- cpio_newc
- knowledge/context.ts
- image-scan.ts
- serve-graph.cjs
- cpio_newc
- command
- publish-pr.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- validate_pr_body.cjs
- knowledge/routes.ts
- source-comparison.ts
- extract-worker.mjs
- reuse-quality.mjs
- validate_wiki_pr_body.cjs
- telemetry/report.ts
- bare-value.ts
- source-scan-archive.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- routing.js
- routing.js
- dates.cjs
- slack-supersession.ts
- qa-case-attestation.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- json-layers.ts
- security.ts
- board-readback.ts
- cost-totals.ts
- OfficeConfigView.tsx
- connectWith
- qa-plan-retry.ts
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 606 edges
2. `TicketJob` - 361 edges
3. `digest()` - 281 edges
4. `GitHubDelivery` - 198 edges
5. `command()` - 178 edges
6. `holdReason()` - 165 edges
7. `currentAssignment()` - 165 edges
8. `artifact()` - 141 edges
9. `StageResult` - 136 edges
10. `OfficeSnapshot` - 126 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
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
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (229 total, 10 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.03
Nodes (208): applyIntakeObservation(), containedFile(), currentBoundWorker(), writerRestartInstruction(), assertNoModelFallback(), removeAdoptedClone(), findingsBlock(), namedRepairIds() (+200 more)

### Community 1 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 2 - "index.tsx"
Cohesion: 0.04
Nodes (110): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+102 more)

### Community 3 - "activeEffectId"
Cohesion: 0.07
Nodes (78): recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+70 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (29): IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, archiveBinding, coverage, documentVersion (+21 more)

### Community 5 - "MapView.tsx"
Cohesion: 0.06
Nodes (57): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+49 more)

### Community 6 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (55): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance, tourStages, useOffice() (+47 more)

### Community 7 - "cx"
Cohesion: 0.07
Nodes (100): OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date() (+92 more)

### Community 8 - "GitHubDelivery"
Cohesion: 0.04
Nodes (117): closeoutReceipt(), GitHubDelivery, assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+109 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (107): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+99 more)

### Community 10 - "outbox.ts"
Cohesion: 0.05
Nodes (64): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+56 more)

### Community 11 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.09
Nodes (66): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords() (+58 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (72): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+64 more)

### Community 14 - "StageResult"
Cohesion: 0.06
Nodes (48): carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, cecReadbackPrompt(), cecTransitionPrompt(), plainResume() (+40 more)

### Community 15 - "incidents.ts"
Cohesion: 0.05
Nodes (89): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+81 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.07
Nodes (82): harnessCloseout(), PASSING, verifyMergeActions(), runHarnessStage(), harnessStageResult(), receipt(), Binding, historyBeforeWrite() (+74 more)

### Community 17 - "index.ts"
Cohesion: 0.07
Nodes (32): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+24 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (82): compatible(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), localProof() (+74 more)

### Community 19 - "office-client.ts"
Cohesion: 0.10
Nodes (27): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+19 more)

### Community 20 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (26): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+18 more)

### Community 21 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (67): observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor(), belongsTo() (+59 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (66): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+58 more)

### Community 24 - "launcher-run.ts"
Cohesion: 0.06
Nodes (52): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+44 more)

### Community 25 - "Store"
Cohesion: 0.03
Nodes (171): GitRead, patchArgs, interruptedImplementation(), MISSING_SAVED_PLAN, CARD_READ_ARGS, forwardUpdate(), PRContent, quotaProposal() (+163 more)

### Community 26 - "process.ts"
Cohesion: 0.11
Nodes (37): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+29 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (116): NODE_READ_FILES, PacketFileFacts, writePacketImage(), checkScratchDisk(), createScratchDisk(), readSector(), SCRATCH_HEADER_BYTES, scratchDiskPath() (+108 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (62): reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), stopReason(), byteDigest(), pathWithin() (+54 more)

### Community 29 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (50): boundDashboard(), dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+42 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.07
Nodes (52): guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition, count (+44 more)

### Community 31 - "service-ticks.ts"
Cohesion: 0.09
Nodes (36): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory() (+28 more)

### Community 32 - "workKey"
Cohesion: 0.05
Nodes (83): AdmissionOwners, matchingOwner(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+75 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.14
Nodes (48): requestDelivery(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+40 more)

### Community 34 - "jiraBinding"
Cohesion: 0.06
Nodes (54): assignmentKnowledge(), guidanceExcerpt(), digest(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket (+46 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - ".save"
Cohesion: 0.08
Nodes (63): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+55 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.09
Nodes (31): BareValue, AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE (+23 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (56): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+48 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.07
Nodes (59): deliveryRetryDecisions(), WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+51 more)

### Community 40 - "App.tsx"
Cohesion: 0.06
Nodes (54): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+46 more)

### Community 41 - "features/commands.ts"
Cohesion: 0.09
Nodes (45): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+37 more)

### Community 42 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (41): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+33 more)

### Community 43 - "unsent-draft/resume.ts"
Cohesion: 0.15
Nodes (41): unsettledFor(), integratePublishedTarget(), packet, sha, pushAnchor(), sealedHistory(), sealedRefresh(), resumeEpisode() (+33 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.09
Nodes (51): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), report(), status(), deploy(), exclusively() (+43 more)

### Community 45 - "cec/issue-publication.ts"
Cohesion: 0.09
Nodes (19): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+11 more)

### Community 46 - "agents.ts"
Cohesion: 0.03
Nodes (100): implementationWorkerContext(), cecPrompt(), cecIntakePrompt(), cecReconcilePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE (+92 more)

### Community 47 - "jiraBinding"
Cohesion: 0.09
Nodes (40): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), parksInJira(), postDevUpdate() (+32 more)

### Community 48 - "link-draft-issue.ts"
Cohesion: 0.08
Nodes (44): nextAttemptAt(), readQuotaCandidate(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+36 more)

### Community 49 - "currentAssignment"
Cohesion: 0.05
Nodes (89): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), readBoundRecovery() (+81 more)

### Community 50 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 52 - "seeded-office-lessons.ts"
Cohesion: 0.17
Nodes (11): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, clearUnblockBrief(), key(), saveUnblockBrief() (+3 more)

### Community 53 - "control-store.ts"
Cohesion: 0.07
Nodes (21): DailyCTO, EvidenceRequestConflict, dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+13 more)

### Community 54 - "worker-sandbox-run.ts"
Cohesion: 0.09
Nodes (48): CODEX_LAST_MESSAGE_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive(), matchesPolicy(), profileEligibility() (+40 more)

### Community 55 - "sanitizeObject"
Cohesion: 0.12
Nodes (31): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+23 more)

### Community 56 - "copy.ts"
Cohesion: 0.17
Nodes (16): nativeGitRead(), savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO, continueImplementation(), nativeIO (+8 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+49 more)

### Community 58 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 59 - "local-config.ts"
Cohesion: 0.08
Nodes (50): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath() (+42 more)

### Community 60 - "Refused"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+47 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (54): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+46 more)

### Community 62 - "vm-service.ts"
Cohesion: 0.06
Nodes (34): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+26 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (55): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+47 more)

### Community 64 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (38): maintenancePolicies(), captureMaintenanceStep(), closingPull(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), cmsOwns(), maintenanceIntakeOwner() (+30 more)

### Community 65 - ".emit"
Cohesion: 0.10
Nodes (36): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+28 more)

### Community 66 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (63): ReaderRecipes, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_SCHEMA_ARGUMENT, CLAUDE_EFFORTS, CLAUDE_TOOLS (+55 more)

### Community 67 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (31): closesIssue(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls(), refusal(), adoptDependencyBot() (+23 more)

### Community 68 - "outbox.ts"
Cohesion: 0.11
Nodes (27): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), sameOwnerSteps() (+19 more)

### Community 70 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (72): SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest, dismissalRequest(), DismissalSchema (+64 more)

### Community 71 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId() (+29 more)

### Community 72 - "intake/admission.ts"
Cohesion: 0.12
Nodes (34): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+26 more)

### Community 73 - "stopped-base-context.ts"
Cohesion: 0.26
Nodes (11): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), assertStoppedBaseCurrent(), originalVersion(), readStoppedBaseContext(), retainedJob(), discussion(), pages() (+3 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.05
Nodes (59): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+51 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+46 more)

### Community 76 - "quota-governor.ts"
Cohesion: 0.12
Nodes (22): withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS (+14 more)

### Community 77 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+32 more)

### Community 78 - "run-model.ts"
Cohesion: 0.09
Nodes (35): LedgerOptions, AttributedFailure, NotDispatched, GroupState, retireStaged(), RotationEvidence, containsCredential(), ReaderStream (+27 more)

### Community 79 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+46 more)

### Community 81 - "deploy.ts"
Cohesion: 0.13
Nodes (39): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+31 more)

### Community 82 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (44): TelemetryReport, LiveAnchor, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text() (+36 more)

### Community 85 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), conversationResolved(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership (+35 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.07
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 88 - "reader_init.py"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "cx"
Cohesion: 0.06
Nodes (57): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+49 more)

### Community 91 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "run-accounting.ts"
Cohesion: 0.06
Nodes (56): INVOCATION_SOURCE_REFS, sections, BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome (+48 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 95 - "refused-qa-result.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 96 - "notifications.ts"
Cohesion: 0.09
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 97 - "coordination.ts"
Cohesion: 0.09
Nodes (30): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+22 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (33): Connection, twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+25 more)

### Community 99 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 100 - "shared.ts"
Cohesion: 0.06
Nodes (48): assertOwnership(), OwnershipRead, closedReadonlyPlan(), Document, document(), continueOwnershipRead(), continueUnsealedQA(), entry() (+40 more)

### Community 101 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (42): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+34 more)

### Community 103 - "write-boundary.ts"
Cohesion: 0.05
Nodes (65): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+57 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 106 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 108 - "api-routes.ts"
Cohesion: 0.13
Nodes (27): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), assertQuestionVisibility(), knowledgeRoute(), goalHistory(), PORT, ROOT (+19 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.25
Nodes (15): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), scopeSelector(), midnight(), TicketDay, ticketDayTotals(), captureTime(), artifact() (+7 more)

### Community 110 - "it-specialist.ts"
Cohesion: 0.10
Nodes (29): OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+21 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): responseBody(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 112 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+19 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.07
Nodes (30): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+22 more)

### Community 114 - "routing.cjs"
Cohesion: 0.08
Nodes (56): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+48 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, providers, ProviderStatusChecks (+17 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+16 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), finishedSubjectResolution(), interruptedQARerunResolution(), invocationSource(), investigationResolution() (+23 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 120 - "unsent-draft/facts.ts"
Cohesion: 0.16
Nodes (25): assertExistingPublication(), ExistingPublicationConflict, remoteRefs(), Execute, localGitRunner(), originalGit(), publicationHasNativeLink(), readPublication() (+17 more)

### Community 121 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (42): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+34 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.13
Nodes (37): fs, main(), path, { spawnSync }, slugify(), fieldSpan(), frontmatterProblems(), keyPattern() (+29 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 124 - "Engine"
Cohesion: 0.07
Nodes (16): AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail() (+8 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.18
Nodes (22): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+14 more)

### Community 128 - "Offices"
Cohesion: 0.13
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 129 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (29): expireLearningPackets(), packetReferences(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+21 more)

### Community 130 - "viewer.js"
Cohesion: 0.10
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+9 more)

### Community 131 - "features/commands.ts"
Cohesion: 0.19
Nodes (23): commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, automaticIntakeWait(), FeaturePlanningBindings, applyHarnessAction() (+15 more)

### Community 132 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "retrospective-subject.ts"
Cohesion: 0.15
Nodes (20): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+12 more)

### Community 136 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 137 - "runner-root.ts"
Cohesion: 0.18
Nodes (22): resolveCliRoot(), privateDirectories(), runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin(), RunnerPin, ancestry() (+14 more)

### Community 138 - "time-ledger.ts"
Cohesion: 0.17
Nodes (19): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), timeLedger(), syncing, TimeLedger, dueReadback() (+11 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 140 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (18): dispatchNightly(), drainDelivery(), startPilot(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld() (+10 more)

### Community 141 - "plans.cjs"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.15
Nodes (23): substantive(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+15 more)

### Community 145 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 146 - "work.ts"
Cohesion: 0.09
Nodes (34): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+26 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "goal-reviews.ts"
Cohesion: 0.08
Nodes (36): timestamp, githubPRDescription(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt() (+28 more)

### Community 150 - "SourceScanArchive"
Cohesion: 0.21
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 152 - "session-scope.ts"
Cohesion: 0.23
Nodes (12): atomicWrite(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes() (+4 more)

### Community 153 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (21): accessibilitySources(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+13 more)

### Community 154 - "pass.ts"
Cohesion: 0.08
Nodes (46): FailureEvent, failureLine(), LOOPBACK, RunnerLimits, RunnerPaths, appendFailureLine(), JournalRefused, JournalView (+38 more)

### Community 155 - "follow-production.ts"
Cohesion: 0.15
Nodes (23): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+15 more)

### Community 156 - "coordination-tick.ts"
Cohesion: 0.11
Nodes (23): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), brainCheckpointCompletion() (+15 more)

### Community 157 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (17): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+9 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.11
Nodes (28): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+20 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 160 - "pr-observation-shape.ts"
Cohesion: 0.24
Nodes (17): closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member(), MERGEABLE (+9 more)

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "resume-after-sign-in.ts"
Cohesion: 0.16
Nodes (21): currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS, waitingStep() (+13 more)

### Community 166 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 167 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 168 - "projects.ts"
Cohesion: 0.13
Nodes (14): CEC, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+6 more)

### Community 169 - "hashlib"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 170 - "Outbox.tsx"
Cohesion: 0.06
Nodes (52): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+44 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.16
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 174 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 177 - "features/publication.ts"
Cohesion: 0.28
Nodes (9): featureById(), Link, linkFeature(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), featureRoute() (+1 more)

### Community 178 - "resume-control.ts"
Cohesion: 0.16
Nodes (13): servedOutbox(), isNotice(), absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable() (+5 more)

### Community 179 - "sanitize"
Cohesion: 0.08
Nodes (33): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, RUNNER_PROJECT (+25 more)

### Community 180 - "canonical"
Cohesion: 0.21
Nodes (14): assertActionableFinding(), sourceReview(), compareSource(), canonical(), missingSourceKey(), scopeContains(), assertCurrentSourceAcceptance(), checkedOrigin() (+6 more)

### Community 181 - "inventoryFault"
Cohesion: 0.26
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 182 - "timed-statements.ts"
Cohesion: 0.23
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 183 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 186 - "OfficeProject"
Cohesion: 0.11
Nodes (20): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, ServiceContext, OfficeConfigInputs, projectSettingsSummary() (+12 more)

### Community 187 - "GitHubOperations"
Cohesion: 0.28
Nodes (6): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint()

### Community 188 - "workKey"
Cohesion: 0.07
Nodes (49): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+41 more)

### Community 189 - "genuineGap"
Cohesion: 0.16
Nodes (15): apostropheEnd(), credentialSpans(), genuineGap(), LABEL_BEFORE, labelBefore(), NAME, nameEnd(), NON_STRING_KEY (+7 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "knowledge/context.ts"
Cohesion: 0.31
Nodes (9): knowledgeActivity(), knowledgeActivityPage(), KnowledgeContext, knowledgeSnapshot(), officeKnowledgeSnapshot(), lessonForProject(), bounded(), committedKnowledgeMap() (+1 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 196 - "command"
Cohesion: 0.08
Nodes (13): GitHubFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, DeployCommandOptions, ControllerLaunch (+5 more)

### Community 197 - "publish-pr.ts"
Cohesion: 0.15
Nodes (26): hasForwardReceipt(), createdContentSha256(), draftProvenanceRead(), harnessDraft(), publicationRefs(), pullRequestObservation(), assertCandidate(), Candidate (+18 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 201 - "knowledge/routes.ts"
Cohesion: 0.13
Nodes (11): committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+3 more)

### Community 202 - "source-comparison.ts"
Cohesion: 0.16
Nodes (15): checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead, readCapturedVersion() (+7 more)

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 207 - "bare-value.ts"
Cohesion: 0.30
Nodes (14): bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt(), SIMPLE (+6 more)

### Community 208 - "source-scan-archive.ts"
Cohesion: 0.18
Nodes (13): captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, sourceScan (+5 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 210 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 211 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 221 - "json-layers.ts"
Cohesion: 0.27
Nodes (8): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings(), nonStringValueEnd()

### Community 222 - "security.ts"
Cohesion: 0.17
Nodes (12): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+4 more)

### Community 223 - "board-readback.ts"
Cohesion: 0.38
Nodes (8): quotaEffects(), readQuotaEffects(), openPullInventory(), originalBoardWrite(), settleOriginalBoard(), dashboardEffects(), subjectEffects(), unsettled

### Community 224 - "cost-totals.ts"
Cohesion: 0.33
Nodes (9): isModelWork(), isTicketModelWork(), ScopePolicy, awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts() (+1 more)

### Community 225 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 226 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 227 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1752 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `TicketJob`, `superseded-wiki-pr.ts`, `activeEffectId`, `source-review-evidence.ts`, `OfficeSnapshot`, `GitHubDelivery`, `assertDeliveryMayMutate`, `worker-runtime.ts`, `StageResult`, `incidents.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `conversations/conversations.ts`, `remove-candidate.ts`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `process.ts`, `overseer-launch.mjs`, `reconcileGitHubWrite`, `workKey`, `OfficeScene.tsx`, `jiraBinding`, `.save`, `stopped-record.ts`, `features/commands.ts`, `tracking-issue.ts`, `unsent-draft/resume.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `link-draft-issue.ts`, `currentAssignment`, `state-parts.ts`, `control-store.ts`, `sanitizeObject`, `copy.ts`, `delivery-retry.ts`, `marker-correction.ts`, `Refused`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `.emit`, `dependency-bots/adopt.ts`, `outbox.ts`, `incidents/routes.ts`, `record-trigger.ts`, `intake/admission.ts`, `guest-identity.ts`, `judge-resumes.ts`, `quota-governor.ts`, `trial-comment.ts`, `deploy.ts`, `scheduled-work.ts`, `jira-time.ts`, `scheduler.ts`, `run-accounting.ts`, `notifications.ts`, `coordination.ts`, `builder_init.py`, `shared.ts`, `pr-observation-graphql.ts`, `write-boundary.ts`, `indeterminate`, `api-routes.ts`, `time-scope.ts`, `it-specialist.ts`, `pr-observation-graphql.ts`, `routing.cjs`, `session-context-client.ts`, `provider-observation.ts`, `cost-ledger.ts`, `unsent-draft/facts.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `Engine`, `session-bridge.ts`, `Offices`, `weekly-rollup.ts`, `viewer.js`, `features/commands.ts`, `diagnostic-snapshot.ts`, `retrospective-subject.ts`, `entry.ts`, `time-ledger.ts`, `enrollment-gate.ts`, `work.ts`, `poll-timings.ts`, `goal-reviews.ts`, `accessibility-sources.ts`, `follow-production.ts`, `coordination-tick.ts`, `admit-improvement.ts`, `resume-after-sign-in.ts`, `hashlib`, `features/publication.ts`, `resume-control.ts`, `SessionBridge`, `GitHubOperations`, `workKey`, `knowledge/context.ts`, `command`, `publish-pr.ts`, `knowledge/routes.ts`, `telemetry/report.ts`, `board-readback.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.0288287106856381 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `TicketJob`, `superseded-wiki-pr.ts`, `weekly-rollup.ts`, `activeEffectId`, `source-review-evidence.ts`, `viewer.js`, `GitHubDelivery`, `time-ledger.ts`, `outbox.ts`, `worker-runtime.ts`, `StageResult`, `publish-pr.ts`, `index.ts`, `resume-arrivals.ts`, `poll-timings.ts`, `remove-candidate.ts`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `SourceScanArchive`, `Store`, `process.ts`, `accessibility-sources.ts`, `coordination-tick.ts`, `reconcileGitHubWrite`, `admit-improvement.ts`, `service-ticks.ts`, `workKey`, `.save`, `features/commands.ts`, `budget-ledger.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `link-draft-issue.ts`, `currentAssignment`, `worker-sandbox-run.ts`, `sanitizeObject`, `copy.ts`, `SessionBridge`, `marker-correction.ts`, `GitHubOperations`, `deploy-plan.ts`, `maintenance/maintenance.ts`, `.emit`, `publish-pr.ts`, `incidents/routes.ts`, `knowledge/routes.ts`, `source-comparison.ts`, `quota-governor.ts`, `source-scan-archive.ts`, `deploy.ts`, `jira-time.ts`, `scheduler.ts`, `notifications.ts`, `coordination.ts`, `builder_init.py`, `connectWith`, `shared.ts`, `pr-observation-graphql.ts`, `write-boundary.ts`, `api-routes.ts`, `session-bridge.ts`, `provider-observation.ts`, `cost-ledger.ts`, `unsent-draft/facts.ts`, `assignment-poll.ts`, `Engine`, `session-bridge.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `superseded-wiki-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10909090909090909 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `superseded-wiki-pr.ts`, `index.tsx`, `activeEffectId`, `OfficeSnapshot`, `retrospective-subject.ts`, `GitHubDelivery`, `cx`, `outbox.ts`, `assertDeliveryMayMutate`, `worker-runtime.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `remove-candidate.ts`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `Store`, `overseer-launch.mjs`, `coordination-tick.ts`, `reconcileGitHubWrite`, `workKey`, `resume-after-sign-in.ts`, `stopped-record.ts`, `App.tsx`, `hashlib`, `tracking-issue.ts`, `unsent-draft/resume.ts`, `link-draft-issue.ts`, `currentAssignment`, `delivery-retry.ts`, `marker-correction.ts`, `workKey`, `dependency-bots/adopt.ts`, `outbox.ts`, `publish-pr.ts`, `record-trigger.ts`, `intake/admission.ts`, `stopped-base-context.ts`, `trial-comment.ts`, `scheduled-work.ts`, `scheduler.ts`, `board-readback.ts`, `shared.ts`, `pr-observation-graphql.ts`, `it-specialist.ts`, `unsent-draft/facts.ts`, `assignment-poll.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04094292803970223 - nodes in this community are weakly interconnected._