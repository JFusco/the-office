# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1454 files · ~680,397 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 8465 nodes · 35620 edges · 186 communities (177 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1146 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `64892e98`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- pendingRounds
- agents.ts
- features/workflow.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- ref_react
- incidents/routes.ts
- TelemetryPanel.tsx
- pass.ts
- route-activation.ts
- outbox.ts
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- command-registry.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- conversations/slack.ts
- index.ts
- app-config.ts
- cec/workflow.ts
- advance-metadata-park.ts
- assignments.ts
- digest
- jira-attempts.ts
- fact-bounds.ts
- holdReason
- judge-resumes.ts
- common.cjs
- pr-observation-shape.ts
- routing.cjs
- lesson-selection.ts
- Store
- OutboxLessonDecision.tsx
- time-scope.ts
- knowledge.ts
- .save
- Offices
- harness-baseline.ts
- credential-spans.ts
- github-calls.ts
- run.ts
- contracts/overseer.ts
- FeatureWorkspace.tsx
- conversations/conversations.ts
- triage.ts
- trial-comment.ts
- runner-state.ts
- contracts/stale-state.ts
- unsent-time.ts
- weekly-rollup.ts
- proof-comment.ts
- incidents.ts
- cost-ledger.ts
- security.ts
- office-authors.ts
- ticket-stage-runner.ts
- useLiveTiming.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- ref_node_crypto
- App.tsx
- OfficeScene.tsx
- spawn-command.ts
- session-context-file.ts
- ref_zod
- session-scope.ts
- service-health.ts
- sanitizeObject
- draft-provenance.ts
- call-ledger.ts
- write-boundary.ts
- session-bridge.ts
- goal-reporting.ts
- coordination.ts
- workKey
- viewer.js
- publish-pr.ts
- stopped-record.ts
- runner-report.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- sign-in-unpark.ts
- ticket-evidence.ts
- session-context-client.ts
- plans.cjs
- work.ts
- capture-session-clone.py
- Ticket
- cec/issue-publication.ts
- ref_node_path
- archive-plan.cjs
- call-scope.ts
- identity-runtime.ts
- handoff-admission.ts
- on-merge-sync.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- assignment-poll.ts
- tracking-issue.ts
- pr-observation-graphql.ts
- evidence-artifacts.ts
- OfficeSnapshot
- brain-maintenance.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- timed-statements.ts
- stages/stale-state.ts
- .getEffect
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- .emit
- bare-value.ts
- Conversation.tsx
- evidence.ts
- requests.ts
- reconcileGitHubWrite
- ForwardingState
- alert-issue.ts
- features.ts
- state-parts.ts
- corroborate.ts
- Lesson
- it-specialist.ts
- sanitize
- scheduled-work.ts
- marker-correction.ts
- metadata-park-words.ts
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- store.ts
- artifact
- run-accounting.ts
- inspect-closed-plan.ts
- second-opinion.ts
- serve-graph.cjs
- quota-governor.ts
- offices.ts
- process.ts
- accessibility-sources.ts
- recorded-gh-command.ts
- owner-step-items.ts
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- admit-repair-waits.ts
- QAResultsCard.tsx
- deliveryInputSha256
- continue-access-only-plan.ts
- telemetry/report.ts
- session-coverage.ts
- launch.mjs
- live-reach.ts
- admit-improvement.ts
- ITFollowUps.tsx
- diagnostic-snapshot.ts
- deploy-plan.ts
- Coordinator
- resolveRange
- remove-candidate.ts
- MaintenanceRun
- useOfficePreferences.ts
- session-snapshot-cleanup.ts
- blocker-followups.ts
- shared.ts
- packed-consumer-pnpm.ts
- project-graphql.ts
- validate_wiki_pr_body.cjs
- officeUrl
- deploy.ts
- cli.ts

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

## Communities (186 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.03
Nodes (136): LedgerOptions, AttributedFailure, InvocationResult, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+128 more)

### Community 1 - "pendingRounds"
Cohesion: 0.15
Nodes (22): confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, harnessQuestion(), recoveryPreconditions(), recoveryTarget() (+14 more)

### Community 2 - "agents.ts"
Cohesion: 0.03
Nodes (92): implementationWorkerContext(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), stageInstructions, RefusedQAResult (+84 more)

### Community 3 - "features/workflow.ts"
Cohesion: 0.08
Nodes (57): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+49 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (104): Conversation(), groups, Outbox(), OutboxMaintenanceStatus(), OutboxOwnerSteps(), ownerStepsFirst(), waitsOnOwner(), savedImplementationFollowup() (+96 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "ref_react"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (73): CitationSchema, SourceVersions, inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+65 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 10 - "pass.ts"
Cohesion: 0.04
Nodes (103): FailureEvent, failureLine(), BILLING_MODE, guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus() (+95 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.14
Nodes (30): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+22 more)

### Community 12 - "outbox.ts"
Cohesion: 0.15
Nodes (22): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+14 more)

### Community 13 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (65): observeAutomationConflict(), VERB, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf(), matchesRedo() (+57 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (51): accounting, DeliverySubject, nonDelivery, originalReads, createFeature(), assertEnrollable(), enrolled(), assessmentSignal() (+43 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (63): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+55 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.07
Nodes (52): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning() (+44 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+27 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.03
Nodes (116): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput() (+108 more)

### Community 20 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (50): DeliveryRetryDecision, deliveryRetryDecision(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly(), DraftAdmission (+42 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+31 more)

### Community 24 - "conversations/slack.ts"
Cohesion: 0.12
Nodes (17): MergeNotifications, comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, interruptAdoptions(), legacy(), REMOVED_FIELDS (+9 more)

### Community 25 - "index.ts"
Cohesion: 0.04
Nodes (67): implementationContinuationRoute(), qaPlanRetryRoute(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+59 more)

### Community 26 - "app-config.ts"
Cohesion: 0.14
Nodes (23): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+15 more)

### Community 27 - "cec/workflow.ts"
Cohesion: 0.08
Nodes (38): enumerateIntakeList(), inPickupOrder(), Intake, text(), applyIntakeObservation(), checkMail(), drainMail(), latestQA() (+30 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.10
Nodes (58): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), PICKUP_ASSIGNEE, REVIEWABLE (+50 more)

### Community 29 - "assignments.ts"
Cohesion: 0.08
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+29 more)

### Community 30 - "digest"
Cohesion: 0.07
Nodes (79): ownershipReadHistory(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+71 more)

### Community 31 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (25): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+17 more)

### Community 32 - "fact-bounds.ts"
Cohesion: 0.18
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 33 - "holdReason"
Cohesion: 0.06
Nodes (79): interruptedImplementation(), assertParkDecision(), savedActivationFailure(), sourceConfigurationRecoveryTarget(), candidateInput(), children, oldAdoptionBasis(), SavedCandidateAdmission (+71 more)

### Community 34 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (56): Admission, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), IncidentLedger (+48 more)

### Community 35 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 36 - "pr-observation-shape.ts"
Cohesion: 0.21
Nodes (19): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+11 more)

### Community 37 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 38 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (43): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+35 more)

### Community 39 - "Store"
Cohesion: 0.04
Nodes (18): jiraText(), CorrectionStep, verifyFeatureEnhance(), JiraFeaturePublisher, ResumeProject, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS (+10 more)

### Community 40 - "OutboxLessonDecision.tsx"
Cohesion: 0.14
Nodes (22): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision (+14 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 42 - "knowledge.ts"
Cohesion: 0.08
Nodes (37): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), MISSED_QUERY_LIMIT (+29 more)

### Community 43 - ".save"
Cohesion: 0.06
Nodes (84): CommentPage, commentReadback(), devUpdate(), HEADLINE, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+76 more)

### Community 44 - "Offices"
Cohesion: 0.09
Nodes (8): QuestionNotifications, file, project, root, InFlightOperations, projectById(), Offices, SessionBridge

### Community 45 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.07
Nodes (50): queryValue(), separatorEscapeAt(), AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START (+42 more)

### Community 47 - "github-calls.ts"
Cohesion: 0.11
Nodes (14): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, serviceIdentity (+6 more)

### Community 48 - "run.ts"
Cohesion: 0.15
Nodes (18): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationHeld(), INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix() (+10 more)

### Community 49 - "contracts/overseer.ts"
Cohesion: 0.08
Nodes (22): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+14 more)

### Community 50 - "FeatureWorkspace.tsx"
Cohesion: 0.11
Nodes (29): FeatureQuestionProjection, OutboxQuestionRound(), send(), FeatureDelivery(), FeatureDocuments(), views, FeatureReading(), FeatureWorkspace() (+21 more)

### Community 51 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (18): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+10 more)

### Community 52 - "triage.ts"
Cohesion: 0.11
Nodes (22): AdmissionRequest, budgetRequest(), BudgetedCall, BudgetedUse, collectOpinion(), collectTriage(), excludedSource(), FrozenSource (+14 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.11
Nodes (39): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+31 more)

### Community 54 - "runner-state.ts"
Cohesion: 0.14
Nodes (19): at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent, PASS_OUTCOMES (+11 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (64): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+56 more)

### Community 56 - "unsent-time.ts"
Cohesion: 0.21
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+5 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (25): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+17 more)

### Community 58 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (81): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), brokenReply(), housekeepingLapse() (+73 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 61 - "security.ts"
Cohesion: 0.14
Nodes (16): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+8 more)

### Community 62 - "office-authors.ts"
Cohesion: 0.25
Nodes (13): mergeEffects(), officeMerge(), officeMergeProvenance(), githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+5 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (51): applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown(), settled() (+43 more)

### Community 64 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.17
Nodes (20): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+12 more)

### Community 68 - "ref_node_crypto"
Cohesion: 0.09
Nodes (72): DeliveryAuthorityInput, canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), assessResumes(), Standing (+64 more)

### Community 69 - "App.tsx"
Cohesion: 0.06
Nodes (63): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+55 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 71 - "spawn-command.ts"
Cohesion: 0.16
Nodes (19): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+11 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "ref_zod"
Cohesion: 0.07
Nodes (55): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), AUTO_ADOPT_BOTS (+47 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.11
Nodes (24): githubAuthError(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks (+16 more)

### Community 76 - "sanitizeObject"
Cohesion: 0.11
Nodes (32): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+24 more)

### Community 77 - "draft-provenance.ts"
Cohesion: 0.24
Nodes (15): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+7 more)

### Community 78 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.17
Nodes (19): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+11 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 81 - "goal-reporting.ts"
Cohesion: 0.27
Nodes (12): assertConversationReadback(), finishSupersededReadback(), pump(), savePickup(), harperHandoff(), acceptedGoalReport(), GOAL_REPORT_GUIDANCE, GoalReport (+4 more)

### Community 82 - "coordination.ts"
Cohesion: 0.08
Nodes (37): reconcileNoticeConfirmations(), dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), completeNativeCheckpoint(), BrainFollowup, Result, checkpointOutcome() (+29 more)

### Community 83 - "workKey"
Cohesion: 0.06
Nodes (57): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter() (+49 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "publish-pr.ts"
Cohesion: 0.06
Nodes (67): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+59 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.06
Nodes (69): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause() (+61 more)

### Community 87 - "runner-report.ts"
Cohesion: 0.06
Nodes (56): Digest, Evidence, FAILURE_ID, FailureAnswer, failureDigest(), FailureReceipt, HaltAnswer, haltCondition() (+48 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.12
Nodes (49): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+41 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (18): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+10 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), BrowserPage (+12 more)

### Community 91 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): jiraRecord(), unpack(), statusHeld(), metadataDigest(), verifiedTransition(), verifyAlreadyAtStatus(), twgConnection(), assetDownloader() (+23 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+13 more)

### Community 93 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), substantive(), walk(), association() (+19 more)

### Community 94 - "work.ts"
Cohesion: 0.08
Nodes (41): deliveryRetryDecisions(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+33 more)

### Community 96 - "Ticket"
Cohesion: 0.05
Nodes (63): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor() (+55 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.08
Nodes (19): Assignment, contentSchema(), JiraIssuePublisher, Transition, descriptionPreimage(), plain(), publicationDescription(), GitHubFeaturePublisher (+11 more)

### Community 98 - "ref_node_path"
Cohesion: 0.07
Nodes (64): containedFile(), removeAdoptedClone(), findingsBlock(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+56 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.07
Nodes (53): failed(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner(), currentGitHubOperation() (+45 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 102 - "handoff-admission.ts"
Cohesion: 0.13
Nodes (33): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+25 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (31): fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, DEPLOY_PROJECT, alive(), ControllerMachine, option() (+23 more)

### Community 107 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (69): currentOutbox(), Execute, retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+61 more)

### Community 108 - "tracking-issue.ts"
Cohesion: 0.29
Nodes (13): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+5 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 110 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+3 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (49): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, SnapshotAcceptance, tourStages, useOffice() (+41 more)

### Community 112 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (17): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+9 more)

### Community 113 - "index.tsx"
Cohesion: 0.08
Nodes (56): SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES (+48 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 120 - "stages/stale-state.ts"
Cohesion: 0.22
Nodes (14): corroborate(), fallback(), maskedWait(), releaseFault(), settledSlack(), key(), StaleStateProposal, staleStateProposal() (+6 more)

### Community 121 - ".getEffect"
Cohesion: 0.15
Nodes (14): settleNotLanded(), Write, publishFeature(), SelectedWriter, controllerEffects(), EffectOperation, Effects, EffectUncertainError (+6 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.06
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.09
Nodes (46): readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status() (+38 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 125 - ".emit"
Cohesion: 0.08
Nodes (49): decideImplementation(), requestQAPlanRetry(), channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp() (+41 more)

### Community 126 - "bare-value.ts"
Cohesion: 0.16
Nodes (18): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), SIMPLE, Unit (+10 more)

### Community 127 - "Conversation.tsx"
Cohesion: 0.26
Nodes (10): ConversationDraft, isLessonDecision(), blocker(), recommendedReply(), slackMessageStatus(), SlackDeliveryCard(), slackMessageUrl(), focusRing (+2 more)

### Community 128 - "evidence.ts"
Cohesion: 0.24
Nodes (9): investigationEvidence(), NOTIFY_HELPER, notifyHelperResolution(), officeSource(), readOwnedSessionArtifact(), LaunchPolicy, launchPolicyFacts(), LaunchPolicyReceipt (+1 more)

### Community 129 - "requests.ts"
Cohesion: 0.07
Nodes (55): deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryIntakeBlocker(), gateRegisteredDelivery(), resolveDeliveryWork(), CARD_READ_ARGS, readSavedCard() (+47 more)

### Community 130 - "reconcileGitHubWrite"
Cohesion: 0.19
Nodes (14): GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker() (+6 more)

### Community 132 - "alert-issue.ts"
Cohesion: 0.35
Nodes (11): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+3 more)

### Community 133 - "features.ts"
Cohesion: 0.07
Nodes (57): candidateBranchMoved(), continueImplementation(), requestMail(), dispatchNightly(), drainDelivery(), enableNightly(), requestDelivery(), startPilot() (+49 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 135 - "corroborate.ts"
Cohesion: 0.12
Nodes (26): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+18 more)

### Community 136 - "Lesson"
Cohesion: 0.13
Nodes (15): LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Lesson (+7 more)

### Community 137 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): replacedReadback(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+13 more)

### Community 138 - "sanitize"
Cohesion: 0.08
Nodes (43): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead (+35 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (53): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), closeoutRequestResolved() (+45 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.04
Nodes (148): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+140 more)

### Community 141 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "store.ts"
Cohesion: 0.14
Nodes (15): Clock, systemClock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, identity() (+7 more)

### Community 146 - "artifact"
Cohesion: 0.04
Nodes (173): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), closeoutReceipt(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+165 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.04
Nodes (77): invocationSource(), sections, ROOT, BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf() (+69 more)

### Community 148 - "inspect-closed-plan.ts"
Cohesion: 0.05
Nodes (60): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+52 more)

### Community 149 - "second-opinion.ts"
Cohesion: 0.24
Nodes (10): CorroborationRequest, LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, CheckedOpinionInput, FrozenInput, Opinion (+2 more)

### Community 150 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 151 - "quota-governor.ts"
Cohesion: 0.13
Nodes (22): boardReadFailure(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK (+14 more)

### Community 152 - "offices.ts"
Cohesion: 0.09
Nodes (32): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, RUNNER_INCIDENT, RUNNER_SUBJECT (+24 more)

### Community 153 - "process.ts"
Cohesion: 0.11
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+26 more)

### Community 154 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (38): captureMaintenanceStep(), accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource() (+30 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.28
Nodes (15): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+7 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 160 - "admit-repair-waits.ts"
Cohesion: 0.12
Nodes (26): citationFault(), ClaimedRange, ResolvedRange, sourceVersions(), dismissalLapse(), invalidateDismissals(), eventId(), admitRepairWaits() (+18 more)

### Community 161 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 162 - "deliveryInputSha256"
Cohesion: 0.07
Nodes (61): resume(), resumeProviderReviews(), observe(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), CheckJobAgreement (+53 more)

### Community 163 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 164 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 165 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 166 - "launch.mjs"
Cohesion: 0.05
Nodes (105): RFC-9562, BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY (+97 more)

### Community 167 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 168 - "admit-improvement.ts"
Cohesion: 0.30
Nodes (11): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+3 more)

### Community 169 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 170 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+11 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (46): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+38 more)

### Community 172 - "Coordinator"
Cohesion: 0.08
Nodes (3): SettleInputs, Coordinator, AssignedIssue

### Community 173 - "resolveRange"
Cohesion: 0.67
Nodes (3): resolveRange(), evidenceFault(), opinionFault()

### Community 174 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (21): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+13 more)

### Community 175 - "MaintenanceRun"
Cohesion: 0.10
Nodes (26): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks (+18 more)

### Community 180 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (25): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SendMessage, acceptPreferences() (+17 more)

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 185 - "blocker-followups.ts"
Cohesion: 0.32
Nodes (15): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+7 more)

### Community 187 - "shared.ts"
Cohesion: 0.03
Nodes (115): writerRestartInstruction(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), harnessCloseout(), PASSING (+107 more)

### Community 190 - "project-graphql.ts"
Cohesion: 0.10
Nodes (43): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+35 more)

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "officeUrl"
Cohesion: 0.10
Nodes (25): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+17 more)

### Community 199 - "deploy.ts"
Cohesion: 0.11
Nodes (42): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+34 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-9562`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1509 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `pendingRounds`, `agents.ts`, `features/workflow.ts`, `route-activation.ts`, `outbox.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `conversations/slack.ts`, `index.ts`, `advance-metadata-park.ts`, `assignments.ts`, `digest`, `jira-attempts.ts`, `fact-bounds.ts`, `holdReason`, `judge-resumes.ts`, `lesson-selection.ts`, `time-scope.ts`, `knowledge.ts`, `.save`, `Offices`, `run.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `contracts/stale-state.ts`, `unsent-time.ts`, `weekly-rollup.ts`, `proof-comment.ts`, `incidents.ts`, `cost-ledger.ts`, `office-authors.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `ref_node_crypto`, `OfficeScene.tsx`, `sanitizeObject`, `draft-provenance.ts`, `write-boundary.ts`, `session-bridge.ts`, `goal-reporting.ts`, `coordination.ts`, `workKey`, `publish-pr.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `ticket-evidence.ts`, `work.ts`, `Ticket`, `cec/issue-publication.ts`, `ref_node_path`, `identity-runtime.ts`, `controller-runtime.ts`, `assignment-poll.ts`, `tracking-issue.ts`, `pr-observation-graphql.ts`, `evidence-artifacts.ts`, `OfficeSnapshot`, `brain-maintenance.ts`, `.getEffect`, `daily-cto.ts`, `.emit`, `evidence.ts`, `requests.ts`, `reconcileGitHubWrite`, `alert-issue.ts`, `features.ts`, `state-parts.ts`, `it-specialist.ts`, `sanitize`, `scheduled-work.ts`, `marker-correction.ts`, `scheduler.ts`, `store.ts`, `artifact`, `run-accounting.ts`, `inspect-closed-plan.ts`, `quota-governor.ts`, `offices.ts`, `process.ts`, `accessibility-sources.ts`, `observe-github-merges.ts`, `push-credentials.ts`, `admit-repair-waits.ts`, `deliveryInputSha256`, `continue-access-only-plan.ts`, `admit-improvement.ts`, `diagnostic-snapshot.ts`, `remove-candidate.ts`, `MaintenanceRun`, `blocker-followups.ts`, `shared.ts`, `project-graphql.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **What connects `RFC-9562` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03443708609271523 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `requests.ts`, `agents.ts`, `features/workflow.ts`, `reconcileGitHubWrite`, `features.ts`, `incidents/routes.ts`, `sanitize`, `marker-correction.ts`, `bot-redo/request.ts`, `artifact`, `sandbox-qualification.ts`, `inspect-closed-plan.ts`, `command-registry.ts`, `quota-governor.ts`, `offices.ts`, `process.ts`, `index.ts`, `accessibility-sources.ts`, `jira-time.ts`, `assignments.ts`, `digest`, `jira-attempts.ts`, `admit-repair-waits.ts`, `continue-access-only-plan.ts`, `.save`, `deploy-plan.ts`, `remove-candidate.ts`, `MaintenanceRun`, `weekly-rollup.ts`, `shared.ts`, `cost-ledger.ts`, `project-graphql.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitizeObject`, `session-bridge.ts`, `coordination.ts`, `workKey`, `publish-pr.ts`, `ticket-evidence.ts`, `work.ts`, `cec/issue-publication.ts`, `ref_node_path`, `call-scope.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `brain-maintenance.ts`, `deploy-command.ts`, `.emit`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03164627987880148 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `agents.ts`, `pass.ts`, `scheduled-work.ts`, `marker-correction.ts`, `run-retrospective.ts`, `store.ts`, `conversations/slack.ts`, `index.ts`, `process.ts`, `advance-metadata-park.ts`, `admit-repair-waits.ts`, `knowledge.ts`, `.save`, `run.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `contracts/stale-state.ts`, `security.ts`, `ref_node_crypto`, `spawn-command.ts`, `service-health.ts`, `sanitizeObject`, `goal-reporting.ts`, `publish-pr.ts`, `runner-report.ts`, `ticket-evidence.ts`, `Ticket`, `.getEffect`, `daily-cto.ts`, `.emit`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `features/workflow.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07716580608146874 - nodes in this community are weakly interconnected._