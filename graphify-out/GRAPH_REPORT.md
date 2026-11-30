# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1526 files · ~727,446 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9293 nodes · 38318 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1203 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d6c5ae4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-model.ts
- Refused
- agents.ts
- .transaction
- cx
- guest-identity.ts
- budget-ledger.ts
- Button
- incidents/routes.ts
- TelemetryPanel.tsx
- index.tsx
- .getEffect
- artifact
- PeoplePanel.tsx
- bot-redo/request.ts
- scheduled-captures.ts
- run-retrospective.ts
- record-trigger.ts
- .emit
- TicketJob
- run-directories.ts
- overseer-launch.mjs
- delivery-retry.ts
- jira-time.ts
- http/commands.ts
- work.ts
- sandbox-qualification.ts
- Ticket
- assertDeliveryMayMutate
- reader.ts
- kill-switch.ts
- cases.ts
- ref_react
- apk-package.ts
- IncidentLedger
- serve-graph.cjs
- builder-recipe.ts
- routing.cjs
- entry.ts
- closeout-recovery.ts
- publish-pr.ts
- time-scope.ts
- github-check-selection.ts
- jiraBinding
- offices.ts
- harness-baseline.ts
- DrawerTopic.tsx
- assignment-poll.ts
- installation-token.ts
- pass.ts
- QuestionStepper.tsx
- retry-entry.ts
- github-calls.ts
- write-boundary.ts
- outbox.ts
- index.ts
- launch.mjs
- store.ts
- snapshot-stores.ts
- incidents.ts
- telemetry.ts
- judge-resumes.ts
- conversations/slack.ts
- ticket-stage-runner.ts
- reconcileGitHubWrite
- validate_pr_body.cjs
- audit-plan-candidates.cjs
- investigations/ledger.ts
- resume-arrivals.ts
- constellation-runtime.ts
- OfficeScene.tsx
- sanitize
- session-context-lines.ts
- projects.ts
- session-scope.ts
- service-health.ts
- project-bindings.ts
- knowledge.ts
- assignments.ts
- rate-limit-samples.ts
- session-bridge.ts
- alert-issue.ts
- Store
- it-specialist.ts
- viewer.js
- build-image.ts
- stopped-record.ts
- process-group.mjs
- runner-root.ts
- ref_node_child_process
- install-overseer.mjs
- reader-profiles.ts
- session-context-file.ts
- plans.cjs
- reader-layout.ts
- capture-session-clone.py
- triage.ts
- EffectIntent
- slack-mapping.ts
- archive-plan.cjs
- call-scope.ts
- telemetry/report.ts
- blocker-followups.ts
- on-merge-sync.cjs
- contracts/overseer.ts
- extract-worker.mjs
- controller-runtime.ts
- readable-jira-comment.ts
- builder_init.py
- pr-observation-graphql.ts
- OfficeSnapshot
- App.tsx
- subjectKey
- LessonsPanel.tsx
- slack-supersession.ts
- MaintenanceRun
- qa.ts
- qa-plan-continuation.ts
- writer-restart.ts
- pr-observation-shape.ts
- maintenance/maintenance.ts
- LaunchDescription.swift
- daily-cto.ts
- deploy-command.ts
- refresh-issue-state.cjs
- useLiveTiming.ts
- MachineRun
- observe-github-merges.ts
- shared.ts
- release-verification.mjs
- call-ledger.ts
- runner-report.ts
- ref_node_path
- office-client.ts
- ref_node_sqlite
- goal-reviews.ts
- worker-runtime.ts
- dates.cjs
- github-workflows.ts
- scheduled-work.ts
- marker-correction.ts
- ticket-evidence.ts
- backup-stores.ts
- production.ts
- reconcile-merges.cjs
- build-guest-launcher.mjs
- refusal-capture.ts
- run-accounting.ts
- ref_node_crypto
- post-conflict-preparation.ts
- carried-checks.ts
- common.cjs
- redact-evidence.ts
- pre-push-boundary.ts
- coordination-pump.ts
- recorded-gh-command.ts
- it-report.ts
- worker-result.ts
- jira-attempts.ts
- routing.js
- holdReason
- push-destination.ts
- delivery-repairs.ts
- return-marked-candidate.ts
- continue-access-only-plan.ts
- launcher-run.ts
- launcher-state.mjs
- release-marker-stop.ts
- ref_node_url
- timed-statements.ts
- spawn-command.ts
- deploy-plan.ts
- ExitCode
- DeviceSlice
- owner-merged-stopped.ts
- reader_result.py
- DataPack
- image-scan.ts
- checkpoint-retry.ts
- GitHubDelivery
- hashlib
- sign-in-unpark.ts
- fault
- cli.ts
- extraction.ts
- original-git.ts
- time-ledger.ts
- digest
- deploy.ts
- cpio_newc
- superseded-wiki-pr.ts
- handover-cms.ts
- run.ts
- inventoryFault
- metadata-park-words.ts
- harness-parked-card.ts
- Foundation
- weekly-rollup.ts
- accessibility-sources.ts
- release-marker-policy.ts
- MachineConfiguration.swift
- office-qa-handoff.ts
- GitHubOperations
- operationPaths
- highestStableAtLeast
- lesson-selection.ts
- indeterminate
- release-floor.ts
- derive_material
- credential-spans.ts
- validate_wiki_pr_body.cjs
- goal-reporting.ts
- unblock-brief.ts
- wait-idle.ts
- JiraWorklogTransport
- project-graphql.ts
- ITFollowUps.tsx

## God Nodes (most connected - your core abstractions)
1. `Store` - 529 edges
2. `TicketJob` - 276 edges
3. `digest()` - 187 edges
4. `command()` - 168 edges
5. `holdReason()` - 153 edges
6. `GitHubDelivery` - 151 edges
7. `OfficeSnapshot` - 125 edges
8. `artifact()` - 121 edges
9. `StageResult` - 119 edges
10. `currentAssignment()` - 114 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/cec/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/cec/unrecorded-result.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (217 total, 9 thin omitted)

### Community 0 - "run-model.ts"
Cohesion: 0.04
Nodes (115): LedgerOptions, AttributedFailure, NotDispatched, PacketFileFacts, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn() (+107 more)

### Community 1 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 2 - "agents.ts"
Cohesion: 0.06
Nodes (43): implementationWorkerContext(), cecReconcilePrompt(), stageInstructions, assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS, recordedContinuation() (+35 more)

### Community 3 - ".transaction"
Cohesion: 0.05
Nodes (114): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt() (+106 more)

### Community 4 - "cx"
Cohesion: 0.07
Nodes (108): marker(), Outbox(), FeatureList(), blockedSummary(), currentServices(), ServiceHealthPanel(), followUp(), labels (+100 more)

### Community 5 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 6 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 7 - "Button"
Cohesion: 0.06
Nodes (67): knowledgeActivity(), knowledgeActivityPage(), guidanceExcerpt(), knowledgeSnapshot(), bounded(), committedKnowledgeMap(), knowledgeMap(), KnowledgeActivity (+59 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+48 more)

### Community 9 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 10 - "index.tsx"
Cohesion: 0.05
Nodes (53): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+45 more)

### Community 11 - ".getEffect"
Cohesion: 0.07
Nodes (60): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+52 more)

### Community 12 - "artifact"
Cohesion: 0.05
Nodes (129): acceptStageResult(), PrerequisitesSchema, unresolvedWorkerFailure(), acceptCorrection(), revalidateWriterAdoption(), mergeAuthorized(), activationAuditResponseSchema(), ActivationAuditSchema (+121 more)

### Community 13 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+30 more)

### Community 14 - "bot-redo/request.ts"
Cohesion: 0.06
Nodes (80): refusal(), MISSING_NATIVE_LINK, resumeLinkedDelivery(), approveMerge(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy() (+72 more)

### Community 15 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (83): continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), accounting (+75 more)

### Community 16 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (53): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+45 more)

### Community 17 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 18 - ".emit"
Cohesion: 0.07
Nodes (34): followProduction(), observeProductionDeploy(), advanceJiraStatus(), say(), STATUS_COMMENTS, stopped(), MessageInput, currentOutbox() (+26 more)

### Community 19 - "TicketJob"
Cohesion: 0.04
Nodes (108): containedFile(), writerRestartInstruction(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+100 more)

### Community 20 - "run-directories.ts"
Cohesion: 0.08
Nodes (54): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+46 more)

### Community 21 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 22 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (51): DeliveryRetryDecision, readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP, boardOnly(), DraftAdmission (+43 more)

### Community 23 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 24 - "http/commands.ts"
Cohesion: 0.08
Nodes (39): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+31 more)

### Community 25 - "work.ts"
Cohesion: 0.10
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, NONE, pruneCompletedReads(), READ_OPERATIONS, RETAINED_PER_ACTION, ProjectReadiness (+14 more)

### Community 26 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (97): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode() (+89 more)

### Community 27 - "Ticket"
Cohesion: 0.05
Nodes (58): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor() (+50 more)

### Community 28 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (80): ProjectCard, assertDeliveryMayMutate(), NOT_LANDED_SETTLE_MS, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+72 more)

### Community 29 - "reader.ts"
Cohesion: 0.13
Nodes (9): BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage, hash, Note (+1 more)

### Community 30 - "kill-switch.ts"
Cohesion: 0.22
Nodes (14): bounded(), ControlRead, Halt, Pause, pauseRunner(), readControl(), readControlCondition(), readHalt() (+6 more)

### Community 31 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 32 - "ref_react"
Cohesion: 0.06
Nodes (53): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SendMessage, releaseSoundEvents (+45 more)

### Community 33 - "apk-package.ts"
Cohesion: 0.10
Nodes (33): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+25 more)

### Community 34 - "IncidentLedger"
Cohesion: 0.08
Nodes (47): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+39 more)

### Community 35 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 36 - "builder-recipe.ts"
Cohesion: 0.07
Nodes (43): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, pythonTestCases() (+35 more)

### Community 37 - "routing.cjs"
Cohesion: 0.13
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 38 - "entry.ts"
Cohesion: 0.08
Nodes (30): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+22 more)

### Community 39 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (45): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+37 more)

### Community 40 - "publish-pr.ts"
Cohesion: 0.15
Nodes (33): unsettledFor(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, admitMarkedPush(), Candidate, publicationRefs(), pullRequestObservation() (+25 more)

### Community 41 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 42 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (32): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, checksFailed(), checksPassed() (+24 more)

### Community 43 - "jiraBinding"
Cohesion: 0.10
Nodes (57): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+49 more)

### Community 44 - "offices.ts"
Cohesion: 0.08
Nodes (16): servedOutbox(), QuestionNotifications, isNotice(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), InFlightOperations (+8 more)

### Community 45 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 46 - "DrawerTopic.tsx"
Cohesion: 0.13
Nodes (29): createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState() (+21 more)

### Community 47 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (90): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), closesIssue(), linkPR() (+82 more)

### Community 48 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 49 - "pass.ts"
Cohesion: 0.08
Nodes (50): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+42 more)

### Community 50 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (27): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send(), draftKey() (+19 more)

### Community 51 - "retry-entry.ts"
Cohesion: 0.08
Nodes (44): deliveryRetryDecision(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), initialManualStart(), readBackSavedDraftUpdates(), recordCandidateCleanup() (+36 more)

### Community 52 - "github-calls.ts"
Cohesion: 0.12
Nodes (12): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, serviceIdentity, AuthenticationCounters (+4 more)

### Community 53 - "write-boundary.ts"
Cohesion: 0.06
Nodes (77): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+69 more)

### Community 54 - "outbox.ts"
Cohesion: 0.17
Nodes (18): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox() (+10 more)

### Community 55 - "index.ts"
Cohesion: 0.05
Nodes (65): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), Link, linkFeature(), featureRoute(), readNotices(), close() (+57 more)

### Community 56 - "launch.mjs"
Cohesion: 0.17
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+12 more)

### Community 57 - "store.ts"
Cohesion: 0.05
Nodes (49): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), captureLearning(), recordLearningOpportunity(), Clock, EASTERN, easternDayFormatter (+41 more)

### Community 58 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 59 - "incidents.ts"
Cohesion: 0.08
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), brokenReply(), mailboxFreeze() (+41 more)

### Community 60 - "telemetry.ts"
Cohesion: 0.13
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 61 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 62 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (17): channelNoticeAuthorized(), MergeNotifications, comparableSlackText(), labelIsUrl(), settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema, SlackResultSchema (+9 more)

### Community 63 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (60): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+52 more)

### Community 64 - "reconcileGitHubWrite"
Cohesion: 0.44
Nodes (9): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs() (+1 more)

### Community 65 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 66 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 67 - "investigations/ledger.ts"
Cohesion: 0.18
Nodes (18): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), interruptedQARerunResolution(), investigationResolution(), syncInvestigations() (+10 more)

### Community 68 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (82): DeliveryAuthorityInput, dependencyEligibility(), canonical(), admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress() (+74 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (30): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+22 more)

### Community 70 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (53): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+45 more)

### Community 71 - "sanitize"
Cohesion: 0.07
Nodes (38): Azure, AzureRead, containedIn(), lastFailure, ensurePromotionPR(), PromotionIO, promotionText(), ref() (+30 more)

### Community 72 - "session-context-lines.ts"
Cohesion: 0.17
Nodes (16): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+8 more)

### Community 73 - "projects.ts"
Cohesion: 0.05
Nodes (80): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), cecIntakePrompt() (+72 more)

### Community 74 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 75 - "service-health.ts"
Cohesion: 0.13
Nodes (19): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+11 more)

### Community 76 - "project-bindings.ts"
Cohesion: 0.08
Nodes (46): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+38 more)

### Community 77 - "knowledge.ts"
Cohesion: 0.07
Nodes (32): curateLesson(), Curation, CurationAction, mergeEvidence(), officeKnowledgeSnapshot(), LessonBrainAudit, LessonBrainOverlap, lessonForProject() (+24 more)

### Community 78 - "assignments.ts"
Cohesion: 0.20
Nodes (10): assignmentKnowledge(), KnowledgeContext, AssignmentLookups, assignmentLookups, Binding, lookupInstructions(), decodeLookupJournal(), LookupJournal (+2 more)

### Community 79 - "rate-limit-samples.ts"
Cohesion: 0.15
Nodes (18): GraphqlAnswer, graphqlAnswer(), responseBody(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS (+10 more)

### Community 80 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 81 - "alert-issue.ts"
Cohesion: 0.19
Nodes (21): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+13 more)

### Community 82 - "Store"
Cohesion: 0.03
Nodes (38): candidateBranchMoved(), enableNightly(), CARD_READ_ARGS, readSavedCard(), saved(), Read, GitHubFeaturePublisher, JiraFeaturePublisher (+30 more)

### Community 83 - "it-specialist.ts"
Cohesion: 0.12
Nodes (25): OwnerStepItem, ownerStepItems(), signIn(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor() (+17 more)

### Community 84 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 85 - "build-image.ts"
Cohesion: 0.05
Nodes (59): FLAGS, REPOSITORY, alpineSet(), bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES (+51 more)

### Community 86 - "stopped-record.ts"
Cohesion: 0.06
Nodes (75): boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), incidentNotices(), NOTICE_KINDS, STATUS (+67 more)

### Community 87 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 88 - "runner-root.ts"
Cohesion: 0.07
Nodes (61): guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl() (+53 more)

### Community 89 - "ref_node_child_process"
Cohesion: 0.13
Nodes (19): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+11 more)

### Community 90 - "install-overseer.mjs"
Cohesion: 0.23
Nodes (18): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+10 more)

### Community 91 - "reader-profiles.ts"
Cohesion: 0.13
Nodes (22): CLAUDE_INPUTS, CODEX_EXECUTABLES, CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe() (+14 more)

### Community 92 - "session-context-file.ts"
Cohesion: 0.11
Nodes (22): claudeSessionContext(), readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread, contextThread() (+14 more)

### Community 93 - "plans.cjs"
Cohesion: 0.14
Nodes (24): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle() (+16 more)

### Community 94 - "reader-layout.ts"
Cohesion: 0.09
Nodes (48): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, BuilderDataPack, checkedMode(), checkedPath() (+40 more)

### Community 96 - "triage.ts"
Cohesion: 0.05
Nodes (77): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+69 more)

### Community 97 - "EffectIntent"
Cohesion: 0.06
Nodes (40): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+32 more)

### Community 98 - "slack-mapping.ts"
Cohesion: 0.09
Nodes (35): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest() (+27 more)

### Community 99 - "archive-plan.cjs"
Cohesion: 0.18
Nodes (21): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+13 more)

### Community 100 - "call-scope.ts"
Cohesion: 0.10
Nodes (36): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+28 more)

### Community 101 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 102 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+45 more)

### Community 103 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (31): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+23 more)

### Community 104 - "contracts/overseer.ts"
Cohesion: 0.07
Nodes (29): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), common, CorrectionCaseSchema (+21 more)

### Community 105 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 106 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+20 more)

### Community 107 - "readable-jira-comment.ts"
Cohesion: 0.11
Nodes (34): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), OUTCOME, qaComment() (+26 more)

### Community 108 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 109 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (30): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+22 more)

### Community 110 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (56): DailyCTOSummary, OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+48 more)

### Community 111 - "App.tsx"
Cohesion: 0.05
Nodes (73): compactSteps(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants, ElevatorPhase (+65 more)

### Community 112 - "subjectKey"
Cohesion: 0.04
Nodes (80): storedReason(), dismissalLapse(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+72 more)

### Community 113 - "LessonsPanel.tsx"
Cohesion: 0.14
Nodes (25): OfficeProposal, RetrospectiveRecord, WeeklyRollup, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act() (+17 more)

### Community 114 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 115 - "MaintenanceRun"
Cohesion: 0.19
Nodes (16): CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS (+8 more)

### Community 119 - "pr-observation-shape.ts"
Cohesion: 0.20
Nodes (20): withGitHubOperation(), githubPRDescription(), closingDirectives(), enumValue(), fail(), graphqlPR(), mapped(), member() (+12 more)

### Community 120 - "maintenance/maintenance.ts"
Cohesion: 0.13
Nodes (21): captureMaintenanceStep(), sourceFindings, sourceReview(), candidateOwner(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger() (+13 more)

### Community 121 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.10
Nodes (21): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+13 more)

### Community 123 - "deploy-command.ts"
Cohesion: 0.09
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+36 more)

### Community 124 - "refresh-issue-state.cjs"
Cohesion: 0.16
Nodes (15): fs, main(), parse(), path, atomicWrite(), { execFileSync }, fs, issueRefs() (+7 more)

### Community 125 - "useLiveTiming.ts"
Cohesion: 0.19
Nodes (16): LiveAgentTask(), Props, RunningTask(), text(), lastWall, sample(), subscribe(), subscribers (+8 more)

### Community 126 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 127 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 128 - "shared.ts"
Cohesion: 0.08
Nodes (38): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), jiraQueueProgress(), nextStage(), Admission (+30 more)

### Community 129 - "release-verification.mjs"
Cohesion: 0.30
Nodes (13): digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), verifiedPin(), ancestry(), checkRunnerRoot(), isInstalledLauncher() (+5 more)

### Community 130 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 131 - "runner-report.ts"
Cohesion: 0.08
Nodes (31): Digest, Evidence, failureDigest(), FailureReceipt, haltCondition(), HaltReport, LINE_LIMIT, RUNNER_PROJECT (+23 more)

### Community 132 - "ref_node_path"
Cohesion: 0.05
Nodes (83): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), Candidate, recordedPush(), readRejection() (+75 more)

### Community 133 - "office-client.ts"
Cohesion: 0.10
Nodes (24): FailureAnswer, HaltAnswer, bodyWithin(), bounded(), Envelope, HealthReading, IncidentRow, ObservationSkipped (+16 more)

### Community 134 - "ref_node_sqlite"
Cohesion: 0.12
Nodes (17): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+9 more)

### Community 135 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (26): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+18 more)

### Community 136 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (31): MISSING_SAVED_PLAN, savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), LessonSelection, selectLessons(), catalogLine() (+23 more)

### Community 137 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 138 - "github-workflows.ts"
Cohesion: 0.15
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 139 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+41 more)

### Community 140 - "marker-correction.ts"
Cohesion: 0.08
Nodes (49): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+41 more)

### Community 141 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+19 more)

### Community 142 - "backup-stores.ts"
Cohesion: 0.28
Nodes (10): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+2 more)

### Community 144 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 145 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 146 - "refusal-capture.ts"
Cohesion: 0.30
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 147 - "run-accounting.ts"
Cohesion: 0.06
Nodes (59): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), add(), CodexRequest, CodexRollout, CodexTokens (+51 more)

### Community 148 - "ref_node_crypto"
Cohesion: 0.05
Nodes (61): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+53 more)

### Community 149 - "post-conflict-preparation.ts"
Cohesion: 0.09
Nodes (52): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+44 more)

### Community 150 - "carried-checks.ts"
Cohesion: 0.17
Nodes (21): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+13 more)

### Community 151 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 152 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (17): BARE_CREDENTIAL, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted() (+9 more)

### Community 153 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 154 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (20): deliverySource(), maintenancePolicies(), captureGitHubFailures(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+12 more)

### Community 155 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 156 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 157 - "worker-result.ts"
Cohesion: 0.12
Nodes (30): committedNotePage(), digest(), recordAcceptedKnowledge(), sameSubject(), acceptedCheckpointResult(), knowledgeCitation(), lessonCitation(), knowledgeCitationGuidance (+22 more)

### Community 158 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 160 - "holdReason"
Cohesion: 0.06
Nodes (61): ownershipReadHistory(), ATTEMPT_DELAYS_MS, nextAttemptAt(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, releaseFunds(), StoppedWriter (+53 more)

### Community 161 - "push-destination.ts"
Cohesion: 0.42
Nodes (8): assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 162 - "delivery-repairs.ts"
Cohesion: 0.08
Nodes (49): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+41 more)

### Community 163 - "return-marked-candidate.ts"
Cohesion: 0.17
Nodes (22): StageContext, classifyMarkedCommits(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, CorrectionAcceptance (+14 more)

### Community 164 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 165 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 166 - "launcher-state.mjs"
Cohesion: 0.24
Nodes (22): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+14 more)

### Community 167 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (22): Classification, ClassifyInput, WalkedCommit, Change, commitChanges(), Impact, Inventories, namedEntries() (+14 more)

### Community 168 - "ref_node_url"
Cohesion: 0.12
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 169 - "timed-statements.ts"
Cohesion: 0.23
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 170 - "spawn-command.ts"
Cohesion: 0.12
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 171 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (38): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+30 more)

### Community 172 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 174 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (24): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+16 more)

### Community 175 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 176 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 177 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 178 - "checkpoint-retry.ts"
Cohesion: 0.46
Nodes (6): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation()

### Community 179 - "GitHubDelivery"
Cohesion: 0.08
Nodes (28): observePrerequisites(), GitHubDelivery, stopReason(), adoptCandidate(), reported, Scope, Assessment, bindDiscoveryResume() (+20 more)

### Community 180 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (34): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+26 more)

### Community 182 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 184 - "extraction.ts"
Cohesion: 0.40
Nodes (4): createExtractor(), extractDocument, Extraction, Extractor

### Community 185 - "original-git.ts"
Cohesion: 0.21
Nodes (22): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+14 more)

### Community 186 - "time-ledger.ts"
Cohesion: 0.20
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 187 - "digest"
Cohesion: 0.08
Nodes (75): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+67 more)

### Community 188 - "deploy.ts"
Cohesion: 0.13
Nodes (39): abandon(), advance(), controllerOf(), deploy(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append() (+31 more)

### Community 189 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 190 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 191 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 192 - "run.ts"
Cohesion: 0.12
Nodes (23): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix() (+15 more)

### Community 193 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 194 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 195 - "harness-parked-card.ts"
Cohesion: 0.80
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 196 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 197 - "weekly-rollup.ts"
Cohesion: 0.15
Nodes (21): deliveryMetrics(), median(), learningMetrics(), RollupResult, RollupResultSchema, findSubject(), jobSubject(), harperFolder() (+13 more)

### Community 198 - "accessibility-sources.ts"
Cohesion: 0.27
Nodes (16): accessibilitySources(), actionable(), closingPull(), Finding, handoffIssue(), issueLines(), issueSource(), observation (+8 more)

### Community 199 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 200 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 201 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 202 - "GitHubOperations"
Cohesion: 0.38
Nodes (5): GitHubOperations, writerRefused(), writerSuccessor(), closeNativeRefresh(), fingerprint()

### Community 203 - "operationPaths"
Cohesion: 0.17
Nodes (15): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+7 more)

### Community 204 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 205 - "lesson-selection.ts"
Cohesion: 0.13
Nodes (19): assignedToJoe(), fileLessonIssue(), lessonIssueBody(), lessonIssueMarker(), tryReadyLessonIssue(), Wait, INSTALLED, installedLesson() (+11 more)

### Community 206 - "indeterminate"
Cohesion: 0.17
Nodes (22): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+14 more)

### Community 208 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 211 - "derive_material"
Cohesion: 0.40
Nodes (3): _covers(), derive_material(), _pem()

### Community 214 - "credential-spans.ts"
Cohesion: 0.05
Nodes (71): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+63 more)

### Community 216 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "goal-reporting.ts"
Cohesion: 0.19
Nodes (19): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+11 more)

### Community 226 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 227 - "wait-idle.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 229 - "project-graphql.ts"
Cohesion: 0.07
Nodes (72): effectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane(), resolveLane() (+64 more)

### Community 230 - "ITFollowUps.tsx"
Cohesion: 0.30
Nodes (9): itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), followUpStatus(), outstandingFollowUps() (+1 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1634 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `agents.ts`, `.transaction`, `.getEffect`, `artifact`, `bot-redo/request.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `record-trigger.ts`, `.emit`, `TicketJob`, `delivery-retry.ts`, `jira-time.ts`, `http/commands.ts`, `Ticket`, `assertDeliveryMayMutate`, `IncidentLedger`, `entry.ts`, `closeout-recovery.ts`, `publish-pr.ts`, `time-scope.ts`, `jiraBinding`, `offices.ts`, `assignment-poll.ts`, `retry-entry.ts`, `write-boundary.ts`, `index.ts`, `store.ts`, `telemetry.ts`, `judge-resumes.ts`, `conversations/slack.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `resume-arrivals.ts`, `sanitize`, `projects.ts`, `project-bindings.ts`, `assignments.ts`, `session-bridge.ts`, `alert-issue.ts`, `it-specialist.ts`, `EffectIntent`, `slack-mapping.ts`, `blocker-followups.ts`, `controller-runtime.ts`, `readable-jira-comment.ts`, `pr-observation-graphql.ts`, `OfficeSnapshot`, `subjectKey`, `maintenance/maintenance.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `shared.ts`, `ref_node_path`, `ref_node_sqlite`, `goal-reviews.ts`, `worker-runtime.ts`, `github-workflows.ts`, `scheduled-work.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `run-accounting.ts`, `ref_node_crypto`, `post-conflict-preparation.ts`, `coordination-pump.ts`, `worker-result.ts`, `jira-attempts.ts`, `holdReason`, `delivery-repairs.ts`, `return-marked-candidate.ts`, `continue-access-only-plan.ts`, `release-marker-stop.ts`, `owner-merged-stopped.ts`, `checkpoint-retry.ts`, `GitHubDelivery`, `sign-in-unpark.ts`, `time-ledger.ts`, `digest`, `superseded-wiki-pr.ts`, `run.ts`, `weekly-rollup.ts`, `accessibility-sources.ts`, `lesson-selection.ts`, `indeterminate`, `goal-reporting.ts`, `project-graphql.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `run-model.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03703248031496063 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `shared.ts`, `ref_node_path`, `cx`, `scheduled-work.ts`, `artifact`, `marker-correction.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `record-trigger.ts`, `.emit`, `post-conflict-preparation.ts`, `delivery-retry.ts`, `Ticket`, `assertDeliveryMayMutate`, `holdReason`, `delivery-repairs.ts`, `return-marked-candidate.ts`, `release-marker-stop.ts`, `publish-pr.ts`, `closeout-recovery.ts`, `github-check-selection.ts`, `owner-merged-stopped.ts`, `assignment-poll.ts`, `retry-entry.ts`, `GitHubDelivery`, `write-boundary.ts`, `outbox.ts`, `sign-in-unpark.ts`, `digest`, `superseded-wiki-pr.ts`, `reconcileGitHubWrite`, `harness-parked-card.ts`, `resume-arrivals.ts`, `projects.ts`, `alert-issue.ts`, `Store`, `it-specialist.ts`, `stopped-record.ts`, `goal-reporting.ts`, `call-scope.ts`, `project-graphql.ts`, `OfficeSnapshot`, `App.tsx`, `MaintenanceRun`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Refused` be split into smaller, more focused modules?**
  _Cohesion score 0.06289308176100629 - nodes in this community are weakly interconnected._
- **Why does `StateParts` connect `ref_node_sqlite` to `timed-statements.ts`, `Store`, `store.ts`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **Should `agents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06453634085213032 - nodes in this community are weakly interconnected._