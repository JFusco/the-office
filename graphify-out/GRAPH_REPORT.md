# Graph Report - the-office  (2026-11-30)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 9338 nodes · 38749 edges · 221 communities (211 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1215 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19158c68`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- artifact
- shared.ts
- holdReason
- write-boundary.ts
- github-delivery.ts
- triage.ts
- cx
- Store
- launch.mjs
- StageResult
- outbox.ts
- currentAssignment
- .emit
- MapView.tsx
- subjectKey
- scheduled-captures.ts
- Button
- record-trigger.ts
- pilot-delivery.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- notifications.ts
- delivery-repairs.ts
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- sanitize
- agents.ts
- stopped-record.ts
- worker-result.ts
- OfficeScene.tsx
- jiraBinding
- index.tsx
- dependency-bots/adopt.ts
- OfficeSnapshot
- projects.ts
- trial-comment.ts
- .save
- time-scope.ts
- sanitizeObject
- cec.ts
- budget-ledger.ts
- harness-baseline.ts
- blocker-followups.ts
- investigations/ledger.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- overseer/commands.ts
- run-directories.ts
- redactEvidence
- provider-observation.ts
- offices.ts
- pass.ts
- lesson-selection.ts
- Refused
- Ticket
- harnessDelivers
- superseded-wiki-pr.ts
- features.ts
- deploy.ts
- contracts/stale-state.ts
- Role
- ref_zod
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- Conversation.tsx
- incidents.ts
- guest-identity.ts
- sandbox-qualification.ts
- constellation-runtime.ts
- vm-service.ts
- it-specialist.ts
- workKey
- incidents/routes.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- launcher-run.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- halt-report.ts
- backup-stores.ts
- capture-session-clone.py
- apk-package.ts
- reader-layout.ts
- builder_init.py
- classify-marked-commits.ts
- office-client.ts
- Goals.tsx
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- remove-candidate.ts
- metered-runner.ts
- Offices
- common.cjs
- original-git.ts
- runner-root.ts
- assignment.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- reader-profiles.ts
- session-context-client.ts
- http/commands.ts
- cost-ledger.ts
- ref_node_child_process
- draft-provenance.ts
- LaunchDescription.swift
- ticket-evidence.ts
- enrollment-gate.ts
- slack-mapping.ts
- weekly-rollup.ts
- time-scope.ts
- jira-attempts.ts
- publish-pr.ts
- viewer.js
- features/commands.ts
- Engine
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- release-marker-stop.ts
- work.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- on-merge-sync.cjs
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- github-calls.ts
- diagnostic-snapshot.ts
- admit-improvement.ts
- provider-files.ts
- time-ledger.ts
- ref_node_sqlite
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- call-scope.ts
- call-outcome.ts
- reader.ts
- coordination.ts
- timed-statements.ts
- evidence-artifacts.ts
- json-layers.ts
- engine.ts
- retrospective-subject.ts
- lesson-issue-ready.ts
- fact-bounds.ts
- checkpoint-completion.ts
- DataPack
- useLiveTiming.ts
- fault
- hashlib
- bare-value.ts
- reader_result.py
- reconcile-merges.cjs
- call-ledger.ts
- RateLimitSamples
- pr-observation-shape.ts
- knowledgeSnapshot
- effects.ts
- security.ts
- packet-image.ts
- SessionBridge
- inventoryFault
- resume-control.ts
- cpio-newc.ts
- StateParts
- telemetry/report.ts
- deployment-fence.ts
- preferences-store.ts
- OfficeConfigView.tsx
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- pre-push-boundary.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- serve-graph.cjs
- MachineConfiguration.swift
- command-registry.ts
- validate_pr_body.cjs
- stale-draft/facts.ts
- extract-worker.mjs
- cli.ts
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- record-active.ts
- wait-idle.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- derive_material
- JiraWorklogTransport
- routing.js
- reread-uncertain.ts
- qa-plan-retry.ts
- slack-supersession.ts
- packed-consumer-pnpm.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 538 edges
2. `TicketJob` - 284 edges
3. `digest()` - 199 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 153 edges
6. `holdReason()` - 153 edges
7. `OfficeSnapshot` - 125 edges
8. `artifact()` - 125 edges
9. `currentAssignment()` - 121 edges
10. `StageResult` - 120 edges

## Surprising Connections (you probably didn't know these)
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/stage-reconciliation.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/repairs/queue-repairs.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/github-readiness.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/refresh-merge-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/recovery/closeout/github-closeout.ts -> server/delivery/pipeline/github-delivery.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`

## Communities (221 total, 10 thin omitted)

### Community 0 - "artifact"
Cohesion: 0.04
Nodes (146): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+138 more)

### Community 1 - "shared.ts"
Cohesion: 0.04
Nodes (105): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+97 more)

### Community 2 - "holdReason"
Cohesion: 0.03
Nodes (125): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WRITER_STAGES, WriterRestartCandidate (+117 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.03
Nodes (120): officeMergeProvenance(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject (+112 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.04
Nodes (94): writerRestartInstruction(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance(), discover(), hasRoutingRefs() (+86 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (113): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+105 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (94): Conversation(), slackMessageStatus(), SlackDeliveryCard(), FeatureDocuments(), MarkdownBody, views, FeatureList(), blockedSummary() (+86 more)

### Community 7 - "Store"
Cohesion: 0.05
Nodes (70): MergeNotifications, approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), planPrompt() (+62 more)

### Community 8 - "launch.mjs"
Cohesion: 0.06
Nodes (97): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+89 more)

### Community 9 - "StageResult"
Cohesion: 0.05
Nodes (84): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), qaPlanEvidenceGap(), containedFile(), stageResultGap(), findingsBlock() (+76 more)

### Community 10 - "outbox.ts"
Cohesion: 0.05
Nodes (86): metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems(), sameOwnerSteps() (+78 more)

### Community 11 - "currentAssignment"
Cohesion: 0.06
Nodes (82): recoverCTOInput(), PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+74 more)

### Community 12 - ".emit"
Cohesion: 0.04
Nodes (54): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), admitReadyCards(), WAIT_STATUSES, confirmedGone(), goneQuery() (+46 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+56 more)

### Community 14 - "subjectKey"
Cohesion: 0.06
Nodes (75): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions (+67 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (68): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+60 more)

### Community 16 - "Button"
Cohesion: 0.06
Nodes (58): authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureOverview() (+50 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.05
Nodes (62): maintenancePolicies(), GitHubOperations, writerRefused(), writerSuccessor(), captureMaintenanceStep(), accessibilitySources(), actionable(), closingPull() (+54 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+66 more)

### Community 19 - "digest"
Cohesion: 0.08
Nodes (70): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+62 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (62): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+54 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (66): restartStoppedWriters(), unchangedSinceAccepted(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+58 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (73): refusal(), MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), merge() (+65 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (71): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, advanceMetadataPark(), Parked, releaseWords() (+63 more)

### Community 24 - "notifications.ts"
Cohesion: 0.06
Nodes (56): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+48 more)

### Community 25 - "delivery-repairs.ts"
Cohesion: 0.06
Nodes (60): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+52 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (79): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+71 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (70): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+62 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "sanitize"
Cohesion: 0.06
Nodes (56): implementationContinuationRoute(), qaPlanRetryRoute(), assertQuestionVisibility(), readNotices(), close(), config, itSpecialist, loadedRevision (+48 more)

### Community 30 - "agents.ts"
Cohesion: 0.05
Nodes (51): implementationWorkerContext(), RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation(), StageContinuation (+43 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.08
Nodes (57): capabilityBlockedReviews(), latestReviews(), Admission, boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+49 more)

### Community 32 - "worker-result.ts"
Cohesion: 0.07
Nodes (47): assignmentKnowledge(), committedNotePage(), KnowledgeContext, digest(), AssignmentLookups, assignmentLookups, Binding, lookupInstructions() (+39 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 34 - "jiraBinding"
Cohesion: 0.10
Nodes (57): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+49 more)

### Community 35 - "index.tsx"
Cohesion: 0.05
Nodes (58): knowledgeOutbox(), LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST (+50 more)

### Community 36 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (53): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue() (+45 more)

### Community 37 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (52): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, OfficeSnapshot, STAGE_LABELS, STAGE_ROLE (+44 more)

### Community 38 - "projects.ts"
Cohesion: 0.07
Nodes (55): projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema (+47 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 40 - ".save"
Cohesion: 0.06
Nodes (29): BrainFollowup, Clock, systemClock, DATA, OfficeCapacity, fifo(), ScheduledWork, Scheduler (+21 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.08
Nodes (53): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+45 more)

### Community 42 - "sanitizeObject"
Cohesion: 0.07
Nodes (49): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+41 more)

### Community 43 - "cec.ts"
Cohesion: 0.07
Nodes (52): escaped(), IntakeBinding, intakeEnumeration(), intakeMembership(), movedHeadNote(), cecPrompt(), cecIntakePrompt(), cecReadbackPrompt() (+44 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (56): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+48 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (21): intakeJql(), intakeLocation(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage() (+13 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), readBackConversations() (+47 more)

### Community 47 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (41): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), finishedSubjectResolution() (+33 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.10
Nodes (51): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+43 more)

### Community 49 - "App.tsx"
Cohesion: 0.06
Nodes (44): App(), CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase, floorVariants, leftDoor (+36 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (47): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+39 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): dispatchNightly(), requestDelivery(), enrolled(), assessmentSignal(), failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+37 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.08
Nodes (29): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+21 more)

### Community 53 - "overseer/commands.ts"
Cohesion: 0.07
Nodes (52): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), officeUrl(), Condition, count (+44 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.08
Nodes (52): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+44 more)

### Community 55 - "redactEvidence"
Cohesion: 0.09
Nodes (47): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+39 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (44): az(), correlatedBuild(), nativeRead(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed() (+36 more)

### Community 57 - "offices.ts"
Cohesion: 0.09
Nodes (35): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), AssessmentSignals, DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+27 more)

### Community 58 - "pass.ts"
Cohesion: 0.08
Nodes (49): FailureEvent, failureLine(), LINE_LIMIT, RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures() (+41 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (47): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+39 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "Ticket"
Cohesion: 0.09
Nodes (34): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+26 more)

### Community 62 - "harnessDelivers"
Cohesion: 0.09
Nodes (39): NOT_AT_TARGET, assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), requireDeliveryAuthority(), assertDeliveryMayMutate(), harnessDelivers() (+31 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 64 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), pendingQuestions(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff (+34 more)

### Community 65 - "deploy.ts"
Cohesion: 0.11
Nodes (45): fenceTokenDigest(), abandon(), advance(), controllerOf(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+37 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (36): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), STOPPED, historyMapping, Kind (+28 more)

### Community 67 - "Role"
Cohesion: 0.10
Nodes (44): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+36 more)

### Community 68 - "ref_zod"
Cohesion: 0.08
Nodes (30): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+22 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): freshOwnershipRead(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), resumingDraft() (+35 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (36): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), contextPacket(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+28 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.16
Nodes (39): unsettledFor(), draftProvenanceRead(), harnessDraft(), assertExistingPublication(), ExistingPublicationConflict, Execute, readPublication(), admitStaleDraft() (+31 more)

### Community 72 - "Conversation.tsx"
Cohesion: 0.10
Nodes (37): ConversationDraft, createConversationDrafts(), SendMessage, isLessonDecision(), blocker(), recommendedReply(), BrainDrawer(), DrawerHeading() (+29 more)

### Community 73 - "incidents.ts"
Cohesion: 0.09
Nodes (42): groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync() (+34 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "sandbox-qualification.ts"
Cohesion: 0.06
Nodes (45): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within(), ALLOW_PROBES (+37 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (27): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+19 more)

### Community 77 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 78 - "it-specialist.ts"
Cohesion: 0.09
Nodes (30): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+22 more)

### Community 79 - "workKey"
Cohesion: 0.09
Nodes (36): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+28 more)

### Community 80 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (37): DISMISSAL_CITATIONS, DismissalRequest, dismissalRequest(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES (+29 more)

### Community 81 - "run-model.ts"
Cohesion: 0.08
Nodes (37): LedgerOptions, AttributedFailure, NotDispatched, GroupState, RotationEvidence, PassProof, claudeOutcome(), codexOutcome() (+29 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.10
Nodes (43): timeoutsValid(), matchesPolicy(), profileEligibility(), workerEnvironment(), checkKind(), checkPolicyDirectories(), checkPolicyInputs(), code() (+35 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "launcher-run.ts"
Cohesion: 0.09
Nodes (33): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+25 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+20 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, ApkKey (+26 more)

### Community 89 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.13
Nodes (34): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+26 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.09
Nodes (35): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+27 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.07
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 93 - "halt-report.ts"
Cohesion: 0.08
Nodes (25): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+17 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "capture-session-clone.py"
Cohesion: 0.08
Nodes (31): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+23 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+22 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 100 - "office-client.ts"
Cohesion: 0.10
Nodes (27): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+19 more)

### Community 101 - "Goals.tsx"
Cohesion: 0.11
Nodes (30): OutboxSavedImplementation(), apply(), review(), CTOReview(), goalState, DailyCTO(), GoalHistory(), load() (+22 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (34): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+26 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (25): childEnvironment(), exitFailure(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+17 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+16 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (25): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+17 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.12
Nodes (30): failed(), graphqlCounts(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), graphqlFamily(), GraphqlAnswer, graphqlAnswer() (+22 more)

### Community 108 - "Offices"
Cohesion: 0.11
Nodes (8): servedOutbox(), QuestionNotifications, isNotice(), file, project, root, projectById(), Offices

### Community 109 - "common.cjs"
Cohesion: 0.13
Nodes (30): connections(), fs, main(), path, fs, main(), parse(), path (+22 more)

### Community 110 - "original-git.ts"
Cohesion: 0.14
Nodes (28): Classification, Git, hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits() (+20 more)

### Community 111 - "runner-root.ts"
Cohesion: 0.16
Nodes (27): resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, privateDirectories(), RunnerPaths, runnerPaths(), PIN_ENTRY, pinCommand() (+19 more)

### Community 112 - "assignment.ts"
Cohesion: 0.14
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+15 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.12
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 116 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (28): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+20 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 118 - "http/commands.ts"
Cohesion: 0.15
Nodes (22): Decision, requestQAPlanRetry(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), normalizeStatement(), configureKnowledge(), declineLessonIssue() (+14 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+16 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 121 - "draft-provenance.ts"
Cohesion: 0.13
Nodes (24): maintenanceVerifiedDraft(), returnDraftToPromotion(), contentTypes, readStoppedClaudeNative(), recordTypes, DraftProvenance, draftStep(), draftWorker() (+16 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "ticket-evidence.ts"
Cohesion: 0.16
Nodes (20): jiraRecord(), assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), EVIDENCE_LIMITS, EvidenceReadContext (+12 more)

### Community 124 - "enrollment-gate.ts"
Cohesion: 0.23
Nodes (21): eligibility(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+13 more)

### Community 125 - "slack-mapping.ts"
Cohesion: 0.19
Nodes (20): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+12 more)

### Community 126 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (25): learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RollupResult, RollupResultSchema (+17 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.19
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+15 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 129 - "publish-pr.ts"
Cohesion: 0.15
Nodes (24): retryRead(), createdContentSha256(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), remoteRefs() (+16 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "features/commands.ts"
Cohesion: 0.24
Nodes (18): commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, applyHarnessAction(), HarnessActionInput, harnessQuestion() (+10 more)

### Community 132 - "Engine"
Cohesion: 0.09
Nodes (4): FeatureReviewRunner, FeatureWorkflow, ResumeProject, Engine

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (20): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+12 more)

### Community 137 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 141 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 145 - "github-calls.ts"
Cohesion: 0.17
Nodes (10): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, appCredential(), serviceIdentity (+2 more)

### Community 146 - "diagnostic-snapshot.ts"
Cohesion: 0.22
Nodes (12): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), itAgent(), itDiagnostics() (+4 more)

### Community 147 - "admit-improvement.ts"
Cohesion: 0.22
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 149 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 150 - "ref_node_sqlite"
Cohesion: 0.18
Nodes (14): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), readSaved() (+6 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "call-scope.ts"
Cohesion: 0.14
Nodes (14): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boundGitHubRunner(), githubCli(), scopes, STAGES (+6 more)

### Community 155 - "call-outcome.ts"
Cohesion: 0.16
Nodes (17): boardReadFailure(), githubAuthError(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), GitHubOperation, classify() (+9 more)

### Community 156 - "reader.ts"
Cohesion: 0.13
Nodes (9): BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash, Note (+1 more)

### Community 157 - "coordination.ts"
Cohesion: 0.19
Nodes (17): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointWindow(), dueAt() (+9 more)

### Community 158 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 159 - "evidence-artifacts.ts"
Cohesion: 0.24
Nodes (14): readEvidence(), CoverageState, EvidenceAttachment, EvidenceSection, ProviderEvidence, canonical(), evidenceDigest(), evidenceHash() (+6 more)

### Community 160 - "json-layers.ts"
Cohesion: 0.19
Nodes (14): genuineGap(), NON_STRING_KEY, nonStringSpans(), WRITTEN_GAP, decode(), decodedIndex(), evenRunBefore(), JsonLayers (+6 more)

### Community 161 - "engine.ts"
Cohesion: 0.21
Nodes (13): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), enableNightly() (+5 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.21
Nodes (13): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+5 more)

### Community 163 - "lesson-issue-ready.ts"
Cohesion: 0.24
Nodes (14): assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), firstLane(), instruction(), LaneMove, move() (+6 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 165 - "checkpoint-completion.ts"
Cohesion: 0.18
Nodes (11): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+3 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "bare-value.ts"
Cohesion: 0.24
Nodes (15): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+7 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 174 - "RateLimitSamples"
Cohesion: 0.21
Nodes (5): credentialOptions(), iso(), of(), RateLimitSamples, view()

### Community 175 - "pr-observation-shape.ts"
Cohesion: 0.33
Nodes (14): ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member(), MERGEABLE, PR_STATES (+6 more)

### Community 176 - "knowledgeSnapshot"
Cohesion: 0.28
Nodes (9): knowledgeActivity(), knowledgeActivityPage(), knowledgeSnapshot(), officeKnowledgeSnapshot(), lessonForProject(), bounded(), committedKnowledgeMap(), knowledgeMap() (+1 more)

### Community 177 - "effects.ts"
Cohesion: 0.24
Nodes (6): Effects, EffectVerification, verification(), WriterRefused, EffectIntent, WriteQualification

### Community 178 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 179 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 180 - "SessionBridge"
Cohesion: 0.21
Nodes (10): DesktopSessions, claudeSessions(), LiveSession, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report (+2 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 184 - "StateParts"
Cohesion: 0.29
Nodes (3): PartRow, partSize(), StateParts

### Community 185 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 186 - "deployment-fence.ts"
Cohesion: 0.33
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceState

### Community 187 - "preferences-store.ts"
Cohesion: 0.21
Nodes (7): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, OFFICE_PREFERENCE_DEFAULTS

### Community 188 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.22
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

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

### Community 201 - "stale-draft/facts.ts"
Cohesion: 0.31
Nodes (6): RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftBinding, UnsentDraftRecovery, StopReason

### Community 202 - "extract-worker.mjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 206 - "record-active.ts"
Cohesion: 0.87
Nodes (4): ActiveRelease, readActiveRelease(), recordActive(), releasePaths()

### Community 207 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 208 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 213 - "reread-uncertain.ts"
Cohesion: 1.00
Nodes (3): dueSlackReread(), rereadUncertainSlack(), runningRevision()

### Community 214 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **17 isolated node(s):** `deadline`, `deadlineStop`, `frameworkFailure`, `invalidInput`, `inventoryMismatch` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1635 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `artifact`, `shared.ts`, `holdReason`, `write-boundary.ts`, `github-delivery.ts`, `StageResult`, `outbox.ts`, `currentAssignment`, `.emit`, `subjectKey`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `notifications.ts`, `delivery-repairs.ts`, `run-accounting.ts`, `sanitize`, `agents.ts`, `worker-result.ts`, `jiraBinding`, `dependency-bots/adopt.ts`, `OfficeSnapshot`, `trial-comment.ts`, `.save`, `sanitizeObject`, `cec.ts`, `harness-baseline.ts`, `blocker-followups.ts`, `investigations/ledger.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `redactEvidence`, `provider-observation.ts`, `offices.ts`, `lesson-selection.ts`, `Ticket`, `harnessDelivers`, `superseded-wiki-pr.ts`, `features.ts`, `contracts/stale-state.ts`, `ref_zod`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `incidents.ts`, `it-specialist.ts`, `workKey`, `record-trigger.ts`, `controller-runtime.ts`, `jira-time.ts`, `classify-marked-commits.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `Offices`, `original-git.ts`, `session-bridge.ts`, `http/commands.ts`, `cost-ledger.ts`, `draft-provenance.ts`, `ticket-evidence.ts`, `enrollment-gate.ts`, `slack-mapping.ts`, `weekly-rollup.ts`, `time-scope.ts`, `jira-attempts.ts`, `publish-pr.ts`, `features/commands.ts`, `Engine`, `release-marker-stop.ts`, `goal-reviews.ts`, `sign-in-unpark.ts`, `diagnostic-snapshot.ts`, `admit-improvement.ts`, `time-ledger.ts`, `coordination.ts`, `evidence-artifacts.ts`, `engine.ts`, `retrospective-subject.ts`, `lesson-issue-ready.ts`, `checkpoint-completion.ts`, `effects.ts`, `SessionBridge`, `StateParts`, `stale-draft/facts.ts`, `reread-uncertain.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **What connects `deadline`, `deadlineStop`, `frameworkFailure` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `artifact` be split into smaller, more focused modules?**
  _Cohesion score 0.04368866783169781 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `artifact`, `shared.ts`, `holdReason`, `write-boundary.ts`, `publish-pr.ts`, `cx`, `release-marker-stop.ts`, `StageResult`, `outbox.ts`, `currentAssignment`, `.emit`, `subjectKey`, `scheduled-captures.ts`, `sign-in-unpark.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `notifications.ts`, `delivery-repairs.ts`, `call-scope.ts`, `stopped-record.ts`, `retrospective-subject.ts`, `dependency-bots/adopt.ts`, `fact-bounds.ts`, `OfficeSnapshot`, `trial-comment.ts`, `.save`, `marker-correction.ts`, `App.tsx`, `harnessDelivers`, `superseded-wiki-pr.ts`, `scheduled-work.ts`, `unsent-draft/resume.ts`, `stale-draft/facts.ts`, `it-specialist.ts`, `workKey`, `record-trigger.ts`, `remove-candidate.ts`, `original-git.ts`, `draft-provenance.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.037082903336773304 - nodes in this community are weakly interconnected._
- **Why does `StageResult` connect `StageResult` to `artifact`, `shared.ts`, `github-delivery.ts`, `work.ts`, `currentAssignment`, `scheduled-captures.ts`, `sign-in-unpark.ts`, `pilot-delivery.ts`, `digest`, `delivery-repairs.ts`, `agents.ts`, `stopped-record.ts`, `worker-result.ts`, `jiraBinding`, `retrospective-subject.ts`, `OfficeSnapshot`, `.save`, `cec.ts`, `marker-correction.ts`, `App.tsx`, `Ticket`, `harnessDelivers`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `workKey`, `remove-candidate.ts`, `assignment.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.033290561733675506 - nodes in this community are weakly interconnected._