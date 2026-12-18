# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2044 files · ~934,110 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11452 nodes · 53989 edges · 219 communities (212 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1636 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `708e6654`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- PeoplePanel.tsx
- activeEffectId
- officeTime
- incidents/routes.ts
- digest
- agents.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- worker-runtime.ts
- delivery-retry.ts
- ref_node_path
- artifact
- App.tsx
- incidents.ts
- conversations/conversations.ts
- coordination.ts
- decide-review.ts
- github/issue-publication.ts
- retrospective-subject.ts
- repair-activation.ts
- owned-artifact.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- owner-merged-stopped.ts
- display-recheck.ts
- readRepo
- recover-native.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- github.ts
- ITDeskBlockers.tsx
- ref_node_sqlite
- continue-access-only-plan.ts
- ticket-stage-runner.ts
- change-scope.ts
- service-health.ts
- Role
- work.ts
- completedExecution
- requireProof
- projects.ts
- MapView.tsx
- assertHarnessMayMerge
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- accessibility-sources.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- .emit
- readiness/failed-check-diagnosis.ts
- ref_zod
- history-budget.ts
- follow-worker.ts
- currentAssignment
- pnpm-age-violation.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- ownedPath
- original-git.ts
- features/workflow.ts
- Offices
- command.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-archive.ts
- classify-marked-commits.ts
- original-evidence.ts
- refresh-issue-state.cjs
- delivery-repairs.ts
- engine.ts
- MaintenanceRun
- spawn-command.ts
- investigations/ledger.ts
- cms-handoff/capture.ts
- .getEffect
- quota-writer-attribution.ts
- call-scope.ts
- assignment-poll.ts
- notifications.ts
- time-readback.ts
- scheduler.ts
- offices.ts
- delivery-recoveries.ts
- source-review-evidence.ts
- resume-after-sign-in.ts
- bot-redo/reconcile.ts
- snapshot-stores.ts
- Goals.tsx
- ticket-evidence.ts
- AssignmentKnowledge.tsx
- pr-observation-graphql.ts
- recovery-route.ts
- readBoundedBytesNoFollowSync
- enrollment-gate.ts
- run.ts
- brain-maintenance.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- reconcileGitHubWrite
- TelemetryPanel.tsx
- JiraIssuePublisher
- controller-runtime.ts
- audit-plan-candidates.cjs
- cms-handoff/ledger.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- http/commands.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- features.ts
- github-workflows.ts
- audit.ts
- candidate-build.ts
- display-check.ts
- Coordinator
- jira-to-do.ts
- assignment-prompt.ts
- sanitize
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- supersedingDelivery
- maintenance-readback.ts
- checkout-status.ts
- outbox.ts
- intent.ts
- prewriter.ts
- publisher-wait.ts
- preferences-store.ts
- recover-read-only.ts
- ref_node_crypto
- deliveryInputSha256
- unsent-time.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- local-history.ts
- move-aside.ts
- claude-session-inventory.ts
- recover-source-scan.ts
- scope-repair-resume.ts
- HistoryRefusal
- quota/assignment.ts
- control-store.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- saved-prerequisite-handoff.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- wiki-check.ts
- run-accounting.ts
- DeploymentFence
- process.ts
- security.ts
- reuse-quality.mjs
- conflict-refresh-budget.ts
- observe-projects.ts
- release-marker-policy.ts
- github-delivery.ts
- workflow-log/capture.ts
- park-unadmitted-metadata.ts
- telemetry/report.ts
- validate_pr_body.cjs
- windowFor
- cost-ledger.ts
- closeout-supervision-proof.ts
- continue-unsealed-qa.ts
- detail-html.cjs
- request.ts
- scan
- serve-graph.cjs
- shared.ts
- connectWith
- accept-stage-result.ts
- shipped-paths.ts
- remove-candidate.ts
- salvage-worktree.ts
- workflow-recovery-audit.ts
- pre-push-boundary.ts
- restoreInPlace
- github-check-selection.ts
- unit-test-scope.mjs
- session-snapshot-cleanup.ts
- scheduled
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- office-time.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- limitFindings
- excerpts.ts
- Ticket

## God Nodes (most connected - your core abstractions)
1. `Store` - 795 edges
2. `TicketJob` - 442 edges
3. `digest()` - 374 edges
4. `command()` - 243 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 171 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 152 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (219 total, 7 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.10
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+25 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (36): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+28 more)

### Community 2 - "activeEffectId"
Cohesion: 0.03
Nodes (218): basePreflightLane(), resumeBasePreflightBoard(), unreplayableQuotaWriter(), recheckBasePreflight(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun() (+210 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (117): officeDate(), officeTime(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage (+109 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (72): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+64 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (151): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, retryRead(), acceptedConflictUpdate(), Binding (+143 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (87): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+79 more)

### Community 7 - "scan.ts"
Cohesion: 0.08
Nodes (61): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+53 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (96): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+88 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+95 more)

### Community 10 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (109): candidateWorkspaceEnvironment(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+101 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (43): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+35 more)

### Community 12 - "ref_node_path"
Cohesion: 0.07
Nodes (53): file, folder, logs, root, [cmd,...rawArgs], Fetch, NpmPublication, statementSchema (+45 more)

### Community 13 - "artifact"
Cohesion: 0.09
Nodes (59): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+51 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (79): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+71 more)

### Community 15 - "incidents.ts"
Cohesion: 0.09
Nodes (46): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+38 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (50): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+42 more)

### Community 17 - "coordination.ts"
Cohesion: 0.07
Nodes (63): reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+55 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): DailyCTOSummary, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+92 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (44): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+36 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.04
Nodes (72): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+64 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (90): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+82 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (23): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), unassigned(), BoundedBytes, done(), readBoundedNoFollow() (+15 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (58): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+50 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (100): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+92 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 26 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 27 - "display-recheck.ts"
Cohesion: 0.11
Nodes (44): displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+36 more)

### Community 28 - "readRepo"
Cohesion: 0.08
Nodes (52): observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+44 more)

### Community 29 - "recover-native.ts"
Cohesion: 0.10
Nodes (33): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), completion, digest (+25 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (68): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+60 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (68): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+60 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (56): DEPLOY_PROJECT, deployPaths(), writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (75): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS (+67 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (68): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+60 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.07
Nodes (46): learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), observeChecks() (+38 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (100): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt() (+92 more)

### Community 37 - "github.ts"
Cohesion: 0.08
Nodes (35): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option (+27 more)

### Community 38 - "ITDeskBlockers.tsx"
Cohesion: 0.14
Nodes (21): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+13 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+53 more)

### Community 40 - "continue-access-only-plan.ts"
Cohesion: 0.35
Nodes (9): closeoutRequestResolved(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), readArtifact() (+1 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.04
Nodes (106): waitingStep(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+98 more)

### Community 42 - "change-scope.ts"
Cohesion: 0.09
Nodes (38): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+30 more)

### Community 43 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+13 more)

### Community 44 - "Role"
Cohesion: 0.07
Nodes (84): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+76 more)

### Community 45 - "work.ts"
Cohesion: 0.05
Nodes (86): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, effectiveCause() (+78 more)

### Community 46 - "completedExecution"
Cohesion: 0.11
Nodes (52): closeoutReceipt(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+44 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (80): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, assertPushCredential() (+72 more)

### Community 48 - "projects.ts"
Cohesion: 0.06
Nodes (65): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+57 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.05
Nodes (76): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+68 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+44 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (12): CaptureRecipient, maximumSealedCapture, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), artifact, attemptResponse, events (+4 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+24 more)

### Community 54 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (51): defaultPickupStatus(), ensurePickupCard(), GitHubOperations, writerRefused(), writerSuccessor(), previouslyAssigned(), firstLane(), instruction() (+43 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (45): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+37 more)

### Community 57 - ".emit"
Cohesion: 0.08
Nodes (44): recoverCTOInput(), cleanupDeliveryScratch(), diagnosticProof(), discoveryRecoveryCandidate(), recoverDiscovery(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate() (+36 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (24): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+16 more)

### Community 59 - "ref_zod"
Cohesion: 0.09
Nodes (38): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory() (+30 more)

### Community 60 - "history-budget.ts"
Cohesion: 0.23
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, moveBranch(), Execute

### Community 61 - "follow-worker.ts"
Cohesion: 0.06
Nodes (53): accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity, evidenceResponse, followWorker(), proposal, reviewTask() (+45 more)

### Community 62 - "currentAssignment"
Cohesion: 0.05
Nodes (83): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+75 more)

### Community 63 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (102): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+94 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (109): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+101 more)

### Community 66 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 68 - "ownedPath"
Cohesion: 0.23
Nodes (14): assessOriginal(), privatePath(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), assertHistoricalArtifactPath(), historicalArtifactPath() (+6 more)

### Community 69 - "original-git.ts"
Cohesion: 0.18
Nodes (25): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+17 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.09
Nodes (49): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+41 more)

### Community 71 - "Offices"
Cohesion: 0.10
Nodes (10): QuestionNotifications, LANES, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), InFlightOperations, deliveryTeamQueue() (+2 more)

### Community 72 - "command.ts"
Cohesion: 0.07
Nodes (52): ledger, ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand() (+44 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (36): approval, binding, commit, entry, hash, hoursApproval(), HoursReport, hoursReports (+28 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+44 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (41): nativeRecoveryAuthority(), projectById(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent (+33 more)

### Community 77 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (30): Classification, ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS (+22 more)

### Community 78 - "original-evidence.ts"
Cohesion: 0.21
Nodes (13): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+5 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "delivery-repairs.ts"
Cohesion: 0.06
Nodes (81): readQuotaCandidate(), readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), Candidate (+73 more)

### Community 81 - "engine.ts"
Cohesion: 0.05
Nodes (53): ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR (+45 more)

### Community 82 - "MaintenanceRun"
Cohesion: 0.06
Nodes (62): bindings(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+54 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+25 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (24): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+16 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 86 - ".getEffect"
Cohesion: 0.06
Nodes (78): rejectStalePromotions(), Write, assignableUsers(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document() (+70 more)

### Community 87 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (24): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+16 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (64): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+56 more)

### Community 89 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (46): cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+38 more)

### Community 90 - "notifications.ts"
Cohesion: 0.05
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), ConversationResultSchema, clamp(), LIMITS (+35 more)

### Community 91 - "time-readback.ts"
Cohesion: 0.14
Nodes (22): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+14 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 93 - "offices.ts"
Cohesion: 0.11
Nodes (53): reconcileConversation(), commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), assertEnrollable(), automaticIntakeWait(), planningContext() (+45 more)

### Community 94 - "delivery-recoveries.ts"
Cohesion: 0.08
Nodes (41): replacedReadback(), blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof(), statIdentity() (+33 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (80): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines() (+72 more)

### Community 96 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 97 - "bot-redo/reconcile.ts"
Cohesion: 0.15
Nodes (39): retirable(), retire(), retireBotClosedPRs(), assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+31 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 99 - "Goals.tsx"
Cohesion: 0.15
Nodes (19): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+11 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (32): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+24 more)

### Community 101 - "AssignmentKnowledge.tsx"
Cohesion: 0.12
Nodes (22): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+14 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+45 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.04
Nodes (103): PlanningOwner, planningOwner(), investigatedRecord(), NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), recoveryKey() (+95 more)

### Community 104 - "readBoundedBytesNoFollowSync"
Cohesion: 0.16
Nodes (15): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+7 more)

### Community 105 - "enrollment-gate.ts"
Cohesion: 0.23
Nodes (22): compatible(), validatePrerequisites(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature() (+14 more)

### Community 106 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 107 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), BrainStatusSchema, identity, GateMark (+13 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (34): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+26 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "reconcileGitHubWrite"
Cohesion: 0.13
Nodes (31): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+23 more)

### Community 113 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (41): TelemetryReport, LiveAnchor, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel() (+33 more)

### Community 114 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 115 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (19): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "cms-handoff/ledger.ts"
Cohesion: 0.13
Nodes (23): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+15 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.04
Nodes (72): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+64 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.08
Nodes (43): appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp, requireIssuer() (+35 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.08
Nodes (33): configureNotices(), retryRecipientLookup(), lookupSentNothing(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote(), requeueWaitedImplement(), laneRefusal (+25 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+17 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+37 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 127 - "github-workflows.ts"
Cohesion: 0.14
Nodes (22): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+14 more)

### Community 128 - "audit.ts"
Cohesion: 0.10
Nodes (37): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+29 more)

### Community 129 - "candidate-build.ts"
Cohesion: 0.09
Nodes (35): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+27 more)

### Community 130 - "display-check.ts"
Cohesion: 0.05
Nodes (71): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+63 more)

### Community 131 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 132 - "jira-to-do.ts"
Cohesion: 0.17
Nodes (20): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+12 more)

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (21): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+13 more)

### Community 134 - "sanitize"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (36): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, canonicalObservationTime() (+28 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.06
Nodes (59): KeychainKeySource, Execute, keychainKeySource(), fetchTransport(), appTrial(), qualify(), reconcile(), verify() (+51 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "supersedingDelivery"
Cohesion: 0.21
Nodes (14): finishLegacyItReadback(), conversationResolved(), decisionHistory(), projectSlackDeliveries(), settleRequestedSlackReplacement(), settledSlackReadback(), Input, supersedeSlackDelivery() (+6 more)

### Community 142 - "maintenance-readback.ts"
Cohesion: 0.16
Nodes (15): Hash, maintenanceCoveragePassed(), maintenanceCoverageSchema(), MaintenanceReadback, names, prepareMaintenanceReadback(), Receipt, Text (+7 more)

### Community 143 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 144 - "outbox.ts"
Cohesion: 0.07
Nodes (44): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+36 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 146 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 147 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 149 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.23
Nodes (12): packedConsumerPnpmRepair(), sha256(), evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash() (+4 more)

### Community 151 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (111): pendingQuotaBaseRecovery(), recoverCompletedQuota(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions (+103 more)

### Community 152 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), dueUnsent() (+6 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.11
Nodes (34): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+26 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, atomicWrite(), repoRoot(), walk(), association() (+19 more)

### Community 157 - "local-history.ts"
Cohesion: 0.24
Nodes (12): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+4 more)

### Community 158 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recover-source-scan.ts"
Cohesion: 0.08
Nodes (40): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+32 more)

### Community 161 - "scope-repair-resume.ts"
Cohesion: 0.32
Nodes (12): Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership (+4 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.16
Nodes (28): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+20 more)

### Community 163 - "quota/assignment.ts"
Cohesion: 0.09
Nodes (26): validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+18 more)

### Community 164 - "control-store.ts"
Cohesion: 0.05
Nodes (34): Clock, systemClock, DATA, redactedText(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration (+26 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.05
Nodes (82): displayEnabled(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+74 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.27
Nodes (8): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, FrozenFacts

### Community 168 - "saved-prerequisite-handoff.ts"
Cohesion: 0.11
Nodes (27): continuationWorktree(), dependencyVersion(), handoffSavedPrerequisites(), hasSavedPrerequisiteResult(), Ownership, qualified(), readDependencies(), requireSavedPrerequisites() (+19 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, remoteSlug(), substantive(), fieldSpan(), frontmatterProblems() (+22 more)

### Community 172 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+47 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 175 - "process.ts"
Cohesion: 0.06
Nodes (43): [id, job, ...extra], project, JiraFeaturePublisher, credentialOptions(), inHistoryOf(), onMain(), PULL, readFix() (+35 more)

### Community 176 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 179 - "observe-projects.ts"
Cohesion: 0.27
Nodes (11): deliveryRetryDecisions(), WriterEvidence, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, ProjectObservation, observeProjects() (+3 more)

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (198): readBoundRecovery(), removeAdoptedClone(), file, run, runs, safeComparison(), sha, time (+190 more)

### Community 182 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 183 - "park-unadmitted-metadata.ts"
Cohesion: 0.35
Nodes (11): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+3 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 188 - "closeout-supervision-proof.ts"
Cohesion: 0.21
Nodes (12): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+4 more)

### Community 189 - "continue-unsealed-qa.ts"
Cohesion: 0.12
Nodes (26): itChatPrompt(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+18 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "request.ts"
Cohesion: 0.14
Nodes (24): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+16 more)

### Community 192 - "scan"
Cohesion: 0.29
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "shared.ts"
Cohesion: 0.03
Nodes (145): ConversationRetry, quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+137 more)

### Community 195 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 196 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (94): currentBoundWorker(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), AlertContext, pendingCoveredBinding(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+86 more)

### Community 197 - "shipped-paths.ts"
Cohesion: 0.39
Nodes (7): blob(), exportSnapshot(), MODES, treeEntries(), TreeEntry, verifySnapshot(), walk()

### Community 198 - "remove-candidate.ts"
Cohesion: 0.08
Nodes (43): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+35 more)

### Community 199 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 200 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 202 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 203 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+21 more)

### Community 204 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 205 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 206 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "office-time.ts"
Cohesion: 0.07
Nodes (51): knowledgeOutbox(), clockOptions, day, Instant, milliseconds, minutes, seconds, lessonDecisionState() (+43 more)

### Community 216 - "limitFindings"
Cohesion: 0.83
Nodes (4): limitFindings(), apply(), reserve(), selection()

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `agents.ts`, `run-retrospective.ts`, `worker-runtime.ts`, `delivery-retry.ts`, `artifact`, `conversations/conversations.ts`, `coordination.ts`, `decide-review.ts`, `github/issue-publication.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `owned-artifact.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `readRepo`, `recover-native.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `read-inventory.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `github.ts`, `ITDeskBlockers.tsx`, `ref_node_sqlite`, `continue-access-only-plan.ts`, `ticket-stage-runner.ts`, `Role`, `work.ts`, `completedExecution`, `requireProof`, `projects.ts`, `scheduled-captures.ts`, `read-only-stop.ts`, `accessibility-sources.ts`, `scheduled-work.ts`, `.emit`, `readiness/failed-check-diagnosis.ts`, `currentAssignment`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `it-request.ts`, `ownedPath`, `features/workflow.ts`, `Offices`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `failed-native-archive.ts`, `classify-marked-commits.ts`, `original-evidence.ts`, `delivery-repairs.ts`, `engine.ts`, `MaintenanceRun`, `investigations/ledger.ts`, `cms-handoff/capture.ts`, `.getEffect`, `call-scope.ts`, `assignment-poll.ts`, `notifications.ts`, `time-readback.ts`, `scheduler.ts`, `offices.ts`, `delivery-recoveries.ts`, `source-review-evidence.ts`, `resume-after-sign-in.ts`, `bot-redo/reconcile.ts`, `ticket-evidence.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `enrollment-gate.ts`, `run.ts`, `brain-maintenance.ts`, `time-scope.ts`, `jira-time.ts`, `reconcileGitHubWrite`, `JiraIssuePublisher`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `http/commands.ts`, `github-workflows.ts`, `display-check.ts`, `assignment-prompt.ts`, `sanitize`, `maintenance/maintenance.ts`, `trial-proof.ts`, `supersedingDelivery`, `maintenance-readback.ts`, `outbox.ts`, `intent.ts`, `prewriter.ts`, `recover-read-only.ts`, `ref_node_crypto`, `deliveryInputSha256`, `unsent-time.ts`, `session-scope.ts`, `recover-source-scan.ts`, `scope-repair-resume.ts`, `HistoryRefusal`, `quota/assignment.ts`, `control-store.ts`, `follow-operations.ts`, `saved-prerequisite-handoff.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `process.ts`, `observe-projects.ts`, `github-delivery.ts`, `workflow-log/capture.ts`, `cost-ledger.ts`, `closeout-supervision-proof.ts`, `continue-unsealed-qa.ts`, `request.ts`, `scan`, `accept-stage-result.ts`, `shipped-paths.ts`, `remove-candidate.ts`, `Ticket`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.09526592635885447 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `agents.ts`, `worker-runtime.ts`, `ref_node_path`, `artifact`, `coordination.ts`, `github/issue-publication.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `index.ts`, `display-recheck.ts`, `recover-native.ts`, `admit-improvement.ts`, `deploy.ts`, `observed.ts`, `github.ts`, `ref_node_sqlite`, `continue-access-only-plan.ts`, `ticket-stage-runner.ts`, `change-scope.ts`, `service-health.ts`, `Role`, `requireProof`, `source-scan-archive.ts`, `accessibility-sources.ts`, `.emit`, `ref_zod`, `follow-worker.ts`, `currentAssignment`, `original-git.ts`, `features/workflow.ts`, `command.ts`, `hours-history.ts`, `failed-native-archive.ts`, `delivery-repairs.ts`, `engine.ts`, `MaintenanceRun`, `cms-handoff/capture.ts`, `.getEffect`, `call-scope.ts`, `notifications.ts`, `time-readback.ts`, `delivery-recoveries.ts`, `source-review-evidence.ts`, `ticket-evidence.ts`, `recovery-route.ts`, `brain-maintenance.ts`, `jira-time.ts`, `reconcileGitHubWrite`, `JiraIssuePublisher`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `session-bridge.ts`, `daily-cto.ts`, `http/commands.ts`, `candidate-build.ts`, `display-check.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `intent.ts`, `unsent-time.ts`, `move-aside.ts`, `recover-source-scan.ts`, `quota/assignment.ts`, `follow-operations.ts`, `saved-prerequisite-handoff.ts`, `poll-timings.ts`, `wiki-check.ts`, `github-delivery.ts`, `cost-ledger.ts`, `continue-unsealed-qa.ts`, `request.ts`, `shared.ts`, `connectWith`, `accept-stage-result.ts`, `remove-candidate.ts`, `salvage-worktree.ts`, `Ticket`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11212121212121212 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `activeEffectId`, `worker-runtime.ts`, `artifact`, `maintenance-readback.ts`, `outbox.ts`, `intent.ts`, `recover-read-only.ts`, `deliveryInputSha256`, `session-scope.ts`, `recover-native.ts`, `recover-source-scan.ts`, `scope-repair-resume.ts`, `HistoryRefusal`, `knowledge.ts`, `observed.ts`, `follow-operations.ts`, `ref_node_sqlite`, `saved-prerequisite-handoff.ts`, `Role`, `wiki-check.ts`, `completedExecution`, `run-accounting.ts`, `release-marker-policy.ts`, `github-delivery.ts`, `park-unadmitted-metadata.ts`, `scheduled-work.ts`, `.emit`, `readiness/failed-check-diagnosis.ts`, `closeout-supervision-proof.ts`, `continue-unsealed-qa.ts`, `currentAssignment`, `follow-worker.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `shared.ts`, `ownedPath`, `accept-stage-result.ts`, `remove-candidate.ts`, `github-check-selection.ts`, `failed-native-archive.ts`, `original-evidence.ts`, `delivery-repairs.ts`, `MaintenanceRun`, `quota-writer-attribution.ts`, `delivery-recoveries.ts`, `source-review-evidence.ts`, `bot-redo/reconcile.ts`, `recovery-route.ts`, `cms-handoff/ledger.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.02965682813161983 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05540960114640554 - nodes in this community are weakly interconnected._