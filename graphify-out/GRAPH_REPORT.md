# Graph Report - the-office  (2026-12-01)

## Corpus Check
- 1646 files · ~771,890 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9795 nodes · 41687 edges · 220 communities (210 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1312 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `95eb272d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- json
- draft-provenance.ts
- digest
- command
- Store
- metadata-park-words.ts
- cx
- office/config.ts
- launcher-run.ts
- run-directories.ts
- outbox.ts
- pass.ts
- holdReason
- constellation-runtime.ts
- reader-layout.ts
- project-graphql.ts
- Button
- overseer/commands.ts
- pilot-delivery.ts
- digest
- incidents.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- JiraIssuePublisher
- engine.ts
- run-model.ts
- investigations/ledger.ts
- overseer-launch.mjs
- api-routes.ts
- slack-mapping.ts
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- LoadingState
- Ticket
- time-scope.ts
- sandbox-qualification.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- superseded-wiki-pr.ts
- poll-timings.ts
- budget-ledger.ts
- worker-result.ts
- blocker-followups.ts
- alert-issue.ts
- release-marker-stop.ts
- work-summary.ts
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- reader-profiles.ts
- agents.ts
- provider-observation.ts
- process.ts
- run-accounting.ts
- implementation-recovery.ts
- Refused
- ref_node_path
- ref_node_util
- accessibility-sources.ts
- features.ts
- DeploymentFence
- subjectKey
- PeoplePanel.tsx
- sanitize
- store.ts
- worker-runtime.ts
- publish-pr.ts
- lookup/receipts.ts
- plan-sync.ts
- guest-identity.ts
- installation-token.ts
- shared.ts
- write-boundary.ts
- readBoundedNoFollowSync
- entry.ts
- release-marker-policy.ts
- time-ledger.ts
- office/readiness.ts
- record-trigger.ts
- cases.ts
- assignment-poll.ts
- features/commands.ts
- jira-time.ts
- outbox.ts
- return-marked-candidate.ts
- release-manifest.ts
- .emit
- credential-spans.ts
- office-client.ts
- backup-stores.ts
- push-destination.ts
- apk-package.ts
- build-image.ts
- builder_init.py
- .transaction
- notifications.ts
- LessonReviewState.tsx
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- workKey
- call-scope.ts
- offices.ts
- common.cjs
- indeterminate
- index.ts
- marker-correction-task.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- copy.ts
- session-context-client.ts
- Engine
- scheduled-work.ts
- ref_node_child_process
- run.ts
- LaunchDescription.swift
- original-git.ts
- lesson-selection.ts
- install-overseer.mjs
- office-authors.ts
- preferences-store.ts
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- app-config.ts
- http/context.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- remove-candidate.ts
- change-scope.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- follow-production.ts
- plans.cjs
- diagnostic-snapshot.ts
- launch.mjs
- refresh-issue-state.cjs
- halt-report.ts
- Lesson
- knowledge.ts
- admit-improvement.ts
- ref_zod
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- pr-conversation-comment.ts
- DailyCTO.tsx
- assignments.ts
- kernel-image.ts
- restart-stopped-writers.ts
- ticket-evidence.ts
- unsent-draft.ts
- restart-writer.ts
- deploy-plan.ts
- goal-reviews.ts
- fact-bounds.ts
- SoundPlayer
- DataPack
- record-active.ts
- fault
- hashlib
- packed-consumer-pnpm.ts
- reader_result.py
- reconcile-merges.cjs
- link-draft-issue.ts
- SessionBridge
- enrollment-gate.ts
- board-readback.ts
- build-overseer-launcher.mjs
- restoreInPlace
- triage.ts
- inventoryFault
- resume-control.ts
- activation-recovery.ts
- launcher-state.mjs
- telemetry/report.ts
- index.tsx
- coordination.ts
- capture-session-clone.py
- Foundation
- ref_node_url
- it-specialist.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- marker-correction.ts
- command-registry.ts
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- TicketJob
- OfficeSnapshot
- session-snapshot-cleanup.ts
- derive_material
- pre-push-boundary.ts
- routing.js
- claude-session-inventory.ts
- slack-supersession.ts
- IncidentLedger
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- App.tsx
- release-unpark.ts
- qa-case-attestation.ts
- check.cjs
- brain-maintenance.ts
- deploy-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 593 edges
2. `TicketJob` - 332 edges
3. `digest()` - 262 edges
4. `GitHubDelivery` - 179 edges
5. `command()` - 174 edges
6. `holdReason()` - 161 edges
7. `currentAssignment()` - 160 edges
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

## Communities (220 total, 10 thin omitted)

### Community 0 - "json"
Cohesion: 0.07
Nodes (44): NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record(), recordRunnerFailure() (+36 more)

### Community 1 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 2 - "digest"
Cohesion: 0.10
Nodes (32): closedReadonlyPlan(), Document, document(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership() (+24 more)

### Community 3 - "command"
Cohesion: 0.11
Nodes (31): CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, DeployCommandOptions, ControllerLaunch, captureCost(), costLedger(), summary() (+23 more)

### Community 4 - "Store"
Cohesion: 0.06
Nodes (67): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), readBackOrThrow(), retryRead(), adoptDependabot(), closesIssue() (+59 more)

### Community 5 - "metadata-park-words.ts"
Cohesion: 0.06
Nodes (49): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait(), environmentWait(), capacityInterruptedRun() (+41 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (94): OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), ServiceHealthRow() (+86 more)

### Community 7 - "office/config.ts"
Cohesion: 0.14
Nodes (29): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+21 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (70): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+62 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.06
Nodes (72): bootPart(), commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION (+64 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (58): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+50 more)

### Community 11 - "pass.ts"
Cohesion: 0.08
Nodes (51): FailureEvent, failureLine(), LINE_LIMIT, RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures() (+43 more)

### Community 12 - "holdReason"
Cohesion: 0.06
Nodes (74): boardPreflightCandidate(), Ownership, reconcileBoardPreflight(), partialLocalCleanupCandidate(), savedActivationFailure(), candidateInput(), children, oldAdoptionBasis() (+66 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle, system(), unit() (+53 more)

### Community 14 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.09
Nodes (64): recheckBasePreflight(), initialBacklog(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE (+56 more)

### Community 16 - "Button"
Cohesion: 0.07
Nodes (63): recover(), act(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+55 more)

### Community 17 - "overseer/commands.ts"
Cohesion: 0.06
Nodes (61): header(), readStanding(), BILLING_MODE, guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus() (+53 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (76): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed() (+68 more)

### Community 19 - "digest"
Cohesion: 0.06
Nodes (88): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, runHarnessStage(), Binding, historyBeforeWrite() (+80 more)

### Community 20 - "incidents.ts"
Cohesion: 0.06
Nodes (53): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+45 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (64): WRITER_STAGES, dependencyEligibility(), canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+56 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.09
Nodes (60): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, automationMergePolicy(), adoptionFor(), belongsTo(), botOf(), matchesRedo() (+52 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (65): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+57 more)

### Community 24 - "JiraIssuePublisher"
Cohesion: 0.22
Nodes (4): contentSchema(), JiraIssuePublisher, Transition, Content

### Community 25 - "engine.ts"
Cohesion: 0.11
Nodes (26): enableNightly(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold (+18 more)

### Community 26 - "run-model.ts"
Cohesion: 0.04
Nodes (100): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+92 more)

### Community 27 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (22): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), implementationReplacementResolution() (+14 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "api-routes.ts"
Cohesion: 0.15
Nodes (20): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git (+12 more)

### Community 30 - "slack-mapping.ts"
Cohesion: 0.19
Nodes (19): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+11 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.05
Nodes (83): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+75 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+42 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.07
Nodes (63): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+55 more)

### Community 35 - "LoadingState"
Cohesion: 0.10
Nodes (35): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), FeatureDocuments(), MarkdownBody, Activity(), ActivityTimeline() (+27 more)

### Community 36 - "Ticket"
Cohesion: 0.05
Nodes (68): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, intakeMembership() (+60 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (106): privateDirectories(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+98 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.09
Nodes (57): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+49 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+5 more)

### Community 41 - "deploy.ts"
Cohesion: 0.10
Nodes (43): abandon(), advance(), controllerOf(), Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest (+35 more)

### Community 42 - "superseded-wiki-pr.ts"
Cohesion: 0.13
Nodes (46): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+38 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (55): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+47 more)

### Community 45 - "worker-result.ts"
Cohesion: 0.12
Nodes (27): originalQuotaReceipts(), read(), committedNotePage(), digest(), recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation() (+19 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 47 - "alert-issue.ts"
Cohesion: 0.12
Nodes (32): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+24 more)

### Community 48 - "release-marker-stop.ts"
Cohesion: 0.17
Nodes (12): Classification, MarkerInspection, releaseMarkerStop(), short(), wording(), CorrectionCheckout, CorrectionMapping, ReleaseMarkerCommit (+4 more)

### Community 49 - "work-summary.ts"
Cohesion: 0.08
Nodes (43): jiraQueueProgress(), nextStage(), compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, STAGE_LABELS, STAGE_ROLE (+35 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (52): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+44 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (47): dispatchNightly(), requestDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+39 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (33): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+25 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 54 - "reader-profiles.ts"
Cohesion: 0.09
Nodes (29): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice (+21 more)

### Community 55 - "agents.ts"
Cohesion: 0.06
Nodes (47): implementationWorkerContext(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+39 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): az(), correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome() (+34 more)

### Community 57 - "process.ts"
Cohesion: 0.07
Nodes (52): Assignment, jiraText(), descriptionPreimage(), plain(), publicationDescription(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+44 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.05
Nodes (60): knownAmount(), BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add() (+52 more)

### Community 59 - "implementation-recovery.ts"
Cohesion: 0.05
Nodes (78): AdmissionOwners, matchingOwner(), recordJobApproach(), PrerequisitesSchema, adoptCandidate(), reported, Scope, advisoryPM() (+70 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "ref_node_path"
Cohesion: 0.04
Nodes (103): interruptedImplementation(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+95 more)

### Community 62 - "ref_node_util"
Cohesion: 0.07
Nodes (75): containedFile(), currentBoundWorker(), readBoundResult(), withoutReviewAdvisories(), acceptStageResult(), StageContext, quotaWriterReview(), unresolvedWorkerFailure() (+67 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (43): Write, PublicationReceipt, assignableUsers(), humanDefaultAssignee(), Assign, Board, GitHubIssuePublisher, number() (+35 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureBaseline, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase, FeaturePlanningActivation (+30 more)

### Community 65 - "DeploymentFence"
Cohesion: 0.40
Nodes (3): assertToken(), Body, DeploymentFence

### Community 66 - "subjectKey"
Cohesion: 0.04
Nodes (76): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), dismissalLapse(), brokenReply(), housekeepingLapse(), OfficeObservation (+68 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 68 - "sanitize"
Cohesion: 0.04
Nodes (79): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+71 more)

### Community 69 - "store.ts"
Cohesion: 0.08
Nodes (32): deliveryAdmission(), autoAdopts(), NOT_YET, waitsQuietly(), AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), stagePrompt() (+24 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (67): pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), clearUnblockBrief(), key(), saveUnblockBrief() (+59 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.08
Nodes (85): unsettledFor(), forwardUpdate(), hasForwardReceipt(), pushArguments(), createdContentSha256(), draftProvenanceRead(), harnessDraft(), assertExistingPublication() (+77 more)

### Community 72 - "lookup/receipts.ts"
Cohesion: 0.22
Nodes (10): clip(), MISSED_QUERY_LIMIT, missedQueries(), MissedQuery, decodeLookupJournal(), LookupJournal, KnowledgeAssignment, LessonExposure (+2 more)

### Community 73 - "plan-sync.ts"
Cohesion: 0.09
Nodes (41): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+33 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "installation-token.ts"
Cohesion: 0.11
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 76 - "shared.ts"
Cohesion: 0.05
Nodes (89): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), inspect() (+81 more)

### Community 77 - "write-boundary.ts"
Cohesion: 0.07
Nodes (41): GitHubAppConfig, AppReadiness, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+33 more)

### Community 78 - "readBoundedNoFollowSync"
Cohesion: 0.13
Nodes (23): done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), attributedThread(), codexHome(), createdAt(), dayDirs() (+15 more)

### Community 79 - "entry.ts"
Cohesion: 0.09
Nodes (27): guidanceExcerpt(), EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+19 more)

### Community 80 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 81 - "time-ledger.ts"
Cohesion: 0.09
Nodes (38): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+30 more)

### Community 82 - "office/readiness.ts"
Cohesion: 0.21
Nodes (12): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, BlockedCause (+4 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "assignment-poll.ts"
Cohesion: 0.09
Nodes (56): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+48 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.17
Nodes (22): commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, GitHubFeaturePublisher, FeaturePlanningBindings, assertQuestionVisibility() (+14 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (40): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+32 more)

### Community 88 - "outbox.ts"
Cohesion: 0.13
Nodes (21): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+13 more)

### Community 89 - "return-marked-candidate.ts"
Cohesion: 0.27
Nodes (12): moveBranch(), originalGit(), inspectReleaseMarkers(), carriesMarker(), observeWriterCheckout(), read(), returnMarkedCandidate(), Candidate (+4 more)

### Community 90 - "release-manifest.ts"
Cohesion: 0.08
Nodes (33): [cmd,...rawArgs], runningRevision(), runningRevision(), AppTrialCommandIO, runtimeRevision(), PIN_ENTRY, pinCommand(), BUILD_ENV (+25 more)

### Community 91 - ".emit"
Cohesion: 0.05
Nodes (57): assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, consumeQAPlanRetry(), Decision, requestQAPlanRetry(), configureNotices() (+49 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (74): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+66 more)

### Community 93 - "office-client.ts"
Cohesion: 0.10
Nodes (26): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+18 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (29): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+21 more)

### Community 97 - "build-image.ts"
Cohesion: 0.05
Nodes (81): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+73 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - ".transaction"
Cohesion: 0.12
Nodes (20): approveFeature(), featureById(), mutation(), discoveryPrompt(), planPrompt(), Link, linkFeature(), FeaturePublisher (+12 more)

### Community 100 - "notifications.ts"
Cohesion: 0.05
Nodes (42): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+34 more)

### Community 101 - "LessonReviewState.tsx"
Cohesion: 0.29
Nodes (10): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+2 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): withGitHubOperation(), ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 105 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+16 more)

### Community 106 - "workKey"
Cohesion: 0.13
Nodes (26): notOwned(), resumeLinkedDelivery(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue() (+18 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.04
Nodes (71): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), add(), addSource(), busiest() (+63 more)

### Community 108 - "offices.ts"
Cohesion: 0.09
Nodes (15): currentOutbox(), servedOutbox(), deliveryRetryDecisions(), QuestionNotifications, incidentNotices(), isNotice(), readNotices(), leadershipContext() (+7 more)

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 111 - "index.ts"
Cohesion: 0.10
Nodes (21): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+13 more)

### Community 112 - "marker-correction-task.ts"
Cohesion: 0.15
Nodes (26): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+18 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 116 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 118 - "Engine"
Cohesion: 0.06
Nodes (25): maintenancePolicies(), ResumeProject, captureMaintenanceStep(), accessibilitySources(), sourceFindings, sourceReview(), CmsFollowUpContext, cmsFollowUpInstructions() (+17 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), waitingForCard() (+36 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "run.ts"
Cohesion: 0.13
Nodes (20): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+12 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "original-git.ts"
Cohesion: 0.16
Nodes (29): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+21 more)

### Community 124 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (23): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+15 more)

### Community 125 - "install-overseer.mjs"
Cohesion: 0.14
Nodes (36): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+28 more)

### Community 126 - "office-authors.ts"
Cohesion: 0.09
Nodes (43): ActiveEntry, RollbackEntry, RouteEntry, githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+35 more)

### Community 127 - "preferences-store.ts"
Cohesion: 0.14
Nodes (14): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+6 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.21
Nodes (19): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+11 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, TelemetrySync, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+30 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "app-config.ts"
Cohesion: 0.29
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 132 - "http/context.ts"
Cohesion: 0.17
Nodes (9): PORT, RequestContext, ServiceContext, staticRoute(), DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "remove-candidate.ts"
Cohesion: 0.12
Nodes (27): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+19 more)

### Community 137 - "change-scope.ts"
Cohesion: 0.10
Nodes (33): levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate(), latestQA() (+25 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (32): file, project, root, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+24 more)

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
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 143 - "launch.mjs"
Cohesion: 0.15
Nodes (38): LOOPBACK, officeOrigin(), passDeadline(), dispatch(), reportedOutcome(), stopOrWait(), bounded(), isObject() (+30 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "halt-report.ts"
Cohesion: 0.08
Nodes (26): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+18 more)

### Community 146 - "Lesson"
Cohesion: 0.21
Nodes (8): LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Lesson

### Community 147 - "knowledge.ts"
Cohesion: 0.09
Nodes (34): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+26 more)

### Community 148 - "admit-improvement.ts"
Cohesion: 0.13
Nodes (26): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), improvementEligible(), curateLesson(), Curation (+18 more)

### Community 149 - "ref_zod"
Cohesion: 0.07
Nodes (53): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+45 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.08
Nodes (31): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+23 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "pr-conversation-comment.ts"
Cohesion: 0.29
Nodes (10): REBASE, rebaseArgs(), rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl() (+2 more)

### Community 155 - "DailyCTO.tsx"
Cohesion: 0.32
Nodes (8): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, InlineText(), reviewExcerpt(), ReviewText()

### Community 156 - "assignments.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode (+22 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "restart-stopped-writers.ts"
Cohesion: 0.38
Nodes (8): restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (39): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+31 more)

### Community 160 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 161 - "restart-writer.ts"
Cohesion: 0.17
Nodes (22): ATTEMPT_DELAYS_MS, nextAttemptAt(), readQuotaCandidate(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+14 more)

### Community 162 - "deploy-plan.ts"
Cohesion: 0.25
Nodes (16): DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable() (+8 more)

### Community 163 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "record-active.ts"
Cohesion: 0.87
Nodes (4): ActiveRelease, readActiveRelease(), recordActive(), releasePaths()

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "link-draft-issue.ts"
Cohesion: 0.17
Nodes (18): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), discover(), hasRoutingRefs(), LinkedPickup, live() (+10 more)

### Community 174 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (20): eligibility(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+12 more)

### Community 176 - "board-readback.ts"
Cohesion: 0.16
Nodes (14): quotaEffects(), readQuotaEffects(), openPullInventory(), originalBoardWrite(), settleOriginalBoard(), dashboardEffects(), subjectEffects(), unsettled (+6 more)

### Community 177 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.03
Nodes (118): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+110 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "activation-recovery.ts"
Cohesion: 0.07
Nodes (73): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+65 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.26
Nodes (19): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), readOwner() (+11 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 186 - "index.tsx"
Cohesion: 0.06
Nodes (51): Conversation(), ConversationDraft, slackMessageStatus(), SlackDeliveryCard(), ApprovalPreview(), loadPreview(), FeatureDelivery(), TicketPreview() (+43 more)

### Community 187 - "coordination.ts"
Cohesion: 0.04
Nodes (39): reconcileNoticeConfirmations(), admitQueuedReview(), reviewAdmission(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema (+31 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_node_url"
Cohesion: 0.19
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+2 more)

### Community 192 - "it-specialist.ts"
Cohesion: 0.16
Nodes (20): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+12 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "marker-correction.ts"
Cohesion: 0.15
Nodes (24): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+16 more)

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

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "TicketJob"
Cohesion: 0.03
Nodes (147): readBoundRecovery(), writerRestartInstruction(), findingsBlock(), assertDeliveryMayMutate(), assertMayMutate(), handsOff(), harnessDelivers(), legacyRecovery() (+139 more)

### Community 207 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (44): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+36 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "IncidentLedger"
Cohesion: 0.07
Nodes (56): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+48 more)

### Community 222 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), SendMessage, BrainDrawer(), blank(), goalInput, Goals(), resetDraft(), save() (+58 more)

### Community 223 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "brain-maintenance.ts"
Cohesion: 0.06
Nodes (44): CheckpointEligibility, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), brainCheckpointCompletion(), coverageSchema (+36 more)

### Community 231 - "deploy-command.ts"
Cohesion: 0.10
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+36 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1705 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `draft-provenance.ts`, `digest`, `command`, `metadata-park-words.ts`, `office/config.ts`, `outbox.ts`, `holdReason`, `project-graphql.ts`, `pilot-delivery.ts`, `digest`, `incidents.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `JiraIssuePublisher`, `engine.ts`, `investigations/ledger.ts`, `api-routes.ts`, `slack-mapping.ts`, `stopped-record.ts`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `superseded-wiki-pr.ts`, `poll-timings.ts`, `worker-result.ts`, `blocker-followups.ts`, `alert-issue.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `run-accounting.ts`, `implementation-recovery.ts`, `ref_node_path`, `ref_node_util`, `accessibility-sources.ts`, `subjectKey`, `sanitize`, `store.ts`, `worker-runtime.ts`, `publish-pr.ts`, `lookup/receipts.ts`, `plan-sync.ts`, `shared.ts`, `write-boundary.ts`, `time-ledger.ts`, `record-trigger.ts`, `assignment-poll.ts`, `features/commands.ts`, `jira-time.ts`, `return-marked-candidate.ts`, `.emit`, `.transaction`, `notifications.ts`, `pr-observation-graphql.ts`, `workKey`, `call-scope.ts`, `offices.ts`, `indeterminate`, `marker-correction-task.ts`, `session-bridge.ts`, `copy.ts`, `Engine`, `scheduled-work.ts`, `run.ts`, `original-git.ts`, `lesson-selection.ts`, `office-authors.ts`, `remove-candidate.ts`, `controller-runtime.ts`, `follow-production.ts`, `diagnostic-snapshot.ts`, `knowledge.ts`, `admit-improvement.ts`, `state-parts.ts`, `pr-conversation-comment.ts`, `assignments.ts`, `ticket-evidence.ts`, `restart-writer.ts`, `goal-reviews.ts`, `link-draft-issue.ts`, `SessionBridge`, `enrollment-gate.ts`, `board-readback.ts`, `activation-recovery.ts`, `telemetry/report.ts`, `coordination.ts`, `it-specialist.ts`, `marker-correction.ts`, `TicketJob`, `OfficeSnapshot`, `IncidentLedger`, `release-unpark.ts`, `brain-maintenance.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `json` be split into smaller, more focused modules?**
  _Cohesion score 0.07467532467532467 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `metadata-park-words.ts`, `pass.ts`, `follow-production.ts`, `halt-report.ts`, `overseer/commands.ts`, `ref_node_crypto`, `advance-metadata-park.ts`, `api-routes.ts`, `slack-mapping.ts`, `stopped-record.ts`, `jiraBinding`, `Ticket`, `trial-comment.ts`, `daily-cto.ts`, `agents.ts`, `provider-observation.ts`, `process.ts`, `store.ts`, `worker-runtime.ts`, `publish-pr.ts`, `lookup/receipts.ts`, `write-boundary.ts`, `IncidentLedger`, `.emit`, `office-client.ts`, `notifications.ts`, `spawn-command.ts`, `service-health.ts`, `index.ts`, `marker-correction-task.ts`, `scheduled-work.ts`, `run.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.09693877551020408 - nodes in this community are weakly interconnected._
- **Why does `workKey()` connect `workKey` to `Store`, `remove-candidate.ts`, `holdReason`, `diagnostic-snapshot.ts`, `project-graphql.ts`, `digest`, `ref_node_crypto`, `stopped-record.ts`, `restart-writer.ts`, `jiraBinding`, `scheduler.ts`, `link-draft-issue.ts`, `activation-recovery.ts`, `process.ts`, `implementation-recovery.ts`, `coordination.ts`, `ref_node_path`, `ref_node_util`, `accessibility-sources.ts`, `subjectKey`, `store.ts`, `shared.ts`, `TicketJob`, `write-boundary.ts`, `return-marked-candidate.ts`, `.emit`, `brain-maintenance.ts`, `notifications.ts`, `scheduled-work.ts`, `run.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `command` be split into smaller, more focused modules?**
  _Cohesion score 0.10520487264673312 - nodes in this community are weakly interconnected._