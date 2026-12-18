# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2046 files · ~935,446 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11460 nodes · 54046 edges · 226 communities (220 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1638 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eb663258`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- PeoplePanel.tsx
- project-graphql.ts
- officeTime
- incidents/routes.ts
- digest
- agents.ts
- work-results.ts
- index.tsx
- record-trigger.ts
- lesson-selection.ts
- delivery-retry.ts
- follow-deploy.ts
- activeEffectId
- App.tsx
- deploy-command.ts
- conversations/conversations.ts
- Engine
- decide-review.ts
- EffectIntent
- LearningSubject
- repair-activation.ts
- owned-artifact.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- GitHubDelivery
- coordination-pump.ts
- tracking-issue.ts
- ref_zod
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- github.ts
- jira-stage.ts
- ref_node_sqlite
- work.ts
- ticket-stage-runner.ts
- sign-in-unpark.ts
- service-health.ts
- Role
- incidents.ts
- holdReason
- requireProof
- local-config.ts
- MapView.tsx
- run-retrospective.ts
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- reconcileGitHubWrite
- pr-observation-graphql.ts
- scheduled-work.ts
- currentAssignment
- readiness/failed-check-diagnosis.ts
- marker-correction.ts
- worker-result.ts
- repair-session.ts
- publish-pr.ts
- goal-reporting.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- sanitize
- cto-collector.ts
- features.ts
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-archive.ts
- Conversation.tsx
- board-block-history.ts
- repoRoot
- indeterminate
- project-bindings.ts
- pre-tool-vendor-readback.ts
- spawn-command.ts
- investigations/ledger.ts
- cms-handoff/capture.ts
- .save
- quota-writer-attribution.ts
- metered-runner.ts
- .getEffect
- .emit
- time-readback.ts
- retrospective-subject.ts
- config.ts
- it-specialist.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- request.ts
- original-git.ts
- InspectorContent.tsx
- run-accounting.ts
- push-destination.ts
- pr-observation-graphql.ts
- recovery-route.ts
- transport.ts
- pilot-delivery.ts
- Store
- coordination.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- queue-repairs.ts
- ServiceHealthPanel.tsx
- jiraBinding
- cms-handoff/ledger.ts
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- identity-runtime.ts
- write-boundary.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- local-history.ts
- continue-ownership-read.ts
- audit.ts
- candidate-build.ts
- display-check.ts
- project-binding-blocks.ts
- assignment-poll.ts
- worker-runtime.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- supersedingDelivery
- check-incidents.ts
- TelemetryPanel.tsx
- outbox.ts
- intent.ts
- resolve-recipient.ts
- provider-evidence.ts
- useOfficePreferences.ts
- recovery-cases.ts
- ref_node_crypto
- deliveryInputSha256
- unsent-time.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- authorization.ts
- remove-candidate.ts
- claude-session-inventory.ts
- source-comparison-packet.ts
- shared.ts
- HistoryRefusal
- routing.ts
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- observe-metadata-patch.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- security.ts
- telemetry.ts
- DeploymentFence
- repair-tip.ts
- history-budget.ts
- reuse-quality.mjs
- goal-reviews.ts
- store/effects.ts
- useLiveTiming.ts
- TicketJob
- inspect.ts
- ControlStore
- telemetry/report.ts
- validate_pr_body.cjs
- repair.ts
- cost-ledger.ts
- lifecycle/contract.ts
- release-marker-policy.ts
- detail-html.cjs
- SessionBridge
- scan.ts
- serve-graph.cjs
- scheduler.ts
- original-evidence.ts
- plan-handoff.ts
- ref_node_child_process
- move-lane.ts
- dates.cjs
- scoped-reads.ts
- pre-push-boundary.ts
- wiki-check.ts
- github-readiness.ts
- unit-test-scope.mjs
- session-snapshot-cleanup.ts
- OfficeEntry
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- Library.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- OfficeConfigView.tsx
- excerpts.ts
- Ticket
- interrupted-work-recovery.ts
- windowFor
- command-registry.ts
- session-inventory-worker.ts
- salvage-worktree.ts
- schema-refusal.ts
- issue-board-value.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 797 edges
2. `TicketJob` - 443 edges
3. `digest()` - 379 edges
4. `command()` - 243 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 171 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (226 total, 6 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.11
Nodes (22): helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview(), Document, document() (+14 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.06
Nodes (84): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation (+76 more)

### Community 3 - "officeTime"
Cohesion: 0.08
Nodes (88): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, labels (+80 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (69): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+61 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (137): runHarnessStage(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+129 more)

### Community 6 - "agents.ts"
Cohesion: 0.05
Nodes (54): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext(), stageInstructions, RefusedQAResult, JiraReadbackSchema (+46 more)

### Community 7 - "work-results.ts"
Cohesion: 0.10
Nodes (40): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+32 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (83): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+75 more)

### Community 9 - "record-trigger.ts"
Cohesion: 0.07
Nodes (76): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), nativeDeliveryResolved(), learningDigest(), recordLearningOpportunity(), baselined() (+68 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (57): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+49 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (58): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+50 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (52): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), activatedFollow() (+44 more)

### Community 13 - "activeEffectId"
Cohesion: 0.08
Nodes (60): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, resolveLane(), setCardStatus() (+52 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (63): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+55 more)

### Community 15 - "deploy-command.ts"
Cohesion: 0.08
Nodes (62): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+54 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (31): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+23 more)

### Community 17 - "Engine"
Cohesion: 0.09
Nodes (3): FeatureWorkflow, ResumeProject, Engine

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (91): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+83 more)

### Community 19 - "EffectIntent"
Cohesion: 0.06
Nodes (62): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+54 more)

### Community 20 - "LearningSubject"
Cohesion: 0.06
Nodes (36): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+28 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (75): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+67 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.18
Nodes (18): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+10 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (69): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+61 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (79): Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest, WAIT_STATUSES (+71 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "GitHubDelivery"
Cohesion: 0.06
Nodes (51): cleanupDeliveryScratch(), notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), AlertContext, deliveryHumanHeld(), assertMayMutate(), DependencyStores (+43 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.08
Nodes (57): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+49 more)

### Community 28 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (62): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow(), AlertIssue (+54 more)

### Community 29 - "ref_zod"
Cohesion: 0.08
Nodes (39): commit, comparison, sha, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+31 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (87): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+79 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.11
Nodes (42): hasSource(), initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fresh() (+34 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], ghConfigIsCurrent(), AppTrialCommandIO, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (78): Body, DeploymentFenceState, fenceTokenDigest(), absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions() (+70 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (71): ReleasedBy, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+63 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.07
Nodes (36): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+28 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (82): positiveProviderId(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), checkedProjectKey() (+74 more)

### Community 37 - "github.ts"
Cohesion: 0.10
Nodes (27): GitHubMonitor, issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, backgroundHold() (+19 more)

### Community 38 - "jira-stage.ts"
Cohesion: 0.05
Nodes (62): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema (+54 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), project, backupDependencies(), record(), RecoveryDependency (+56 more)

### Community 40 - "work.ts"
Cohesion: 0.06
Nodes (46): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+38 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+55 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.09
Nodes (33): MAX_SIGN_IN_UNPARKS, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, hasPendingDelivery() (+25 more)

### Community 43 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), PROJECT_BINDINGS, providers, ProviderStatusChecks (+14 more)

### Community 44 - "Role"
Cohesion: 0.11
Nodes (41): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+33 more)

### Community 45 - "incidents.ts"
Cohesion: 0.04
Nodes (127): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, ActionStores, currentContract(), Finding (+119 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (209): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+201 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (78): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, currentWriteCredential(), scope (+70 more)

### Community 48 - "local-config.ts"
Cohesion: 0.10
Nodes (34): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), cmsSourceHandoffPolicy (+26 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (51): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), deliveryMetrics(), median(), busyMaintenanceIds(), BRAIN_SCOPE (+43 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), dashboardBlock(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+46 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (40): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), officeRefusedQA(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+32 more)

### Community 54 - "reconcileGitHubWrite"
Cohesion: 0.10
Nodes (32): boundDashboard(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount(), pinCourierIdentityRefusal() (+24 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): stoppedDeliveryTitle(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+38 more)

### Community 57 - "currentAssignment"
Cohesion: 0.06
Nodes (77): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+69 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (49): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+41 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.09
Nodes (47): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+39 more)

### Community 60 - "worker-result.ts"
Cohesion: 0.19
Nodes (17): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), acceptedCheckpointResult() (+9 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (44): accountHeld(), reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability() (+36 more)

### Community 62 - "publish-pr.ts"
Cohesion: 0.08
Nodes (47): activeRetry(), cardStatusFrom(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult() (+39 more)

### Community 63 - "goal-reporting.ts"
Cohesion: 0.17
Nodes (19): githubPRDescription(), answersGoalEvidenceRequest(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), EvidenceStore, GOAL_EVIDENCE_LIMITS, acceptedGoalReport() (+11 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (85): laneName(), movableLane(), moveLane(), cardsAtStatus(), cardStatus(), effectIdGuard(), openJobOwner(), advanceMetadataPark() (+77 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (88): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+80 more)

### Community 66 - "it-request.ts"
Cohesion: 0.15
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 68 - "sanitize"
Cohesion: 0.17
Nodes (25): changeTeam(), id, patch, revision, text, specialties(), harperContext(), harperSuggestion() (+17 more)

### Community 69 - "cto-collector.ts"
Cohesion: 0.20
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (68): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+60 more)

### Community 71 - "offices.ts"
Cohesion: 0.06
Nodes (27): [id, job, ...extra], project, ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), leadershipContext(), expireLessons() (+19 more)

### Community 72 - "command.ts"
Cohesion: 0.09
Nodes (41): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive, driveOffice(), path() (+33 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (39): Project, Registry, ticketNumber(), approval, binding, commit, entry, hash (+31 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+45 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "failed-native-archive.ts"
Cohesion: 0.08
Nodes (38): readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), checkFailedNative() (+30 more)

### Community 77 - "Conversation.tsx"
Cohesion: 0.09
Nodes (40): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), slackMessageStatus() (+32 more)

### Community 78 - "board-block-history.ts"
Cohesion: 0.10
Nodes (46): laneEffectKey(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+38 more)

### Community 79 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 80 - "indeterminate"
Cohesion: 0.08
Nodes (50): Classification, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+42 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.07
Nodes (52): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+44 more)

### Community 82 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.14
Nodes (18): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+10 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.13
Nodes (28): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+20 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 86 - ".save"
Cohesion: 0.09
Nodes (59): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+51 more)

### Community 87 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.06
Nodes (55): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+47 more)

### Community 89 - ".getEffect"
Cohesion: 0.07
Nodes (39): BLOCK, AdmissionOwners, admittedOwners(), matchingOwner(), defaultPickupStatus(), CardResumeRoute, cardResumeRoute(), metadataReturnEffectIds() (+31 more)

### Community 90 - ".emit"
Cohesion: 0.04
Nodes (78): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+70 more)

### Community 91 - "time-readback.ts"
Cohesion: 0.16
Nodes (15): Attempt, JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified() (+7 more)

### Community 92 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (47): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+39 more)

### Community 93 - "config.ts"
Cohesion: 0.09
Nodes (72): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext() (+64 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.10
Nodes (29): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+21 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (85): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding() (+77 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "request.ts"
Cohesion: 0.07
Nodes (73): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+65 more)

### Community 98 - "original-git.ts"
Cohesion: 0.12
Nodes (44): readQuotaCandidate(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+36 more)

### Community 99 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (68): OutboxSavedImplementation(), apply(), review(), reconcile(), FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps (+60 more)

### Community 100 - "run-accounting.ts"
Cohesion: 0.14
Nodes (22): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), recordQuotaWriterSettings(), claudeAccounting() (+14 more)

### Community 101 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+44 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.03
Nodes (130): draftStoppedByInvestigation(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+122 more)

### Community 104 - "transport.ts"
Cohesion: 0.12
Nodes (23): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+15 more)

### Community 105 - "pilot-delivery.ts"
Cohesion: 0.10
Nodes (37): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+29 more)

### Community 106 - "Store"
Cohesion: 0.04
Nodes (58): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), GitHubFeaturePublisher, JiraFeaturePublisher, credentialOptions() (+50 more)

### Community 107 - "coordination.ts"
Cohesion: 0.05
Nodes (25): savePickup(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+17 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (66): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+58 more)

### Community 113 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (27): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), DailyCTOSummary, officeDate(), deskBlockerSummary(), DeskRecord, reason() (+19 more)

### Community 114 - "jiraBinding"
Cohesion: 0.09
Nodes (32): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+24 more)

### Community 115 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (32): assessmentDomain, assessOriginal(), privatePath(), hash, payload, row, coveredAuthority(), matchesCoveredCloseIntent() (+24 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.20
Nodes (10): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest(), SeenReports, WAITING (+2 more)

### Community 122 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (39): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness (+31 more)

### Community 123 - "write-boundary.ts"
Cohesion: 0.13
Nodes (28): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+20 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (49): quotaLinkedPR(), openPullInventory(), boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned(), scopes (+41 more)

### Community 126 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 127 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 128 - "audit.ts"
Cohesion: 0.16
Nodes (22): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+14 more)

### Community 129 - "candidate-build.ts"
Cohesion: 0.10
Nodes (33): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+25 more)

### Community 130 - "display-check.ts"
Cohesion: 0.07
Nodes (48): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+40 more)

### Community 131 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (40): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings, pinCourier (+32 more)

### Community 133 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (79): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), IntakeView, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+71 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (47): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+39 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.12
Nodes (43): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+35 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "supersedingDelivery"
Cohesion: 0.17
Nodes (18): conversationResolved(), decisionHistory(), projectSlackDeliveries(), settledSlackReadback(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+10 more)

### Community 142 - "check-incidents.ts"
Cohesion: 0.14
Nodes (19): ActionFact, ActionFactSchema, DISPLAY_PROJECT, incident, ledger, ObservedIncident, Owners, RecoveryTarget (+11 more)

### Community 143 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 144 - "outbox.ts"
Cohesion: 0.05
Nodes (63): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+55 more)

### Community 145 - "intent.ts"
Cohesion: 0.11
Nodes (28): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+20 more)

### Community 146 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 147 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "recovery-cases.ts"
Cohesion: 0.12
Nodes (31): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+23 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.10
Nodes (34): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+26 more)

### Community 151 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (109): scratchInstructions(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+101 more)

### Community 152 - "unsent-time.ts"
Cohesion: 0.26
Nodes (11): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), markUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS (+3 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "authorization.ts"
Cohesion: 0.19
Nodes (24): checkEmployeeTarget(), employeeTargetChanged, permitted(), proposalDigest(), readEmployeeTarget(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft() (+16 more)

### Community 158 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (34): recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory() (+26 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 161 - "shared.ts"
Cohesion: 0.03
Nodes (128): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+120 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.12
Nodes (40): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+32 more)

### Community 163 - "routing.ts"
Cohesion: 0.11
Nodes (20): LOCAL_BINDINGS, accountKey(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+12 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.06
Nodes (39): storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, startEvent(), withoutStartValue() (+31 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (114): actionFacts(), displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpec(), displaySpecs, isDisplayRecovery() (+106 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "observe-metadata-patch.ts"
Cohesion: 0.21
Nodes (15): botEditor(), comparePatchHistory(), errorDetail(), matchingField(), observedResponse(), ReadSource, refField(), editQualification() (+7 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "security.ts"
Cohesion: 0.12
Nodes (18): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+10 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "history-budget.ts"
Cohesion: 0.20
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "goal-reviews.ts"
Cohesion: 0.18
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+8 more)

### Community 179 - "store/effects.ts"
Cohesion: 0.15
Nodes (10): TrialProvider, RepairAction, RepairTransport, Request, EffectReadback, EffectVerification, verification(), WriterRefused (+2 more)

### Community 180 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 181 - "TicketJob"
Cohesion: 0.03
Nodes (147): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+139 more)

### Community 182 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 183 - "ControlStore"
Cohesion: 0.18
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 184 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "repair.ts"
Cohesion: 0.15
Nodes (28): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+20 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+23 more)

### Community 188 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 189 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "SessionBridge"
Cohesion: 0.22
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 192 - "scan.ts"
Cohesion: 0.13
Nodes (20): RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport (+12 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.07
Nodes (27): Clock, systemClock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork() (+19 more)

### Community 195 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 196 - "plan-handoff.ts"
Cohesion: 0.12
Nodes (37): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), assertPlanIssue(), assertPlanOwner(), issueInputs(), planBinding() (+29 more)

### Community 197 - "ref_node_child_process"
Cohesion: 0.15
Nodes (9): file, folder, logs, root, { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+1 more)

### Community 198 - "move-lane.ts"
Cohesion: 0.13
Nodes (20): harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), laneWrite(), initialManualStart(), Lane, MOVABLE (+12 more)

### Community 199 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 200 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.19
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 202 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 203 - "github-readiness.ts"
Cohesion: 0.04
Nodes (104): restartStoppedWriters(), unchangedSinceAccepted(), file, run, runs, safeComparison(), sha, time (+96 more)

### Community 204 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 205 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 206 - "OfficeEntry"
Cohesion: 0.20
Nodes (9): dailyGoalCoverage(), repeats(), OfficeEntry, DailyCTOBriefing, DailyCTOResult, DailyGoalUpdate, GoalEvidenceRequest, GoalProgress (+1 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "Library.tsx"
Cohesion: 0.09
Nodes (37): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+29 more)

### Community 216 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 219 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 220 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 221 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 222 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 223 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 224 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 225 - "issue-board-value.ts"
Cohesion: 0.40
Nodes (4): Field, Option, Project, PickupBoardValue

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.transaction`, `project-graphql.ts`, `incidents/routes.ts`, `digest`, `agents.ts`, `record-trigger.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `follow-deploy.ts`, `activeEffectId`, `conversations/conversations.ts`, `Engine`, `decide-review.ts`, `EffectIntent`, `LearningSubject`, `repair-activation.ts`, `owned-artifact.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `GitHubDelivery`, `coordination-pump.ts`, `tracking-issue.ts`, `ref_zod`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `github.ts`, `jira-stage.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `Role`, `incidents.ts`, `holdReason`, `requireProof`, `run-retrospective.ts`, `scheduled-captures.ts`, `read-only-stop.ts`, `reconcileGitHubWrite`, `scheduled-work.ts`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `worker-result.ts`, `publish-pr.ts`, `goal-reporting.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `it-request.ts`, `sanitize`, `features.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `failed-native-archive.ts`, `board-block-history.ts`, `indeterminate`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `investigations/ledger.ts`, `cms-handoff/capture.ts`, `.save`, `.getEffect`, `.emit`, `time-readback.ts`, `retrospective-subject.ts`, `config.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `request.ts`, `original-git.ts`, `run-accounting.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `pilot-delivery.ts`, `coordination.ts`, `time-scope.ts`, `jira-time.ts`, `queue-repairs.ts`, `ServiceHealthPanel.tsx`, `cms-handoff/ledger.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `identity-runtime.ts`, `write-boundary.ts`, `continue-ownership-read.ts`, `assignment-poll.ts`, `worker-runtime.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `supersedingDelivery`, `outbox.ts`, `intent.ts`, `recovery-cases.ts`, `ref_node_crypto`, `deliveryInputSha256`, `unsent-time.ts`, `authorization.ts`, `remove-candidate.ts`, `source-comparison-packet.ts`, `shared.ts`, `HistoryRefusal`, `routing.ts`, `state-parts.ts`, `follow-operations.ts`, `observe-metadata-patch.ts`, `source-review-boundary.ts`, `history-budget.ts`, `goal-reviews.ts`, `store/effects.ts`, `TicketJob`, `inspect.ts`, `cost-ledger.ts`, `SessionBridge`, `scheduler.ts`, `original-evidence.ts`, `plan-handoff.ts`, `move-lane.ts`, `scoped-reads.ts`, `github-readiness.ts`, `OfficeEntry`, `Ticket`, `interrupted-work-recovery.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `.transaction`, `candidate-build.ts`, `project-graphql.ts`, `incidents/routes.ts`, `digest`, `agents.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `delivery-retry.ts`, `follow-deploy.ts`, `trial-proof.ts`, `deploy-command.ts`, `intent.ts`, `EffectIntent`, `LearningSubject`, `ref_node_crypto`, `index.ts`, `GitHubDelivery`, `coordination-pump.ts`, `authorization.ts`, `remove-candidate.ts`, `judge-resumes.ts`, `ref_zod`, `shared.ts`, `deploy.ts`, `routing.ts`, `observed.ts`, `github.ts`, `follow-operations.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `service-health.ts`, `holdReason`, `requireProof`, `repair-tip.ts`, `source-scan-archive.ts`, `TicketJob`, `reconcileGitHubWrite`, `currentAssignment`, `marker-correction.ts`, `cost-ledger.ts`, `repair-session.ts`, `publish-pr.ts`, `move-lane.ts`, `offices.ts`, `features.ts`, `hours-history.ts`, `wiki-check.ts`, `github-readiness.ts`, `failed-native-archive.ts`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `cms-handoff/capture.ts`, `.save`, `.getEffect`, `.emit`, `Ticket`, `time-readback.ts`, `config.ts`, `command-registry.ts`, `salvage-worktree.ts`, `source-review-evidence.ts`, `request.ts`, `original-git.ts`, `recovery-route.ts`, `pilot-delivery.ts`, `coordination.ts`, `jira-time.ts`, `queue-repairs.ts`, `cms-handoff/ledger.ts`, `session-bridge.ts`, `identity-runtime.ts`, `recovery-read-scope.ts`, `continue-ownership-read.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1202020202020202 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `officeTime`, `assignment-poll.ts`, `digest`, `index.tsx`, `record-trigger.ts`, `delivery-retry.ts`, `activeEffectId`, `supersedingDelivery`, `App.tsx`, `outbox.ts`, `decide-review.ts`, `deliveryInputSha256`, `linked-pickup.ts`, `observe-github-merges.ts`, `GitHubDelivery`, `coordination-pump.ts`, `tracking-issue.ts`, `authorization.ts`, `remove-candidate.ts`, `shared.ts`, `resume-arrivals.ts`, `HistoryRefusal`, `routing.ts`, `sign-in-unpark.ts`, `incidents.ts`, `holdReason`, `inspect.ts`, `scheduled-work.ts`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `worker-result.ts`, `publish-pr.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `scan.ts`, `original-evidence.ts`, `plan-handoff.ts`, `cto-collector.ts`, `move-lane.ts`, `scheduler.ts`, `github-readiness.ts`, `board-block-history.ts`, `indeterminate`, `.getEffect`, `interrupted-work-recovery.ts`, `retrospective-subject.ts`, `it-specialist.ts`, `request.ts`, `original-git.ts`, `InspectorContent.tsx`, `recovery-route.ts`, `pilot-delivery.ts`, `Store`, `queue-repairs.ts`, `covered-alert/observe.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0610974610974611 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07641570141570142 - nodes in this community are weakly interconnected._