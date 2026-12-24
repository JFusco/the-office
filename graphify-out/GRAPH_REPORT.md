# Graph Report - the-office  (2026-12-24)

## Corpus Check
- 1973 files · ~894,354 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10866 nodes · 51476 edges · 231 communities (223 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1500 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03358e6d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- covered-alert/observe.ts
- officeTime
- bot-redo/reconcile.ts
- digest
- quota-governor.ts
- knowledge.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- metadata-recheck-cards.ts
- MapView.tsx
- read-only-stop.ts
- App.tsx
- lesson-selection.ts
- Store
- work.ts
- decide-review.ts
- jiraBinding
- retrospective-subject.ts
- Goals.tsx
- coordination-pump.ts
- office-time.ts
- assignment-poll.ts
- notifications.ts
- Ticket
- shared.ts
- redactEvidence
- learningDigest
- judge-resumes.ts
- process.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- checkedProjectKey
- TicketJob
- agents.ts
- ref_node_sqlite
- accept-retrospective.ts
- ticket-stage-runner.ts
- jira-stage.ts
- control-store.ts
- classify-marked-commits.ts
- incidents.ts
- Coordinator
- github-proof.ts
- deploy-command.ts
- Offices
- delivery-repairs.ts
- stopped-record.ts
- it-specialist.ts
- windowFor
- sanitizeObject
- pr-observation-graphql.ts
- features/commands.ts
- ticket-evidence.ts
- unsettledEffects
- github-delivery.ts
- worker-runtime.ts
- marker-correction.ts
- retired-completion.ts
- activeEffectId
- return-to-pickup.ts
- store.ts
- .save
- OfficeScene.tsx
- goal-reviews.ts
- ServiceHealthPanel.tsx
- features.ts
- DeploymentFence
- metadata-park-words.ts
- FeatureError
- rate-limit-samples.ts
- credential-spans.ts
- trial-pr-edit.ts
- MaintenanceRun
- board-preflight.ts
- DrawerTopic.tsx
- run.ts
- outbox.ts
- repair.ts
- route-activation.ts
- .emit
- delivery-retry.ts
- original-git.ts
- workKey
- readBoundedNoFollowSync
- bot-redo/ledger.ts
- trial-comment.ts
- poll-timings.ts
- jira-attempts.ts
- scheduled-captures.ts
- service-health.ts
- accessibility-sources.ts
- QuestionStepper.tsx
- provider-observation.ts
- time-scope.ts
- run-accounting.ts
- recorded-gh-command.ts
- inspect.ts
- github.ts
- marker-correction-task.ts
- RecoveryReadEvidence
- continue-ownership-read.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- recovery-read-scope.ts
- original-cache.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- audit.ts
- request-contract.ts
- blocker-followups.ts
- identity-runtime.ts
- sign-in-unpark.ts
- api-routes.ts
- remove-candidate.ts
- provider-evidence.ts
- quota-writer-attribution.ts
- retry-binding.ts
- projects.ts
- display-check.ts
- work-results.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- writer-admission.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- azure.ts
- retired-links.cjs
- telemetry.ts
- it-request.ts
- pnpm-age-violation.ts
- currentAssignment
- enrollment-gate.ts
- preferences-store.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- bareSpans
- ref_zod
- unsent-time.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- interrupted-work-recovery.ts
- unit-test-scope.mjs
- claude-session-inventory.ts
- coordination.ts
- request.ts
- .getEffect
- decide-review.ts
- Execute
- security.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- publish-pr.ts
- json-layers.ts
- ref_node_child_process
- app-config.ts
- .transaction
- bare-value.ts
- lifecycle/contract.ts
- delivery.ts
- initiative/candidate.ts
- transport.ts
- spawn-command.ts
- GitHubDelivery
- incidents/routes.ts
- daily-cto.ts
- trial-packet.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- lesson-digest.ts
- release-marker-policy.ts
- projectPolicy
- detail-html.cjs
- compare-handoffs.ts
- engine.ts
- serve-graph.cjs
- scheduler.ts
- index.ts
- redact-evidence.ts
- validate_wiki_pr_body.cjs
- codex-rollout.ts
- wiki-check.ts
- intent.ts
- connectWith
- scan.ts
- contracts/failed-check-diagnosis.ts
- run-usage.ts
- reuse-quality.mjs
- restoreInPlace
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- install-service.mjs
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- action-maintenance.ts
- ref_node_crypto
- checkout-status.ts
- edit-qualification.ts
- cost-totals.ts
- JiraWorklogTransport
- SessionBridge
- upstream-window.ts
- hours-history.ts
- failed-check-execution.ts
- ref_node_path
- source-comparison-packet.ts
- cms-handoff/selection.ts
- schema-refusal.ts
- assessment.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 771 edges
2. `TicketJob` - 461 edges
3. `digest()` - 396 edges
4. `GitHubDelivery` - 247 edges
5. `command()` - 216 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 165 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (231 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (55): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+47 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 2 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (38): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent() (+30 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (104): officeTime(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, Outbox(), slackMessageStatus(), SlackDeliveryCard() (+96 more)

### Community 4 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (17): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+9 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (142): assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+134 more)

### Community 6 - "quota-governor.ts"
Cohesion: 0.09
Nodes (24): GitHubMonitor, backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaHold (+16 more)

### Community 7 - "knowledge.ts"
Cohesion: 0.06
Nodes (49): read(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, AssignmentLookups, assignmentLookups, Binding (+41 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (117): TeamView, vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), outboxStop(), groups, ctoInputFailure() (+109 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (101): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+93 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (56): assessLessonGap(), assessment, sentence, brainMaintenance(), PUBLICATION_EVIDENCE, checkExistingWork(), coverageHead(), read() (+48 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (73): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), REVIEWABLE, activeMetadataPark(), finishMetadataPark() (+65 more)

### Community 12 - "MapView.tsx"
Cohesion: 0.06
Nodes (63): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+55 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+26 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (65): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+57 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (50): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+42 more)

### Community 16 - "Store"
Cohesion: 0.04
Nodes (107): Execute, coveredIssueReadback(), closure(), comment(), coveredSubjects(), CommentIntent, HarnessEffect, harnessEffect() (+99 more)

### Community 17 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+92 more)

### Community 19 - "jiraBinding"
Cohesion: 0.13
Nodes (14): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+6 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (49): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+41 more)

### Community 21 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): officeDate(), CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+13 more)

### Community 22 - "coordination-pump.ts"
Cohesion: 0.13
Nodes (30): compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites() (+22 more)

### Community 23 - "office-time.ts"
Cohesion: 0.10
Nodes (34): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+26 more)

### Community 24 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (146): refreshBacklogPromotionOutbox(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), Admission, admit(), admitReadyCards(), IntakeContext (+138 more)

### Community 25 - "notifications.ts"
Cohesion: 0.06
Nodes (44): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+36 more)

### Community 26 - "Ticket"
Cohesion: 0.07
Nodes (44): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+36 more)

### Community 27 - "shared.ts"
Cohesion: 0.03
Nodes (133): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+125 more)

### Community 28 - "redactEvidence"
Cohesion: 0.06
Nodes (51): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+43 more)

### Community 29 - "learningDigest"
Cohesion: 0.06
Nodes (47): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+39 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (57): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentChange (+49 more)

### Community 31 - "process.ts"
Cohesion: 0.06
Nodes (49): [id, job, ...extra], project, Execute, PrCommentReceipt, PublishedPR, projectData(), providers, summary (+41 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, ActiveRelease, readActiveRelease(), writeDurableIfAbsent(), recordActive(), releasePaths(), approvedReview() (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (61): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+53 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility (+67 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.11
Nodes (42): initiativePolicy, harperContext(), suggestions(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches() (+34 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.07
Nodes (78): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), approvedGap(), coverageGuidance() (+70 more)

### Community 37 - "TicketJob"
Cohesion: 0.07
Nodes (57): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+49 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (83): ConversationResultSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext(), stageInstructions (+75 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (76): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+68 more)

### Community 40 - "accept-retrospective.ts"
Cohesion: 0.10
Nodes (31): concernsInvestigation(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction (+23 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (64): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+56 more)

### Community 42 - "jira-stage.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+62 more)

### Community 43 - "control-store.ts"
Cohesion: 0.07
Nodes (26): DATA, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, PartRow, partSize() (+18 more)

### Community 44 - "classify-marked-commits.ts"
Cohesion: 0.09
Nodes (35): Classification, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 45 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), incidentId() (+47 more)

### Community 46 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 47 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (67): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+59 more)

### Community 49 - "Offices"
Cohesion: 0.10
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "delivery-repairs.ts"
Cohesion: 0.08
Nodes (45): readQuotaCandidate(), quotaLinkedPR(), identity, input, publishedConflict(), CheckoutMismatch, removeAdoptedClone(), namedRepairIds() (+37 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+53 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.08
Nodes (39): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+31 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "sanitizeObject"
Cohesion: 0.18
Nodes (26): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+18 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "features/commands.ts"
Cohesion: 0.19
Nodes (30): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), PRIVATE_DRAFT_READY (+22 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (22): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+14 more)

### Community 58 - "unsettledEffects"
Cohesion: 0.06
Nodes (53): harperRequests(), nativeRecoveryAuthority(), dailyCheckpointRoute(), file, project, root, projectById(), checkFailedNative() (+45 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.04
Nodes (142): readBoundRecovery(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), handsOff() (+134 more)

### Community 60 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (65): candidateWorkspaceEnvironment(), dispatchExposure(), prepareExposure(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+57 more)

### Community 61 - "marker-correction.ts"
Cohesion: 0.15
Nodes (27): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+19 more)

### Community 62 - "retired-completion.ts"
Cohesion: 0.12
Nodes (22): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion (+14 more)

### Community 63 - "activeEffectId"
Cohesion: 0.06
Nodes (95): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite() (+87 more)

### Community 64 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (18): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+10 more)

### Community 65 - "store.ts"
Cohesion: 0.04
Nodes (79): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+71 more)

### Community 66 - ".save"
Cohesion: 0.07
Nodes (73): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+65 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+58 more)

### Community 68 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (31): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake() (+23 more)

### Community 69 - "ServiceHealthPanel.tsx"
Cohesion: 0.12
Nodes (29): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), DailyCTOSummary, deskBlockerSummary(), DeskRecord, reason(), itAgent() (+21 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), assertEnrollable(), GitHubFeaturePublisher (+49 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 73 - "FeatureError"
Cohesion: 0.13
Nodes (25): DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity, manifestFromPlan() (+17 more)

### Community 74 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (21): GraphqlAnswer, graphqlAnswer(), responseBody(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS (+13 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 76 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (31): CommentReceipt, PIN_COURIER_PR_QUERY, editPatchTarget(), EditTrialPacket, describeReads(), SCOPED_READS, ScopedRead, ScopedReadName (+23 more)

### Community 77 - "MaintenanceRun"
Cohesion: 0.06
Nodes (65): currentOutbox(), vendorReadbackConversationHistory(), deliveryRetryDecisions(), followupAction(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions (+57 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.06
Nodes (99): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), writerRestartPending(), hasOrdinaryLaneWrite(), hasLaneEffect() (+91 more)

### Community 79 - "DrawerTopic.tsx"
Cohesion: 0.05
Nodes (61): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+53 more)

### Community 80 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 81 - "outbox.ts"
Cohesion: 0.08
Nodes (41): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+33 more)

### Community 82 - "repair.ts"
Cohesion: 0.17
Nodes (24): JobTimes, acceptedWriter(), completedAfter(), commit, distinct(), repairInventory(), boundRetry(), compatibleMode() (+16 more)

### Community 83 - "route-activation.ts"
Cohesion: 0.08
Nodes (47): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding() (+39 more)

### Community 84 - ".emit"
Cohesion: 0.10
Nodes (40): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), admitPublisherRecovery() (+32 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (41): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+33 more)

### Community 86 - "original-git.ts"
Cohesion: 0.16
Nodes (33): fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), Git, hasCommit(), isSha() (+25 more)

### Community 87 - "workKey"
Cohesion: 0.18
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+13 more)

### Community 88 - "readBoundedNoFollowSync"
Cohesion: 0.09
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 89 - "bot-redo/ledger.ts"
Cohesion: 0.41
Nodes (11): belongsTo(), botOf(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+3 more)

### Community 90 - "trial-comment.ts"
Cohesion: 0.13
Nodes (36): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+28 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "jira-attempts.ts"
Cohesion: 0.13
Nodes (22): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+14 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+44 more)

### Community 94 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, ProviderStatusChecks, claudeSignedOut() (+12 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (82): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+74 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (27): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+19 more)

### Community 97 - "provider-observation.ts"
Cohesion: 0.15
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 99 - "run-accounting.ts"
Cohesion: 0.16
Nodes (20): BoundedRead, done(), readBoundedNoFollow(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting() (+12 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "inspect.ts"
Cohesion: 0.14
Nodes (20): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+12 more)

### Community 102 - "github.ts"
Cohesion: 0.07
Nodes (59): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns() (+51 more)

### Community 103 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (37): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+29 more)

### Community 105 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (44): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+36 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.15
Nodes (31): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+23 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 113 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+38 more)

### Community 114 - "original-cache.ts"
Cohesion: 0.22
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+3 more)

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.09
Nodes (53): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+45 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (23): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+15 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "audit.ts"
Cohesion: 0.12
Nodes (30): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+22 more)

### Community 122 - "request-contract.ts"
Cohesion: 0.33
Nodes (7): contractCli(), Category, enabled(), Provider, sha(), workerContract(), WorkerContractFailure

### Community 123 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (79): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution() (+71 more)

### Community 124 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (35): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+27 more)

### Community 125 - "sign-in-unpark.ts"
Cohesion: 0.08
Nodes (40): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), officeRefusedQA(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+32 more)

### Community 126 - "api-routes.ts"
Cohesion: 0.16
Nodes (18): implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git() (+10 more)

### Community 127 - "remove-candidate.ts"
Cohesion: 0.06
Nodes (60): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+52 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 129 - "quota-writer-attribution.ts"
Cohesion: 0.22
Nodes (15): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+7 more)

### Community 130 - "retry-binding.ts"
Cohesion: 0.28
Nodes (14): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+6 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (65): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+57 more)

### Community 132 - "display-check.ts"
Cohesion: 0.06
Nodes (68): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+60 more)

### Community 133 - "work-results.ts"
Cohesion: 0.12
Nodes (22): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+14 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.14
Nodes (30): Azure, AzureRead, containedIn(), observeProductionDeploy(), alreadyPromoted(), canonicalOrganization(), covers(), hasPromotionReceiptToCheck() (+22 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 137 - "writer-admission.ts"
Cohesion: 0.25
Nodes (21): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+13 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (39): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+31 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (15): priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "azure.ts"
Cohesion: 0.15
Nodes (25): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+17 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "telemetry.ts"
Cohesion: 0.10
Nodes (25): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+17 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "currentAssignment"
Cohesion: 0.04
Nodes (112): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+104 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.14
Nodes (29): IntakeRequest, approvedDelivery(), bindDelivery(), featureEffectGate(), discoveryPrompt(), planPrompt(), assertFeatureGate(), bindFeature() (+21 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+1 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (36): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+28 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (17): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+9 more)

### Community 151 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 154 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 158 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "coordination.ts"
Cohesion: 0.08
Nodes (31): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+23 more)

### Community 161 - "request.ts"
Cohesion: 0.14
Nodes (22): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+14 more)

### Community 162 - ".getEffect"
Cohesion: 0.05
Nodes (69): settleNotLanded(), rejectStalePromotions(), CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), retirePreparedParkWrites() (+61 more)

### Community 163 - "decide-review.ts"
Cohesion: 0.06
Nodes (105): reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+97 more)

### Community 164 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 165 - "security.ts"
Cohesion: 0.05
Nodes (62): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+54 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "publish-pr.ts"
Cohesion: 0.08
Nodes (44): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+36 more)

### Community 169 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 170 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "app-config.ts"
Cohesion: 0.30
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 172 - ".transaction"
Cohesion: 0.10
Nodes (35): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), artifactPath(), digest(), document(), featureRoot() (+27 more)

### Community 173 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 174 - "lifecycle/contract.ts"
Cohesion: 0.22
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 175 - "delivery.ts"
Cohesion: 0.15
Nodes (26): jobTimes(), event(), undated(), hash(), member, Member, delivery(), FindingStatus (+18 more)

### Community 176 - "initiative/candidate.ts"
Cohesion: 0.49
Nodes (9): checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor() (+1 more)

### Community 177 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.13
Nodes (18): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup() (+10 more)

### Community 179 - "GitHubDelivery"
Cohesion: 0.05
Nodes (60): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifySuccessorRun(), verifySuccessorTag(), Fetch, NpmPublication (+52 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (55): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+47 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.08
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+17 more)

### Community 182 - "trial-packet.ts"
Cohesion: 0.10
Nodes (31): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, bindEditPacket(), BoundEditTrial (+23 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (39): runningRevision(), runningRevision(), ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+31 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.09
Nodes (52): errorDetail(), employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), gitRead() (+44 more)

### Community 187 - "lesson-digest.ts"
Cohesion: 0.27
Nodes (9): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+1 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "projectPolicy"
Cohesion: 0.06
Nodes (52): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+44 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 192 - "engine.ts"
Cohesion: 0.04
Nodes (35): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+27 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.09
Nodes (20): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+12 more)

### Community 195 - "index.ts"
Cohesion: 0.07
Nodes (34): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+26 more)

### Community 196 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "codex-rollout.ts"
Cohesion: 0.27
Nodes (9): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO (+1 more)

### Community 199 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 200 - "intent.ts"
Cohesion: 0.12
Nodes (20): nativeGitRead(), savedImplementation(), sha(), sourceFiles(), ContinuationIO, nativeIO, absent(), candidateParent() (+12 more)

### Community 201 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 202 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 203 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 204 - "run-usage.ts"
Cohesion: 0.32
Nodes (6): CodexRollout, claudeCrashZero(), claudeUsage(), codexUsage(), count(), RunUsage

### Community 205 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 206 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 216 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

### Community 217 - "ref_node_crypto"
Cohesion: 0.21
Nodes (14): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+6 more)

### Community 218 - "checkout-status.ts"
Cohesion: 0.20
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+1 more)

### Community 219 - "edit-qualification.ts"
Cohesion: 0.49
Nodes (7): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot

### Community 220 - "cost-totals.ts"
Cohesion: 0.47
Nodes (5): awaitingEvidence(), CaptureContext, inCostWindow(), TicketCost, ticketCosts()

### Community 223 - "upstream-window.ts"
Cohesion: 0.50
Nodes (3): commit, comparison, sha

### Community 224 - "hours-history.ts"
Cohesion: 0.19
Nodes (20): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+12 more)

### Community 225 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 228 - "ref_node_path"
Cohesion: 0.02
Nodes (274): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+266 more)

### Community 232 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 234 - "cms-handoff/selection.ts"
Cohesion: 0.33
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 236 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 240 - "assessment.ts"
Cohesion: 0.21
Nodes (11): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+3 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `covered-alert/observe.ts`, `bot-redo/reconcile.ts`, `digest`, `quota-governor.ts`, `knowledge.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `metadata-recheck-cards.ts`, `read-only-stop.ts`, `lesson-selection.ts`, `decide-review.ts`, `jiraBinding`, `retrospective-subject.ts`, `coordination-pump.ts`, `assignment-poll.ts`, `notifications.ts`, `Ticket`, `shared.ts`, `redactEvidence`, `learningDigest`, `judge-resumes.ts`, `process.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `checkedProjectKey`, `TicketJob`, `agents.ts`, `ref_node_sqlite`, `accept-retrospective.ts`, `ticket-stage-runner.ts`, `jira-stage.ts`, `control-store.ts`, `classify-marked-commits.ts`, `Offices`, `delivery-repairs.ts`, `stopped-record.ts`, `it-specialist.ts`, `sanitizeObject`, `features/commands.ts`, `ticket-evidence.ts`, `unsettledEffects`, `github-delivery.ts`, `worker-runtime.ts`, `marker-correction.ts`, `retired-completion.ts`, `activeEffectId`, `return-to-pickup.ts`, `store.ts`, `.save`, `OfficeScene.tsx`, `goal-reviews.ts`, `ServiceHealthPanel.tsx`, `features.ts`, `FeatureError`, `trial-pr-edit.ts`, `MaintenanceRun`, `board-preflight.ts`, `run.ts`, `route-activation.ts`, `.emit`, `delivery-retry.ts`, `original-git.ts`, `workKey`, `bot-redo/ledger.ts`, `trial-comment.ts`, `poll-timings.ts`, `jira-attempts.ts`, `scheduled-captures.ts`, `accessibility-sources.ts`, `provider-observation.ts`, `time-scope.ts`, `run-accounting.ts`, `inspect.ts`, `github.ts`, `marker-correction-task.ts`, `continue-ownership-read.ts`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `audit.ts`, `request-contract.ts`, `blocker-followups.ts`, `identity-runtime.ts`, `sign-in-unpark.ts`, `api-routes.ts`, `remove-candidate.ts`, `retry-binding.ts`, `promotion-pr.ts`, `writer-admission.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `azure.ts`, `it-request.ts`, `currentAssignment`, `enrollment-gate.ts`, `readiness/failed-check-diagnosis.ts`, `ref_zod`, `unsent-time.ts`, `interrupted-work-recovery.ts`, `coordination.ts`, `request.ts`, `.getEffect`, `decide-review.ts`, `Execute`, `security.ts`, `publish-pr.ts`, `.transaction`, `initiative/candidate.ts`, `GitHubDelivery`, `incidents/routes.ts`, `daily-cto.ts`, `trial-packet.ts`, `telemetry/report.ts`, `sanitize`, `projectPolicy`, `engine.ts`, `scheduler.ts`, `redact-evidence.ts`, `intent.ts`, `ref_node_crypto`, `SessionBridge`, `hours-history.ts`, `ref_node_path`, `source-comparison-packet.ts`, `assessment.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06196291270918137 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `display-check.ts`, `digest`, `quota-governor.ts`, `weekly-rollup.ts`, `maintenance/maintenance.ts`, `azure.ts`, `lesson-selection.ts`, `Store`, `currentAssignment`, `enrollment-gate.ts`, `jiraBinding`, `coordination-pump.ts`, `ref_zod`, `notifications.ts`, `Ticket`, `shared.ts`, `redactEvidence`, `learningDigest`, `coordination.ts`, `deploy.ts`, `.getEffect`, `admit-improvement.ts`, `checkedProjectKey`, `TicketJob`, `agents.ts`, `ref_node_sqlite`, `publish-pr.ts`, `ticket-stage-runner.ts`, `.transaction`, `worker-runtime.ts`, `initiative/candidate.ts`, `deploy-command.ts`, `delivery-repairs.ts`, `GitHubDelivery`, `incidents/routes.ts`, `deploy-plan.ts`, `ticket-evidence.ts`, `sanitize`, `github-delivery.ts`, `unsettledEffects`, `marker-correction.ts`, `retired-completion.ts`, `activeEffectId`, `engine.ts`, `store.ts`, `.save`, `index.ts`, `redact-evidence.ts`, `projectPolicy`, `features.ts`, `wiki-check.ts`, `intent.ts`, `connectWith`, `rate-limit-samples.ts`, `scheduler.ts`, `MaintenanceRun`, `.emit`, `original-git.ts`, `readBoundedNoFollowSync`, `poll-timings.ts`, `service-health.ts`, `accessibility-sources.ts`, `hours-history.ts`, `provider-observation.ts`, `SessionBridge`, `ref_node_path`, `github.ts`, `continue-ownership-read.ts`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `identity-runtime.ts`, `api-routes.ts`, `remove-candidate.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11224489795918367 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `quota-writer-attribution.ts`, `covered-alert/observe.ts`, `knowledge.ts`, `maintenance/maintenance.ts`, `metadata-recheck-cards.ts`, `Store`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `shared.ts`, `decide-review.ts`, `checkedProjectKey`, `TicketJob`, `publish-pr.ts`, `.transaction`, `initiative/candidate.ts`, `delivery-repairs.ts`, `GitHubDelivery`, `trial-packet.ts`, `sanitize`, `github-delivery.ts`, `release-marker-policy.ts`, `marker-correction.ts`, `projectPolicy`, `activeEffectId`, `return-to-pickup.ts`, `unsettledEffects`, `worker-runtime.ts`, `wiki-check.ts`, `intent.ts`, `trial-pr-edit.ts`, `MaintenanceRun`, `board-preflight.ts`, `outbox.ts`, `.emit`, `accessibility-sources.ts`, `run-accounting.ts`, `ref_node_path`, `marker-correction-task.ts`, `continue-ownership-read.ts`, `assessment.ts`, `audit.ts`, `blocker-followups.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10448979591836735 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07347915242652085 - nodes in this community are weakly interconnected._