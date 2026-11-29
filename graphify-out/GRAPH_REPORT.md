# Graph Report - the-office  (2026-11-29)

## Corpus Check
- 1471 files · ~695,448 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .entitlements 1)

## Summary
- 8758 nodes · 36607 edges · 213 communities (200 shown, 13 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1184 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6542a39a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- codex-handoff.ts
- worker-runtime.ts
- agents.ts
- features.ts
- cx
- guest-identity.ts
- budget-ledger.ts
- ref_react
- incidents/routes.ts
- TelemetryPanel.tsx
- runner-root.ts
- route-activation.ts
- outbox.ts
- Role
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- EffectIntent
- index.ts
- app-config.ts
- change-scope.ts
- advance-metadata-park.ts
- assignments.ts
- digest
- jira-attempts.ts
- fact-bounds.ts
- scope-repair-resume.ts
- IncidentLedger
- common.cjs
- goal-reporting.ts
- routing.cjs
- entry.ts
- .transaction
- .emit
- time-scope.ts
- learning-events.ts
- .save
- Offices
- harness-baseline.ts
- security.ts
- rate-limit-samples.ts
- requests.ts
- pass.ts
- FeatureWorkspace.tsx
- sanitize
- triage.ts
- trial-comment.ts
- indeterminate
- contracts/stale-state.ts
- reader-result.ts
- knowledge.ts
- proof-comment.ts
- incidents.ts
- cost-ledger.ts
- judge-resumes.ts
- useOfficePreferences.ts
- pilot-delivery.ts
- engine.ts
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- App.tsx
- OfficeScene.tsx
- spawn-command.ts
- session-context-file.ts
- local-config.ts
- session-scope.ts
- service-health.ts
- azure.ts
- store.ts
- call-ledger.ts
- write-boundary.ts
- session-bridge.ts
- api-routes.ts
- lesson-selection.ts
- workKey
- viewer.js
- release-marker-stop.ts
- work.ts
- office-client.ts
- superseded-wiki-pr.ts
- ref_node_child_process
- cec.ts
- ticket-evidence.ts
- session-context-client.ts
- plans.cjs
- run-model.ts
- capture-session-clone.py
- cec-reads.ts
- cec/issue-publication.ts
- process.ts
- archive-plan.cjs
- call-scope.ts
- identity-runtime.ts
- blocker-followups.ts
- on-merge-sync.cjs
- backup-stores.ts
- extract-worker.mjs
- controller-runtime.ts
- dependency-bots/adopt.ts
- features/commands.ts
- pr-observation-graphql.ts
- CommandRegistry
- shared.ts
- marker-adoption.ts
- index.tsx
- slack-supersession.ts
- pre-push-boundary.ts
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- operationPaths
- brain-maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- http/commands.ts
- MachineRun
- packet-image.ts
- goal-reviews.ts
- recovery/stopped-base-update.ts
- admit-improvement.ts
- halt-report.ts
- alert-issue.ts
- enrollment-gate.ts
- state-parts.ts
- reader-profiles.ts
- accept-retrospective.ts
- follow-production.ts
- provider-observation.ts
- scheduled-work.ts
- marker-correction.ts
- Ticket
- scheduler.ts
- production.ts
- reconcile-merges.cjs
- control-store.ts
- ref_zod
- run-accounting.ts
- Store
- OfficeProject
- serve-graph.cjs
- quota-governor.ts
- offices.ts
- original-git.ts
- maintenance/maintenance.ts
- recorded-gh-command.ts
- restart-writer.ts
- observe-github-merges.ts
- write-credential-scope.ts
- routing.js
- office-authors.ts
- release-marker-policy.ts
- github-delivery.ts
- coordination-tick.ts
- telemetry.ts
- launcher-run.ts
- launch.mjs
- dates.cjs
- build-overseer-launcher.mjs
- ServiceHealthPanel.tsx
- contract.ts
- deploy-plan.ts
- ExitCode
- runner-state.ts
- command
- MaintenanceRun
- timed-statements.ts
- unsent-time.ts
- projects.ts
- run.ts
- SoundPlayer
- accessibility-sources.ts
- fault
- session-snapshot-cleanup.ts
- GitHubOperations
- incident-command.ts
- release-floor.ts
- GitHubDelivery
- publication.ts
- evidence.ts
- harnessEffect
- launcher-state.ts
- validate_wiki_pr_body.cjs
- inventoryFault
- metadata-park-words.ts
- OfficeSnapshot
- Foundation
- reconcileGitHubWrite
- model-routes.ts
- deploy.ts
- MachineConfiguration.swift
- forwarding-status.ts
- cli.ts
- create-candidate.ts
- correction-checks.ts
- check-job-agreement.ts
- lesson-exits.ts
- restoreInPlace
- SessionBridge
- ProjectProgress
- InFlightOperations
- work-time.ts
- packed-consumer-pnpm.ts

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

## Communities (213 total, 13 thin omitted)

### Community 0 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (77): claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration() (+69 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.11
Nodes (23): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), EvidenceSelection, claudeArguments(), ClaudeStream, DEVELOPER_EFFORT, DEVELOPER_MODEL (+15 more)

### Community 2 - "agents.ts"
Cohesion: 0.05
Nodes (57): implementationWorkerContext(), cecIntakePrompt(), cecReconcilePrompt(), stageInstructions, RefusedQAResult, assertContinuableWorktree(), CONTINUABLE, continuationPrompt() (+49 more)

### Community 3 - "features.ts"
Cohesion: 0.06
Nodes (69): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+61 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (102): OfficeProposal, RetrospectiveRecord, WeeklyRollup, FeatureReading(), FeatureWorkspace(), ServiceHealthPanel(), followUp(), labels (+94 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (59): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+51 more)

### Community 7 - "ref_react"
Cohesion: 0.07
Nodes (57): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+49 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (77): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+69 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 10 - "runner-root.ts"
Cohesion: 0.10
Nodes (44): reconcile(), overseerCommand(), reconcileArgs(), resolveCliRoot(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl(), privateDirectories() (+36 more)

### Community 11 - "route-activation.ts"
Cohesion: 0.15
Nodes (29): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+21 more)

### Community 12 - "outbox.ts"
Cohesion: 0.12
Nodes (24): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+16 more)

### Community 13 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (70): observeAutomationConflict(), VERB, assertAutomationEffects(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf() (+62 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (55): requestDelivery(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+47 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (39): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), fits(), withBrainOverlap(), clip() (+31 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.08
Nodes (50): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+42 more)

### Community 18 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (37): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+29 more)

### Community 19 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (94): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, storageOverlaps(), within() (+86 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.08
Nodes (52): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+44 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.05
Nodes (103): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+95 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (66): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+58 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.10
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 24 - "EffectIntent"
Cohesion: 0.08
Nodes (26): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema, NOT_LANDED_SETTLE_MS (+18 more)

### Community 25 - "index.ts"
Cohesion: 0.06
Nodes (30): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+22 more)

### Community 26 - "app-config.ts"
Cohesion: 0.25
Nodes (17): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+9 more)

### Community 27 - "change-scope.ts"
Cohesion: 0.12
Nodes (31): levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate(), latestQA() (+23 more)

### Community 28 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (70): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), PICKUP_ASSIGNEE, REVIEWABLE (+62 more)

### Community 29 - "assignments.ts"
Cohesion: 0.07
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), BrainGraph (+30 more)

### Community 30 - "digest"
Cohesion: 0.06
Nodes (98): Execute, installDependencies(), major(), HarnessControl, withHarnessWork(), runHarnessStage(), Check, harnessChecks() (+90 more)

### Community 31 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 32 - "fact-bounds.ts"
Cohesion: 0.20
Nodes (17): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+9 more)

### Community 33 - "scope-repair-resume.ts"
Cohesion: 0.12
Nodes (32): containedFile(), DECISION_KINDS, needsDecision(), acceptConflictRepair(), APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE, nextJobStage(), recordJobApproach() (+24 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.06
Nodes (60): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+52 more)

### Community 35 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 36 - "goal-reporting.ts"
Cohesion: 0.14
Nodes (28): githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+20 more)

### Community 37 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 38 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 39 - ".transaction"
Cohesion: 0.09
Nodes (42): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), helperTelemetry(), DELAYS (+34 more)

### Community 40 - ".emit"
Cohesion: 0.04
Nodes (65): currentOutbox(), MergeNotifications, maintenanceCandidate(), retryCandidateCleanup(), Admission, admit(), admitReadyCards(), IntakeContext (+57 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.21
Nodes (20): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), ScopePolicy, scopeSelector(), JiraWorklogAttempt, ticketDayTotals(), captureTime(), timeLedger() (+12 more)

### Community 42 - "learning-events.ts"
Cohesion: 0.10
Nodes (25): improvementIntakeGate(), recordLearningOpportunity(), clip(), MISSED_QUERY_LIMIT, missedQueries(), MissedQuery, decodeLookupJournal(), LookupJournal (+17 more)

### Community 43 - ".save"
Cohesion: 0.10
Nodes (57): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+49 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (16): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), withWriteCredential(), QuotaGovernor (+8 more)

### Community 48 - "requests.ts"
Cohesion: 0.08
Nodes (49): DeliveryAuthorityInput, accounting, DeliverySubject, nonDelivery, originalReads, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment (+41 more)

### Community 49 - "pass.ts"
Cohesion: 0.09
Nodes (44): FailureEvent, failureLine(), LINE_LIMIT, guardPresent(), runnerStatus(), appendFailureLine(), JournalRefused, JournalView (+36 more)

### Community 50 - "FeatureWorkspace.tsx"
Cohesion: 0.12
Nodes (26): FeatureQuestionProjection, OutboxQuestionRound(), send(), FeatureDelivery(), FeatureDocuments(), views, phases, LinkedFeatures() (+18 more)

### Community 51 - "sanitize"
Cohesion: 0.09
Nodes (27): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+19 more)

### Community 52 - "triage.ts"
Cohesion: 0.03
Nodes (105): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+97 more)

### Community 53 - "trial-comment.ts"
Cohesion: 0.10
Nodes (41): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+33 more)

### Community 54 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 55 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (73): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+65 more)

### Community 56 - "reader-result.ts"
Cohesion: 0.08
Nodes (38): claudeOutcome(), codexOutcome(), events(), LAST_MESSAGE_MAX_BYTES, parseLine(), ReaderOutcome, ROLLOUT_FILES_MAX, ROLLOUT_MAX_BYTES (+30 more)

### Community 57 - "knowledge.ts"
Cohesion: 0.08
Nodes (34): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+26 more)

### Community 58 - "proof-comment.ts"
Cohesion: 0.28
Nodes (16): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+8 more)

### Community 59 - "incidents.ts"
Cohesion: 0.06
Nodes (71): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), clip(), clipLapse() (+63 more)

### Community 60 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (22): costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost(), publishing (+14 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (55): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), boundaryCrossed() (+47 more)

### Community 62 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (27): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+19 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (74): candidateBranchMoved(), applyChangeScope(), endChangeScope(), scopeOutgrown(), confirmsMovedHead(), Moved, movedHeadUnconfirmed(), recordConfirmedHead() (+66 more)

### Community 64 - "engine.ts"
Cohesion: 0.07
Nodes (17): AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail() (+9 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.18
Nodes (18): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+10 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+61 more)

### Community 69 - "App.tsx"
Cohesion: 0.04
Nodes (76): GoalProgress, createConversationDrafts(), SendMessage, BrainDrawer(), CTOReview(), goalState, DailyCTO(), GoalHistory() (+68 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 71 - "spawn-command.ts"
Cohesion: 0.22
Nodes (13): childEnvironment(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl() (+5 more)

### Community 72 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+5 more)

### Community 73 - "local-config.ts"
Cohesion: 0.11
Nodes (37): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecTransitionPrompt() (+29 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 75 - "service-health.ts"
Cohesion: 0.12
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 76 - "azure.ts"
Cohesion: 0.10
Nodes (36): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+28 more)

### Community 77 - "store.ts"
Cohesion: 0.04
Nodes (131): MISSING_SAVED_PLAN, recoverCTOInput(), readRejection(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, completedPreparation(), allowed, continuationArtifacts() (+123 more)

### Community 78 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.16
Nodes (20): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+12 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+21 more)

### Community 81 - "api-routes.ts"
Cohesion: 0.13
Nodes (20): implementationContinuationRoute(), qaPlanRetryRoute(), effectiveCause(), REPLACED, goalHistory(), BLOCKED_CAUSES, blockedCauses(), NONE (+12 more)

### Community 82 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (32): writerRefused(), writerSuccessor(), assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), tryReadyLessonIssue(), Wait (+24 more)

### Community 83 - "workKey"
Cohesion: 0.16
Nodes (23): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+15 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (21): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+13 more)

### Community 86 - "work.ts"
Cohesion: 0.05
Nodes (83): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), compatible(), issueKey(), PrerequisiteSchema, validatePrerequisites(), boundedEvidence() (+75 more)

### Community 87 - "office-client.ts"
Cohesion: 0.11
Nodes (22): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, ObservationSkipped, OfficeReader (+14 more)

### Community 88 - "superseded-wiki-pr.ts"
Cohesion: 0.13
Nodes (47): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+39 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.10
Nodes (22): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+14 more)

### Community 90 - "cec.ts"
Cohesion: 0.07
Nodes (46): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, currentEnvironmentWait(), waitText(), applies() (+38 more)

### Community 91 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 92 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 93 - "plans.cjs"
Cohesion: 0.16
Nodes (22): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 94 - "run-model.ts"
Cohesion: 0.10
Nodes (27): LedgerOptions, AttributedFailure, InvocationResult, NotDispatched, GroupState, groupState(), RotationEvidence, StagedCodex (+19 more)

### Community 96 - "cec-reads.ts"
Cohesion: 0.08
Nodes (38): cecReadbackPrompt(), plainResume(), readbackDispatchGuidance(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES (+30 more)

### Community 97 - "cec/issue-publication.ts"
Cohesion: 0.10
Nodes (18): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+10 more)

### Community 98 - "process.ts"
Cohesion: 0.06
Nodes (41): NOT_AT_TARGET, retryRead(), CARD_READ_ARGS, readSavedCard(), saved(), validCardRead(), createdContentSha256(), assertExistingPublication() (+33 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.11
Nodes (35): failed(), githubAuthError(), graphqlCounts(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner(), currentGitHubOperation() (+27 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (30): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+22 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (83): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), savedAdmissionUnresolved() (+75 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (31): fs, main(), path, { spawnSync }, remoteSlug(), slugify(), fieldSpan(), frontmatterProblems() (+23 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.11
Nodes (34): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+26 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+20 more)

### Community 107 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (40): readBackOrThrow(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), ensureTrackingIssue(), findTrackingIssue(), issueTarget() (+32 more)

### Community 108 - "features/commands.ts"
Cohesion: 0.19
Nodes (21): commandFeature(), reviewQuestions(), FeatureCommandSchema, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+13 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 111 - "shared.ts"
Cohesion: 0.08
Nodes (50): compactSteps(), deliveryRoles, JiraQueueProgress, TicketProgress, ProgressionItem, ApproachDecision, DeliveryResolution, GitHubIssue (+42 more)

### Community 112 - "marker-adoption.ts"
Cohesion: 0.19
Nodes (19): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+11 more)

### Community 113 - "index.tsx"
Cohesion: 0.09
Nodes (53): SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm(), loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES (+45 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "pre-push-boundary.ts"
Cohesion: 0.24
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 119 - "operationPaths"
Cohesion: 0.19
Nodes (14): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext, operationPaths(), createDeployToken() (+6 more)

### Community 120 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (18): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+10 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.12
Nodes (18): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema (+10 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.10
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+36 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 125 - "http/commands.ts"
Cohesion: 0.10
Nodes (37): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice() (+29 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "packet-image.ts"
Cohesion: 0.23
Nodes (13): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntry, PacketEntryName, PacketImage, packetImage() (+5 more)

### Community 128 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (20): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+12 more)

### Community 129 - "recovery/stopped-base-update.ts"
Cohesion: 0.11
Nodes (33): writerRestartPending(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader, CoverageRow, Hash (+25 more)

### Community 130 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 131 - "halt-report.ts"
Cohesion: 0.08
Nodes (26): FailureReceipt, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing, EMPTY_HALT, ForwardCursor (+18 more)

### Community 132 - "alert-issue.ts"
Cohesion: 0.12
Nodes (28): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+20 more)

### Community 133 - "enrollment-gate.ts"
Cohesion: 0.37
Nodes (14): dispatchNightly(), eligibility(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight (+6 more)

### Community 134 - "state-parts.ts"
Cohesion: 0.12
Nodes (18): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+10 more)

### Community 135 - "reader-profiles.ts"
Cohesion: 0.13
Nodes (21): CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive(), CLAUDE_EFFORTS (+13 more)

### Community 136 - "accept-retrospective.ts"
Cohesion: 0.08
Nodes (28): Accepted, acceptRetrospective(), normalizeStatement(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction (+20 more)

### Community 137 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 138 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+38 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.14
Nodes (34): readSuffix(), applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), assertCorrectionCheckout(), assertMappedCheckout() (+26 more)

### Community 141 - "Ticket"
Cohesion: 0.09
Nodes (38): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+30 more)

### Community 142 - "scheduler.ts"
Cohesion: 0.18
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "control-store.ts"
Cohesion: 0.10
Nodes (15): Briefing, saveReviewBriefing(), Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, checkpointLabel() (+7 more)

### Community 146 - "ref_zod"
Cohesion: 0.05
Nodes (94): PrerequisitesSchema, blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof(), statIdentity() (+86 more)

### Community 147 - "run-accounting.ts"
Cohesion: 0.10
Nodes (36): BoundedRead, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence() (+28 more)

### Community 148 - "Store"
Cohesion: 0.05
Nodes (68): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+60 more)

### Community 149 - "OfficeProject"
Cohesion: 0.17
Nodes (17): autoAdopts(), NOT_YET, waitsQuietly(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView (+9 more)

### Community 150 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 151 - "quota-governor.ts"
Cohesion: 0.11
Nodes (27): boardReadFailure(), refusedByRateLimit(), withGitHubOperation(), GitHubMonitor, Api, terminalPRs(), backgroundHold(), CORE_RESERVE (+19 more)

### Community 152 - "offices.ts"
Cohesion: 0.12
Nodes (18): servedOutbox(), incidentNotices(), isNotice(), NOTICE_KINDS, readNotices(), STATUS, RUNNER_INCIDENT, RUNNER_SUBJECT (+10 more)

### Community 153 - "original-git.ts"
Cohesion: 0.21
Nodes (22): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, hasCommit() (+14 more)

### Community 154 - "maintenance/maintenance.ts"
Cohesion: 0.12
Nodes (21): captureMaintenanceStep(), sourceFindings, sourceReview(), candidateOwner(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger() (+13 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "restart-writer.ts"
Cohesion: 0.20
Nodes (17): nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), stoppedWriter(), WRITER_STAGES, WriterRestartCandidate (+9 more)

### Community 157 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 158 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (12): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+4 more)

### Community 160 - "office-authors.ts"
Cohesion: 0.16
Nodes (15): githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor(), routeCutover(), routeEntry(), boardAction() (+7 more)

### Community 161 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 162 - "github-delivery.ts"
Cohesion: 0.04
Nodes (143): writerRestartInstruction(), StoppedWriter, removeAdoptedClone(), findingsBlock(), namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+135 more)

### Community 163 - "coordination-tick.ts"
Cohesion: 0.11
Nodes (23): reconcileNoticeConfirmations(), dependencyCompletionKey(), brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), checkpointOutcome(), Outcome, nativeChecks (+15 more)

### Community 164 - "telemetry.ts"
Cohesion: 0.10
Nodes (32): isModelWork(), isTicketModelWork(), captureCost(), summary(), awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost (+24 more)

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (67): attempt(), beginTerm(), AttemptContext, createMarker(), ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER, LaunchCause (+59 more)

### Community 166 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 167 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 168 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 169 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), ProjectReadiness, DailyCTOSummary, CountedCause (+16 more)

### Community 170 - "contract.ts"
Cohesion: 0.20
Nodes (14): NOTIFY_HELPER, notifyHelperResolution(), At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic (+6 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (43): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+35 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 173 - "runner-state.ts"
Cohesion: 0.15
Nodes (18): at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent, PASS_OUTCOMES (+10 more)

### Community 174 - "command"
Cohesion: 0.11
Nodes (27): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+19 more)

### Community 175 - "MaintenanceRun"
Cohesion: 0.25
Nodes (12): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night() (+4 more)

### Community 176 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 177 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 178 - "projects.ts"
Cohesion: 0.14
Nodes (15): CEC, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+7 more)

### Community 179 - "run.ts"
Cohesion: 0.22
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 181 - "accessibility-sources.ts"
Cohesion: 0.25
Nodes (17): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+9 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 183 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 184 - "GitHubOperations"
Cohesion: 0.24
Nodes (8): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 185 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 186 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 187 - "GitHubDelivery"
Cohesion: 0.10
Nodes (27): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), GitHubDelivery, stoppedBaseCheckout(), saveStoppedBaseArtifact(), discussion(), pages(), pullIdentity() (+19 more)

### Community 188 - "publication.ts"
Cohesion: 0.28
Nodes (7): featureById(), publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), featureRoute(), FeatureWorkflow

### Community 189 - "evidence.ts"
Cohesion: 0.29
Nodes (9): investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), requeueInvestigationEvidence(), ROOT (+1 more)

### Community 190 - "harnessEffect"
Cohesion: 0.10
Nodes (54): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), effectKey(), LaneOperation, laneWrite(), moveCardOnce() (+46 more)

### Community 191 - "launcher-state.ts"
Cohesion: 0.16
Nodes (13): base, count, Current, guardStanding(), iso, LAUNCH_KINDS, LauncherState, LaunchRecord (+5 more)

### Community 192 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.33
Nodes (11): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+3 more)

### Community 195 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (67): ChatMarkdown(), Conversation(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS, dueLessonDecisions() (+59 more)

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "reconcileGitHubWrite"
Cohesion: 0.44
Nodes (9): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+1 more)

### Community 198 - "model-routes.ts"
Cohesion: 0.24
Nodes (9): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+1 more)

### Community 199 - "deploy.ts"
Cohesion: 0.11
Nodes (39): abandon(), advance(), deploy(), exclusively(), DEPLOY_STEPS, RollbackFacts, append(), assertNext() (+31 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "forwarding-status.ts"
Cohesion: 0.29
Nodes (7): Condition, count, ForwardingSummary, Halt, Item, readForwardingStatus(), uuid

### Community 203 - "create-candidate.ts"
Cohesion: 0.48
Nodes (6): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf()

### Community 204 - "correction-checks.ts"
Cohesion: 0.43
Nodes (6): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Evidence

### Community 205 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 206 - "lesson-exits.ts"
Cohesion: 0.60
Nodes (5): expireLessons(), expiring(), graduateLessons(), graduating(), retire()

### Community 207 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 208 - "SessionBridge"
Cohesion: 0.40
Nodes (3): claudeSessions(), SessionBridge, sessionInventoryFailureDetail()

### Community 211 - "work-time.ts"
Cohesion: 0.40
Nodes (4): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, WorkOutcome

## Knowledge Gaps
- **15 isolated node(s):** `RFC-9562`, `success`, `usage`, `invalidInput`, `measurementMismatch` (+10 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1468 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `worker-runtime.ts`, `agents.ts`, `features.ts`, `incidents/routes.ts`, `route-activation.ts`, `outbox.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `delivery-retry.ts`, `jira-time.ts`, `EffectIntent`, `advance-metadata-park.ts`, `assignments.ts`, `digest`, `jira-attempts.ts`, `fact-bounds.ts`, `scope-repair-resume.ts`, `IncidentLedger`, `goal-reporting.ts`, `.transaction`, `.emit`, `time-scope.ts`, `learning-events.ts`, `.save`, `Offices`, `requests.ts`, `sanitize`, `trial-comment.ts`, `indeterminate`, `contracts/stale-state.ts`, `knowledge.ts`, `proof-comment.ts`, `incidents.ts`, `cost-ledger.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `engine.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `OfficeScene.tsx`, `azure.ts`, `store.ts`, `write-boundary.ts`, `session-bridge.ts`, `api-routes.ts`, `lesson-selection.ts`, `workKey`, `release-marker-stop.ts`, `work.ts`, `superseded-wiki-pr.ts`, `cec.ts`, `ticket-evidence.ts`, `cec-reads.ts`, `cec/issue-publication.ts`, `process.ts`, `identity-runtime.ts`, `blocker-followups.ts`, `controller-runtime.ts`, `dependency-bots/adopt.ts`, `features/commands.ts`, `pr-observation-graphql.ts`, `marker-adoption.ts`, `brain-maintenance.ts`, `daily-cto.ts`, `http/commands.ts`, `goal-reviews.ts`, `recovery/stopped-base-update.ts`, `admit-improvement.ts`, `alert-issue.ts`, `enrollment-gate.ts`, `state-parts.ts`, `accept-retrospective.ts`, `follow-production.ts`, `provider-observation.ts`, `scheduled-work.ts`, `marker-correction.ts`, `Ticket`, `scheduler.ts`, `control-store.ts`, `ref_zod`, `run-accounting.ts`, `OfficeProject`, `quota-governor.ts`, `offices.ts`, `maintenance/maintenance.ts`, `restart-writer.ts`, `observe-github-merges.ts`, `write-credential-scope.ts`, `office-authors.ts`, `github-delivery.ts`, `coordination-tick.ts`, `telemetry.ts`, `ServiceHealthPanel.tsx`, `contract.ts`, `command`, `unsent-time.ts`, `run.ts`, `accessibility-sources.ts`, `GitHubOperations`, `publication.ts`, `evidence.ts`, `harnessEffect`, `OfficeSnapshot`, `create-candidate.ts`, `correction-checks.ts`, `lesson-exits.ts`, `SessionBridge`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `success`, `usage` to the rest of the system?**
  _15 weakly-connected nodes found - possible missing edges._
- **Should `codex-handoff.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05802469135802469 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `worker-runtime.ts`, `agents.ts`, `features.ts`, `admit-improvement.ts`, `incidents/routes.ts`, `provider-observation.ts`, `marker-correction.ts`, `Ticket`, `bot-redo/request.ts`, `ref_zod`, `sandbox-qualification.ts`, `Store`, `quota-governor.ts`, `jira-time.ts`, `original-git.ts`, `index.ts`, `change-scope.ts`, `restart-writer.ts`, `assignments.ts`, `digest`, `maintenance/maintenance.ts`, `jira-attempts.ts`, `scope-repair-resume.ts`, `github-delivery.ts`, `IncidentLedger`, `coordination-tick.ts`, `.transaction`, `.emit`, `.save`, `deploy-plan.ts`, `rate-limit-samples.ts`, `requests.ts`, `unsent-time.ts`, `accessibility-sources.ts`, `GitHubOperations`, `release-floor.ts`, `GitHubDelivery`, `cost-ledger.ts`, `judge-resumes.ts`, `harnessEffect`, `pilot-delivery.ts`, `engine.ts`, `create-candidate.ts`, `azure.ts`, `store.ts`, `lesson-exits.ts`, `service-health.ts`, `session-bridge.ts`, `SessionBridge`, `lesson-selection.ts`, `work.ts`, `ticket-evidence.ts`, `cec/issue-publication.ts`, `process.ts`, `call-scope.ts`, `identity-runtime.ts`, `controller-runtime.ts`, `CommandRegistry`, `brain-maintenance.ts`, `deploy-command.ts`, `http/commands.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.112375533428165 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `github-delivery.ts` to `recovery/stopped-base-update.ts`, `alert-issue.ts`, `cx`, `ref_react`, `outbox.ts`, `marker-correction.ts`, `bot-redo/request.ts`, `scheduler.ts`, `record-trigger.ts`, `ref_zod`, `Store`, `delivery-retry.ts`, `EffectIntent`, `advance-metadata-park.ts`, `restart-writer.ts`, `digest`, `observe-github-merges.ts`, `fact-bounds.ts`, `scope-repair-resume.ts`, `.emit`, `command`, `requests.ts`, `proof-comment.ts`, `GitHubDelivery`, `harnessEffect`, `pilot-delivery.ts`, `resume-arrivals.ts`, `reconcileGitHubWrite`, `App.tsx`, `create-candidate.ts`, `store.ts`, `ProjectProgress`, `workKey`, `release-marker-stop.ts`, `work.ts`, `superseded-wiki-pr.ts`, `cec.ts`, `process.ts`, `call-scope.ts`, `blocker-followups.ts`, `dependency-bots/adopt.ts`, `shared.ts`, `marker-adoption.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.045442395081529 - nodes in this community are weakly interconnected._