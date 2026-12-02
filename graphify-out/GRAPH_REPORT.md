# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1684 files · ~791,306 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10056 nodes · 43030 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1336 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a07788b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Outbox.tsx
- source-review-evidence.ts
- continue-ownership-read.ts
- cost-ledger.ts
- superseded-wiki-pr.ts
- sign-in-unpark.ts
- cx
- ref_node_crypto
- launcher-run.ts
- run-directories.ts
- outbox.ts
- build-image.ts
- decide-review.ts
- constellation-runtime.ts
- reader-layout.ts
- activeEffectId
- index.tsx
- runner-root.ts
- ticket-stage-runner.ts
- digest
- work.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- pass.ts
- assignment-poll.ts
- run-model.ts
- artifact
- overseer-launch.mjs
- OfficeSnapshot
- vendor-handoff.ts
- stopped-record.ts
- incidents/routes.ts
- OfficeScene.tsx
- jiraBinding
- MapView.tsx
- Ticket
- time-scope.ts
- sandbox-qualification.ts
- trial-comment.ts
- scheduler.ts
- deploy.ts
- command
- poll-timings.ts
- budget-ledger.ts
- slack-mapping.ts
- blocker-followups.ts
- CommandFailure
- refusal-capture.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- telemetry.ts
- brain-maintenance.ts
- OfficeProject
- SourceScanArchive
- run-accounting.ts
- launch.mjs
- Refused
- validate-stage.ts
- source_document.py
- EffectIntent
- features.ts
- bare-value.ts
- contracts/stale-state.ts
- PeoplePanel.tsx
- sanitize
- write-boundary.ts
- agents.ts
- verifyRepairCandidate
- record-runner-failure.ts
- incidents.ts
- guest-identity.ts
- time-readback.ts
- workKey
- ref_zod
- office-client.ts
- entry.ts
- TicketJob
- recovery/stopped-base-update.ts
- source-scan-archive.ts
- record-trigger.ts
- cases.ts
- intake/admission.ts
- features/commands.ts
- jira-time.ts
- outbox.ts
- refresh-issue-state.cjs
- deploy-plan.ts
- link-draft-issue.ts
- credential-spans.ts
- json-layers.ts
- backup-stores.ts
- security.ts
- apk-package.ts
- builder-recipe.ts
- builder_init.py
- process.ts
- engine.ts
- it-specialist.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- service-health.ts
- provider-files.ts
- call-scope.ts
- Offices
- repoRoot
- goal-reviews.ts
- ref_node_url
- checkpoint-completion.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- reader-profiles.ts
- session-context-client.ts
- indeterminate
- scheduled-work.ts
- ref_node_child_process
- investigations/ledger.ts
- LaunchDescription.swift
- propose-improvements.ts
- knowledge.ts
- install-overseer.mjs
- connectWith
- continueAccessOnlyPlan
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- .emit
- dependency-bots/adopt.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- move-aside.ts
- qa/assignment.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- quotedSpans
- plans.cjs
- restoreInPlace
- process-group.mjs
- refresh-issue-state.cjs
- nonStringSpans
- run.ts
- weekly-rollup.ts
- .getEffect
- owned-artifact.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- record-quota-writer-settings.ts
- qa-plan-retry.ts
- assignments.ts
- kernel-image.ts
- ticket-evidence.ts
- packet-image.ts
- release-marker-stop.ts
- tracking-issue.ts
- redact-evidence.ts
- Refused
- shared.ts
- fault
- hashlib
- push-destination.ts
- reader_result.py
- reconcile-merges.cjs
- holdReason
- session-coverage.ts
- pilot-delivery.ts
- accessibility-sources.ts
- retire.ts
- triage.ts
- metadata-park-words.ts
- inventoryFault
- resume-arrivals.ts
- implementation-recovery.ts
- launcher-state.mjs
- coordination.ts
- capture-session-clone.py
- Foundation
- diagnostic-snapshot.ts
- image-scan.ts
- DeviceSlice
- cpio_newc
- store/effects.ts
- fact-bounds.ts
- MachineConfiguration.swift
- common.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- check-job-agreement.ts
- resume-control.ts
- LessonsPanel.tsx
- session-snapshot-cleanup.ts
- pre-push-boundary.ts
- routing.js
- cpio-newc.ts
- claude-session-inventory.ts
- slack-supersession.ts
- bound-writer.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- telemetry/report.ts
- command-registry.ts
- qa-case-attestation.ts
- MaintenanceRun
- deploy-command.ts
- salvage-worktree.ts
- helper.mjs
- useOfficePreferences.ts
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 603 edges
2. `TicketJob` - 354 edges
3. `digest()` - 281 edges
4. `GitHubDelivery` - 192 edges
5. `command()` - 178 edges
6. `holdReason()` - 165 edges
7. `currentAssignment()` - 165 edges
8. `artifact()` - 141 edges
9. `StageResult` - 135 edges
10. `OfficeSnapshot` - 126 edges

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

## Communities (217 total, 9 thin omitted)

### Community 0 - "Outbox.tsx"
Cohesion: 0.08
Nodes (31): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+23 more)

### Community 1 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (53): IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, checkedScope, compareSource() (+45 more)

### Community 2 - "continue-ownership-read.ts"
Cohesion: 0.19
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (40): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+32 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.09
Nodes (57): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+49 more)

### Community 5 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (54): parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA() (+46 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (96): Outbox(), FeatureList(), blockedSummary(), ServiceHealthPanel(), followUp(), labels, ServiceHealthRow(), BlockerFollowups() (+88 more)

### Community 7 - "ref_node_crypto"
Cohesion: 0.09
Nodes (35): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+27 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (68): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+60 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.10
Nodes (47): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+39 more)

### Community 10 - "outbox.ts"
Cohesion: 0.11
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+37 more)

### Community 11 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 12 - "decide-review.ts"
Cohesion: 0.06
Nodes (87): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), handsOff(), DECISION_KINDS (+79 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (37): ATMOSPHERE, mapAtmosphere(), Particle, system(), unit(), CameraPose, flightPose(), cameraTarget() (+29 more)

### Community 14 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 15 - "activeEffectId"
Cohesion: 0.08
Nodes (70): recheckBasePreflight(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), initialManualStart(), Lane, MOVABLE (+62 more)

### Community 16 - "index.tsx"
Cohesion: 0.05
Nodes (99): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+91 more)

### Community 17 - "runner-root.ts"
Cohesion: 0.06
Nodes (76): guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, LOOPBACK, officeUrl() (+68 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (52): candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+44 more)

### Community 19 - "digest"
Cohesion: 0.06
Nodes (95): Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision(), readDescriptionHistory() (+87 more)

### Community 20 - "work.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+46 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.12
Nodes (56): WRITER_STAGES, dependencyEligibility(), localProof(), admissible(), cachedConflict(), OWN_RECONCILIATION, STOPPED, canonical() (+48 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (65): observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), merge(), REBASE, rebaseArgs() (+57 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (64): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, admittedOwners(), matchingOwner(), advanceMetadataPark() (+56 more)

### Community 24 - "pass.ts"
Cohesion: 0.09
Nodes (46): FailureEvent, failureLine(), RunnerLimits, appendFailureLine(), JournalRefused, JournalView, readFailures(), syncPath() (+38 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (51): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED (+43 more)

### Community 26 - "run-model.ts"
Cohesion: 0.04
Nodes (113): LedgerOptions, AttributedFailure, InvocationResult, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+105 more)

### Community 27 - "artifact"
Cohesion: 0.03
Nodes (174): ownershipReadHistory(), currentBoundWorker(), acceptStageResult(), closeoutReceipt(), quotaWriterReview(), revalidateWriterAdoption(), assertMappedCheckout(), mergeAuthorized() (+166 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (50): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, FeatureWorkspaceProps, SnapshotAcceptance, tourStages (+42 more)

### Community 30 - "vendor-handoff.ts"
Cohesion: 0.19
Nodes (15): closingPull(), assignProducedIssue(), ProducedIssue, candidateOwner(), SETTLED, normalized(), text, vendorFinding (+7 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+53 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+42 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.09
Nodes (59): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+51 more)

### Community 35 - "MapView.tsx"
Cohesion: 0.06
Nodes (62): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline() (+54 more)

### Community 36 - "Ticket"
Cohesion: 0.05
Nodes (72): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, intakeMembership() (+64 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (107): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput() (+99 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.07
Nodes (64): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+56 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+5 more)

### Community 41 - "deploy.ts"
Cohesion: 0.10
Nodes (50): DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings (+42 more)

### Community 42 - "command"
Cohesion: 0.13
Nodes (29): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+21 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.16
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 45 - "slack-mapping.ts"
Cohesion: 0.16
Nodes (25): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+17 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 47 - "CommandFailure"
Cohesion: 0.12
Nodes (16): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+8 more)

### Community 48 - "refusal-capture.ts"
Cohesion: 0.17
Nodes (10): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, QuotaGovernor, Resource, CapturedFailure, captureGitHubFailures() (+2 more)

### Community 49 - "App.tsx"
Cohesion: 0.05
Nodes (65): createConversationDrafts(), BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION, CONNECTION_DOT (+57 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (38): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+30 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.06
Nodes (40): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+32 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 54 - "telemetry.ts"
Cohesion: 0.11
Nodes (24): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+16 more)

### Community 55 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 56 - "OfficeProject"
Cohesion: 0.07
Nodes (50): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+42 more)

### Community 57 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 58 - "run-accounting.ts"
Cohesion: 0.09
Nodes (39): attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, codexHome(), createdAt() (+31 more)

### Community 59 - "launch.mjs"
Cohesion: 0.16
Nodes (20): LOOPBACK, officeOrigin(), passDeadline(), DEFAULT_LAUNCHER_FILE, HERE, launch(), emptyState(), readState() (+12 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 61 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 62 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 63 - "EffectIntent"
Cohesion: 0.09
Nodes (21): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+13 more)

### Community 64 - "features.ts"
Cohesion: 0.08
Nodes (41): FeaturePlanningBindings, assertQuestionVisibility(), normalizeRound(), pendingQuestions(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff (+33 more)

### Community 65 - "bare-value.ts"
Cohesion: 0.21
Nodes (17): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+9 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.04
Nodes (65): ConversationRetry, matchingRetry(), reconcileConversation(), storedReason(), retainedSubjectKeys(), sourceHidden(), message(), recordKeys() (+57 more)

### Community 67 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 68 - "sanitize"
Cohesion: 0.06
Nodes (55): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+47 more)

### Community 69 - "write-boundary.ts"
Cohesion: 0.04
Nodes (96): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig (+88 more)

### Community 70 - "agents.ts"
Cohesion: 0.03
Nodes (103): implementationWorkerContext(), stageInstructions, RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE, continuationPrompt(), MAX_CONTINUATIONS (+95 more)

### Community 71 - "verifyRepairCandidate"
Cohesion: 0.06
Nodes (113): DraftAdmission, ref(), unsettledFor(), activeRetry(), deliveryAdmission(), ClassifyInput, forwardUpdate(), hasForwardReceipt() (+105 more)

### Community 72 - "record-runner-failure.ts"
Cohesion: 0.08
Nodes (36): incidentNotices(), NOTICE_KINDS, STATUS, classify(), isRestoration(), KEY, newer(), record() (+28 more)

### Community 73 - "incidents.ts"
Cohesion: 0.07
Nodes (61): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+53 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "time-readback.ts"
Cohesion: 0.17
Nodes (13): JiraAttempt, JiraWorklogExpected, hoursReadbackPending(), Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified() (+5 more)

### Community 76 - "workKey"
Cohesion: 0.07
Nodes (47): initialBacklog(), recordCandidateCleanup(), maintenanceCandidate(), removeAdoptedClone(), CandidateRemoval, Execute, notOwned(), removeCandidate() (+39 more)

### Community 77 - "ref_zod"
Cohesion: 0.05
Nodes (68): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot (+60 more)

### Community 78 - "office-client.ts"
Cohesion: 0.05
Nodes (52): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), RUNNER_DEFAULTS, forwardFailures(), forwardIntent(), ForwardSummary (+44 more)

### Community 79 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 80 - "TicketJob"
Cohesion: 0.03
Nodes (208): containedFile(), exhaustBasePreflight(), writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), harnessCloseout(), PASSING (+200 more)

### Community 81 - "recovery/stopped-base-update.ts"
Cohesion: 0.13
Nodes (26): AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader, CoverageRow, Hash, JSON_WEB_TOKEN, Kind (+18 more)

### Community 82 - "source-scan-archive.ts"
Cohesion: 0.15
Nodes (15): captureRecipient(), maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, archiveBinding (+7 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.07
Nodes (53): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+45 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "intake/admission.ts"
Cohesion: 0.10
Nodes (46): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+38 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.22
Nodes (19): commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, applyHarnessAction(), HarnessActionInput, harnessQuestion() (+11 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.10
Nodes (46): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+38 more)

### Community 88 - "outbox.ts"
Cohesion: 0.09
Nodes (31): ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem (+23 more)

### Community 89 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+39 more)

### Community 91 - "link-draft-issue.ts"
Cohesion: 0.25
Nodes (11): NOT_AT_TARGET, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), saved(), validCardRead(), assertDraftClaimHistory(), linkDraftIssue() (+3 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+25 more)

### Community 93 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 95 - "security.ts"
Cohesion: 0.04
Nodes (81): attemptKnowledge(), implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), isNotice(), readNotices(), close() (+73 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords() (+22 more)

### Community 97 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, ApkKey (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 99 - "process.ts"
Cohesion: 0.06
Nodes (62): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+54 more)

### Community 100 - "engine.ts"
Cohesion: 0.07
Nodes (9): AzureMonitor, enableNightly(), noQuotaHold, ResumeProject, drainMaintenance(), reconcileMaintenance(), requestMaintenance(), officeCapacity() (+1 more)

### Community 101 - "it-specialist.ts"
Cohesion: 0.31
Nodes (9): replacedReadback(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery(), delays, recoverAttempt(), NO_RECORD (+1 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (25): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+17 more)

### Community 105 - "service-health.ts"
Cohesion: 0.09
Nodes (25): ITSpecialist, ownAzureCheck(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers (+17 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.04
Nodes (75): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+67 more)

### Community 108 - "Offices"
Cohesion: 0.13
Nodes (4): QuestionNotifications, queueImprovements(), InFlightOperations, Offices

### Community 109 - "repoRoot"
Cohesion: 0.15
Nodes (17): main(), parse(), fs, main(), parse(), path, atomicWrite(), repoRoot() (+9 more)

### Community 110 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (23): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+15 more)

### Community 111 - "ref_node_url"
Cohesion: 0.10
Nodes (18): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+10 more)

### Community 112 - "checkpoint-completion.ts"
Cohesion: 0.22
Nodes (10): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown() (+2 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): service, claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 116 - "reader-profiles.ts"
Cohesion: 0.15
Nodes (20): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CLAUDE_EFFORTS, CLAUDE_TOOLS (+12 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.14
Nodes (15): readTranscript, readRollout, LiveSession, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+7 more)

### Community 118 - "indeterminate"
Cohesion: 0.07
Nodes (66): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+58 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): freshOwnershipRead(), conversationResolved(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+34 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 121 - "investigations/ledger.ts"
Cohesion: 0.18
Nodes (19): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution() (+11 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "propose-improvements.ts"
Cohesion: 0.38
Nodes (8): distinct(), identity(), improvementIncident(), improvementIncidentKey(), IMPROVEMENT_POLICY, improvementDigest(), ImprovementProposal, proposeImprovements()

### Community 124 - "knowledge.ts"
Cohesion: 0.04
Nodes (61): normalizeStatement(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection (+53 more)

### Community 125 - "install-overseer.mjs"
Cohesion: 0.18
Nodes (26): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+18 more)

### Community 126 - "connectWith"
Cohesion: 0.44
Nodes (4): connectWith(), data(), envelope(), JiraWorklogs

### Community 127 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.19
Nodes (20): withGitHubOperation(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped(), member() (+12 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+30 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - ".emit"
Cohesion: 0.09
Nodes (40): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices() (+32 more)

### Community 132 - "dependency-bots/adopt.ts"
Cohesion: 0.08
Nodes (42): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), closesIssue(), linkPR(), DependabotPR, dependabotPR() (+34 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "move-aside.ts"
Cohesion: 0.31
Nodes (7): interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), removeOwned()

### Community 137 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (20): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+12 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "quotedSpans"
Cohesion: 0.33
Nodes (6): apostropheEnd(), LABEL_BEFORE, labelBefore(), quotedEnd(), quotedSpans(), unresolvedAt()

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 142 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 143 - "process-group.mjs"
Cohesion: 0.26
Nodes (22): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), attemptRecord(), completeRecord() (+14 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (33): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+25 more)

### Community 145 - "nonStringSpans"
Cohesion: 0.40
Nodes (5): NAME, nameEnd(), NON_STRING_KEY, nonStringSpans(), quoteAt()

### Community 146 - "run.ts"
Cohesion: 0.22
Nodes (13): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, OFFICE_FIX_PROMPT, OfficeFixResult, validateOfficeFix(), investigationReady(), InvestigationOptions, InvestigationReport (+5 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.19
Nodes (18): learningMetrics(), BRAIN_SCOPE, RollupResult, RollupResultSchema, harperFolder(), RETROSPECTIVE_TIMEOUT, retryDelay(), lastFriday() (+10 more)

### Community 148 - ".getEffect"
Cohesion: 0.10
Nodes (28): diagnosticProof(), recoverDiscovery(), scopeNote(), officeMergeProvenance(), publishFeature(), GitHubOperations, operatorRollbackCredential(), executeGitHubWrite() (+20 more)

### Community 149 - "owned-artifact.ts"
Cohesion: 0.17
Nodes (17): read(), investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), requeueInvestigationEvidence() (+9 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.08
Nodes (30): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+22 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "record-quota-writer-settings.ts"
Cohesion: 0.18
Nodes (12): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, recordQuotaWriterSettings(), completionAccounting() (+4 more)

### Community 155 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (53): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+45 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (33): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+25 more)

### Community 161 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 162 - "release-marker-stop.ts"
Cohesion: 0.09
Nodes (35): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), attachCheckout(), interruptCorrectionAtStartup() (+27 more)

### Community 163 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (50): AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue() (+42 more)

### Community 164 - "redact-evidence.ts"
Cohesion: 0.23
Nodes (11): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+3 more)

### Community 166 - "Refused"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 167 - "shared.ts"
Cohesion: 0.03
Nodes (133): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+125 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 170 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 171 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "holdReason"
Cohesion: 0.04
Nodes (100): consumeQAPlanRetry(), continueUnsealedQA(), entry(), basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim() (+92 more)

### Community 174 - "session-coverage.ts"
Cohesion: 0.31
Nodes (7): DesktopSessions, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (41): continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), approvedDelivery() (+33 more)

### Community 176 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (38): accessibilitySources(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+30 more)

### Community 178 - "retire.ts"
Cohesion: 0.18
Nodes (17): quotaEffects(), readQuotaEffects(), openPullInventory(), originalBoardWrite(), settleOriginalBoard(), dashboardSubject(), retirementAction, inspectDashboard() (+9 more)

### Community 179 - "triage.ts"
Cohesion: 0.03
Nodes (106): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+98 more)

### Community 180 - "metadata-park-words.ts"
Cohesion: 0.22
Nodes (15): OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field(), FIELDS (+7 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (70): eventId(), PacketInput, invalidateHousekeeping(), observeWithHousekeeping(), absent(), IncidentChange, IncidentLedger, isOpen() (+62 more)

### Community 183 - "implementation-recovery.ts"
Cohesion: 0.05
Nodes (78): pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, checkReleaseMarkers() (+70 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (20): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+12 more)

### Community 187 - "coordination.ts"
Cohesion: 0.06
Nodes (31): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+23 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 192 - "diagnostic-snapshot.ts"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+16 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "store/effects.ts"
Cohesion: 0.11
Nodes (22): comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema, interruptAdoptions(), legacy() (+14 more)

### Community 197 - "fact-bounds.ts"
Cohesion: 0.28
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 199 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 205 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 206 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 207 - "LessonsPanel.tsx"
Cohesion: 0.11
Nodes (32): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act(), readStatus(), evidenceText(), field() (+24 more)

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 213 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "bound-writer.ts"
Cohesion: 0.13
Nodes (30): nextAttemptAt(), readQuotaCandidate(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+22 more)

### Community 221 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 223 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 226 - "MaintenanceRun"
Cohesion: 0.15
Nodes (20): CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+12 more)

### Community 231 - "deploy-command.ts"
Cohesion: 0.08
Nodes (55): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+47 more)

### Community 233 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 235 - "helper.mjs"
Cohesion: 0.60
Nodes (5): isObject(), alone(), helperMain(), send(), tail()

### Community 236 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1753 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `source-review-evidence.ts`, `continue-ownership-read.ts`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `ref_node_crypto`, `outbox.ts`, `decide-review.ts`, `activeEffectId`, `ticket-stage-runner.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `assignment-poll.ts`, `artifact`, `OfficeSnapshot`, `vendor-handoff.ts`, `stopped-record.ts`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `deploy.ts`, `command`, `slack-mapping.ts`, `blocker-followups.ts`, `CommandFailure`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `brain-maintenance.ts`, `OfficeProject`, `run-accounting.ts`, `validate-stage.ts`, `EffectIntent`, `features.ts`, `contracts/stale-state.ts`, `sanitize`, `write-boundary.ts`, `agents.ts`, `verifyRepairCandidate`, `incidents.ts`, `time-readback.ts`, `workKey`, `TicketJob`, `recovery/stopped-base-update.ts`, `record-trigger.ts`, `intake/admission.ts`, `features/commands.ts`, `jira-time.ts`, `link-draft-issue.ts`, `security.ts`, `process.ts`, `engine.ts`, `pr-observation-graphql.ts`, `call-scope.ts`, `Offices`, `goal-reviews.ts`, `checkpoint-completion.ts`, `session-bridge.ts`, `indeterminate`, `scheduled-work.ts`, `investigations/ledger.ts`, `propose-improvements.ts`, `knowledge.ts`, `.emit`, `dependency-bots/adopt.ts`, `controller-runtime.ts`, `run.ts`, `weekly-rollup.ts`, `.getEffect`, `owned-artifact.ts`, `state-parts.ts`, `record-quota-writer-settings.ts`, `assignments.ts`, `ticket-evidence.ts`, `release-marker-stop.ts`, `tracking-issue.ts`, `holdReason`, `pilot-delivery.ts`, `accessibility-sources.ts`, `retire.ts`, `resume-arrivals.ts`, `implementation-recovery.ts`, `coordination.ts`, `diagnostic-snapshot.ts`, `store/effects.ts`, `bound-writer.ts`, `MaintenanceRun`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `Outbox.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0797979797979798 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `Outbox.tsx`, `TelemetryPanel.tsx`, `harness-baseline.ts`, `cx`, `ref_node_crypto`, `decide-review.ts`, `index.tsx`, `work.ts`, `ref_node_crypto`, `state-parts.ts`, `assignment-poll.ts`, `artifact`, `vendor-handoff.ts`, `stopped-record.ts`, `OfficeScene.tsx`, `MapView.tsx`, `shared.ts`, `slack-mapping.ts`, `pilot-delivery.ts`, `App.tsx`, `resume-arrivals.ts`, `OfficeProject`, `diagnostic-snapshot.ts`, `PeoplePanel.tsx`, `store/effects.ts`, `sanitize`, `incidents.ts`, `LessonsPanel.tsx`, `record-trigger.ts`, `outbox.ts`, `security.ts`, `MaintenanceRun`, `it-specialist.ts`, `service-health.ts`, `useOfficePreferences.ts`, `goal-reviews.ts`, `investigations/ledger.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `source-review-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07985480943738657 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `superseded-wiki-pr.ts`, `dependency-bots/adopt.ts`, `sign-in-unpark.ts`, `cx`, `outbox.ts`, `decide-review.ts`, `activeEffectId`, `index.tsx`, `digest`, `.getEffect`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `assignment-poll.ts`, `artifact`, `OfficeSnapshot`, `stopped-record.ts`, `release-marker-stop.ts`, `tracking-issue.ts`, `shared.ts`, `trial-comment.ts`, `scheduler.ts`, `holdReason`, `pilot-delivery.ts`, `retire.ts`, `observe-github-merges.ts`, `implementation-recovery.ts`, `validate-stage.ts`, `store/effects.ts`, `write-boundary.ts`, `fact-bounds.ts`, `verifyRepairCandidate`, `workKey`, `recovery/stopped-base-update.ts`, `record-trigger.ts`, `intake/admission.ts`, `outbox.ts`, `bound-writer.ts`, `link-draft-issue.ts`, `MaintenanceRun`, `call-scope.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `cost-ledger.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10204081632653061 - nodes in this community are weakly interconnected._