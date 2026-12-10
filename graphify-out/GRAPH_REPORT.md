# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1718 files · ~763,075 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9384 nodes · 43234 edges · 189 communities (180 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1344 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6b53ea3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_path
- github-delivery.ts
- .emit
- write-boundary.ts
- metadata-admission.ts
- activeEffectId
- officeTime
- OfficeSnapshot
- superseded-wiki-pr.ts
- handsOff
- PMQueue.tsx
- agents.ts
- App.tsx
- request.ts
- board-preflight.ts
- MapView.tsx
- resume-arrivals.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- .emit
- trial-comment.ts
- process.ts
- publish-pr.ts
- .transaction
- investigations/ledger.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- shared.ts
- EffectIntent
- ref_node_crypto
- assignments.ts
- HistoryRefusal
- stopped-record.ts
- linked-pickup.ts
- daily-cto.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- transition-readback.ts
- readiness/failed-check-diagnosis.ts
- cx
- blocker-followups.ts
- outbox.ts
- delivery-retry.ts
- Ticket
- pr-observation-graphql.ts
- marker-correction.ts
- ref_zod
- Stage
- workflow-log/capture.ts
- security.ts
- covered-alert/observe.ts
- deploy-plan.ts
- jira-stage.ts
- OfficeSnapshot
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- features/commands.ts
- metered-runner.ts
- notifications.ts
- provider-evidence.ts
- recovery-read-scope.ts
- assignment-poll.ts
- http/commands.ts
- coordination-pump.ts
- deploy-plan.ts
- accept-stage-result.ts
- rate-limit-samples.ts
- Role
- ref_node_sqlite
- FeatureError
- ref_node_child_process
- .getEffect
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- security.ts
- scheduler.ts
- Offices
- MaintenanceRun
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- knowledge.ts
- routing.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- enrollment-gate.ts
- telemetry.ts
- cost-ledger.ts
- digest
- observe-github-merges.ts
- jira-time.ts
- demand-facts.ts
- restart-writer.ts
- OfficeProject
- backup-stores.ts
- provider-observation.ts
- weekly-rollup.ts
- run-accounting.ts
- jira-attempts.ts
- session-context-file.ts
- goal-reporting.ts
- session-context-client.ts
- sign-in-unpark.ts
- local-config.ts
- goal-reviews.ts
- pnpm-age-violation.ts
- on-merge-sync.cjs
- audit.ts
- classify-marked-commits.ts
- Goals.tsx
- command
- source-review-boundary.ts
- features.ts
- operationPaths
- transport.ts
- SourceScanArchive
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- audit-plan-candidates.cjs
- launch-profile.ts
- session-context-file.ts
- command-registry.ts
- owner-merged-stopped.ts
- project-binding-blocks.ts
- spawn-command.ts
- LessonReviewState.tsx
- follow-production.ts
- on-merge-sync.cjs
- publish-pr.ts
- FeatureWorkflow
- source-observation.ts
- source-review-evidence.ts
- preferences-store.ts
- refresh-issue-state.cjs
- contracts/failed-check-diagnosis.ts
- server/cli.ts
- redact-evidence.ts
- jira-plan-gate.ts
- harness-baseline.ts
- retired-completion.ts
- viewer.js
- session-scope.ts
- plans.cjs
- RecoveryReadEvidence
- source-scan-archive.ts
- engine.ts
- useLiveTiming.ts
- reconcile-merges.cjs
- history-budget.ts
- release-marker-policy.ts
- retire-backlogged.ts
- interrupted-work-recovery.ts
- pre-push-boundary.ts
- release-floor.ts
- session-scope.ts
- serve-graph.cjs
- excerpts.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- write-credential-scope.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- incident-command.ts
- reconcile-merges.cjs
- install-service.mjs
- restoreInPlace
- session-snapshot-cleanup.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 661 edges
2. `TicketJob` - 400 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (189 total, 9 thin omitted)

### Community 0 - "ref_node_path"
Cohesion: 0.03
Nodes (207): unresolvedVerification(), closeoutReceipt(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+199 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (150): exhaustBasePreflight(), writerRestartInstruction(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), AlertContext, findingsBlock(), assertDeliveryMayMutate() (+142 more)

### Community 2 - ".emit"
Cohesion: 0.04
Nodes (97): reconcileConversation(), recoverCTOInput(), observePrerequisites(), queueAttestedMetadataReview(), Assessment, diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+89 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.03
Nodes (117): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig (+109 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (124): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), assertMetadataRecheckCardsCurrent(), recoverMetadataPark() (+116 more)

### Community 5 - "activeEffectId"
Cohesion: 0.07
Nodes (90): recheckBasePreflight(), initialManualStart(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+82 more)

### Community 6 - "officeTime"
Cohesion: 0.07
Nodes (99): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureList() (+91 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (83): recover(), OutboxSavedImplementation(), apply(), review(), reconcile(), authors, FeatureConversation(), ApprovalPreview() (+75 more)

### Community 8 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (125): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), abandon(), assertOpenSnapshot() (+117 more)

### Community 9 - "handsOff"
Cohesion: 0.05
Nodes (122): boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref(), retryable(), unsettledFor(), retryableMarkerStop() (+114 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (86): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+78 more)

### Community 11 - "agents.ts"
Cohesion: 0.04
Nodes (58): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, followupAction(), githubFollowupPrompt() (+50 more)

### Community 12 - "App.tsx"
Cohesion: 0.04
Nodes (84): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), slackMessageStatus() (+76 more)

### Community 13 - "request.ts"
Cohesion: 0.06
Nodes (89): interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), CandidateRemoval (+81 more)

### Community 14 - "board-preflight.ts"
Cohesion: 0.07
Nodes (78): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+70 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.04
Nodes (92): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), Activity() (+84 more)

### Community 16 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (55): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+47 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+68 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.07
Nodes (59): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+51 more)

### Community 19 - "jiraBinding"
Cohesion: 0.07
Nodes (74): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+66 more)

### Community 20 - ".emit"
Cohesion: 0.07
Nodes (45): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+37 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 22 - "process.ts"
Cohesion: 0.07
Nodes (57): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+49 more)

### Community 23 - "publish-pr.ts"
Cohesion: 0.07
Nodes (49): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+41 more)

### Community 24 - ".transaction"
Cohesion: 0.11
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+24 more)

### Community 25 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+44 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (66): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+58 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), approvedDelivery(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+49 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.10
Nodes (71): coveredAuthority(), DeliveryAuthorityInput, compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet() (+63 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (51): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+43 more)

### Community 32 - "shared.ts"
Cohesion: 0.03
Nodes (122): ConversationRetry, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim() (+114 more)

### Community 33 - "EffectIntent"
Cohesion: 0.04
Nodes (84): disqualifiedPlacements, initialBacklogStatus(), FeaturePublisher, PublicationReceipt, publishFeature(), assignableUsers(), HISTORICAL_ASSIGNEE, humanDefaultAssignee() (+76 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.11
Nodes (35): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+27 more)

### Community 35 - "assignments.ts"
Cohesion: 0.06
Nodes (46): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+38 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+37 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.06
Nodes (71): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+63 more)

### Community 38 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (101): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+93 more)

### Community 39 - "daily-cto.ts"
Cohesion: 0.07
Nodes (27): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), Briefing, saveReviewBriefing() (+19 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 42 - "incidents.ts"
Cohesion: 0.09
Nodes (44): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+36 more)

### Community 43 - "deploy.ts"
Cohesion: 0.11
Nodes (36): abandon(), advance(), deploy(), Commit, DEPLOY_STEPS, DeployFacts, DeployStatus, Digest (+28 more)

### Community 44 - "index.ts"
Cohesion: 0.04
Nodes (75): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+67 more)

### Community 45 - "transition-readback.ts"
Cohesion: 0.10
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (23): actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed(), safeName() (+15 more)

### Community 47 - "cx"
Cohesion: 0.06
Nodes (60): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+52 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (57): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), canFileGithubIssue() (+49 more)

### Community 49 - "outbox.ts"
Cohesion: 0.08
Nodes (38): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+30 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (47): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+39 more)

### Community 51 - "Ticket"
Cohesion: 0.10
Nodes (30): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+22 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+44 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.08
Nodes (50): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionOutcome (+42 more)

### Community 54 - "ref_zod"
Cohesion: 0.11
Nodes (42): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+34 more)

### Community 55 - "Stage"
Cohesion: 0.08
Nodes (38): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), stagePrompt(), StagePromptInput (+30 more)

### Community 56 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (22): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+14 more)

### Community 57 - "security.ts"
Cohesion: 0.09
Nodes (39): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+31 more)

### Community 58 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (28): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal() (+20 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (38): releaseIdentity(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+30 more)

### Community 60 - "jira-stage.ts"
Cohesion: 0.05
Nodes (63): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+55 more)

### Community 61 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (73): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+65 more)

### Community 62 - "work.ts"
Cohesion: 0.08
Nodes (35): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+27 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (49): itChatPrompt(), candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+41 more)

### Community 64 - "indeterminate"
Cohesion: 0.12
Nodes (42): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselineLearning(), LEARNING_BASELINES, configureKnowledge(), clip(), maintenanceBlockedId(), MaintenanceCandidate (+29 more)

### Community 66 - "features/commands.ts"
Cohesion: 0.19
Nodes (22): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), FeaturePlanningBindings, applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+14 more)

### Community 67 - "metered-runner.ts"
Cohesion: 0.07
Nodes (50): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+42 more)

### Community 68 - "notifications.ts"
Cohesion: 0.08
Nodes (33): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+25 more)

### Community 69 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (23): checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs(), graphifyPath, id (+15 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (40): currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+32 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (63): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings, pinCourier (+55 more)

### Community 72 - "http/commands.ts"
Cohesion: 0.11
Nodes (28): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote(), requeueWaitedImplement(), normalizeStatement(), declineLessonIssue(), reactivateLesson() (+20 more)

### Community 73 - "coordination-pump.ts"
Cohesion: 0.17
Nodes (18): reconcileNoticeConfirmations(), dependencyCompletionKey(), BrainFollowup, reconcileContinuations(), dailyCheckpointRoute(), Project, pruneCompletedReads(), READ_OPERATIONS (+10 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.07
Nodes (49): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+41 more)

### Community 75 - "accept-stage-result.ts"
Cohesion: 0.09
Nodes (39): currentBoundWorker(), Refusal, acceptStageResult(), StageContext, acceptConflictRepair(), approachApplies(), ConflictingRefusal, keepsOwnContract() (+31 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (17): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, credentialOptions(), QuotaGovernor, iso() (+9 more)

### Community 77 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 79 - "FeatureError"
Cohesion: 0.15
Nodes (8): Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain(), publicationDescription()

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 81 - ".getEffect"
Cohesion: 0.07
Nodes (39): settleNotLanded(), defaultPickupStatus(), pushUnread(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack() (+31 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (35): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+27 more)

### Community 83 - "own-work.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 84 - "common.cjs"
Cohesion: 0.11
Nodes (36): connections(), fs, main(), path, fs, main(), parse(), path (+28 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.06
Nodes (38): project, [projectId, jobId, ...extra], assessmentSubject(), originalWriter(), privateInventory(), checkpointLabel(), readSavedState(), LARGE_KEY_CHARS (+30 more)

### Community 86 - "security.ts"
Cohesion: 0.06
Nodes (45): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+37 more)

### Community 87 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 88 - "Offices"
Cohesion: 0.08
Nodes (18): QuestionNotifications, leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+10 more)

### Community 89 - "MaintenanceRun"
Cohesion: 0.12
Nodes (31): currentOutbox(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock() (+23 more)

### Community 90 - "service-health.ts"
Cohesion: 0.06
Nodes (46): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+38 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.21
Nodes (25): pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), stampAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+17 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): quotaReplayBlocker(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+19 more)

### Community 93 - "knowledge.ts"
Cohesion: 0.05
Nodes (50): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson() (+42 more)

### Community 94 - "routing.ts"
Cohesion: 0.08
Nodes (34): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, failedCodexTurn(), FailedNativeTurn, publishedTargetFailureRecorder() (+26 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.09
Nodes (30): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+22 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 98 - "enrollment-gate.ts"
Cohesion: 0.30
Nodes (17): featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight() (+9 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.06
Nodes (46): comparable(), EvidenceOutcome, recordRunEvidence(), CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow (+38 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.09
Nodes (44): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId() (+36 more)

### Community 101 - "digest"
Cohesion: 0.05
Nodes (70): originalRunIdentity(), historicalPrLink(), validDraftBody(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha() (+62 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 104 - "demand-facts.ts"
Cohesion: 0.12
Nodes (22): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip(), MISSED_QUERY_LIMIT (+14 more)

### Community 105 - "restart-writer.ts"
Cohesion: 0.19
Nodes (20): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), midnight(), TicketDay (+12 more)

### Community 106 - "OfficeProject"
Cohesion: 0.15
Nodes (18): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, OfficeConfigInputs, officeConfigSummary(), projectSettingsSummary() (+10 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 109 - "weekly-rollup.ts"
Cohesion: 0.16
Nodes (18): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, lastFriday() (+10 more)

### Community 110 - "run-accounting.ts"
Cohesion: 0.08
Nodes (45): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+37 more)

### Community 111 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (27): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+19 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 113 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (26): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+18 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (21): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+13 more)

### Community 115 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 116 - "local-config.ts"
Cohesion: 0.13
Nodes (27): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+19 more)

### Community 117 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 118 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.11
Nodes (21): projectData(), StoreDatabase, ControllerEffects, DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+13 more)

### Community 120 - "audit.ts"
Cohesion: 0.20
Nodes (15): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+7 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 122 - "Goals.tsx"
Cohesion: 0.09
Nodes (37): officeDate(), CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+29 more)

### Community 123 - "command"
Cohesion: 0.09
Nodes (35): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+27 more)

### Community 124 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), ModelRoute, assertSourceReviewCommand(), contains() (+11 more)

### Community 125 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+32 more)

### Community 126 - "operationPaths"
Cohesion: 0.36
Nodes (10): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), createDeployToken(), readDeployToken(), removeDeployToken(), endDeployment() (+2 more)

### Community 127 - "transport.ts"
Cohesion: 0.18
Nodes (10): ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, file, hash, LogReceipt, number (+2 more)

### Community 128 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "audit-plan-candidates.cjs"
Cohesion: 0.20
Nodes (13): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), followUpStatus(), needsFollowUpOwner() (+5 more)

### Community 133 - "launch-profile.ts"
Cohesion: 0.35
Nodes (7): auditGhOptions, config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 134 - "session-context-file.ts"
Cohesion: 0.25
Nodes (11): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+3 more)

### Community 135 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 136 - "owner-merged-stopped.ts"
Cohesion: 0.19
Nodes (17): mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), settle(), settleOwnerMergedStopped() (+9 more)

### Community 137 - "project-binding-blocks.ts"
Cohesion: 0.15
Nodes (23): escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema, jiraSchema (+15 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+19 more)

### Community 139 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 140 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.21
Nodes (21): slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter(), FILE_STATUSES (+13 more)

### Community 142 - "publish-pr.ts"
Cohesion: 0.07
Nodes (50): activeRetry(), readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult() (+42 more)

### Community 144 - "source-observation.ts"
Cohesion: 0.10
Nodes (26): readRetainedSource(), checkedScope, comparison, descriptor(), immutablePublisherEdition(), parsedDocument, proofMethod, PublisherRead (+18 more)

### Community 145 - "source-review-evidence.ts"
Cohesion: 0.15
Nodes (29): assertActionableFinding(), IssueEvidence, issueSource(), matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue, compareSource() (+21 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 150 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 151 - "jira-plan-gate.ts"
Cohesion: 0.53
Nodes (3): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher

### Community 155 - "harness-baseline.ts"
Cohesion: 0.23
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 156 - "retired-completion.ts"
Cohesion: 0.11
Nodes (20): CheckpointEligibility, checkpointEligibility(), BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion (+12 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 161 - "plans.cjs"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 163 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (18): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 166 - "engine.ts"
Cohesion: 0.07
Nodes (15): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), MISSING_INTAKE, reconcileMailbox() (+7 more)

### Community 168 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (31): initialBacklog(), originalWriterPull(), protectedAlertOriginal(), recognized, deliveryAdmission(), field(), FIELDS, MetadataField (+23 more)

### Community 174 - "interrupted-work-recovery.ts"
Cohesion: 0.25
Nodes (10): interruptAdoptions(), interruptCorrectionAtStartup(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+2 more)

### Community 175 - "pre-push-boundary.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 177 - "release-floor.ts"
Cohesion: 0.33
Nodes (6): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 180 - "session-scope.ts"
Cohesion: 0.24
Nodes (11): append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header, Id, recordDeployStep() (+3 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "excerpts.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `ref_node_path`, `github-delivery.ts`, `.emit`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `superseded-wiki-pr.ts`, `handsOff`, `agents.ts`, `request.ts`, `board-preflight.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `.emit`, `trial-comment.ts`, `process.ts`, `publish-pr.ts`, `.transaction`, `investigations/ledger.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `EffectIntent`, `ref_node_crypto`, `assignments.ts`, `HistoryRefusal`, `stopped-record.ts`, `linked-pickup.ts`, `daily-cto.ts`, `cms-handoff/capture.ts`, `index.ts`, `transition-readback.ts`, `blocker-followups.ts`, `outbox.ts`, `delivery-retry.ts`, `Ticket`, `pr-observation-graphql.ts`, `marker-correction.ts`, `Stage`, `workflow-log/capture.ts`, `security.ts`, `covered-alert/observe.ts`, `jira-stage.ts`, `OfficeSnapshot`, `work.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `features/commands.ts`, `notifications.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination-pump.ts`, `deploy-plan.ts`, `accept-stage-result.ts`, `rate-limit-samples.ts`, `FeatureError`, `.getEffect`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `scheduler.ts`, `Offices`, `MaintenanceRun`, `service-health.ts`, `writer-admission.ts`, `restart-writer.ts`, `knowledge.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `enrollment-gate.ts`, `telemetry.ts`, `cost-ledger.ts`, `digest`, `observe-github-merges.ts`, `jira-time.ts`, `demand-facts.ts`, `restart-writer.ts`, `provider-observation.ts`, `weekly-rollup.ts`, `run-accounting.ts`, `jira-attempts.ts`, `goal-reporting.ts`, `sign-in-unpark.ts`, `goal-reviews.ts`, `on-merge-sync.cjs`, `classify-marked-commits.ts`, `command`, `source-review-boundary.ts`, `poll-timings.ts`, `audit-plan-candidates.cjs`, `owner-merged-stopped.ts`, `follow-production.ts`, `publish-pr.ts`, `FeatureWorkflow`, `source-review-evidence.ts`, `jira-plan-gate.ts`, `harness-baseline.ts`, `retired-completion.ts`, `engine.ts`, `history-budget.ts`, `retire-backlogged.ts`, `interrupted-work-recovery.ts`, `pre-push-boundary.ts`, `write-credential-scope.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.031043666426233147 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `metadata-admission.ts` to `ref_node_path`, `github-delivery.ts`, `.emit`, `write-boundary.ts`, `audit-plan-candidates.cjs`, `activeEffectId`, `officeTime`, `superseded-wiki-pr.ts`, `handsOff`, `owner-merged-stopped.ts`, `PMQueue.tsx`, `request.ts`, `board-preflight.ts`, `publish-pr.ts`, `metadata-recheck-cards.ts`, `contracts/failed-check-diagnosis.ts`, `trial-comment.ts`, `publish-pr.ts`, `run-retrospective.ts`, `dispatch-resume.ts`, `shared.ts`, `HistoryRefusal`, `stopped-record.ts`, `linked-pickup.ts`, `retire-backlogged.ts`, `readiness/failed-check-diagnosis.ts`, `pre-push-boundary.ts`, `interrupted-work-recovery.ts`, `outbox.ts`, `delivery-retry.ts`, `marker-correction.ts`, `Stage`, `workflow-log/capture.ts`, `covered-alert/observe.ts`, `indeterminate`, `record-trigger.ts`, `metered-runner.ts`, `assignment-poll.ts`, `coordination-pump.ts`, `deploy-plan.ts`, `accept-stage-result.ts`, `.getEffect`, `scheduler.ts`, `service-health.ts`, `writer-admission.ts`, `restart-writer.ts`, `routing.ts`, `enrollment-gate.ts`, `digest`, `observe-github-merges.ts`, `goal-reporting.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.030678466076696165 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `ref_node_path`, `github-delivery.ts`, `.emit`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `SourceScanArchive`, `poll-timings.ts`, `command-registry.ts`, `agents.ts`, `request.ts`, `board-preflight.ts`, `publish-pr.ts`, `FeatureWorkflow`, `source-observation.ts`, `pilot-delivery.ts`, `jiraBinding`, `source-review-evidence.ts`, `process.ts`, `publish-pr.ts`, `jira-plan-gate.ts`, `.transaction`, `harness-baseline.ts`, `retired-completion.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `shared.ts`, `EffectIntent`, `ref_node_crypto`, `assignments.ts`, `source-scan-archive.ts`, `engine.ts`, `cms-handoff/capture.ts`, `deploy.ts`, `retire-backlogged.ts`, `index.ts`, `transition-readback.ts`, `pre-push-boundary.ts`, `cx`, `release-floor.ts`, `Ticket`, `marker-correction.ts`, `ref_zod`, `security.ts`, `covered-alert/observe.ts`, `deploy-plan.ts`, `worker-runtime.ts`, `indeterminate`, `metered-runner.ts`, `notifications.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination-pump.ts`, `rate-limit-samples.ts`, `FeatureError`, `.getEffect`, `ticket-evidence.ts`, `scheduler.ts`, `Offices`, `service-health.ts`, `restart-writer.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `digest`, `jira-time.ts`, `provider-observation.ts`, `jira-attempts.ts`, `on-merge-sync.cjs`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `.emit` be split into smaller, more focused modules?**
  _Cohesion score 0.04117492787831104 - nodes in this community are weakly interconnected._
- **Should `write-boundary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03401052058770179 - nodes in this community are weakly interconnected._