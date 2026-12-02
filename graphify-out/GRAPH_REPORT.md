# Graph Report - the-office  (2026-12-02)

## Corpus Check
- 1684 files · ~790,508 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 10058 nodes · 43035 edges · 221 communities (211 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1335 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c4af3813`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Outbox.tsx
- source-review-evidence.ts
- .activeClaims
- cost-ledger.ts
- superseded-wiki-pr.ts
- sign-in-unpark.ts
- cx
- .transaction
- launcher-run.ts
- run-directories.ts
- outbox.ts
- build-image.ts
- writer-handoff.ts
- DrawerTopic.tsx
- reader-layout.ts
- activeEffectId
- index.tsx
- pass.ts
- ticket-stage-runner.ts
- digest
- work.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- sanitize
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
- unsent-draft/resume.ts
- poll-timings.ts
- budget-ledger.ts
- slack-mapping.ts
- blocker-followups.ts
- worker-runtime.ts
- delivery-ownership.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- Goals.tsx
- deploy-plan.ts
- sanitizeObject
- source-scan-archive.ts
- run-accounting.ts
- launch.mjs
- Refused
- verifyRepairCandidate
- source_document.py
- EffectIntent
- features.ts
- credential-spans.ts
- contracts/stale-state.ts
- Role
- conversations/conversations.ts
- office-authors.ts
- agents.ts
- publish-pr.ts
- json
- incidents.ts
- guest-identity.ts
- time-ledger.ts
- owner-merged-stopped.ts
- projects.ts
- office-client.ts
- entry.ts
- TicketJob
- contracts/overseer.ts
- accessibility-sources.ts
- record-trigger.ts
- cases.ts
- intake/admission.ts
- marker-correction-task.ts
- jira-time.ts
- outbox.ts
- refresh-issue-state.cjs
- release-manifest.ts
- corroborate.ts
- credential-patterns.ts
- bare-value.ts
- backup-stores.ts
- index.ts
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
- offices.ts
- repoRoot
- goal-reviews.ts
- ref_node_url
- retire-history.ts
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
- knowledge.ts
- lesson-selection.ts
- install-overseer.mjs
- connectWith
- release-verification.mjs
- pr-observation-shape.ts
- TelemetryPanel.tsx
- viewer.js
- http/commands.ts
- dependency-bots/adopt.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- remove-candidate.ts
- agreement.ts
- controller-runtime.ts
- build-guest-launcher.mjs
- useLiveTiming.ts
- plans.cjs
- release-marker-policy.ts
- process-group.mjs
- refresh-issue-state.cjs
- assess.ts
- run.ts
- weekly-rollup.ts
- .getEffect
- timed-statements.ts
- state-parts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- build-overseer-launcher.mjs
- qa-plan-retry.ts
- assignments.ts
- kernel-image.ts
- release-unpark.ts
- ticket-evidence.ts
- DeploymentFence
- packet-image.ts
- marker-correction.ts
- tracking-issue.ts
- security.ts
- second-opinion.ts
- Refused
- shared.ts
- fault
- hashlib
- push-credentials.ts
- reader_result.py
- reconcile-merges.cjs
- currentAssignment
- SessionBridge
- enrollment-gate.ts
- maintenance/maintenance.ts
- guest-verdict.ts
- GitHubDelivery
- triage.ts
- metadata-park-words.ts
- inventoryFault
- judge-resumes.ts
- original-git.ts
- launcher-state.mjs
- stages/stale-state.ts
- unsent-draft.ts
- coordination.ts
- cli.ts
- capture-session-clone.py
- Foundation
- ref_zod
- ITFollowUps.tsx
- image-scan.ts
- DeviceSlice
- cpio_newc
- conversations/slack.ts
- packed-consumer-pnpm.ts
- MachineConfiguration.swift
- common.cjs
- validate_pr_body.cjs
- extract-worker.mjs
- check-job-agreement.ts
- resume-control.ts
- session-snapshot-cleanup.ts
- pre-push-boundary.ts
- routing.js
- cpio-newc.ts
- claude-session-inventory.ts
- slack-supersession.ts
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
- useOfficePreferences.ts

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

## Communities (221 total, 10 thin omitted)

### Community 0 - "Outbox.tsx"
Cohesion: 0.06
Nodes (50): knowledgeOutbox(), ChatMarkdown(), Conversation(), ConversationDraft, LessonDecisionAction, lessonDecisionState(), readLessonDecision(), DAYS (+42 more)

### Community 1 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (61): assertActionableFinding(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, captureRecipient(), openSourceCapture() (+53 more)

### Community 2 - ".activeClaims"
Cohesion: 0.06
Nodes (55): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+47 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (23): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+15 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (50): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+42 more)

### Community 5 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (51): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+43 more)

### Community 6 - "cx"
Cohesion: 0.07
Nodes (107): PipelineChange, OfficeProposal, RetrospectiveRecord, WeeklyRollup, PipelineRun, PipelineStatus, PipelineWatch, FeatureList() (+99 more)

### Community 7 - ".transaction"
Cohesion: 0.08
Nodes (39): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+31 more)

### Community 8 - "launcher-run.ts"
Cohesion: 0.04
Nodes (69): attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS, LAUNCH_MARKER (+61 more)

### Community 9 - "run-directories.ts"
Cohesion: 0.06
Nodes (70): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+62 more)

### Community 10 - "outbox.ts"
Cohesion: 0.09
Nodes (55): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+47 more)

### Community 11 - "build-image.ts"
Cohesion: 0.08
Nodes (36): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+28 more)

### Community 12 - "writer-handoff.ts"
Cohesion: 0.07
Nodes (65): APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, compactSteps(), stopReason(), byteDigest() (+57 more)

### Community 13 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (57): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+49 more)

### Community 14 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 15 - "activeEffectId"
Cohesion: 0.09
Nodes (66): recheckBasePreflight(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+58 more)

### Community 16 - "index.tsx"
Cohesion: 0.07
Nodes (79): recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors, FeatureConversation() (+71 more)

### Community 17 - "pass.ts"
Cohesion: 0.04
Nodes (132): FailureEvent, failureLine(), readCeiling(), reconcile(), guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot() (+124 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (58): attemptKnowledge(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), scopeOutgrown() (+50 more)

### Community 19 - "digest"
Cohesion: 0.07
Nodes (80): runHarnessStage(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+72 more)

### Community 20 - "work.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.11
Nodes (67): dependencyEligibility(), localProof(), admissible(), OWN_RECONCILIATION, canonical(), assessResumes(), Standing, checkpointEligibility() (+59 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (70): MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs(), rebaseComment() (+62 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.08
Nodes (76): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner() (+68 more)

### Community 24 - "sanitize"
Cohesion: 0.09
Nodes (38): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead (+30 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (50): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+42 more)

### Community 26 - "run-model.ts"
Cohesion: 0.05
Nodes (89): LedgerOptions, AttributedFailure, claimText(), codexCanDispatch(), CodexEnvelope, codexGeneration(), CodexIdentity, CodexRefusal (+81 more)

### Community 27 - "artifact"
Cohesion: 0.03
Nodes (232): deliveryIntakeBlocker(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+224 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (46): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, FeatureWorkspaceProps, SnapshotAcceptance, tourStages (+38 more)

### Community 30 - "vendor-handoff.ts"
Cohesion: 0.23
Nodes (13): closingPull(), assignProducedIssue(), ProducedIssue, candidateOwner(), SETTLED, cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+5 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.08
Nodes (51): capabilityBlockedReviews(), latestReviews(), WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector (+43 more)

### Community 32 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (85): CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+77 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 34 - "jiraBinding"
Cohesion: 0.11
Nodes (52): resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE (+44 more)

### Community 35 - "MapView.tsx"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+55 more)

### Community 36 - "Ticket"
Cohesion: 0.09
Nodes (34): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+26 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 38 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (98): timeoutsValid(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, RunDirectories, within() (+90 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.07
Nodes (64): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+56 more)

### Community 40 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, systemClock, OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 41 - "deploy.ts"
Cohesion: 0.14
Nodes (37): abandon(), advance(), controllerOf(), DEPLOY_STEPS, DeployFacts, RollbackFacts, append(), assertNext() (+29 more)

### Community 42 - "unsent-draft/resume.ts"
Cohesion: 0.14
Nodes (43): unsettledFor(), hasForwardReceipt(), integratePublishedTarget(), packet, sha, pushAnchor(), sealedHistory(), sealedRefresh() (+35 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.05
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 45 - "slack-mapping.ts"
Cohesion: 0.19
Nodes (20): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext() (+12 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 47 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (86): savedStageCompletion(), currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), candidateWorkspaceEnvironment(), assessDeliveryAuthority(), requireDeliveryAuthority() (+78 more)

### Community 48 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 49 - "App.tsx"
Cohesion: 0.06
Nodes (58): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+50 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (65): read(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery() (+57 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (56): continueImplementation(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), approvedDelivery() (+48 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+26 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 54 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reportDate(), reviewStatus, goalKey() (+13 more)

### Community 55 - "deploy-plan.ts"
Cohesion: 0.27
Nodes (15): DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable() (+7 more)

### Community 56 - "sanitizeObject"
Cohesion: 0.08
Nodes (42): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+34 more)

### Community 57 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (15): CaptureRecipient, maximumSealedCapture, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, prepareSourceEvidence() (+7 more)

### Community 58 - "run-accounting.ts"
Cohesion: 0.05
Nodes (67): BoundedRead, done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome, recordRunEvidence(), CompletionReader (+59 more)

### Community 59 - "launch.mjs"
Cohesion: 0.21
Nodes (14): LOOPBACK, officeOrigin(), passDeadline(), isObject(), message(), alone(), helperMain(), send() (+6 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 61 - "verifyRepairCandidate"
Cohesion: 0.08
Nodes (47): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+39 more)

### Community 62 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 63 - "EffectIntent"
Cohesion: 0.07
Nodes (32): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription() (+24 more)

### Community 64 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessOption, FeatureOption (+31 more)

### Community 65 - "credential-spans.ts"
Cohesion: 0.12
Nodes (33): queryValue(), separatorEscapeAt(), apostropheEnd(), BARE, bareSpans(), credentialSpans(), genuineGap(), HEADER_VALUE (+25 more)

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.06
Nodes (32): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), owed(), STOPPED, Mapping (+24 more)

### Community 67 - "Role"
Cohesion: 0.10
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.04
Nodes (56): cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), Receipt, Settled, SETTLED_RECEIPT_NOTE (+48 more)

### Community 69 - "office-authors.ts"
Cohesion: 0.07
Nodes (59): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+51 more)

### Community 70 - "agents.ts"
Cohesion: 0.04
Nodes (85): implementationWorkerContext(), cecPrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA() (+77 more)

### Community 71 - "publish-pr.ts"
Cohesion: 0.14
Nodes (40): activeRetry(), createdContentSha256(), draftProvenanceRead(), harnessDraft(), assertExistingPublication(), ExistingPublicationConflict, pullRequestObservation(), remoteRefs() (+32 more)

### Community 72 - "json"
Cohesion: 0.07
Nodes (47): incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY, newer() (+39 more)

### Community 73 - "incidents.ts"
Cohesion: 0.06
Nodes (74): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint() (+66 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "time-ledger.ts"
Cohesion: 0.17
Nodes (17): numberField(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified() (+9 more)

### Community 76 - "owner-merged-stopped.ts"
Cohesion: 0.12
Nodes (26): notOwned(), namedRepairIds(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue() (+18 more)

### Community 77 - "projects.ts"
Cohesion: 0.05
Nodes (79): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), AUTO_ADOPT_BOTS (+71 more)

### Community 78 - "office-client.ts"
Cohesion: 0.05
Nodes (44): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), forwardFailures(), forwardIntent(), ForwardSummary, Standing (+36 more)

### Community 79 - "entry.ts"
Cohesion: 0.11
Nodes (23): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+15 more)

### Community 80 - "TicketJob"
Cohesion: 0.03
Nodes (189): applyIntakeObservation(), containedFile(), writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+181 more)

### Community 81 - "contracts/overseer.ts"
Cohesion: 0.09
Nodes (20): common, CorrectionCaseSchema, DispositionSchema, EventReferenceSchema, FalsePositive, FileReferenceSchema, HarnessDefect, hash (+12 more)

### Community 82 - "accessibility-sources.ts"
Cohesion: 0.20
Nodes (20): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+12 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.08
Nodes (44): pumpCTO(), saveGoals(), bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+36 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "intake/admission.ts"
Cohesion: 0.15
Nodes (32): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+24 more)

### Community 86 - "marker-correction-task.ts"
Cohesion: 0.18
Nodes (17): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), moveBranch(), assertCorrectionCheckout(), bindCorrectionClaim() (+9 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.07
Nodes (56): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+48 more)

### Community 88 - "outbox.ts"
Cohesion: 0.09
Nodes (29): metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox(), item(), syncOutbox(), OwnerStepItem, ownerStepItems() (+21 more)

### Community 89 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (14): advanceFence(), githubRefs(), key(), withoutFencedCode(), { execFileSync }, fs, issueRefs(), main() (+6 more)

### Community 90 - "release-manifest.ts"
Cohesion: 0.11
Nodes (35): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+27 more)

### Community 91 - "corroborate.ts"
Cohesion: 0.18
Nodes (18): resolveRange(), corroborate(), CorroborationOutcome, coverageFault(), evidenceFault(), fallback(), Included, maskedWait() (+10 more)

### Community 92 - "credential-patterns.ts"
Cohesion: 0.12
Nodes (15): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+7 more)

### Community 93 - "bare-value.ts"
Cohesion: 0.16
Nodes (18): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), SIMPLE, Unit (+10 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.09
Nodes (38): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+30 more)

### Community 95 - "index.ts"
Cohesion: 0.04
Nodes (63): implementationPreview(), implementationContinuationRoute(), closedReadonlyPlan(), Document, document(), entryExists(), inspectClosedQAPlan(), qaPlanRetryRoute() (+55 more)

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
Nodes (72): candidateBranchMoved(), approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder() (+64 more)

### Community 100 - "engine.ts"
Cohesion: 0.08
Nodes (15): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), enableNightly() (+7 more)

### Community 101 - "it-specialist.ts"
Cohesion: 0.23
Nodes (11): replacedReadback(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays (+3 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 104 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 105 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+17 more)

### Community 106 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.04
Nodes (74): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+66 more)

### Community 108 - "offices.ts"
Cohesion: 0.06
Nodes (23): servedOutbox(), QuestionNotifications, isNotice(), leadershipContext(), mirrorOfficeKnowledge(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+15 more)

### Community 109 - "repoRoot"
Cohesion: 0.15
Nodes (17): main(), parse(), fs, main(), parse(), path, atomicWrite(), repoRoot() (+9 more)

### Community 110 - "goal-reviews.ts"
Cohesion: 0.09
Nodes (35): timestamp, collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs() (+27 more)

### Community 111 - "ref_node_url"
Cohesion: 0.19
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), file, folder (+2 more)

### Community 112 - "retire-history.ts"
Cohesion: 0.18
Nodes (14): historyMapping, Kind, STOPPED, readHistoryScope(), checkHistoryRetirement(), enqueueHistoryRetirement(), historicalRecordDigest(), Intent (+6 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+19 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 118 - "indeterminate"
Cohesion: 0.13
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 119 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): freshOwnershipRead(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), waitingForCard() (+37 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 121 - "investigations/ledger.ts"
Cohesion: 0.17
Nodes (19): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), implementationReplacementResolution(), interruptedQARerunResolution(), investigationResolution() (+11 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "knowledge.ts"
Cohesion: 0.09
Nodes (36): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, mergeEvidence() (+28 more)

### Community 124 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (30): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+22 more)

### Community 125 - "install-overseer.mjs"
Cohesion: 0.23
Nodes (18): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+10 more)

### Community 126 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 127 - "release-verification.mjs"
Cohesion: 0.25
Nodes (16): launch(), digestOf(), entryOf(), localLoader(), PASS_ENTRY, releaseRevision(), verifiedPin(), ancestry() (+8 more)

### Community 128 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 129 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (19): TelemetryReport, githubStageLabels, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+11 more)

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "http/commands.ts"
Cohesion: 0.07
Nodes (48): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+40 more)

### Community 132 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (46): appendPage(), closingIssues(), publicationClosingQuery, publishedClosingIssues(), adoptDependabot(), closesIssue(), linkedBody(), linkPR() (+38 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (23): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+15 more)

### Community 137 - "agreement.ts"
Cohesion: 0.18
Nodes (15): Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file(), subject() (+7 more)

### Community 138 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (28): PROJECTS, withCECGoalEvidence(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+20 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 142 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 143 - "process-group.mjs"
Cohesion: 0.28
Nodes (21): dispatch(), reportedOutcome(), stopOrWait(), bounded(), MAX_PID, validPgid(), attemptRecord(), completeRecord() (+13 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.14
Nodes (33): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+25 more)

### Community 145 - "assess.ts"
Cohesion: 0.31
Nodes (9): adoptedQuotaWriter(), incompleteDeliveryWriters(), inspectRetainedCandidate(), Observation, packet, inspectRetainedEffects(), retainedEffects(), retainedEpisode() (+1 more)

### Community 146 - "run.ts"
Cohesion: 0.15
Nodes (20): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+12 more)

### Community 147 - "weekly-rollup.ts"
Cohesion: 0.14
Nodes (22): learningMetrics(), Kind, RetrospectiveResult, RollupResult, RollupResultSchema, Stage, harperFolder(), RETROSPECTIVE_TIMEOUT (+14 more)

### Community 148 - ".getEffect"
Cohesion: 0.04
Nodes (90): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), officeMergeProvenance(), GitHubOperations, GitHubAppConfig (+82 more)

### Community 149 - "timed-statements.ts"
Cohesion: 0.33
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 150 - "state-parts.ts"
Cohesion: 0.13
Nodes (16): readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow (+8 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 155 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 156 - "assignments.ts"
Cohesion: 0.06
Nodes (45): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+37 more)

### Community 157 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 158 - "release-unpark.ts"
Cohesion: 0.33
Nodes (8): due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, returnToPickup(), unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+24 more)

### Community 160 - "DeploymentFence"
Cohesion: 0.40
Nodes (3): assertToken(), Body, DeploymentFence

### Community 161 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 162 - "marker-correction.ts"
Cohesion: 0.08
Nodes (46): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+38 more)

### Community 163 - "tracking-issue.ts"
Cohesion: 0.10
Nodes (41): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+33 more)

### Community 164 - "security.ts"
Cohesion: 0.11
Nodes (22): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+14 more)

### Community 165 - "second-opinion.ts"
Cohesion: 0.29
Nodes (8): LaunchFacts, collectSecondOpinion(), SecondOpinionRequest, Budgeted, CheckedOpinionInput, FrozenInput, otherProvider(), Provider

### Community 166 - "Refused"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 167 - "shared.ts"
Cohesion: 0.03
Nodes (130): MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), Bot, CARD_READ_ARGS, validCardRead(), forwardUpdate() (+122 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 170 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 171 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "currentAssignment"
Cohesion: 0.04
Nodes (87): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), NOT_AT_TARGET (+79 more)

### Community 174 - "SessionBridge"
Cohesion: 0.29
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "enrollment-gate.ts"
Cohesion: 0.19
Nodes (26): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), automaticEnabled(), automaticFeature(), FeaturePlanningBindings, FeaturePlanningConfig (+18 more)

### Community 176 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (32): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+24 more)

### Community 177 - "guest-verdict.ts"
Cohesion: 0.27
Nodes (9): GUEST_VERDICT_REFUSALS, GuestVerdict, guestVerdict(), GuestVerdictRefusal, outerSeparators(), refuse(), sameFile(), TriageResult (+1 more)

### Community 178 - "GitHubDelivery"
Cohesion: 0.07
Nodes (46): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal() (+38 more)

### Community 179 - "triage.ts"
Cohesion: 0.12
Nodes (25): budgetRequest(), readerPacketEntries(), PacketEntry, StaleStateProposal, BudgetedUse, collectOpinion(), collectTriage(), excludedSource() (+17 more)

### Community 180 - "metadata-park-words.ts"
Cohesion: 0.19
Nodes (16): parksInJira(), OUTCOME, qaComment(), remote(), STAGE, plainWords(), tidy(), field() (+8 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (76): citationFault(), sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+68 more)

### Community 183 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.22
Nodes (24): RFC-9562, boundedString(), exactKeys(), isCount(), isDigest(), isIso(), isRfcUuid(), isSha() (+16 more)

### Community 185 - "stages/stale-state.ts"
Cohesion: 0.36
Nodes (8): CorroborationRequest, key(), staleStateProposal(), validResult(), Opinion, SettlementCandidatesSchema, SettlementProposal, SettlementProposalSchema

### Community 186 - "unsent-draft.ts"
Cohesion: 0.39
Nodes (6): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery

### Community 187 - "coordination.ts"
Cohesion: 0.05
Nodes (44): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+36 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "ref_zod"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 192 - "ITFollowUps.tsx"
Cohesion: 0.13
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+15 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 196 - "conversations/slack.ts"
Cohesion: 0.12
Nodes (20): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema, interruptAdoptions() (+12 more)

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

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 211 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 213 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 214 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 221 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 223 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 226 - "MaintenanceRun"
Cohesion: 0.15
Nodes (17): CheckpointEligibility, capped(), queueMaintenanceNotice(), Outcome, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock() (+9 more)

### Community 231 - "deploy-command.ts"
Cohesion: 0.09
Nodes (48): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), deployCommand() (+40 more)

### Community 233 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 236 - "useOfficePreferences.ts"
Cohesion: 0.08
Nodes (20): releaseSoundEvents, themeColor, acceptPreferences(), PreferenceCandidate, PreferenceState, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback (+12 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1751 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `source-review-evidence.ts`, `.activeClaims`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `.transaction`, `outbox.ts`, `writer-handoff.ts`, `activeEffectId`, `ticket-stage-runner.ts`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `sanitize`, `assignment-poll.ts`, `artifact`, `OfficeSnapshot`, `vendor-handoff.ts`, `incidents/routes.ts`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `scheduler.ts`, `unsent-draft/resume.ts`, `poll-timings.ts`, `slack-mapping.ts`, `blocker-followups.ts`, `worker-runtime.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `sanitizeObject`, `run-accounting.ts`, `verifyRepairCandidate`, `EffectIntent`, `contracts/stale-state.ts`, `conversations/conversations.ts`, `office-authors.ts`, `agents.ts`, `publish-pr.ts`, `incidents.ts`, `time-ledger.ts`, `owner-merged-stopped.ts`, `TicketJob`, `accessibility-sources.ts`, `record-trigger.ts`, `intake/admission.ts`, `marker-correction-task.ts`, `jira-time.ts`, `index.ts`, `process.ts`, `engine.ts`, `pr-observation-graphql.ts`, `offices.ts`, `goal-reviews.ts`, `retire-history.ts`, `session-bridge.ts`, `indeterminate`, `scheduled-work.ts`, `investigations/ledger.ts`, `knowledge.ts`, `lesson-selection.ts`, `http/commands.ts`, `dependency-bots/adopt.ts`, `remove-candidate.ts`, `controller-runtime.ts`, `assess.ts`, `run.ts`, `weekly-rollup.ts`, `.getEffect`, `state-parts.ts`, `assignments.ts`, `release-unpark.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `tracking-issue.ts`, `push-credentials.ts`, `currentAssignment`, `SessionBridge`, `enrollment-gate.ts`, `maintenance/maintenance.ts`, `GitHubDelivery`, `judge-resumes.ts`, `original-git.ts`, `coordination.ts`, `ITFollowUps.tsx`, `conversations/slack.ts`, `telemetry/report.ts`, `MaintenanceRun`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `Outbox.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06317907444668008 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `OfficeSnapshot` to `Outbox.tsx`, `TelemetryPanel.tsx`, `harness-baseline.ts`, `cx`, `writer-handoff.ts`, `DrawerTopic.tsx`, `useLiveTiming.ts`, `index.tsx`, `work.ts`, `ref_node_crypto`, `state-parts.ts`, `assignment-poll.ts`, `artifact`, `vendor-handoff.ts`, `stopped-record.ts`, `OfficeScene.tsx`, `MapView.tsx`, `shared.ts`, `slack-mapping.ts`, `enrollment-gate.ts`, `App.tsx`, `judge-resumes.ts`, `Goals.tsx`, `sanitizeObject`, `ITFollowUps.tsx`, `Role`, `conversations/slack.ts`, `incidents.ts`, `TicketJob`, `record-trigger.ts`, `outbox.ts`, `index.ts`, `MaintenanceRun`, `it-specialist.ts`, `service-health.ts`, `offices.ts`, `useOfficePreferences.ts`, `investigations/ledger.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `source-review-evidence.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.068997668997669 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `superseded-wiki-pr.ts`, `dependency-bots/adopt.ts`, `sign-in-unpark.ts`, `cx`, `remove-candidate.ts`, `outbox.ts`, `writer-handoff.ts`, `activeEffectId`, `index.tsx`, `assess.ts`, `digest`, `.getEffect`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `artifact`, `OfficeSnapshot`, `release-unpark.ts`, `stopped-record.ts`, `marker-correction.ts`, `tracking-issue.ts`, `shared.ts`, `trial-comment.ts`, `scheduler.ts`, `unsent-draft/resume.ts`, `currentAssignment`, `worker-runtime.ts`, `App.tsx`, `GitHubDelivery`, `scheduled-captures.ts`, `run-retrospective.ts`, `observe-github-merges.ts`, `original-git.ts`, `verifyRepairCandidate`, `conversations/slack.ts`, `publish-pr.ts`, `incidents.ts`, `owner-merged-stopped.ts`, `record-trigger.ts`, `intake/admission.ts`, `marker-correction-task.ts`, `outbox.ts`, `MaintenanceRun`, `call-scope.ts`, `goal-reviews.ts`, `scheduled-work.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.06414414414414414 - nodes in this community are weakly interconnected._