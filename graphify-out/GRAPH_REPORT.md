# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1612 files · ~760,629 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9634 nodes · 40844 edges · 215 communities (205 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1273 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5ed7d6d0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- closeout-recovery.ts
- ref_node_path
- shared.ts
- tracking-issue.ts
- superseded-wiki-pr.ts
- triage.ts
- cx
- process.ts
- incidents.ts
- launcher-run.ts
- outbox.ts
- pre-push-boundary.ts
- Coordinator
- MapView.tsx
- sandbox-qualification.ts
- project-graphql.ts
- index.tsx
- accessibility-sources.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- EffectIntent
- dependency-bots/adopt.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- security.ts
- work-summary.ts
- stopped-record.ts
- StageResult
- OfficeScene.tsx
- jiraBinding
- GitHubDelivery
- project-bindings.ts
- DrawerTopic.tsx
- weekly-rollup.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- metadata-park-words.ts
- poll-timings.ts
- budget-ledger.ts
- runner-routes.ts
- blocker-followups.ts
- coordination.ts
- marker-interruption.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- pr-discovery.ts
- build-image.ts
- agents.ts
- engine.ts
- .transaction
- Ticket
- lesson-selection.ts
- Refused
- workKey
- quota-governor.ts
- runner-root.ts
- features.ts
- deployment-fence.ts
- outbox.ts
- Role
- sanitize
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- route-activation.ts
- subjectKey
- guest-identity.ts
- observe-github-merges.ts
- constellation-runtime.ts
- Conversation.tsx
- investigations/ledger.ts
- api-routes.ts
- MaintenanceRun
- Goals.tsx
- work.ts
- record-trigger.ts
- cases.ts
- assignment-poll.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- kernel-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- office-client.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- follow-production.ts
- admit-improvement.ts
- time-ledger.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- call-scope.ts
- Offices
- common.cjs
- marker-correction.ts
- writer-attribution.ts
- projects.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- FeatureWorkflow
- cost-ledger.ts
- ref_node_child_process
- pass.ts
- LaunchDescription.swift
- office-config.ts
- offices.ts
- launch.mjs
- write-boundary.ts
- time-scope.ts
- jira-attempts.ts
- publish-pr.ts
- viewer.js
- refresh-issue-state.cjs
- link-draft-issue.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- assignment.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- image-inputs.ts
- plans.cjs
- npm-inventory.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- ref_zod
- preferences-store.ts
- cpio-newc.ts
- provider-files.ts
- bound-writer.ts
- sanitizeObject
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- OfficeConfigView.tsx
- azure.ts
- assignments.ts
- reader-profiles.ts
- gzip-members.ts
- OfficeProject
- restart-writer.ts
- retire.ts
- serve-graph.cjs
- enrollment-gate.ts
- fact-bounds.ts
- tarEntries
- DataPack
- OfficeSnapshot
- fault
- hashlib
- timed-statements.ts
- reader_result.py
- reconcile-merges.cjs
- unsent-draft.ts
- check-job-agreement.ts
- install-service.mjs
- JiraWorklogTransport
- qa-plan-retry.ts
- restoreInPlace
- packet-image.ts
- Store
- inventoryFault
- redact-evidence.ts
- diagnostic-snapshot.ts
- release-marker-policy.ts
- telemetry/report.ts
- BoardRecoveryConflict
- interrupted-work-recovery.ts
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- image-scan.ts
- DeviceSlice
- cpio_newc
- MachineConfiguration.swift
- validate_pr_body.cjs
- .emit
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- release-unpark.ts
- ref_node_crypto
- release-floor.ts
- session-snapshot-cleanup.ts
- derive_material
- routing.js
- push-credentials.ts
- claude-session-inventory.ts
- slack-supersession.ts
- incidents/routes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- qa-case-attestation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 573 edges
2. `TicketJob` - 311 edges
3. `digest()` - 247 edges
4. `GitHubDelivery` - 174 edges
5. `command()` - 171 edges
6. `holdReason()` - 157 edges
7. `currentAssignment()` - 151 edges
8. `artifact()` - 141 edges
9. `OfficeSnapshot` - 125 edges
10. `StageResult` - 124 edges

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

## Communities (215 total, 10 thin omitted)

### Community 0 - "closeout-recovery.ts"
Cohesion: 0.12
Nodes (38): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+30 more)

### Community 1 - "ref_node_path"
Cohesion: 0.03
Nodes (217): MISSING_SAVED_PLAN, recoverCTOInput(), PrerequisitesSchema, partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+209 more)

### Community 2 - "shared.ts"
Cohesion: 0.03
Nodes (182): writerRestartInstruction(), StoppedWriter, assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), findingsBlock(), requireDeliveryAuthority(), assertDeliveryMayMutate() (+174 more)

### Community 3 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (48): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+40 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (104): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+96 more)

### Community 6 - "cx"
Cohesion: 0.06
Nodes (110): OfficeProposal, RetrospectiveRecord, WeeklyRollup, DailyCTOSummary, Outbox(), FeatureList(), FeatureOverview(), FeatureWorkspace() (+102 more)

### Community 7 - "process.ts"
Cohesion: 0.07
Nodes (62): jiraText(), approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt() (+54 more)

### Community 8 - "incidents.ts"
Cohesion: 0.08
Nodes (45): ObservedIncident, ObservedSubject, incidentId(), details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance() (+37 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 10 - "outbox.ts"
Cohesion: 0.10
Nodes (53): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+45 more)

### Community 11 - "pre-push-boundary.ts"
Cohesion: 0.24
Nodes (12): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+4 more)

### Community 12 - "Coordinator"
Cohesion: 0.07
Nodes (11): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), intakeUnderWay(), requeueParkedCardRefusals(), withGitHubSource(), coordination() (+3 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.07
Nodes (56): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+48 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (86): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, errorCode(), prepareReaderInput(), ReaderFiles (+78 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.10
Nodes (56): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+48 more)

### Community 16 - "index.tsx"
Cohesion: 0.09
Nodes (54): authors, FeatureConversation(), QuestionRound(), SaveFeedback(), TONE, GoalNoticeForm(), HumanAssigneeForm(), MergeCloseoutForm() (+46 more)

### Community 17 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (52): maintenancePolicies(), GitHubOperations, validateGitHubIssue(), humanDefaultAssignee(), writerRefused(), writerSuccessor(), captureMaintenanceStep(), accessibilitySources() (+44 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+66 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (79): ctoInputIdentityMatches(), ctoInputRecovered(), runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory (+71 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.08
Nodes (86): canonical(), eventId(), redactEvidence(), admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress() (+78 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (69): assertAutomationAuthority(), observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+61 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (66): ProjectCard, admittedOwners(), defaultPickupStatus(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+58 more)

### Community 24 - "EffectIntent"
Cohesion: 0.08
Nodes (25): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), Write (+17 more)

### Community 25 - "dependency-bots/adopt.ts"
Cohesion: 0.10
Nodes (29): adoptDependabot(), DependabotPR, dependabotPR(), openDependabotPulls(), refusal(), adoptDependencyBot(), adoptOne(), DependencyBot (+21 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (115): LedgerOptions, AttributedFailure, NotDispatched, PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn() (+107 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (61): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+53 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "security.ts"
Cohesion: 0.07
Nodes (33): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+25 more)

### Community 30 - "work-summary.ts"
Cohesion: 0.08
Nodes (50): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_LABELS, STAGE_ROLE, envelopeCard (+42 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.06
Nodes (69): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, digest(), fingerprint() (+61 more)

### Community 32 - "StageResult"
Cohesion: 0.05
Nodes (68): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), containedFile(), currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore() (+60 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 34 - "jiraBinding"
Cohesion: 0.10
Nodes (56): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+48 more)

### Community 35 - "GitHubDelivery"
Cohesion: 0.05
Nodes (64): GitHubDelivery, closeoutRequestResolved(), metadataRequestResolved(), preparationRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, CoverageRow (+56 more)

### Community 36 - "project-bindings.ts"
Cohesion: 0.11
Nodes (33): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), parksInJira(), postDevUpdate() (+25 more)

### Community 37 - "DrawerTopic.tsx"
Cohesion: 0.15
Nodes (25): createConversationDrafts(), SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb() (+17 more)

### Community 38 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (27): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+19 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (61): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+53 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.07
Nodes (26): Clock, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+18 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (36): ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts, ROLLED_BACK (+28 more)

### Community 42 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (60): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+52 more)

### Community 45 - "runner-routes.ts"
Cohesion: 0.16
Nodes (19): FAILURE_ID, failure(), halt(), parse(), readFailure(), REPORT_LIMIT, runnerRoute(), writeFailure() (+11 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), conversationResolved() (+44 more)

### Community 47 - "coordination.ts"
Cohesion: 0.06
Nodes (44): dependencyCompletionKey(), resumingDraft(), deliverySource(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainFollowup, BrainMaintenance, BrainResult (+36 more)

### Community 48 - "marker-interruption.ts"
Cohesion: 0.16
Nodes (23): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+15 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (55): LessonsView(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants (+47 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (48): requestDelivery(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+40 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (37): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+29 more)

### Community 53 - "pr-discovery.ts"
Cohesion: 0.14
Nodes (18): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), pinCourierAccount(), pinCourier, pinCourierIdentityRefusal(), pinCourierVerifiedCommit() (+10 more)

### Community 54 - "build-image.ts"
Cohesion: 0.05
Nodes (83): bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions, BuildReport (+75 more)

### Community 55 - "agents.ts"
Cohesion: 0.06
Nodes (44): implementationWorkerContext(), RefusedQAResult, CECReadbackSchema, READBACK_OWNER_SCOPE, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS (+36 more)

### Community 56 - "engine.ts"
Cohesion: 0.06
Nodes (36): correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), ResumeProject, drainMaintenance() (+28 more)

### Community 57 - ".transaction"
Cohesion: 0.09
Nodes (49): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), FeatureCommandSchema, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+41 more)

### Community 58 - "Ticket"
Cohesion: 0.04
Nodes (74): carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, movedHeadNote(), cecPrompt(), cecIntakePrompt() (+66 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "workKey"
Cohesion: 0.08
Nodes (37): AdmissionOwners, matchingOwner(), issueKey(), observePrerequisites(), PrerequisiteSchema, mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot() (+29 more)

### Community 62 - "quota-governor.ts"
Cohesion: 0.09
Nodes (40): boardReadFailure(), withGitHubOperation(), GitHubMonitor, githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail() (+32 more)

### Community 63 - "runner-root.ts"
Cohesion: 0.16
Nodes (26): privateDirectories(), runnerPaths(), ancestry(), assertDirectoryOrAbsent(), checkDatabaseFiles(), CHECKOUT, checkOwnedFile(), code() (+18 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 65 - "deployment-fence.ts"
Cohesion: 0.32
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest()

### Community 66 - "outbox.ts"
Cohesion: 0.04
Nodes (78): currentOutbox(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), ConversationRetry (+70 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 68 - "sanitize"
Cohesion: 0.08
Nodes (31): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+23 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+36 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (48): savedStageCompletion(), SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentSubject(), assertBriefingScope(), clearUnblockBrief(), key() (+40 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.12
Nodes (59): unsettledFor(), boardRecoveryDraft(), draftProvenanceRead(), harnessDraft(), assertExistingPublication(), ExistingPublicationConflict, remoteRefs(), Execute (+51 more)

### Community 72 - "route-activation.ts"
Cohesion: 0.07
Nodes (56): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+48 more)

### Community 73 - "subjectKey"
Cohesion: 0.07
Nodes (53): attributedRecords(), foldsItsRun(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+45 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "Conversation.tsx"
Cohesion: 0.19
Nodes (15): ChatMarkdown(), Conversation(), ConversationDraft, isLessonDecision(), ChatMarkdown, MessageText(), blocker(), recommendedReply() (+7 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (43): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution() (+35 more)

### Community 79 - "api-routes.ts"
Cohesion: 0.13
Nodes (26): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), goalHistory(), saveGoal(), apiRoute(), RequestContext (+18 more)

### Community 80 - "MaintenanceRun"
Cohesion: 0.08
Nodes (32): CheckpointEligibility, BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+24 more)

### Community 81 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+13 more)

### Community 82 - "work.ts"
Cohesion: 0.14
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.07
Nodes (55): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+47 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (65): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext (+57 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (19): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive() (+11 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.10
Nodes (43): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+35 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.16
Nodes (20): RFC-9580, AdmittedInput, buildGuestImage(), publishBuildArtifacts(), pythonTestCases(), BuilderDataPack, builderDataPack(), CLAUDE_PRIMARY_FINGERPRINT (+12 more)

### Community 89 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 90 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), ROOT, runtimeRevision(), PIN_ENTRY, pinCommand(), BUILD_ENV, buildRelease() (+39 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.09
Nodes (25): incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY, newer() (+17 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 93 - "office-client.ts"
Cohesion: 0.05
Nodes (48): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), HaltReport, forwardFailures(), forwardIntent(), ForwardSummary (+40 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.04
Nodes (56): normalizeStatement(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+48 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.18
Nodes (19): AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+11 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 100 - "admit-improvement.ts"
Cohesion: 0.16
Nodes (21): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementIntakeGate(), improvementManifest() (+13 more)

### Community 101 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (29): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fs (+21 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.13
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+13 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (45): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+37 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (70): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+62 more)

### Community 108 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, CommittedBrain, mirrorOfficeKnowledge(), projectById(), Offices, markCaptureStart(), SessionBridge

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (28): main(), parse(), connections(), fs, main(), path, fs, main() (+20 more)

### Community 110 - "marker-correction.ts"
Cohesion: 0.08
Nodes (66): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+58 more)

### Community 111 - "writer-attribution.ts"
Cohesion: 0.23
Nodes (12): attributedThread(), createdAt(), dayDirs(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), nativeFileIdentity() (+4 more)

### Community 112 - "projects.ts"
Cohesion: 0.06
Nodes (59): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath() (+51 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.11
Nodes (28): OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+20 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 118 - "FeatureWorkflow"
Cohesion: 0.18
Nodes (4): FeatureReviewRunner, FeatureWorkflow, OfficeCapacity, WorkerRuntime

### Community 119 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "pass.ts"
Cohesion: 0.04
Nodes (113): FailureEvent, failureLine(), LINE_LIMIT, reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot() (+105 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "office-config.ts"
Cohesion: 0.13
Nodes (19): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), ServiceContext, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary() (+11 more)

### Community 124 - "offices.ts"
Cohesion: 0.22
Nodes (8): assertQuestionVisibility(), pendingQuestions(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, InFlightOperations

### Community 125 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 126 - "write-boundary.ts"
Cohesion: 0.05
Nodes (61): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+53 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.13
Nodes (20): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+12 more)

### Community 129 - "publish-pr.ts"
Cohesion: 0.11
Nodes (32): retryRead(), Classification, hasForwardReceipt(), createdContentSha256(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+24 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 132 - "link-draft-issue.ts"
Cohesion: 0.23
Nodes (12): NOT_AT_TARGET, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), saved(), validCardRead(), assertDraftClaimHistory(), linkDraftIssue() (+4 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.05
Nodes (78): readBoundRecovery(), readBoundResult(), inspect(), namedRepairIds(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryIntakeBlocker() (+70 more)

### Community 137 - "assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "image-inputs.ts"
Cohesion: 0.14
Nodes (13): AlpineExpectation, ALPINE_INDEXES, ALPINE_KEY, AlpinePackageInput, checkImageInputs(), CODEX_INPUTS, CODEX_SIGNER, HOSTS (+5 more)

### Community 141 - "plans.cjs"
Cohesion: 0.13
Nodes (33): fromArgs(), digest(), ensureInside(), remoteSlug(), slash(), wikiPath(), titleFromBody(), association() (+25 more)

### Community 142 - "npm-inventory.ts"
Cohesion: 0.25
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), BrowserPage, browserPages() (+11 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.17
Nodes (28): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+20 more)

### Community 145 - "ref_zod"
Cohesion: 0.27
Nodes (9): ActiveRelease, readActiveRelease(), recordActive(), releasePaths(), Health, IdleObservation, IdleResult, waitIdle() (+1 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 147 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.17
Nodes (16): admitInputs(), InputAdmissionError, readAdmitted(), archiveExecutable(), Admitted, admittedBinaries(), Binary, BWRAP_PATH (+8 more)

### Community 149 - "bound-writer.ts"
Cohesion: 0.39
Nodes (9): boundCheckFiles(), checkDirectory(), directory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, proveBoundWriter() (+1 more)

### Community 150 - "sanitizeObject"
Cohesion: 0.14
Nodes (17): sanitizeObject(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+9 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 155 - "azure.ts"
Cohesion: 0.10
Nodes (35): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+27 more)

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (52): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+44 more)

### Community 157 - "reader-profiles.ts"
Cohesion: 0.08
Nodes (32): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+24 more)

### Community 158 - "gzip-members.ts"
Cohesion: 0.27
Nodes (8): RFC-1952, ArchiveExecutable, CODEX_ARCHIVE_LIMITS, GZIP_LIMITS, GzipError, GzipMember, gzipMembers(), headerEnd()

### Community 159 - "OfficeProject"
Cohesion: 0.15
Nodes (23): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+15 more)

### Community 160 - "restart-writer.ts"
Cohesion: 0.18
Nodes (19): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+11 more)

### Community 161 - "retire.ts"
Cohesion: 0.29
Nodes (8): retirementAction, inspectDashboard(), enqueueDashboardRetirement(), Intent, original(), retireDashboard(), DashboardReceipt, DashboardRetirement

### Community 162 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 163 - "enrollment-gate.ts"
Cohesion: 0.20
Nodes (23): dispatchNightly(), eligibility(), compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet(), approvedDelivery(), bindDelivery() (+15 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "tarEntries"
Cohesion: 0.44
Nodes (8): checksumOk(), normalizedPath(), octal(), paxRecords(), TAR_LIMITS, tarEntries(), TarError, text()

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (50): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+42 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "unsent-draft.ts"
Cohesion: 0.39
Nodes (6): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery

### Community 174 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 175 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 177 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "packet-image.ts"
Cohesion: 0.18
Nodes (16): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+8 more)

### Community 180 - "Store"
Cohesion: 0.04
Nodes (79): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+71 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "redact-evidence.ts"
Cohesion: 0.17
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 183 - "diagnostic-snapshot.ts"
Cohesion: 0.17
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+9 more)

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 188 - "interrupted-work-recovery.ts"
Cohesion: 0.38
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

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

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - ".emit"
Cohesion: 0.06
Nodes (50): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+42 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.09
Nodes (54): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deploy() (+46 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 206 - "ref_node_crypto"
Cohesion: 0.13
Nodes (15): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+7 more)

### Community 207 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (68): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+60 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1679 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `closeout-recovery.ts`, `ref_node_path`, `shared.ts`, `tracking-issue.ts`, `superseded-wiki-pr.ts`, `process.ts`, `incidents.ts`, `outbox.ts`, `Coordinator`, `project-graphql.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `EffectIntent`, `dependency-bots/adopt.ts`, `run-accounting.ts`, `stopped-record.ts`, `StageResult`, `OfficeScene.tsx`, `jiraBinding`, `GitHubDelivery`, `project-bindings.ts`, `weekly-rollup.ts`, `trial-comment.ts`, `scheduler.ts`, `poll-timings.ts`, `blocker-followups.ts`, `coordination.ts`, `marker-interruption.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `pr-discovery.ts`, `agents.ts`, `engine.ts`, `.transaction`, `Ticket`, `workKey`, `quota-governor.ts`, `outbox.ts`, `sanitize`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `route-activation.ts`, `subjectKey`, `observe-github-merges.ts`, `investigations/ledger.ts`, `api-routes.ts`, `MaintenanceRun`, `record-trigger.ts`, `assignment-poll.ts`, `controller-runtime.ts`, `jira-time.ts`, `knowledge.ts`, `follow-production.ts`, `admit-improvement.ts`, `time-ledger.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `Offices`, `marker-correction.ts`, `session-bridge.ts`, `it-specialist.ts`, `FeatureWorkflow`, `cost-ledger.ts`, `offices.ts`, `write-boundary.ts`, `time-scope.ts`, `jira-attempts.ts`, `publish-pr.ts`, `link-draft-issue.ts`, `currentAssignment`, `sign-in-unpark.ts`, `bound-writer.ts`, `sanitizeObject`, `azure.ts`, `assignments.ts`, `OfficeProject`, `restart-writer.ts`, `enrollment-gate.ts`, `OfficeSnapshot`, `diagnostic-snapshot.ts`, `interrupted-work-recovery.ts`, `.emit`, `release-unpark.ts`, `ref_node_crypto`, `push-credentials.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11738648947951273 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `shared.ts`, `harness-baseline.ts`, `cx`, `currentAssignment`, `TelemetryPanel.tsx`, `MapView.tsx`, `index.tsx`, `accessibility-sources.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `sanitizeObject`, `azure.ts`, `work-summary.ts`, `OfficeProject`, `StageResult`, `restart-writer.ts`, `stopped-record.ts`, `enrollment-gate.ts`, `OfficeScene.tsx`, `DrawerTopic.tsx`, `App.tsx`, `Store`, `diagnostic-snapshot.ts`, `interrupted-work-recovery.ts`, `outbox.ts`, `Role`, `subjectKey`, `Conversation.tsx`, `investigations/ledger.ts`, `api-routes.ts`, `MaintenanceRun`, `Goals.tsx`, `work.ts`, `record-trigger.ts`, `assignment-poll.ts`, `extract-worker.mjs`, `it-specialist.ts`, `offices.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03093649617000247 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `closeout-recovery.ts`, `ref_node_path`, `shared.ts`, `publish-pr.ts`, `link-draft-issue.ts`, `tracking-issue.ts`, `jira-attempts.ts`, `currentAssignment`, `sandbox-qualification.ts`, `project-graphql.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `digest`, `bound-writer.ts`, `bot-redo/request.ts`, `EffectIntent`, `azure.ts`, `assignments.ts`, `security.ts`, `OfficeProject`, `restart-writer.ts`, `jiraBinding`, `GitHubDelivery`, `project-bindings.ts`, `weekly-rollup.ts`, `deploy.ts`, `poll-timings.ts`, `coordination.ts`, `Store`, `agents.ts`, `engine.ts`, `Ticket`, `workKey`, `quota-governor.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `.emit`, `deploy-command.ts`, `ref_node_crypto`, `api-routes.ts`, `MaintenanceRun`, `release-floor.ts`, `assignment-poll.ts`, `controller-runtime.ts`, `jira-time.ts`, `incidents/routes.ts`, `deploy-plan.ts`, `record-runner-failure.ts`, `admit-improvement.ts`, `time-ledger.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `call-scope.ts`, `Offices`, `marker-correction.ts`, `session-bridge.ts`, `FeatureWorkflow`, `cost-ledger.ts`, `write-boundary.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03139198678232136 - nodes in this community are weakly interconnected._