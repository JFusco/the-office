# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1504 files · ~719,466 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9202 nodes · 37684 edges · 212 communities (200 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1191 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73f5fe9c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- Refused
- agents.ts
- process.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- Library.tsx
- record-event.ts
- TelemetryPanel.tsx
- launcher-state.ts
- route-activation.ts
- outbox.ts
- PeoplePanel.tsx
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- launcher-run.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- interrupted-work-recovery.ts
- index.ts
- app-config.ts
- change-scope.ts
- advance-metadata-park.ts
- assignments.ts
- closeout-recovery.ts
- cases.ts
- goal-reporting.ts
- apk-package.ts
- IncidentLedger
- common.cjs
- dependency-bots/adopt.ts
- routing.cjs
- entry.ts
- packed-consumer-pnpm.ts
- .emit
- time-scope.ts
- demand-facts.ts
- .save
- Offices
- harness-baseline.ts
- credential-spans.ts
- rate-limit-samples.ts
- coordination.ts
- pass.ts
- QuestionStepper.tsx
- follow-production.ts
- triage.ts
- trial-comment.ts
- slack-mapping.ts
- contracts/stale-state.ts
- run-model.ts
- weekly-rollup.ts
- incidents/routes.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- preferences-store.ts
- pilot-delivery.ts
- Store
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- App.tsx
- OfficeScene.tsx
- run-cost.ts
- session-context-file.ts
- local-config.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- holdReason
- jira-attempts.ts
- write-boundary.ts
- session-bridge.ts
- work.ts
- reconcileGitHubWrite
- owner-merged-stopped.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- office-client.ts
- superseded-wiki-pr.ts
- publish-refresh.cjs
- sign-in-unpark.ts
- DrawerTopic.tsx
- session-context-client.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- Ticket
- EffectIntent
- corroborate.ts
- archive-plan.cjs
- call-scope.ts
- installation-token.ts
- blocker-followups.ts
- check.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- cec/workflow.ts
- OfficeSnapshot
- contracts/overseer.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- deployment-fence.ts
- accessibility-sources.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- on-merge-sync.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- runner-state.ts
- ref_node_path
- propose-improvements.ts
- runner-report.ts
- alert-issue.ts
- time-ledger.ts
- state-parts.ts
- reader-profiles.ts
- knowledge.ts
- Coordinator
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- store.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- digest
- run-accounting.ts
- intent.ts
- auto-adopt.ts
- it-specialist.ts
- wiki-graph.cjs
- resume-control.ts
- record-runner-failure.ts
- retrospective-subject.ts
- recorded-gh-command.ts
- restart-writer.ts
- observe-github-merges.ts
- push-credentials.ts
- routing.js
- corroborate
- timed-statements.ts
- shared.ts
- refusal-capture.ts
- telemetry.ts
- vm-service.ts
- launch.mjs
- deploy-plan.ts
- runner-root.ts
- diagnostic-snapshot.ts
- spawn-command.ts
- release-manifest.ts
- ExitCode
- DeviceSlice
- remove-candidate.ts
- reader_result.py
- DataPack
- image-scan.ts
- admit-repair-waits.ts
- useOfficePreferences.ts
- hashlib
- sanitize
- fault
- session-snapshot-cleanup.ts
- guest-verdict.ts
- incident-command.ts
- OfficeConfigView.tsx
- delivery-repairs.ts
- recovery-ledger.ts
- cpio_newc
- harnessEffect
- connectWith
- ref_node_child_process
- inventoryFault
- claude-session-context.ts
- Outbox.tsx
- Foundation
- kernel-image.ts
- stages/stale-state.ts
- deploy.ts
- MachineConfiguration.swift
- overseer/commands.ts
- cli.ts
- wait-idle.ts
- continue-access-only-plan.ts
- GitHubDelivery
- JiraWorklogTransport
- restoreInPlace
- session-coverage.ts
- CommandRegistry
- ITFollowUps.tsx
- derive_material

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

## Communities (212 total, 12 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (77): claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+69 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.02
Nodes (125): intakeEnumeration(), cecIntakePrompt(), cecReconcilePrompt(), cecTransitionPrompt(), savedStageCompletion(), ticketForWorker(), channelNoticeAuthorized(), notices() (+117 more)

### Community 3 - "process.ts"
Cohesion: 0.04
Nodes (131): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion() (+123 more)

### Community 4 - "cx"
Cohesion: 0.08
Nodes (95): Outbox(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups(), LearningCoverage() (+87 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (57): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+49 more)

### Community 7 - "Library.tsx"
Cohesion: 0.08
Nodes (40): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+32 more)

### Community 8 - "record-event.ts"
Cohesion: 0.07
Nodes (38): CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+30 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 10 - "launcher-state.ts"
Cohesion: 0.10
Nodes (25): resolveCliRoot(), runnerPaths(), base, count, Current, guardStanding(), iso, LAUNCH_KINDS (+17 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.14
Nodes (31): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+23 more)

### Community 12 - "outbox.ts"
Cohesion: 0.11
Nodes (25): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+17 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (64): REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects() (+56 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (51): requestDelivery(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled() (+43 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.09
Nodes (45): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+37 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, ATMOSPHERE, mapAtmosphere(), Particle, system(), unit() (+53 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (86): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+78 more)

### Community 20 - "launcher-run.ts"
Cohesion: 0.04
Nodes (90): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+82 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly() (+47 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 24 - "interrupted-work-recovery.ts"
Cohesion: 0.28
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 25 - "index.ts"
Cohesion: 0.07
Nodes (33): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+25 more)

### Community 26 - "app-config.ts"
Cohesion: 0.13
Nodes (25): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 27 - "change-scope.ts"
Cohesion: 0.13
Nodes (29): applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+21 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.10
Nodes (62): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), PICKUP_ASSIGNEE, REVIEWABLE (+54 more)

### Community 29 - "assignments.ts"
Cohesion: 0.06
Nodes (45): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+37 more)

### Community 30 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (42): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+34 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (25): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+17 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.11
Nodes (32): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+24 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.08
Nodes (48): citationFault(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+40 more)

### Community 35 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 36 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (28): Execute, DependabotPR, dependabotPR(), openDependabotPulls(), refusal(), adoptOne(), DependencyBot, Guard (+20 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 40 - ".emit"
Cohesion: 0.06
Nodes (63): MessageInput, currentOutbox(), noticeState(), queueMergeNotice(), Admission, admitReadyCards(), WAIT_STATUSES, confirmedGone() (+55 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 42 - "demand-facts.ts"
Cohesion: 0.13
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip(), MISSED_QUERY_LIMIT (+14 more)

### Community 43 - ".save"
Cohesion: 0.07
Nodes (69): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+61 more)

### Community 44 - "Offices"
Cohesion: 0.11
Nodes (6): QuestionNotifications, mirrorOfficeKnowledge(), InFlightOperations, Offices, markCaptureStart(), SessionBridge

### Community 45 - "harness-baseline.ts"
Cohesion: 0.17
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (18): AppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential, SelectedWriter (+10 more)

### Community 48 - "coordination.ts"
Cohesion: 0.08
Nodes (53): dispatchNightly(), eligibility(), admit(), IntakeContext, compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey() (+45 more)

### Community 49 - "pass.ts"
Cohesion: 0.10
Nodes (40): FailureEvent, failureLine(), DEFAULT_OFFICE_URL, LOOPBACK, RunnerLimits, RunnerPaths, appendFailureLine(), JournalRefused (+32 more)

### Community 50 - "QuestionStepper.tsx"
Cohesion: 0.19
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+10 more)

### Community 51 - "follow-production.ts"
Cohesion: 0.12
Nodes (26): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+18 more)

### Community 52 - "triage.ts"
Cohesion: 0.09
Nodes (31): budgetRequest(), BudgetedInvocation, BudgetedOutcome, LaunchFacts, readerPacketEntries(), PacketEntry, collectSecondOpinion(), SecondOpinionRequest (+23 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 54 - "slack-mapping.ts"
Cohesion: 0.11
Nodes (29): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+21 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (37): historyMapping, Kind, STOPPED, Mapping, MappingContext, SettlementReceipt, readHistoryScope(), checkHistoryRetirement() (+29 more)

### Community 56 - "run-model.ts"
Cohesion: 0.08
Nodes (41): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState(), RotationEvidence, StagedCodex (+33 more)

### Community 57 - "weekly-rollup.ts"
Cohesion: 0.15
Nodes (25): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+17 more)

### Community 58 - "incidents/routes.ts"
Cohesion: 0.15
Nodes (28): sourceVersions(), dismissalRequest(), readRepairIssue(), incidentsRoute(), packetOf(), resumeSwitch(), SwitchChange, Write (+20 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (75): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+67 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+33 more)

### Community 62 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (79): candidateBranchMoved(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead(), routeConfirmedHead() (+71 more)

### Community 64 - "Store"
Cohesion: 0.04
Nodes (22): AzureMonitor, startPilot(), CorrectionStep, FeatureReviewRunner, FeatureWorkflow, bound, ResumeProject, drainMaintenance() (+14 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (48): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+40 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (64): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+56 more)

### Community 69 - "App.tsx"
Cohesion: 0.05
Nodes (57): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, blank(), goalInput, Goals() (+49 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 71 - "run-cost.ts"
Cohesion: 0.09
Nodes (28): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+20 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 73 - "local-config.ts"
Cohesion: 0.10
Nodes (37): escaped(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema (+29 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), ProviderStatusChecks, claudeSignedOut(), claudeStatus() (+14 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.11
Nodes (32): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+24 more)

### Community 77 - "holdReason"
Cohesion: 0.04
Nodes (115): StoppedWriter, deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility(), deliveryIntakeBlocker(), gateRegisteredDelivery(), accounting, DeliverySubject (+107 more)

### Community 78 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+20 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.15
Nodes (22): appCredential(), operatorRollbackCredential(), githubIdentity(), GitHubIdentityRuntime, discoveryAuthors(), canonicalDigest(), appToken(), bindingOf() (+14 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 81 - "work.ts"
Cohesion: 0.14
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+10 more)

### Community 82 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (36): GitHubOperations, validateGitHubIssue(), reconcileGitHubWrite(), writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), assignedToJoe() (+28 more)

### Community 83 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (24): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+16 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.05
Nodes (78): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+70 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.06
Nodes (76): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+68 more)

### Community 87 - "office-client.ts"
Cohesion: 0.10
Nodes (26): FailureAnswer, HaltAnswer, RUNNER_DEFAULTS, officeDataRoot, realMachine(), bodyWithin(), bounded(), Envelope (+18 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (53): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+45 more)

### Community 89 - "publish-refresh.cjs"
Cohesion: 0.14
Nodes (18): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+10 more)

### Community 90 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait(), environmentWait(), plainWords() (+25 more)

### Community 91 - "DrawerTopic.tsx"
Cohesion: 0.18
Nodes (19): createConversationDrafts(), BrainDrawer(), DrawerNavigation, DrawerPage(), InspectorProps, DrawerEntry, DrawerPath, popPage() (+11 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.15
Nodes (14): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+6 more)

### Community 93 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.09
Nodes (46): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, checkedMode(), checkedPath(), CPIO_LIMITS (+38 more)

### Community 96 - "Ticket"
Cohesion: 0.07
Nodes (40): carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), intakeMembership(), JiraOperations, cecPrompt(), resolvedDecisionNote() (+32 more)

### Community 97 - "EffectIntent"
Cohesion: 0.08
Nodes (30): IntakeBinding, intakeJql(), intakeLocation(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition (+22 more)

### Community 98 - "corroborate.ts"
Cohesion: 0.14
Nodes (23): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+15 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.07
Nodes (53): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+45 more)

### Community 101 - "installation-token.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+15 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (50): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+42 more)

### Community 103 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (29): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+21 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.20
Nodes (18): CommentPage, commentReadback(), devUpdate(), HEADLINE, postDevUpdate(), commentPayload(), JiraCommentIntent, postReadableComment() (+10 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (49): withGitHubOperation(), ChildRequest, headCheckRuns(), closingDirectives(), includeBody(), ObservedPR, readOpenPRs(), commitOf() (+41 more)

### Community 110 - "cec/workflow.ts"
Cohesion: 0.15
Nodes (17): applyIntakeObservation(), checkMail(), drainMail(), requestMail(), Carried, findingsOwedToRetest(), missingRetestDispositions(), qaPlanEvidenceGap() (+9 more)

### Community 111 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (36): compactSteps(), OfficeSnapshot, ROLE_NAMES, deliveryRepairProjection(), ACTIVE, maintenanceUpdate(), MergeApproval(), PMQueueItem (+28 more)

### Community 112 - "contracts/overseer.ts"
Cohesion: 0.09
Nodes (20): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+12 more)

### Community 113 - "index.tsx"
Cohesion: 0.06
Nodes (71): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+63 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 119 - "deployment-fence.ts"
Cohesion: 0.18
Nodes (11): assertToken(), Body, DeploymentFence, DeploymentFenceState, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 120 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (73): ApproachSchema, maintenancePolicies(), captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), accessibilitySources(), actionable(), closingPull() (+65 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.07
Nodes (36): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+28 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.11
Nodes (31): CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), deployCommand(), DeployCommandOptions, report() (+23 more)

### Community 124 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.19
Nodes (17): ChannelSettings, configureChannelNotices(), configureNotices(), NoticeSettings, retryRecipientLookup(), lookupSentNothing(), requeueWaitedImplement(), configureKnowledge() (+9 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 128 - "runner-state.ts"
Cohesion: 0.14
Nodes (20): IncidentRow, at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent (+12 more)

### Community 129 - "ref_node_path"
Cohesion: 0.04
Nodes (114): interruptedImplementation(), verifyContinuationPreservation(), continueUnsealedQA(), entry(), recoverCTOInput(), writerRestartPending(), DeliveryAuthorityInput, pinCourierIdentityRefusal() (+106 more)

### Community 130 - "propose-improvements.ts"
Cohesion: 0.38
Nodes (8): distinct(), identity(), improvementIncident(), improvementIncidentKey(), IMPROVEMENT_POLICY, improvementDigest(), ImprovementProposal, proposeImprovements()

### Community 131 - "runner-report.ts"
Cohesion: 0.06
Nodes (35): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, RUNNER_PROJECT (+27 more)

### Community 132 - "alert-issue.ts"
Cohesion: 0.20
Nodes (18): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+10 more)

### Community 133 - "time-ledger.ts"
Cohesion: 0.21
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, clearUnsent(), dueUnsent() (+6 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 135 - "reader-profiles.ts"
Cohesion: 0.09
Nodes (30): FLAGS, REPOSITORY, PublishedLauncher, publishedLauncher(), RepositoryFiles, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM (+22 more)

### Community 136 - "knowledge.ts"
Cohesion: 0.06
Nodes (40): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, decideOfficeProposal() (+32 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+20 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), verifiedCloseoutCleanupRequest() (+40 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.04
Nodes (149): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+141 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (43): jiraRecord(), unpack(), statusHeld(), metadataDigest(), verifiedTransition(), verifyAlreadyAtStatus(), Connection, twgConnection() (+35 more)

### Community 142 - "store.ts"
Cohesion: 0.04
Nodes (54): improvementIntakeGate(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock, EASTERN, easternDayFormatter (+46 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "digest"
Cohesion: 0.05
Nodes (144): ownershipReadHistory(), containedFile(), PrerequisitesSchema, historyBeforeWrite(), assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema (+136 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.11
Nodes (34): readRunnerPin(), BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), backfillClaudeCost() (+26 more)

### Community 148 - "intent.ts"
Cohesion: 0.06
Nodes (54): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+46 more)

### Community 149 - "auto-adopt.ts"
Cohesion: 0.25
Nodes (11): autoAdopts(), NOT_YET, waitsQuietly(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), projectSettingsSummary() (+3 more)

### Community 150 - "it-specialist.ts"
Cohesion: 0.19
Nodes (14): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+6 more)

### Community 151 - "wiki-graph.cjs"
Cohesion: 0.25
Nodes (17): connections(), fs, main(), path, ensureInside(), hasSymlinkComponent(), slash(), splitFrontmatter() (+9 more)

### Community 152 - "resume-control.ts"
Cohesion: 0.25
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 153 - "record-runner-failure.ts"
Cohesion: 0.12
Nodes (22): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration() (+14 more)

### Community 154 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "restart-writer.ts"
Cohesion: 0.19
Nodes (18): ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES (+10 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 160 - "corroborate"
Cohesion: 0.17
Nodes (17): resolveRange(), corroborate(), evidenceFault(), fallback(), maskedWait(), MASKING, opinionFault(), PROTECTED (+9 more)

### Community 161 - "timed-statements.ts"
Cohesion: 0.23
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 162 - "shared.ts"
Cohesion: 0.03
Nodes (145): writerRestartInstruction(), assertNoModelFallback(), harnessCloseout(), PASSING, verifyMergeActions(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore() (+137 more)

### Community 163 - "refusal-capture.ts"
Cohesion: 0.30
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 164 - "telemetry.ts"
Cohesion: 0.15
Nodes (20): CostCompleteness, CostComponent, CostLedgerState, TelemetryRow, TelemetrySync, UsageCompleteness, UsageSource, ValuationSource (+12 more)

### Community 165 - "vm-service.ts"
Cohesion: 0.06
Nodes (34): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+26 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "deploy-plan.ts"
Cohesion: 0.16
Nodes (27): fenceTokenDigest(), pinnedController(), controllerStartFailure(), Commit, DeployOutcome, DeployStatus, Digest, concludeOperation() (+19 more)

### Community 168 - "runner-root.ts"
Cohesion: 0.09
Nodes (31): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+23 more)

### Community 169 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+11 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.13
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 171 - "release-manifest.ts"
Cohesion: 0.11
Nodes (37): runningRevision(), runningRevision(), ReleaseIdentity, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+29 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "remove-candidate.ts"
Cohesion: 0.14
Nodes (23): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+15 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "admit-repair-waits.ts"
Cohesion: 0.25
Nodes (13): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+5 more)

### Community 179 - "useOfficePreferences.ts"
Cohesion: 0.29
Nodes (9): acceptPreferences(), PreferenceCandidate, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences(), useOfficePreferences() (+1 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "sanitize"
Cohesion: 0.09
Nodes (34): implementationContinuationRoute(), qaPlanRetryRoute(), pumpKnowledge(), queuedKnowledgeMessage(), redactCredentials(), redactUnquoted(), goalHistory(), apiRoute() (+26 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "guest-verdict.ts"
Cohesion: 0.27
Nodes (9): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), sameFile(), TriageResult (+1 more)

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 187 - "delivery-repairs.ts"
Cohesion: 0.04
Nodes (95): activeRetry(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+87 more)

### Community 188 - "recovery-ledger.ts"
Cohesion: 0.27
Nodes (10): savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE (+2 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "harnessEffect"
Cohesion: 0.09
Nodes (53): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+45 more)

### Community 191 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 192 - "ref_node_child_process"
Cohesion: 0.15
Nodes (9): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+1 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 195 - "Outbox.tsx"
Cohesion: 0.07
Nodes (46): knowledgeOutbox(), Conversation(), ConversationDraft, SendMessage, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+38 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 198 - "stages/stale-state.ts"
Cohesion: 0.36
Nodes (8): CorroborationRequest, key(), staleStateProposal(), validResult(), Opinion, SettlementCandidatesSchema, SettlementProposal, SettlementProposalSchema

### Community 199 - "deploy.ts"
Cohesion: 0.13
Nodes (39): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+31 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "overseer/commands.ts"
Cohesion: 0.12
Nodes (28): reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), runnerStatus(), officeUrl(), Condition, count (+20 more)

### Community 203 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 204 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 205 - "GitHubDelivery"
Cohesion: 0.05
Nodes (85): MISSING_NATIVE_LINK, resume(), resumeProviderReviews(), DependencyStores, GitHubDelivery, observe(), returnDraftToPromotion(), approveMerge() (+77 more)

### Community 207 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 208 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): claudeSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 210 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1623 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `process.ts`, `route-activation.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `interrupted-work-recovery.ts`, `advance-metadata-park.ts`, `assignments.ts`, `closeout-recovery.ts`, `goal-reporting.ts`, `IncidentLedger`, `dependency-bots/adopt.ts`, `entry.ts`, `.emit`, `time-scope.ts`, `demand-facts.ts`, `.save`, `Offices`, `coordination.ts`, `follow-production.ts`, `trial-comment.ts`, `slack-mapping.ts`, `contracts/stale-state.ts`, `weekly-rollup.ts`, `incidents/routes.ts`, `incidents.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `project-bindings.ts`, `holdReason`, `jira-attempts.ts`, `write-boundary.ts`, `session-bridge.ts`, `reconcileGitHubWrite`, `owner-merged-stopped.ts`, `stopped-record.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `Ticket`, `EffectIntent`, `blocker-followups.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `OfficeSnapshot`, `accessibility-sources.ts`, `daily-cto.ts`, `http/commands.ts`, `ref_node_path`, `propose-improvements.ts`, `alert-issue.ts`, `time-ledger.ts`, `state-parts.ts`, `knowledge.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `store.ts`, `digest`, `run-accounting.ts`, `intent.ts`, `auto-adopt.ts`, `it-specialist.ts`, `retrospective-subject.ts`, `restart-writer.ts`, `observe-github-merges.ts`, `push-credentials.ts`, `shared.ts`, `diagnostic-snapshot.ts`, `remove-candidate.ts`, `admit-repair-waits.ts`, `sanitize`, `delivery-repairs.ts`, `recovery-ledger.ts`, `harnessEffect`, `continue-access-only-plan.ts`, `GitHubDelivery`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05802469135802469 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `ref_node_path`, `agents.ts`, `process.ts`, `time-ledger.ts`, `record-event.ts`, `provider-observation.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `digest`, `sandbox-qualification.ts`, `intent.ts`, `jira-time.ts`, `resume-control.ts`, `index.ts`, `change-scope.ts`, `restart-writer.ts`, `assignments.ts`, `closeout-recovery.ts`, `shared.ts`, `IncidentLedger`, `deploy-plan.ts`, `.emit`, `runner-root.ts`, `.save`, `release-manifest.ts`, `remove-candidate.ts`, `rate-limit-samples.ts`, `coordination.ts`, `weekly-rollup.ts`, `incidents/routes.ts`, `delivery-repairs.ts`, `cost-ledger.ts`, `harnessEffect`, `pilot-delivery.ts`, `connectWith`, `service-health.ts`, `project-bindings.ts`, `continue-access-only-plan.ts`, `GitHubDelivery`, `holdReason`, `jira-attempts.ts`, `CommandRegistry`, `reconcileGitHubWrite`, `session-bridge.ts`, `Ticket`, `EffectIntent`, `call-scope.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `accessibility-sources.ts`, `deploy-command.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `Coordinator` connect `Coordinator` to `Store`, `.emit`, `scheduled-work.ts`, `Offices`, `GitHubDelivery`, `store.ts`, `holdReason`, `coordination.ts`, `scheduled-captures.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.024951925331832464 - nodes in this community are weakly interconnected._