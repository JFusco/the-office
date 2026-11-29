# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1459 files · ~682,934 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 8510 nodes · 35717 edges · 193 communities (184 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1146 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76f62936`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- worker-runtime.ts
- agents.ts
- features.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- MapView.tsx
- incidents/routes.ts
- TelemetryPanel.tsx
- ref_zod
- route-activation.ts
- outbox.ts
- shared.ts
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- reader-result.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- .getEffect
- index.ts
- app-config.ts
- assignment.ts
- advance-metadata-park.ts
- knowledge/routes.ts
- publish-pr.ts
- jira-attempts.ts
- fact-bounds.ts
- hasUncertainEffects
- judge-resumes.ts
- common.cjs
- pr-observation-shape.ts
- routing.cjs
- entry.ts
- Store
- assignment-poll.ts
- time-scope.ts
- assignments.ts
- .save
- Offices
- harness-baseline.ts
- security.ts
- rate-limit-samples.ts
- closeout-recovery.ts
- contracts/overseer.ts
- FeatureWorkspace.tsx
- conversations/conversations.ts
- triage.ts
- trial-comment.ts
- indeterminate
- contracts/stale-state.ts
- intent.ts
- weekly-rollup.ts
- proof-comment.ts
- incidents.ts
- cost-ledger.ts
- resume-outcome.ts
- slack-mapping.ts
- ticket-stage-runner.ts
- useLiveTiming.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- work.ts
- App.tsx
- OfficeScene.tsx
- spawn-command.ts
- session-context-file.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- ref_node_path
- call-ledger.ts
- write-boundary.ts
- session-bridge.ts
- api-routes.ts
- read-retries.ts
- workKey
- viewer.js
- release-marker-stop.ts
- stopped-record.ts
- sanitize
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- ticket-evidence.ts
- session-context-client.ts
- plans.cjs
- dependencies.ts
- capture-session-clone.py
- cec.ts
- cec/issue-publication.ts
- accept-stage-result.ts
- archive-plan.cjs
- call-scope.ts
- identity-runtime.ts
- blocker-followups.ts
- on-merge-sync.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- dependency-bots/adopt.ts
- retrospective-subject.ts
- pr-observation-graphql.ts
- ref_node_crypto
- work-summary.ts
- marker-adoption.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- operationPaths
- stages/stale-state.ts
- effects.ts
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- .emit
- bare-value.ts
- packet-image.ts
- retry-binding.ts
- delivery-authority.ts
- reconcileGitHubWrite
- ForwardingState
- track-alerts.ts
- pilot-delivery.ts
- state-parts.ts
- agreement.ts
- knowledge.ts
- it-specialist.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- Ticket
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- store.ts
- holdReason
- run-accounting.ts
- digest
- http/context.ts
- serve-graph.cjs
- quota-governor.ts
- resume-control.ts
- original-git.ts
- accessibility-sources.ts
- recorded-gh-command.ts
- owner-step-items.ts
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- subjectKey
- release-marker-policy.ts
- github-readiness.ts
- project-holds.ts
- telemetry/report.ts
- verdict-frame.ts
- launch.mjs
- dates.cjs
- build-overseer-launcher.mjs
- ITFollowUps.tsx
- history-archive.ts
- deploy-plan.ts
- Coordinator
- corroborate.ts
- remove-candidate.ts
- follow-up-alerts.ts
- commit-object.ts
- OfficeConfigView.tsx
- lesson-issue-ready.ts
- office/readiness.ts
- SoundPlayer
- merge-summary.ts
- guest-verdict.ts
- session-snapshot-cleanup.ts
- retry-label.ts
- incident-command.ts
- release-floor.ts
- github-delivery.ts
- unblock-brief.ts
- harnessEffect
- validate_wiki_pr_body.cjs
- Button
- deploy.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 515 edges
2. `TicketJob` - 263 edges
3. `digest()` - 183 edges
4. `command()` - 168 edges
5. `GitHubDelivery` - 149 edges
6. `holdReason()` - 149 edges
7. `OfficeSnapshot` - 124 edges
8. `artifact()` - 121 edges
9. `StageResult` - 117 edges
10. `workKey()` - 112 edges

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

## Communities (193 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.05
Nodes (90): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+82 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (52): candidateWorkspaceEnvironment(), assignmentSubject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE (+44 more)

### Community 2 - "agents.ts"
Cohesion: 0.05
Nodes (48): implementationWorkerContext(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+40 more)

### Community 3 - "features.ts"
Cohesion: 0.05
Nodes (95): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+87 more)

### Community 4 - "cx"
Cohesion: 0.08
Nodes (101): blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups(), LearningCoverage(), LessonCard() (+93 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "MapView.tsx"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (64): CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+56 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 10 - "ref_zod"
Cohesion: 0.05
Nodes (82): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK (+74 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.13
Nodes (35): ActiveEntry, RollbackEntry, RouteEntry, admitTrial(), githubIdentity(), appSelected(), discoveryAuthors(), expectedAuthor() (+27 more)

### Community 12 - "outbox.ts"
Cohesion: 0.16
Nodes (19): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+11 more)

### Community 13 - "shared.ts"
Cohesion: 0.05
Nodes (76): jiraQueueProgress(), nextStage(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), ProjectReadiness, DailyCTOSummary, Department (+68 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (61): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+53 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (70): accounting, DeliverySubject, nonDelivery, originalReads, discoveryPrompt(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+62 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (57): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+49 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (40): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+32 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (112): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+104 more)

### Community 20 - "reader-result.ts"
Cohesion: 0.07
Nodes (56): NODE_READ_FILES, PacketFileFacts, packetImagePath(), PacketReceipt, writePacketImage(), claudeGeneration(), ClaudeSignIn, normalizeClaudeToken() (+48 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.18
Nodes (21): DeliveryRetryDecision, RetryStore, UnsettledRead, BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET (+13 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 24 - ".getEffect"
Cohesion: 0.09
Nodes (24): MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema, settleNotLanded() (+16 more)

### Community 25 - "index.ts"
Cohesion: 0.09
Nodes (22): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+14 more)

### Community 26 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+16 more)

### Community 27 - "assignment.ts"
Cohesion: 0.14
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+15 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.10
Nodes (62): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+54 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+16 more)

### Community 30 - "publish-pr.ts"
Cohesion: 0.07
Nodes (78): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+70 more)

### Community 31 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 32 - "fact-bounds.ts"
Cohesion: 0.25
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 33 - "hasUncertainEffects"
Cohesion: 0.08
Nodes (59): hasUncertainEffects(), refreshMergeReview(), reconcileCloseout(), assertPostConflictFiles(), assertPostConflictOwnership(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft() (+51 more)

### Community 34 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (73): citationFault(), sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+65 more)

### Community 35 - "common.cjs"
Cohesion: 0.18
Nodes (22): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+14 more)

### Community 36 - "pr-observation-shape.ts"
Cohesion: 0.13
Nodes (28): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+20 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (31): LessonSelection, EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS (+23 more)

### Community 39 - "Store"
Cohesion: 0.04
Nodes (43): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), CARD_READ_ARGS, readSavedCard() (+35 more)

### Community 40 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (38): currentOutbox(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), admitReadyCards(), confirmedGone(), goneQuery() (+30 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.10
Nodes (39): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+31 more)

### Community 42 - "assignments.ts"
Cohesion: 0.08
Nodes (32): guidanceExcerpt(), AssignmentLookups, Binding, lookupInstructions(), clip(), MISSED_QUERY_LIMIT, missedQueries(), decodeLookupJournal() (+24 more)

### Community 43 - ".save"
Cohesion: 0.09
Nodes (60): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+52 more)

### Community 44 - "Offices"
Cohesion: 0.12
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 45 - "harness-baseline.ts"
Cohesion: 0.11
Nodes (24): [cmd,...rawArgs], AppTrialCommandIO, BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row() (+16 more)

### Community 46 - "security.ts"
Cohesion: 0.06
Nodes (45): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+37 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.06
Nodes (32): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals (+24 more)

### Community 48 - "closeout-recovery.ts"
Cohesion: 0.13
Nodes (35): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+27 more)

### Community 49 - "contracts/overseer.ts"
Cohesion: 0.08
Nodes (22): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+14 more)

### Community 50 - "FeatureWorkspace.tsx"
Cohesion: 0.11
Nodes (29): FeatureQuestionProjection, OutboxQuestionRound(), send(), FeatureDelivery(), FeatureDocuments(), views, FeatureReading(), FeatureWorkspace() (+21 more)

### Community 51 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (26): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+18 more)

### Community 52 - "triage.ts"
Cohesion: 0.11
Nodes (24): budgetRequest(), LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, BudgetedUse, CheckedOpinionInput, collectOpinion() (+16 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.12
Nodes (32): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), appTrialComment(), AppTrialRequest (+24 more)

### Community 54 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (65): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), OfficeObservation, message(), recordKeys(), settleStaleState() (+57 more)

### Community 56 - "intent.ts"
Cohesion: 0.14
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.15
Nodes (24): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+16 more)

### Community 58 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (61): ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), incidentNotices(), NOTICE_KINDS, STATUS (+53 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+21 more)

### Community 61 - "resume-outcome.ts"
Cohesion: 0.12
Nodes (23): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+15 more)

### Community 62 - "slack-mapping.ts"
Cohesion: 0.19
Nodes (20): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+12 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (70): candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+62 more)

### Community 64 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (18): displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, lastWall, sample() (+10 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (40): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), finishedSubjectResolution(), investigationFollowUps() (+32 more)

### Community 68 - "work.ts"
Cohesion: 0.09
Nodes (75): DeliveryAuthorityInput, dependencyEligibility(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+67 more)

### Community 69 - "App.tsx"
Cohesion: 0.06
Nodes (61): createConversationDrafts(), BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+53 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 71 - "spawn-command.ts"
Cohesion: 0.12
Nodes (24): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+16 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "projects.ts"
Cohesion: 0.06
Nodes (58): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema, deploymentSchema (+50 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+14 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.10
Nodes (36): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+28 more)

### Community 77 - "ref_node_path"
Cohesion: 0.05
Nodes (98): MISSING_SAVED_PLAN, recoverSavedPlan(), Candidate, recordedPush(), readRejection(), settledPushBoundary(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+90 more)

### Community 78 - "call-ledger.ts"
Cohesion: 0.25
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+1 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.15
Nodes (21): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite() (+13 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 81 - "api-routes.ts"
Cohesion: 0.17
Nodes (18): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), goalHistory(), saveGoal(), apiRoute() (+10 more)

### Community 82 - "read-retries.ts"
Cohesion: 0.44
Nodes (9): deliveryRetryDecision(), readOnlyStageJob(), retryable(), classifyStop(), planReadRetry(), readRetryPending(), reconcileReadRetries(), incompleteReadOutput() (+1 more)

### Community 83 - "workKey"
Cohesion: 0.16
Nodes (23): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+15 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (21): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+13 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.08
Nodes (56): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, MailCheckOutcome, normalizeCause() (+48 more)

### Community 87 - "sanitize"
Cohesion: 0.04
Nodes (101): Digest, Evidence, FAILURE_ID, FailureAnswer, failureDigest(), FailureEvent, failureLine(), FailureReceipt (+93 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (47): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+39 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.10
Nodes (22): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+14 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (34): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), confirmSetupStopCap() (+26 more)

### Community 91 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.13
Nodes (18): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+10 more)

### Community 93 - "plans.cjs"
Cohesion: 0.12
Nodes (27): fs, main(), parse(), path, atomicWrite(), substantive(), walk(), association() (+19 more)

### Community 94 - "dependencies.ts"
Cohesion: 0.17
Nodes (14): deliveryRetryDecisions(), resumeParked(), compatible(), DependencyStores, issueKey(), PrerequisiteSchema, lastFailedMailCheck(), lastMailCheckOutcome() (+6 more)

### Community 96 - "cec.ts"
Cohesion: 0.06
Nodes (52): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecPrompt() (+44 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.08
Nodes (20): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+12 more)

### Community 98 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (63): containedFile(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), handsOff() (+55 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.17
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+34 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.11
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+13 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (28): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+20 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (33): DATA, projectData(), ActiveRelease, StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+25 more)

### Community 107 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (33): Execute, closesIssue(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls(), refusal() (+25 more)

### Community 108 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (19): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+11 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "ref_node_crypto"
Cohesion: 0.14
Nodes (14): packedConsumerPnpmRepair(), sha256(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+6 more)

### Community 111 - "work-summary.ts"
Cohesion: 0.11
Nodes (33): compactSteps(), deliveryRoles, deliveryRepairProjection(), ACTIVE, maintenanceUpdate(), PMQueueItem, pmQueueItems(), deliveryChanges() (+25 more)

### Community 112 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (19): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+11 more)

### Community 113 - "index.tsx"
Cohesion: 0.05
Nodes (70): fields, PreferencesPatch, soundFields, StoredBody, releaseSoundEvents, themeColor, SaveFeedback(), TONE (+62 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "operationPaths"
Cohesion: 0.20
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext, operationPaths(), createDeployToken() (+4 more)

### Community 120 - "stages/stale-state.ts"
Cohesion: 0.21
Nodes (14): CorroborationRequest, key(), StaleStateProposal, staleStateProposal(), validResult(), excludedSource(), Opinion, packetDigest() (+6 more)

### Community 121 - "effects.ts"
Cohesion: 0.19
Nodes (13): CommentReceipt, AppTrialResult, nextStep(), trialResult(), EffectOperation, EffectVerification, verification(), WriterRefused (+5 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.09
Nodes (46): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+38 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - ".emit"
Cohesion: 0.08
Nodes (43): assertOwnership(), decideImplementation(), Decision, requestQAPlanRetry(), channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices() (+35 more)

### Community 126 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 127 - "packet-image.ts"
Cohesion: 0.16
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 128 - "retry-binding.ts"
Cohesion: 0.27
Nodes (16): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), queuedRetry(), scopedRetry() (+8 more)

### Community 129 - "delivery-authority.ts"
Cohesion: 0.05
Nodes (68): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+60 more)

### Community 130 - "reconcileGitHubWrite"
Cohesion: 0.10
Nodes (30): GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), assignedToJoe(), fileLessonIssue() (+22 more)

### Community 132 - "track-alerts.ts"
Cohesion: 0.19
Nodes (18): alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), issueTarget(), listOwnIssues() (+10 more)

### Community 133 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (70): continueImplementation(), dispatchNightly(), drainDelivery(), enableNightly(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility() (+62 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): checkpointLabel(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+22 more)

### Community 135 - "agreement.ts"
Cohesion: 0.18
Nodes (15): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+7 more)

### Community 136 - "knowledge.ts"
Cohesion: 0.09
Nodes (27): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+19 more)

### Community 137 - "it-specialist.ts"
Cohesion: 0.17
Nodes (15): replacedReadback(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport() (+7 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead (+34 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), gateFeatureWork() (+37 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.11
Nodes (41): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+33 more)

### Community 141 - "Ticket"
Cohesion: 0.08
Nodes (45): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+37 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "store.ts"
Cohesion: 0.07
Nodes (26): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), GoalInput, Clock, systemClock, DELIVERY_CONCURRENCY (+18 more)

### Community 146 - "holdReason"
Cohesion: 0.05
Nodes (112): observePrerequisites(), boardPreflightCandidate(), blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof() (+104 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.05
Nodes (73): BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+65 more)

### Community 148 - "digest"
Cohesion: 0.07
Nodes (46): OwnershipRead, interruptedImplementation(), closedReadonlyPlan(), Document, document(), consumeQAPlanRetry(), continueOwnershipRead(), continueUnsealedQA() (+38 more)

### Community 149 - "http/context.ts"
Cohesion: 0.18
Nodes (10): PORT, RequestContext, ServiceContext, OfficeConfigInputs, staticRoute(), DelayHistogram, LOOP_SAMPLE_MS, LoopDelay (+2 more)

### Community 150 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 151 - "quota-governor.ts"
Cohesion: 0.16
Nodes (18): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaHold, quotaLow() (+10 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 153 - "original-git.ts"
Cohesion: 0.41
Nodes (12): hasCommit(), isSha(), Options, shallowBoundaries(), unreadable(), walkCommits(), ancestor(), introduced() (+4 more)

### Community 154 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (65): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines() (+57 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 160 - "subjectKey"
Cohesion: 0.07
Nodes (46): attributedRecords(), foldsItsRun(), groupCandidates(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES (+38 more)

### Community 161 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 162 - "github-readiness.ts"
Cohesion: 0.05
Nodes (84): queueMergeNotice(), findingsBlock(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), APPROACH_GUIDANCE (+76 more)

### Community 163 - "project-holds.ts"
Cohesion: 0.16
Nodes (15): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS, Inputs (+7 more)

### Community 164 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 165 - "verdict-frame.ts"
Cohesion: 0.21
Nodes (7): FRAME_REFUSALS, FRAME_RUN_ID, FrameRefusal, FrameResult, Phase, VERDICT_FRAME_LIMITS, VerdictFrameReader

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 170 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 171 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (36): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+28 more)

### Community 173 - "corroborate.ts"
Cohesion: 0.16
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 175 - "follow-up-alerts.ts"
Cohesion: 0.21
Nodes (13): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+5 more)

### Community 176 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 177 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 178 - "lesson-issue-ready.ts"
Cohesion: 0.40
Nodes (7): defaultPickupStatus(), firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), settle()

### Community 179 - "office/readiness.ts"
Cohesion: 0.31
Nodes (7): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProgressionItem

### Community 181 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 182 - "guest-verdict.ts"
Cohesion: 0.32
Nodes (7): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), TriageResult

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "retry-label.ts"
Cohesion: 0.36
Nodes (7): ReadRetry, QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 187 - "github-delivery.ts"
Cohesion: 0.03
Nodes (120): writerRestartInstruction(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), ProjectProgress, readBackSavedDraftUpdates(), Execute (+112 more)

### Community 188 - "unblock-brief.ts"
Cohesion: 0.83
Nodes (3): clearUnblockBrief(), key(), saveUnblockBrief()

### Community 190 - "harnessEffect"
Cohesion: 0.10
Nodes (56): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+48 more)

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "Button"
Cohesion: 0.05
Nodes (68): GoalProgress, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek() (+60 more)

### Community 199 - "deploy.ts"
Cohesion: 0.11
Nodes (40): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), DeployJournalView (+32 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-9562`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1525 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `worker-runtime.ts`, `agents.ts`, `features.ts`, `route-activation.ts`, `shared.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `.getEffect`, `advance-metadata-park.ts`, `knowledge/routes.ts`, `publish-pr.ts`, `jira-attempts.ts`, `hasUncertainEffects`, `judge-resumes.ts`, `pr-observation-shape.ts`, `entry.ts`, `assignment-poll.ts`, `time-scope.ts`, `assignments.ts`, `.save`, `Offices`, `closeout-recovery.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `indeterminate`, `contracts/stale-state.ts`, `intent.ts`, `weekly-rollup.ts`, `proof-comment.ts`, `incidents.ts`, `cost-ledger.ts`, `slack-mapping.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `work.ts`, `project-bindings.ts`, `ref_node_path`, `write-boundary.ts`, `session-bridge.ts`, `api-routes.ts`, `read-retries.ts`, `workKey`, `release-marker-stop.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `ticket-evidence.ts`, `dependencies.ts`, `cec.ts`, `cec/issue-publication.ts`, `accept-stage-result.ts`, `identity-runtime.ts`, `blocker-followups.ts`, `controller-runtime.ts`, `dependency-bots/adopt.ts`, `retrospective-subject.ts`, `pr-observation-graphql.ts`, `ref_node_crypto`, `marker-adoption.ts`, `effects.ts`, `daily-cto.ts`, `.emit`, `retry-binding.ts`, `delivery-authority.ts`, `reconcileGitHubWrite`, `track-alerts.ts`, `pilot-delivery.ts`, `state-parts.ts`, `it-specialist.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `Ticket`, `scheduler.ts`, `store.ts`, `holdReason`, `run-accounting.ts`, `digest`, `quota-governor.ts`, `accessibility-sources.ts`, `observe-github-merges.ts`, `push-credentials.ts`, `subjectKey`, `github-readiness.ts`, `project-holds.ts`, `telemetry/report.ts`, `remove-candidate.ts`, `lesson-issue-ready.ts`, `github-delivery.ts`, `harnessEffect`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `RFC-9562` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.046464646464646465 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `delivery-authority.ts`, `agents.ts`, `features.ts`, `reconcileGitHubWrite`, `pilot-delivery.ts`, `worker-runtime.ts`, `incidents/routes.ts`, `provider-observation.ts`, `marker-correction.ts`, `Ticket`, `bot-redo/request.ts`, `holdReason`, `sandbox-qualification.ts`, `digest`, `quota-governor.ts`, `jira-time.ts`, `original-git.ts`, `index.ts`, `accessibility-sources.ts`, `knowledge/routes.ts`, `publish-pr.ts`, `jira-attempts.ts`, `github-readiness.ts`, `project-holds.ts`, `judge-resumes.ts`, `.save`, `deploy-plan.ts`, `remove-candidate.ts`, `rate-limit-samples.ts`, `closeout-recovery.ts`, `lesson-issue-ready.ts`, `intent.ts`, `weekly-rollup.ts`, `release-floor.ts`, `github-delivery.ts`, `cost-ledger.ts`, `harnessEffect`, `ticket-stage-runner.ts`, `service-health.ts`, `project-bindings.ts`, `ref_node_path`, `session-bridge.ts`, `ticket-evidence.ts`, `dependencies.ts`, `cec/issue-publication.ts`, `accept-stage-result.ts`, `call-scope.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `ref_node_crypto`, `deploy-command.ts`, `.emit`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.053830227743271224 - nodes in this community are weakly interconnected._
- **Why does `sanitizeObject()` connect `incidents/routes.ts` to `delivery-authority.ts`, `agents.ts`, `worker-runtime.ts`, `state-parts.ts`, `store.ts`, `run-accounting.ts`, `.getEffect`, `index.ts`, `hasUncertainEffects`, `telemetry/report.ts`, `history-archive.ts`, `security.ts`, `conversations/conversations.ts`, `contracts/stale-state.ts`, `investigations/ledger.ts`, `projects.ts`, `project-bindings.ts`, `ref_node_path`, `api-routes.ts`, `daily-cto.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05228070175438596 - nodes in this community are weakly interconnected._