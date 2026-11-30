# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1562 files · ~741,249 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9427 nodes · 39393 edges · 220 communities (211 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1234 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `49324449`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- closeout-recovery.ts
- intent.ts
- holdReason
- office-authors.ts
- github-delivery.ts
- triage.ts
- cx
- Store
- install-overseer.mjs
- tracking-issue.ts
- outbox.ts
- artifact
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
- http/commands.ts
- ref_node_path
- codex-handoff.ts
- run-accounting.ts
- overseer-launch.mjs
- index.ts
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
- scheduler.ts
- time-scope.ts
- sanitizeObject
- Ticket
- budget-ledger.ts
- harness-baseline.ts
- blocker-followups.ts
- run.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- overseer/commands.ts
- run-directories.ts
- IncidentLedger
- provider-observation.ts
- offices.ts
- pass.ts
- lesson-selection.ts
- Refused
- ticket-evidence.ts
- metadata-park-words.ts
- superseded-wiki-pr.ts
- QuestionStepper.tsx
- deploy.ts
- contracts/stale-state.ts
- Role
- ref_zod
- scheduled-work.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- deferredPickup
- incidents.ts
- guest-identity.ts
- sandbox-qualification.ts
- constellation-runtime.ts
- vm-service.ts
- investigations/ledger.ts
- workKey
- incidents/routes.ts
- run-model.ts
- worker-sandbox-run.ts
- record-trigger.ts
- cases.ts
- intake/admission.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- build-image.ts
- deploy-plan.ts
- record-runner-failure.ts
- credential-spans.ts
- halt-report.ts
- backup-stores.ts
- lesson-selection.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- npm-inventory.ts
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
- cec.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- image-inputs.ts
- session-context-client.ts
- .save
- cost-ledger.ts
- ref_node_child_process
- draft-provenance.ts
- LaunchDescription.swift
- outbox.ts
- enrollment-gate.ts
- slack-mapping.ts
- weekly-rollup.ts
- time-scope.ts
- jira-attempts.ts
- release-marker-check.ts
- viewer.js
- api-routes.ts
- Store
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- assertDeliveryMayMutate
- work.ts
- TelemetryPanel.tsx
- build-guest-launcher.mjs
- check.cjs
- plans.cjs
- goal-reviews.ts
- sign-in-unpark.ts
- refresh-issue-state.cjs
- rate-limit-samples.ts
- shared.ts
- admit-improvement.ts
- provider-files.ts
- time-ledger.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- github.ts
- assignments.ts
- knowledge/routes.ts
- installation-token.ts
- continue-ownership-read.ts
- evidence-artifacts.ts
- launcher-state.mjs
- engine.ts
- retrospective-subject.ts
- write-boundary.ts
- fact-bounds.ts
- launch.mjs
- DataPack
- projects.ts
- fault
- hashlib
- process-group.mjs
- reader_result.py
- reconcile-merges.cjs
- call-ledger.ts
- follow-up-alerts.ts
- pr-observation-shape.ts
- observe-github-merges.ts
- .transaction
- interrupted-work-recovery.ts
- packet-image.ts
- SessionBridge
- inventoryFault
- resume-control.ts
- conversation-mapping.ts
- image-tree.ts
- telemetry/report.ts
- deployment-fence.ts
- OfficeProject
- OfficeConfigView.tsx
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- pre-push-boundary.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- kernel-image.ts
- common.cjs
- MachineConfiguration.swift
- ref_node_crypto
- validate_pr_body.cjs
- quota-governor.ts
- extract-worker.mjs
- cli.ts
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- http/context.ts
- candidate-child-context.ts
- store.ts
- session-snapshot-cleanup.ts
- derive_material
- claude-session-context.ts
- routing.js
- push-destination.ts
- SoundPlayer
- slack-supersession.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 549 edges
2. `TicketJob` - 288 edges
3. `digest()` - 199 edges
4. `command()` - 169 edges
5. `GitHubDelivery` - 158 edges
6. `holdReason()` - 157 edges
7. `artifact()` - 125 edges
8. `OfficeSnapshot` - 125 edges
9. `currentAssignment()` - 121 edges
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

## Communities (220 total, 9 thin omitted)

### Community 0 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (39): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+31 more)

### Community 1 - "intent.ts"
Cohesion: 0.14
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 2 - "holdReason"
Cohesion: 0.03
Nodes (118): assertOwnership(), decideImplementation(), OwnershipRead, interruptedImplementation(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState() (+110 more)

### Community 3 - "office-authors.ts"
Cohesion: 0.07
Nodes (59): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+51 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.03
Nodes (165): writerRestartInstruction(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+157 more)

### Community 5 - "triage.ts"
Cohesion: 0.03
Nodes (104): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+96 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (90): OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureDocuments(), MarkdownBody, views, FeatureList(), labels (+82 more)

### Community 7 - "Store"
Cohesion: 0.05
Nodes (88): approveFeature(), commandFeature(), createFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+80 more)

### Community 8 - "install-overseer.mjs"
Cohesion: 0.15
Nodes (31): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+23 more)

### Community 9 - "tracking-issue.ts"
Cohesion: 0.10
Nodes (44): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+36 more)

### Community 10 - "outbox.ts"
Cohesion: 0.08
Nodes (58): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+50 more)

### Community 11 - "artifact"
Cohesion: 0.05
Nodes (154): containedFile(), HarnessControl, PrerequisitesSchema, activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation() (+146 more)

### Community 12 - ".emit"
Cohesion: 0.04
Nodes (76): AdmissionOwners, admittedOwners(), matchingOwner(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), pinCourier (+68 more)

### Community 13 - "MapView.tsx"
Cohesion: 0.07
Nodes (58): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+50 more)

### Community 14 - "subjectKey"
Cohesion: 0.14
Nodes (26): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+18 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (61): laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+53 more)

### Community 16 - "Button"
Cohesion: 0.07
Nodes (66): authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureOverview() (+58 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.05
Nodes (76): deliveryIntakeBlocker(), defaultPickupStatus(), maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), actionable(), assignedAsExpected(), closingPull() (+68 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.09
Nodes (56): candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+48 more)

### Community 19 - "digest"
Cohesion: 0.06
Nodes (86): retryRead(), createdContentSha256(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable (+78 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (66): restartStoppedWriters(), unchangedSinceAccepted(), admissible(), OWN_RECONCILIATION, canonical(), expectedWait(), assessResumes(), Standing (+58 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (70): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs() (+62 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (69): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, advanceMetadataPark(), Parked, releaseWords() (+61 more)

### Community 24 - "http/commands.ts"
Cohesion: 0.08
Nodes (41): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+33 more)

### Community 25 - "ref_node_path"
Cohesion: 0.04
Nodes (91): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), MISSING_SAVED_PLAN, candidateIdentity(), candidateSlug(), createCandidate(), Execute (+83 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (79): PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope (+71 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.05
Nodes (74): BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+66 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.07
Nodes (32): resumeSwitch(), SwitchChange, close(), config, itSpecialist, loadedRevision, offices, releaseLock (+24 more)

### Community 30 - "agents.ts"
Cohesion: 0.05
Nodes (72): implementationWorkerContext(), stageInstructions, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+64 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): decidedFor(), WRITER_STAGES, boundedEvidence(), StopFacts, NOTICE_KINDS, normalizeCause(), IncidentCollector, writerProcessFailure() (+44 more)

### Community 32 - "worker-result.ts"
Cohesion: 0.12
Nodes (23): guidanceExcerpt(), recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation(), knowledgeCitationGuidance, KnowledgeCitationsSchema (+15 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): itAgent(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.06
Nodes (76): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+68 more)

### Community 35 - "index.tsx"
Cohesion: 0.08
Nodes (38): ChatMarkdown(), Conversation(), send(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision() (+30 more)

### Community 36 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (40): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), adoptDependabot(), DEPENDABOT, DependabotPR, dependabotPR() (+32 more)

### Community 37 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (52): jiraQueueProgress(), nextStage(), WorkSlot, deliveryRoles, JiraQueueProgress, TicketProgress, DrawerRows(), OfficeSnapshot (+44 more)

### Community 38 - "projects.ts"
Cohesion: 0.10
Nodes (38): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath() (+30 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.08
Nodes (58): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+50 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+5 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.09
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+46 more)

### Community 42 - "sanitizeObject"
Cohesion: 0.08
Nodes (41): attemptKnowledge(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), postDevUpdate() (+33 more)

### Community 43 - "Ticket"
Cohesion: 0.06
Nodes (46): carriedNotRepeated(), changeScopeNote(), Scoped, intakeMembership(), JiraOperations, cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt() (+38 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (56): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+48 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (19): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), GitHubFeaturePublisher (+11 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), investigatesLimitRefusal() (+53 more)

### Community 47 - "run.ts"
Cohesion: 0.14
Nodes (21): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+13 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.07
Nodes (75): StageContext, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+67 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (65): createConversationDrafts(), BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+57 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (55): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+47 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (49): accounting, DeliverySubject, nonDelivery, originalReads, enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+41 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.09
Nodes (25): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+17 more)

### Community 53 - "overseer/commands.ts"
Cohesion: 0.07
Nodes (43): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), Condition (+35 more)

### Community 54 - "run-directories.ts"
Cohesion: 0.08
Nodes (52): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+44 more)

### Community 55 - "IncidentLedger"
Cohesion: 0.06
Nodes (70): citationFault(), ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory() (+62 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 57 - "offices.ts"
Cohesion: 0.09
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), helperTelemetry(), reserveReplacement(), stageBudget() (+33 more)

### Community 58 - "pass.ts"
Cohesion: 0.09
Nodes (39): RunnerLimits, bounded(), passAllowance(), passBudget(), PassBudget, Phase, message(), Outcome (+31 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (47): CommentPage, commentReadback(), jiraRecord(), unpack(), statusHeld(), commentPayload(), JiraCommentIntent, postReadableComment() (+39 more)

### Community 62 - "metadata-park-words.ts"
Cohesion: 0.17
Nodes (18): devUpdate(), HEADLINE, parksInJira(), OUTCOME, qaComment(), remote(), STAGE, plainWords() (+10 more)

### Community 63 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (52): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+44 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 65 - "deploy.ts"
Cohesion: 0.16
Nodes (33): abandon(), advance(), DEPLOY_STEPS, DeployFacts, DeployStatus, Digest, RollbackFacts, operationPaths() (+25 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (60): storedReason(), retainedSubjectKeys(), sourceHidden(), message(), recordKeys(), settleStaleState(), driftOf(), lapsedIn() (+52 more)

### Community 67 - "Role"
Cohesion: 0.10
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 68 - "ref_zod"
Cohesion: 0.07
Nodes (42): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+34 more)

### Community 69 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+34 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (43): SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), assignmentSubject(), catalogLine(), assertBriefingScope(), taskBriefing(), clearUnblockBrief() (+35 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.11
Nodes (50): unsettledFor(), Bot, assertExistingPublication(), ExistingPublicationConflict, pullRequestObservation(), remoteRefs(), publicationHasNativeLink(), Read (+42 more)

### Community 72 - "deferredPickup"
Cohesion: 0.22
Nodes (12): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+4 more)

### Community 73 - "incidents.ts"
Cohesion: 0.10
Nodes (39): ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync(), Provenance (+31 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "sandbox-qualification.ts"
Cohesion: 0.05
Nodes (51): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput() (+43 more)

### Community 76 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 77 - "vm-service.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 78 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (31): replacedReadback(), partialLocalCleanupKey(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld() (+23 more)

### Community 79 - "workKey"
Cohesion: 0.12
Nodes (31): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+23 more)

### Community 80 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (42): CitationSchema, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest, dismissalRequest(), DismissalSchema (+34 more)

### Community 81 - "run-model.ts"
Cohesion: 0.08
Nodes (39): AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState(), RotationEvidence, StagedCodex, claudeOutcome() (+31 more)

### Community 82 - "worker-sandbox-run.ts"
Cohesion: 0.08
Nodes (54): timeoutsValid(), storageOverlaps(), within(), matchesPolicy(), profileEligibility(), workerEnvironment(), checkKind(), checkPolicyDirectories() (+46 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+30 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "intake/admission.ts"
Cohesion: 0.12
Nodes (35): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+27 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+20 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.14
Nodes (24): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+16 more)

### Community 89 - "build-image.ts"
Cohesion: 0.08
Nodes (39): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+31 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (49): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+41 more)

### Community 91 - "record-runner-failure.ts"
Cohesion: 0.13
Nodes (26): Digest, Evidence, FAILURE_ID, FailureEvent, failureLine(), HaltReport, LINE_LIMIT, absent() (+18 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.06
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 93 - "halt-report.ts"
Cohesion: 0.08
Nodes (27): failureDigest(), FailureReceipt, haltCondition(), RUNNER_PROJECT, forwardFailures(), forwardIntent(), ForwardSummary, Standing (+19 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (30): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+22 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.14
Nodes (24): APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex(), APK_PACKAGE_LIMITS (+16 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "npm-inventory.ts"
Cohesion: 0.28
Nodes (12): assertSingleRoot(), npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative(), resolveNpm() (+4 more)

### Community 100 - "office-client.ts"
Cohesion: 0.10
Nodes (28): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+20 more)

### Community 101 - "Goals.tsx"
Cohesion: 0.09
Nodes (34): GoalProgress, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), CTOReview() (+26 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+15 more)

### Community 106 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (23): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+15 more)

### Community 107 - "metered-runner.ts"
Cohesion: 0.09
Nodes (41): failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 108 - "Offices"
Cohesion: 0.12
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 109 - "common.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 110 - "original-git.ts"
Cohesion: 0.08
Nodes (47): Classification, ClassifyInput, Inventory, Git, hasCommit(), isSha(), Options, shallowBoundaries() (+39 more)

### Community 111 - "runner-root.ts"
Cohesion: 0.13
Nodes (32): resolveCliRoot(), LOOPBACK, privateDirectories(), RunnerPaths, runnerPaths(), PIN_ENTRY, pinCommand(), readRunnerPin() (+24 more)

### Community 112 - "cec.ts"
Cohesion: 0.06
Nodes (38): cecPrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, waitText(), applies(), interruptedRunNote(), placeholder() (+30 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "image-inputs.ts"
Cohesion: 0.10
Nodes (22): ALPINE_INDEXES, checkImageInputs(), CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_INPUTS, CODEX_SIGNER, HOSTS, IMAGE_INPUTS (+14 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 118 - ".save"
Cohesion: 0.11
Nodes (16): MergeNotifications, reconcileNoticeConfirmations(), comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema, goalNoticeAuthorized() (+8 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+16 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "draft-provenance.ts"
Cohesion: 0.17
Nodes (20): maintenanceVerifiedDraft(), returnDraftToPromotion(), readRejection(), verifiedCloseoutCleanupRequest(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+12 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "outbox.ts"
Cohesion: 0.10
Nodes (27): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox() (+19 more)

### Community 124 - "enrollment-gate.ts"
Cohesion: 0.28
Nodes (17): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+9 more)

### Community 125 - "slack-mapping.ts"
Cohesion: 0.17
Nodes (22): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+14 more)

### Community 126 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (33): learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RollupResult, RollupResultSchema, Stage (+25 more)

### Community 127 - "time-scope.ts"
Cohesion: 0.15
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 128 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 129 - "release-marker-check.ts"
Cohesion: 0.22
Nodes (16): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+8 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "api-routes.ts"
Cohesion: 0.14
Nodes (25): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), assignableUsers(), isNotice(), goalHistory(), apiRoute(), RequestContext (+17 more)

### Community 132 - "Store"
Cohesion: 0.04
Nodes (25): jiraText(), CARD_READ_ARGS, readSavedCard(), saved(), JiraFeaturePublisher, QuotaGate, ResumeProject, Assessment (+17 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "assertDeliveryMayMutate"
Cohesion: 0.16
Nodes (26): activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), harnessCloseout(), PASSING, verifyMergeActions() (+18 more)

### Community 137 - "work.ts"
Cohesion: 0.08
Nodes (39): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+31 more)

### Community 138 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.11
Nodes (27): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+19 more)

### Community 140 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 143 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), MAX_SIGN_IN_UNPARKS, waitingStep() (+13 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (27): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+19 more)

### Community 146 - "shared.ts"
Cohesion: 0.07
Nodes (44): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), fields, PreferencesPatch, soundFields (+36 more)

### Community 147 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey() (+8 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.18
Nodes (17): ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, gzipMembers(), sha256(), Admitted, admittedBinaries(), Binary (+9 more)

### Community 149 - "time-ledger.ts"
Cohesion: 0.17
Nodes (18): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, dueReadback(), missedSinceVerified() (+10 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.09
Nodes (28): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+20 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "github.ts"
Cohesion: 0.20
Nodes (12): boardReadFailure(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), heldBy(), QuotaCheck, quotaCheck() (+4 more)

### Community 155 - "assignments.ts"
Cohesion: 0.13
Nodes (17): AssignmentLookups, assignmentLookups, Binding, lookupInstructions(), clip(), MISSED_QUERY_LIMIT, missedQueries(), MissedQuery (+9 more)

### Community 156 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+16 more)

### Community 157 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 158 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 159 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 160 - "launcher-state.mjs"
Cohesion: 0.24
Nodes (22): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+14 more)

### Community 161 - "engine.ts"
Cohesion: 0.15
Nodes (19): continueImplementation(), enumerateIntakeList(), inPickupOrder(), Intake, text(), applyIntakeObservation(), checkMail(), drainMail() (+11 more)

### Community 162 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 163 - "write-boundary.ts"
Cohesion: 0.08
Nodes (43): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+35 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.16
Nodes (22): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+14 more)

### Community 165 - "launch.mjs"
Cohesion: 0.17
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+12 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "projects.ts"
Cohesion: 0.12
Nodes (18): CEC, file, project, root, STATUS_STAGES, ProjectInput, ownProjectBindings(), explicitBindings() (+10 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 174 - "follow-up-alerts.ts"
Cohesion: 0.16
Nodes (16): CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), repeatedVendorReviewBlock() (+8 more)

### Community 175 - "pr-observation-shape.ts"
Cohesion: 0.25
Nodes (17): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+9 more)

### Community 176 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 177 - ".transaction"
Cohesion: 0.17
Nodes (10): featureById(), Link, linkFeature(), publishFeature(), beginReader(), reconcilePublication(), reserveIdentity(), featureRoute() (+2 more)

### Community 178 - "interrupted-work-recovery.ts"
Cohesion: 0.26
Nodes (10): currentOutbox(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+2 more)

### Community 179 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 180 - "SessionBridge"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 183 - "conversation-mapping.ts"
Cohesion: 0.18
Nodes (9): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), owed(), STOPPED, ConversationRecords (+1 more)

### Community 184 - "image-tree.ts"
Cohesion: 0.24
Nodes (12): ancestors(), fault(), imageTree(), ImageTreeEntry, ImageTreeError, matches(), Node, PackageContents (+4 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 186 - "deployment-fence.ts"
Cohesion: 0.16
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext, Health, IdleObservation (+3 more)

### Community 187 - "OfficeProject"
Cohesion: 0.27
Nodes (10): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, officeConfigRoute(), officeConfigSummary(), projectSettingsSummary() (+2 more)

### Community 188 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 192 - "pre-push-boundary.ts"
Cohesion: 0.24
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "kernel-image.ts"
Cohesion: 0.16
Nodes (12): RFC-1952, GZIP_LIMITS, GzipError, GzipMember, headerEnd(), ACCEPTED_CODEC, codecName(), fault() (+4 more)

### Community 197 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "ref_node_crypto"
Cohesion: 0.11
Nodes (15): closedReadonlyPlan(), Document, document(), entryExists(), reviewedPlanGuidance, reviewedPlanGuideDigest, packedConsumerPnpmRepair(), sha256() (+7 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 201 - "quota-governor.ts"
Cohesion: 0.27
Nodes (6): CORE_RESERVE, noQuotaHold, PROBE_INTERVAL_MS, QuotaGovernor, RefusalDeadline, Resource

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 206 - "http/context.ts"
Cohesion: 0.23
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 207 - "candidate-child-context.ts"
Cohesion: 0.38
Nodes (8): adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related, requireThat()

### Community 208 - "store.ts"
Cohesion: 0.08
Nodes (24): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock, systemClock, DELIVERY_CONCURRENCY, applyConnectionSettings() (+16 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 210 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 211 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 213 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1647 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `closeout-recovery.ts`, `intent.ts`, `holdReason`, `office-authors.ts`, `github-delivery.ts`, `Store`, `tracking-issue.ts`, `outbox.ts`, `artifact`, `.emit`, `subjectKey`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `http/commands.ts`, `ref_node_path`, `run-accounting.ts`, `agents.ts`, `worker-result.ts`, `jiraBinding`, `dependency-bots/adopt.ts`, `OfficeSnapshot`, `trial-comment.ts`, `scheduler.ts`, `sanitizeObject`, `Ticket`, `harness-baseline.ts`, `blocker-followups.ts`, `run.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `IncidentLedger`, `provider-observation.ts`, `offices.ts`, `ticket-evidence.ts`, `superseded-wiki-pr.ts`, `contracts/stale-state.ts`, `ref_zod`, `scheduled-work.ts`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `investigations/ledger.ts`, `workKey`, `record-trigger.ts`, `intake/admission.ts`, `controller-runtime.ts`, `jira-time.ts`, `lesson-selection.ts`, `pr-observation-graphql.ts`, `remove-candidate.ts`, `Offices`, `original-git.ts`, `cec.ts`, `session-bridge.ts`, `.save`, `cost-ledger.ts`, `draft-provenance.ts`, `outbox.ts`, `enrollment-gate.ts`, `slack-mapping.ts`, `weekly-rollup.ts`, `time-scope.ts`, `jira-attempts.ts`, `release-marker-check.ts`, `api-routes.ts`, `assertDeliveryMayMutate`, `work.ts`, `goal-reviews.ts`, `sign-in-unpark.ts`, `shared.ts`, `admit-improvement.ts`, `time-ledger.ts`, `state-parts.ts`, `github.ts`, `assignments.ts`, `knowledge/routes.ts`, `continue-ownership-read.ts`, `evidence-artifacts.ts`, `engine.ts`, `retrospective-subject.ts`, `write-boundary.ts`, `fact-bounds.ts`, `follow-up-alerts.ts`, `observe-github-merges.ts`, `.transaction`, `interrupted-work-recovery.ts`, `conversation-mapping.ts`, `telemetry/report.ts`, `ref_node_crypto`, `candidate-child-context.ts`, `store.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `closeout-recovery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.113107822410148 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `closeout-recovery.ts`, `release-marker-check.ts`, `holdReason`, `Store`, `cx`, `assertDeliveryMayMutate`, `tracking-issue.ts`, `outbox.ts`, `artifact`, `.emit`, `work.ts`, `subjectKey`, `scheduled-captures.ts`, `sign-in-unpark.ts`, `shared.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `ref_node_path`, `agents.ts`, `stopped-record.ts`, `retrospective-subject.ts`, `write-boundary.ts`, `dependency-bots/adopt.ts`, `OfficeSnapshot`, `fact-bounds.ts`, `trial-comment.ts`, `scheduler.ts`, `observe-github-merges.ts`, `marker-correction.ts`, `interrupted-work-recovery.ts`, `scheduled-captures.ts`, `App.tsx`, `superseded-wiki-pr.ts`, `scheduled-work.ts`, `unsent-draft/resume.ts`, `workKey`, `candidate-child-context.ts`, `record-trigger.ts`, `intake/admission.ts`, `remove-candidate.ts`, `metered-runner.ts`, `draft-provenance.ts`, `outbox.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `intent.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13763440860215054 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `closeout-recovery.ts`, `intent.ts`, `holdReason`, `api-routes.ts`, `github-delivery.ts`, `Store`, `artifact`, `.emit`, `scheduled-captures.ts`, `record-trigger.ts`, `pilot-delivery.ts`, `digest`, `admit-improvement.ts`, `time-ledger.ts`, `bot-redo/request.ts`, `rate-limit-samples.ts`, `http/commands.ts`, `ref_node_path`, `github.ts`, `knowledge/routes.ts`, `index.ts`, `agents.ts`, `continue-ownership-read.ts`, `engine.ts`, `jiraBinding`, `write-boundary.ts`, `time-scope.ts`, `sanitizeObject`, `harness-baseline.ts`, `daily-cto.ts`, `resume-control.ts`, `IncidentLedger`, `provider-observation.ts`, `offices.ts`, `ticket-evidence.ts`, `worker-runtime.ts`, `ref_node_crypto`, `unsent-draft/resume.ts`, `salvage-worktree.ts`, `incidents/routes.ts`, `worker-sandbox-run.ts`, `controller-runtime.ts`, `jira-time.ts`, `deploy-plan.ts`, `extract-worker.mjs`, `remove-candidate.ts`, `metered-runner.ts`, `original-git.ts`, `session-bridge.ts`, `cost-ledger.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.033514872224549644 - nodes in this community are weakly interconnected._