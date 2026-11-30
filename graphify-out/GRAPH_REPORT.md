# Graph Report - the-office  (2026-11-30)

## Corpus Check
- 1636 files · ~768,973 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .entitlements 1)

## Summary
- 9743 nodes · 41451 edges · 220 communities (210 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1294 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `04d6bbc1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- cec/workflow.ts
- ref_node_path
- Store
- cost-ledger.ts
- superseded-wiki-pr.ts
- sign-in-unpark.ts
- cx
- process.ts
- vm-service.ts
- launcher-run.ts
- outbox.ts
- original-git.ts
- preparation-readback.ts
- constellation-runtime.ts
- sandbox-qualification.ts
- project-graphql.ts
- index.tsx
- accessibility-sources.ts
- ticket-stage-runner.ts
- digest
- judge-resumes.ts
- ref_node_crypto
- bot-redo/request.ts
- advance-metadata-park.ts
- features/publication.ts
- assignment-poll.ts
- codex-handoff.ts
- investigations/ledger.ts
- overseer-launch.mjs
- index.ts
- OfficeSnapshot
- stopped-record.ts
- accept-stage-result.ts
- OfficeScene.tsx
- jiraBinding
- AssignmentKnowledge.tsx
- Ticket
- time-scope.ts
- github-calls.ts
- trial-comment.ts
- offices.ts
- deploy.ts
- outbox.ts
- poll-timings.ts
- budget-ledger.ts
- record-runner-failure.ts
- blocker-followups.ts
- rate-limit-samples.ts
- marker-correction.ts
- App.tsx
- run-retrospective.ts
- scheduled-captures.ts
- daily-cto.ts
- observe-github-merges.ts
- build-image.ts
- agents.ts
- provider-observation.ts
- .transaction
- quota-writer-attribution.ts
- lesson-selection.ts
- Refused
- github-delivery.ts
- Coordinator
- maintenance/maintenance.ts
- QuestionStepper.tsx
- deployment-fence.ts
- contracts/stale-state.ts
- Role
- sanitize
- deploy-plan.ts
- worker-runtime.ts
- unsent-draft/resume.ts
- coordination.ts
- incidents.ts
- guest-identity.ts
- ref_node_crypto
- recovery/stopped-base-update.ts
- settlement/candidates.ts
- call-ledger.ts
- api-routes.ts
- release-marker-policy.ts
- owned-artifact.ts
- work.ts
- record-trigger.ts
- cases.ts
- coordination-pump.ts
- controller-runtime.ts
- jira-time.ts
- builder-recipe.ts
- checkpoint-completion.ts
- deploy-plan.ts
- knowledge.ts
- credential-spans.ts
- office-client.ts
- backup-stores.ts
- push-credentials.ts
- apk-package.ts
- reader-layout.ts
- builder_init.py
- TicketJob
- admit-improvement.ts
- selection.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- spawn-command.ts
- extract-worker.mjs
- workKey
- call-scope.ts
- Offices
- common.cjs
- indeterminate
- Inspector.tsx
- ref_zod
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- it-specialist.ts
- session-context-client.ts
- engine.ts
- scheduled-work.ts
- ref_node_child_process
- pass.ts
- LaunchDescription.swift
- http/context.ts
- readBoundedNoFollowSync
- install-overseer.mjs
- write-boundary.ts
- Goals
- quota-governor.ts
- repair-assignment-readback.ts
- viewer.js
- time-readback.ts
- copy.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- currentAssignment
- cec.ts
- TimeBook.tsx
- build-guest-launcher.mjs
- useOfficePreferences.ts
- plans.cjs
- diagnostic-snapshot.ts
- process-group.mjs
- refresh-issue-state.cjs
- connectWith
- preferences-store.ts
- cpio-newc.ts
- provider-files.ts
- goal-reviews.ts
- ref_node_sqlite
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- retry-label.ts
- pr-observation-shape.ts
- assignments.ts
- seeded-office-lessons.ts
- security.ts
- ticket-evidence.ts
- JiraWorklogTransport
- shared.ts
- run-accounting.ts
- pilot-delivery.ts
- fact-bounds.ts
- reader-profiles.ts
- DataPack
- Outbox.tsx
- fault
- hashlib
- qa-plan-retry.ts
- reader_result.py
- reconcile-merges.cjs
- unsent-draft.ts
- session-coverage.ts
- install-service.mjs
- ExistingPublicationConflict
- brain-maintenance.ts
- restoreInPlace
- triage.ts
- inventoryFault
- resume-control.ts
- http/commands.ts
- launcher-state.mjs
- telemetry/report.ts
- launch.mjs
- release-verification.mjs
- capture-session-clone.py
- Foundation
- build-overseer-launcher.mjs
- image-scan.ts
- DeviceSlice
- cpio_newc
- command-registry.ts
- MachineConfiguration.swift
- wiki-graph.cjs
- validate_pr_body.cjs
- notifications.ts
- extract-worker.mjs
- deploy-command.ts
- validate_wiki_pr_body.cjs
- check-job-agreement.ts
- incidents/routes.ts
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
- qa-case-attestation.ts
- check.cjs
- conversations/slack.ts
- packet-image.ts
- kernel-image.ts
- tracking-issue.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 589 edges
2. `TicketJob` - 326 edges
3. `digest()` - 260 edges
4. `GitHubDelivery` - 178 edges
5. `command()` - 173 edges
6. `holdReason()` - 161 edges
7. `currentAssignment()` - 155 edges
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

### Community 0 - "cec/workflow.ts"
Cohesion: 0.07
Nodes (53): applyIntakeObservation(), Carried, findingsOwedToRetest(), missingRetestDispositions(), removeAdoptedClone(), namedRepairIds(), unresolvedVerification(), stoppedBaseCheckout() (+45 more)

### Community 1 - "ref_node_path"
Cohesion: 0.04
Nodes (170): interruptedImplementation(), MISSING_SAVED_PLAN, recoverCTOInput(), closeoutReceipt(), quotaWriterReview(), forwardUpdate(), hasForwardReceipt(), pushArguments() (+162 more)

### Community 2 - "Store"
Cohesion: 0.06
Nodes (49): OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), closedReadonlyPlan(), Document, document() (+41 more)

### Community 3 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (34): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+26 more)

### Community 4 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (51): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+43 more)

### Community 5 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (52): parksInJira(), currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES (+44 more)

### Community 6 - "cx"
Cohesion: 0.08
Nodes (85): Conversation(), slackMessageStatus(), SlackDeliveryCard(), FeatureList(), FeatureWorkspace(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy() (+77 more)

### Community 7 - "process.ts"
Cohesion: 0.05
Nodes (83): Assignment, jiraText(), descriptionPreimage(), plain(), publicationDescription(), approveFeature(), externalPlanGap(), verifyFeatureEnhance() (+75 more)

### Community 8 - "vm-service.ts"
Cohesion: 0.06
Nodes (36): CONTROL_ARGS, CONTROL_COMMAND, ControlChild, ControlRecord, createServiceObserver(), afterExit(), baseline(), freeze() (+28 more)

### Community 9 - "launcher-run.ts"
Cohesion: 0.05
Nodes (86): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+78 more)

### Community 10 - "outbox.ts"
Cohesion: 0.10
Nodes (50): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+42 more)

### Community 11 - "original-git.ts"
Cohesion: 0.13
Nodes (37): Classification, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+29 more)

### Community 12 - "preparation-readback.ts"
Cohesion: 0.14
Nodes (23): assertPostConflictOwnership(), bindPreparationBoardOrigins(), claimSchema, eventSchema, PreparationBoardOrigin, readPreparationBoardOrigins(), updateSchema, readyOnlyReceiptHistory() (+15 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.04
Nodes (79): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+71 more)

### Community 14 - "sandbox-qualification.ts"
Cohesion: 0.04
Nodes (91): approvedOuterBackend(), OUTER_BACKEND_APPROVAL, OUTER_BACKENDS, OuterBackend, ReaderAuthentication, within(), ALLOW_PROBES, BatteryExpected (+83 more)

### Community 15 - "project-graphql.ts"
Cohesion: 0.10
Nodes (56): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+48 more)

### Community 16 - "index.tsx"
Cohesion: 0.06
Nodes (104): ConversationDraft, SendMessage, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+96 more)

### Community 17 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (48): Assignment, assignUnownedIssue(), GitHubOperations, assignableUsers(), HISTORICAL_ASSIGNEE, humanDefaultAssignee(), githubIdentity(), discoveryAuthors() (+40 more)

### Community 18 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (52): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+44 more)

### Community 19 - "digest"
Cohesion: 0.05
Nodes (75): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+67 more)

### Community 20 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.10
Nodes (72): canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), assessResumes(), Standing, CheckpointEligibility (+64 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (69): assertAutomationAuthority(), observeAutomationConflict(), VERB, automationMergePolicy(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+61 more)

### Community 23 - "advance-metadata-park.ts"
Cohesion: 0.09
Nodes (68): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+60 more)

### Community 24 - "features/publication.ts"
Cohesion: 0.09
Nodes (18): contentSchema(), JiraIssuePublisher, Transition, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+10 more)

### Community 25 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (90): MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+82 more)

### Community 26 - "codex-handoff.ts"
Cohesion: 0.04
Nodes (111): LedgerOptions, AttributedFailure, claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText(), codexCanDispatch() (+103 more)

### Community 27 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (22): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), implementationReplacementResolution() (+14 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 29 - "index.ts"
Cohesion: 0.08
Nodes (36): resumeSwitch(), SwitchChange, close(), config, itSpecialist, loadedRevision, offices, releaseLock (+28 more)

### Community 30 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (62): jiraQueueProgress(), nextStage(), WorkSlot, deliveryRoles, JiraQueueProgress, TicketProgress, FeatureWorkspaceProps, useDrawerReturnRow() (+54 more)

### Community 31 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): deliveryRetryDecisions(), WRITER_STAGES, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), FailedMailCheck (+56 more)

### Community 32 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (147): containedFile(), currentBoundWorker(), readBoundRecovery(), DECISION_KINDS, needsDecision(), acceptStageResult(), StageContext, acceptConflictRepair() (+139 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (58): itAgent(), itDiagnostics(), withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box() (+50 more)

### Community 34 - "jiraBinding"
Cohesion: 0.07
Nodes (64): enumerateIntakeList(), inPickupOrder(), Intake, text(), checkMail(), drainMail(), requestMail(), resolveBlockedTransition() (+56 more)

### Community 35 - "AssignmentKnowledge.tsx"
Cohesion: 0.13
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 36 - "Ticket"
Cohesion: 0.07
Nodes (47): carriedNotRepeated(), changeScopeNote(), Scoped, CommentPage, commentReadback(), devUpdate(), HEADLINE, JiraOperations (+39 more)

### Community 37 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 38 - "github-calls.ts"
Cohesion: 0.11
Nodes (15): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+7 more)

### Community 39 - "trial-comment.ts"
Cohesion: 0.10
Nodes (52): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+44 more)

### Community 40 - "offices.ts"
Cohesion: 0.07
Nodes (32): Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, DELIVERY_CONCURRENCY, OfficeCapacity, fifo() (+24 more)

### Community 41 - "deploy.ts"
Cohesion: 0.13
Nodes (39): abandon(), advance(), deploy(), append(), assertNext(), deployJournalPath(), DeployJournalView, DeployStepState (+31 more)

### Community 42 - "outbox.ts"
Cohesion: 0.06
Nodes (52): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), projectOutbox() (+44 more)

### Community 43 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.06
Nodes (63): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+55 more)

### Community 45 - "record-runner-failure.ts"
Cohesion: 0.09
Nodes (35): incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY, newer() (+27 more)

### Community 46 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), readBackConversations(), followupRecord(), handoff() (+45 more)

### Community 47 - "rate-limit-samples.ts"
Cohesion: 0.13
Nodes (17): WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso(), of(), RateLimitSamples (+9 more)

### Community 48 - "marker-correction.ts"
Cohesion: 0.07
Nodes (56): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+48 more)

### Community 49 - "App.tsx"
Cohesion: 0.04
Nodes (70): OfficeProposal, RetrospectiveRecord, WeeklyRollup, BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+62 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (58): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+50 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (39): assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture(), requestCapture() (+31 more)

### Community 52 - "daily-cto.ts"
Cohesion: 0.10
Nodes (21): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+13 more)

### Community 53 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 54 - "build-image.ts"
Cohesion: 0.08
Nodes (40): FLAGS, REPOSITORY, bootPart(), BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure() (+32 more)

### Community 55 - "agents.ts"
Cohesion: 0.04
Nodes (57): implementationWorkerContext(), cecIntakePrompt(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), stageInstructions, readbackDispatchGuidance() (+49 more)

### Community 56 - "provider-observation.ts"
Cohesion: 0.08
Nodes (42): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead (+34 more)

### Community 57 - ".transaction"
Cohesion: 0.10
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), ProviderEvidence, helperTelemetry(), DELAYS (+33 more)

### Community 58 - "quota-writer-attribution.ts"
Cohesion: 0.16
Nodes (18): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+10 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (45): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection, MAINTENANCE, MAX_LESSONS, normalPath() (+37 more)

### Community 60 - "Refused"
Cohesion: 0.06
Nodes (25): collect(), list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline() (+17 more)

### Community 61 - "github-delivery.ts"
Cohesion: 0.03
Nodes (149): writerRestartInstruction(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+141 more)

### Community 62 - "Coordinator"
Cohesion: 0.07
Nodes (3): coordination(), Coordinator, PollTrace

### Community 63 - "maintenance/maintenance.ts"
Cohesion: 0.11
Nodes (27): maintenancePolicies(), captureMaintenanceStep(), accessibilitySources(), sourceReview(), SETTLED, skipOwnedCandidate(), Skipped, skippedCandidateLedger() (+19 more)

### Community 64 - "QuestionStepper.tsx"
Cohesion: 0.19
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+10 more)

### Community 65 - "deployment-fence.ts"
Cohesion: 0.26
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 66 - "contracts/stale-state.ts"
Cohesion: 0.05
Nodes (61): ConversationRetry, matchingRetry(), reconcileConversation(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, resolveBoundInvestigations(), supersedeSlackDelivery() (+53 more)

### Community 67 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 68 - "sanitize"
Cohesion: 0.08
Nodes (35): assertConversationReadback(), uncertainConversations(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+27 more)

### Community 69 - "deploy-plan.ts"
Cohesion: 0.21
Nodes (20): fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken(), publishDurable(), writeDurable() (+12 more)

### Community 70 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (40): savedStageCompletion(), candidateWorkspaceEnvironment(), assignmentSubject(), lessonPurpose(), assertBriefingScope(), contextPacket(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL (+32 more)

### Community 71 - "unsent-draft/resume.ts"
Cohesion: 0.12
Nodes (58): unsettledFor(), assertExistingPublication(), admitMarkedPush(), Candidate, pullRequestObservation(), remoteRefs(), Execute, checkReleaseMarkers() (+50 more)

### Community 72 - "coordination.ts"
Cohesion: 0.14
Nodes (19): completeNativeCheckpoint(), BrainStatusSchema, identity, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation() (+11 more)

### Community 73 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+39 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 75 - "ref_node_crypto"
Cohesion: 0.15
Nodes (27): packedConsumerPnpmRepair(), sha256(), commandFeature(), createFeature(), reviewQuestions(), assertEnrollable(), FeatureCommandSchema, FeaturePlanningBindings (+19 more)

### Community 76 - "recovery/stopped-base-update.ts"
Cohesion: 0.11
Nodes (30): assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, CoverageRow, Hash, JSON_WEB_TOKEN, Kind, stoppedBaseAuditMarker (+22 more)

### Community 77 - "settlement/candidates.ts"
Cohesion: 0.10
Nodes (34): OfficeObservation, retainedSubjectKeys(), sourceHidden(), message(), recordKeys(), settleStaleState(), driftOf(), lapsedIn() (+26 more)

### Community 78 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 79 - "api-routes.ts"
Cohesion: 0.15
Nodes (19): implementationPreview(), implementationContinuationRoute(), qaPlanRetryRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git (+11 more)

### Community 80 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 81 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (24): originalQuotaReceipts(), read(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 82 - "work.ts"
Cohesion: 0.08
Nodes (36): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+28 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.07
Nodes (48): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+40 more)

### Community 84 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 85 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (37): MergeNotifications, reconcileNoticeConfirmations(), Admission, admit(), admitReadyCards(), admissionBlocker(), WAIT_STATUSES, automaticLane() (+29 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (30): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+22 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 88 - "builder-recipe.ts"
Cohesion: 0.09
Nodes (32): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, pythonTestCases(), BuilderDataPack (+24 more)

### Community 89 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (9): brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), nativeChecks, outcomeKnown(), reconcileCompletedCheckpoints() (+1 more)

### Community 90 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (36): runningRevision(), runningRevision(), ROOT, ReleaseIdentity, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease() (+28 more)

### Community 91 - "knowledge.ts"
Cohesion: 0.09
Nodes (34): learningMetrics(), BRAIN_SCOPE, retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult, RollupResult, RollupResultSchema (+26 more)

### Community 92 - "credential-spans.ts"
Cohesion: 0.05
Nodes (75): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+67 more)

### Community 93 - "office-client.ts"
Cohesion: 0.05
Nodes (46): FailureAnswer, FailureReceipt, HaltAnswer, haltCondition(), HaltReport, absent(), forwardFailures(), forwardIntent() (+38 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.10
Nodes (37): NAME, absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput (+29 more)

### Community 95 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 96 - "apk-package.ts"
Cohesion: 0.10
Nodes (36): RFC-1952, AlpineSet, alpineSet(), APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault() (+28 more)

### Community 97 - "reader-layout.ts"
Cohesion: 0.13
Nodes (34): BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors(), fault() (+26 more)

### Community 98 - "builder_init.py"
Cohesion: 0.11
Nodes (18): build_initrd(), build_squashfs(), file_sha256(), main(), part_from_cmdline(), record_failure(), run(), run_python_tests() (+10 more)

### Community 99 - "TicketJob"
Cohesion: 0.05
Nodes (72): NOT_AT_TARGET, activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), initialBacklog(), readBackSavedDraftUpdates(), harnessCloseout() (+64 more)

### Community 100 - "admit-improvement.ts"
Cohesion: 0.20
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 101 - "selection.ts"
Cohesion: 0.29
Nodes (7): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha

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
Nodes (24): quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth() (+16 more)

### Community 106 - "workKey"
Cohesion: 0.08
Nodes (46): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+38 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.12
Nodes (32): failed(), githubAuthError(), graphqlCounts(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner(), currentGitHubOperation() (+24 more)

### Community 108 - "Offices"
Cohesion: 0.10
Nodes (7): servedOutbox(), QuestionNotifications, isNotice(), InFlightOperations, projectById(), Offices, SessionBridge

### Community 109 - "common.cjs"
Cohesion: 0.11
Nodes (24): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+16 more)

### Community 110 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 111 - "Inspector.tsx"
Cohesion: 0.20
Nodes (19): createConversationDrafts(), DrawerHeading(), DrawerPage(), breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath, popPage() (+11 more)

### Community 112 - "ref_zod"
Cohesion: 0.06
Nodes (67): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeMembership(), projectListScope(), AUTO_ADOPT_BOTS, AutoAdoptBot (+59 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 114 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+15 more)

### Community 116 - "it-specialist.ts"
Cohesion: 0.15
Nodes (22): replacedReadback(), partialLocalCleanupKey(), savedAdmissionUnresolved(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), GRAPHQL_WORK, heldFor() (+14 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.11
Nodes (22): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+14 more)

### Community 118 - "engine.ts"
Cohesion: 0.07
Nodes (8): enableNightly(), FeatureReviewRunner, FeatureWorkflow, ResumeProject, drainMaintenance(), reconcileMaintenance(), requestMaintenance(), Engine

### Community 119 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (52): freshOwnershipRead(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+44 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 121 - "pass.ts"
Cohesion: 0.03
Nodes (136): [cmd,...rawArgs], AppTrialCommandIO, FailureEvent, failureLine(), header(), readStanding(), guardPresent(), overseerCommand() (+128 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 123 - "http/context.ts"
Cohesion: 0.17
Nodes (9): ITSpecialist, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 124 - "readBoundedNoFollowSync"
Cohesion: 0.10
Nodes (24): done(), readBoundedNoFollowSync(), validModelSetting(), CommandFailure, accountKey(), currentSubscription(), Subscription, Options (+16 more)

### Community 125 - "install-overseer.mjs"
Cohesion: 0.20
Nodes (21): CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist(), SCRIPT (+13 more)

### Community 126 - "write-boundary.ts"
Cohesion: 0.04
Nodes (110): CommentReceipt, Write, ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource (+102 more)

### Community 127 - "Goals"
Cohesion: 0.16
Nodes (16): CTOReview(), goalState, DailyCTO(), reportDate(), reviewStatus, goalKey(), GoalList(), card() (+8 more)

### Community 128 - "quota-governor.ts"
Cohesion: 0.14
Nodes (15): boardReadFailure(), refusedByRateLimit(), GitHubMonitor, CORE_RESERVE, noQuotaHold, PROBE_INTERVAL_MS, QuotaGate, QuotaRefusal (+7 more)

### Community 129 - "repair-assignment-readback.ts"
Cohesion: 0.33
Nodes (8): assignProducedIssue(), ProducedIssue, Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), holdsFor(), Receipt

### Community 130 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 131 - "time-readback.ts"
Cohesion: 0.26
Nodes (7): Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime(), SETTLE_MS

### Community 132 - "copy.ts"
Cohesion: 0.14
Nodes (21): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+13 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.16
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.25
Nodes (11): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+3 more)

### Community 135 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 136 - "currentAssignment"
Cohesion: 0.05
Nodes (82): readBoundResult(), inspect(), pendingQuotaWriter(), writerRestartPending(), deliveryAdmission(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+74 more)

### Community 137 - "cec.ts"
Cohesion: 0.07
Nodes (46): movedHeadNote(), cecPrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA(), notPassedInLatestQA(), QACoverage (+38 more)

### Community 138 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (31): TelemetryReport, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, BreakdownTable() (+23 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 140 - "useOfficePreferences.ts"
Cohesion: 0.26
Nodes (10): acceptPreferences(), PreferenceCandidate, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences(), useOfficePreferences() (+2 more)

### Community 141 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 142 - "diagnostic-snapshot.ts"
Cohesion: 0.16
Nodes (17): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), archiveOldReports(), RETAINED_REPORTS (+9 more)

### Community 143 - "process-group.mjs"
Cohesion: 0.30
Nodes (20): dispatch(), reportedOutcome(), stopOrWait(), bounded(), validPgid(), attemptRecord(), completeRecord(), settle() (+12 more)

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (33): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+25 more)

### Community 145 - "connectWith"
Cohesion: 0.44
Nodes (4): connectWith(), data(), envelope(), JiraWorklogs

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 147 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 148 - "provider-files.ts"
Cohesion: 0.19
Nodes (13): CODEX_EXECUTABLES, Admitted, admittedBinaries(), Binary, BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, placeProviders() (+5 more)

### Community 149 - "goal-reviews.ts"
Cohesion: 0.08
Nodes (30): intakeLocation(), timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob (+22 more)

### Community 150 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (31): HaltResult, readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts() (+23 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 152 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 153 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 154 - "retry-label.ts"
Cohesion: 0.31
Nodes (8): WorkFailure, ReadRetry, QUOTA_EPISODE_MS, retryNext(), RetryPlan, retryPlan(), retryQueued(), retryWork()

### Community 155 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (22): withGitHubOperation(), githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR(), mapped() (+14 more)

### Community 156 - "assignments.ts"
Cohesion: 0.05
Nodes (59): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+51 more)

### Community 157 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 158 - "security.ts"
Cohesion: 0.08
Nodes (42): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+34 more)

### Community 159 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 161 - "shared.ts"
Cohesion: 0.06
Nodes (59): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal() (+51 more)

### Community 162 - "run-accounting.ts"
Cohesion: 0.05
Nodes (60): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add() (+52 more)

### Community 163 - "pilot-delivery.ts"
Cohesion: 0.15
Nodes (37): continueImplementation(), assertOwnership(), dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), consumeQAPlanRetry(), OfficeQAHandoffInput (+29 more)

### Community 164 - "fact-bounds.ts"
Cohesion: 0.19
Nodes (19): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 165 - "reader-profiles.ts"
Cohesion: 0.11
Nodes (27): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT (+19 more)

### Community 166 - "DataPack"
Cohesion: 0.14
Nodes (5): concatenated_reader(), DataPack, newc_index(), publish(), write_all()

### Community 167 - "Outbox.tsx"
Cohesion: 0.10
Nodes (29): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput(), OutboxLessonDecision() (+21 more)

### Community 168 - "fault"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 169 - "hashlib"
Cohesion: 0.18
Nodes (5): build_kernel(), _gunzip(), kernel_image(), KernelImageError, frame()

### Community 170 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 171 - "reader_result.py"
Cohesion: 0.22
Nodes (7): claude_verdict(), codex_verdict(), _no_constant(), read_bounded(), stream_events(), strict_json(), _utf8()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 173 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 174 - "session-coverage.ts"
Cohesion: 0.36
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 175 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 177 - "brain-maintenance.ts"
Cohesion: 0.16
Nodes (15): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+7 more)

### Community 178 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 179 - "triage.ts"
Cohesion: 0.03
Nodes (106): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+98 more)

### Community 181 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 182 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 183 - "http/commands.ts"
Cohesion: 0.11
Nodes (30): decideImplementation(), ImplementationDecision, Decision, requestQAPlanRetry(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), saveHumanAssignee() (+22 more)

### Community 184 - "launcher-state.mjs"
Cohesion: 0.27
Nodes (18): RFC-9562, boundedString(), exactKeys(), isCount(), isIso(), isRfcUuid(), isUuid(), MAX_PID (+10 more)

### Community 185 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 186 - "launch.mjs"
Cohesion: 0.19
Nodes (17): LOOPBACK, isObject(), message(), alone(), helperMain(), send(), tail(), DEFAULT_LAUNCHER_FILE (+9 more)

### Community 188 - "release-verification.mjs"
Cohesion: 0.24
Nodes (17): isDigest(), isSha(), digestOf(), entryOf(), PASS_ENTRY, releaseRevision(), validManifest(), validPin() (+9 more)

### Community 190 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 191 - "build-overseer-launcher.mjs"
Cohesion: 0.20
Nodes (8): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT

### Community 193 - "image-scan.ts"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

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

### Community 201 - "notifications.ts"
Cohesion: 0.16
Nodes (19): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+11 more)

### Community 202 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 203 - "deploy-command.ts"
Cohesion: 0.09
Nodes (45): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+37 more)

### Community 204 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 205 - "check-job-agreement.ts"
Cohesion: 0.52
Nodes (6): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED

### Community 206 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (52): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+44 more)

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
Cohesion: 0.09
Nodes (38): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+30 more)

### Community 225 - "check.cjs"
Cohesion: 0.25
Nodes (13): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+5 more)

### Community 226 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (23): currentOutbox(), comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), SlackMessages, SlackRequestSchema (+15 more)

### Community 230 - "packet-image.ts"
Cohesion: 0.25
Nodes (12): ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PacketEntryName, PacketImage, packetImage(), PacketImageError (+4 more)

### Community 233 - "kernel-image.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 243 - "tracking-issue.ts"
Cohesion: 0.17
Nodes (26): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+18 more)

## Knowledge Gaps
- **17 isolated node(s):** `RFC-9562`, `RFC-1952`, `RFC-9580`, `success`, `usage` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1693 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `cec/workflow.ts`, `ref_node_path`, `cost-ledger.ts`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `process.ts`, `outbox.ts`, `original-git.ts`, `preparation-readback.ts`, `project-graphql.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `digest`, `judge-resumes.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `features/publication.ts`, `assignment-poll.ts`, `investigations/ledger.ts`, `index.ts`, `OfficeSnapshot`, `stopped-record.ts`, `accept-stage-result.ts`, `OfficeScene.tsx`, `jiraBinding`, `Ticket`, `time-scope.ts`, `trial-comment.ts`, `offices.ts`, `outbox.ts`, `poll-timings.ts`, `blocker-followups.ts`, `marker-correction.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `daily-cto.ts`, `observe-github-merges.ts`, `agents.ts`, `provider-observation.ts`, `.transaction`, `lesson-selection.ts`, `github-delivery.ts`, `maintenance/maintenance.ts`, `contracts/stale-state.ts`, `sanitize`, `worker-runtime.ts`, `unsent-draft/resume.ts`, `coordination.ts`, `ref_node_crypto`, `recovery/stopped-base-update.ts`, `settlement/candidates.ts`, `api-routes.ts`, `owned-artifact.ts`, `work.ts`, `record-trigger.ts`, `coordination-pump.ts`, `controller-runtime.ts`, `jira-time.ts`, `checkpoint-completion.ts`, `knowledge.ts`, `push-credentials.ts`, `TicketJob`, `admit-improvement.ts`, `selection.ts`, `pr-observation-graphql.ts`, `workKey`, `Offices`, `indeterminate`, `session-bridge.ts`, `it-specialist.ts`, `engine.ts`, `scheduled-work.ts`, `readBoundedNoFollowSync`, `write-boundary.ts`, `quota-governor.ts`, `repair-assignment-readback.ts`, `time-readback.ts`, `copy.ts`, `currentAssignment`, `cec.ts`, `diagnostic-snapshot.ts`, `goal-reviews.ts`, `ref_node_sqlite`, `assignments.ts`, `security.ts`, `ticket-evidence.ts`, `shared.ts`, `run-accounting.ts`, `pilot-delivery.ts`, `fact-bounds.ts`, `brain-maintenance.ts`, `http/commands.ts`, `notifications.ts`, `IncidentLedger`, `conversations/slack.ts`, `tracking-issue.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `RFC-9562`, `RFC-1952`, `RFC-9580` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `cec/workflow.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07074504442925496 - nodes in this community are weakly interconnected._
- **Why does `SoundPlayer` connect `preferences-store.ts` to `App.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03866806136680614 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `cec/workflow.ts`, `ref_node_path`, `Store`, `superseded-wiki-pr.ts`, `sign-in-unpark.ts`, `cx`, `currentAssignment`, `outbox.ts`, `original-git.ts`, `preparation-readback.ts`, `project-graphql.ts`, `index.tsx`, `digest`, `ref_node_crypto`, `bot-redo/request.ts`, `advance-metadata-park.ts`, `assignment-poll.ts`, `OfficeSnapshot`, `stopped-record.ts`, `accept-stage-result.ts`, `shared.ts`, `pilot-delivery.ts`, `fact-bounds.ts`, `trial-comment.ts`, `offices.ts`, `outbox.ts`, `marker-correction.ts`, `brain-maintenance.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `unsent-draft/resume.ts`, `recovery/stopped-base-update.ts`, `record-trigger.ts`, `conversations/slack.ts`, `workKey`, `call-scope.ts`, `it-specialist.ts`, `scheduled-work.ts`, `readBoundedNoFollowSync`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.06172839506172839 - nodes in this community are weakly interconnected._