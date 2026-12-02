# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1756 files · ~828,366 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10485 nodes · 45348 edges · 234 communities (224 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1354 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1cc3bd88`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- requests.ts
- Library.tsx
- retained-writer.ts
- source-review-evidence.ts
- index.tsx
- workKey
- cx
- StageResult
- triage.ts
- digest
- launch.mjs
- assertDeliveryMayMutate
- record-event.ts
- original-git.ts
- knowledge.ts
- publish-pr.ts
- process.ts
- resume-arrivals.ts
- draft-provenance.ts
- projects.ts
- conversations/slack.ts
- superseded-wiki-pr.ts
- ticket-stage-runner.ts
- run-directories.ts
- Outbox.tsx
- cec.ts
- codex-handoff.ts
- issue-assignment.ts
- assignment-poll.ts
- pass.ts
- command
- service-health.ts
- OfficeScene.tsx
- accept-stage-result.ts
- overseer-launch.mjs
- shared.ts
- credential-spans.ts
- OfficeScene.tsx
- incidents.ts
- App.tsx
- features/commands.ts
- enrollment-gate.ts
- deploy-command.ts
- marker-correction.ts
- github/issue-publication.ts
- worker-runtime.ts
- readable-jira-comment.ts
- restart-writer.ts
- currentAssignment
- StateParts
- scheduled-captures.ts
- lesson-selection.ts
- daily-cto.ts
- sandbox-qualification.ts
- azure.ts
- release-marker-stop.ts
- delivery-retry.ts
- indeterminate
- local-config.ts
- Refused
- deploy-plan.ts
- launcher-run.ts
- run-retrospective.ts
- useOfficePreferences.ts
- run-cost.ts
- apply.ts
- .save
- conversations/conversations.ts
- stopped-record.ts
- source-observation.ts
- record-trigger.ts
- sign-in-unpark.ts
- fact-bounds.ts
- contracts/stale-state.ts
- redact-evidence.ts
- dependency-bots/adopt.ts
- release-marker-policy.ts
- metadata-park-words.ts
- write-boundary.ts
- trial-comment.ts
- launch-controller.ts
- demand-facts.ts
- PeoplePanel.tsx
- TelemetryPanel.tsx
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- MapView.tsx
- scheduler.ts
- cases.ts
- owned-artifact.ts
- builder-recipe.ts
- qa/assignment.ts
- EffectIntent
- reader-attempts.ts
- cec/issue-publication.ts
- build-image.ts
- .emit
- audit.ts
- restoreInPlace
- call-ledger.ts
- backup-stores.ts
- apk-package.ts
- deploy.ts
- reader-layout.ts
- Feature
- time-scope.ts
- MaintenanceRun
- pr-observation-graphql.ts
- spawn-command.ts
- audit-plan-candidates.cjs
- route-activation.ts
- launcher-state.mjs
- archive-plan.cjs
- investigations/ledger.ts
- provider-observation.ts
- cost-ledger.ts
- superseded-base/assess.ts
- quota-governor.ts
- LaunchDescription.swift
- observe-github-merges.ts
- engine.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- offices.ts
- weekly-rollup.ts
- commit-object.ts
- OfficeSnapshot
- QuestionStepper.tsx
- harness-baseline.ts
- session-context-file.ts
- identity-runtime.ts
- entry.ts
- launch.mjs
- follow-production.ts
- build-guest-launcher.mjs
- Goals.tsx
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- timed-statements.ts
- pre-tool-command-inventory.py
- recorded-gh-command.ts
- rate-limit-samples.ts
- technical-review/completion.ts
- goal-reviews.ts
- controller-runtime.ts
- Store
- jira-attempts.ts
- admit-improvement.ts
- provider-files.ts
- features.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- maintenance/maintenance.ts
- cli.ts
- source_document.py
- call-scope.ts
- process-group.mjs
- decide-review.ts
- reader_result.py
- ref_node_url
- reconcile-merges.cjs
- resume-control.ts
- inventoryFault
- hashlib
- pr-observation-shape.ts
- accessibility-sources.ts
- halt-report.ts
- on-merge-sync.cjs
- merge-summary.ts
- time-ledger.ts
- SourceScanArchive
- Foundation
- kernel_image.py
- ref_node_sqlite
- .getEffect
- jiraBinding
- packet-image.ts
- Foundation
- cpio_newc
- agents.ts
- image-scan.ts
- serve-graph.cjs
- cpio_newc
- dates.cjs
- outbox.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- queue-progress.ts
- assignments.ts
- history-archive.ts
- extract-worker.mjs
- intent.ts
- validate_wiki_pr_body.cjs
- telemetry.ts
- release-unpark.ts
- record-push.ts
- wait-idle.ts
- office/config.ts
- FeatureWorkflow
- DeviceSlice
- routing.js
- closeout-recovery.ts
- slack-supersession.ts
- qa-case-attestation.ts
- saved-state.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- LessonReviewState.tsx
- scanner-issue-evidence.ts
- TicketJob
- operationPaths
- retry-label.ts
- evidenceText
- ITFollowUps.tsx
- judge-resumes.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- session-coverage.ts
- verifyRepairCandidate
- reuse-quality.mjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 641 edges
2. `TicketJob` - 392 edges
3. `digest()` - 308 edges
4. `GitHubDelivery` - 206 edges
5. `currentAssignment()` - 181 edges
6. `command()` - 181 edges
7. `holdReason()` - 177 edges
8. `artifact()` - 145 edges
9. `workKey()` - 139 edges
10. `StageResult` - 136 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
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

## Communities (234 total, 10 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.03
Nodes (158): writerRestartInstruction(), harnessDelivers(), legacyRecovery(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+150 more)

### Community 1 - "requests.ts"
Cohesion: 0.06
Nodes (82): writerRestartPending(), savedActivationFailure(), savedAdmissionUnresolved(), savedCandidateAdmission(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), completedConflictDraftUnresolved() (+74 more)

### Community 2 - "Library.tsx"
Cohesion: 0.10
Nodes (35): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+27 more)

### Community 3 - "retained-writer.ts"
Cohesion: 0.13
Nodes (21): bindingShape, EvidenceLevel, historicalChecks(), invocation, runnerNames, terminal, terminalCheckCount(), terminalStdout() (+13 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (34): assertActionableFinding(), matchesScannerObservation(), captureRecipient(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+26 more)

### Community 5 - "index.tsx"
Cohesion: 0.05
Nodes (100): FeatureRound, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision() (+92 more)

### Community 6 - "workKey"
Cohesion: 0.07
Nodes (76): PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+68 more)

### Community 7 - "cx"
Cohesion: 0.08
Nodes (96): Conversation(), Outbox(), slackMessageStatus(), SlackDeliveryCard(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp() (+88 more)

### Community 8 - "StageResult"
Cohesion: 0.05
Nodes (65): intakeMembership(), JiraOperations, parksInJira(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume() (+57 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (109): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+101 more)

### Community 10 - "digest"
Cohesion: 0.05
Nodes (110): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), quotaWriterReview(), PRContent, quotaProposal(), readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+102 more)

### Community 11 - "launch.mjs"
Cohesion: 0.15
Nodes (32): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+24 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (77): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+69 more)

### Community 13 - "record-event.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+42 more)

### Community 14 - "original-git.ts"
Cohesion: 0.20
Nodes (21): ClassifyInput, Execute, hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits() (+13 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.06
Nodes (41): Accepted, acceptRetrospective(), normalizeStatement(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction (+33 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.05
Nodes (92): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+84 more)

### Community 17 - "process.ts"
Cohesion: 0.04
Nodes (107): implementationContinuationRoute(), qaPlanRetryRoute(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), SourceVersions (+99 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (87): SETUP_STOP_CAP, canonical(), redactEvidence(), admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId() (+79 more)

### Community 19 - "draft-provenance.ts"
Cohesion: 0.06
Nodes (62): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+54 more)

### Community 20 - "projects.ts"
Cohesion: 0.08
Nodes (32): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, OfficeConfigInputs, officeConfigSummary(), projectSettingsSummary() (+24 more)

### Community 21 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (26): channelNoticeAuthorized(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema (+18 more)

### Community 22 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (144): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+136 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (64): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+56 more)

### Community 24 - "run-directories.ts"
Cohesion: 0.08
Nodes (56): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+48 more)

### Community 25 - "Outbox.tsx"
Cohesion: 0.09
Nodes (27): knowledgeOutbox(), ConversationDraft, SendMessage, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+19 more)

### Community 26 - "cec.ts"
Cohesion: 0.11
Nodes (24): carriedNotRepeated(), changeScopeNote(), Scoped, movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor() (+16 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (114): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn() (+106 more)

### Community 28 - "issue-assignment.ts"
Cohesion: 0.11
Nodes (22): artifactSchema, commitSchema, DeclaredReviewInput, ReviewCandidate, reviewCandidateSchema, ReviewCompletion, ReviewDecision, ReviewInput (+14 more)

### Community 29 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (100): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+92 more)

### Community 30 - "pass.ts"
Cohesion: 0.03
Nodes (152): FailureAnswer, FailureEvent, failureLine(), HaltAnswer, LINE_LIMIT, guardPresent(), overseerCommand(), reconcileArgs() (+144 more)

### Community 31 - "command"
Cohesion: 0.08
Nodes (40): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+32 more)

### Community 32 - "service-health.ts"
Cohesion: 0.07
Nodes (36): replacedReadback(), heldFor(), diagnosticSnapshot(), recoveryWait(), informationalRecovery(), investigationCandidates(), investigationId(), investigationFollowUps() (+28 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.17
Nodes (38): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+30 more)

### Community 34 - "accept-stage-result.ts"
Cohesion: 0.09
Nodes (43): containedFile(), currentBoundWorker(), readBoundRecovery(), acceptStageResult(), StageContext, acceptConflictRepair(), assertRecoveredImplementationApproach(), recordJobApproach() (+35 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - "shared.ts"
Cohesion: 0.05
Nodes (61): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate() (+53 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (61): itAgent(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 39 - "incidents.ts"
Cohesion: 0.05
Nodes (79): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), brokenReply(), housekeepingLapse() (+71 more)

### Community 40 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), CONNECTION, CONNECTION_DOT, dockItemVariants (+58 more)

### Community 41 - "features/commands.ts"
Cohesion: 0.10
Nodes (45): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+37 more)

### Community 42 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (27): dispatchNightly(), requestDelivery(), eligibility(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+19 more)

### Community 43 - "deploy-command.ts"
Cohesion: 0.14
Nodes (26): CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), controllerOf(), deployCommand(), DeployCommandOptions (+18 more)

### Community 44 - "marker-correction.ts"
Cohesion: 0.08
Nodes (56): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+48 more)

### Community 45 - "github/issue-publication.ts"
Cohesion: 0.12
Nodes (21): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+13 more)

### Community 46 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (56): savedStageCompletion(), candidateWorkspaceEnvironment(), APPROACH_GUIDANCE, reviewInstructions(), reconcileCloseout(), GITHUB_ISSUE_SKILL, assignmentSubject(), lessonPurpose() (+48 more)

### Community 47 - "readable-jira-comment.ts"
Cohesion: 0.14
Nodes (24): CommentPage, commentReadback(), devUpdate(), HEADLINE, postDevUpdate(), OUTCOME, qaComment(), remote() (+16 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.10
Nodes (39): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+31 more)

### Community 49 - "currentAssignment"
Cohesion: 0.03
Nodes (144): MergeNotifications, basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+136 more)

### Community 50 - "StateParts"
Cohesion: 0.26
Nodes (3): PartRow, partSize(), StateParts

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (57): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+49 more)

### Community 52 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (22): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+14 more)

### Community 53 - "daily-cto.ts"
Cohesion: 0.10
Nodes (23): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+15 more)

### Community 54 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (114): timeoutsValid(), ReaderRecipes, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+106 more)

### Community 55 - "azure.ts"
Cohesion: 0.12
Nodes (30): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+22 more)

### Community 56 - "release-marker-stop.ts"
Cohesion: 0.14
Nodes (24): Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+16 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (42): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+34 more)

### Community 58 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 59 - "local-config.ts"
Cohesion: 0.09
Nodes (42): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath() (+34 more)

### Community 60 - "Refused"
Cohesion: 0.11
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (38): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), planDeployment() (+30 more)

### Community 62 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (57): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+49 more)

### Community 64 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 65 - "run-cost.ts"
Cohesion: 0.10
Nodes (27): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+19 more)

### Community 66 - "apply.ts"
Cohesion: 0.19
Nodes (22): command, endCacheInvestigation(), check(), previous(), currentCacheDisposition(), approvedDecision(), cache, CacheDecision (+14 more)

### Community 67 - ".save"
Cohesion: 0.10
Nodes (54): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+46 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (32): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+24 more)

### Community 69 - "stopped-record.ts"
Cohesion: 0.07
Nodes (60): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+52 more)

### Community 70 - "source-observation.ts"
Cohesion: 0.10
Nodes (25): maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding, documentProjection (+17 more)

### Community 71 - "record-trigger.ts"
Cohesion: 0.11
Nodes (36): bindLegacyRetries(), LEGACY_LIMIT, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId(), maintenanceKey() (+28 more)

### Community 72 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): hasPendingDelivery(), signInWait(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 73 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 74 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (68): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+60 more)

### Community 75 - "redact-evidence.ts"
Cohesion: 0.12
Nodes (18): credentialSpans(), ordered(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+10 more)

### Community 76 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (48): quotaLinkedPR(), appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), adoptDependabot(), dependabotPR(), openDependabotPulls() (+40 more)

### Community 77 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 78 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.18
Nodes (16): operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), Identified, newWriter() (+8 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.10
Nodes (51): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+43 more)

### Community 81 - "launch-controller.ts"
Cohesion: 0.10
Nodes (39): pinnedController(), controllerStartFailure(), deploy(), exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus (+31 more)

### Community 82 - "demand-facts.ts"
Cohesion: 0.18
Nodes (15): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip(), MISSED_QUERY_LIMIT (+7 more)

### Community 83 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 84 - "TelemetryPanel.tsx"
Cohesion: 0.21
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 85 - "builder_init.py"
Cohesion: 0.10
Nodes (18): build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main(), _pem(), record_failure() (+10 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), conversationResolved(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+35 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 88 - "reader_init.py"
Cohesion: 0.08
Nodes (17): main(), _octal(), packet_header(), packet_members(), provider_from_cmdline(), publish(), reader_command(), reader_environment() (+9 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+59 more)

### Community 91 - "scheduler.ts"
Cohesion: 0.18
Nodes (13): systemClock, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+5 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (59): NOTIFY_HELPER, notifyHelperResolution(), BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedBytesNoFollowSync(), readBoundedNoFollow() (+51 more)

### Community 94 - "builder-recipe.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 95 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (33): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, stagePrompt(), StagePromptInput (+25 more)

### Community 96 - "EffectIntent"
Cohesion: 0.14
Nodes (15): CommentReceipt, settleNotLanded(), AppTrialResult, nextStep(), trialResult(), SelectedWriter, EffectOperation, Effects (+7 more)

### Community 97 - "reader-attempts.ts"
Cohesion: 0.14
Nodes (21): DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity, ManifestSchema, PlanSchema (+13 more)

### Community 98 - "cec/issue-publication.ts"
Cohesion: 0.08
Nodes (45): Assignment, jiraRecord(), unpack(), statusHeld(), metadataDigest(), verifiedTransition(), verifyAlreadyAtStatus(), Connection (+37 more)

### Community 99 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 100 - ".emit"
Cohesion: 0.03
Nodes (98): assertOwnership(), decideImplementation(), OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), closedReadonlyPlan() (+90 more)

### Community 101 - "audit.ts"
Cohesion: 0.08
Nodes (48): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+40 more)

### Community 102 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 103 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.12
Nodes (25): AdmissionComparison, snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+17 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 106 - "deploy.ts"
Cohesion: 0.13
Nodes (38): absentAdmission(), AdmissionSnapshot, compareAdmissions(), abandon(), advance(), DEPLOY_STEPS, ROLLED_BACK, holdFence() (+30 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 108 - "Feature"
Cohesion: 0.17
Nodes (19): GitHubFeaturePublisher, automaticIntakeWait(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+11 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.18
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+14 more)

### Community 110 - "MaintenanceRun"
Cohesion: 0.18
Nodes (20): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, vendorReadbackInvestigation(), vendorReadbackRoute(), bindVendorReadbackOwner(), check() (+12 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 112 - "spawn-command.ts"
Cohesion: 0.14
Nodes (23): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+15 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 114 - "route-activation.ts"
Cohesion: 0.08
Nodes (55): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+47 more)

### Community 115 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (20): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+12 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 117 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (39): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution(), investigationHeld(), implementationReplacementResolution() (+31 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 120 - "superseded-base/assess.ts"
Cohesion: 0.07
Nodes (42): latestWriterRun(), historicalIdentity(), input, inspectSupersededBase(), local(), localObjects(), stable(), subjectState() (+34 more)

### Community 121 - "quota-governor.ts"
Cohesion: 0.12
Nodes (23): boardReadFailure(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK (+15 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 124 - "engine.ts"
Cohesion: 0.07
Nodes (14): checkMail(), drainMail(), requestMail(), enableNightly(), MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), ingest() (+6 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.17
Nodes (22): connections(), fs, main(), path, crypto, { execFileSync }, fs, path (+14 more)

### Community 128 - "offices.ts"
Cohesion: 0.06
Nodes (27): currentOutbox(), WriterReads, servedOutbox(), writerOutbox(), deliveryRetryDecisions(), QuestionNotifications, followupAction(), incidentNotices() (+19 more)

### Community 129 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (28): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), BRAIN_SCOPE, RollupResult, RollupResultSchema (+20 more)

### Community 130 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 131 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (53): WriterRecoveryView, WriterRepairRelease, WriterRestart, AzureBuild, OfficeSnapshot, lastWall, sample(), subscribe() (+45 more)

### Community 132 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.22
Nodes (12): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+4 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 136 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 137 - "launch.mjs"
Cohesion: 0.16
Nodes (23): LOOPBACK, passDeadline(), dispatch(), isObject(), message(), alone(), helperMain(), send() (+15 more)

### Community 138 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 140 - "Goals.tsx"
Cohesion: 0.14
Nodes (22): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus, goalKey() (+14 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (24): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle() (+16 more)

### Community 145 - "routing.cjs"
Cohesion: 0.16
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 146 - "work.ts"
Cohesion: 0.14
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 150 - "pre-tool-command-inventory.py"
Cohesion: 0.22
Nodes (10): direct_commands(), inspect(), literal_shape(), parse_heredoc(), Refusal, require(), returned_comments(), Scope (+2 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.10
Nodes (14): DataPack, newc_index(), part_from_cmdline(), run(), list_disks(), prepare(), read_device(), resolve_disks() (+6 more)

### Community 152 - "rate-limit-samples.ts"
Cohesion: 0.07
Nodes (25): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+17 more)

### Community 153 - "technical-review/completion.ts"
Cohesion: 0.26
Nodes (18): byteDigest(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, verifyReviewBytes(), ReviewArtifact, completedReviewResult(), CompletionArtifacts, readCompletionArtifact() (+10 more)

### Community 154 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 155 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (25): file, project, root, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+17 more)

### Community 156 - "Store"
Cohesion: 0.05
Nodes (53): file, folder, logs, root, MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), outputs (+45 more)

### Community 157 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.24
Nodes (15): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+7 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 160 - "features.ts"
Cohesion: 0.11
Nodes (19): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+11 more)

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.13
Nodes (10): capture(), collect(), claude_verdict(), codex_verdict(), envelope(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (46): maintenancePolicies(), captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint() (+38 more)

### Community 168 - "call-scope.ts"
Cohesion: 0.08
Nodes (45): failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+37 more)

### Community 169 - "process-group.mjs"
Cohesion: 0.29
Nodes (18): reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), classify(), groupInventory(), helperCommandFits() (+10 more)

### Community 170 - "decide-review.ts"
Cohesion: 0.26
Nodes (17): pathWithin(), reviewEvidenceProblem(), storeReviewBytes(), assertReviewCheckoutStatus(), checkoutIdentity(), observeReviewCheckout(), artifactProblem(), decideTechnicalReview() (+9 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "ref_node_url"
Cohesion: 0.17
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 174 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 176 - "hashlib"
Cohesion: 0.17
Nodes (4): apg_page_url(), describe(), index_links(), sha()

### Community 177 - "pr-observation-shape.ts"
Cohesion: 0.21
Nodes (19): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+11 more)

### Community 178 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (23): deliveryIntakeBlocker(), previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+15 more)

### Community 179 - "halt-report.ts"
Cohesion: 0.09
Nodes (24): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+16 more)

### Community 180 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (31): fs, main(), path, { spawnSync }, ensureInside(), hasSymlinkComponent(), slugify(), fieldSpan() (+23 more)

### Community 181 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 182 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 183 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.24
Nodes (4): build_kernel(), _gunzip(), kernel_image(), KernelImageError

### Community 186 - "ref_node_sqlite"
Cohesion: 0.20
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 187 - ".getEffect"
Cohesion: 0.10
Nodes (34): harnessMergeAttempted(), mergeEffects(), officeMerge(), officeMergeProvenance(), GitHubOperations, githubIdentity(), discoveredAuthor(), discoveryAuthors() (+26 more)

### Community 188 - "jiraBinding"
Cohesion: 0.16
Nodes (10): contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription(), JiraFeaturePublisher (+2 more)

### Community 189 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.24
Nodes (7): build_initrd(), cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "agents.ts"
Cohesion: 0.05
Nodes (53): implementationWorkerContext(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation(), StageContinuation, stageContinuation() (+45 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 196 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 197 - "outbox.ts"
Cohesion: 0.08
Nodes (39): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems(), sameOwnerSteps() (+31 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 200 - "queue-progress.ts"
Cohesion: 0.31
Nodes (8): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_LABELS, STAGE_ROLE, jiraProgress()

### Community 201 - "assignments.ts"
Cohesion: 0.06
Nodes (47): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+39 more)

### Community 202 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "intent.ts"
Cohesion: 0.09
Nodes (37): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+29 more)

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "telemetry.ts"
Cohesion: 0.13
Nodes (22): CostCompleteness, CostComponent, ProviderBasis, TelemetryRow, TelemetrySync, UsageCompleteness, UsageSource, ValuationSource (+14 more)

### Community 207 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 208 - "record-push.ts"
Cohesion: 0.12
Nodes (27): forwardUpdate(), pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection() (+19 more)

### Community 209 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 210 - "office/config.ts"
Cohesion: 0.13
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), reserveReplacement(), stageBudget(), classifyFeatureFailure() (+22 more)

### Community 214 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (43): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+35 more)

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 217 - "saved-state.ts"
Cohesion: 0.38
Nodes (7): readSavedState(), joinParts(), readSaved(), SavedSelection, SavedStateConflict, savedText(), selectSaved()

### Community 221 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 222 - "scanner-issue-evidence.ts"
Cohesion: 0.28
Nodes (8): IssueEvidence, issueLines(), readBinding(), scannerIssueEvidence(), SourceIssue, SourceCoverage, sourceRow, SourceRow

### Community 223 - "TicketJob"
Cohesion: 0.04
Nodes (152): recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+144 more)

### Community 224 - "operationPaths"
Cohesion: 0.19
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, operationPaths() (+4 more)

### Community 225 - "retry-label.ts"
Cohesion: 0.43
Nodes (6): QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 226 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 227 - "ITFollowUps.tsx"
Cohesion: 0.20
Nodes (13): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date() (+5 more)

### Community 236 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 238 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 242 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 247 - "verifyRepairCandidate"
Cohesion: 0.06
Nodes (101): boardOnly(), DraftAdmission, draftRetryAdmission(), ref(), retryable(), unsettledFor(), retryRead(), hasForwardReceipt() (+93 more)

### Community 249 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1821 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `github-delivery.ts`, `requests.ts`, `retained-writer.ts`, `source-review-evidence.ts`, `workKey`, `StageResult`, `digest`, `assertDeliveryMayMutate`, `record-event.ts`, `original-git.ts`, `knowledge.ts`, `publish-pr.ts`, `process.ts`, `resume-arrivals.ts`, `draft-provenance.ts`, `conversations/slack.ts`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `cec.ts`, `assignment-poll.ts`, `service-health.ts`, `OfficeScene.tsx`, `accept-stage-result.ts`, `shared.ts`, `OfficeScene.tsx`, `incidents.ts`, `features/commands.ts`, `enrollment-gate.ts`, `marker-correction.ts`, `github/issue-publication.ts`, `worker-runtime.ts`, `readable-jira-comment.ts`, `restart-writer.ts`, `currentAssignment`, `StateParts`, `lesson-selection.ts`, `daily-cto.ts`, `azure.ts`, `release-marker-stop.ts`, `delivery-retry.ts`, `indeterminate`, `Refused`, `run-retrospective.ts`, `apply.ts`, `.save`, `conversations/conversations.ts`, `record-trigger.ts`, `sign-in-unpark.ts`, `fact-bounds.ts`, `contracts/stale-state.ts`, `dependency-bots/adopt.ts`, `write-boundary.ts`, `trial-comment.ts`, `scheduled-work.ts`, `jira-time.ts`, `scheduler.ts`, `owned-artifact.ts`, `qa/assignment.ts`, `EffectIntent`, `reader-attempts.ts`, `cec/issue-publication.ts`, `.emit`, `Feature`, `time-scope.ts`, `MaintenanceRun`, `pr-observation-graphql.ts`, `route-activation.ts`, `investigations/ledger.ts`, `provider-observation.ts`, `cost-ledger.ts`, `superseded-base/assess.ts`, `quota-governor.ts`, `observe-github-merges.ts`, `engine.ts`, `session-bridge.ts`, `offices.ts`, `weekly-rollup.ts`, `OfficeSnapshot`, `identity-runtime.ts`, `follow-production.ts`, `poll-timings.ts`, `rate-limit-samples.ts`, `technical-review/completion.ts`, `goal-reviews.ts`, `controller-runtime.ts`, `jira-attempts.ts`, `admit-improvement.ts`, `maintenance/maintenance.ts`, `decide-review.ts`, `accessibility-sources.ts`, `time-ledger.ts`, `ref_node_sqlite`, `.getEffect`, `jiraBinding`, `agents.ts`, `outbox.ts`, `assignments.ts`, `intent.ts`, `release-unpark.ts`, `record-push.ts`, `office/config.ts`, `FeatureWorkflow`, `closeout-recovery.ts`, `TicketJob`, `ITFollowUps.tsx`, `judge-resumes.ts`, `verifyRepairCandidate`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.027956330986634016 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `offices.ts`, `Library.tsx`, `index.tsx`, `cx`, `Goals.tsx`, `plans.cjs`, `process.ts`, `resume-arrivals.ts`, `work.ts`, `projects.ts`, `conversations/slack.ts`, `ticket-stage-runner.ts`, `technical-review/completion.ts`, `Outbox.tsx`, `Store`, `assignment-poll.ts`, `service-health.ts`, `shared.ts`, `OfficeScene.tsx`, `incidents.ts`, `App.tsx`, `restart-writer.ts`, `currentAssignment`, `azure.ts`, `useOfficePreferences.ts`, `apply.ts`, `stopped-record.ts`, `outbox.ts`, `record-trigger.ts`, `queue-progress.ts`, `fact-bounds.ts`, `contracts/stale-state.ts`, `history-archive.ts`, `PeoplePanel.tsx`, `TelemetryPanel.tsx`, `scheduled-work.ts`, `saved-state.ts`, `Feature`, `judge-resumes.ts`, `MaintenanceRun`, `investigations/ledger.ts`, `quota-governor.ts`, `engine.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `requests.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05539691604797259 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `github-delivery.ts`, `requests.ts`, `source-review-evidence.ts`, `workKey`, `identity-runtime.ts`, `StageResult`, `original-git.ts`, `publish-pr.ts`, `process.ts`, `draft-provenance.ts`, `poll-timings.ts`, `superseded-wiki-pr.ts`, `ticket-stage-runner.ts`, `rate-limit-samples.ts`, `controller-runtime.ts`, `Store`, `assignment-poll.ts`, `admit-improvement.ts`, `jira-attempts.ts`, `service-health.ts`, `accept-stage-result.ts`, `shared.ts`, `maintenance/maintenance.ts`, `call-scope.ts`, `features/commands.ts`, `deploy-command.ts`, `marker-correction.ts`, `github/issue-publication.ts`, `worker-runtime.ts`, `readable-jira-comment.ts`, `restart-writer.ts`, `currentAssignment`, `accessibility-sources.ts`, `daily-cto.ts`, `sandbox-qualification.ts`, `azure.ts`, `SourceScanArchive`, `time-ledger.ts`, `.getEffect`, `jiraBinding`, `deploy-plan.ts`, `agents.ts`, `.save`, `outbox.ts`, `source-observation.ts`, `assignments.ts`, `intent.ts`, `dependency-bots/adopt.ts`, `record-push.ts`, `launch-controller.ts`, `office/config.ts`, `FeatureWorkflow`, `closeout-recovery.ts`, `cost-ledger.ts`, `jira-time.ts`, `TicketJob`, `cec/issue-publication.ts`, `.emit`, `deploy.ts`, `Feature`, `provider-observation.ts`, `verifyRepairCandidate`, `quota-governor.ts`, `engine.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `Library.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09506531204644413 - nodes in this community are weakly interconnected._