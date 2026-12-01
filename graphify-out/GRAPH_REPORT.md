# Graph Report - the-office  (2026-12-01)

## Corpus Check
- 1655 files · ~774,536 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9822 nodes · 41858 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1316 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea20eb9f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .getEffect
- recovery/stopped-base-update.ts
- .activeClaims
- cost-ledger.ts
- superseded-wiki-pr.ts
- cec-reads.ts
- index.tsx
- office/config.ts
- launcher-run.ts
- run-directories.ts
- outbox.ts
- build-image.ts
- holdReason
- constellation-runtime.ts
- reader-layout.ts
- project-graphql.ts
- Button
- pass.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- assertDeliveryMayMutate
- project-bindings.ts
- engine.ts
- run-model.ts
- investigations/ledger.ts
- overseer-launch.mjs
- runner-root.ts
- workKey
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- MapView.tsx
- readable-jira-comment.ts
- time-scope.ts
- sandbox-qualification.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- worker-sandbox-run.ts
- poll-timings.ts
- budget-ledger.ts
- vm-service.ts
- blocker-followups.ts
- closeout-recovery.ts
- write-boundary.ts
- OfficeSnapshot
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- reader-profiles.ts
- agents.ts
- provider-observation.ts
- process.ts
- run-accounting.ts
- readBoundedNoFollowSync
- Refused
- CommandFailure
- InspectorContent.tsx
- cec/issue-publication.ts
- features.ts
- ref_zod
- contracts/stale-state.ts
- PeoplePanel.tsx
- conversations/conversations.ts
- route-activation.ts
- worker-runtime.ts
- publish-pr.ts
- cec.ts
- incidents.ts
- guest-identity.ts
- identity-runtime.ts
- harnessDelivers
- projects.ts
- office-client.ts
- entry.ts
- TicketJob
- jira-attempts.ts
- sign-in-unpark.ts
- record-trigger.ts
- cases.ts
- assignment-poll.ts
- pendingRounds
- jira-time.ts
- outbox.ts
- image-inputs.ts
- deploy-plan.ts
- office-lessons.ts
- credential-spans.ts
- retry-entry.ts
- backup-stores.ts
- push-destination.ts
- apk-package.ts
- builder-recipe.ts
- builder_init.py
- .transaction
- .emit
- coordination.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- provider-files.ts
- call-scope.ts
- offices.ts
- common.cjs
- Ticket
- sanitize
- marker-correction.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- reader-result.ts
- session-context-client.ts
- bare-value.ts
- scheduled-work.ts
- ref_node_child_process
- run.ts
- LaunchDescription.swift
- proof-comment.ts
- knowledge.ts
- launch.mjs
- app-config.ts
- preferences-store.ts
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- routing.ts
- json-layers.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- shared.ts
- stage-result-schema.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- it-report.ts
- process-group.mjs
- refresh-issue-state.cjs
- runner-report.ts
- useLiveTiming.ts
- weekly-rollup.ts
- admit-improvement.ts
- assignment-context.ts
- ref_node_sqlite
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- interrupted-work-recovery.ts
- ServiceHealthPanel.tsx
- ref_node_crypto
- gzip-members.ts
- image-tree.ts
- ticket-evidence.ts
- work.ts
- launch-description.ts
- kill-switch.ts
- office-authors.ts
- security.ts
- unsent-time.ts
- DataPack
- Store
- fault
- hashlib
- build-overseer-launcher.mjs
- reader_result.py
- reconcile-merges.cjs
- retire.ts
- session-coverage.ts
- enrollment-gate.ts
- accessibility-sources.ts
- reconcileGitHubWrite
- restoreInPlace
- triage.ts
- quotedSpans
- inventoryFault
- redactEvidence
- currentAssignment
- launcher-state.mjs
- restart-stopped-writers.ts
- helper.mjs
- Coordinator
- capture-session-clone.py
- Foundation
- ref_node_child_process
- it-specialist.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- command-registry.ts
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- incident-command.ts
- extract-worker.mjs
- accept-stage-result.ts
- LessonsPanel.tsx
- unblock-brief.ts
- session-snapshot-cleanup.ts
- derive_material
- pre-push-boundary.ts
- routing.js
- live-reach.ts
- claude-session-inventory.ts
- slack-supersession.ts
- deployed-fixes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- qa-case-attestation.ts
- check.cjs
- MaintenanceRun
- qa-plan-retry.ts
- deploy-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 595 edges
2. `TicketJob` - 341 edges
3. `digest()` - 262 edges
4. `GitHubDelivery` - 183 edges
5. `command()` - 174 edges
6. `holdReason()` - 163 edges
7. `currentAssignment()` - 160 edges
8. `artifact()` - 141 edges
9. `StageResult` - 128 edges
10. `OfficeSnapshot` - 125 edges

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
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (221 total, 8 thin omitted)

### Community 0 - ".getEffect"
Cohesion: 0.10
Nodes (42): findComment(), readIssue(), commentDecision(), commentRefused(), decisionComment(), effectFields(), moveToBlocked(), parkDecision() (+34 more)

### Community 1 - "recovery/stopped-base-update.ts"
Cohesion: 0.09
Nodes (45): assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader, CoverageRow, Hash, JSON_WEB_TOKEN (+37 more)

### Community 2 - ".activeClaims"
Cohesion: 0.05
Nodes (65): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+57 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (116): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+108 more)

### Community 5 - "cec-reads.ts"
Cohesion: 0.10
Nodes (34): intakeMembership(), cecReadbackPrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA() (+26 more)

### Community 6 - "index.tsx"
Cohesion: 0.08
Nodes (72): labels, ServiceHealthRow(), BlockerFollowups(), subjectLabel(), STAGE_LABELS, disclosure, PipelineTiming(), AlertCircle (+64 more)

### Community 7 - "office/config.ts"
Cohesion: 0.12
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan() (+25 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.08
Nodes (36): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+28 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.09
Nodes (51): LaunchDescription, NODE_READ_FILES, PacketFileFacts, packetImagePath(), writePacketImage(), checkScratchDisk(), createScratchDisk(), readSector() (+43 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (53): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+45 more)

### Community 11 - "build-image.ts"
Cohesion: 0.08
Nodes (39): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+31 more)

### Community 12 - "holdReason"
Cohesion: 0.07
Nodes (71): observePrerequisites(), boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), partialLocalCleanupCandidate(), implementationRecoveryCandidate(), SavedCandidateAdmission, savedCandidateAdmission() (+63 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (37): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+29 more)

### Community 14 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+26 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.07
Nodes (82): quotaEffects(), readQuotaEffects(), recheckBasePreflight(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane (+74 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (84): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+76 more)

### Community 17 - "pass.ts"
Cohesion: 0.07
Nodes (51): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+43 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+66 more)

### Community 19 - "digest"
Cohesion: 0.09
Nodes (65): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+57 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): IncidentLedger, boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+40 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.10
Nodes (72): WRITER_STAGES, compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), localProof(), admissible() (+64 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (68): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment() (+60 more)

### Community 23 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (82): ProjectCard, assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords() (+74 more)

### Community 24 - "project-bindings.ts"
Cohesion: 0.09
Nodes (40): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+32 more)

### Community 25 - "engine.ts"
Cohesion: 0.10
Nodes (25): enableNightly(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold (+17 more)

### Community 26 - "run-model.ts"
Cohesion: 0.05
Nodes (88): LedgerOptions, AttributedFailure, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal (+80 more)

### Community 27 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (19): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), interruptedQARerunResolution() (+11 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "runner-root.ts"
Cohesion: 0.11
Nodes (39): overseerCommand(), reconcileArgs(), resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), RUNNER_DEFAULTS (+31 more)

### Community 30 - "workKey"
Cohesion: 0.09
Nodes (37): notOwned(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+29 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.04
Nodes (103): capabilityBlockedReviews(), latestReviews(), servedOutbox(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, digest() (+95 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (95): attributedRecords(), foldsItsRun(), groupCandidates(), citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions (+87 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 34 - "jiraBinding"
Cohesion: 0.11
Nodes (37): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+29 more)

### Community 35 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+58 more)

### Community 36 - "readable-jira-comment.ts"
Cohesion: 0.13
Nodes (26): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), postDevUpdate(), statusHeld() (+18 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.13
Nodes (31): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+23 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.06
Nodes (50): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, RunDirectories, storageOverlaps(), within() (+42 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.11
Nodes (38): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+30 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): operationsSlot(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 41 - "deploy.ts"
Cohesion: 0.15
Nodes (36): fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, operationPaths(), ROLLED_BACK (+28 more)

### Community 42 - "worker-sandbox-run.ts"
Cohesion: 0.10
Nodes (43): matchesPolicy(), profileEligibility(), programDigest(), workerEnvironment(), checkKind(), checkPolicyDirectories(), checkPolicyInputs(), code() (+35 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 45 - "vm-service.ts"
Cohesion: 0.06
Nodes (33): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+25 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+45 more)

### Community 47 - "closeout-recovery.ts"
Cohesion: 0.13
Nodes (35): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+27 more)

### Community 48 - "write-boundary.ts"
Cohesion: 0.11
Nodes (28): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+20 more)

### Community 49 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (83): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, FeatureWorkspaceProps, BrainDrawer(), App() (+75 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (54): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+46 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (52): requestDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+44 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.04
Nodes (63): timestamp, collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict (+55 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 54 - "reader-profiles.ts"
Cohesion: 0.15
Nodes (17): CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive(), CLAUDE_EFFORTS (+9 more)

### Community 55 - "agents.ts"
Cohesion: 0.05
Nodes (49): implementationWorkerContext(), cecIntakePrompt(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+41 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 57 - "process.ts"
Cohesion: 0.08
Nodes (37): assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot(), GitHubFeaturePublisher (+29 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.04
Nodes (75): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+67 more)

### Community 59 - "readBoundedNoFollowSync"
Cohesion: 0.09
Nodes (29): read(), NOTIFY_HELPER, notifyHelperResolution(), acceptedCheckpointResult(), Condition, count, ForwardingSummary, Halt (+21 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "CommandFailure"
Cohesion: 0.13
Nodes (26): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+18 more)

### Community 62 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (75): Conversation(), ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), groups, Outbox(), OutboxMaintenanceStatus() (+67 more)

### Community 63 - "cec/issue-publication.ts"
Cohesion: 0.10
Nodes (19): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+11 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+31 more)

### Community 65 - "ref_zod"
Cohesion: 0.15
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext, Health, IdleObservation (+3 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (63): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+55 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (31): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+23 more)

### Community 69 - "route-activation.ts"
Cohesion: 0.15
Nodes (30): ActiveEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal() (+22 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): savedStageCompletion(), pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentDiagnostics(), diagnosticContext(), assignmentSubject(), dispatchExposure(), prepareExposure() (+46 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.07
Nodes (95): unsettledFor(), retryRead(), forwardUpdate(), hasForwardReceipt(), pushArguments(), createdContentSha256(), draftProvenanceRead(), harnessDraft() (+87 more)

### Community 72 - "cec.ts"
Cohesion: 0.11
Nodes (25): movedHeadNote(), cecPrompt(), cecReconcilePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, waitText() (+17 more)

### Community 73 - "incidents.ts"
Cohesion: 0.10
Nodes (39): ObservedIncident, ObservedSubject, incidentId(), details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance() (+31 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 76 - "harnessDelivers"
Cohesion: 0.06
Nodes (65): nextAttemptAt(), currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), outputs, quotaObserver(), quotaOriginal() (+57 more)

### Community 77 - "projects.ts"
Cohesion: 0.05
Nodes (70): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot (+62 more)

### Community 78 - "office-client.ts"
Cohesion: 0.11
Nodes (23): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, IncidentRow, ObservationSkipped (+15 more)

### Community 79 - "entry.ts"
Cohesion: 0.10
Nodes (25): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+17 more)

### Community 80 - "TicketJob"
Cohesion: 0.04
Nodes (73): readQuotaCandidate(), quotaLinkedPR(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard(), writerRestartInstruction(), BOARD_RULE, conflictRefreshInstruction() (+65 more)

### Community 81 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (22): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+14 more)

### Community 82 - "sign-in-unpark.ts"
Cohesion: 0.12
Nodes (27): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait(), environmentWait(), hasPendingDelivery() (+19 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), maintenanceSubject() (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (66): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+58 more)

### Community 86 - "pendingRounds"
Cohesion: 0.28
Nodes (13): assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), pendingQuestions(), canReleaseOrdinary(), offerOrdinaryRelease() (+5 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 88 - "outbox.ts"
Cohesion: 0.11
Nodes (26): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+18 more)

### Community 89 - "image-inputs.ts"
Cohesion: 0.10
Nodes (22): ALPINE_INDEXES, checkImageInputs(), CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_INPUTS, CODEX_SIGNER, HOSTS, IMAGE_INPUTS (+14 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (45): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), PIN_ENTRY, pinCommand(), ActiveRelease, readActiveRelease() (+37 more)

### Community 91 - "office-lessons.ts"
Cohesion: 0.11
Nodes (16): normalizeStatement(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), Input, Kind, RetrospectiveResult, RollupResult (+8 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.09
Nodes (29): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+21 more)

### Community 93 - "retry-entry.ts"
Cohesion: 0.17
Nodes (19): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), NOT_AT_TARGET (+11 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 96 - "apk-package.ts"
Cohesion: 0.14
Nodes (24): APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex(), APK_PACKAGE_LIMITS (+16 more)

### Community 97 - "builder-recipe.ts"
Cohesion: 0.14
Nodes (24): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+16 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - ".transaction"
Cohesion: 0.07
Nodes (45): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), discoveryPrompt(), planPrompt() (+37 more)

### Community 100 - ".emit"
Cohesion: 0.06
Nodes (52): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+44 more)

### Community 101 - "coordination.ts"
Cohesion: 0.05
Nodes (36): dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), ResumeProject, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainFollowup, BrainMaintenance (+28 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): withGitHubOperation(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.14
Nodes (21): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+13 more)

### Community 105 - "service-health.ts"
Cohesion: 0.09
Nodes (33): boardReadFailure(), failed(), githubAuthError(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+25 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.18
Nodes (17): ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, gzipMembers(), sha256(), Admitted, admittedBinaries(), Binary (+9 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (59): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+51 more)

### Community 108 - "offices.ts"
Cohesion: 0.09
Nodes (16): QuestionNotifications, leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+8 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "Ticket"
Cohesion: 0.14
Nodes (11): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest(), missingRetestDispositions(), MISSING_INTAKE (+3 more)

### Community 111 - "sanitize"
Cohesion: 0.04
Nodes (72): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), assignableUsers(), close(), config, itSpecialist, loadedRevision (+64 more)

### Community 112 - "marker-correction.ts"
Cohesion: 0.04
Nodes (135): StageContext, Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+127 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 116 - "reader-result.ts"
Cohesion: 0.16
Nodes (14): InvocationResult, claudeOutcome(), codexOutcome(), containsCredential(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome (+6 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 118 - "bare-value.ts"
Cohesion: 0.21
Nodes (17): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+9 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (41): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+33 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "run.ts"
Cohesion: 0.14
Nodes (22): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+14 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 124 - "knowledge.ts"
Cohesion: 0.05
Nodes (65): guidanceExcerpt(), curateLesson(), Curation, CurationAction, mergeEvidence(), clip(), DEMAND_LIMIT, demandFacts() (+57 more)

### Community 125 - "launch.mjs"
Cohesion: 0.13
Nodes (41): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+33 more)

### Community 126 - "app-config.ts"
Cohesion: 0.13
Nodes (27): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+19 more)

### Community 127 - "preferences-store.ts"
Cohesion: 0.13
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.21
Nodes (19): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+11 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.17
Nodes (23): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+15 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "routing.ts"
Cohesion: 0.11
Nodes (19): LOCAL_BINDINGS, qaPolicyRoute(), validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, QuotaAssignment (+11 more)

### Community 132 - "json-layers.ts"
Cohesion: 0.21
Nodes (12): NON_STRING_KEY, nonStringSpans(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue() (+4 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (12): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+4 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "shared.ts"
Cohesion: 0.05
Nodes (58): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval() (+50 more)

### Community 137 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (43): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, knowledgeCitationGuidance, KnowledgeCitationsSchema (+35 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (21): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+13 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 143 - "process-group.mjs"
Cohesion: 0.26
Nodes (22): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), attemptRecord(), completeRecord() (+14 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "runner-report.ts"
Cohesion: 0.09
Nodes (24): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), LINE_LIMIT, RUNNER_PROJECT, forwardFailures() (+16 more)

### Community 146 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.19
Nodes (17): deliveryMetrics(), median(), learningMetrics(), RollupResultSchema, harperFolder(), RETROSPECTIVE_TIMEOUT, retryDelay(), lastFriday() (+9 more)

### Community 148 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (22): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+14 more)

### Community 149 - "assignment-context.ts"
Cohesion: 0.24
Nodes (11): appendPage(), publicationClosingQuery, publishedClosingIssues(), validCardRead(), assertDraftClaimHistory(), protectedOriginalClaim(), accountRead(), publicationReadArgs() (+3 more)

### Community 150 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "interrupted-work-recovery.ts"
Cohesion: 0.26
Nodes (10): currentOutbox(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+2 more)

### Community 155 - "ServiceHealthPanel.tsx"
Cohesion: 0.11
Nodes (25): blockedSummary(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), followUpStatus() (+17 more)

### Community 156 - "ref_node_crypto"
Cohesion: 0.06
Nodes (37): packedConsumerPnpmRepair(), sha256(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote (+29 more)

### Community 157 - "gzip-members.ts"
Cohesion: 0.16
Nodes (12): RFC-1952, GZIP_LIMITS, GzipError, GzipMember, headerEnd(), ACCEPTED_CODEC, codecName(), fault() (+4 more)

### Community 158 - "image-tree.ts"
Cohesion: 0.24
Nodes (12): ancestors(), fault(), imageTree(), ImageTreeEntry, ImageTreeError, matches(), Node, PackageContents (+4 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): Connection, twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+26 more)

### Community 160 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 161 - "launch-description.ts"
Cohesion: 0.10
Nodes (29): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, launchDescription() (+21 more)

### Community 162 - "kill-switch.ts"
Cohesion: 0.19
Nodes (17): guardPresent(), runnerStatus(), bounded(), ControlRead, Halt, Pause, pauseRunner(), readControl() (+9 more)

### Community 163 - "office-authors.ts"
Cohesion: 0.27
Nodes (12): githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor(), routeEntry(), fileLessonIssue(), find() (+4 more)

### Community 164 - "security.ts"
Cohesion: 0.17
Nodes (12): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+4 more)

### Community 165 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "Store"
Cohesion: 0.04
Nodes (105): verifyContinuationPreservation(), recoverCTOInput(), CARD_READ_ARGS, developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+97 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "retire.ts"
Cohesion: 0.29
Nodes (8): retirementAction, inspectDashboard(), enqueueDashboardRetirement(), Intent, original(), retireDashboard(), DashboardReceipt, DashboardRetirement

### Community 174 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.28
Nodes (17): dispatchNightly(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight (+9 more)

### Community 176 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (42): maintenancePolicies(), GitHubOperations, writerRefused(), writerSuccessor(), accessibilitySources(), actionable(), assignedAsExpected(), Finding (+34 more)

### Community 177 - "reconcileGitHubWrite"
Cohesion: 0.44
Nodes (9): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+1 more)

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.04
Nodes (101): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+93 more)

### Community 180 - "quotedSpans"
Cohesion: 0.20
Nodes (10): apostropheEnd(), credentialSpans(), LABEL_BEFORE, labelBefore(), NAME, nameEnd(), ordered(), quotedEnd() (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "redactEvidence"
Cohesion: 0.09
Nodes (34): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+26 more)

### Community 183 - "currentAssignment"
Cohesion: 0.05
Nodes (120): PrerequisitesSchema, checkAdoption(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+112 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.23
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 185 - "restart-stopped-writers.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 186 - "helper.mjs"
Cohesion: 0.39
Nodes (7): isObject(), alone(), helperMain(), send(), tail(), defaultSystem(), listPs()

### Community 187 - "Coordinator"
Cohesion: 0.08
Nodes (6): intakeUnderWay(), requeueParkedCardRefusals(), withGitHubSource(), Coordinator, pollWhileHeld(), PollTrace

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_node_child_process"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+7 more)

### Community 192 - "it-specialist.ts"
Cohesion: 0.17
Nodes (20): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+12 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 197 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 205 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (158): containedFile(), removeAdoptedClone(), findingsBlock(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+150 more)

### Community 207 - "LessonsPanel.tsx"
Cohesion: 0.07
Nodes (47): OfficeProposal, RetrospectiveRecord, WeeklyRollup, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+39 more)

### Community 208 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 213 - "live-reach.ts"
Cohesion: 0.60
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "deployed-fixes.ts"
Cohesion: 0.14
Nodes (27): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+19 more)

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "MaintenanceRun"
Cohesion: 0.09
Nodes (34): CheckpointEligibility, closingPull(), assignProducedIssue(), ProducedIssue, Result, candidateOwner(), SETTLED, checkpointHasMaintenanceAlert() (+26 more)

### Community 228 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 231 - "deploy-command.ts"
Cohesion: 0.07
Nodes (64): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+56 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1710 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.getEffect`, `recovery/stopped-base-update.ts`, `.activeClaims`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `cec-reads.ts`, `office/config.ts`, `outbox.ts`, `holdReason`, `project-graphql.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `assertDeliveryMayMutate`, `project-bindings.ts`, `engine.ts`, `investigations/ledger.ts`, `workKey`, `stopped-record.ts`, `incidents/routes.ts`, `jiraBinding`, `readable-jira-comment.ts`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `poll-timings.ts`, `blocker-followups.ts`, `closeout-recovery.ts`, `write-boundary.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `run-accounting.ts`, `readBoundedNoFollowSync`, `CommandFailure`, `cec/issue-publication.ts`, `contracts/stale-state.ts`, `conversations/conversations.ts`, `route-activation.ts`, `worker-runtime.ts`, `publish-pr.ts`, `cec.ts`, `identity-runtime.ts`, `harnessDelivers`, `TicketJob`, `jira-attempts.ts`, `sign-in-unpark.ts`, `record-trigger.ts`, `assignment-poll.ts`, `pendingRounds`, `jira-time.ts`, `office-lessons.ts`, `retry-entry.ts`, `.transaction`, `.emit`, `coordination.ts`, `pr-observation-graphql.ts`, `offices.ts`, `Ticket`, `sanitize`, `marker-correction.ts`, `session-bridge.ts`, `scheduled-work.ts`, `run.ts`, `proof-comment.ts`, `knowledge.ts`, `routing.ts`, `shared.ts`, `controller-runtime.ts`, `follow-production.ts`, `weekly-rollup.ts`, `admit-improvement.ts`, `assignment-context.ts`, `ref_node_sqlite`, `interrupted-work-recovery.ts`, `ref_node_crypto`, `ticket-evidence.ts`, `office-authors.ts`, `unsent-time.ts`, `enrollment-gate.ts`, `accessibility-sources.ts`, `redactEvidence`, `currentAssignment`, `it-specialist.ts`, `accept-stage-result.ts`, `MaintenanceRun`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `recovery/stopped-base-update.ts`, `.activeClaims`, `cost-ledger.ts`, `routing.ts`, `office/config.ts`, `shared.ts`, `controller-runtime.ts`, `holdReason`, `project-graphql.ts`, `pilot-delivery.ts`, `ref_node_crypto`, `assignment-context.ts`, `assertDeliveryMayMutate`, `project-bindings.ts`, `engine.ts`, `bot-redo/request.ts`, `ref_node_crypto`, `ticket-evidence.ts`, `incidents/routes.ts`, `jiraBinding`, `readable-jira-comment.ts`, `unsent-time.ts`, `Store`, `deploy.ts`, `worker-sandbox-run.ts`, `poll-timings.ts`, `closeout-recovery.ts`, `accessibility-sources.ts`, `redactEvidence`, `agents.ts`, `currentAssignment`, `restart-stopped-writers.ts`, `provider-observation.ts`, `CommandFailure`, `cec/issue-publication.ts`, `command-registry.ts`, `worker-runtime.ts`, `publish-pr.ts`, `identity-runtime.ts`, `accept-stage-result.ts`, `TicketJob`, `jira-attempts.ts`, `assignment-poll.ts`, `jira-time.ts`, `deployed-fixes.ts`, `deploy-plan.ts`, `retry-entry.ts`, `MaintenanceRun`, `.transaction`, `.emit`, `coordination.ts`, `deploy-command.ts`, `service-health.ts`, `call-scope.ts`, `offices.ts`, `Ticket`, `sanitize`, `marker-correction.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `recovery/stopped-base-update.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08834586466165413 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `recovery/stopped-base-update.ts`, `routing.ts`, `superseded-wiki-pr.ts`, `index.tsx`, `shared.ts`, `outbox.ts`, `holdReason`, `project-graphql.ts`, `pilot-delivery.ts`, `digest`, `assignment-context.ts`, `bot-redo/request.ts`, `assertDeliveryMayMutate`, `ref_node_crypto`, `interrupted-work-recovery.ts`, `workKey`, `stopped-record.ts`, `Store`, `scheduler.ts`, `closeout-recovery.ts`, `reconcileGitHubWrite`, `run-retrospective.ts`, `OfficeSnapshot`, `daily-cto.ts`, `observe-github-merges.ts`, `currentAssignment`, `restart-stopped-writers.ts`, `CommandFailure`, `it-specialist.ts`, `worker-runtime.ts`, `publish-pr.ts`, `harnessDelivers`, `accept-stage-result.ts`, `sign-in-unpark.ts`, `record-trigger.ts`, `assignment-poll.ts`, `outbox.ts`, `retry-entry.ts`, `call-scope.ts`, `marker-correction.ts`, `scheduled-work.ts`, `proof-comment.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.051462904911180773 - nodes in this community are weakly interconnected._