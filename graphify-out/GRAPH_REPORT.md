# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2055 files · ~939,470 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11502 nodes · 54307 edges · 219 communities (210 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1642 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aa5ad87f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_crypto
- PeoplePanel.tsx
- project-graphql.ts
- officeTime
- accept-stage-result.ts
- digest
- trial-proof.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- lesson-selection.ts
- delivery-retry.ts
- follow-deploy.ts
- project-bindings-config.ts
- App.tsx
- ref_zod
- conversations/conversations.ts
- engine.ts
- decide-review.ts
- github/issue-publication.ts
- retrieval.ts
- repair-activation.ts
- owned-artifact.ts
- incidents/routes.ts
- linked-pickup.ts
- observe-github-merges.ts
- owner-merged-stopped.ts
- writer-admission.ts
- dependency-bots/adopt.ts
- failed-native-archive.ts
- work.ts
- checkedProjectKey
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- investigation/session.ts
- agents.ts
- ref_node_sqlite
- rate-limit-samples.ts
- ticket-stage-runner.ts
- jira-stage.ts
- snapshot-stores.ts
- sanitize
- stopped-record.ts
- ref_node_path
- requireProof
- Incident
- constellation-runtime.ts
- command-registry.ts
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- .getEffect
- pr-observation-graphql.ts
- scheduled-work.ts
- OfficeProject
- readiness/failed-check-diagnosis.ts
- publish-pr.ts
- restart-writer.ts
- repair-session.ts
- shared.ts
- windowFor
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- it-specialist.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- run.ts
- process.ts
- Offices
- follow-office.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-files.ts
- brain-maintenance.ts
- Store
- controller-runtime.ts
- indeterminate
- project-bindings.ts
- pre-tool-vendor-readback.ts
- spawn-command.ts
- investigations/ledger.ts
- cms-handoff/capture.ts
- .emit
- state-parts.ts
- metered-runner.ts
- EffectIntent
- http/commands.ts
- provider-observation.ts
- accessibility-sources.ts
- features/commands.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- request.ts
- original-git.ts
- Outbox.tsx
- recorded-gh-command.ts
- ref_node_os
- pr-observation-graphql.ts
- recovery-route.ts
- transport.ts
- dependencies.ts
- retry-binding.ts
- coordination-pump.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- TicketJob
- office-time.ts
- jiraBinding
- pnpm-age-violation.ts
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- codex-rollout.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- draft-card.ts
- continue-unsealed-qa.ts
- audit.ts
- RecoveryReadEvidence
- sign-in-unpark.ts
- projects.ts
- assignment-poll.ts
- worker-runtime.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- HistoryRefusal
- dates.cjs
- inspect.ts
- history-budget.ts
- TelemetryPanel.tsx
- it-request.ts
- intent.ts
- notifications.ts
- candidate-sandbox.ts
- useOfficePreferences.ts
- recover-source-scan.ts
- readBoundedNoFollowSync
- decide-review.ts
- cms-handoff/ledger.ts
- lifecycle/contract.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- features/publication.ts
- ref_node_url
- claude-session-inventory.ts
- pre-push-boundary.ts
- recover-completed.ts
- it-report.ts
- routing.ts
- run-accounting.ts
- display-check.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- original-evidence.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- prewriter.ts
- telemetry.ts
- trial-checkpoint.ts
- repair-tip.ts
- local-history.ts
- call-ledger.ts
- wait-idle.ts
- pre-tool-command-inventory.ts
- security.ts
- plan-handoff.ts
- metadata-park-words.ts
- resume-control.ts
- evidence-packet.ts
- validate_pr_body.cjs
- checkout-status.ts
- cost-ledger.ts
- interrupted-work-recovery.ts
- release-marker-policy.ts
- detail-html.cjs
- session-inventory-worker.ts
- github-progress-action.ts
- serve-graph.cjs
- scheduler.ts
- QuestionNotifications
- SessionBridge
- validate_wiki_pr_body.cjs
- continueAccessOnlyPlan
- session-coverage.ts
- npm-proof.ts
- open-issue-list.ts
- incidents.ts
- github-delivery.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- run-evidence.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- excerpts.ts
- Ticket
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 803 edges
2. `TicketJob` - 443 edges
3. `digest()` - 379 edges
4. `command()` - 246 edges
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
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (219 total, 9 thin omitted)

### Community 0 - "ref_node_crypto"
Cohesion: 0.10
Nodes (31): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+23 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.07
Nodes (71): refreshBacklogPromotionOutbox(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+63 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (116): officeTime(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, Outbox(), slackMessageStatus(), SlackDeliveryCard() (+108 more)

### Community 4 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (82): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+74 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (154): runHarnessStage(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+146 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.10
Nodes (37): changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked(), TrialProvider (+29 more)

### Community 7 - "scan.ts"
Cohesion: 0.06
Nodes (83): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+75 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (93): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+85 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (141): bindLegacyRetries(), LEGACY_LIMIT, Accepted, RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger() (+133 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (42): lessonRank(), priority(), normal(), words(), appliesAtStage(), Bucket, LESSON_LIMIT, lessonPurpose() (+34 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (38): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+30 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (43): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+35 more)

### Community 13 - "project-bindings-config.ts"
Cohesion: 0.09
Nodes (61): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+53 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (69): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+61 more)

### Community 15 - "ref_zod"
Cohesion: 0.07
Nodes (59): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+51 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (66): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+58 more)

### Community 17 - "engine.ts"
Cohesion: 0.06
Nodes (35): deliveryIntakeBlocker(), noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+27 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (102): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+94 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (57): PublicationReceipt, assignableUsers(), HISTORICAL_ASSIGNEE, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher (+49 more)

### Community 20 - "retrieval.ts"
Cohesion: 0.05
Nodes (80): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints (+72 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (101): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+93 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.19
Nodes (13): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), contractCli(), Category, enabled() (+5 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (46): activeDisplayRepair(), requireIdleDisplay(), readRepairIssue(), incidentsRoute(), liveDisplay(), packetOf(), resumeSwitch(), SwitchChange (+38 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (91): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+83 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.25
Nodes (21): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+13 more)

### Community 28 - "dependency-bots/adopt.ts"
Cohesion: 0.14
Nodes (27): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), adoptDependencyBot() (+19 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.04
Nodes (80): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+72 more)

### Community 30 - "work.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 31 - "checkedProjectKey"
Cohesion: 0.06
Nodes (85): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+77 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.11
Nodes (50): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+42 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (115): canonical(), sourceVersions(), credentialSpans(), ordered(), invalidateDismissals(), eventId(), AWS_KEY_ID, JSON_WEB_TOKEN (+107 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.06
Nodes (43): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap (+35 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (101): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson() (+93 more)

### Community 37 - "investigation/session.ts"
Cohesion: 0.08
Nodes (43): workerPolicy, caseContext(), turnHistory(), readEvidence(), evidence, investigationBudget(), isSource(), Operation (+35 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (78): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+70 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency (+55 more)

### Community 40 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (15): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+7 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+64 more)

### Community 42 - "jira-stage.ts"
Cohesion: 0.05
Nodes (61): featureDeliveryContext(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, historicalQAInterruptions() (+53 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (73): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+65 more)

### Community 46 - "ref_node_path"
Cohesion: 0.03
Nodes (257): recoverCTOInput(), outputs, assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+249 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (72): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+64 more)

### Community 48 - "Incident"
Cohesion: 0.05
Nodes (71): citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+63 more)

### Community 49 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (54): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), dashboardBlock(), enrolled(), assessmentSignal(), AssessmentSignals (+46 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (24): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+16 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (45): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop() (+37 more)

### Community 54 - ".getEffect"
Cohesion: 0.07
Nodes (76): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), LaneOperation, laneWrite() (+68 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.04
Nodes (96): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+88 more)

### Community 57 - "OfficeProject"
Cohesion: 0.08
Nodes (34): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, ReviewStart, covered(), inventory() (+26 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (25): CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, describe(), diagnoseFailedCheck() (+17 more)

### Community 59 - "publish-pr.ts"
Cohesion: 0.04
Nodes (115): readQuotaCandidate(), CheckoutMismatch, removeAdoptedClone(), retryRead(), Classification, readSuffix(), correctionChecks(), HISTORY_SENSITIVE (+107 more)

### Community 60 - "restart-writer.ts"
Cohesion: 0.13
Nodes (31): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+23 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (42): accountHeld(), reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability() (+34 more)

### Community 62 - "shared.ts"
Cohesion: 0.04
Nodes (79): initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute (+71 more)

### Community 63 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (84): laneName(), movableLane(), cardsAtStatus(), StatusWriteReceipt, AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark() (+76 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (107): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+99 more)

### Community 66 - "it-specialist.ts"
Cohesion: 0.15
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+14 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.19
Nodes (17): files(), invalid(), priorSessions(), rollouts(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES (+9 more)

### Community 69 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 70 - "process.ts"
Cohesion: 0.06
Nodes (66): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+58 more)

### Community 71 - "Offices"
Cohesion: 0.13
Nodes (6): connectInitiative(), CommittedBrain, hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 72 - "follow-office.ts"
Cohesion: 0.06
Nodes (59): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+51 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.13
Nodes (33): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+25 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (72): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), recoverItHandoff(), vendorReadbackConversationHistory() (+64 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (66): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+58 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 77 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (20): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+12 more)

### Community 78 - "Store"
Cohesion: 0.03
Nodes (161): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+153 more)

### Community 79 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+10 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.09
Nodes (38): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+30 more)

### Community 82 - "pre-tool-vendor-readback.ts"
Cohesion: 0.16
Nodes (24): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+16 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.11
Nodes (23): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+15 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (38): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+30 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (53): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+45 more)

### Community 86 - ".emit"
Cohesion: 0.12
Nodes (16): ConversationRetry, reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection (+8 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.09
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.10
Nodes (36): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+28 more)

### Community 89 - "EffectIntent"
Cohesion: 0.06
Nodes (36): originalBoardWrite(), settleOriginalBoard(), maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects() (+28 more)

### Community 90 - "http/commands.ts"
Cohesion: 0.09
Nodes (40): configureNotices(), noticeState(), retryRecipientLookup(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), acceptRetrospective() (+32 more)

### Community 91 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 92 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (21): disqualifiedPlacements, initialBacklogStatus(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+13 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.17
Nodes (38): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+30 more)

### Community 94 - "service-health.ts"
Cohesion: 0.08
Nodes (30): ITSpecialist, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), RequestContext, ServiceContext (+22 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (65): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+57 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 97 - "request.ts"
Cohesion: 0.07
Nodes (72): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+64 more)

### Community 98 - "original-git.ts"
Cohesion: 0.17
Nodes (26): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+18 more)

### Community 99 - "Outbox.tsx"
Cohesion: 0.05
Nodes (59): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+51 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "ref_node_os"
Cohesion: 0.17
Nodes (18): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), candidateWorkspace() (+10 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (52): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), closingDirectives(), includeBody(), ObservedPR (+44 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.06
Nodes (85): currentOutbox(), deliveryRetryDecisions(), restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject() (+77 more)

### Community 104 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 105 - "dependencies.ts"
Cohesion: 0.16
Nodes (26): compatible(), dependencyEligibility(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), discoveryPrompt() (+18 more)

### Community 106 - "retry-binding.ts"
Cohesion: 0.25
Nodes (15): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+7 more)

### Community 107 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (23): reconcileNoticeConfirmations(), dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations() (+15 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.05
Nodes (71): Attempt, twgProfile(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts() (+63 more)

### Community 110 - "common.cjs"
Cohesion: 0.09
Nodes (46): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+38 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "TicketJob"
Cohesion: 0.04
Nodes (82): cleanupDeliveryScratch(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+74 more)

### Community 113 - "office-time.ts"
Cohesion: 0.09
Nodes (31): assignmentDiagnostics(), diagnosticContext(), DailyCTOSummary, clockOptions, day, Instant, milliseconds, minutes (+23 more)

### Community 114 - "jiraBinding"
Cohesion: 0.12
Nodes (15): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+7 more)

### Community 115 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (56): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback() (+48 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (49): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+41 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.06
Nodes (51): appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppOnly, executeAppOnly() (+43 more)

### Community 123 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (53): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, boundGitHubRunner() (+45 more)

### Community 126 - "draft-card.ts"
Cohesion: 0.32
Nodes (9): NOT_AT_TARGET, cardStatusFrom(), readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), draftCardIntent() (+1 more)

### Community 127 - "continue-unsealed-qa.ts"
Cohesion: 0.14
Nodes (22): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+14 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.08
Nodes (38): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), OUTCOME, qaComment(), remote(), STAGE (+30 more)

### Community 131 - "projects.ts"
Cohesion: 0.07
Nodes (50): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+42 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (91): cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionBase(), promotionEffects(), confirmedGone(), goneQuery(), STOPPED (+83 more)

### Community 133 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief() (+46 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (32): maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+24 more)

### Community 139 - "HistoryRefusal"
Cohesion: 0.25
Nodes (16): HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert() (+8 more)

### Community 140 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 141 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 142 - "history-budget.ts"
Cohesion: 0.22
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute

### Community 143 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (34): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 144 - "it-request.ts"
Cohesion: 0.17
Nodes (32): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread(), isItHandoffReply() (+24 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 146 - "notifications.ts"
Cohesion: 0.06
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+35 more)

### Community 147 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (24): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+16 more)

### Community 150 - "readBoundedNoFollowSync"
Cohesion: 0.08
Nodes (43): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+35 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.06
Nodes (101): scratchInstructions(), admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+93 more)

### Community 152 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (39): CmsCaptureRefusal, proofStage(), verifyCmsCapture(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding() (+31 more)

### Community 153 - "lifecycle/contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - "features/publication.ts"
Cohesion: 0.24
Nodes (6): assertEnrollable(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity()

### Community 158 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 161 - "recover-completed.ts"
Cohesion: 0.07
Nodes (38): assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), namedRepairIds(), Pull, verifyConflictTarget(), candidate() (+30 more)

### Community 162 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 163 - "routing.ts"
Cohesion: 0.10
Nodes (26): validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+18 more)

### Community 164 - "run-accounting.ts"
Cohesion: 0.14
Nodes (24): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting() (+16 more)

### Community 165 - "display-check.ts"
Cohesion: 0.03
Nodes (176): actionFacts(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED (+168 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, slugify(), substantive(), fieldSpan(), frontmatterProblems() (+22 more)

### Community 172 - "prewriter.ts"
Cohesion: 0.19
Nodes (14): HistorySource, CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions() (+6 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 174 - "trial-checkpoint.ts"
Cohesion: 0.23
Nodes (12): claimTrial(), cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint(), acquireDeployLock() (+4 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "local-history.ts"
Cohesion: 0.17
Nodes (20): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+12 more)

### Community 177 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 178 - "wait-idle.ts"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 179 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 180 - "security.ts"
Cohesion: 0.09
Nodes (31): implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git(), Project (+23 more)

### Community 181 - "plan-handoff.ts"
Cohesion: 0.12
Nodes (37): eligibleForPlanRecovery(), BOARD_RULE, DECISION_RULE, implementInstruction(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs() (+29 more)

### Community 182 - "metadata-park-words.ts"
Cohesion: 0.32
Nodes (11): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+3 more)

### Community 183 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 184 - "evidence-packet.ts"
Cohesion: 0.23
Nodes (10): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+2 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.06
Nodes (74): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), costLedger(), summary() (+66 more)

### Community 188 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 189 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 192 - "github-progress-action.ts"
Cohesion: 0.32
Nodes (4): legacyPRInventoryCountError, PRInventoryError, credentialFailure, GitHubState

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 199 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 200 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 201 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 202 - "incidents.ts"
Cohesion: 0.07
Nodes (57): ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+49 more)

### Community 203 - "github-delivery.ts"
Cohesion: 0.04
Nodes (142): BasePreflightBoardRetry, findingsBlock(), deliveryHumanHeld(), conflictRefreshInstruction(), dependabotReviewGuidance(), MISSING_NATIVE_LINK, botAccount(), LABEL (+134 more)

### Community 204 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 205 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 206 - "run-evidence.ts"
Cohesion: 0.67
Nodes (3): comparable(), EvidenceOutcome, recordRunEvidence()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.05
Nodes (70): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+62 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "Ticket"
Cohesion: 0.11
Nodes (29): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), carriedNotRepeated(), changeScopeNote() (+21 more)

### Community 225 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_crypto`, `project-graphql.ts`, `accept-stage-result.ts`, `digest`, `trial-proof.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `project-bindings-config.ts`, `conversations/conversations.ts`, `engine.ts`, `decide-review.ts`, `github/issue-publication.ts`, `retrieval.ts`, `repair-activation.ts`, `owned-artifact.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `writer-admission.ts`, `dependency-bots/adopt.ts`, `failed-native-archive.ts`, `checkedProjectKey`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `investigation/session.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `jira-stage.ts`, `sanitize`, `stopped-record.ts`, `ref_node_path`, `requireProof`, `scheduled-captures.ts`, `read-only-stop.ts`, `.getEffect`, `scheduled-work.ts`, `publish-pr.ts`, `restart-writer.ts`, `shared.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `it-specialist.ts`, `run.ts`, `process.ts`, `Offices`, `follow-office.ts`, `hours-history.ts`, `blocker-followups.ts`, `brain-maintenance.ts`, `controller-runtime.ts`, `indeterminate`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `investigations/ledger.ts`, `cms-handoff/capture.ts`, `.emit`, `state-parts.ts`, `EffectIntent`, `http/commands.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `features/commands.ts`, `source-review-evidence.ts`, `request.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `dependencies.ts`, `retry-binding.ts`, `coordination-pump.ts`, `jira-time.ts`, `TicketJob`, `office-time.ts`, `jiraBinding`, `covered-alert/observe.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `draft-card.ts`, `continue-unsealed-qa.ts`, `sign-in-unpark.ts`, `assignment-poll.ts`, `worker-runtime.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `HistoryRefusal`, `inspect.ts`, `history-budget.ts`, `it-request.ts`, `intent.ts`, `notifications.ts`, `recover-source-scan.ts`, `readBoundedNoFollowSync`, `decide-review.ts`, `cms-handoff/ledger.ts`, `features/publication.ts`, `recover-completed.ts`, `routing.ts`, `run-accounting.ts`, `display-check.ts`, `original-evidence.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `prewriter.ts`, `trial-checkpoint.ts`, `security.ts`, `plan-handoff.ts`, `cost-ledger.ts`, `interrupted-work-recovery.ts`, `scheduler.ts`, `QuestionNotifications`, `SessionBridge`, `incidents.ts`, `github-delivery.ts`, `run-evidence.ts`, `Ticket`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `ref_node_crypto` be split into smaller, more focused modules?**
  _Cohesion score 0.10374149659863946 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `project-graphql.ts`, `sign-in-unpark.ts`, `accept-stage-result.ts`, `digest`, `assignment-poll.ts`, `scan.ts`, `officeTime`, `run-retrospective.ts`, `delivery-retry.ts`, `inspect.ts`, `conversations/conversations.ts`, `decide-review.ts`, `decide-review.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `writer-admission.ts`, `dependency-bots/adopt.ts`, `failed-native-archive.ts`, `recover-completed.ts`, `resume-arrivals.ts`, `routing.ts`, `observed.ts`, `original-evidence.ts`, `ticket-stage-runner.ts`, `prewriter.ts`, `stopped-record.ts`, `ref_node_path`, `sanitize`, `plan-handoff.ts`, `.getEffect`, `scheduled-work.ts`, `readiness/failed-check-diagnosis.ts`, `publish-pr.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `shared.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `it-specialist.ts`, `scheduler.ts`, `github-delivery.ts`, `Store`, `EffectIntent`, `request.ts`, `recovery-route.ts`, `dependencies.ts`, `retry-binding.ts`, `coordination-pump.ts`, `covered-alert/observe.ts`, `recovery-read-scope.ts`, `draft-card.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10453283996299723 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `project-graphql.ts`, `digest`, `promotion-pr.ts`, `trial-proof.ts`, `worker-runtime.ts`, `conversations/conversations.ts`, `it-request.ts`, `notifications.ts`, `retrieval.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `resume-arrivals.ts`, `display-check.ts`, `investigation/session.ts`, `agents.ts`, `jira-stage.ts`, `security.ts`, `read-only-stop.ts`, `.getEffect`, `scheduled-work.ts`, `publish-pr.ts`, `restart-writer.ts`, `repair-session.ts`, `github-progress-action.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `run.ts`, `process.ts`, `blocker-followups.ts`, `github-delivery.ts`, `Store`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `spawn-command.ts`, `.emit`, `state-parts.ts`, `excerpts.ts`, `Ticket`, `provider-observation.ts`, `EffectIntent`, `service-health.ts`, `pnpm-age-violation.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06879865348201136 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0631346578366446 - nodes in this community are weakly interconnected._