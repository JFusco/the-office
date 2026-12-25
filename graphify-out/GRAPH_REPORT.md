# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2003 files · ~905,454 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11036 nodes · 52047 edges · 229 communities (220 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1507 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc7541bc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- OrgChart.tsx
- github.ts
- officeTime
- constellation-runtime.ts
- assertMetadataBinding
- Engine
- blocker-followups.ts
- OfficeSnapshot
- run-retrospective.ts
- weekly-rollup.ts
- park-writes.ts
- model-launches/inventory.ts
- read-only-stop.ts
- App.tsx
- worker-runtime.ts
- tracking-issue.ts
- work.ts
- decide-review.ts
- lesson-selection.ts
- retrospective-subject.ts
- telemetry/subscription/boundary.ts
- coordination-pump.ts
- metadata-admission.ts
- GitHubDelivery
- conversations/slack.ts
- failed-native-files.ts
- rate-limit-samples.ts
- transition-readback.ts
- knowledge/routes.ts
- judge-resumes.ts
- time-readback.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- accept-retrospective.ts
- observed.ts
- shared.ts
- Ticket
- ref_node_sqlite
- hasUncertainEffects
- ticket-stage-runner.ts
- outbox.ts
- app-config.ts
- source-scan-archive.ts
- display-check.ts
- goal-reviews.ts
- qa/assignment.ts
- intent.ts
- Offices
- accept-stage-result.ts
- incidents.ts
- it-specialist.ts
- windowFor
- digest
- pr-observation-graphql.ts
- .transaction
- ticket-evidence.ts
- http/commands.ts
- github-readiness.ts
- ref_node_util
- conversations/conversations.ts
- jira-reads.ts
- project-graphql.ts
- coordination.ts
- JiraIssuePublisher
- project-bindings-config.ts
- OfficeScene.tsx
- Coordinator
- ITDeskBlockers.tsx
- features/workflow.ts
- DeploymentFence
- action-facts.ts
- scan.ts
- github-delivery.ts
- credential-spans.ts
- push-destination.ts
- state-parts.ts
- run.ts
- MapView.tsx
- investigations/ledger.ts
- Outbox.tsx
- control-store.ts
- installation-token.ts
- activeEffectId
- delivery-retry.ts
- original-git.ts
- recovery-read-scope.ts
- route-activation.ts
- bot-redo/request.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- release-marker-stop.ts
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- marker-correction.ts
- knowledge.ts
- observe-prs.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- RecoveryReadEvidence
- transport.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- features/commands.ts
- agents.ts
- redactEvidence
- admit.ts
- resume-after-sign-in.ts
- jiraBinding
- readOwnedSessionArtifact
- provider-evidence.ts
- writer-admission.ts
- pre-tool-vendor-readback.ts
- bot-redo/ledger.ts
- incidents/routes.ts
- sanitize
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- admit-repair-waits.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- project-bindings.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- readiness/failed-check-diagnosis.ts
- stale-base-update.ts
- ref_node_crypto
- preferences-store.ts
- TelemetryPanel.tsx
- selectCurrentChecks
- verify-retirement.ts
- cms-handoff/capture.ts
- cost-ledger.ts
- ref_node_path
- session-scope.ts
- recorded-gh-command.ts
- metadata-context.ts
- validate_wiki_pr_body.cjs
- claude-session-inventory.ts
- reuse-quality.mjs
- brain-suggestion.ts
- handoff-admission.ts
- ownedPath
- HistoryBudget
- checkout-status.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- harnessDelivers
- trial-packet.ts
- ref_node_child_process
- prompts/conversations.ts
- provider-observation.ts
- wiki-observation.ts
- workflow-audit/audit.ts
- repair.ts
- projects.ts
- inspect.ts
- spawn-command.ts
- common.cjs
- process.ts
- daily-cto.ts
- write-inventory.ts
- deploy-command.ts
- telemetry/report.ts
- validate_pr_body.cjs
- .emit
- attested-metadata-advisories.ts
- original-evidence.ts
- ref_zod
- detail-html.cjs
- security.ts
- notifications.ts
- serve-graph.cjs
- scheduler.ts
- refusal-capture.ts
- resume-control.ts
- release-marker-policy.ts
- call-ledger.ts
- CommandFailure
- index.ts
- command-registry.ts
- pr-metadata.ts
- metadata-park-words.ts
- history-archive.ts
- scoped-read-report.ts
- pr-observation-shape.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- scheduled
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- moved-on-handoff-resolution.ts
- config.ts
- stop-reason.ts
- .getEffect
- pr-body.ts
- publisher-target.ts
- QuestionNotifications
- cms-source-coverage.ts
- cto-replacement-resolution.ts
- plan-competition.ts
- restoreInPlace
- holdReason
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 463 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 249 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (229 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+37 more)

### Community 1 - "OrgChart.tsx"
Cohesion: 0.13
Nodes (32): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+24 more)

### Community 2 - "github.ts"
Cohesion: 0.10
Nodes (25): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+17 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (133): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+125 more)

### Community 4 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (62): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+54 more)

### Community 5 - "assertMetadataBinding"
Cohesion: 0.13
Nodes (37): assertMetadataRecheckCardsCurrent(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), verifyCorrection() (+29 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.18
Nodes (29): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), vendorReadbackConversationHistory() (+21 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (124): ConversationDraft, handoffStatusLabel, SendMessage, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision() (+116 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (104): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+96 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (27): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), retire(), RollupResult (+19 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.06
Nodes (96): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+88 more)

### Community 12 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.13
Nodes (24): finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), Run, stoppedReadFailure(), StoppedReadTicket, WROTE_NOTHING (+16 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (79): OfficeProposal, RetrospectiveRecord, WeeklyRollup, activity, modes, TeamSettings(), TrialSummary(), Group (+71 more)

### Community 15 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentQuery(), assignmentSubject(), dispatchExposure(), prepareExposure(), checkedProjectKey() (+46 more)

### Community 16 - "tracking-issue.ts"
Cohesion: 0.04
Nodes (105): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), fixedPrewriter(), commentId(), CommentIntent, conversation() (+97 more)

### Community 17 - "work.ts"
Cohesion: 0.09
Nodes (27): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), pruneCompletedReads(), pruneStoredReads() (+19 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (95): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+87 more)

### Community 19 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (42): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+34 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (51): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), knowledgeChatPrompt(), chatRecords() (+43 more)

### Community 21 - "telemetry/subscription/boundary.ts"
Cohesion: 0.07
Nodes (49): examples(), rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+41 more)

### Community 22 - "coordination-pump.ts"
Cohesion: 0.18
Nodes (19): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), observePrerequisites(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations() (+11 more)

### Community 23 - "metadata-admission.ts"
Cohesion: 0.13
Nodes (40): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), Binding, historyBeforeWrite(), matchesBoundDescription() (+32 more)

### Community 24 - "GitHubDelivery"
Cohesion: 0.04
Nodes (156): currentOutbox(), refreshBacklogPromotionOutbox(), cleanupDeliveryScratch(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+148 more)

### Community 25 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (16): comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement() (+8 more)

### Community 26 - "failed-native-files.ts"
Cohesion: 0.03
Nodes (51): project, [projectId, jobId, ...extra], assert, { execFileSync }, exercise(), launch(), assert, { connect } (+43 more)

### Community 27 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (17): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, serviceIdentity (+9 more)

### Community 28 - "transition-readback.ts"
Cohesion: 0.09
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+22 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (58): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+50 more)

### Community 31 - "time-readback.ts"
Cohesion: 0.12
Nodes (20): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger (+12 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (64): [cmd,...rawArgs], ActiveRelease, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+56 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (102): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+94 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (64): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+56 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.09
Nodes (48): directions, meetingBrief(), harperContext(), suggestions(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+40 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (86): assessLessonGap(), assessment, sentence, assessments(), forLesson(), confirmedBy(), checkExistingWork(), coverageHead() (+78 more)

### Community 37 - "shared.ts"
Cohesion: 0.03
Nodes (140): placedAfter(), requeueSpentPreflight(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), recordCandidateCleanup() (+132 more)

### Community 38 - "Ticket"
Cohesion: 0.08
Nodes (37): jiraChatPrompt(), decisionHistory(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, jiraStagePrompt(), resolvedDecisionNote() (+29 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+59 more)

### Community 40 - "hasUncertainEffects"
Cohesion: 0.11
Nodes (36): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+28 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (81): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+73 more)

### Community 42 - "outbox.ts"
Cohesion: 0.04
Nodes (95): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+87 more)

### Community 43 - "app-config.ts"
Cohesion: 0.15
Nodes (29): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+21 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 45 - "display-check.ts"
Cohesion: 0.11
Nodes (21): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+13 more)

### Community 46 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (30): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+22 more)

### Community 47 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (33): runsInPrimaryCheckout(), stagePrompt(), METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), latestQA(), notPassedInLatestQA(), QACoverage (+25 more)

### Community 48 - "intent.ts"
Cohesion: 0.10
Nodes (31): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+23 more)

### Community 49 - "Offices"
Cohesion: 0.12
Nodes (9): connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, recoveryReadProject(), Offices (+1 more)

### Community 50 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (104): currentBoundWorker(), readBoundRecovery(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), legacyRecovery() (+96 more)

### Community 51 - "incidents.ts"
Cohesion: 0.07
Nodes (61): deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure() (+53 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+16 more)

### Community 53 - "windowFor"
Cohesion: 0.60
Nodes (5): windowFor(), date(), index(), invalid(), take()

### Community 54 - "digest"
Cohesion: 0.04
Nodes (90): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter() (+82 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - ".transaction"
Cohesion: 0.09
Nodes (28): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS (+20 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (26): attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+18 more)

### Community 58 - "http/commands.ts"
Cohesion: 0.10
Nodes (33): configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+25 more)

### Community 59 - "github-readiness.ts"
Cohesion: 0.11
Nodes (34): findingsBlock(), nextJobStage(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), AdoptionBinding, assertAutomationAuthority(), guardBoardMerge() (+26 more)

### Community 60 - "ref_node_util"
Cohesion: 0.05
Nodes (84): readBoundResult(), inspect(), assertOriginal(), recoverCompletedQuota(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, requireDeliveryAuthority() (+76 more)

### Community 61 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (40): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+32 more)

### Community 62 - "jira-reads.ts"
Cohesion: 0.10
Nodes (34): intakeEnumeration(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait() (+26 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.08
Nodes (71): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+63 more)

### Community 64 - "coordination.ts"
Cohesion: 0.15
Nodes (18): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointWindow(), dueAt() (+10 more)

### Community 65 - "JiraIssuePublisher"
Cohesion: 0.19
Nodes (4): contentSchema(), JiraIssuePublisher, jiraText(), publicationDescription()

### Community 66 - "project-bindings-config.ts"
Cohesion: 0.13
Nodes (30): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), document(), transitionWithComment() (+22 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 69 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics() (+10 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.06
Nodes (67): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+59 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "action-facts.ts"
Cohesion: 0.08
Nodes (33): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+25 more)

### Community 73 - "scan.ts"
Cohesion: 0.33
Nodes (12): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, ExaminedPR, isRow(), maintenance() (+4 more)

### Community 74 - "github-delivery.ts"
Cohesion: 0.03
Nodes (124): BasePreflightBoardRetry, exhaustBasePreflight(), NOT_AT_TARGET, writerRestartInstruction(), writerRestartCounts(), activeRetry(), assertNoModelFallback(), enterBoundRetry() (+116 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "push-destination.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 77 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): snapshot(), snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+18 more)

### Community 78 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, NOTIFY_HELPER, OFFICE_FIX_PROMPT (+18 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.05
Nodes (68): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+60 more)

### Community 80 - "investigations/ledger.ts"
Cohesion: 0.14
Nodes (28): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+20 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.11
Nodes (22): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+14 more)

### Community 82 - "control-store.ts"
Cohesion: 0.09
Nodes (14): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+6 more)

### Community 83 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 84 - "activeEffectId"
Cohesion: 0.06
Nodes (107): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+99 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+37 more)

### Community 86 - "original-git.ts"
Cohesion: 0.11
Nodes (42): CheckoutMismatch, readSuffix(), fetchMissingTips(), Candidate, checkAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+30 more)

### Community 88 - "route-activation.ts"
Cohesion: 0.15
Nodes (23): ActiveEntry, RollbackEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+15 more)

### Community 89 - "bot-redo/request.ts"
Cohesion: 0.11
Nodes (41): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+33 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (46): CommentReceipt, bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState() (+38 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.11
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 92 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (45): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+37 more)

### Community 94 - "service-health.ts"
Cohesion: 0.07
Nodes (36): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+28 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (74): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource() (+66 more)

### Community 96 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 97 - "release-marker-stop.ts"
Cohesion: 0.11
Nodes (31): Classification, assertMappedCheckout(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf() (+23 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.10
Nodes (42): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+34 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image() (+13 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (32): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+24 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.11
Nodes (33): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), correctionChecks(), HISTORY_SENSITIVE (+25 more)

### Community 104 - "knowledge.ts"
Cohesion: 0.08
Nodes (36): learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, AssignmentLookups, Binding, lookupInstructions(), LookupJournal (+28 more)

### Community 105 - "observe-prs.ts"
Cohesion: 0.25
Nodes (14): retireBotClosedPRs(), resumeProviderReviews(), observe(), settleOwnerMergedStopped(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait() (+6 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.09
Nodes (43): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+35 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (47): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+39 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 114 - "transport.ts"
Cohesion: 0.16
Nodes (14): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap (+6 more)

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.08
Nodes (55): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+47 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.10
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "features/commands.ts"
Cohesion: 0.19
Nodes (28): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), planningContext(), draftAccessWait(), draftCaptureRetryOption(), failedDraftCapture() (+20 more)

### Community 122 - "agents.ts"
Cohesion: 0.05
Nodes (56): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, canFileGithubIssue(), followupAction(), githubFollowupPrompt() (+48 more)

### Community 123 - "redactEvidence"
Cohesion: 0.13
Nodes (28): boundedEvidence(), digest(), fingerprint(), normalizeCause(), IncidentCollector, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN (+20 more)

### Community 124 - "admit.ts"
Cohesion: 0.13
Nodes (26): controller, messages, Provider, codexNotifyArguments(), account(), codexRevision(), emailAddress, expiration() (+18 more)

### Community 125 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 126 - "jiraBinding"
Cohesion: 0.19
Nodes (30): resolveBlockedTransition(), findComment(), LiveIssue, readIssue(), readIssues(), jira(), commentDecision(), commentRefused() (+22 more)

### Community 127 - "readOwnedSessionArtifact"
Cohesion: 0.30
Nodes (10): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), read(), acceptedCheckpointResult() (+2 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 129 - "writer-admission.ts"
Cohesion: 0.18
Nodes (29): pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 130 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+32 more)

### Community 131 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (23): retirable(), observeFailedMergeChecks(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), stalePublisher(), adoptionFor() (+15 more)

### Community 132 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (54): actionFacts(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+46 more)

### Community 133 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), assertCandidateScope() (+79 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (45): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+37 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "admit-repair-waits.ts"
Cohesion: 0.18
Nodes (15): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+7 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (46): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+38 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.12
Nodes (25): sourceGap, coverage, origin, sourceMarker, receipt, recheckProof(), sourceStop(), priorComparisons() (+17 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "project-bindings.ts"
Cohesion: 0.09
Nodes (39): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+31 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.04
Nodes (83): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), CompletionReader, add(), CodexRequest (+75 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (33): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), completedPredecessors(), decodeYaml(), nativePredecessors() (+25 more)

### Community 146 - "stale-base-update.ts"
Cohesion: 0.07
Nodes (66): assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), inspectionOverrides(), namedRepairIds(), retiredStageClaim(), METADATA_FINDING, verifyConflictTarget(), clearHandoffOwner() (+58 more)

### Community 147 - "ref_node_crypto"
Cohesion: 0.10
Nodes (50): admissionBlocker(), compatible(), dependencyEligibility(), issueKey(), validatePrerequisites(), prerequisitesMet(), packedConsumerPnpmRepair(), sha256() (+42 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+27 more)

### Community 150 - "selectCurrentChecks"
Cohesion: 0.15
Nodes (24): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+16 more)

### Community 151 - "verify-retirement.ts"
Cohesion: 0.25
Nodes (16): matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers(), fixedHandoffObservation() (+8 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 153 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 154 - "ref_node_path"
Cohesion: 0.04
Nodes (56): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+48 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "metadata-context.ts"
Cohesion: 0.21
Nodes (21): verifyAttestedPostWrite(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), currentAttestedRecheck(), correctionHeads(), published(), validCorrectionHistory() (+13 more)

### Community 158 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 161 - "brain-suggestion.ts"
Cohesion: 0.10
Nodes (22): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, previewResult, PrivatePreview, safe(), suggestion, text (+14 more)

### Community 162 - "handoff-admission.ts"
Cohesion: 0.13
Nodes (26): actionKey(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing(), Execution (+18 more)

### Community 163 - "ownedPath"
Cohesion: 0.04
Nodes (123): reviewedImplementer(), scratchInstructions(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions (+115 more)

### Community 165 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 168 - "harnessDelivers"
Cohesion: 0.04
Nodes (105): nextAttemptAt(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity (+97 more)

### Community 169 - "trial-packet.ts"
Cohesion: 0.10
Nodes (28): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry() (+20 more)

### Community 170 - "ref_node_child_process"
Cohesion: 0.11
Nodes (24): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+16 more)

### Community 171 - "prompts/conversations.ts"
Cohesion: 0.11
Nodes (18): ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT (+10 more)

### Community 172 - "provider-observation.ts"
Cohesion: 0.12
Nodes (29): correlatedBuild(), miss(), retryReadOnlyStops(), eligible(), observeDeliveryMethods(), qualityDefinitions, Azure, azurePipelines() (+21 more)

### Community 173 - "wiki-observation.ts"
Cohesion: 0.13
Nodes (21): commit(), positiveProviderId(), workflowComparison(), recordObservedAction(), wikiRepair, checks, checkWikiMerge(), earlierChecker (+13 more)

### Community 174 - "workflow-audit/audit.ts"
Cohesion: 0.19
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+10 more)

### Community 175 - "repair.ts"
Cohesion: 0.07
Nodes (63): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+55 more)

### Community 176 - "projects.ts"
Cohesion: 0.06
Nodes (64): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+56 more)

### Community 177 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.10
Nodes (31): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+23 more)

### Community 179 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 180 - "process.ts"
Cohesion: 0.06
Nodes (71): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+63 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.09
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+17 more)

### Community 182 - "write-inventory.ts"
Cohesion: 0.16
Nodes (10): ENDED, gatedStages(), workerDrainRefusal(), boardAction(), InventoryEntry, Publisher, worker(), WRITE_INVENTORY (+2 more)

### Community 183 - "deploy-command.ts"
Cohesion: 0.07
Nodes (51): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+43 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): CostEntry, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - ".emit"
Cohesion: 0.04
Nodes (83): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+75 more)

### Community 187 - "attested-metadata-advisories.ts"
Cohesion: 0.35
Nodes (10): reviewedDescription(), acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), conflictMetadataAdvisories(), uniquelyAdvisory(), onlyMetadataAdvisories() (+2 more)

### Community 188 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 189 - "ref_zod"
Cohesion: 0.06
Nodes (52): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), publisherReviewEvidence() (+44 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.25
Nodes (5): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 191 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 192 - "notifications.ts"
Cohesion: 0.09
Nodes (29): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+21 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 195 - "refusal-capture.ts"
Cohesion: 0.27
Nodes (5): QuotaGovernor, Resource, CapturedFailure, captures, GitHubRefusalEvidence

### Community 196 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 197 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 198 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 199 - "CommandFailure"
Cohesion: 0.12
Nodes (22): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+14 more)

### Community 200 - "index.ts"
Cohesion: 0.06
Nodes (52): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+44 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "pr-metadata.ts"
Cohesion: 0.15
Nodes (21): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), PatchReadSink (+13 more)

### Community 203 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 204 - "history-archive.ts"
Cohesion: 0.36
Nodes (7): RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 205 - "scoped-read-report.ts"
Cohesion: 0.29
Nodes (6): SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, EditReceipt

### Community 206 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (20): githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR(), mapped() (+12 more)

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 216 - "moved-on-handoff-resolution.ts"
Cohesion: 0.33
Nodes (6): droppedRetrospectiveSource(), handoffReceipt(), MOVED_ON_HANDOFF, movedOnHandoffResolution(), bindings(), localReadActions

### Community 217 - "config.ts"
Cohesion: 0.15
Nodes (31): readEvidence(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure(), automaticEnabled(), automaticFeature(), FeaturePlanningBindings, FeaturePlanningConfig (+23 more)

### Community 218 - "stop-reason.ts"
Cohesion: 0.29
Nodes (6): OPEN_FINDINGS_STOP, SourceClosed, classifyStop(), Counts, planningCheck, planningHold

### Community 219 - ".getEffect"
Cohesion: 0.02
Nodes (203): NOT_LANDED_SETTLE_MS, settleNotLanded(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline() (+195 more)

### Community 220 - "pr-body.ts"
Cohesion: 0.39
Nodes (7): commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent, prContent()

### Community 221 - "publisher-target.ts"
Cohesion: 0.39
Nodes (7): inspectTarget(), oid(), proveAdvance(), PublisherTargetNotClean, requireClean(), Target, TEST_MERGE_MISMATCH

### Community 223 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (11): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+3 more)

### Community 224 - "cto-replacement-resolution.ts"
Cohesion: 0.70
Nodes (3): ctoInputIdentityMatches(), ctoInputRecovered(), ctoReplacementResolution()

### Community 226 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 227 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 228 - "holdReason"
Cohesion: 0.04
Nodes (147): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+139 more)

### Community 229 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `github.ts`, `Engine`, `blocker-followups.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `weekly-rollup.ts`, `park-writes.ts`, `read-only-stop.ts`, `worker-runtime.ts`, `tracking-issue.ts`, `work.ts`, `lesson-selection.ts`, `retrospective-subject.ts`, `coordination-pump.ts`, `metadata-admission.ts`, `GitHubDelivery`, `conversations/slack.ts`, `failed-native-files.ts`, `transition-readback.ts`, `knowledge/routes.ts`, `judge-resumes.ts`, `time-readback.ts`, `deploy.ts`, `resume-arrivals.ts`, `accept-retrospective.ts`, `observed.ts`, `Ticket`, `ref_node_sqlite`, `hasUncertainEffects`, `ticket-stage-runner.ts`, `outbox.ts`, `app-config.ts`, `goal-reviews.ts`, `qa/assignment.ts`, `intent.ts`, `Offices`, `accept-stage-result.ts`, `incidents.ts`, `it-specialist.ts`, `digest`, `.transaction`, `ticket-evidence.ts`, `http/commands.ts`, `github-readiness.ts`, `ref_node_util`, `conversations/conversations.ts`, `jira-reads.ts`, `project-graphql.ts`, `coordination.ts`, `JiraIssuePublisher`, `project-bindings-config.ts`, `ITDeskBlockers.tsx`, `features/workflow.ts`, `action-facts.ts`, `github-delivery.ts`, `state-parts.ts`, `run.ts`, `investigations/ledger.ts`, `control-store.ts`, `activeEffectId`, `delivery-retry.ts`, `original-git.ts`, `route-activation.ts`, `bot-redo/request.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `indeterminate`, `scheduled-captures.ts`, `source-review-evidence.ts`, `release-marker-stop.ts`, `time-scope.ts`, `remove-candidate.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `knowledge.ts`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `features/commands.ts`, `agents.ts`, `resume-after-sign-in.ts`, `jiraBinding`, `readOwnedSessionArtifact`, `writer-admission.ts`, `pre-tool-vendor-readback.ts`, `bot-redo/ledger.ts`, `incidents/routes.ts`, `sanitize`, `promotion-pr.ts`, `admit-repair-waits.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `project-bindings.ts`, `run-accounting.ts`, `it-request.ts`, `readiness/failed-check-diagnosis.ts`, `stale-base-update.ts`, `ref_node_crypto`, `verify-retirement.ts`, `cms-handoff/capture.ts`, `cost-ledger.ts`, `ref_node_path`, `metadata-context.ts`, `brain-suggestion.ts`, `ownedPath`, `harnessDelivers`, `trial-packet.ts`, `prompts/conversations.ts`, `provider-observation.ts`, `wiki-observation.ts`, `inspect.ts`, `process.ts`, `write-inventory.ts`, `.emit`, `attested-metadata-advisories.ts`, `original-evidence.ts`, `ref_zod`, `notifications.ts`, `scheduler.ts`, `resume-control.ts`, `index.ts`, `pr-metadata.ts`, `moved-on-handoff-resolution.ts`, `config.ts`, `.getEffect`, `pr-body.ts`, `QuestionNotifications`, `cto-replacement-resolution.ts`, `holdReason`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07547169811320754 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `writer-admission.ts`, `bot-redo/ledger.ts`, `officeTime`, `assertMetadataBinding`, `sanitize`, `OfficeSnapshot`, `run-retrospective.ts`, `park-writes.ts`, `App.tsx`, `tracking-issue.ts`, `readiness/failed-check-diagnosis.ts`, `stale-base-update.ts`, `ref_node_crypto`, `retrospective-subject.ts`, `decide-review.ts`, `selectCurrentChecks`, `verify-retirement.ts`, `GitHubDelivery`, `metadata-admission.ts`, `ref_node_path`, `coordination-pump.ts`, `metadata-context.ts`, `resume-arrivals.ts`, `ownedPath`, `hasUncertainEffects`, `harnessDelivers`, `outbox.ts`, `ticket-stage-runner.ts`, `goal-reviews.ts`, `qa/assignment.ts`, `inspect.ts`, `accept-stage-result.ts`, `incidents.ts`, `it-specialist.ts`, `digest`, `.emit`, `attested-metadata-advisories.ts`, `ref_node_util`, `ref_zod`, `github-readiness.ts`, `project-graphql.ts`, `original-evidence.ts`, `scheduler.ts`, `CommandFailure`, `scan.ts`, `github-delivery.ts`, `activeEffectId`, `delivery-retry.ts`, `original-git.ts`, `recovery-read-scope.ts`, `bot-redo/request.ts`, `.getEffect`, `pr-body.ts`, `publisher-target.ts`, `release-marker-stop.ts`, `plan-competition.ts`, `remove-candidate.ts`, `holdReason`, `marker-correction.ts`, `observe-prs.ts`, `observe-github-merges.ts`, `call-scope.ts`, `HistoryRefusal`, `agents.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `OrgChart.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12692307692307692 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github.ts`, `pre-tool-vendor-readback.ts`, `incidents/routes.ts`, `sanitize`, `weekly-rollup.ts`, `maintenance/maintenance.ts`, `project-bindings.ts`, `worker-runtime.ts`, `tracking-issue.ts`, `ref_node_crypto`, `coordination-pump.ts`, `cms-handoff/capture.ts`, `cost-ledger.ts`, `failed-native-files.ts`, `ref_node_path`, `transition-readback.ts`, `knowledge/routes.ts`, `rate-limit-samples.ts`, `time-readback.ts`, `conversations/slack.ts`, `deploy.ts`, `observed.ts`, `shared.ts`, `Ticket`, `ref_node_sqlite`, `harnessDelivers`, `ticket-stage-runner.ts`, `provider-observation.ts`, `wiki-observation.ts`, `source-scan-archive.ts`, `intent.ts`, `projects.ts`, `digest`, `deploy-command.ts`, `.transaction`, `ticket-evidence.ts`, `.emit`, `github-readiness.ts`, `http/commands.ts`, `ref_zod`, `ref_node_util`, `project-graphql.ts`, `notifications.ts`, `JiraIssuePublisher`, `project-bindings-config.ts`, `coordination.ts`, `resume-control.ts`, `features/workflow.ts`, `CommandFailure`, `index.ts`, `action-facts.ts`, `github-delivery.ts`, `command-registry.ts`, `activeEffectId`, `original-git.ts`, `bot-redo/request.ts`, `.getEffect`, `pr-body.ts`, `poll-timings.ts`, `service-health.ts`, `source-review-evidence.ts`, `time-scope.ts`, `remove-candidate.ts`, `holdReason`, `marker-correction.ts`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `agents.ts`, `admit.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `github.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09634146341463415 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05571985481919613 - nodes in this community are weakly interconnected._