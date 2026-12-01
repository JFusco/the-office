# Graph Report - the-office  (2026-12-01)

## Corpus Check
- 1640 files · ~770,078 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9774 nodes · 41548 edges · 228 communities (217 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1309 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b04640ca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- QuotaObservations
- draft-provenance.ts
- shared.ts
- cost-ledger.ts
- superseded-wiki-pr.ts
- cec.ts
- cx
- features.ts
- launcher-run.ts
- run-directories.ts
- outbox.ts
- pass.ts
- holdReason
- constellation-runtime.ts
- sandbox-qualification.ts
- project-graphql.ts
- index.tsx
- runner-root.ts
- ticket-stage-runner.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- jiraBinding
- assignment-poll.ts
- codex-handoff.ts
- run.ts
- overseer-launch.mjs
- offices.ts
- .emit
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- MapView.tsx
- Ticket
- time-scope.ts
- worker-sandbox-run.ts
- trial-comment.ts
- scheduler.ts
- rollback.ts
- vendor-issue.ts
- poll-timings.ts
- budget-ledger.ts
- publish-pr.ts
- blocker-followups.ts
- security.ts
- release-marker-stop.ts
- OfficeSnapshot
- run-retrospective.ts
- scheduled-captures.ts
- weekly-rollup.ts
- observe-github-merges.ts
- build-image.ts
- agents.ts
- provider-observation.ts
- .transaction
- run-accounting.ts
- lesson-selection.ts
- Refused
- TicketJob
- investigations/ledger.ts
- maintenance/maintenance.ts
- QuestionStepper.tsx
- operationPaths
- contracts/stale-state.ts
- Role
- conversations/conversations.ts
- useOfficePreferences.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- knowledge.ts
- incidents.ts
- guest-identity.ts
- ref_node_crypto
- digest
- schedule.ts
- quota-writer-attribution.ts
- entry.ts
- release-marker-policy.ts
- jira-attempts.ts
- work.ts
- record-trigger.ts
- cases.ts
- coordination.ts
- cli.ts
- jira-time.ts
- builder-recipe.ts
- bare-value.ts
- deploy-plan.ts
- http/commands.ts
- credential-spans.ts
- sanitize
- backup-stores.ts
- write-credential-scope.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- features/publication.ts
- notifications.ts
- validate-stage.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- process.ts
- service-health.ts
- workKey
- call-scope.ts
- Offices
- common.cjs
- marker-correction.ts
- Conversation.tsx
- marker-correction-task.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- state-parts.ts
- session-context-client.ts
- Engine
- scheduled-work.ts
- ref_node_child_process
- overseer/commands.ts
- LaunchDescription.swift
- marker-publication.ts
- github-calls.ts
- install-overseer.mjs
- write-boundary.ts
- FeatureWorkspace.tsx
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- time-ledger.ts
- resume-after-sign-in.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- retire-backlogged.ts
- report-evidence.ts
- RateLimitSamples
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- diagnostic-snapshot.ts
- process-group.mjs
- refresh-issue-state.cjs
- ForwardingState
- preferences-store.ts
- StateParts
- provider-files.ts
- local-config.ts
- timed-statements.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- evidence-artifacts.ts
- .now
- assignments.ts
- kernel-image.ts
- project-bindings.ts
- ticket-evidence.ts
- restart-stopped-writers.ts
- restart-writer.ts
- saved-state.ts
- goal-reviews.ts
- fact-bounds.ts
- follow-up-alerts.ts
- DataPack
- connectWith
- fault
- hashlib
- run-model.ts
- reader_result.py
- reconcile-merges.cjs
- unsent-draft.ts
- session-coverage.ts
- pilot-delivery.ts
- .getEffect
- merge-notice-evidence.ts
- restoreInPlace
- triage.ts
- call-ledger.ts
- inventoryFault
- resume-control.ts
- closeout-recovery.ts
- release-verification.mjs
- telemetry/report.ts
- launch.mjs
- coordination-tick.ts
- metadata-park-words.ts
- capture-session-clone.py
- Foundation
- ref_node_url
- it-specialist.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- cec-plan-gate.ts
- command-registry.ts
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- conversations/slack.ts
- extract-worker.mjs
- deploy.ts
- validate_wiki_pr_body.cjs
- check-job-agreement.ts
- office-qa-handoff.ts
- evidenceText
- qa-plan-retry.ts
- session-snapshot-cleanup.ts
- derive_material
- pre-push-boundary.ts
- routing.js
- claude-session-inventory.ts
- slack-supersession.ts
- service-ticks.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- App.tsx
- qa-case-attestation.ts
- check.cjs
- checkpoint-completion.ts
- packet-image.ts
- command
- ref_zod
- alert-issue.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 590 edges
2. `TicketJob` - 327 edges
3. `digest()` - 260 edges
4. `GitHubDelivery` - 178 edges
5. `command()` - 174 edges
6. `holdReason()` - 161 edges
7. `currentAssignment()` - 155 edges
8. `artifact()` - 141 edges
9. `StageResult` - 127 edges
10. `OfficeSnapshot` - 125 edges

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

## Communities (228 total, 11 thin omitted)

### Community 0 - "QuotaObservations"
Cohesion: 0.17
Nodes (3): QuotaAttribution, QuotaObservations, QuotaWriterProof

### Community 1 - "draft-provenance.ts"
Cohesion: 0.22
Nodes (16): maintenanceVerifiedDraft(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+8 more)

### Community 2 - "shared.ts"
Cohesion: 0.03
Nodes (122): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+114 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+19 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 5 - "cec.ts"
Cohesion: 0.05
Nodes (64): intakeMembership(), movedHeadNote(), cecPrompt(), cecReadbackPrompt(), cecTransitionPrompt(), plainResume(), resolvedDecisionNote(), stageInstructionsFor() (+56 more)

### Community 6 - "cx"
Cohesion: 0.06
Nodes (115): FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel(), followUp() (+107 more)

### Community 7 - "features.ts"
Cohesion: 0.07
Nodes (65): approveFeature(), commandFeature(), createFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+57 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.08
Nodes (60): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+52 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (59): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+51 more)

### Community 11 - "pass.ts"
Cohesion: 0.09
Nodes (44): FailureEvent, failureLine(), appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath(), bounded() (+36 more)

### Community 12 - "holdReason"
Cohesion: 0.03
Nodes (206): deliveryIntakeBlocker(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+198 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (64): ReaderRecipes, approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CLAUDE_EFFORTS, CLAUDE_TOOLS (+56 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.06
Nodes (87): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite() (+79 more)

### Community 16 - "index.tsx"
Cohesion: 0.06
Nodes (88): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput(), recover() (+80 more)

### Community 17 - "runner-root.ts"
Cohesion: 0.12
Nodes (34): resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories(), RUNNER_DEFAULTS, RunnerLimits, RunnerPaths (+26 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (51): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+43 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (68): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+60 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): DeployedFixesInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+46 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (65): admissible(), OWN_RECONCILIATION, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+57 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (69): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+61 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.11
Nodes (56): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark() (+48 more)

### Community 24 - "jiraBinding"
Cohesion: 0.15
Nodes (14): Assignment, contentSchema(), JiraIssuePublisher, Transition, checkMail(), drainMail(), requestMail(), descriptionPreimage() (+6 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (86): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), retryCandidateCleanup(), appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues() (+78 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.07
Nodes (60): claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal, Envelope, finishCodex() (+52 more)

### Community 27 - "run.ts"
Cohesion: 0.14
Nodes (21): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+13 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "offices.ts"
Cohesion: 0.04
Nodes (73): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), Link, linkFeature(), assertQuestionVisibility(), featureRoute() (+65 more)

### Community 30 - ".emit"
Cohesion: 0.07
Nodes (47): capabilityBlockedReviews(), latestReviews(), currentOutbox(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox() (+39 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+53 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (62): DismissalRequest, dismissalRequest(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+54 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 34 - "jiraBinding"
Cohesion: 0.09
Nodes (56): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+48 more)

### Community 35 - "MapView.tsx"
Cohesion: 0.06
Nodes (58): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+50 more)

### Community 36 - "Ticket"
Cohesion: 0.09
Nodes (32): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+24 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 38 - "worker-sandbox-run.ts"
Cohesion: 0.07
Nodes (57): CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive(), RunDirectories, BatteryExpected (+49 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+52 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): systemClock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 41 - "rollback.ts"
Cohesion: 0.11
Nodes (39): DEPLOY_PROJECT, abandon(), advance(), append(), assertNext(), DeployJournalView, DeployStepState, Entry (+31 more)

### Community 42 - "vendor-issue.ts"
Cohesion: 0.10
Nodes (27): Assign, Board, GitHubIssuePublisher, number(), same(), closingPull(), assignProducedIssue(), ProducedIssue (+19 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (58): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+50 more)

### Community 45 - "publish-pr.ts"
Cohesion: 0.15
Nodes (30): createdContentSha256(), draftProvenanceRead(), harnessDraft(), assertExistingPublication(), ExistingPublicationConflict, pullRequestObservation(), assertCandidate(), Candidate (+22 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 47 - "security.ts"
Cohesion: 0.07
Nodes (36): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+28 more)

### Community 48 - "release-marker-stop.ts"
Cohesion: 0.11
Nodes (32): Classification, CorrectionInput, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf() (+24 more)

### Community 49 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (44): isFollowed(), jiraQueueProgress(), nextStage(), knowledgeOutbox(), deliveryRoles, JiraQueueProgress, TicketProgress, DAYS (+36 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (68): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+60 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.18
Nodes (35): assessmentSignal(), failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture(), saveCaptureRequest() (+27 more)

### Community 52 - "weekly-rollup.ts"
Cohesion: 0.05
Nodes (56): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+48 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.21
Nodes (15): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, MergeNoticeEvidence, isMergeCommit() (+7 more)

### Community 54 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 55 - "agents.ts"
Cohesion: 0.04
Nodes (63): implementationWorkerContext(), cecReconcilePrompt(), stageInstructions, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+55 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+20 more)

### Community 57 - ".transaction"
Cohesion: 0.10
Nodes (35): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, AssessmentSignals, automaticIntakeWait(), helperTelemetry() (+27 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+47 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (31): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+23 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "TicketJob"
Cohesion: 0.02
Nodes (213): applyIntakeObservation(), containedFile(), currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), writerRestartInstruction(), assertNoModelFallback() (+205 more)

### Community 62 - "investigations/ledger.ts"
Cohesion: 0.16
Nodes (21): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+13 more)

### Community 63 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (35): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+27 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 65 - "operationPaths"
Cohesion: 0.21
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken() (+3 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (55): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), Recorded, message(), recordKeys(), settleStaleState() (+47 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (29): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+21 more)

### Community 69 - "useOfficePreferences.ts"
Cohesion: 0.10
Nodes (16): acceptPreferences(), PreferenceCandidate, PreferenceState, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences() (+8 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (74): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief() (+66 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.12
Nodes (51): unsettledFor(), Bot, intakeUnderWay(), hasForwardReceipt(), remoteRefs(), originalGit(), integratePublishedTarget(), packet (+43 more)

### Community 72 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): distinct(), identity(), improvementIncident(), improvementIncidentKey(), clip(), MISSED_QUERY_LIMIT, missedQueries(), decodeLookupJournal() (+33 more)

### Community 73 - "incidents.ts"
Cohesion: 0.05
Nodes (100): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+92 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "ref_node_crypto"
Cohesion: 0.10
Nodes (30): packedConsumerPnpmRepair(), sha256(), document(), featureRoot(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema (+22 more)

### Community 76 - "digest"
Cohesion: 0.03
Nodes (140): continueOwnershipRead(), expiredOwnershipRead(), ownershipReadState(), ownershipReadHistory(), recoverCTOInput(), pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority() (+132 more)

### Community 77 - "schedule.ts"
Cohesion: 0.52
Nodes (5): deliveryAdmission(), stoppedAt(), stoppedCardEligible(), CARD_ACTION, scheduleStoppedCards()

### Community 78 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (18): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+10 more)

### Community 79 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 80 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 81 - "jira-attempts.ts"
Cohesion: 0.14
Nodes (21): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+13 more)

### Community 82 - "work.ts"
Cohesion: 0.09
Nodes (34): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+26 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.11
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "coordination.ts"
Cohesion: 0.04
Nodes (76): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+68 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.11
Nodes (35): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+27 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.08
Nodes (41): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+33 more)

### Community 89 - "bare-value.ts"
Cohesion: 0.17
Nodes (18): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), SIMPLE, Unit (+10 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (43): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+35 more)

### Community 91 - "http/commands.ts"
Cohesion: 0.15
Nodes (21): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), saveHumanAssignee(), normalizeStatement(), declineLessonIssue(), reactivateLesson() (+13 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.11
Nodes (33): queryValue(), separatorEscapeAt(), apostropheEnd(), BARE, bareSpans(), credentialSpans(), genuineGap(), HEADER_VALUE (+25 more)

### Community 93 - "sanitize"
Cohesion: 0.06
Nodes (51): Digest, Evidence, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition(), LINE_LIMIT (+43 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.12
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+22 more)

### Community 95 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "features/publication.ts"
Cohesion: 0.12
Nodes (10): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow (+2 more)

### Community 100 - "notifications.ts"
Cohesion: 0.17
Nodes (18): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+10 more)

### Community 101 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "process.ts"
Cohesion: 0.12
Nodes (25): boundGitHubRunner(), childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 105 - "service-health.ts"
Cohesion: 0.11
Nodes (25): quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth() (+17 more)

### Community 106 - "workKey"
Cohesion: 0.09
Nodes (38): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+30 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.08
Nodes (47): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+39 more)

### Community 108 - "Offices"
Cohesion: 0.09
Nodes (8): QuestionNotifications, file, project, root, InFlightOperations, projectById(), Offices, markCaptureStart()

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "marker-correction.ts"
Cohesion: 0.08
Nodes (67): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+59 more)

### Community 111 - "Conversation.tsx"
Cohesion: 0.08
Nodes (42): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), ChatMarkdown, MessageText() (+34 more)

### Community 112 - "marker-correction-task.ts"
Cohesion: 0.21
Nodes (14): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), bindCorrectionClaim(), correctionInstruction() (+6 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+16 more)

### Community 116 - "state-parts.ts"
Cohesion: 0.22
Nodes (12): APPENDED_TABLE, START_STATE_SHAPES, withoutStartValue(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+4 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): freshOwnershipRead(), conversationResolved(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership (+38 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.09
Nodes (26): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+18 more)

### Community 121 - "overseer/commands.ts"
Cohesion: 0.06
Nodes (55): originalQuotaReceipts(), read(), reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), Condition (+47 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "marker-publication.ts"
Cohesion: 0.20
Nodes (18): ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+10 more)

### Community 124 - "github-calls.ts"
Cohesion: 0.09
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+8 more)

### Community 125 - "install-overseer.mjs"
Cohesion: 0.16
Nodes (28): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+20 more)

### Community 126 - "write-boundary.ts"
Cohesion: 0.04
Nodes (99): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+91 more)

### Community 127 - "FeatureWorkspace.tsx"
Cohesion: 0.09
Nodes (32): FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+24 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (20): withGitHubOperation(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+12 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "time-ledger.ts"
Cohesion: 0.19
Nodes (16): publishableEntry(), settlementPending(), superseded(), timeLedger(), syncing, TimeLedger, missedSinceVerified(), readBackTime() (+8 more)

### Community 132 - "resume-after-sign-in.ts"
Cohesion: 0.19
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.25
Nodes (11): initialManualStart(), recordCandidateCleanup(), NOT_LANDED_SETTLE_MS, settleNotLanded(), needsReconciliation(), retireBacklogged(), STOPPED, draftPushEffectId() (+3 more)

### Community 137 - "report-evidence.ts"
Cohesion: 0.21
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 138 - "RateLimitSamples"
Cohesion: 0.26
Nodes (6): credentialOptions(), iso(), of(), RateLimitSamples, reading(), view()

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.21
Nodes (16): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), Azure, AzureRead, containedIn(), followProduction() (+8 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 143 - "process-group.mjs"
Cohesion: 0.26
Nodes (22): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), attemptRecord(), completeRecord() (+14 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.22
Nodes (7): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, OFFICE_PREFERENCE_DEFAULTS

### Community 147 - "StateParts"
Cohesion: 0.29
Nodes (3): PartRow, partSize(), StateParts

### Community 148 - "provider-files.ts"
Cohesion: 0.17
Nodes (19): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, sha256(), Admitted, admittedBinaries() (+11 more)

### Community 149 - "local-config.ts"
Cohesion: 0.06
Nodes (61): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), cecIntakePrompt(), AUTO_ADOPT_BOTS (+53 more)

### Community 150 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+1 more)

### Community 155 - ".now"
Cohesion: 0.24
Nodes (5): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 156 - "assignments.ts"
Cohesion: 0.07
Nodes (39): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+31 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "project-bindings.ts"
Cohesion: 0.11
Nodes (31): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+23 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (23): twgConnection(), twgProfile(), assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+15 more)

### Community 160 - "restart-stopped-writers.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 161 - "restart-writer.ts"
Cohesion: 0.13
Nodes (28): ATTEMPT_DELAYS_MS, nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver() (+20 more)

### Community 162 - "saved-state.ts"
Cohesion: 0.38
Nodes (7): readSavedState(), joinParts(), readSaved(), SavedSelection, SavedStateConflict, savedText(), selectSaved()

### Community 163 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.15
Nodes (23): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+15 more)

### Community 165 - "follow-up-alerts.ts"
Cohesion: 0.16
Nodes (18): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup() (+10 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "run-model.ts"
Cohesion: 0.08
Nodes (41): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState(), RotationEvidence, StagedCodex (+33 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 174 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (46): candidateBranchMoved(), continueImplementation(), dispatchNightly(), drainDelivery(), enableNightly(), requestDelivery(), startPilot(), OfficeQAHandoffInput (+38 more)

### Community 176 - ".getEffect"
Cohesion: 0.07
Nodes (43): Write, GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), fileLessonIssue() (+35 more)

### Community 177 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.03
Nodes (108): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+100 more)

### Community 180 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (37): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+29 more)

### Community 184 - "release-verification.mjs"
Cohesion: 0.23
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 186 - "launch.mjs"
Cohesion: 0.17
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+12 more)

### Community 187 - "coordination-tick.ts"
Cohesion: 0.17
Nodes (16): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched() (+8 more)

### Community 188 - "metadata-park-words.ts"
Cohesion: 0.18
Nodes (18): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field() (+10 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_node_url"
Cohesion: 0.10
Nodes (18): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+10 more)

### Community 192 - "it-specialist.ts"
Cohesion: 0.12
Nodes (25): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+17 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "cec-plan-gate.ts"
Cohesion: 0.43
Nodes (4): jiraText(), externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher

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

### Community 201 - "conversations/slack.ts"
Cohesion: 0.18
Nodes (11): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, goalNoticeAuthorized(), sendGoalNotice() (+3 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy.ts"
Cohesion: 0.09
Nodes (41): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+33 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 206 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 207 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "service-ticks.ts"
Cohesion: 0.09
Nodes (42): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+34 more)

### Community 222 - "App.tsx"
Cohesion: 0.05
Nodes (55): OfficeProposal, RetrospectiveRecord, WeeklyRollup, BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+47 more)

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "checkpoint-completion.ts"
Cohesion: 0.17
Nodes (13): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+5 more)

### Community 230 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 231 - "command"
Cohesion: 0.09
Nodes (39): DATA, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME (+31 more)

### Community 235 - "ref_zod"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 243 - "alert-issue.ts"
Cohesion: 0.09
Nodes (43): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+35 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1704 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `QuotaObservations`, `draft-provenance.ts`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `cec.ts`, `features.ts`, `outbox.ts`, `holdReason`, `project-graphql.ts`, `ticket-stage-runner.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `jiraBinding`, `assignment-poll.ts`, `run.ts`, `offices.ts`, `.emit`, `stopped-record.ts`, `incidents/routes.ts`, `OfficeScene.tsx`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `vendor-issue.ts`, `poll-timings.ts`, `publish-pr.ts`, `blocker-followups.ts`, `release-marker-stop.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `scheduled-captures.ts`, `weekly-rollup.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `.transaction`, `run-accounting.ts`, `lesson-selection.ts`, `TicketJob`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `contracts/stale-state.ts`, `conversations/conversations.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `knowledge.ts`, `incidents.ts`, `ref_node_crypto`, `digest`, `schedule.ts`, `jira-attempts.ts`, `work.ts`, `record-trigger.ts`, `coordination.ts`, `jira-time.ts`, `http/commands.ts`, `write-credential-scope.ts`, `features/publication.ts`, `notifications.ts`, `validate-stage.ts`, `pr-observation-graphql.ts`, `process.ts`, `workKey`, `Offices`, `marker-correction.ts`, `marker-correction-task.ts`, `session-bridge.ts`, `Engine`, `scheduled-work.ts`, `marker-publication.ts`, `write-boundary.ts`, `time-ledger.ts`, `resume-after-sign-in.ts`, `retire-backlogged.ts`, `follow-production.ts`, `diagnostic-snapshot.ts`, `StateParts`, `evidence-artifacts.ts`, `.now`, `assignments.ts`, `project-bindings.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `goal-reviews.ts`, `fact-bounds.ts`, `pilot-delivery.ts`, `.getEffect`, `closeout-recovery.ts`, `telemetry/report.ts`, `coordination-tick.ts`, `it-specialist.ts`, `cec-plan-gate.ts`, `conversations/slack.ts`, `deploy.ts`, `checkpoint-completion.ts`, `alert-issue.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0338975400586775 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `QuotaObservations`, `draft-provenance.ts`, `shared.ts`, `superseded-wiki-pr.ts`, `cx`, `retire-backlogged.ts`, `outbox.ts`, `holdReason`, `project-graphql.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `assignment-poll.ts`, `.emit`, `stopped-record.ts`, `restart-stopped-writers.ts`, `restart-writer.ts`, `fact-bounds.ts`, `trial-comment.ts`, `scheduler.ts`, `publish-pr.ts`, `pilot-delivery.ts`, `release-marker-stop.ts`, `merge-notice-evidence.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `observe-github-merges.ts`, `closeout-recovery.ts`, `coordination-tick.ts`, `it-specialist.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `digest`, `schedule.ts`, `record-trigger.ts`, `coordination.ts`, `App.tsx`, `checkpoint-completion.ts`, `validate-stage.ts`, `workKey`, `call-scope.ts`, `marker-correction.ts`, `marker-correction-task.ts`, `alert-issue.ts`, `scheduled-work.ts`, `marker-publication.ts`, `FeatureWorkspace.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `superseded-wiki-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11530398322851153 - nodes in this community are weakly interconnected._
- **Why does `holdReason()` connect `holdReason` to `shared.ts`, `resume-after-sign-in.ts`, `project-graphql.ts`, `ticket-stage-runner.ts`, `digest`, `ref_node_crypto`, `assignment-poll.ts`, `.emit`, `restart-writer.ts`, `jiraBinding`, `Ticket`, `trial-comment.ts`, `blocker-followups.ts`, `pilot-delivery.ts`, `.getEffect`, `closeout-recovery.ts`, `agents.ts`, `coordination-tick.ts`, `TicketJob`, `contracts/stale-state.ts`, `digest`, `schedule.ts`, `coordination.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Should `cec.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054061624649859946 - nodes in this community are weakly interconnected._