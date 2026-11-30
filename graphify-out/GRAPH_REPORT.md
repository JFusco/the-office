# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1535 files · ~731,586 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9330 nodes · 38640 edges · 233 communities (222 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1211 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03036667`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- Refused
- cec.ts
- .transaction
- cx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- process.ts
- TelemetryPanel.tsx
- OfficeSnapshot
- route-activation.ts
- workKey
- PeoplePanel.tsx
- superseded-wiki-pr.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- Store
- github-delivery.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- conversations/slack.ts
- ref_node_crypto
- sandbox-qualification.ts
- currentAssignment
- assertDeliveryMayMutate
- publish-pr.ts
- incidents/routes.ts
- cases.ts
- index.tsx
- builder-recipe.ts
- judge-resumes.ts
- serve-graph.cjs
- interrupted-work-recovery.ts
- routing.cjs
- entry.ts
- activation-recovery.ts
- unsent-draft/resume.ts
- time-scope.ts
- requests.ts
- .getEffect
- metadata-context.ts
- harness-baseline.ts
- quota-governor.ts
- assignment-poll.ts
- index.ts
- pass.ts
- features.ts
- remove-candidate.ts
- rate-limit-samples.ts
- trial-comment.ts
- outbox.ts
- projects.ts
- launcher-run.ts
- scheduler.ts
- backup-stores.ts
- incidents.ts
- cost-ledger.ts
- work.ts
- pilot-delivery.ts
- ticket-stage-runner.ts
- run-model.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- run.ts
- resume-arrivals.ts
- DrawerTopic.tsx
- OfficeScene.tsx
- sanitize
- session-context-file.ts
- ref_zod
- session-scope.ts
- service-health.ts
- sanitizeObject
- redactEvidence
- commit-object.ts
- ref_node_sqlite
- session-bridge.ts
- worker-sandbox-run.ts
- offices.ts
- it-specialist.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- apk-package.ts
- runner-root.ts
- ref_node_child_process
- effects.ts
- reader-profiles.ts
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- cec/issue-publication.ts
- .emit
- archive-plan.cjs
- call-outcome.ts
- telemetry/report.ts
- blocker-followups.ts
- on-merge-sync.cjs
- identity-runtime.ts
- extract-worker.mjs
- controller-runtime.ts
- Ticket
- builder_init.py
- pr-observation-graphql.ts
- assignments.ts
- App.tsx
- contracts/stale-state.ts
- follow-production.ts
- slack-supersession.ts
- follow-up-alerts.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- packet-image.ts
- MachineRun
- notifications.ts
- TicketTimeline.tsx
- write-boundary.ts
- call-scope.ts
- halt-report.ts
- investigations/ledger.ts
- office-client.ts
- state-parts.ts
- goal-reviews.ts
- worker-runtime.ts
- retrospective-subject.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- reconcileGitHubWrite
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- contracts/overseer.ts
- run-accounting.ts
- inspect-closed-plan.ts
- artifact
- carried-checks.ts
- common.cjs
- resume-control.ts
- pre-push-boundary.ts
- checkpoint-completion.ts
- recorded-gh-command.ts
- owner-merged-stopped.ts
- knowledge/routes.ts
- office-authors.ts
- routing.js
- restart-writer.ts
- push-credentials.ts
- readback-evidence.ts
- original-git.ts
- ref_node_path
- vm-service.ts
- launch.mjs
- provider-files.ts
- build-overseer-launcher.mjs
- session-coverage.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- command-registry.ts
- reader_result.py
- DataPack
- image-scan.ts
- corroborate.ts
- digest
- hashlib
- app-config.ts
- fault
- overseer/commands.ts
- http/context.ts
- release-marker-refusal.ts
- time-ledger.ts
- ref_node_util
- deploy.ts
- cpio_newc
- stages/stale-state.ts
- incident-command.ts
- agents.ts
- inventoryFault
- StateParts
- shared.ts
- Foundation
- knowledge.ts
- accessibility-sources.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- session-snapshot-cleanup.ts
- admit-improvement.ts
- deployment-fence.ts
- timed-statements.ts
- accepted.ts
- indeterminate
- refusal-capture.ts
- agreement.ts
- packed-consumer-pnpm.ts
- OfficeConfigView.tsx
- derive_material
- owner-step-items.ts
- useOfficePreferences.ts
- credential-spans.ts
- kernel-image.ts
- validate_wiki_pr_body.cjs
- metadata-park-words.ts
- guest-verdict.ts
- saved-state.ts
- conversation-recovery.ts
- fact-bounds.ts
- cli.ts
- SoundPlayer
- unblock-brief.ts
- restoreInPlace
- live-reach.ts
- wait-idle.ts
- graphql-answer.ts
- project-graphql.ts
- ServiceHealthPanel.tsx
- JiraWorklogTransport
- evidenceText

## God Nodes (most connected - your core abstractions)
1. `Store` - 535 edges
2. `TicketJob` - 282 edges
3. `digest()` - 197 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 153 edges
6. `holdReason()` - 153 edges
7. `artifact()` - 125 edges
8. `OfficeSnapshot` - 125 edges
9. `currentAssignment()` - 121 edges
10. `StageResult` - 120 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (233 total, 11 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (81): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+73 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "cec.ts"
Cohesion: 0.06
Nodes (62): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), movedHeadNote() (+54 more)

### Community 3 - ".transaction"
Cohesion: 0.06
Nodes (70): approveFeature(), createFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt() (+62 more)

### Community 4 - "cx"
Cohesion: 0.06
Nodes (118): KnowledgeState, OfficeProposal, RetrospectiveRecord, WeeklyRollup, SendMessage, Outbox(), SlackDeliveryCard(), FeatureList() (+110 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (60): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+52 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.07
Nodes (59): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+51 more)

### Community 8 - "process.ts"
Cohesion: 0.10
Nodes (32): candidateBranchMoved(), boundGitHubRunner(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+24 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (33): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+25 more)

### Community 10 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (47): knowledgeOutbox(), ChatMarkdown(), Conversation(), send(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+39 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.15
Nodes (29): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+21 more)

### Community 12 - "workKey"
Cohesion: 0.07
Nodes (62): recordJobApproach(), PrerequisitesSchema, continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof() (+54 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+29 more)

### Community 14 - "superseded-wiki-pr.ts"
Cohesion: 0.05
Nodes (116): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+108 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (38): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+30 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (45): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+37 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.11
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), LEARNING_BASELINES, maintainLearning(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+30 more)

### Community 18 - "Store"
Cohesion: 0.04
Nodes (85): MergeNotifications, reconcileNoticeConfirmations(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+77 more)

### Community 19 - "github-delivery.ts"
Cohesion: 0.04
Nodes (130): writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), harnessDelivers(), legacyRecovery(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+122 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.08
Nodes (52): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+44 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (39): DeliveryRetryDecision, deliveryRetryDecision(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly(), draftRetryAdmission(), retryable() (+31 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.07
Nodes (58): twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+50 more)

### Community 24 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (26): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), slackSendPrompt(), comparableSlackText(), labelIsUrl() (+18 more)

### Community 25 - "ref_node_crypto"
Cohesion: 0.10
Nodes (44): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+36 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.06
Nodes (49): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+41 more)

### Community 27 - "currentAssignment"
Cohesion: 0.06
Nodes (66): applyIntakeObservation(), containedFile(), CARD_STATUS_QUERY, acceptStageResult(), acceptConflictRepair(), deliveryNextStage(), pendingPreparationCheck(), unresolvedWorkerFailure() (+58 more)

### Community 28 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (81): ProjectCard, assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+73 more)

### Community 29 - "publish-pr.ts"
Cohesion: 0.16
Nodes (21): createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, admitMarkedPush(), publicationRefs(), pullRequestObservation(), assertCandidate(), Candidate (+13 more)

### Community 30 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (57): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+49 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "index.tsx"
Cohesion: 0.05
Nodes (81): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+73 more)

### Community 33 - "builder-recipe.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 34 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): absent(), IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names() (+39 more)

### Community 35 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 36 - "interrupted-work-recovery.ts"
Cohesion: 0.18
Nodes (13): MessageInput, currentOutbox(), deliveryRetryDecisions(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched() (+5 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 39 - "activation-recovery.ts"
Cohesion: 0.08
Nodes (70): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+62 more)

### Community 40 - "unsent-draft/resume.ts"
Cohesion: 0.24
Nodes (23): ref(), unsettledFor(), admitStaleDraft(), Refresh, checkRefreshClaim(), verifyRefreshStage(), assertRefreshEvidence(), checkRefreshRefs() (+15 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 42 - "requests.ts"
Cohesion: 0.06
Nodes (48): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), boardPreflightCandidate(), CloseoutSupervisionProofRef, Envelope, hash, identity, instant() (+40 more)

### Community 43 - ".getEffect"
Cohesion: 0.08
Nodes (63): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+55 more)

### Community 44 - "metadata-context.ts"
Cohesion: 0.09
Nodes (37): activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), candidateIdentity(), candidateSlug(), createCandidate() (+29 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 46 - "quota-governor.ts"
Cohesion: 0.33
Nodes (7): CORE_RESERVE, PROBE_INTERVAL_MS, QuotaRefusal, RefusalDeadline, quotaRefusal(), retryAfterMs(), ResourceReading

### Community 47 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (102): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), retryCandidateCleanup(), handsOff(), confirmedGone(), goneQuery(), STOPPED (+94 more)

### Community 48 - "index.ts"
Cohesion: 0.09
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+17 more)

### Community 49 - "pass.ts"
Cohesion: 0.09
Nodes (44): FailureEvent, failureLine(), LINE_LIMIT, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+36 more)

### Community 50 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 51 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (22): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+14 more)

### Community 52 - "rate-limit-samples.ts"
Cohesion: 0.15
Nodes (13): WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso(), of(), RateLimitSamples (+5 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.13
Nodes (34): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+26 more)

### Community 54 - "outbox.ts"
Cohesion: 0.12
Nodes (28): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), sameOwnerSteps() (+20 more)

### Community 55 - "projects.ts"
Cohesion: 0.07
Nodes (41): implementationContinuationRoute(), qaPlanRetryRoute(), cecChatPrompt(), ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, slackVerifyPrompt(), canFileGithubIssue() (+33 more)

### Community 56 - "launcher-run.ts"
Cohesion: 0.09
Nodes (34): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+26 more)

### Community 57 - "scheduler.ts"
Cohesion: 0.10
Nodes (21): Clock, operationsSlot(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 58 - "backup-stores.ts"
Cohesion: 0.10
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 59 - "incidents.ts"
Cohesion: 0.05
Nodes (99): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, PacketInput, digest(), fingerprint() (+91 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 61 - "work.ts"
Cohesion: 0.08
Nodes (38): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+30 more)

### Community 62 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (33): dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), approvedDelivery(), bindDelivery() (+25 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (64): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+56 more)

### Community 64 - "run-model.ts"
Cohesion: 0.09
Nodes (36): LedgerOptions, AttributedFailure, InvocationResult, GroupState, RotationEvidence, PassProof, claudeOutcome(), codexOutcome() (+28 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "run.ts"
Cohesion: 0.14
Nodes (22): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+14 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (65): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+57 more)

### Community 69 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (57): createConversationDrafts(), BrainDrawer(), ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose (+49 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (58): withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text(), Avatar() (+50 more)

### Community 71 - "sanitize"
Cohesion: 0.08
Nodes (36): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+28 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 73 - "ref_zod"
Cohesion: 0.08
Nodes (51): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig(), GitHubAppConfig, goalEvidencePath() (+43 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 75 - "service-health.ts"
Cohesion: 0.11
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+17 more)

### Community 76 - "sanitizeObject"
Cohesion: 0.09
Nodes (39): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+31 more)

### Community 77 - "redactEvidence"
Cohesion: 0.08
Nodes (39): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+31 more)

### Community 78 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 79 - "ref_node_sqlite"
Cohesion: 0.18
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, OFFICE_PREFERENCE_DEFAULTS (+2 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "worker-sandbox-run.ts"
Cohesion: 0.10
Nodes (40): timeoutsValid(), workerEnvironment(), checkKind(), checkPolicyDirectories(), checkPolicyInputs(), code(), DENIED_DEVICES, homeOrAbove() (+32 more)

### Community 82 - "offices.ts"
Cohesion: 0.04
Nodes (24): checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), servedOutbox(), QuestionNotifications, noQuotaHold (+16 more)

### Community 83 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), heldFor(), ITContext, followUpPicture(), recoveryWait(), informationalRecovery(), publishITReport(), ownAzureCheck() (+14 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause() (+53 more)

### Community 87 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 88 - "runner-root.ts"
Cohesion: 0.12
Nodes (34): resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), RunnerPaths, runnerPaths(), PIN_ENTRY (+26 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "effects.ts"
Cohesion: 0.11
Nodes (32): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+24 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.13
Nodes (23): ReaderRecipes, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+15 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 93 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 96 - "triage.ts"
Cohesion: 0.09
Nodes (32): budgetRequest(), LaunchFacts, readerPacketEntries(), PacketEntry, collectSecondOpinion(), SecondOpinionRequest, Budgeted, BudgetedUse (+24 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.09
Nodes (19): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+11 more)

### Community 98 - ".emit"
Cohesion: 0.12
Nodes (25): Decision, requestQAPlanRetry(), configureNotices(), NoticeSettings, retryRecipientLookup(), requeueWaitedImplement(), normalizeStatement(), baselineLearning() (+17 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 100 - "call-outcome.ts"
Cohesion: 0.17
Nodes (18): boardReadFailure(), failed(), githubAuthError(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+10 more)

### Community 101 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (42): conversationResolved(), followupRecord(), handoff(), heldForRepair(), reconcileBlockerFollowups(), actionKey(), bindHandoff(), bindings() (+34 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (26): file, project, root, projectData(), controllerEffects(), alive(), option(), realMachine() (+18 more)

### Community 107 - "Ticket"
Cohesion: 0.09
Nodes (36): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+28 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): withGitHubOperation(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 110 - "assignments.ts"
Cohesion: 0.11
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+14 more)

### Community 111 - "App.tsx"
Cohesion: 0.06
Nodes (66): App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase, floorVariants (+58 more)

### Community 112 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (61): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+53 more)

### Community 113 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "follow-up-alerts.ts"
Cohesion: 0.17
Nodes (18): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup() (+10 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.22
Nodes (18): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+10 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (35): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+27 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+26 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.12
Nodes (43): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+35 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "notifications.ts"
Cohesion: 0.15
Nodes (25): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, clamp(), LIMITS (+17 more)

### Community 128 - "TicketTimeline.tsx"
Cohesion: 0.08
Nodes (29): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, CTOReview(), goalState, DailyCTO() (+21 more)

### Community 129 - "write-boundary.ts"
Cohesion: 0.12
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+17 more)

### Community 130 - "call-scope.ts"
Cohesion: 0.12
Nodes (25): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+17 more)

### Community 131 - "halt-report.ts"
Cohesion: 0.08
Nodes (26): FailureReceipt, haltCondition(), RUNNER_PROJECT, forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT (+18 more)

### Community 132 - "investigations/ledger.ts"
Cohesion: 0.18
Nodes (18): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+10 more)

### Community 133 - "office-client.ts"
Cohesion: 0.10
Nodes (28): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, RunnerLimits, officeDataRoot, realMachine(), bodyWithin(), bounded() (+20 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.17
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), WrittenPart, StoreTiming, StoreTimings (+1 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (66): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), INSTALLED, installedLesson(), Bucket (+58 more)

### Community 137 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (22): ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey() (+14 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+33 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+34 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.07
Nodes (64): StageContext, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+56 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 142 - "reconcileGitHubWrite"
Cohesion: 0.14
Nodes (20): GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker() (+12 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "contracts/overseer.ts"
Cohesion: 0.08
Nodes (25): Corroboration, RequirementExample, common, CorrectionCase, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive (+17 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): acceptedCheckpointResult(), knowledgeCitationGuidance, KnowledgeCitationsSchema, captureWorkerKnowledge(), BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact() (+67 more)

### Community 148 - "inspect-closed-plan.ts"
Cohesion: 0.08
Nodes (40): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+32 more)

### Community 149 - "artifact"
Cohesion: 0.07
Nodes (81): savedActivationFailure(), candidateInput(), children, oldAdoptionBasis(), savedAdmissionUnresolved(), SavedCandidateAdmission, savedCandidateAdmission(), assertPostConflictFiles() (+73 more)

### Community 150 - "carried-checks.ts"
Cohesion: 0.17
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, Carried, findingsOwedToRetest() (+12 more)

### Community 151 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 154 - "checkpoint-completion.ts"
Cohesion: 0.18
Nodes (11): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+3 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (20): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+12 more)

### Community 157 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+20 more)

### Community 158 - "office-authors.ts"
Cohesion: 0.16
Nodes (15): githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor(), routeCutover(), routeEntry(), boardAction() (+7 more)

### Community 160 - "restart-writer.ts"
Cohesion: 0.18
Nodes (19): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+11 more)

### Community 161 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 162 - "readback-evidence.ts"
Cohesion: 0.08
Nodes (42): writerRestartPending(), completedPreparation(), ownerMergedWorkFinished(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader (+34 more)

### Community 163 - "original-git.ts"
Cohesion: 0.15
Nodes (20): Classification, Candidate, Owner, Candidate, MarkerObservation, remoteRefs(), Execute, Options (+12 more)

### Community 164 - "ref_node_path"
Cohesion: 0.06
Nodes (40): file, folder, logs, root, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState() (+32 more)

### Community 165 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 170 - "spawn-command.ts"
Cohesion: 0.14
Nodes (21): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+13 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (49): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+41 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "corroborate.ts"
Cohesion: 0.18
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 179 - "digest"
Cohesion: 0.14
Nodes (26): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+18 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "app-config.ts"
Cohesion: 0.27
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "overseer/commands.ts"
Cohesion: 0.08
Nodes (45): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), Condition, count, ForwardingSummary (+37 more)

### Community 184 - "http/context.ts"
Cohesion: 0.18
Nodes (8): ITSpecialist, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 185 - "release-marker-refusal.ts"
Cohesion: 0.41
Nodes (12): hasCommit(), isSha(), shallowBoundaries(), unreadable(), walkCommits(), ancestor(), carriesMarker(), introduced() (+4 more)

### Community 186 - "time-ledger.ts"
Cohesion: 0.14
Nodes (20): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Read, syncing, TimeLedger, missedSinceVerified() (+12 more)

### Community 187 - "ref_node_util"
Cohesion: 0.06
Nodes (88): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+80 more)

### Community 188 - "deploy.ts"
Cohesion: 0.11
Nodes (44): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+36 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "stages/stale-state.ts"
Cohesion: 0.26
Nodes (12): CorroborationRequest, key(), StaleStateProposal, staleStateProposal(), validResult(), Opinion, packetDigest(), readOpinionInput() (+4 more)

### Community 191 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 192 - "agents.ts"
Cohesion: 0.07
Nodes (39): implementationWorkerContext(), RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation(), StageContinuation (+31 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "StateParts"
Cohesion: 0.29
Nodes (3): PartRow, partSize(), StateParts

### Community 195 - "shared.ts"
Cohesion: 0.09
Nodes (26): DraftAdmission, NOT_AT_TARGET, BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), DECISION_KINDS, needsDecision() (+18 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "knowledge.ts"
Cohesion: 0.07
Nodes (36): curateLesson(), Curation, CurationAction, mergeEvidence(), deliveryMetrics(), median(), expireLearningPackets(), packetReferences() (+28 more)

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (20): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+12 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.24
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "admit-improvement.ts"
Cohesion: 0.23
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 203 - "deployment-fence.ts"
Cohesion: 0.23
Nodes (8): assertToken(), Body, DeploymentFence, DeploymentFenceState, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand()

### Community 204 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 205 - "accepted.ts"
Cohesion: 0.11
Nodes (21): LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, CONSOLIDATED (+13 more)

### Community 206 - "indeterminate"
Cohesion: 0.11
Nodes (36): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+28 more)

### Community 207 - "refusal-capture.ts"
Cohesion: 0.30
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 208 - "agreement.ts"
Cohesion: 0.27
Nodes (10): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+2 more)

### Community 210 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 212 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 213 - "useOfficePreferences.ts"
Cohesion: 0.29
Nodes (9): acceptPreferences(), PreferenceCandidate, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences(), useOfficePreferences() (+1 more)

### Community 214 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 215 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 217 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 218 - "guest-verdict.ts"
Cohesion: 0.27
Nodes (9): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), sameFile(), TriageResult (+1 more)

### Community 219 - "saved-state.ts"
Cohesion: 0.38
Nodes (7): readSavedState(), joinParts(), readSaved(), SavedSelection, SavedStateConflict, savedText(), selectSaved()

### Community 220 - "conversation-recovery.ts"
Cohesion: 0.64
Nodes (7): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations()

### Community 221 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 224 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 225 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 226 - "live-reach.ts"
Cohesion: 0.60
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 227 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 228 - "graphql-answer.ts"
Cohesion: 0.70
Nodes (4): GraphqlAnswer, graphqlAnswer(), responseBody(), resourceReading()

### Community 229 - "project-graphql.ts"
Cohesion: 0.08
Nodes (78): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+70 more)

### Community 230 - "ServiceHealthPanel.tsx"
Cohesion: 0.19
Nodes (15): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itRecoveryRequest(), blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView() (+7 more)

### Community 232 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1635 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `cec.ts`, `.transaction`, `process.ts`, `OfficeSnapshot`, `route-activation.ts`, `workKey`, `superseded-wiki-pr.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `github-delivery.ts`, `delivery-retry.ts`, `jira-time.ts`, `conversations/slack.ts`, `ref_node_crypto`, `currentAssignment`, `assertDeliveryMayMutate`, `publish-pr.ts`, `judge-resumes.ts`, `interrupted-work-recovery.ts`, `activation-recovery.ts`, `unsent-draft/resume.ts`, `time-scope.ts`, `requests.ts`, `.getEffect`, `metadata-context.ts`, `assignment-poll.ts`, `remove-candidate.ts`, `trial-comment.ts`, `outbox.ts`, `projects.ts`, `scheduler.ts`, `incidents.ts`, `cost-ledger.ts`, `work.ts`, `pilot-delivery.ts`, `ticket-stage-runner.ts`, `run.ts`, `resume-arrivals.ts`, `sanitize`, `sanitizeObject`, `session-bridge.ts`, `offices.ts`, `it-specialist.ts`, `stopped-record.ts`, `effects.ts`, `cec/issue-publication.ts`, `.emit`, `telemetry/report.ts`, `blocker-followups.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `Ticket`, `pr-observation-graphql.ts`, `assignments.ts`, `contracts/stale-state.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `daily-cto.ts`, `notifications.ts`, `write-boundary.ts`, `investigations/ledger.ts`, `goal-reviews.ts`, `worker-runtime.ts`, `retrospective-subject.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `reconcileGitHubWrite`, `run-accounting.ts`, `inspect-closed-plan.ts`, `artifact`, `checkpoint-completion.ts`, `owner-merged-stopped.ts`, `knowledge/routes.ts`, `office-authors.ts`, `restart-writer.ts`, `push-credentials.ts`, `readback-evidence.ts`, `original-git.ts`, `ref_node_path`, `digest`, `time-ledger.ts`, `ref_node_util`, `deploy.ts`, `agents.ts`, `StateParts`, `shared.ts`, `knowledge.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `accepted.ts`, `indeterminate`, `conversation-recovery.ts`, `project-graphql.ts`, `ServiceHealthPanel.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05434173669467787 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `.transaction`, `worker-runtime.ts`, `provider-observation.ts`, `workKey`, `ticket-evidence.ts`, `reconcileGitHubWrite`, `Store`, `github-delivery.ts`, `inspect-closed-plan.ts`, `jira-time.ts`, `conversations/slack.ts`, `checkpoint-completion.ts`, `currentAssignment`, `publish-pr.ts`, `incidents/routes.ts`, `knowledge/routes.ts`, `restart-writer.ts`, `original-git.ts`, `ref_node_path`, `activation-recovery.ts`, `requests.ts`, `.getEffect`, `metadata-context.ts`, `deploy-plan.ts`, `command-registry.ts`, `assignment-poll.ts`, `index.ts`, `digest`, `remove-candidate.ts`, `rate-limit-samples.ts`, `backup-stores.ts`, `ref_node_util`, `deploy.ts`, `cost-ledger.ts`, `time-ledger.ts`, `ticket-stage-runner.ts`, `agents.ts`, `shared.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `service-health.ts`, `sanitizeObject`, `redactEvidence`, `session-bridge.ts`, `worker-sandbox-run.ts`, `offices.ts`, `effects.ts`, `cec/issue-publication.ts`, `.emit`, `project-graphql.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `Ticket`, `maintenance/maintenance.ts`, `daily-cto.ts`, `deploy-command.ts`, `notifications.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `sanitizeObject()` connect `sanitizeObject` to `state-parts.ts`, `worker-runtime.ts`, `Store`, `run-accounting.ts`, `artifact`, `currentAssignment`, `incidents/routes.ts`, `readback-evidence.ts`, `activation-recovery.ts`, `.getEffect`, `projects.ts`, `incidents.ts`, `ticket-stage-runner.ts`, `agents.ts`, `StateParts`, `run.ts`, `sanitize`, `ref_zod`, `it-specialist.ts`, `telemetry/report.ts`, `daily-cto.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `cec.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056943056943056944 - nodes in this community are weakly interconnected._