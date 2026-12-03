# Graph Report - the-office  (2026-12-03)

## Corpus Check
- 1839 files · ~869,704 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10945 nodes · 48078 edges · 225 communities (213 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1420 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b37de30e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- marker-correction.ts
- activeEffectId
- AssignmentKnowledge.tsx
- verify-retirement.ts
- source-review-evidence.ts
- index.tsx
- artifact
- cx
- board-preflight.ts
- triage.ts
- GitHubDelivery
- cec.ts
- assertDeliveryMayMutate
- incidents/routes.ts
- superseded-wiki-pr.ts
- readable-jira-comment.ts
- publish-pr.ts
- index.ts
- resume-arrivals.ts
- pre-tool-vendor-readback.ts
- github-check-selection.ts
- .emit
- bot-redo/request.ts
- Ticket
- run-directories.ts
- publish-pr.ts
- digest
- codex-handoff.ts
- decide-review.ts
- assignment-poll.ts
- runner-root.ts
- owned-artifact.ts
- service-health.ts
- OfficeScene.tsx
- outbox.ts
- overseer-launch.mjs
- tracking-issue.ts
- goal-reviews.ts
- OfficeScene.tsx
- provider-observation.ts
- OfficeSnapshot
- features.ts
- indeterminate
- deploy.ts
- SourceScanArchive
- retire-backlogged.ts
- worker-runtime.ts
- OfficeProject
- restart-writer.ts
- write-boundary.ts
- timed-statements.ts
- scheduled-captures.ts
- github-delivery.ts
- easternDay
- sandbox-qualification.ts
- original-git.ts
- build-image.ts
- delivery-retry.ts
- draft-provenance.ts
- demand-facts.ts
- Refused
- deploy-plan.ts
- launcher-run.ts
- run-retrospective.ts
- player.ts
- Outbox.tsx
- apply.ts
- .getEffect
- audit.ts
- stopped-record.ts
- record-trigger.ts
- brain-maintenance.ts
- office-authors.ts
- lesson-selection.ts
- contracts/stale-state.ts
- follow-production.ts
- dependency-bots/adopt.ts
- Lesson
- fact-bounds.ts
- maintenance/maintenance.ts
- trial-comment.ts
- shared.ts
- launch.mjs
- PeoplePanel.tsx
- TelemetryPanel.tsx
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- MapView.tsx
- Coordinator
- cases.ts
- telemetry.ts
- builder-recipe.ts
- ref_zod
- preferences-store.ts
- incidents.ts
- project-bindings.ts
- cpio-newc.ts
- Store
- worker-result.ts
- useOfficePreferences.ts
- judge-resumes.ts
- backup-stores.ts
- apk-package.ts
- provider-files.ts
- reader-layout.ts
- call-scope.ts
- time-scope.ts
- currentAssignment
- pr-observation-graphql.ts
- contract.ts
- audit-plan-candidates.cjs
- HistoryBudget
- pr-conversation-comment.ts
- archive-plan.cjs
- investigations/ledger.ts
- sanitize
- cost-ledger.ts
- superseded-base/assess.ts
- github.ts
- LaunchDescription.swift
- observe-github-merges.ts
- capture.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- offices.ts
- operationPaths
- kernel-image.ts
- coordination-pump.ts
- QuestionStepper.tsx
- harness-baseline.ts
- session-context-file.ts
- lesson-issue-ready.ts
- entry.ts
- loop-delay.ts
- DrawerTopic.tsx
- build-guest-launcher.mjs
- local-config.ts
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- scheduler.ts
- poll-timings.ts
- build-guest-launcher.mjs
- vendor-issue.ts
- pre-tool-command-inventory.py
- recorded-gh-command.ts
- featureGate
- parked-card-refusal.ts
- published-target.ts
- controller-runtime.ts
- SoundPlayer
- unblock-brief.ts
- holdReason
- ContextThread
- unit-test-scope.mjs
- recorded-gh-command.ts
- session-context-readers.ts
- ExitCode
- reader_result.py
- sign-in-unpark.ts
- interrupted-work-recovery.ts
- source_document.py
- office-qa-handoff.ts
- highestStableAtLeast
- it-specialist.ts
- reader_result.py
- build-overseer-launcher.mjs
- reconcile-merges.cjs
- inventoryFault
- hashlib
- pr-observation-shape.ts
- packet-image.ts
- pass.ts
- dependencies.ts
- LessonsPanel.tsx
- refresh-issue-state.cjs
- Foundation
- kernel_image.py
- EffectIntent
- reader-recipes.ts
- Foundation
- cpio_newc
- qa/assignment.ts
- reconcileGitHubWrite
- repoRoot
- cpio_newc
- knowledge.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- pre-push-boundary.ts
- assignments.ts
- credential-spans.ts
- extract-worker.mjs
- telemetry/report.ts
- readBoundedBytesNoFollowSync
- admit-improvement.ts
- reuse-quality.mjs
- DeviceSlice
- routing.js
- slack-supersession.ts
- qa-case-attestation.ts
- covered-alert/observe.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- deploy-command.ts
- original-cache.ts
- wait-idle.ts
- spawn-command.ts
- diagnostic-snapshot.ts
- cli.ts
- agents.ts
- restoreInPlace
- accessibility-sources.ts
- CommandRegistry
- session-snapshot-cleanup.ts
- validate_wiki_pr_body.cjs
- session-coverage.ts
- acl_record

## God Nodes (most connected - your core abstractions)
1. `Store` - 678 edges
2. `TicketJob` - 435 edges
3. `digest()` - 367 edges
4. `GitHubDelivery` - 223 edges
5. `currentAssignment()` - 206 edges
6. `holdReason()` - 186 edges
7. `command()` - 182 edges
8. `artifact()` - 150 edges
9. `workKey()` - 143 edges
10. `StageResult` - 140 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts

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

## Communities (225 total, 12 thin omitted)

### Community 0 - "marker-correction.ts"
Cohesion: 0.07
Nodes (59): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+51 more)

### Community 1 - "activeEffectId"
Cohesion: 0.07
Nodes (91): recheckBasePreflight(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, laneName(), MOVABLE (+83 more)

### Community 2 - "AssignmentKnowledge.tsx"
Cohesion: 0.14
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 3 - "verify-retirement.ts"
Cohesion: 0.07
Nodes (39): assessmentDomain, assessmentSubject(), hash, payload, row, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback() (+31 more)

### Community 4 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (71): assertActionableFinding(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, captureRecipient(), maximumSealedCapture (+63 more)

### Community 5 - "index.tsx"
Cohesion: 0.05
Nodes (100): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+92 more)

### Community 6 - "artifact"
Cohesion: 0.05
Nodes (108): containedFile(), StoppedWriter, assertDraftClaimHistory(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation() (+100 more)

### Community 7 - "cx"
Cohesion: 0.09
Nodes (85): Outbox(), FeatureList(), blockedSummary(), ServiceHealthPanel(), labels, ServiceHealthRow(), goalKey(), GoalList() (+77 more)

### Community 8 - "board-preflight.ts"
Cohesion: 0.11
Nodes (52): restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), revisionTime(), assertBoardAdmissionBinding(), assertBoardAdmissionClaim() (+44 more)

### Community 9 - "triage.ts"
Cohesion: 0.03
Nodes (104): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+96 more)

### Community 10 - "GitHubDelivery"
Cohesion: 0.04
Nodes (96): installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork(), Check, harnessChecks() (+88 more)

### Community 11 - "cec.ts"
Cohesion: 0.06
Nodes (50): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecPrompt() (+42 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.08
Nodes (72): ProjectCard, coveredSubjects(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+64 more)

### Community 13 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (57): DISMISSAL_CITATIONS, DismissalRequest, dismissalRequest(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+49 more)

### Community 14 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 15 - "readable-jira-comment.ts"
Cohesion: 0.15
Nodes (21): CommentPage, commentReadback(), devUpdate(), HEADLINE, OUTCOME, qaComment(), remote(), STAGE (+13 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.05
Nodes (97): runHarnessStage(), comparePatchHistory(), matchesPatchTarget(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory (+89 more)

### Community 17 - "index.ts"
Cohesion: 0.11
Nodes (19): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+11 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (92): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), sourceVersions(), credentialSpans(), ordered(), AWS_KEY_ID (+84 more)

### Community 19 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (44): file, folder, logs, root, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+36 more)

### Community 20 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (70): mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+62 more)

### Community 21 - ".emit"
Cohesion: 0.06
Nodes (62): decideImplementation(), continueUnsealedQA(), entry(), requestQAPlanRetry(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput() (+54 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (80): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, MISSING_NATIVE_LINK, AdoptionBinding (+72 more)

### Community 23 - "Ticket"
Cohesion: 0.05
Nodes (86): attemptKnowledge(), candidateBranchMoved(), carriedNotRepeated(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, changeScopeNote() (+78 more)

### Community 24 - "run-directories.ts"
Cohesion: 0.06
Nodes (76): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, launchDescription() (+68 more)

### Community 25 - "publish-pr.ts"
Cohesion: 0.11
Nodes (43): deliveryHumanHeld(), retryRead(), forwardUpdate(), hasForwardReceipt(), pushArguments(), createdContentSha256(), assertFreshReviewReadAllowed(), draftProvenanceRead() (+35 more)

### Community 26 - "digest"
Cohesion: 0.05
Nodes (89): DeliveryAuthorityInput, accounting, DeliverySubject, nonDelivery, originalReads, publicationRuntimeHash(), adoptAttributedWriter(), Ownership (+81 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (94): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+86 more)

### Community 28 - "decide-review.ts"
Cohesion: 0.07
Nodes (70): admitTechnicalReviewPark(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), byteDigest() (+62 more)

### Community 29 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (62): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext (+54 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.05
Nodes (82): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK (+74 more)

### Community 31 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (48): read(), verifyHistoricalCandidate(), historicalRefusal(), nativeSnapshot(), invocationSource(), sections, acceptedCheckpointResult(), ROOT (+40 more)

### Community 32 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+17 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.11
Nodes (55): requestDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+47 more)

### Community 34 - "outbox.ts"
Cohesion: 0.09
Nodes (36): MessageInput, metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), WriterReads, OwnerStepItem (+28 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (38): AlertContext, observeCoveredAlert(), fixedPrewriter(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+30 more)

### Community 37 - "goal-reviews.ts"
Cohesion: 0.09
Nodes (29): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob (+21 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text(), Avatar() (+51 more)

### Community 39 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 40 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (94): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+86 more)

### Community 41 - "features.ts"
Cohesion: 0.04
Nodes (134): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion() (+126 more)

### Community 42 - "indeterminate"
Cohesion: 0.05
Nodes (85): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+77 more)

### Community 43 - "deploy.ts"
Cohesion: 0.14
Nodes (38): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+30 more)

### Community 44 - "SourceScanArchive"
Cohesion: 0.18
Nodes (7): sourceReview(), CaptureRecipient, ArchiveBinding, ScanOrigin, prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 45 - "retire-backlogged.ts"
Cohesion: 0.23
Nodes (10): initialBacklog(), initialManualStart(), ProjectProgress, assertMayMutate(), needsReconciliation(), retireBacklogged(), STOPPED, draftPushEffectId() (+2 more)

### Community 46 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (59): savedStageCompletion(), pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentSubject(), LessonSelection, catalogLine(), assertBriefingScope(), contextPacket() (+51 more)

### Community 47 - "OfficeProject"
Cohesion: 0.09
Nodes (43): jiraRecord(), unpack(), statusHeld(), metadataDigest(), verifiedTransition(), verifyAlreadyAtStatus(), assetDownloader(), attachmentKind() (+35 more)

### Community 48 - "restart-writer.ts"
Cohesion: 0.12
Nodes (30): latestWriterRun(), NOT_RETRYABLE, stoppedWriterRun(), WriterRestartCandidate, writerRestarted(), writerRestartPending(), protectedAlertOriginal(), recognized (+22 more)

### Community 49 - "write-boundary.ts"
Cohesion: 0.05
Nodes (52): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+44 more)

### Community 50 - "timed-statements.ts"
Cohesion: 0.23
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (58): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+50 more)

### Community 52 - "github-delivery.ts"
Cohesion: 0.03
Nodes (136): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), findingsBlock() (+128 more)

### Community 53 - "easternDay"
Cohesion: 0.10
Nodes (19): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+11 more)

### Community 54 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (106): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+98 more)

### Community 55 - "original-git.ts"
Cohesion: 0.08
Nodes (85): unsettledFor(), adoptedQuotaWriter(), incompleteDeliveryWriters(), assertExistingPublication(), ExistingPublicationConflict, remoteRefs(), Execute, localGitRunner() (+77 more)

### Community 56 - "build-image.ts"
Cohesion: 0.08
Nodes (40): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+32 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (66): ATTEMPT_DELAYS_MS, nextAttemptAt(), basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+58 more)

### Community 58 - "draft-provenance.ts"
Cohesion: 0.12
Nodes (26): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+18 more)

### Community 59 - "demand-facts.ts"
Cohesion: 0.15
Nodes (17): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+9 more)

### Community 60 - "Refused"
Cohesion: 0.07
Nodes (69): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+61 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 62 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): LaunchDescription, attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (54): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+46 more)

### Community 64 - "player.ts"
Cohesion: 0.15
Nodes (8): releaseSoundEvents, themeColor, bindSoundInteractions(), navigationRow(), officeSound, recordings, Sound, switches

### Community 65 - "Outbox.tsx"
Cohesion: 0.07
Nodes (39): knowledgeOutbox(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+31 more)

### Community 66 - "apply.ts"
Cohesion: 0.14
Nodes (25): command, endCacheInvestigation(), check(), previous(), currentCacheDisposition(), approvedDecision(), cache, CacheDecision (+17 more)

### Community 67 - ".getEffect"
Cohesion: 0.07
Nodes (71): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+63 more)

### Community 68 - "audit.ts"
Cohesion: 0.09
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+34 more)

### Community 69 - "stopped-record.ts"
Cohesion: 0.08
Nodes (56): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+48 more)

### Community 70 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 71 - "brain-maintenance.ts"
Cohesion: 0.14
Nodes (18): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 72 - "office-authors.ts"
Cohesion: 0.07
Nodes (62): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+54 more)

### Community 73 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (20): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE, MAX_LESSONS, normalPath() (+12 more)

### Community 74 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (60): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+52 more)

### Community 75 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 76 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (44): appendPage(), closingIssues(), adoptDependabot(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls(), refusal() (+36 more)

### Community 77 - "Lesson"
Cohesion: 0.14
Nodes (12): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+4 more)

### Community 78 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 79 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (37): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+29 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 81 - "shared.ts"
Cohesion: 0.04
Nodes (105): readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver() (+97 more)

### Community 82 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 83 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 84 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 85 - "builder_init.py"
Cohesion: 0.10
Nodes (18): build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main(), _pem(), record_failure() (+10 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.05
Nodes (68): freshOwnershipRead(), conversationResolved(), vendorReadbackConversationHistory(), deliverySlot(), verifiedCloseoutCleanupRequest(), CurrentOwnership, Ownership, ownershipContext (+60 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.06
Nodes (59): twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+51 more)

### Community 88 - "reader_init.py"
Cohesion: 0.08
Nodes (17): main(), _octal(), packet_header(), packet_members(), provider_from_cmdline(), publish(), reader_command(), reader_environment() (+9 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "MapView.tsx"
Cohesion: 0.04
Nodes (78): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+70 more)

### Community 91 - "Coordinator"
Cohesion: 0.07
Nodes (14): reconcileNoticeConfirmations(), dependencyCompletionKey(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations(), dailyCheckpointRoute(), Project (+6 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "telemetry.ts"
Cohesion: 0.06
Nodes (46): attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, createdAt(), dayDirs() (+38 more)

### Community 94 - "builder-recipe.ts"
Cohesion: 0.10
Nodes (32): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack (+24 more)

### Community 95 - "ref_zod"
Cohesion: 0.17
Nodes (14): CheckpointEligibility, BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), nativeChecks (+6 more)

### Community 96 - "preferences-store.ts"
Cohesion: 0.21
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 97 - "incidents.ts"
Cohesion: 0.04
Nodes (115): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, citationFault(), CitationSchema, ClaimedRange (+107 more)

### Community 98 - "project-bindings.ts"
Cohesion: 0.08
Nodes (41): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+33 more)

### Community 99 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 100 - "Store"
Cohesion: 0.03
Nodes (109): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+101 more)

### Community 101 - "worker-result.ts"
Cohesion: 0.16
Nodes (23): guidanceExcerpt(), digest(), officeKnowledgeSnapshot(), lessonForProject(), lessonText(), recordAcceptedKnowledge(), sameSubject(), knowledgeCitation() (+15 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.26
Nodes (10): acceptPreferences(), PreferenceCandidate, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences(), useOfficePreferences() (+2 more)

### Community 103 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (84): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+76 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.10
Nodes (34): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+26 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.20
Nodes (13): archiveExecutable(), Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders() (+5 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 108 - "call-scope.ts"
Cohesion: 0.05
Nodes (65): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+57 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.09
Nodes (45): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+37 more)

### Community 110 - "currentAssignment"
Cohesion: 0.06
Nodes (68): assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryIntakeBlocker(), gateRegisteredDelivery(), resolveDeliveryWork(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION (+60 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.12
Nodes (31): responseBody(), ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages (+23 more)

### Community 112 - "contract.ts"
Cohesion: 0.24
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 114 - "HistoryBudget"
Cohesion: 0.33
Nodes (3): HistoryBudget, closure(), comment()

### Community 115 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 117 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (45): ctoInputIdentityMatches(), ctoInputRecovered(), failureOutranks(), OUTRANKS, acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates() (+37 more)

### Community 118 - "sanitize"
Cohesion: 0.06
Nodes (50): assertConversationReadback(), Conversations, GoalChangeSchema, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpIT() (+42 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 120 - "superseded-base/assess.ts"
Cohesion: 0.07
Nodes (43): deliveryAdmission(), publicationClosingQuery, publishedClosingIssues(), validCardRead(), protectedOriginalClaim(), accountRead(), publicationHasNativeLink(), publicationReadArgs() (+35 more)

### Community 121 - "github.ts"
Cohesion: 0.10
Nodes (26): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, backgroundHold(), CORE_RESERVE (+18 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.16
Nodes (31): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+23 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.08
Nodes (38): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+30 more)

### Community 124 - "capture.ts"
Cohesion: 0.11
Nodes (28): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+20 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 128 - "offices.ts"
Cohesion: 0.03
Nodes (62): project, [projectId, jobId, ...extra], [id, job, ...extra], project, implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox() (+54 more)

### Community 129 - "operationPaths"
Cohesion: 0.19
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, operationPaths() (+6 more)

### Community 130 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 131 - "coordination-pump.ts"
Cohesion: 0.13
Nodes (37): MergeNotifications, pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+29 more)

### Community 132 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "lesson-issue-ready.ts"
Cohesion: 0.38
Nodes (8): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), settle(), tryReadyLessonIssue(), Wait

### Community 136 - "entry.ts"
Cohesion: 0.10
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 137 - "loop-delay.ts"
Cohesion: 0.25
Nodes (5): DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 138 - "DrawerTopic.tsx"
Cohesion: 0.16
Nodes (23): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry (+15 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.13
Nodes (21): codexSessionContext(), readRollout, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED, threadedContextReader(), ContextProject (+13 more)

### Community 140 - "local-config.ts"
Cohesion: 0.06
Nodes (64): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors() (+56 more)

### Community 141 - "plans.cjs"
Cohesion: 0.17
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (22): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+14 more)

### Community 145 - "routing.cjs"
Cohesion: 0.13
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 146 - "scheduler.ts"
Cohesion: 0.08
Nodes (23): Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, OfficeCapacity, fifo(), ScheduledWork (+15 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "vendor-issue.ts"
Cohesion: 0.17
Nodes (20): closingPull(), assignProducedIssue(), ProducedIssue, candidateOwner(), SETTLED, cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+12 more)

### Community 150 - "pre-tool-command-inventory.py"
Cohesion: 0.22
Nodes (10): direct_commands(), inspect(), literal_shape(), parse_heredoc(), Refusal, require(), returned_comments(), Scope (+2 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.10
Nodes (14): DataPack, newc_index(), part_from_cmdline(), run(), list_disks(), prepare(), read_device(), resolve_disks() (+6 more)

### Community 152 - "featureGate"
Cohesion: 0.44
Nodes (11): dispatchNightly(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+3 more)

### Community 153 - "parked-card-refusal.ts"
Cohesion: 0.67
Nodes (5): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), requeueParkedCardRefusals()

### Community 154 - "published-target.ts"
Cohesion: 0.23
Nodes (12): FreshTargetEpisode, FreshTargetInput, FreshTargetStep, FailedCandidateReceipt, PublishedTargetEpisode, PublishedTargetInput, PublishedTargetObservation, RefreshArtifact (+4 more)

### Community 155 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+20 more)

### Community 157 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 158 - "holdReason"
Cohesion: 0.05
Nodes (117): interruptedImplementation(), closeoutReceipt(), checksFailed(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+109 more)

### Community 160 - "unit-test-scope.mjs"
Cohesion: 0.80
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-context-readers.ts"
Cohesion: 0.24
Nodes (11): claudeSessionContext(), readTranscript, Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders() (+3 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.13
Nodes (10): capture(), collect(), claude_verdict(), codex_verdict(), envelope(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (35): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+27 more)

### Community 166 - "interrupted-work-recovery.ts"
Cohesion: 0.23
Nodes (10): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeAuthorized(), goalNoticeNeverDispatched(), maintenanceNoticeAuthorized(), maintenanceNoticeNeverDispatched() (+2 more)

### Community 168 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 169 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 170 - "it-specialist.ts"
Cohesion: 0.13
Nodes (23): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+15 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 176 - "hashlib"
Cohesion: 0.17
Nodes (4): apg_page_url(), describe(), index_links(), sha()

### Community 177 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (21): withGitHubOperation(), githubPRDescription(), closingDirectives(), enumValue(), fail(), graphqlPR(), mapped(), member() (+13 more)

### Community 178 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 179 - "pass.ts"
Cohesion: 0.03
Nodes (98): Digest, Evidence, FailureAnswer, failureDigest(), FailureEvent, failureLine(), FailureReceipt, HaltAnswer (+90 more)

### Community 180 - "dependencies.ts"
Cohesion: 0.11
Nodes (37): currentOutbox(), deliveryRetryDecisions(), restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), stoppedWriter(), WRITER_STAGES, writerRestartCandidate() (+29 more)

### Community 182 - "LessonsPanel.tsx"
Cohesion: 0.09
Nodes (40): OfficeProposal, RetrospectiveRecord, WeeklyRollup, followUp(), BlockerFollowups(), evidenceText(), field(), jsonString() (+32 more)

### Community 183 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.24
Nodes (4): build_kernel(), _gunzip(), kernel_image(), KernelImageError

### Community 188 - "EffectIntent"
Cohesion: 0.09
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 189 - "reader-recipes.ts"
Cohesion: 0.23
Nodes (12): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), claudePieces() (+4 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.24
Nodes (7): build_initrd(), cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "qa/assignment.ts"
Cohesion: 0.14
Nodes (24): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+16 more)

### Community 193 - "reconcileGitHubWrite"
Cohesion: 0.14
Nodes (20): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+12 more)

### Community 194 - "repoRoot"
Cohesion: 0.13
Nodes (18): fs, main(), parse(), path, repoRoot(), substantive(), main(), path (+10 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 197 - "knowledge.ts"
Cohesion: 0.08
Nodes (36): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RollupResult (+28 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 200 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 201 - "assignments.ts"
Cohesion: 0.08
Nodes (26): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+18 more)

### Community 202 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 203 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 206 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 208 - "readBoundedBytesNoFollowSync"
Cohesion: 0.22
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, readWorkflowBinary(), supportedGh, config(), ghLaunchProfile(), verify() (+5 more)

### Community 210 - "admit-improvement.ts"
Cohesion: 0.14
Nodes (23): writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey() (+15 more)

### Community 211 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 217 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (72): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile (+64 more)

### Community 221 - "deploy-command.ts"
Cohesion: 0.09
Nodes (45): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+37 more)

### Community 222 - "original-cache.ts"
Cohesion: 0.33
Nodes (8): attemptArchive(), Original, logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 226 - "spawn-command.ts"
Cohesion: 0.14
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitFailure(), inactivityWatch(), probeProcessGroup() (+10 more)

### Community 228 - "diagnostic-snapshot.ts"
Cohesion: 0.18
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), itAgent(), itDiagnostics() (+9 more)

### Community 230 - "agents.ts"
Cohesion: 0.04
Nodes (63): implementationWorkerContext(), RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation(), StageContinuation (+55 more)

### Community 231 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 234 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (22): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+14 more)

### Community 238 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 240 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 245 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1905 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `marker-correction.ts`, `activeEffectId`, `verify-retirement.ts`, `source-review-evidence.ts`, `artifact`, `board-preflight.ts`, `GitHubDelivery`, `cec.ts`, `assertDeliveryMayMutate`, `superseded-wiki-pr.ts`, `readable-jira-comment.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `pre-tool-vendor-readback.ts`, `github-check-selection.ts`, `.emit`, `bot-redo/request.ts`, `Ticket`, `publish-pr.ts`, `digest`, `decide-review.ts`, `assignment-poll.ts`, `owned-artifact.ts`, `OfficeScene.tsx`, `outbox.ts`, `tracking-issue.ts`, `goal-reviews.ts`, `provider-observation.ts`, `OfficeSnapshot`, `features.ts`, `indeterminate`, `retire-backlogged.ts`, `worker-runtime.ts`, `OfficeProject`, `restart-writer.ts`, `write-boundary.ts`, `github-delivery.ts`, `easternDay`, `original-git.ts`, `delivery-retry.ts`, `draft-provenance.ts`, `demand-facts.ts`, `Refused`, `run-retrospective.ts`, `apply.ts`, `.getEffect`, `record-trigger.ts`, `brain-maintenance.ts`, `office-authors.ts`, `lesson-selection.ts`, `contracts/stale-state.ts`, `follow-production.ts`, `dependency-bots/adopt.ts`, `maintenance/maintenance.ts`, `trial-comment.ts`, `shared.ts`, `scheduled-work.ts`, `jira-time.ts`, `ref_zod`, `incidents.ts`, `project-bindings.ts`, `worker-result.ts`, `judge-resumes.ts`, `time-scope.ts`, `currentAssignment`, `pr-observation-graphql.ts`, `pr-conversation-comment.ts`, `investigations/ledger.ts`, `sanitize`, `cost-ledger.ts`, `superseded-base/assess.ts`, `github.ts`, `observe-github-merges.ts`, `capture.ts`, `session-bridge.ts`, `offices.ts`, `coordination-pump.ts`, `lesson-issue-ready.ts`, `scheduler.ts`, `vendor-issue.ts`, `featureGate`, `parked-card-refusal.ts`, `controller-runtime.ts`, `holdReason`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `it-specialist.ts`, `dependencies.ts`, `EffectIntent`, `reconcileGitHubWrite`, `knowledge.ts`, `assignments.ts`, `telemetry/report.ts`, `admit-improvement.ts`, `covered-alert/observe.ts`, `diagnostic-snapshot.ts`, `agents.ts`, `accessibility-sources.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `marker-correction.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0747871158830063 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `offices.ts`, `activeEffectId`, `source-review-evidence.ts`, `lesson-issue-ready.ts`, `GitHubDelivery`, `incidents/routes.ts`, `readable-jira-comment.ts`, `publish-pr.ts`, `index.ts`, `resume-arrivals.ts`, `pre-tool-vendor-readback.ts`, `vendor-issue.ts`, `.emit`, `Ticket`, `publish-pr.ts`, `digest`, `controller-runtime.ts`, `holdReason`, `owned-artifact.ts`, `service-health.ts`, `OfficeScene.tsx`, `provider-observation.ts`, `features.ts`, `retire-backlogged.ts`, `worker-runtime.ts`, `OfficeProject`, `dependencies.ts`, `github-delivery.ts`, `easternDay`, `original-git.ts`, `sandbox-qualification.ts`, `EffectIntent`, `deploy-plan.ts`, `.getEffect`, `brain-maintenance.ts`, `assignments.ts`, `maintenance/maintenance.ts`, `shared.ts`, `admit-improvement.ts`, `jira-time.ts`, `deploy-command.ts`, `ref_zod`, `project-bindings.ts`, `agents.ts`, `judge-resumes.ts`, `accessibility-sources.ts`, `CommandRegistry`, `call-scope.ts`, `time-scope.ts`, `currentAssignment`, `pr-conversation-comment.ts`, `cost-ledger.ts`, `superseded-base/assess.ts`, `github.ts`, `observe-github-merges.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.06836645419322585 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `marker-correction.ts`, `activeEffectId`, `verify-retirement.ts`, `coordination-pump.ts`, `index.tsx`, `artifact`, `cx`, `board-preflight.ts`, `GitHubDelivery`, `assertDeliveryMayMutate`, `superseded-wiki-pr.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `scheduler.ts`, `github-check-selection.ts`, `bot-redo/request.ts`, `Ticket`, `parked-card-refusal.ts`, `digest`, `publish-pr.ts`, `decide-review.ts`, `assignment-poll.ts`, `holdReason`, `owned-artifact.ts`, `outbox.ts`, `tracking-issue.ts`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `OfficeSnapshot`, `indeterminate`, `it-specialist.ts`, `retire-backlogged.ts`, `worker-runtime.ts`, `restart-writer.ts`, `dependencies.ts`, `github-delivery.ts`, `original-git.ts`, `delivery-retry.ts`, `draft-provenance.ts`, `run-retrospective.ts`, `reconcileGitHubWrite`, `apply.ts`, `stopped-record.ts`, `record-trigger.ts`, `dependency-bots/adopt.ts`, `fact-bounds.ts`, `trial-comment.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `ref_zod`, `Store`, `call-scope.ts`, `currentAssignment`, `superseded-base/assess.ts`, `observe-github-merges.ts`, `capture.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `AssignmentKnowledge.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13636363636363635 - nodes in this community are weakly interconnected._