# Graph Report - the-office  (2026-12-01)

## Corpus Check
- 1638 files · ~770,431 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9767 nodes · 41501 edges · 228 communities (219 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1300 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5cf3e26`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CommandFailure
- ref_node_path
- digest
- cost-ledger.ts
- superseded-wiki-pr.ts
- cec-reads.ts
- cx
- authorize.ts
- launcher-run.ts
- run-directories.ts
- outbox.ts
- pass.ts
- holdReason
- constellation-runtime.ts
- sandbox-qualification.ts
- store.ts
- index.tsx
- runner-root.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- cec/issue-publication.ts
- dependency-bots/adopt.ts
- codex-handoff.ts
- investigations/ledger.ts
- overseer-launch.mjs
- index.ts
- Store
- stopped-record.ts
- implementation-recovery.ts
- OfficeScene.tsx
- jiraBinding
- AssignmentKnowledge.tsx
- Ticket
- time-scope.ts
- identity-runtime.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- .emit
- poll-timings.ts
- budget-ledger.ts
- retry-entry.ts
- handoff-admission.ts
- artifact
- marker-correction-task.ts
- OfficeSnapshot
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- build-image.ts
- agents.ts
- provider-observation.ts
- process.ts
- run-accounting.ts
- lesson-selection.ts
- Refused
- TicketJob
- Coordinator
- accessibility-sources.ts
- features.ts
- deployment-fence.ts
- outbox.ts
- Role
- conversations/conversations.ts
- deploy-plan.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- knowledge.ts
- incidents.ts
- guest-identity.ts
- ref_node_crypto
- HarnessRequest
- delivery-authority.ts
- weekly-rollup.ts
- coordination.ts
- release-marker-policy.ts
- office-client.ts
- work.ts
- record-trigger.ts
- cases.ts
- handsOff
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- write-boundary.ts
- deploy-plan.ts
- http/commands.ts
- credential-spans.ts
- runner-report.ts
- backup-stores.ts
- push-destination.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- features/workflow.ts
- admit-improvement.ts
- marker-correction.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- workKey
- call-scope.ts
- Offices
- common.cjs
- classify-marked-commits.ts
- DrawerTopic.tsx
- local-config.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- blocker-followups.ts
- session-context-client.ts
- engine.ts
- scheduled-work.ts
- ref_node_child_process
- overseer/commands.ts
- LaunchDescription.swift
- original-git.ts
- RateLimitSamples
- launch.mjs
- route-activation.ts
- Goals.tsx
- quota-governor.ts
- TelemetryPanel.tsx
- viewer.js
- unsent-time.ts
- sign-in-unpark.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- report-evidence.ts
- useLiveTiming.ts
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- diagnostic-snapshot.ts
- process-group.mjs
- refresh-issue-state.cjs
- eligibility.ts
- preferences-store.ts
- cpio-newc.ts
- provider-files.ts
- projects.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- build-guest-image.mjs
- copy.ts
- assignments.ts
- TeamMessage
- sanitize
- ticket-evidence.ts
- app-config.ts
- quota/reconcile.ts
- telemetry.ts
- goal-reviews.ts
- fact-bounds.ts
- MaintenanceRun
- DataPack
- Outbox.tsx
- fault
- hashlib
- reader-result.ts
- reader_result.py
- reconcile-merges.cjs
- stale-draft/evidence.ts
- SessionBridge
- enrollment-gate.ts
- GitHubOperations
- bound-writer.ts
- restoreInPlace
- triage.ts
- call-ledger.ts
- inventoryFault
- resume-control.ts
- github-context.ts
- release-verification.mjs
- telemetry/report.ts
- helper.mjs
- interrupted-work-recovery.ts
- metadata-park-words.ts
- capture-session-clone.py
- Foundation
- ref_node_url
- recovery-ledger.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- release-identity.ts
- command
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- notifications.ts
- extract-worker.mjs
- launch-controller.ts
- validate_wiki_pr_body.cjs
- github-check-selection.ts
- JiraWorklogTransport
- evidenceText
- session-snapshot-cleanup.ts
- derive_material
- pre-push-boundary.ts
- routing.js
- claude-session-inventory.ts
- slack-supersession.ts
- incidents/routes.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- QAResultsCard.tsx
- qa-case-attestation.ts
- check.cjs
- coordination-pump.ts
- processGroupAlive
- packet-image.ts
- ref_zod
- wait-idle.ts
- reconcileGitHubWrite

## God Nodes (most connected - your core abstractions)
1. `Store` - 589 edges
2. `TicketJob` - 327 edges
3. `digest()` - 260 edges
4. `GitHubDelivery` - 178 edges
5. `command()` - 173 edges
6. `holdReason()` - 161 edges
7. `currentAssignment()` - 155 edges
8. `artifact()` - 141 edges
9. `StageResult` - 127 edges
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

## Communities (228 total, 9 thin omitted)

### Community 0 - "CommandFailure"
Cohesion: 0.11
Nodes (17): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+9 more)

### Community 1 - "ref_node_path"
Cohesion: 0.07
Nodes (48): file, folder, logs, root, MISSING_SAVED_PLAN, PRContent, quotaProposal(), allowed (+40 more)

### Community 2 - "digest"
Cohesion: 0.06
Nodes (55): assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, interruptedImplementation(), closedReadonlyPlan(), Document, document() (+47 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.10
Nodes (62): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+54 more)

### Community 5 - "cec-reads.ts"
Cohesion: 0.07
Nodes (47): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecIntakePrompt() (+39 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (98): Conversation(), Outbox(), slackMessageStatus(), SlackDeliveryCard(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp() (+90 more)

### Community 7 - "authorize.ts"
Cohesion: 0.07
Nodes (49): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+41 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.06
Nodes (71): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+63 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (57): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+49 more)

### Community 11 - "pass.ts"
Cohesion: 0.09
Nodes (44): FailureEvent, failureLine(), appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath(), bounded() (+36 more)

### Community 12 - "holdReason"
Cohesion: 0.07
Nodes (69): deliveryIntakeBlocker(), partialLocalCleanupCandidate(), SavedCandidateAdmission, savedCandidateAdmission(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence() (+61 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.04
Nodes (78): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+70 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (105): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput() (+97 more)

### Community 15 - "store.ts"
Cohesion: 0.07
Nodes (81): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+73 more)

### Community 16 - "index.tsx"
Cohesion: 0.05
Nodes (96): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+88 more)

### Community 17 - "runner-root.ts"
Cohesion: 0.11
Nodes (36): LOOPBACK, privateDirectories(), RUNNER_DEFAULTS, RunnerLimits, RunnerPaths, runnerPaths(), officeDataRoot, realMachine() (+28 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (66): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+58 more)

### Community 19 - "digest"
Cohesion: 0.06
Nodes (89): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, retryRead(), runHarnessStage(), Binding (+81 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (52): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), IncidentLedger, boundaryCrossed() (+44 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.10
Nodes (69): canonical(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+61 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.06
Nodes (84): MISSING_NATIVE_LINK, stopReason(), hasUncertainEffects(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB (+76 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.06
Nodes (97): nextAttemptAt(), NOT_RETRYABLE, StoppedWriter, stoppedWriter(), WRITER_STAGES, WriterRestartCandidate, ProjectCard, requireDeliveryAuthority() (+89 more)

### Community 24 - "cec/issue-publication.ts"
Cohesion: 0.10
Nodes (18): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+10 more)

### Community 25 - "dependency-bots/adopt.ts"
Cohesion: 0.06
Nodes (53): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), defaultPickupStatus(), adoptDependabot(), closesIssue(), linkedBody() (+45 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.05
Nodes (83): LedgerOptions, AttributedFailure, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal (+75 more)

### Community 27 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (47): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+39 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.04
Nodes (88): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), assignableUsers(), incidentNotices(), isNotice(), NOTICE_KINDS (+80 more)

### Community 30 - "Store"
Cohesion: 0.08
Nodes (20): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote() (+12 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.06
Nodes (67): decidedFor(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck (+59 more)

### Community 32 - "implementation-recovery.ts"
Cohesion: 0.06
Nodes (70): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+62 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 34 - "jiraBinding"
Cohesion: 0.08
Nodes (63): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+55 more)

### Community 35 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (18): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+10 more)

### Community 36 - "Ticket"
Cohesion: 0.07
Nodes (43): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+35 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 38 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource() (+18 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.12
Nodes (37): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+29 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 41 - "deploy.ts"
Cohesion: 0.11
Nodes (43): absentAdmission(), compareAdmissions(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings (+35 more)

### Community 42 - ".emit"
Cohesion: 0.10
Nodes (27): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+19 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 45 - "retry-entry.ts"
Cohesion: 0.14
Nodes (26): NOT_AT_TARGET, activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), CARD_STATUS_QUERY, readBackSavedDraftUpdates(), harnessStageResult() (+18 more)

### Community 46 - "handoff-admission.ts"
Cohesion: 0.14
Nodes (31): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+23 more)

### Community 47 - "artifact"
Cohesion: 0.06
Nodes (97): containedFile(), currentBoundWorker(), readBoundRecovery(), findingsBlock(), withoutReviewAdvisories(), acceptStageResult(), StageContext, acceptConflictRepair() (+89 more)

### Community 48 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (44): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), bindCorrectionClaim() (+36 more)

### Community 49 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (98): jiraQueueProgress(), nextStage(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, BrainDrawer(), App() (+90 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (57): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+49 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (54): requestDelivery(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+46 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.05
Nodes (42): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+34 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 54 - "build-image.ts"
Cohesion: 0.08
Nodes (34): bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions, BuildReport (+26 more)

### Community 55 - "agents.ts"
Cohesion: 0.04
Nodes (77): implementationWorkerContext(), movedHeadNote(), cecPrompt(), cecReconcilePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE (+69 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 57 - "process.ts"
Cohesion: 0.11
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+25 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.08
Nodes (47): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+39 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (53): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+45 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "TicketJob"
Cohesion: 0.04
Nodes (90): quotaLinkedPR(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+82 more)

### Community 62 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (53): APPROACH_GUIDANCE, maintenancePolicies(), humanDefaultAssignee(), captureMaintenanceStep(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull() (+45 more)

### Community 64 - "features.ts"
Cohesion: 0.10
Nodes (37): normalizeRound(), FeatureAttempt, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+29 more)

### Community 65 - "deployment-fence.ts"
Cohesion: 0.33
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceState

### Community 66 - "outbox.ts"
Cohesion: 0.04
Nodes (76): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem (+68 more)

### Community 67 - "Role"
Cohesion: 0.10
Nodes (43): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+35 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.14
Nodes (22): assertConversationReadback(), ConversationResultSchema, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+14 more)

### Community 69 - "deploy-plan.ts"
Cohesion: 0.20
Nodes (22): fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable(), writeDurable() (+14 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.10
Nodes (24): candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), contextPacket(), labels, toolActivity(), workerActivity() (+16 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.14
Nodes (46): unsettledFor(), hasForwardReceipt(), pushOnce(), integratePublishedTarget(), pushAnchor(), sealedHistory(), sealedRefresh(), resumeEpisode() (+38 more)

### Community 72 - "knowledge.ts"
Cohesion: 0.08
Nodes (39): recordLearningOpportunity(), LookupJournal, recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult (+31 more)

### Community 73 - "incidents.ts"
Cohesion: 0.04
Nodes (107): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+99 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "ref_node_crypto"
Cohesion: 0.13
Nodes (28): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), automaticIntakeWait(), FeaturePlanningBindings, FeaturePlanningConfig, POLICY_VERSION (+20 more)

### Community 76 - "HarnessRequest"
Cohesion: 0.08
Nodes (47): writerRestartPending(), closeoutRequestResolved(), preparationRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, StoppedBaseAuditReader, CoverageRow (+39 more)

### Community 77 - "delivery-authority.ts"
Cohesion: 0.17
Nodes (19): pendingQuotaWriter(), deliveryAdmission(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, gateRegisteredDelivery(), accounting (+11 more)

### Community 78 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (27): expireLearningPackets(), packetReferences(), learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+19 more)

### Community 79 - "coordination.ts"
Cohesion: 0.11
Nodes (24): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+16 more)

### Community 80 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 81 - "office-client.ts"
Cohesion: 0.10
Nodes (23): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, IncidentRow, ObservationSkipped (+15 more)

### Community 82 - "work.ts"
Cohesion: 0.09
Nodes (35): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+27 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.08
Nodes (51): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning() (+43 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "handsOff"
Cohesion: 0.11
Nodes (44): handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+36 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (16): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+8 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.07
Nodes (59): twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+51 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (32): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack (+24 more)

### Community 89 - "write-boundary.ts"
Cohesion: 0.11
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+17 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.14
Nodes (22): runningRevision(), runningRevision(), DATA, ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+14 more)

### Community 91 - "http/commands.ts"
Cohesion: 0.17
Nodes (19): requeueWaitedImplement(), enqueueCaseReadback(), saveHumanAssignee(), normalizeStatement(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson() (+11 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (73): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+65 more)

### Community 93 - "runner-report.ts"
Cohesion: 0.07
Nodes (32): Digest, Evidence, FAILURE_ID, failureDigest(), FailureReceipt, haltCondition(), LINE_LIMIT, RUNNER_PROJECT (+24 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.11
Nodes (28): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+20 more)

### Community 95 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 96 - "apk-package.ts"
Cohesion: 0.13
Nodes (28): NAME, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+20 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "features/workflow.ts"
Cohesion: 0.14
Nodes (13): featureById(), mutation(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), releaseStep() (+5 more)

### Community 100 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 101 - "marker-correction.ts"
Cohesion: 0.13
Nodes (41): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+33 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): githubPRDescription(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs(), commitOf() (+40 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (25): childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+17 more)

### Community 105 - "service-health.ts"
Cohesion: 0.07
Nodes (40): heldFor(), recoverBoardPreflights(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport() (+32 more)

### Community 106 - "workKey"
Cohesion: 0.05
Nodes (68): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+60 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (53): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+45 more)

### Community 108 - "Offices"
Cohesion: 0.15
Nodes (3): InFlightOperations, Offices, markCaptureStart()

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 111 - "DrawerTopic.tsx"
Cohesion: 0.19
Nodes (21): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+13 more)

### Community 112 - "local-config.ts"
Cohesion: 0.13
Nodes (26): assertFeaturePlanningConfig(), goalEvidencePath(), assertUniqueProjectKeys(), Entry, LocalBindings, localBindings(), BindingBlocks, parseBindingBlocks() (+18 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "blocker-followups.ts"
Cohesion: 0.23
Nodes (21): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), canFileGithubIssue() (+13 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+10 more)

### Community 118 - "engine.ts"
Cohesion: 0.06
Nodes (17): AzureMonitor, continueImplementation(), nativeIO, applyIntakeObservation(), checkMail(), drainMail(), requestMail(), drainDelivery() (+9 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+40 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "overseer/commands.ts"
Cohesion: 0.07
Nodes (44): guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition (+36 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "original-git.ts"
Cohesion: 0.14
Nodes (34): assertExistingPublication(), ExistingPublicationConflict, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+26 more)

### Community 124 - "RateLimitSamples"
Cohesion: 0.13
Nodes (7): GitHubCalls, AppPrincipals, QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 125 - "launch.mjs"
Cohesion: 0.12
Nodes (41): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+33 more)

### Community 126 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 127 - "Goals.tsx"
Cohesion: 0.08
Nodes (38): act(), lessonIssueFeedback(), LABELS, LessonReviewActions(), submit(), Context, keyOf(), LessonReviewAction (+30 more)

### Community 128 - "quota-governor.ts"
Cohesion: 0.14
Nodes (21): withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS (+13 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "unsent-time.ts"
Cohesion: 0.12
Nodes (21): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Ledger, Read, TimeLedger, dueReadback() (+13 more)

### Community 132 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.06
Nodes (51): readBoundResult(), inspect(), adoptAttributedWriter(), Ownership, adoptionIdentity(), originalAdoption(), CloseoutSupervisionProofRef, Envelope (+43 more)

### Community 137 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 138 - "useLiveTiming.ts"
Cohesion: 0.19
Nodes (17): LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "diagnostic-snapshot.ts"
Cohesion: 0.22
Nodes (13): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date() (+5 more)

### Community 143 - "process-group.mjs"
Cohesion: 0.23
Nodes (24): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), attemptRecord(), completeRecord() (+16 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "eligibility.ts"
Cohesion: 0.14
Nodes (20): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertUnpublishedEffects(), casePacket(), refusal, repairDispositions() (+12 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 147 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.12
Nodes (25): RFC-1952, buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, GZIP_LIMITS, GzipError (+17 more)

### Community 149 - "projects.ts"
Cohesion: 0.10
Nodes (32): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, file, project, root (+24 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "build-guest-image.mjs"
Cohesion: 0.12
Nodes (21): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+13 more)

### Community 155 - "copy.ts"
Cohesion: 0.14
Nodes (20): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+12 more)

### Community 156 - "assignments.ts"
Cohesion: 0.07
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+30 more)

### Community 157 - "TeamMessage"
Cohesion: 0.12
Nodes (10): Conversations, ctoInputIdentityMatches(), ctoInputRecovered(), pumpIT(), queuedITMessage(), pumpKnowledge(), queuedKnowledgeMessage(), conversationResolved() (+2 more)

### Community 158 - "sanitize"
Cohesion: 0.07
Nodes (54): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+46 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): twgConnection(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState (+26 more)

### Community 160 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+16 more)

### Community 161 - "quota/reconcile.ts"
Cohesion: 0.12
Nodes (28): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), read() (+20 more)

### Community 162 - "telemetry.ts"
Cohesion: 0.08
Nodes (31): comparable(), EvidenceOutcome, recordRunEvidence(), CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow (+23 more)

### Community 163 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "MaintenanceRun"
Cohesion: 0.17
Nodes (18): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup(), Step (+10 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "Outbox.tsx"
Cohesion: 0.09
Nodes (30): knowledgeOutbox(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek() (+22 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "reader-result.ts"
Cohesion: 0.16
Nodes (17): InvocationResult, NotDispatched, claudeOutcome(), codexOutcome(), containsCredential(), events(), LAST_MESSAGE_MAX_BYTES, parseLine() (+9 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "stale-draft/evidence.ts"
Cohesion: 0.36
Nodes (6): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery

### Community 174 - "SessionBridge"
Cohesion: 0.29
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.36
Nodes (15): dispatchNightly(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight() (+7 more)

### Community 176 - "GitHubOperations"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 177 - "bound-writer.ts"
Cohesion: 0.23
Nodes (13): checkDirectory(), boundCodexArguments(), boundCodexResult(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaRoute (+5 more)

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.04
Nodes (101): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+93 more)

### Community 180 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "github-context.ts"
Cohesion: 0.10
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 184 - "release-verification.mjs"
Cohesion: 0.23
Nodes (23): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+15 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 186 - "helper.mjs"
Cohesion: 0.60
Nodes (5): isObject(), alone(), helperMain(), send(), tail()

### Community 187 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 188 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_node_url"
Cohesion: 0.13
Nodes (14): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+6 more)

### Community 192 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (10): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE (+2 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "release-identity.ts"
Cohesion: 0.61
Nodes (5): ActiveRelease, readActiveRelease(), recordActive(), releaseCommitOf(), releasePaths()

### Community 197 - "command"
Cohesion: 0.11
Nodes (12): coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, CommandRegistry (+4 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "notifications.ts"
Cohesion: 0.09
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+22 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "launch-controller.ts"
Cohesion: 0.10
Nodes (38): pinnedController(), controllerStartFailure(), deploy(), exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus (+30 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "github-check-selection.ts"
Cohesion: 0.09
Nodes (47): resumeProviderReviews(), observe(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+39 more)

### Community 207 - "evidenceText"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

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

### Community 216 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (74): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+66 more)

### Community 222 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (30): MergeNotifications, reconcileNoticeConfirmations(), admitQueuedReview(), reviewAdmission(), compatible(), dependencyCompletionKey(), dependencyEligibility(), DependencyStores (+22 more)

### Community 228 - "processGroupAlive"
Cohesion: 0.18
Nodes (17): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), Assessment, bindDiscoveryResume() (+9 more)

### Community 230 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 231 - "ref_zod"
Cohesion: 0.13
Nodes (28): CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), controllerOf(), deployCommand(), DeployCommandOptions (+20 more)

### Community 235 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 243 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (54): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+46 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1702 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `CommandFailure`, `ref_node_path`, `digest`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `cec-reads.ts`, `authorize.ts`, `outbox.ts`, `holdReason`, `store.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `cec/issue-publication.ts`, `dependency-bots/adopt.ts`, `investigations/ledger.ts`, `index.ts`, `stopped-record.ts`, `implementation-recovery.ts`, `jiraBinding`, `Ticket`, `time-scope.ts`, `identity-runtime.ts`, `trial-comment.ts`, `scheduler.ts`, `deploy.ts`, `.emit`, `poll-timings.ts`, `retry-entry.ts`, `artifact`, `marker-correction-task.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `run-accounting.ts`, `lesson-selection.ts`, `TicketJob`, `accessibility-sources.ts`, `outbox.ts`, `conversations/conversations.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `knowledge.ts`, `incidents.ts`, `ref_node_crypto`, `HarnessRequest`, `delivery-authority.ts`, `weekly-rollup.ts`, `coordination.ts`, `work.ts`, `record-trigger.ts`, `handsOff`, `controller-runtime.ts`, `jira-time.ts`, `write-boundary.ts`, `http/commands.ts`, `features/workflow.ts`, `admit-improvement.ts`, `marker-correction.ts`, `pr-observation-graphql.ts`, `service-health.ts`, `workKey`, `Offices`, `classify-marked-commits.ts`, `session-bridge.ts`, `blocker-followups.ts`, `engine.ts`, `scheduled-work.ts`, `original-git.ts`, `route-activation.ts`, `quota-governor.ts`, `unsent-time.ts`, `sign-in-unpark.ts`, `currentAssignment`, `follow-production.ts`, `diagnostic-snapshot.ts`, `eligibility.ts`, `state-parts.ts`, `copy.ts`, `assignments.ts`, `TeamMessage`, `sanitize`, `ticket-evidence.ts`, `quota/reconcile.ts`, `telemetry.ts`, `goal-reviews.ts`, `MaintenanceRun`, `stale-draft/evidence.ts`, `SessionBridge`, `enrollment-gate.ts`, `GitHubOperations`, `bound-writer.ts`, `github-context.ts`, `telemetry/report.ts`, `interrupted-work-recovery.ts`, `command`, `notifications.ts`, `github-check-selection.ts`, `coordination-pump.ts`, `processGroupAlive`, `reconcileGitHubWrite`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `CommandFailure` be split into smaller, more focused modules?**
  _Cohesion score 0.11428571428571428 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `cec-reads.ts`, `pass.ts`, `follow-production.ts`, `store.ts`, `ref_node_crypto`, `advance-metadata-park.ts`, `investigations/ledger.ts`, `TeamMessage`, `index.ts`, `stopped-record.ts`, `Ticket`, `trial-comment.ts`, `.emit`, `marker-correction-task.ts`, `run-retrospective.ts`, `daily-cto.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `outbox.ts`, `conversations/conversations.ts`, `worker-runtime.ts`, `notifications.ts`, `office-client.ts`, `incidents/routes.ts`, `runner-report.ts`, `spawn-command.ts`, `service-health.ts`, `workKey`, `reconcileGitHubWrite`, `scheduled-work.ts`, `overseer/commands.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.07214524605828954 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_node_path`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `cx`, `currentAssignment`, `outbox.ts`, `holdReason`, `store.ts`, `eligibility.ts`, `pilot-delivery.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `dependency-bots/adopt.ts`, `Store`, `stopped-record.ts`, `implementation-recovery.ts`, `quota/reconcile.ts`, `Ticket`, `fact-bounds.ts`, `scheduler.ts`, `retry-entry.ts`, `stale-draft/evidence.ts`, `artifact`, `marker-correction-task.ts`, `OfficeSnapshot`, `observe-github-merges.ts`, `github-context.ts`, `interrupted-work-recovery.ts`, `outbox.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `HarnessRequest`, `delivery-authority.ts`, `github-check-selection.ts`, `record-trigger.ts`, `handsOff`, `QAResultsCard.tsx`, `coordination-pump.ts`, `processGroupAlive`, `marker-correction.ts`, `service-health.ts`, `workKey`, `call-scope.ts`, `reconcileGitHubWrite`, `scheduled-work.ts`, `original-git.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.059876543209876544 - nodes in this community are weakly interconnected._