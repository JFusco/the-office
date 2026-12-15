# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1974 files · ~897,879 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11034 nodes · 51815 edges · 227 communities (215 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1566 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ed2d1126`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- Role
- github-delivery.ts
- officeTime
- accept-stage-result.ts
- metadata-admission.ts
- resume-control.ts
- board-preflight.ts
- index.tsx
- link-draft-issue.ts
- run-retrospective.ts
- park-writes.ts
- deploy-plan.ts
- post-conflict-preparation.ts
- App.tsx
- refused-qa-result.ts
- conversations/conversations.ts
- office-lessons.ts
- decide-review.ts
- ref_node_path
- MapView.tsx
- repair-activation.ts
- remove-candidate.ts
- display-check.ts
- linked-pickup.ts
- observe-github-merges.ts
- goal-evidence.ts
- http/commands.ts
- .getEffect
- Engine
- outbox.ts
- admit-improvement.ts
- read-inventory.ts
- ownedPath
- resume-arrivals.ts
- engine.ts
- knowledge.ts
- recovery.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- qa/assignment.ts
- service-health.ts
- sanitize
- stopped-record.ts
- bare-value.ts
- requireProof
- project-binding-blocks.ts
- follow-office.ts
- requests.ts
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- features.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- return-marked-candidate.ts
- lesson-selection.ts
- marker-correction.ts
- repair-selection.ts
- deploy.ts
- cms-handoff/ledger.ts
- effect.ts
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- controller-runtime.ts
- project-graphql.ts
- features/workflow.ts
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- currentAssignment
- trial-proof.ts
- github-calls.ts
- deploy-command.ts
- refresh-issue-state.cjs
- marker-correction-task.ts
- project-bindings.ts
- quota-writer-attribution.ts
- command
- ref_zod
- cms-handoff/capture.ts
- .save
- pre-tool-vendor-readback.ts
- call-scope.ts
- workKey
- ITDeskBlockers.tsx
- writer-admission.ts
- scheduler.ts
- features/commands.ts
- digest
- source-review-evidence.ts
- jira-stage.ts
- retrospective-subject.ts
- snapshot-stores.ts
- recovery-read-scope.ts
- ticket-evidence.ts
- assignments.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- work.ts
- resume-after-sign-in.ts
- incidents/routes.ts
- assertDeliveryMayMutate
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- pr-conversation-comment.ts
- JiraIssuePublisher
- statusField
- follow-production.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- .emit
- publish-refresh.cjs
- OfficeSnapshot
- QuestionStepper.tsx
- assignment-poll.ts
- audit.ts
- Goals.tsx
- covered-alert/observe.ts
- source-review-boundary.ts
- index.ts
- release-marker-policy.ts
- checkout-status.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- artifact
- archive-plan.cjs
- investigations/ledger.ts
- excerpts.ts
- run-accounting.ts
- timed-statements.ts
- hasUncertainEffects
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- Coordinator
- Ticket
- plan-handoff.ts
- time-readback.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- notifications.ts
- state-parts.ts
- security.ts
- ref_node_url
- HistoryRefusal
- routing.ts
- request.ts
- repair-publisher.ts
- reconcile-merges.cjs
- vendor-readback-action.ts
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- shared.ts
- on-merge-sync.cjs
- unsent-time.ts
- telemetry/report.ts
- recover-it-handoff.ts
- coordination-pump.ts
- publisher-wait.ts
- goal-reviews.ts
- rejected-draft-push.ts
- reconcileGitHubWrite
- salvage-worktree.ts
- interrupted-work-recovery.ts
- accessibility-sources.ts
- DeploymentFence
- read-only-stop.ts
- validate_pr_body.cjs
- MaintenanceRun
- cost-ledger.ts
- candidate-workspace.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- OfficeProject
- repair-session.ts
- serve-graph.cjs
- candidate-build.ts
- replay.ts
- CommandRegistry
- local-config.ts
- recover-source-scan.ts
- call-ledger.ts
- readBoundedNoFollowSync
- FeatureWorkflow
- session-inventory-worker.ts
- TicketJob
- coordination.ts
- repair-tip.ts
- matchingOwner
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- reread-uncertain.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- Store
- vendor-issue-operator.ts
- ref_node_util
- cms-source-coverage.ts
- projects.ts
- source-comparison-packet.ts
- validate_wiki_pr_body.cjs
- delivery-subject.ts
- SessionBridge
- SoundPlayer
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 423 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
5. `GitHubDelivery` - 225 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 175 edges
8. `workKey()` - 167 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (227 total, 12 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.08
Nodes (39): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+31 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.05
Nodes (93): queueMergeNotice(), scratchInstructions(), findingsBlock(), resume(), resumeProviderReviews(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask() (+85 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (113): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+105 more)

### Community 4 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (133): currentBoundWorker(), readBoundRecovery(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+125 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (106): finishMetadataPark(), startMetadataParkReadBack(), assertParkDecision(), assertParkLocal(), metadataReturnEffectIds(), recoverMetadataPark(), Binding, Content (+98 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 7 - "board-preflight.ts"
Cohesion: 0.11
Nodes (49): hasOrdinaryLaneWrite(), resolveDeliveryWork(), retiredStageClaim(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+41 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (96): FeatureRound, lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps (+88 more)

### Community 9 - "link-draft-issue.ts"
Cohesion: 0.12
Nodes (26): NOT_AT_TARGET, cardStatusFrom(), readBackSavedDraftUpdates(), publicationClosingQuery, publishedClosingIssues(), commentAuthor(), BoardRecoveryConflict, boardRecoveryDraft() (+18 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (109): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+101 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.11
Nodes (52): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, advanceHistoricalPark(), inspectMetadataPark(), assertParkCurrent() (+44 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (39): releaseIdentity(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+31 more)

### Community 13 - "post-conflict-preparation.ts"
Cohesion: 0.08
Nodes (66): savedActivationFailure(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft() (+58 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (81): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+73 more)

### Community 15 - "refused-qa-result.ts"
Cohesion: 0.23
Nodes (13): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), retireRefusedQA(), savedQAResult() (+5 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (47): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+39 more)

### Community 17 - "office-lessons.ts"
Cohesion: 0.08
Nodes (56): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+48 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (95): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+87 more)

### Community 19 - "ref_node_path"
Cohesion: 0.04
Nodes (78): ctoInputIdentityMatches(), ctoInputRecovered(), quotaProposal(), verifyOriginalLead(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), allowed, originalReview() (+70 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (96): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+88 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (96): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+88 more)

### Community 22 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (25): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+17 more)

### Community 23 - "display-check.ts"
Cohesion: 0.06
Nodes (60): displayDescendant(), inHistoryOf(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256 (+52 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (90): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+82 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "goal-evidence.ts"
Cohesion: 0.20
Nodes (14): withGitHubOperation(), githubPRDescription(), restPR(), Api, terminalPRs(), azureGoalFacts(), azurePRDescription(), boundedEvidence() (+6 more)

### Community 27 - "http/commands.ts"
Cohesion: 0.07
Nodes (45): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+37 more)

### Community 28 - ".getEffect"
Cohesion: 0.06
Nodes (36): rejectStalePromotions(), harnessMergeAttempted(), mergeEffects(), officeMerge(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication() (+28 more)

### Community 29 - "Engine"
Cohesion: 0.07
Nodes (5): ResumeProject, BrainFollowup, Result, repairInPickupLane(), Engine

### Community 30 - "outbox.ts"
Cohesion: 0.09
Nodes (33): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+25 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (56): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+48 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "ownedPath"
Cohesion: 0.05
Nodes (63): project, [projectId, jobId, ...extra], currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery (+55 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (105): outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), restartStoppedWriters() (+97 more)

### Community 35 - "engine.ts"
Cohesion: 0.14
Nodes (21): noQuotaHold, enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+13 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.06
Nodes (57): learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), checkInput() (+49 more)

### Community 37 - "recovery.ts"
Cohesion: 0.21
Nodes (16): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+8 more)

### Community 38 - "incidents.ts"
Cohesion: 0.04
Nodes (86): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), FLAGS, incidentCommand() (+78 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+53 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (77): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+69 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+64 more)

### Community 42 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (28): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+20 more)

### Community 43 - "service-health.ts"
Cohesion: 0.08
Nodes (35): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+27 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.08
Nodes (60): ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+52 more)

### Community 46 - "bare-value.ts"
Cohesion: 0.10
Nodes (37): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+29 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (85): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+77 more)

### Community 48 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 49 - "follow-office.ts"
Cohesion: 0.10
Nodes (29): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+21 more)

### Community 50 - "requests.ts"
Cohesion: 0.05
Nodes (77): DeliveryAuthorityInput, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+69 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.10
Nodes (65): automaticPickupStatus(), defaultPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+57 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (14): CaptureRecipient, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, assertCurrentSourceAcceptance(), artifact (+6 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+31 more)

### Community 54 - "features.ts"
Cohesion: 0.14
Nodes (33): featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), automaticFeature(), FeaturePlanningConfig (+25 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+35 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.09
Nodes (32): Link, linkFeature(), assertQuestionVisibility(), featureRoute(), implementationPreview(), implementationContinuationRoute(), goalHistory(), PORT (+24 more)

### Community 58 - "return-marked-candidate.ts"
Cohesion: 0.10
Nodes (46): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+38 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (56): AssignmentHints, guidanceExcerpt(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), lessonForProject(), INSTALLED, installedLesson() (+48 more)

### Community 60 - "marker-correction.ts"
Cohesion: 0.08
Nodes (57): ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+49 more)

### Community 61 - "repair-selection.ts"
Cohesion: 0.07
Nodes (41): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairSessionInput, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS (+33 more)

### Community 62 - "deploy.ts"
Cohesion: 0.08
Nodes (56): Body, DeploymentFenceState, fenceTokenDigest(), activatedFollow(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance() (+48 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.14
Nodes (24): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+16 more)

### Community 64 - "effect.ts"
Cohesion: 0.05
Nodes (86): coveredIssueReadback(), closure(), comment(), coveredSubjects(), commentId(), CommentIntent, conversation(), exact() (+78 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (100): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, botEditor() (+92 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (29): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), resolveModelRoute(), labels (+21 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 68 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (16): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS (+8 more)

### Community 69 - "project-graphql.ts"
Cohesion: 0.09
Nodes (57): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), CARD_STATUS_QUERY (+49 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+50 more)

### Community 71 - "offices.ts"
Cohesion: 0.07
Nodes (24): writerOutbox(), QuestionNotifications, LANES, connectInitiative(), expireLessons(), expiring(), graduateLessons(), graduating() (+16 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (41): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+33 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (36): ticketNumber(), approval, binding, commit, entry, hash, hoursApproval(), HoursReport (+28 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+43 more)

### Community 75 - "currentAssignment"
Cohesion: 0.05
Nodes (98): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+90 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.12
Nodes (37): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+29 more)

### Community 77 - "github-calls.ts"
Cohesion: 0.11
Nodes (12): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, WriteCredential, credentialOptions(), QuotaGovernor (+4 more)

### Community 78 - "deploy-command.ts"
Cohesion: 0.09
Nodes (51): supportsGeneratedUpdates(), checkRepairTarget(), health, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+43 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (38): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim() (+30 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.07
Nodes (54): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+46 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (17): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+9 more)

### Community 83 - "command"
Cohesion: 0.05
Nodes (76): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+68 more)

### Community 84 - "ref_zod"
Cohesion: 0.05
Nodes (101): displayBinding(), displayBySubject(), displayEnabled(), parseUniqueJson(), repairSubject(), authorizeRepair(), Check, diagnosisOnly() (+93 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 86 - ".save"
Cohesion: 0.09
Nodes (61): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+53 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.07
Nodes (52): failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner() (+44 more)

### Community 89 - "workKey"
Cohesion: 0.04
Nodes (93): completedPRReview(), completedPRReviews(), completedPreparation(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+85 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.36
Nodes (9): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner() (+1 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.20
Nodes (27): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+19 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.13
Nodes (18): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+10 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.14
Nodes (28): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+20 more)

### Community 94 - "digest"
Cohesion: 0.08
Nodes (47): packedConsumerPnpmRepair(), sha256(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+39 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (59): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+51 more)

### Community 96 - "jira-stage.ts"
Cohesion: 0.05
Nodes (67): waitingStep(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+59 more)

### Community 97 - "retrospective-subject.ts"
Cohesion: 0.14
Nodes (18): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+10 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): quotaLinkedPR(), openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+30 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+23 more)

### Community 101 - "assignments.ts"
Cohesion: 0.05
Nodes (59): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), assignmentQuery(), common, problems, products, relevantNote() (+51 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), failPRInventory() (+45 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.09
Nodes (45): readOnlyHistory(), planningOwner(), CheckpointEligibility, referInvestigation(), withoutProviderOccurrence(), due(), Entry, latest() (+37 more)

### Community 104 - "work.ts"
Cohesion: 0.11
Nodes (25): effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE, planningCases(), Route (+17 more)

### Community 105 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 106 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (48): actionFacts(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+40 more)

### Community 107 - "assertDeliveryMayMutate"
Cohesion: 0.09
Nodes (44): Execute, installDependencies(), major(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), assertDeliveryMayMutate() (+36 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.15
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.10
Nodes (39): twgProfile(), health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects() (+31 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 112 - "pr-conversation-comment.ts"
Cohesion: 0.39
Nodes (7): Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment(), sendPrComment()

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.12
Nodes (15): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+7 more)

### Community 114 - "statusField"
Cohesion: 0.10
Nodes (44): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, laneName() (+36 more)

### Community 115 - "follow-production.ts"
Cohesion: 0.17
Nodes (21): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+13 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (44): RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, lastFriday(), ROLLUP_HISTORY, rollupDue(), RollupHooks, rollupPrompt() (+36 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.07
Nodes (42): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly, executeAppOnly() (+34 more)

### Community 123 - ".emit"
Cohesion: 0.08
Nodes (28): reconcileConversation(), recoverCTOInput(), enqueueMetadataRecovery(), hash, originalMetadataWorker(), laneRefusal, retryCaseLaneReadback(), commit (+20 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (41): DailyCTOSummary, vendorReadbackDetail(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), send(), ConversationDraft (+33 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (69): confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), refusal(), adoptDependencyBot() (+61 more)

### Community 128 - "audit.ts"
Cohesion: 0.06
Nodes (58): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+50 more)

### Community 129 - "Goals.tsx"
Cohesion: 0.08
Nodes (39): TeamView, SendMessage, recover(), OutboxSavedImplementation(), apply(), review(), reconcile(), Briefing() (+31 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (33): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareHistoryTarget(), historyProject() (+25 more)

### Community 131 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 132 - "index.ts"
Cohesion: 0.09
Nodes (22): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+14 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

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
Cohesion: 0.06
Nodes (41): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+33 more)

### Community 139 - "artifact"
Cohesion: 0.06
Nodes (81): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+73 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (60): finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+52 more)

### Community 142 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 143 - "run-accounting.ts"
Cohesion: 0.06
Nodes (59): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+51 more)

### Community 144 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 145 - "hasUncertainEffects"
Cohesion: 0.08
Nodes (41): namedRepairIds(), activeMetadataPark(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), idle() (+33 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.09
Nodes (33): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+25 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.16
Nodes (11): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+3 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+25 more)

### Community 149 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 150 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 151 - "plan-handoff.ts"
Cohesion: 0.11
Nodes (40): BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue() (+32 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.11
Nodes (25): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+17 more)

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
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.13
Nodes (24): captureLearning(), actions, advanceRecovery(), Commit, RecoveryActions, HoursActions, planningHold(), teachPlanning() (+16 more)

### Community 158 - "notifications.ts"
Cohesion: 0.10
Nodes (27): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+19 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 160 - "security.ts"
Cohesion: 0.05
Nodes (48): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+40 more)

### Community 161 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.08
Nodes (48): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+40 more)

### Community 163 - "routing.ts"
Cohesion: 0.09
Nodes (26): qaPolicyRoute(), validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment (+18 more)

### Community 164 - "request.ts"
Cohesion: 0.08
Nodes (69): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+61 more)

### Community 165 - "repair-publisher.ts"
Cohesion: 0.12
Nodes (13): TrialProvider, adapters, body, branch, pr, RepairAction, sha, title (+5 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (27): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS (+19 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (35): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+27 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "shared.ts"
Cohesion: 0.05
Nodes (78): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned() (+70 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 172 - "unsent-time.ts"
Cohesion: 0.17
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, dueReadback(), missedSinceVerified(), readBackTime() (+7 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 174 - "recover-it-handoff.ts"
Cohesion: 0.26
Nodes (19): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+11 more)

### Community 175 - "coordination-pump.ts"
Cohesion: 0.17
Nodes (25): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+17 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+15 more)

### Community 178 - "rejected-draft-push.ts"
Cohesion: 0.16
Nodes (16): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+8 more)

### Community 179 - "reconcileGitHubWrite"
Cohesion: 0.17
Nodes (20): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+12 more)

### Community 180 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 181 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 182 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (23): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+15 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 184 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "MaintenanceRun"
Cohesion: 0.15
Nodes (22): assignProducedIssue(), ProducedIssue, unrelatedStoppedNightly(), candidateOwner(), SETTLED, cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+14 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (25): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 188 - "candidate-workspace.ts"
Cohesion: 0.16
Nodes (20): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+12 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "OfficeProject"
Cohesion: 0.15
Nodes (18): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, OfficeConfigInputs, officeConfigRoute() (+10 more)

### Community 192 - "repair-session.ts"
Cohesion: 0.14
Nodes (23): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), files(), invalid() (+15 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-build.ts"
Cohesion: 0.16
Nodes (20): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+12 more)

### Community 195 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 197 - "local-config.ts"
Cohesion: 0.23
Nodes (16): assertFeaturePlanningConfig(), FeaturePlanningBindings, goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry (+8 more)

### Community 198 - "recover-source-scan.ts"
Cohesion: 0.13
Nodes (25): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, baselineOnly() (+17 more)

### Community 199 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 200 - "readBoundedNoFollowSync"
Cohesion: 0.15
Nodes (18): maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, origin (+10 more)

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 203 - "TicketJob"
Cohesion: 0.05
Nodes (81): BasePreflightBoardRetry, writerRestartInstruction(), removeAdoptedClone(), harnessDelivers(), implementationLane(), dependabotReviewGuidance(), dispatchLeadAssessment(), unadmitted() (+73 more)

### Community 204 - "coordination.ts"
Cohesion: 0.19
Nodes (15): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), legacy, validateNativeContinuation(), maintenanceSuperseded() (+7 more)

### Community 205 - "repair-tip.ts"
Cohesion: 0.20
Nodes (18): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR, repairHistory(), check() (+10 more)

### Community 206 - "matchingOwner"
Cohesion: 0.13
Nodes (28): AdmissionOwners, admittedOwners(), matchingOwner(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup(), decisionMarker(), recordMetadataParkIssueStop() (+20 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "reread-uncertain.ts"
Cohesion: 0.23
Nodes (7): dueSlackReread(), rereadUncertainSlack(), runningRevision(), SlackMessages, runningRevision(), runningRevision(), runtimeRevision()

### Community 216 - "Store"
Cohesion: 0.08
Nodes (43): ConversationRetry, quotaEffects(), readQuotaEffects(), quotaReplayBlocker(), hasLaneEffect(), readBackLegacyLane(), Route, originalBoardWrite() (+35 more)

### Community 217 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 218 - "ref_node_util"
Cohesion: 0.10
Nodes (41): byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes(), verifyReviewBytes(), ReviewArtifact, ReviewCandidate (+33 more)

### Community 219 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (11): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+3 more)

### Community 220 - "projects.ts"
Cohesion: 0.23
Nodes (10): ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs(), persistedProject() (+2 more)

### Community 221 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 223 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workflow-log/capture.ts`, `github-delivery.ts`, `accept-stage-result.ts`, `metadata-admission.ts`, `board-preflight.ts`, `link-draft-issue.ts`, `run-retrospective.ts`, `park-writes.ts`, `post-conflict-preparation.ts`, `refused-qa-result.ts`, `conversations/conversations.ts`, `office-lessons.ts`, `ref_node_path`, `repair-activation.ts`, `remove-candidate.ts`, `display-check.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `goal-evidence.ts`, `http/commands.ts`, `.getEffect`, `Engine`, `outbox.ts`, `admit-improvement.ts`, `ownedPath`, `resume-arrivals.ts`, `engine.ts`, `knowledge.ts`, `recovery.ts`, `incidents.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `requests.ts`, `enrollment-gate.ts`, `features.ts`, `scheduled-work.ts`, `api-routes.ts`, `return-marked-candidate.ts`, `lesson-selection.ts`, `marker-correction.ts`, `deploy.ts`, `cms-handoff/ledger.ts`, `effect.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `OfficeScene.tsx`, `controller-runtime.ts`, `project-graphql.ts`, `features/workflow.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `currentAssignment`, `trial-proof.ts`, `marker-correction-task.ts`, `project-bindings.ts`, `command`, `ref_zod`, `cms-handoff/capture.ts`, `.save`, `pre-tool-vendor-readback.ts`, `workKey`, `ITDeskBlockers.tsx`, `writer-admission.ts`, `scheduler.ts`, `features/commands.ts`, `digest`, `source-review-evidence.ts`, `jira-stage.ts`, `retrospective-subject.ts`, `ticket-evidence.ts`, `assignments.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `work.ts`, `resume-after-sign-in.ts`, `incidents/routes.ts`, `assertDeliveryMayMutate`, `time-scope.ts`, `jira-time.ts`, `pr-conversation-comment.ts`, `JiraIssuePublisher`, `statusField`, `follow-production.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `.emit`, `OfficeSnapshot`, `assignment-poll.ts`, `audit.ts`, `covered-alert/observe.ts`, `source-review-boundary.ts`, `maintenance/maintenance.ts`, `artifact`, `investigations/ledger.ts`, `run-accounting.ts`, `hasUncertainEffects`, `it-specialist.ts`, `Ticket`, `plan-handoff.ts`, `time-readback.ts`, `recovery-route.ts`, `notifications.ts`, `state-parts.ts`, `HistoryRefusal`, `routing.ts`, `request.ts`, `repair-publisher.ts`, `readiness/failed-check-diagnosis.ts`, `poll-timings.ts`, `shared.ts`, `unsent-time.ts`, `telemetry/report.ts`, `recover-it-handoff.ts`, `coordination-pump.ts`, `goal-reviews.ts`, `rejected-draft-push.ts`, `reconcileGitHubWrite`, `interrupted-work-recovery.ts`, `accessibility-sources.ts`, `read-only-stop.ts`, `MaintenanceRun`, `cost-ledger.ts`, `candidate-workspace.ts`, `OfficeProject`, `recover-source-scan.ts`, `readBoundedNoFollowSync`, `FeatureWorkflow`, `TicketJob`, `coordination.ts`, `matchingOwner`, `reread-uncertain.ts`, `ref_node_util`, `source-comparison-packet.ts`, `delivery-subject.ts`, `SessionBridge`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `github-delivery.ts`, `accept-stage-result.ts`, `link-draft-issue.ts`, `deploy-plan.ts`, `office-lessons.ts`, `ref_node_path`, `repair-activation.ts`, `remove-candidate.ts`, `display-check.ts`, `http/commands.ts`, `.getEffect`, `Engine`, `admit-improvement.ts`, `ownedPath`, `engine.ts`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitize`, `requireProof`, `requests.ts`, `source-scan-archive.ts`, `api-routes.ts`, `marker-correction.ts`, `repair-selection.ts`, `deploy.ts`, `cms-handoff/ledger.ts`, `effect.ts`, `worker-runtime.ts`, `controller-runtime.ts`, `project-graphql.ts`, `features/workflow.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `trial-proof.ts`, `github-calls.ts`, `deploy-command.ts`, `project-bindings.ts`, `ref_zod`, `cms-handoff/capture.ts`, `.save`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `workKey`, `digest`, `source-review-evidence.ts`, `ticket-evidence.ts`, `assignments.ts`, `investigation/wake.ts`, `incidents/routes.ts`, `assertDeliveryMayMutate`, `jira-time.ts`, `pr-conversation-comment.ts`, `JiraIssuePublisher`, `statusField`, `session-bridge.ts`, `assignment-poll.ts`, `covered-alert/observe.ts`, `index.ts`, `maintenance/maintenance.ts`, `artifact`, `Ticket`, `time-readback.ts`, `notifications.ts`, `routing.ts`, `poll-timings.ts`, `shared.ts`, `unsent-time.ts`, `coordination-pump.ts`, `rejected-draft-push.ts`, `salvage-worktree.ts`, `accessibility-sources.ts`, `MaintenanceRun`, `cost-ledger.ts`, `candidate-workspace.ts`, `repair-session.ts`, `candidate-build.ts`, `CommandRegistry`, `recover-source-scan.ts`, `FeatureWorkflow`, `TicketJob`, `coordination.ts`, `repair-tip.ts`, `Store`, `SessionBridge`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.10938775510204081 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `audit.ts`, `workflow-log/capture.ts`, `github-delivery.ts`, `covered-alert/observe.ts`, `accept-stage-result.ts`, `metadata-admission.ts`, `officeTime`, `board-preflight.ts`, `link-draft-issue.ts`, `run-retrospective.ts`, `park-writes.ts`, `artifact`, `post-conflict-preparation.ts`, `refused-qa-result.ts`, `conversations/conversations.ts`, `hasUncertainEffects`, `it-specialist.ts`, `ref_node_path`, `decide-review.ts`, `remove-candidate.ts`, `plan-handoff.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `.getEffect`, `outbox.ts`, `ownedPath`, `resume-arrivals.ts`, `HistoryRefusal`, `request.ts`, `routing.ts`, `incidents.ts`, `readiness/failed-check-diagnosis.ts`, `shared.ts`, `sanitize`, `stopped-record.ts`, `coordination-pump.ts`, `rejected-draft-push.ts`, `requests.ts`, `interrupted-work-recovery.ts`, `features.ts`, `scheduled-work.ts`, `return-marked-candidate.ts`, `marker-correction.ts`, `effect.ts`, `worker-runtime.ts`, `project-graphql.ts`, `currentAssignment`, `matchingOwner`, `marker-correction-task.ts`, `Store`, `workKey`, `ref_node_util`, `writer-admission.ts`, `call-scope.ts`, `scheduler.ts`, `delivery-subject.ts`, `retrospective-subject.ts`, `recovery-read-scope.ts`, `assertDeliveryMayMutate`, `statusField`, `.emit`, `assignment-poll.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04953972868217054 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06407158836689038 - nodes in this community are weakly interconnected._