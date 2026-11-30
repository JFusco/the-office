# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1602 files · ~757,188 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9597 nodes · 40590 edges · 216 communities (204 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1268 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8852a19`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- closeout-recovery.ts
- artifact
- github-readiness.ts
- write-boundary.ts
- TicketJob
- triage.ts
- cx
- process.ts
- install-overseer.mjs
- launcher-run.ts
- outbox.ts
- ref_node_path
- packed-consumer-pnpm.ts
- MapView.tsx
- sandbox-qualification.ts
- scheduled-captures.ts
- index.tsx
- maintenance/maintenance.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- cec/issue-publication.ts
- .getEffect
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
- InspectorContent.tsx
- stopped-record.ts
- shared.ts
- OfficeScene.tsx
- jiraBinding
- route-head.ts
- assignment-poll.ts
- Conversation.tsx
- project-binding-blocks.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- metadata-park-words.ts
- poll-timings.ts
- budget-ledger.ts
- incidents/routes.ts
- blocker-followups.ts
- coordination.ts
- marker-correction-task.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- weekly-rollup.ts
- marker-correction.ts
- run-directories.ts
- agents.ts
- provider-observation.ts
- .transaction
- Ticket
- lesson-selection.ts
- Refused
- workKey
- quota-governor.ts
- superseded-wiki-pr.ts
- features.ts
- operationPaths
- contracts/stale-state.ts
- PeoplePanel.tsx
- sanitize
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- task-briefing.ts
- incidents.ts
- guest-identity.ts
- notifications.ts
- constellation-runtime.ts
- dependency-bots/adopt.ts
- investigations/ledger.ts
- api-routes.ts
- outbox.ts
- project-bindings-config.ts
- work.ts
- record-trigger.ts
- cases.ts
- handsOff
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- json
- credential-spans.ts
- office-client.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- install-service.mjs
- admit-improvement.ts
- unblock-brief.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- call-scope.ts
- Offices
- common.cjs
- indeterminate
- GitHubDelivery
- local-config.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- cec.ts
- cost-ledger.ts
- ref_node_child_process
- pass.ts
- LaunchDescription.swift
- OfficeProject
- office/config.ts
- process-group.mjs
- publish-pr.ts
- time-scope.ts
- jira-attempts.ts
- original-git.ts
- viewer.js
- pr-observation-shape.ts
- engine.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- holdReason
- change-scope.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- http/commands.ts
- plans.cjs
- goal-reviews.ts
- resume-after-sign-in.ts
- refresh-issue-state.cjs
- launcher-state.mjs
- preferences-store.ts
- launch.mjs
- provider-files.ts
- release-verification.mjs
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- wiki-graph.cjs
- azure.ts
- assignments.ts
- reader-profiles.ts
- app-readiness.ts
- jiraBinding
- unsent-time.ts
- diagnostic-snapshot.ts
- retrospective-subject.ts
- delivery-binding.ts
- fact-bounds.ts
- command
- DataPack
- OfficeConfigView.tsx
- fault
- hashlib
- unsent-draft.ts
- reader_result.py
- reconcile-merges.cjs
- check.cjs
- continue-access-only-plan.ts
- cli.ts
- parked-card-refusal.ts
- incident-command.ts
- restoreInPlace
- packet-image.ts
- continue-ownership-read.ts
- inventoryFault
- redact-evidence.ts
- InFlightOperations
- release-marker-policy.ts
- telemetry/report.ts
- office-qa-handoff.ts
- evidenceText
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- MachineConfiguration.swift
- validate_pr_body.cjs
- conversations/slack.ts
- extract-worker.mjs
- ref_zod
- validate_wiki_pr_body.cjs
- release-unpark.ts
- JiraWorklogTransport
- release-floor.ts
- session-snapshot-cleanup.ts
- derive_material
- routing.js
- write-credential-scope.ts
- slack-supersession.ts
- IncidentLedger
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- qa-case-attestation.ts
- intent.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 570 edges
2. `TicketJob` - 308 edges
3. `digest()` - 235 edges
4. `GitHubDelivery` - 172 edges
5. `command()` - 171 edges
6. `holdReason()` - 157 edges
7. `currentAssignment()` - 147 edges
8. `artifact()` - 141 edges
9. `OfficeSnapshot` - 125 edges
10. `StageResult` - 123 edges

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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (216 total, 12 thin omitted)

### Community 0 - "closeout-recovery.ts"
Cohesion: 0.09
Nodes (47): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, closeoutReceipt(), DISCOVERY_GUIDANCE, assertCoreCloseoutCoverage(), Assessment (+39 more)

### Community 1 - "artifact"
Cohesion: 0.07
Nodes (76): ownershipReadHistory(), PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+68 more)

### Community 2 - "github-readiness.ts"
Cohesion: 0.06
Nodes (73): findingsBlock(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resume(), resumeProviderReviews() (+65 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (109): CommentReceipt, mergeEffects(), officeMerge(), officeMergeProvenance(), ActiveEntry, effectId(), entry(), fail() (+101 more)

### Community 4 - "TicketJob"
Cohesion: 0.03
Nodes (151): containedFile(), currentBoundWorker(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+143 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (109): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+101 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (69): OfficeProposal, RetrospectiveRecord, WeeklyRollup, blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps() (+61 more)

### Community 7 - "process.ts"
Cohesion: 0.09
Nodes (48): mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+40 more)

### Community 8 - "install-overseer.mjs"
Cohesion: 0.20
Nodes (21): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+13 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (58): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+50 more)

### Community 11 - "ref_node_path"
Cohesion: 0.05
Nodes (94): interruptedImplementation(), verifyContinuationPreservation(), closedReadonlyPlan(), Document, document(), qaPlanEvidenceGap(), qaRunDirectory(), MISSING_SAVED_PLAN (+86 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.06
Nodes (60): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+52 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (93): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, RunDirectories, within() (+85 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (73): NOT_AT_TARGET, initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+65 more)

### Community 16 - "index.tsx"
Cohesion: 0.06
Nodes (88): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput(), recover() (+80 more)

### Community 17 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (59): maintenancePolicies(), accessibilitySources(), sourceFindings, sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+51 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (59): attemptKnowledge(), candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+51 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (72): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+64 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (64): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+56 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (71): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment() (+63 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (66): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+58 more)

### Community 24 - "cec/issue-publication.ts"
Cohesion: 0.10
Nodes (17): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), FeaturePublisher (+9 more)

### Community 25 - ".getEffect"
Cohesion: 0.06
Nodes (65): AdmissionOwners, DashboardDisposition, dashboardDisposition(), observeDashboard(), openJobOwner(), reconcileMergeScannerRetry(), recoverMergeCI(), Assignment (+57 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (113): LedgerOptions, AttributedFailure, PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+105 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (65): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), CompletionReader, add(), CodexRequest, CodexRollout (+57 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.07
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 30 - "InspectorContent.tsx"
Cohesion: 0.07
Nodes (71): FeatureList(), LessonsView(), CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey() (+63 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck, lastFailedMailCheck() (+53 more)

### Community 32 - "shared.ts"
Cohesion: 0.07
Nodes (44): jiraQueueProgress(), nextStage(), compactSteps(), DailyCTOSummary, deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance (+36 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 34 - "jiraBinding"
Cohesion: 0.08
Nodes (55): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+47 more)

### Community 35 - "route-head.ts"
Cohesion: 0.07
Nodes (48): metadataRequestResolved(), preparationRequestResolved(), scopeRepairRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader (+40 more)

### Community 36 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (23): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), openPullInventory() (+15 more)

### Community 37 - "Conversation.tsx"
Cohesion: 0.11
Nodes (30): Conversation(), ConversationDraft, createConversationDrafts(), SendMessage, SlackDeliveryCard(), DrawerHeading(), DrawerNavigation, DrawerPage() (+22 more)

### Community 38 - "project-binding-blocks.ts"
Cohesion: 0.17
Nodes (21): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+13 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.10
Nodes (52): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+44 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.07
Nodes (26): Clock, checkpointLabel(), fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+18 more)

### Community 41 - "deploy.ts"
Cohesion: 0.15
Nodes (28): abandon(), advance(), DEPLOY_STEPS, DeployFacts, RollbackFacts, ROLLED_BACK, installPlist(), endsBeforePlist() (+20 more)

### Community 42 - "metadata-park-words.ts"
Cohesion: 0.16
Nodes (19): devUpdate(), HEADLINE, OUTCOME, qaComment(), remote(), STAGE, JiraCommentIntent, plainWords() (+11 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.05
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (70): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+62 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), canFileGithubIssue(), readBackConversations() (+47 more)

### Community 47 - "coordination.ts"
Cohesion: 0.09
Nodes (36): reconcileNoticeConfirmations(), enterBoundRetry(), parentPrerequisite(), resumeParked(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores (+28 more)

### Community 48 - "marker-correction-task.ts"
Cohesion: 0.08
Nodes (48): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, assertCorrectionCheckout() (+40 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (61): BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants (+53 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (57): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+49 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (67): requestDelivery(), enrolled(), assessmentSignal(), failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+59 more)

### Community 52 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (41): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+33 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.12
Nodes (40): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+32 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.09
Nodes (48): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+40 more)

### Community 55 - "agents.ts"
Cohesion: 0.04
Nodes (60): implementationWorkerContext(), intakeMembership(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), RefusedQAResult (+52 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 57 - ".transaction"
Cohesion: 0.12
Nodes (22): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), wakeFeature() (+14 more)

### Community 58 - "Ticket"
Cohesion: 0.09
Nodes (28): JiraOperations, capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run (+20 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (31): LessonSelection, EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+23 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "workKey"
Cohesion: 0.11
Nodes (32): matchingOwner(), recordMetadataParkIssueStop(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible() (+24 more)

### Community 62 - "quota-governor.ts"
Cohesion: 0.12
Nodes (23): boardReadFailure(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK (+15 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.09
Nodes (62): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+54 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessOption (+32 more)

### Community 65 - "operationPaths"
Cohesion: 0.19
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext, operationPaths() (+6 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.07
Nodes (29): historyMapping, Kind, STOPPED, Mapping, MappingContext, SettlementReceipt, HistoryRetirement, HistoryRetirementIntent (+21 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 68 - "sanitize"
Cohesion: 0.06
Nodes (57): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+49 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), withAmendmentOwnership() (+37 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (60): savedStageCompletion(), SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentSubject(), INSTALLED, installedLesson(), Bucket (+52 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.15
Nodes (40): unsettledFor(), pushAnchor(), sealedHistory(), sealedRefresh(), admitStaleDraft(), Refresh, checkRefreshClaim(), stopRefresh() (+32 more)

### Community 72 - "task-briefing.ts"
Cohesion: 0.15
Nodes (18): LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, boundEvidence() (+10 more)

### Community 73 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+47 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "notifications.ts"
Cohesion: 0.11
Nodes (34): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS (+26 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (59): adoptDependabot(), alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), issueTarget() (+51 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (41): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution() (+33 more)

### Community 79 - "api-routes.ts"
Cohesion: 0.11
Nodes (25): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), goalHistory(), GoalInput (+17 more)

### Community 80 - "outbox.ts"
Cohesion: 0.06
Nodes (43): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox() (+35 more)

### Community 81 - "project-bindings-config.ts"
Cohesion: 0.15
Nodes (22): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+14 more)

### Community 82 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.09
Nodes (44): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+36 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.11
Nodes (38): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+30 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (31): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+23 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.12
Nodes (36): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+28 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 89 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 91 - "json"
Cohesion: 0.08
Nodes (42): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+34 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 93 - "office-client.ts"
Cohesion: 0.05
Nodes (47): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), RUNNER_DEFAULTS, forwardFailures(), forwardIntent(), ForwardSummary (+39 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.11
Nodes (33): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+25 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.08
Nodes (27): normalizeStatement(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), Input, Kind, RetrospectiveResult, RollupResult (+19 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 100 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 101 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.07
Nodes (40): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+32 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.08
Nodes (28): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), file, project, root (+20 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (67): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, add(), addSource(), busiest(), CallLedger (+59 more)

### Community 108 - "Offices"
Cohesion: 0.14
Nodes (3): QuestionNotifications, Offices, SessionBridge

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 111 - "GitHubDelivery"
Cohesion: 0.05
Nodes (75): GitHubDelivery, adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related (+67 more)

### Community 112 - "local-config.ts"
Cohesion: 0.21
Nodes (18): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath() (+10 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+22 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.14
Nodes (23): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+15 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 118 - "cec.ts"
Cohesion: 0.10
Nodes (30): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, applies(), interruptedRunNote() (+22 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+22 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "pass.ts"
Cohesion: 0.04
Nodes (134): FailureEvent, failureLine(), LINE_LIMIT, BILLING_MODE, guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot() (+126 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "OfficeProject"
Cohesion: 0.18
Nodes (16): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary() (+8 more)

### Community 124 - "office/config.ts"
Cohesion: 0.10
Nodes (48): dispatchNightly(), eligibility(), approveFeature(), commandFeature(), createFeature(), featureById(), reviewQuestions(), discoveryPrompt() (+40 more)

### Community 125 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 126 - "publish-pr.ts"
Cohesion: 0.08
Nodes (49): activeRetry(), assertNoModelFallback(), harnessCloseout(), PASSING, verifyMergeActions(), HarnessControl, withHarnessWork(), retryRead() (+41 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (26): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+18 more)

### Community 129 - "original-git.ts"
Cohesion: 0.13
Nodes (38): assertExistingPublication(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+30 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "pr-observation-shape.ts"
Cohesion: 0.21
Nodes (19): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+11 more)

### Community 132 - "engine.ts"
Cohesion: 0.07
Nodes (18): AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, text(), applyIntakeObservation(), checkMail(), drainMail() (+10 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "holdReason"
Cohesion: 0.04
Nodes (107): OwnershipRead, continueUnsealedQA(), entry(), entryExists(), inspectClosedQAPlan(), nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted() (+99 more)

### Community 137 - "change-scope.ts"
Cohesion: 0.09
Nodes (38): carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped, owedUnderScope(), scopeBase() (+30 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "http/commands.ts"
Cohesion: 0.19
Nodes (16): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), commit, enqueueCaseReadback(), evidence, selection, sha (+8 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 143 - "resume-after-sign-in.ts"
Cohesion: 0.11
Nodes (25): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+17 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (18): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), MAX_PID (+10 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 147 - "launch.mjs"
Cohesion: 0.19
Nodes (17): LOOPBACK, isObject(), message(), alone(), helperMain(), send(), tail(), DEFAULT_LAUNCHER_FILE (+9 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 149 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.07
Nodes (33): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+25 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 155 - "azure.ts"
Cohesion: 0.13
Nodes (28): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+20 more)

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (42): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+34 more)

### Community 157 - "reader-profiles.ts"
Cohesion: 0.13
Nodes (23): ReaderRecipes, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+15 more)

### Community 158 - "app-readiness.ts"
Cohesion: 0.13
Nodes (13): AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+5 more)

### Community 159 - "jiraBinding"
Cohesion: 0.08
Nodes (53): CommentPage, commentReadback(), jiraRecord(), unpack(), postDevUpdate(), statusHeld(), commentPayload(), postReadableComment() (+45 more)

### Community 160 - "unsent-time.ts"
Cohesion: 0.20
Nodes (15): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), ScopeRow, dueUnsent(), releaseUnsent() (+7 more)

### Community 161 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 163 - "delivery-binding.ts"
Cohesion: 0.26
Nodes (10): jiraText(), externalPlanGap(), verifyFeatureEnhance(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate() (+2 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 165 - "command"
Cohesion: 0.06
Nodes (27): FeatureReviewRunner, FeatureWorkflow, FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+19 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 174 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 176 - "parked-card-refusal.ts"
Cohesion: 0.67
Nodes (5): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), requeueParkedCardRefusals()

### Community 177 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 180 - "continue-ownership-read.ts"
Cohesion: 0.23
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 186 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 187 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (20): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, interruptAdoptions(), legacy() (+12 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "ref_zod"
Cohesion: 0.09
Nodes (49): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+41 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 207 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "IncidentLedger"
Cohesion: 0.07
Nodes (63): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+55 more)

### Community 229 - "intent.ts"
Cohesion: 0.12
Nodes (25): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+17 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1675 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `scheduled-captures.ts` to `closeout-recovery.ts`, `artifact`, `github-readiness.ts`, `write-boundary.ts`, `TicketJob`, `process.ts`, `outbox.ts`, `ref_node_path`, `index.tsx`, `maintenance/maintenance.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `cec/issue-publication.ts`, `.getEffect`, `run-accounting.ts`, `stopped-record.ts`, `shared.ts`, `jiraBinding`, `route-head.ts`, `trial-comment.ts`, `scheduler.ts`, `poll-timings.ts`, `incidents/routes.ts`, `blocker-followups.ts`, `coordination.ts`, `marker-correction-task.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `weekly-rollup.ts`, `marker-correction.ts`, `agents.ts`, `provider-observation.ts`, `.transaction`, `Ticket`, `lesson-selection.ts`, `workKey`, `quota-governor.ts`, `superseded-wiki-pr.ts`, `contracts/stale-state.ts`, `sanitize`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `task-briefing.ts`, `incidents.ts`, `notifications.ts`, `dependency-bots/adopt.ts`, `investigations/ledger.ts`, `api-routes.ts`, `outbox.ts`, `project-bindings-config.ts`, `record-trigger.ts`, `handsOff`, `controller-runtime.ts`, `jira-time.ts`, `knowledge.ts`, `admit-improvement.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `Offices`, `indeterminate`, `GitHubDelivery`, `session-bridge.ts`, `it-specialist.ts`, `cec.ts`, `cost-ledger.ts`, `OfficeProject`, `office/config.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-attempts.ts`, `original-git.ts`, `engine.ts`, `holdReason`, `http/commands.ts`, `goal-reviews.ts`, `resume-after-sign-in.ts`, `state-parts.ts`, `azure.ts`, `assignments.ts`, `jiraBinding`, `unsent-time.ts`, `diagnostic-snapshot.ts`, `retrospective-subject.ts`, `delivery-binding.ts`, `fact-bounds.ts`, `command`, `continue-access-only-plan.ts`, `parked-card-refusal.ts`, `continue-ownership-read.ts`, `telemetry/report.ts`, `conversations/slack.ts`, `release-unpark.ts`, `write-credential-scope.ts`, `IncidentLedger`, `intent.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08944793850454227 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `closeout-recovery.ts`, `artifact`, `github-readiness.ts`, `write-boundary.ts`, `original-git.ts`, `cx`, `holdReason`, `outbox.ts`, `ref_node_path`, `scheduled-captures.ts`, `maintenance/maintenance.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `.getEffect`, `InspectorContent.tsx`, `stopped-record.ts`, `shared.ts`, `retrospective-subject.ts`, `route-head.ts`, `delivery-binding.ts`, `fact-bounds.ts`, `trial-comment.ts`, `coordination.ts`, `parked-card-refusal.ts`, `marker-correction-task.ts`, `marker-correction.ts`, `workKey`, `superseded-wiki-pr.ts`, `sanitize`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `conversations/slack.ts`, `notifications.ts`, `dependency-bots/adopt.ts`, `release-unpark.ts`, `outbox.ts`, `record-trigger.ts`, `handsOff`, `remove-candidate.ts`, `call-scope.ts`, `GitHubDelivery`, `it-specialist.ts`, `cec.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `artifact` be split into smaller, more focused modules?**
  _Cohesion score 0.06716036772216548 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `closeout-recovery.ts`, `original-git.ts`, `github-readiness.ts`, `artifact`, `TicketJob`, `engine.ts`, `write-boundary.ts`, `process.ts`, `holdReason`, `change-scope.ts`, `jira-attempts.ts`, `ref_node_path`, `http/commands.ts`, `sandbox-qualification.ts`, `scheduled-captures.ts`, `maintenance/maintenance.ts`, `pilot-delivery.ts`, `digest`, `bot-redo/request.ts`, `cec/issue-publication.ts`, `.getEffect`, `azure.ts`, `assignments.ts`, `index.ts`, `jiraBinding`, `jiraBinding`, `delivery-binding.ts`, `poll-timings.ts`, `incidents/routes.ts`, `continue-access-only-plan.ts`, `coordination.ts`, `continue-ownership-read.ts`, `marker-correction.ts`, `redact-evidence.ts`, `agents.ts`, `weekly-rollup.ts`, `.transaction`, `Ticket`, `provider-observation.ts`, `quota-governor.ts`, `worker-runtime.ts`, `conversations/slack.ts`, `notifications.ts`, `ref_zod`, `api-routes.ts`, `release-floor.ts`, `controller-runtime.ts`, `jira-time.ts`, `IncidentLedger`, `deploy-plan.ts`, `admit-improvement.ts`, `intent.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `call-scope.ts`, `Offices`, `GitHubDelivery`, `session-bridge.ts`, `cost-ledger.ts`, `office/config.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `github-readiness.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06101834673263245 - nodes in this community are weakly interconnected._