# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1603 files · ~757,761 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9605 nodes · 40610 edges · 226 communities (216 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1267 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `93ee9a8d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- closeout-recovery.ts
- continuation-evidence.ts
- github-delivery.ts
- write-boundary.ts
- shared.ts
- triage.ts
- cx
- authorize.ts
- install-overseer.mjs
- launcher-run.ts
- outbox.ts
- draft-provenance.ts
- packed-consumer-pnpm.ts
- MapView.tsx
- sandbox-qualification.ts
- Store
- index.tsx
- accessibility-sources.ts
- ticket-stage-runner.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- cec/issue-publication.ts
- rate-limit-samples.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
- OfficeSnapshot
- stopped-record.ts
- accept-stage-result.ts
- OfficeScene.tsx
- jiraBinding
- ref_node_path
- Ticket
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
- release-marker-stop.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- marker-correction.ts
- run-directories.ts
- agents.ts
- provider-observation.ts
- ref_node_crypto
- cec.ts
- lesson-selection.ts
- Refused
- owner-merged-stopped.ts
- assignment-poll.ts
- runner-root.ts
- features.ts
- deploy-context.ts
- contracts/stale-state.ts
- Role
- sanitize
- scheduled-work.ts
- worker-runtime.ts
- store.ts
- route-activation.ts
- incidents.ts
- guest-identity.ts
- observe-github-merges.ts
- constellation-runtime.ts
- slack-mapping.ts
- completedExecution
- api-routes.ts
- outbox.ts
- Goals.tsx
- work.ts
- record-trigger.ts
- cases.ts
- handsOff
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- office-client.ts
- backup-stores.ts
- knowledge.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- marker-correction-task.ts
- admit-improvement.ts
- original-git.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- process.ts
- extract-worker.mjs
- remove-candidate.ts
- call-scope.ts
- Offices
- common.cjs
- indeterminate
- holdReason
- local-config.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- features/publication.ts
- cost-ledger.ts
- ref_node_child_process
- pass.ts
- LaunchDescription.swift
- office-config.ts
- features/commands.ts
- launch.mjs
- installation-token.ts
- time-scope.ts
- time-ledger.ts
- marker-publication.ts
- viewer.js
- goal-reporting.ts
- Engine
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- assignment.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- .emit
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- launcher-state.mjs
- preferences-store.ts
- helper.mjs
- provider-files.ts
- release-verification.mjs
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- wiki-graph.cjs
- project-bindings.ts
- worker-result.ts
- reader-recipes.ts
- github-calls.ts
- ticket-evidence.ts
- restart-writer.ts
- diagnostic-snapshot.ts
- Agents
- pilot-delivery.ts
- fact-bounds.ts
- checkpoint-completion.ts
- DataPack
- TextLink
- fault
- hashlib
- http/context.ts
- reader_result.py
- reconcile-merges.cjs
- check.cjs
- projects.ts
- call-ledger.ts
- app-config.ts
- write-inventory.ts
- restoreInPlace
- packet-image.ts
- .activeClaims
- inventoryFault
- resume-control.ts
- it-report.ts
- release-marker-policy.ts
- telemetry/report.ts
- office-qa-handoff.ts
- effects.ts
- interrupted-work-recovery.ts
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- model-routes.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- conversation-recovery.ts
- refusal-capture.ts
- MachineConfiguration.swift
- candidate-child-context.ts
- validate_pr_body.cjs
- notifications.ts
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- highestStableAtLeast
- command-registry.ts
- release-floor.ts
- postProofComment
- session-snapshot-cleanup.ts
- derive_material
- proof-comment-qualification.ts
- routing.js
- push-destination.ts
- claude-session-inventory.ts
- slack-supersession.ts
- command
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- session-coverage.ts
- live-reach.ts
- engine-range.ts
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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`

## Communities (226 total, 10 thin omitted)

### Community 0 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (42): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+34 more)

### Community 1 - "continuation-evidence.ts"
Cohesion: 0.06
Nodes (94): PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+86 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (161): NOT_AT_TARGET, writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), harnessCloseout(), PASSING (+153 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.06
Nodes (62): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+54 more)

### Community 4 - "shared.ts"
Cohesion: 0.06
Nodes (50): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+42 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (108): citationFault(), ClaimedRange, ResolvedRange, resolveRange(), SourceVersions, dismissalLapse(), Agreement, agreement() (+100 more)

### Community 6 - "cx"
Cohesion: 0.14
Nodes (46): FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel(), labels (+38 more)

### Community 7 - "authorize.ts"
Cohesion: 0.07
Nodes (52): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+44 more)

### Community 8 - "install-overseer.mjs"
Cohesion: 0.20
Nodes (21): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+13 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.04
Nodes (70): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+62 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (55): DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+47 more)

### Community 11 - "draft-provenance.ts"
Cohesion: 0.08
Nodes (42): forwardUpdate(), pushArguments(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+34 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.08
Nodes (37): ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace() (+29 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (94): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+86 more)

### Community 15 - "Store"
Cohesion: 0.04
Nodes (123): initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+115 more)

### Community 16 - "index.tsx"
Cohesion: 0.06
Nodes (90): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+82 more)

### Community 17 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (78): maintenancePolicies(), GitHubOperations, HISTORICAL_ASSIGNEE, humanDefaultAssignee(), writerRefused(), writerSuccessor(), captureMaintenanceStep(), accessibilitySources() (+70 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+64 more)

### Community 19 - "digest"
Cohesion: 0.09
Nodes (62): createdContentSha256(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+54 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), IncidentLedger, boundaryCrossed() (+44 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (67): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+59 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.05
Nodes (122): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+114 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.07
Nodes (82): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner() (+74 more)

### Community 24 - "cec/issue-publication.ts"
Cohesion: 0.09
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 25 - "rate-limit-samples.ts"
Cohesion: 0.16
Nodes (15): Runner, WriteCredential, SelectedWriter, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso() (+7 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (89): LedgerOptions, AttributedFailure, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity (+81 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.04
Nodes (75): claudeOutcome(), codexOutcome(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome, ReaderStream, ROLLOUT_FILES_MAX (+67 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.08
Nodes (28): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+20 more)

### Community 30 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (89): jiraQueueProgress(), nextStage(), knowledgeOutbox(), deliveryRoles, JiraQueueProgress, TicketProgress, Conversation(), DAYS (+81 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.08
Nodes (58): boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause() (+50 more)

### Community 32 - "accept-stage-result.ts"
Cohesion: 0.08
Nodes (49): containedFile(), currentBoundWorker(), withoutReviewAdvisories(), acceptStageResult(), acceptConflictRepair(), recordJobApproach(), pendingPreparationCheck(), unresolvedWorkerFailure() (+41 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 34 - "jiraBinding"
Cohesion: 0.08
Nodes (64): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+56 more)

### Community 35 - "ref_node_path"
Cohesion: 0.06
Nodes (65): file, folder, logs, root, MISSING_SAVED_PLAN, recoverSavedPlan(), writerRestartPending(), pinCourierIdentityRefusal() (+57 more)

### Community 36 - "Ticket"
Cohesion: 0.11
Nodes (29): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+21 more)

### Community 37 - "Conversation.tsx"
Cohesion: 0.10
Nodes (35): ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), blocker(), recommendedReply(), BrainDrawer(), DrawerHeading() (+27 more)

### Community 38 - "project-binding-blocks.ts"
Cohesion: 0.19
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.13
Nodes (34): assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment(), AppTrialRequest (+26 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.06
Nodes (31): Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, OfficeCapacity, fifo(), ScheduledWork (+23 more)

### Community 41 - "deploy.ts"
Cohesion: 0.10
Nodes (47): abandon(), advance(), controllerOf(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append(), assertNext() (+39 more)

### Community 42 - "metadata-park-words.ts"
Cohesion: 0.20
Nodes (16): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field() (+8 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.05
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (47): CitationSchema, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest, dismissalRequest(), DismissalSchema (+39 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (45): nativeDeliveryResolved(), followupRecord(), handoff(), heldForRepair(), reconcileBlockerFollowups(), actionKey(), bindHandoff(), bindings() (+37 more)

### Community 47 - "coordination.ts"
Cohesion: 0.05
Nodes (27): reconcileNoticeConfirmations(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy (+19 more)

### Community 48 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (28): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+20 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (52): releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+44 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (63): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+55 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (38): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+30 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.11
Nodes (22): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+14 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.20
Nodes (18): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+10 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.06
Nodes (72): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+64 more)

### Community 55 - "agents.ts"
Cohesion: 0.07
Nodes (41): implementationWorkerContext(), stageInstructions, RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+33 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (43): az(), correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure (+35 more)

### Community 57 - "ref_node_crypto"
Cohesion: 0.09
Nodes (40): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), helperTelemetry(), DELAYS (+32 more)

### Community 58 - "cec.ts"
Cohesion: 0.06
Nodes (57): intakeEnumeration(), intakeMembership(), movedHeadNote(), cecPrompt(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt() (+49 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (45): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, lessonText(), MAINTENANCE, MAX_LESSONS (+37 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 62 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+39 more)

### Community 63 - "runner-root.ts"
Cohesion: 0.13
Nodes (32): resolveCliRoot(), privateDirectories(), runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin(), RunnerPin, ancestry() (+24 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+33 more)

### Community 65 - "deploy-context.ts"
Cohesion: 0.14
Nodes (19): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, DeployContext (+11 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (38): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), STOPPED, historyMapping, Kind (+30 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 68 - "sanitize"
Cohesion: 0.06
Nodes (40): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+32 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (41): freshOwnershipRead(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), gateFeatureWork(), requestPriority(), closedTicketReport(), closedTicketRequest() (+33 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (48): savedStageCompletion(), readBoundRecovery(), readBoundResult(), inspect(), candidateWorkspaceEnvironment(), assessDeliveryAuthority(), requireDeliveryAuthority(), redact() (+40 more)

### Community 71 - "store.ts"
Cohesion: 0.05
Nodes (113): unsettledFor(), activeRetry(), namedRepairIds(), deliveryAdmission(), assessDeliveryEligibility(), accounting, DeliverySubject, nonDelivery (+105 more)

### Community 72 - "route-activation.ts"
Cohesion: 0.13
Nodes (30): ActiveEntry, GitHubAppConfig, QualifyEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding() (+22 more)

### Community 73 - "incidents.ts"
Cohesion: 0.05
Nodes (86): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+78 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "observe-github-merges.ts"
Cohesion: 0.28
Nodes (15): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+7 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.06
Nodes (50): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle (+42 more)

### Community 77 - "slack-mapping.ts"
Cohesion: 0.18
Nodes (21): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+13 more)

### Community 78 - "completedExecution"
Cohesion: 0.08
Nodes (44): ctoInputIdentityMatches(), ctoInputRecovered(), completedPreparation(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, ctoReplacementResolution(), investigationEvidence() (+36 more)

### Community 79 - "api-routes.ts"
Cohesion: 0.13
Nodes (27): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), goalHistory(), saveGoal(), apiRoute() (+19 more)

### Community 80 - "outbox.ts"
Cohesion: 0.08
Nodes (39): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+31 more)

### Community 81 - "Goals.tsx"
Cohesion: 0.14
Nodes (20): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+12 more)

### Community 82 - "work.ts"
Cohesion: 0.15
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+10 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.08
Nodes (45): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+37 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.05
Nodes (87): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, deliveryIntakeBlocker(), gateRegisteredDelivery(), handsOff() (+79 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine (+9 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, ApkKey (+26 more)

### Community 89 - "build-image.ts"
Cohesion: 0.07
Nodes (42): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions (+34 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (43): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+35 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.08
Nodes (38): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+30 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 93 - "office-client.ts"
Cohesion: 0.05
Nodes (47): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing (+39 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "knowledge.ts"
Cohesion: 0.06
Nodes (43): deliveryMetrics(), median(), learningMetrics(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, retrospectivePrompt(), SUBJECT (+35 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.10
Nodes (33): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+25 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "marker-correction-task.ts"
Cohesion: 0.12
Nodes (24): StageContext, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), moveBranch(), assertCorrectionCheckout() (+16 more)

### Community 100 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 101 - "original-git.ts"
Cohesion: 0.21
Nodes (23): Classification, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable(), walkCommits() (+15 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "process.ts"
Cohesion: 0.16
Nodes (19): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+11 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+14 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.10
Nodes (38): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+30 more)

### Community 108 - "Offices"
Cohesion: 0.09
Nodes (15): normalizeStatement(), decideOfficeProposal(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, proposeOfficeLessons(), retireOfficeLesson(), Input, promoteNoteLesson() (+7 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 111 - "holdReason"
Cohesion: 0.07
Nodes (79): StoppedWriter, boardPreflightCandidate(), partialLocalCleanupCandidate(), candidateInput(), children, oldAdoptionBasis(), SavedCandidateAdmission, savedCandidateAdmission() (+71 more)

### Community 112 - "local-config.ts"
Cohesion: 0.16
Nodes (21): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath(), assertUniqueProjectKeys() (+13 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 118 - "features/publication.ts"
Cohesion: 0.14
Nodes (9): featureById(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow, EffectUncertainError (+1 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "pass.ts"
Cohesion: 0.04
Nodes (110): FailureEvent, failureLine(), LINE_LIMIT, acceptedCheckpointResult(), reconcile(), guardPresent(), overseerCommand(), reconcileArgs() (+102 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "office-config.ts"
Cohesion: 0.23
Nodes (11): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), officeConfigRoute(), officeConfigSummary(), projectSettingsSummary(), parseHolds() (+3 more)

### Community 124 - "features/commands.ts"
Cohesion: 0.20
Nodes (21): commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction() (+13 more)

### Community 125 - "launch.mjs"
Cohesion: 0.22
Nodes (27): dispatch(), reportedOutcome(), stopOrWait(), bounded(), message(), validPgid(), DEFAULT_LAUNCHER_FILE, HERE (+19 more)

### Community 126 - "installation-token.ts"
Cohesion: 0.13
Nodes (18): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+10 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 128 - "time-ledger.ts"
Cohesion: 0.07
Nodes (42): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+34 more)

### Community 129 - "marker-publication.ts"
Cohesion: 0.19
Nodes (18): ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "goal-reporting.ts"
Cohesion: 0.12
Nodes (32): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+24 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.06
Nodes (43): DeliveryAuthorityInput, deliveryNextStage(), caseProvider(), assessment, caseAssessment, commit, readCaseAssessment(), readerStage (+35 more)

### Community 137 - "assignment.ts"
Cohesion: 0.13
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (48): labels, TelemetryReport, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask(), text() (+40 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - ".emit"
Cohesion: 0.18
Nodes (21): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), configureNotices(), noticeState(), retryRecipientLookup(), returnToPickup() (+13 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (20): environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage (+12 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "launcher-state.mjs"
Cohesion: 0.23
Nodes (21): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), MAX_PID (+13 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 147 - "helper.mjs"
Cohesion: 0.33
Nodes (7): LOOPBACK, isObject(), alone(), helperMain(), send(), tail(), LIMITS

### Community 148 - "provider-files.ts"
Cohesion: 0.18
Nodes (16): buildGuestImage(), publishBuildArtifacts(), sha256(), Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES (+8 more)

### Community 149 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 155 - "project-bindings.ts"
Cohesion: 0.08
Nodes (42): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+34 more)

### Community 156 - "worker-result.ts"
Cohesion: 0.06
Nodes (57): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), BrainGraph (+49 more)

### Community 157 - "reader-recipes.ts"
Cohesion: 0.23
Nodes (12): CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), claudePieces() (+4 more)

### Community 158 - "github-calls.ts"
Cohesion: 0.11
Nodes (14): bindGitHubRunner(), GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential(), ChildCredential (+6 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): Connection, twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence() (+26 more)

### Community 160 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+10 more)

### Community 161 - "diagnostic-snapshot.ts"
Cohesion: 0.22
Nodes (13): itChatPrompt(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), investigationCandidates(), investigationId(), investigationFollowUps(), itAgent() (+5 more)

### Community 162 - "Agents"
Cohesion: 0.15
Nodes (8): slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, canFileGithubIssue(), githubFollowupPrompt(), knowledgeChatPrompt(), goalReportContext(), Agents

### Community 163 - "pilot-delivery.ts"
Cohesion: 0.15
Nodes (36): continueImplementation(), dispatchNightly(), drainDelivery(), enableNightly(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility() (+28 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (18): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+10 more)

### Community 165 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (9): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+1 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "TextLink"
Cohesion: 0.08
Nodes (47): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act(), readStatus(), OutboxLessonDigest(), slackMessageStatus() (+39 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "http/context.ts"
Cohesion: 0.17
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 174 - "projects.ts"
Cohesion: 0.15
Nodes (11): CEC, file, project, root, ProjectInput, explicitBindings(), configuredProjects(), DeliverySlot (+3 more)

### Community 175 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 176 - "app-config.ts"
Cohesion: 0.32
Nodes (14): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+6 more)

### Community 177 - "write-inventory.ts"
Cohesion: 0.17
Nodes (10): boardAction(), InventoryEntry, Publisher, sharedPublishers(), worker(), WRITE_INVENTORY, MUTATIONS, routeMutations() (+2 more)

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 180 - ".activeClaims"
Cohesion: 0.07
Nodes (47): assertOwnership(), OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), closedReadonlyPlan(), Document (+39 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 186 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 187 - "effects.ts"
Cohesion: 0.24
Nodes (10): CommentReceipt, AppTrialResult, nextStep(), trialResult(), EffectOperation, EffectVerification, verification(), WriterRefused (+2 more)

### Community 188 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 192 - "model-routes.ts"
Cohesion: 0.23
Nodes (9): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), DEVELOPER_EFFORT (+1 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "conversation-recovery.ts"
Cohesion: 0.51
Nodes (9): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+1 more)

### Community 197 - "refusal-capture.ts"
Cohesion: 0.20
Nodes (7): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, CapturedFailure, captures, GitHubRefusalEvidence

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "candidate-child-context.ts"
Cohesion: 0.38
Nodes (8): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "notifications.ts"
Cohesion: 0.10
Nodes (25): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+17 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.11
Nodes (42): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+34 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 206 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 207 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 208 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "proof-comment-qualification.ts"
Cohesion: 0.33
Nodes (8): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), canonicalDigest(), canonicalJson(), changeDigest()

### Community 213 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "command"
Cohesion: 0.06
Nodes (62): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+54 more)

### Community 221 - "session-coverage.ts"
Cohesion: 0.36
Nodes (7): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 222 - "live-reach.ts"
Cohesion: 0.60
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 223 - "engine-range.ts"
Cohesion: 0.83
Nodes (3): compare(), parts(), satisfiesRange()

### Community 229 - "intent.ts"
Cohesion: 0.14
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1677 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `closeout-recovery.ts`, `continuation-evidence.ts`, `github-delivery.ts`, `write-boundary.ts`, `shared.ts`, `authorize.ts`, `outbox.ts`, `draft-provenance.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `cec/issue-publication.ts`, `run-accounting.ts`, `OfficeSnapshot`, `stopped-record.ts`, `accept-stage-result.ts`, `jiraBinding`, `ref_node_path`, `Ticket`, `trial-comment.ts`, `scheduler.ts`, `poll-timings.ts`, `blocker-followups.ts`, `coordination.ts`, `release-marker-stop.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `agents.ts`, `provider-observation.ts`, `ref_node_crypto`, `cec.ts`, `lesson-selection.ts`, `owner-merged-stopped.ts`, `assignment-poll.ts`, `deploy-context.ts`, `contracts/stale-state.ts`, `sanitize`, `scheduled-work.ts`, `worker-runtime.ts`, `store.ts`, `route-activation.ts`, `incidents.ts`, `observe-github-merges.ts`, `slack-mapping.ts`, `completedExecution`, `api-routes.ts`, `record-trigger.ts`, `handsOff`, `controller-runtime.ts`, `jira-time.ts`, `knowledge.ts`, `marker-correction-task.ts`, `admit-improvement.ts`, `original-git.ts`, `pr-observation-graphql.ts`, `process.ts`, `remove-candidate.ts`, `Offices`, `indeterminate`, `holdReason`, `session-bridge.ts`, `it-specialist.ts`, `features/publication.ts`, `cost-ledger.ts`, `pass.ts`, `features/commands.ts`, `time-scope.ts`, `time-ledger.ts`, `marker-publication.ts`, `goal-reporting.ts`, `Engine`, `currentAssignment`, `.emit`, `goal-reviews.ts`, `sign-in-unpark.ts`, `state-parts.ts`, `project-bindings.ts`, `worker-result.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `diagnostic-snapshot.ts`, `Agents`, `pilot-delivery.ts`, `fact-bounds.ts`, `checkpoint-completion.ts`, `.activeClaims`, `effects.ts`, `interrupted-work-recovery.ts`, `conversation-recovery.ts`, `candidate-child-context.ts`, `notifications.ts`, `proof-comment-qualification.ts`, `command`, `intent.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10638297872340426 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `closeout-recovery.ts`, `continuation-evidence.ts`, `github-delivery.ts`, `write-boundary.ts`, `shared.ts`, `time-ledger.ts`, `authorize.ts`, `currentAssignment`, `draft-provenance.ts`, `.emit`, `sandbox-qualification.ts`, `Store`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `bot-redo/request.ts`, `cec/issue-publication.ts`, `rate-limit-samples.ts`, `project-bindings.ts`, `worker-result.ts`, `index.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `jiraBinding`, `pilot-delivery.ts`, `Ticket`, `checkpoint-completion.ts`, `poll-timings.ts`, `incidents/routes.ts`, `coordination.ts`, `.activeClaims`, `marker-correction.ts`, `daily-cto.ts`, `agents.ts`, `provider-observation.ts`, `ref_node_crypto`, `assignment-poll.ts`, `deploy-context.ts`, `worker-runtime.ts`, `store.ts`, `notifications.ts`, `deploy-command.ts`, `command-registry.ts`, `api-routes.ts`, `release-floor.ts`, `handsOff`, `controller-runtime.ts`, `jira-time.ts`, `deploy-plan.ts`, `record-runner-failure.ts`, `admit-improvement.ts`, `intent.ts`, `original-git.ts`, `process.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `call-scope.ts`, `session-bridge.ts`, `features/publication.ts`, `cost-ledger.ts`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `continuation-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05952380952380952 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `store.ts` to `closeout-recovery.ts`, `continuation-evidence.ts`, `github-delivery.ts`, `write-boundary.ts`, `shared.ts`, `marker-publication.ts`, `currentAssignment`, `outbox.ts`, `draft-provenance.ts`, `Store`, `sign-in-unpark.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `OfficeSnapshot`, `stopped-record.ts`, `restart-writer.ts`, `accept-stage-result.ts`, `ref_node_path`, `pilot-delivery.ts`, `fact-bounds.ts`, `TextLink`, `release-marker-stop.ts`, `.activeClaims`, `marker-correction.ts`, `interrupted-work-recovery.ts`, `owner-merged-stopped.ts`, `scheduled-work.ts`, `worker-runtime.ts`, `candidate-child-context.ts`, `observe-github-merges.ts`, `outbox.ts`, `record-trigger.ts`, `handsOff`, `marker-correction-task.ts`, `original-git.ts`, `remove-candidate.ts`, `call-scope.ts`, `holdReason`, `it-specialist.ts`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.030601659751037343 - nodes in this community are weakly interconnected._