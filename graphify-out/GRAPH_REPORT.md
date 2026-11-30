# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1589 files · ~751,898 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9541 nodes · 40205 edges · 220 communities (209 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1259 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f2272f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- requests.ts
- continuation-evidence.ts
- GitHubDelivery
- write-boundary.ts
- TicketJob
- triage.ts
- cx
- Store
- launch.mjs
- vm-service.ts
- outbox.ts
- holdReason
- ref_node_crypto
- MapView.tsx
- worker-sandbox-run.ts
- scheduled-captures.ts
- index.tsx
- record-trigger.ts
- pilot-delivery.ts
- digest
- resume-outcome.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- EffectIntent
- completedExecution
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- api-routes.ts
- agents.ts
- stopped-record.ts
- OfficeSnapshot
- OfficeScene.tsx
- jiraBinding
- DrawerTopic.tsx
- assignment-poll.ts
- Outbox.tsx
- projects.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- Ticket
- poll-timings.ts
- budget-ledger.ts
- jiraBinding
- blocker-followups.ts
- coordination.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- weekly-rollup.ts
- overseer/commands.ts
- run-directories.ts
- cec-reads.ts
- provider-observation.ts
- .transaction
- pass.ts
- lesson-selection.ts
- Refused
- Store
- demand-facts.ts
- superseded-wiki-pr.ts
- features.ts
- ref_zod
- subjectKey
- Role
- conversations/conversations.ts
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- refresh-issue-state.cjs
- incidents.ts
- guest-identity.ts
- notifications.ts
- constellation-runtime.ts
- tracking-issue.ts
- investigations/ledger.ts
- launcher-run.ts
- index.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- handsOff
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- runner-routes.ts
- credential-spans.ts
- halt-report.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- install-service.mjs
- office-client.ts
- unblock-brief.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- contract.ts
- extract-worker.mjs
- workKey
- metered-runner.ts
- offices.ts
- common.cjs
- indeterminate
- restoreInPlace
- ITFollowUps.tsx
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- quota-governor.ts
- session-context-client.ts
- cec.ts
- cost-ledger.ts
- ref_node_child_process
- runner-root.ts
- LaunchDescription.swift
- outbox.ts
- enrollment-gate.ts
- http/commands.ts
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
- currentAssignment
- work.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- goal-reviews.ts
- resume-after-sign-in.ts
- refresh-issue-state.cjs
- rate-limit-samples.ts
- preferences-store.ts
- Coordinator
- provider-files.ts
- validate-stage.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- launch-description.ts
- project-bindings.ts
- assignments.ts
- reader-profiles.ts
- spawn-command.ts
- ticket-evidence.ts
- run.ts
- it-report.ts
- retrospective-subject.ts
- .getEffect
- fact-bounds.ts
- completed-checkpoints.ts
- DataPack
- owned-artifact.ts
- fault
- hashlib
- restart-writer.ts
- reader_result.py
- reconcile-merges.cjs
- call-ledger.ts
- delivery-authority.ts
- ForwardingState
- observe-github-merges.ts
- diagnostic-snapshot.ts
- pr-discovery.ts
- packet-image.ts
- session-coverage.ts
- inventoryFault
- redact-evidence.ts
- connectWith
- release-marker-policy.ts
- telemetry/report.ts
- maintenance-verified-draft.ts
- cpio-newc.ts
- timed-statements.ts
- capture-session-clone.py
- Foundation
- http/context.ts
- pre-push-boundary.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- serve-graph.cjs
- MachineConfiguration.swift
- command-registry.ts
- validate_pr_body.cjs
- interrupted-work-recovery.ts
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- JiraWorklogTransport
- session-snapshot-cleanup.ts
- derive_material
- routing.js
- push-credentials.ts
- stale-draft/facts.ts
- slack-supersession.ts
- incidents/routes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- cli.ts
- shared.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 562 edges
2. `TicketJob` - 302 edges
3. `digest()` - 218 edges
4. `GitHubDelivery` - 169 edges
5. `command()` - 169 edges
6. `holdReason()` - 157 edges
7. `currentAssignment()` - 135 edges
8. `artifact()` - 133 edges
9. `OfficeSnapshot` - 125 edges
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

## Communities (220 total, 11 thin omitted)

### Community 0 - "requests.ts"
Cohesion: 0.10
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 1 - "continuation-evidence.ts"
Cohesion: 0.05
Nodes (107): PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+99 more)

### Community 2 - "GitHubDelivery"
Cohesion: 0.06
Nodes (66): GitHubDelivery, observe(), CorrectionInput, assertAutomationEffects(), observeAutomationMerge(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus() (+58 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (96): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+88 more)

### Community 4 - "TicketJob"
Cohesion: 0.04
Nodes (128): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), containedFile(), writerRestartInstruction(), assertNoModelFallback(), findingsBlock() (+120 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (105): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+97 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (111): SendMessage, Outbox(), FeatureList(), FeatureWorkspace(), blockedSummary(), ServiceHealthPanel(), followUp(), labels (+103 more)

### Community 7 - "Store"
Cohesion: 0.06
Nodes (63): Assignment, jiraText(), descriptionPreimage(), plain(), approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder() (+55 more)

### Community 8 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 9 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (56): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+48 more)

### Community 11 - "holdReason"
Cohesion: 0.06
Nodes (93): boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), partialLocalCleanupCandidate(), adoptCandidate(), reported, Scope, advisoryPM() (+85 more)

### Community 12 - "ref_node_crypto"
Cohesion: 0.15
Nodes (24): packedConsumerPnpmRepair(), sha256(), commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, assertQuestionVisibility() (+16 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+58 more)

### Community 14 - "worker-sandbox-run.ts"
Cohesion: 0.08
Nodes (51): timeoutsValid(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+43 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (66): initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+58 more)

### Community 16 - "index.tsx"
Cohesion: 0.06
Nodes (84): FeatureRound, ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+76 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.05
Nodes (72): maintenancePolicies(), assignmentExists(), AssignmentRecord, issueNumber(), kinds, overlappingAssignment(), previouslyAssigned(), captureMaintenanceStep() (+64 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (66): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+58 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (71): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+63 more)

### Community 20 - "resume-outcome.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.08
Nodes (85): restartStoppedWriters(), unchangedSinceAccepted(), admissible(), OWN_RECONCILIATION, canonical(), eventId(), redactEvidence(), assessResumes() (+77 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (66): observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf() (+58 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (76): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner() (+68 more)

### Community 24 - "EffectIntent"
Cohesion: 0.13
Nodes (14): Write, FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, GitHubIssuePublisher, number() (+6 more)

### Community 25 - "completedExecution"
Cohesion: 0.06
Nodes (70): removeAdoptedClone(), namedRepairIds(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion() (+62 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.07
Nodes (63): claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal, Envelope, finishCodex() (+55 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (64): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), CompletionReader, add() (+56 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "api-routes.ts"
Cohesion: 0.11
Nodes (34): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), readNotices(), incidentsRoute(), resumeSwitch(), SwitchChange, settlementRoute() (+26 more)

### Community 30 - "agents.ts"
Cohesion: 0.05
Nodes (50): implementationWorkerContext(), RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation(), StageContinuation (+42 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.06
Nodes (72): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), expectedWait(), StopFacts, incidentNotices(), NOTICE_KINDS (+64 more)

### Community 32 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (49): jiraQueueProgress(), nextStage(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, FeatureWorkspaceProps, OfficeSnapshot (+41 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 34 - "jiraBinding"
Cohesion: 0.09
Nodes (56): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+48 more)

### Community 35 - "DrawerTopic.tsx"
Cohesion: 0.21
Nodes (20): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+12 more)

### Community 36 - "assignment-poll.ts"
Cohesion: 0.10
Nodes (30): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED (+22 more)

### Community 37 - "Outbox.tsx"
Cohesion: 0.07
Nodes (44): knowledgeOutbox(), Conversation(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+36 more)

### Community 38 - "projects.ts"
Cohesion: 0.05
Nodes (67): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt (+59 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (61): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+53 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.09
Nodes (20): Clock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+12 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (40): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+32 more)

### Community 42 - "Ticket"
Cohesion: 0.09
Nodes (36): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+28 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 45 - "jiraBinding"
Cohesion: 0.17
Nodes (10): contentSchema(), JiraIssuePublisher, Transition, checkMail(), drainMail(), requestMail(), publicationDescription(), ingest() (+2 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (73): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), conversationResolved() (+65 more)

### Community 47 - "coordination.ts"
Cohesion: 0.08
Nodes (45): reconcileNoticeConfirmations(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), admitQueuedReview(), compatible(), dependencyCompletionKey(), dependencyEligibility() (+37 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+43 more)

### Community 49 - "App.tsx"
Cohesion: 0.04
Nodes (63): BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants (+55 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+40 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (52): requestDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+44 more)

### Community 52 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (49): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), retire(), RollupResult, RollupResultSchema (+41 more)

### Community 53 - "overseer/commands.ts"
Cohesion: 0.06
Nodes (53): guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition, count (+45 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.09
Nodes (54): bootPart(), GuestLaunchInput, NODE_READ_FILES, PacketFileFacts, writePacketImage(), checkScratchDisk(), createScratchDisk(), readSector() (+46 more)

### Community 55 - "cec-reads.ts"
Cohesion: 0.07
Nodes (44): intakeEnumeration(), intakeMembership(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance() (+36 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 57 - ".transaction"
Cohesion: 0.10
Nodes (38): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+30 more)

### Community 58 - "pass.ts"
Cohesion: 0.09
Nodes (43): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+35 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "Store"
Cohesion: 0.09
Nodes (34): DependabotPR, dependabotPR(), openDependabotPulls(), refusal(), adoptDependencyBot(), adoptOne(), DependencyBot, Guard (+26 more)

### Community 62 - "demand-facts.ts"
Cohesion: 0.15
Nodes (20): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), distinct(), identity() (+12 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (56): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+48 more)

### Community 64 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 65 - "ref_zod"
Cohesion: 0.15
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext, Health, IdleObservation (+3 more)

### Community 66 - "subjectKey"
Cohesion: 0.04
Nodes (76): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), clip(), clipLapse(), evidencePacket(), ordered() (+68 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (32): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+24 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+46 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (62): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+54 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.12
Nodes (57): unsettledFor(), draftProvenanceRead(), harnessDraft(), remoteRefs(), integratePublishedTarget(), packet, sha, pushAnchor() (+49 more)

### Community 72 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 73 - "incidents.ts"
Cohesion: 0.05
Nodes (73): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, PacketInput, digest(), fingerprint() (+65 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "notifications.ts"
Cohesion: 0.09
Nodes (31): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+23 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (42): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+34 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (22): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+14 more)

### Community 79 - "launcher-run.ts"
Cohesion: 0.09
Nodes (31): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+23 more)

### Community 80 - "index.ts"
Cohesion: 0.08
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+17 more)

### Community 81 - "run-model.ts"
Cohesion: 0.09
Nodes (36): LedgerOptions, AttributedFailure, InvocationResult, GroupState, retireStaged(), RotationEvidence, claudeOutcome(), codexOutcome() (+28 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.06
Nodes (49): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+41 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.13
Nodes (34): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+26 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (34): DATA, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+26 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.10
Nodes (44): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+36 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+26 more)

### Community 89 - "build-image.ts"
Cohesion: 0.08
Nodes (35): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions (+27 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+36 more)

### Community 91 - "runner-routes.ts"
Cohesion: 0.19
Nodes (15): FAILURE_ID, HaltReport, absent(), HaltResult, RunnerReports, failure(), halt(), parse() (+7 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 93 - "halt-report.ts"
Cohesion: 0.11
Nodes (32): classify(), recordRunnerFailure(), Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), LINE_LIMIT (+24 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.06
Nodes (36): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, retrospectivePrompt() (+28 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+22 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 100 - "office-client.ts"
Cohesion: 0.10
Nodes (27): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+19 more)

### Community 101 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (29): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+21 more)

### Community 104 - "contract.ts"
Cohesion: 0.22
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+16 more)

### Community 106 - "workKey"
Cohesion: 0.06
Nodes (56): StoppedWriter, initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+48 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.09
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 108 - "offices.ts"
Cohesion: 0.09
Nodes (14): servedOutbox(), QuestionNotifications, isNotice(), leadershipContext(), queueLessonIssueCheck(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+6 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (28): main(), parse(), connections(), fs, main(), path, fs, main() (+20 more)

### Community 110 - "indeterminate"
Cohesion: 0.12
Nodes (34): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+26 more)

### Community 111 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 112 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "quota-governor.ts"
Cohesion: 0.13
Nodes (19): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaHold (+11 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 118 - "cec.ts"
Cohesion: 0.08
Nodes (43): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA() (+35 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "runner-root.ts"
Cohesion: 0.16
Nodes (26): resolveCliRoot(), LOOPBACK, privateDirectories(), RunnerPaths, runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin() (+18 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "outbox.ts"
Cohesion: 0.07
Nodes (50): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems(), sameOwnerSteps() (+42 more)

### Community 124 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (24): continueImplementation(), dispatchNightly(), drainDelivery(), startPilot(), eligibility(), approvedDelivery(), bindDelivery(), featureDeliveryContext() (+16 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.13
Nodes (22): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), saveHumanAssignee(), normalizeStatement(), configureKnowledge(), declineLessonIssue(), reactivateLesson() (+14 more)

### Community 126 - "publish-pr.ts"
Cohesion: 0.16
Nodes (22): retryRead(), hasForwardReceipt(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, publicationRefs(), pullRequestObservation(), developerPRContent() (+14 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (22): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+14 more)

### Community 129 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 132 - "engine.ts"
Cohesion: 0.06
Nodes (10): enableNightly(), FeatureReviewRunner, FeatureWorkflow, noQuotaHold, ResumeProject, drainMaintenance(), reconcileMaintenance(), requestMaintenance() (+2 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.08
Nodes (44): accounting, DeliverySubject, nonDelivery, originalReads, CARD_READ_ARGS, validCardRead(), assertDraftClaimHistory(), linkDraftIssue() (+36 more)

### Community 137 - "work.ts"
Cohesion: 0.09
Nodes (35): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+27 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (36): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+28 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 141 - "plans.cjs"
Cohesion: 0.13
Nodes (33): fromArgs(), digest(), ensureInside(), remoteSlug(), slash(), wikiPath(), titleFromBody(), association() (+25 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (22): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+14 more)

### Community 143 - "resume-after-sign-in.ts"
Cohesion: 0.19
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.17
Nodes (28): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+20 more)

### Community 145 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (26): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+18 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.13
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 149 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "launch-description.ts"
Cohesion: 0.17
Nodes (17): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+9 more)

### Community 155 - "project-bindings.ts"
Cohesion: 0.09
Nodes (39): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+31 more)

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (45): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+37 more)

### Community 157 - "reader-profiles.ts"
Cohesion: 0.15
Nodes (20): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CLAUDE_EFFORTS, CLAUDE_TOOLS (+12 more)

### Community 158 - "spawn-command.ts"
Cohesion: 0.22
Nodes (13): childEnvironment(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl() (+5 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (33): Connection, twgConnection(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState (+25 more)

### Community 160 - "run.ts"
Cohesion: 0.22
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 161 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 163 - ".getEffect"
Cohesion: 0.09
Nodes (34): defaultPickupStatus(), diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, executeGitHubWrite(), reconcileGitHubWrite(), writerRefused() (+26 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "completed-checkpoints.ts"
Cohesion: 0.53
Nodes (5): brainCheckpointCompletion(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints(), settledRun()

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "owned-artifact.ts"
Cohesion: 0.29
Nodes (9): investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), acceptedCheckpointResult(), readOwnedSessionArtifact() (+1 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "restart-writer.ts"
Cohesion: 0.31
Nodes (10): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES, WriterRestartCandidate, writerRestartCandidate() (+2 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 174 - "delivery-authority.ts"
Cohesion: 0.14
Nodes (27): writerRestartPending(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, requireDeliveryAuthority(), deliveryIntakeBlocker(), gateRegisteredDelivery() (+19 more)

### Community 176 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 177 - "diagnostic-snapshot.ts"
Cohesion: 0.27
Nodes (10): itChatPrompt(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), nativeDeliveryResolved(), itAgent(), itDiagnostics(), followUpStatus() (+2 more)

### Community 178 - "pr-discovery.ts"
Cohesion: 0.26
Nodes (9): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), hasRoutingRefs(), LinkedPickup, live(), refreshDependencies() (+1 more)

### Community 179 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 180 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (21): deliveryRetryDecisions(), lastFailedMailCheck(), lastMailCheckOutcome(), LANES, observeProjects(), Projected, AWS_KEY_ID, JSON_WEB_TOKEN (+13 more)

### Community 183 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.23
Nodes (15): TelemetryRow, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 186 - "maintenance-verified-draft.ts"
Cohesion: 0.35
Nodes (8): maintenanceVerifiedDraft(), returnDraftToPromotion(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup(), settledDraftStep(), Step

### Community 187 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 188 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "http/context.ts"
Cohesion: 0.09
Nodes (16): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+8 more)

### Community 192 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 197 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "interrupted-work-recovery.ts"
Cohesion: 0.38
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.09
Nodes (45): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+37 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "push-credentials.ts"
Cohesion: 0.19
Nodes (14): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+6 more)

### Community 214 - "stale-draft/facts.ts"
Cohesion: 0.29
Nodes (8): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftBinding, UnsentDraftRecovery, StopReason

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (65): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+57 more)

### Community 229 - "shared.ts"
Cohesion: 0.03
Nodes (133): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+125 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1661 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `requests.ts`, `continuation-evidence.ts`, `GitHubDelivery`, `write-boundary.ts`, `TicketJob`, `Store`, `outbox.ts`, `holdReason`, `ref_node_crypto`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `EffectIntent`, `completedExecution`, `run-accounting.ts`, `api-routes.ts`, `agents.ts`, `OfficeSnapshot`, `OfficeScene.tsx`, `jiraBinding`, `trial-comment.ts`, `scheduler.ts`, `Ticket`, `poll-timings.ts`, `jiraBinding`, `blocker-followups.ts`, `coordination.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `weekly-rollup.ts`, `cec-reads.ts`, `provider-observation.ts`, `.transaction`, `demand-facts.ts`, `superseded-wiki-pr.ts`, `subjectKey`, `conversations/conversations.ts`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `incidents.ts`, `notifications.ts`, `tracking-issue.ts`, `investigations/ledger.ts`, `record-trigger.ts`, `handsOff`, `controller-runtime.ts`, `jira-time.ts`, `pr-observation-graphql.ts`, `workKey`, `offices.ts`, `indeterminate`, `session-bridge.ts`, `quota-governor.ts`, `cec.ts`, `cost-ledger.ts`, `outbox.ts`, `enrollment-gate.ts`, `http/commands.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-attempts.ts`, `original-git.ts`, `engine.ts`, `currentAssignment`, `work.ts`, `follow-production.ts`, `goal-reviews.ts`, `resume-after-sign-in.ts`, `validate-stage.ts`, `state-parts.ts`, `project-bindings.ts`, `assignments.ts`, `ticket-evidence.ts`, `run.ts`, `retrospective-subject.ts`, `.getEffect`, `completed-checkpoints.ts`, `owned-artifact.ts`, `restart-writer.ts`, `delivery-authority.ts`, `observe-github-merges.ts`, `diagnostic-snapshot.ts`, `pr-discovery.ts`, `redact-evidence.ts`, `maintenance-verified-draft.ts`, `interrupted-work-recovery.ts`, `push-credentials.ts`, `stale-draft/facts.ts`, `shared.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `requests.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10030165912518854 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `requests.ts`, `original-git.ts`, `continuation-evidence.ts`, `write-boundary.ts`, `engine.ts`, `TicketJob`, `GitHubDelivery`, `jira-attempts.ts`, `currentAssignment`, `outbox.ts`, `worker-sandbox-run.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `rate-limit-samples.ts`, `validate-stage.ts`, `bot-redo/request.ts`, `EffectIntent`, `completedExecution`, `project-bindings.ts`, `assignments.ts`, `api-routes.ts`, `agents.ts`, `ticket-evidence.ts`, `jiraBinding`, `.getEffect`, `completed-checkpoints.ts`, `Ticket`, `poll-timings.ts`, `jiraBinding`, `coordination.ts`, `marker-correction.ts`, `weekly-rollup.ts`, `redact-evidence.ts`, `connectWith`, `provider-observation.ts`, `.transaction`, `Store`, `worker-runtime.ts`, `command-registry.ts`, `notifications.ts`, `deploy-command.ts`, `salvage-worktree.ts`, `tracking-issue.ts`, `index.ts`, `controller-runtime.ts`, `jira-time.ts`, `incidents/routes.ts`, `deploy-plan.ts`, `shared.ts`, `extract-worker.mjs`, `workKey`, `metered-runner.ts`, `session-bridge.ts`, `quota-governor.ts`, `cost-ledger.ts`, `http/commands.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `continuation-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05376476377952756 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `requests.ts`, `continuation-evidence.ts`, `GitHubDelivery`, `original-git.ts`, `cx`, `currentAssignment`, `outbox.ts`, `holdReason`, `scheduled-captures.ts`, `index.tsx`, `digest`, `ref_node_crypto`, `validate-stage.ts`, `advance-metadata-park.ts`, `bot-redo/request.ts`, `completedExecution`, `stopped-record.ts`, `OfficeSnapshot`, `retrospective-subject.ts`, `fact-bounds.ts`, `trial-comment.ts`, `scheduler.ts`, `restart-writer.ts`, `delivery-authority.ts`, `coordination.ts`, `observe-github-merges.ts`, `marker-correction.ts`, `pr-discovery.ts`, `blocker-followups.ts`, `maintenance-verified-draft.ts`, `Store`, `superseded-wiki-pr.ts`, `scheduled-work.ts`, `unsent-draft/resume.ts`, `interrupted-work-recovery.ts`, `tracking-issue.ts`, `record-trigger.ts`, `handsOff`, `stale-draft/facts.ts`, `shared.ts`, `workKey`, `metered-runner.ts`, `outbox.ts`, `enrollment-gate.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.056175047338523035 - nodes in this community are weakly interconnected._