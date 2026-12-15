# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1965 files · ~893,249 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10980 nodes · 51530 edges · 212 communities (202 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1551 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9049d2b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- transport.ts
- Outbox.tsx
- github-delivery.ts
- index.tsx
- StageResult
- digest
- resume-control.ts
- board-preflight.ts
- Button
- TicketJob
- run-retrospective.ts
- park-writes.ts
- follow-deploy.ts
- command
- App.tsx
- InspectorContent.tsx
- retrospective-result.ts
- observed.ts
- decide-review.ts
- digest
- MapView.tsx
- repair-activation.ts
- remove-candidate.ts
- display-check.ts
- linked-pickup.ts
- observe-github-merges.ts
- pr-observation-shape.ts
- .emit
- vendor-issue.ts
- provider-observation.ts
- security.ts
- admit-improvement.ts
- read-inventory.ts
- failed-native-files.ts
- ref_node_crypto
- Engine
- worker-result.ts
- config.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- report-evidence.ts
- service-health.ts
- sanitize
- stopped-record.ts
- credential-spans.ts
- requireProof
- project-bindings-config.ts
- plan-handoff.ts
- currentAssignment
- enrollment-gate.ts
- canonical
- TelemetryPanel.tsx
- pilot-delivery.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- original-git.ts
- knowledge.ts
- indeterminate
- repair-session.ts
- controller-runtime.ts
- projects.ts
- tracking-issue.ts
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- deploy.ts
- GitHubDelivery
- authorize.ts
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- delivery-retry.ts
- trial-proof.ts
- call-scope.ts
- CommandFailure
- refresh-issue-state.cjs
- marker-correction.ts
- incidents/routes.ts
- quota-writer-attribution.ts
- Incident
- follow-office.ts
- cms-handoff/capture.ts
- .save
- vendor-readback-action.ts
- publish-pr.ts
- ref_zod
- shared.ts
- coordination.ts
- scheduler.ts
- features.ts
- copy.ts
- source-review-evidence.ts
- Ticket
- Store
- snapshot-stores.ts
- recovery-read-scope.ts
- jiraBinding
- writer-admission.ts
- pr-observation-graphql.ts
- Coordinator
- work.ts
- Execute
- failed-native-archive.ts
- accessibility-sources.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- github-readiness.ts
- JiraIssuePublisher
- project-graphql.ts
- follow-production.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- deploy-plan.ts
- local-config.ts
- publish-refresh.cjs
- judge-resumes.ts
- QuestionStepper.tsx
- assignment-poll.ts
- audit.ts
- recover-source-scan.ts
- verify-retirement.ts
- owned-artifact.ts
- index.ts
- release-marker-policy.ts
- proof-comment.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- discovery-recovery.ts
- archive-plan.cjs
- investigations/ledger.ts
- excerpts.ts
- source-review-boundary.ts
- timed-statements.ts
- http/context.ts
- it-specialist.ts
- useOfficePreferences.ts
- spawn-command.ts
- owner-merged-stopped.ts
- qa-comment.ts
- Execute
- repair-tip.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- notifications.ts
- state-parts.ts
- readiness/failed-check-diagnosis.ts
- ref_node_url
- covered-alert/observe.ts
- run-accounting.ts
- SessionBridge
- unsettledEffects
- reconcile-merges.cjs
- workflow-log/capture.ts
- pnpm-age-violation.ts
- poll-timings.ts
- accept-stage-result.ts
- on-merge-sync.cjs
- quota/reconcile.ts
- telemetry/report.ts
- call-ledger.ts
- requeue-returned.ts
- publisher-wait.ts
- outbox.ts
- record-push.ts
- checkout-status.ts
- restart-writer.ts
- recovery-ledger.ts
- jira-to-do.ts
- deployment-fence.ts
- delivery-subject.ts
- validate_pr_body.cjs
- draft-provenance.ts
- cost-ledger.ts
- candidate-workspace.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- azure.ts
- intent.ts
- serve-graph.cjs
- follow-operations.ts
- OfficeConfigView.tsx
- CommandRegistry
- plan-competition.ts
- office-qa-handoff.ts
- compare-handoffs.ts
- .getEffect
- write-boundary.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- packed-consumer-pnpm.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 766 edges
2. `TicketJob` - 423 edges
3. `digest()` - 351 edges
4. `command()` - 236 edges
5. `GitHubDelivery` - 225 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 175 edges
8. `workKey()` - 162 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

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

## Communities (212 total, 10 thin omitted)

### Community 0 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 1 - "Outbox.tsx"
Cohesion: 0.07
Nodes (39): coherentSendReceipt(), Receipt, ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel (+31 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.04
Nodes (112): BasePreflightBoardRetry, writerRestartInstruction(), scratchInstructions(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+104 more)

### Community 3 - "index.tsx"
Cohesion: 0.05
Nodes (133): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+125 more)

### Community 4 - "StageResult"
Cohesion: 0.05
Nodes (113): findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), handsOff(), DECISION_KINDS (+105 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (110): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+102 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 7 - "board-preflight.ts"
Cohesion: 0.08
Nodes (70): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+62 more)

### Community 8 - "Button"
Cohesion: 0.06
Nodes (75): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+67 more)

### Community 9 - "TicketJob"
Cohesion: 0.11
Nodes (31): CARD_STATUS_QUERY, ProjectProgress, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult(), receipt() (+23 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (135): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+127 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.08
Nodes (72): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), activeMetadataPark(), finishMetadataPark(), startMetadataParkReadBack() (+64 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (55): runningRevision(), runningRevision(), ROOT, runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input (+47 more)

### Community 13 - "command"
Cohesion: 0.09
Nodes (24): featureById(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, Link, linkFeature(), FeaturePublisher, publishFeature() (+16 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (70): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), blank(), goalInput (+62 more)

### Community 15 - "InspectorContent.tsx"
Cohesion: 0.15
Nodes (31): ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody, views (+23 more)

### Community 16 - "retrospective-result.ts"
Cohesion: 0.20
Nodes (9): Input, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema, Stage, LESSON_KINDS, LESSON_STAGES (+1 more)

### Community 17 - "observed.ts"
Cohesion: 0.05
Nodes (85): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+77 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (87): writerOutbox(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+79 more)

### Community 19 - "digest"
Cohesion: 0.03
Nodes (264): verifyQuotaWriterReview(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+256 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (100): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+92 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (91): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+83 more)

### Community 22 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (51): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+43 more)

### Community 23 - "display-check.ts"
Cohesion: 0.05
Nodes (102): DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED, DISPLAY_STAGE (+94 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (103): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, WAIT_STATUSES, automaticLane(), firstBacklog() (+95 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "pr-observation-shape.ts"
Cohesion: 0.15
Nodes (24): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR, enumValue() (+16 more)

### Community 27 - ".emit"
Cohesion: 0.06
Nodes (51): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), requeueWaitedImplement(), enqueueMetadataRecovery() (+43 more)

### Community 28 - "vendor-issue.ts"
Cohesion: 0.09
Nodes (32): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), normalized(), text, vendorFinding (+24 more)

### Community 29 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 30 - "security.ts"
Cohesion: 0.03
Nodes (100): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema (+92 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): hasSource(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement() (+65 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (52): [cmd,...rawArgs], AppTrialCommandIO, approvedReview(), approvedTargets(), checked(), digest, document, evidence (+44 more)

### Community 33 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.10
Nodes (68): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+60 more)

### Community 36 - "worker-result.ts"
Cohesion: 0.09
Nodes (37): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+29 more)

### Community 37 - "config.ts"
Cohesion: 0.10
Nodes (50): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS (+42 more)

### Community 38 - "incidents.ts"
Cohesion: 0.05
Nodes (74): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), identity(), reserved (+66 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (54): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+46 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (75): slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema (+67 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (89): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+81 more)

### Community 42 - "report-evidence.ts"
Cohesion: 0.13
Nodes (24): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+16 more)

### Community 43 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+18 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (84): checkEmployeeTarget(), employeeTargetChanged, permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), assertCandidateScope() (+76 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+53 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (69): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+61 more)

### Community 48 - "project-bindings-config.ts"
Cohesion: 0.14
Nodes (25): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+17 more)

### Community 49 - "plan-handoff.ts"
Cohesion: 0.07
Nodes (54): currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution(), single() (+46 more)

### Community 50 - "currentAssignment"
Cohesion: 0.06
Nodes (72): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), actionInventory(), NativeAction, passiveEvents, passiveItems (+64 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.14
Nodes (54): admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+46 more)

### Community 52 - "canonical"
Cohesion: 0.10
Nodes (30): matchesScannerObservation(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+22 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (49): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, displayAgentTask(), LiveAgentTask() (+41 more)

### Community 54 - "pilot-delivery.ts"
Cohesion: 0.18
Nodes (23): IntakeRequest, featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight (+15 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+41 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.14
Nodes (21): assertQuestionVisibility(), featureRoute(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec (+13 more)

### Community 58 - "original-git.ts"
Cohesion: 0.13
Nodes (38): readQuotaCandidate(), classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+30 more)

### Community 59 - "knowledge.ts"
Cohesion: 0.04
Nodes (108): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+100 more)

### Community 60 - "indeterminate"
Cohesion: 0.08
Nodes (47): Classification, ClassifyInput, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+39 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.07
Nodes (48): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+40 more)

### Community 62 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (54): StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine(), runController() (+46 more)

### Community 63 - "projects.ts"
Cohesion: 0.05
Nodes (59): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, captureEvidence, cmsHandoffHistory() (+51 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (52): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody() (+44 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (90): CommentReceipt, PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload (+82 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (47): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+39 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (58): itAgent(), withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair() (+50 more)

### Community 68 - "deploy.ts"
Cohesion: 0.08
Nodes (51): fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, ROLLED_BACK, readDeployToken() (+43 more)

### Community 69 - "GitHubDelivery"
Cohesion: 0.06
Nodes (50): Execute, installDependencies(), major(), removeAdoptedClone(), AlertContext, namedRepairIds(), HarnessControl, withHarnessWork() (+42 more)

### Community 70 - "authorize.ts"
Cohesion: 0.08
Nodes (51): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+43 more)

### Community 71 - "offices.ts"
Cohesion: 0.06
Nodes (27): QuestionNotifications, connectInitiative(), employeeDecisionCount(), CommittedBrain, leadershipContext(), expireLessons(), expiring(), graduateLessons() (+19 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (46): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+38 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (38): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+30 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (69): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), pumpIT(), queuedITMessage() (+61 more)

### Community 75 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+44 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.04
Nodes (84): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+76 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.06
Nodes (54): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+46 more)

### Community 78 - "CommandFailure"
Cohesion: 0.09
Nodes (28): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+20 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (56): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+48 more)

### Community 81 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (47): planningOwner(), citationFault(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+39 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (16): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+8 more)

### Community 83 - "Incident"
Cohesion: 0.06
Nodes (65): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+57 more)

### Community 84 - "follow-office.ts"
Cohesion: 0.10
Nodes (29): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+21 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 86 - ".save"
Cohesion: 0.08
Nodes (61): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+53 more)

### Community 87 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (54): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+46 more)

### Community 88 - "publish-pr.ts"
Cohesion: 0.15
Nodes (22): retryRead(), nextJobStage(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), createdContentSha256(), commitlintRejection(), developerPRContent() (+14 more)

### Community 89 - "ref_zod"
Cohesion: 0.10
Nodes (34): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion (+26 more)

### Community 90 - "shared.ts"
Cohesion: 0.04
Nodes (82): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, args, expired, historical, historicalSlackDisplay, reading() (+74 more)

### Community 91 - "coordination.ts"
Cohesion: 0.09
Nodes (44): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites() (+36 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "features.ts"
Cohesion: 0.12
Nodes (22): normalizeRound(), FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+14 more)

### Community 94 - "copy.ts"
Cohesion: 0.18
Nodes (18): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+10 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (76): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison() (+68 more)

### Community 96 - "Ticket"
Cohesion: 0.04
Nodes (94): nextAttemptAt(), carriedNotRepeated(), changeScopeNote(), Scoped, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+86 more)

### Community 97 - "Store"
Cohesion: 0.04
Nodes (56): ConversationRetry, outputs, readerStage, helperTelemetry(), RepairWaitEntry, HandlerRules, isCopyOperation(), OwnershipRead (+48 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (44): openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record (+36 more)

### Community 100 - "jiraBinding"
Cohesion: 0.05
Nodes (70): blocks(), commentMarkdown(), commentWords(), markdownWords(), storedWords(), assetDownloader(), attachmentKind(), evidenceDirectory() (+62 more)

### Community 101 - "writer-admission.ts"
Cohesion: 0.15
Nodes (31): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+23 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (36): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+28 more)

### Community 103 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 104 - "work.ts"
Cohesion: 0.07
Nodes (42): hasReaderRecoveryEvidence(), independentPlan(), planningRejection(), actionFacts(), ActionStores, currentContract(), finding(), readback (+34 more)

### Community 105 - "Execute"
Cohesion: 0.12
Nodes (28): Execute, assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+20 more)

### Community 106 - "failed-native-archive.ts"
Cohesion: 0.12
Nodes (25): dailyCheckpointRoute(), file, project, root, projectById(), readHistoryScope(), applyDisposition(), hash (+17 more)

### Community 107 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (26): defaultPickupStatus(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+18 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.06
Nodes (57): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+49 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 112 - "github-readiness.ts"
Cohesion: 0.06
Nodes (90): accountedWrite(), publishedHead(), sha(), assessDeliveryEligibility(), botAccount(), LABEL, readBotClosure(), retirable() (+82 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 114 - "project-graphql.ts"
Cohesion: 0.08
Nodes (66): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+58 more)

### Community 115 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (60): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, retryDelay() (+52 more)

### Community 122 - "deploy-plan.ts"
Cohesion: 0.22
Nodes (18): planDeployment(), createDeployToken(), writeDurable(), prepareTargetPlist(), stable(), Execute, releaseCommand(), ReleaseVerification (+10 more)

### Community 123 - "local-config.ts"
Cohesion: 0.13
Nodes (27): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+19 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+35 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (69): cleanupDeliveryScratch(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), closesIssue(), linkedBody() (+61 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "recover-source-scan.ts"
Cohesion: 0.19
Nodes (15): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+7 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.08
Nodes (40): project, [projectId, jobId, ...extra], [id, job, ...extra], project, OwnerCloseoutBoard, assessmentDomain, assessmentSubject(), assessOriginal() (+32 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (26): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), ghLogCacheEvidence(), acceptedCheckpointResult(), captureWorkerKnowledge(), BoundedBytes (+18 more)

### Community 132 - "index.ts"
Cohesion: 0.09
Nodes (32): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+24 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "proof-comment.ts"
Cohesion: 0.30
Nodes (15): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+7 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 139 - "discovery-recovery.ts"
Cohesion: 0.10
Nodes (25): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+17 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (56): failureOutranks(), diagnosticSnapshot(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+48 more)

### Community 142 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, overlaps() (+7 more)

### Community 144 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 145 - "http/context.ts"
Cohesion: 0.18
Nodes (9): PORT, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.19
Nodes (13): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+5 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+26 more)

### Community 149 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 150 - "qa-comment.ts"
Cohesion: 0.23
Nodes (11): plainWords(), tidy(), ReadableComment, devUpdate(), HEADLINE, parksInJira(), OUTCOME, qaComment() (+3 more)

### Community 151 - "Execute"
Cohesion: 0.33
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 152 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.13
Nodes (24): actions, advanceRecovery(), Commit, RecoveryActions, HoursActions, planningHold(), teachPlanning(), caseHistory() (+16 more)

### Community 158 - "notifications.ts"
Cohesion: 0.23
Nodes (11): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), Identity, mergeText() (+3 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.20
Nodes (19): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+11 more)

### Community 161 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (59): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+51 more)

### Community 163 - "run-accounting.ts"
Cohesion: 0.06
Nodes (57): BoundedRead, readBoundedNoFollow(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+49 more)

### Community 164 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 165 - "unsettledEffects"
Cohesion: 0.25
Nodes (16): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+8 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (30): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+22 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (93): exhaustBasePreflight(), currentBoundWorker(), withdrawRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), metadataCarriedAdvisoryIds(), ownedBefore() (+85 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 172 - "quota/reconcile.ts"
Cohesion: 0.27
Nodes (14): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+6 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): TelemetryRow, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 174 - "call-ledger.ts"
Cohesion: 0.12
Nodes (12): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+4 more)

### Community 175 - "requeue-returned.ts"
Cohesion: 0.27
Nodes (10): requeueSpentPreflight(), hasLaneEffect(), readBackLegacyLane(), Route, busy(), placedAfterStop(), requeueReturned(), revisionTime() (+2 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "outbox.ts"
Cohesion: 0.07
Nodes (44): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+36 more)

### Community 178 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 179 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.15
Nodes (25): quotaReplayBlocker(), unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+17 more)

### Community 181 - "recovery-ledger.ts"
Cohesion: 0.33
Nodes (8): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step

### Community 182 - "jira-to-do.ts"
Cohesion: 0.50
Nodes (7): deliveryIntakeBlocker(), enumerateIntakeList(), applyIntakeObservation(), jiraIssueRows(), jiraId(), readJiraTriageMatch(), triageJira()

### Community 183 - "deployment-fence.ts"
Cohesion: 0.24
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 184 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.08
Nodes (48): Attempt, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+40 more)

### Community 188 - "candidate-workspace.ts"
Cohesion: 0.19
Nodes (17): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+9 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "azure.ts"
Cohesion: 0.09
Nodes (37): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+29 more)

### Community 192 - "intent.ts"
Cohesion: 0.33
Nodes (5): ImplementationDecision, ImplementationContinuation, ImplementationContinuationInput, ImplementationContinuationRequest, SavedImplementationProof

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "follow-operations.ts"
Cohesion: 0.06
Nodes (64): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+56 more)

### Community 195 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 197 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 198 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 200 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 201 - ".getEffect"
Cohesion: 0.11
Nodes (38): NOT_AT_TARGET, readBackSavedDraftUpdates(), activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard(), CARD_ADD_RETRY_MS (+30 more)

### Community 204 - "write-boundary.ts"
Cohesion: 0.10
Nodes (37): botEditor(), comparePatchHistory(), AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), editQualification(), isFirstAppEdit() (+29 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `github-delivery.ts`, `StageResult`, `digest`, `resume-control.ts`, `board-preflight.ts`, `TicketJob`, `run-retrospective.ts`, `park-writes.ts`, `command`, `retrospective-result.ts`, `observed.ts`, `decide-review.ts`, `digest`, `repair-activation.ts`, `remove-candidate.ts`, `display-check.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `.emit`, `vendor-issue.ts`, `provider-observation.ts`, `security.ts`, `admit-improvement.ts`, `ref_node_crypto`, `Engine`, `worker-result.ts`, `config.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `plan-handoff.ts`, `currentAssignment`, `enrollment-gate.ts`, `pilot-delivery.ts`, `scheduled-work.ts`, `api-routes.ts`, `original-git.ts`, `knowledge.ts`, `indeterminate`, `controller-runtime.ts`, `projects.ts`, `tracking-issue.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `GitHubDelivery`, `authorize.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `delivery-retry.ts`, `trial-proof.ts`, `CommandFailure`, `marker-correction.ts`, `incidents/routes.ts`, `Incident`, `cms-handoff/capture.ts`, `.save`, `vendor-readback-action.ts`, `publish-pr.ts`, `ref_zod`, `shared.ts`, `coordination.ts`, `scheduler.ts`, `copy.ts`, `source-review-evidence.ts`, `Ticket`, `jiraBinding`, `writer-admission.ts`, `pr-observation-graphql.ts`, `work.ts`, `Execute`, `failed-native-archive.ts`, `accessibility-sources.ts`, `time-scope.ts`, `jira-time.ts`, `github-readiness.ts`, `JiraIssuePublisher`, `project-graphql.ts`, `follow-production.ts`, `session-bridge.ts`, `daily-cto.ts`, `judge-resumes.ts`, `assignment-poll.ts`, `recover-source-scan.ts`, `verify-retirement.ts`, `owned-artifact.ts`, `index.ts`, `proof-comment.ts`, `maintenance/maintenance.ts`, `discovery-recovery.ts`, `investigations/ledger.ts`, `source-review-boundary.ts`, `it-specialist.ts`, `owner-merged-stopped.ts`, `recovery-route.ts`, `notifications.ts`, `state-parts.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `run-accounting.ts`, `SessionBridge`, `unsettledEffects`, `workflow-log/capture.ts`, `poll-timings.ts`, `accept-stage-result.ts`, `requeue-returned.ts`, `record-push.ts`, `restart-writer.ts`, `delivery-subject.ts`, `draft-provenance.ts`, `cost-ledger.ts`, `candidate-workspace.ts`, `azure.ts`, `intent.ts`, `follow-operations.ts`, `.getEffect`, `write-boundary.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `Outbox.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07207792207792207 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `recover-source-scan.ts`, `verify-retirement.ts`, `github-delivery.ts`, `index.ts`, `resume-control.ts`, `board-preflight.ts`, `TicketJob`, `maintenance/maintenance.ts`, `discovery-recovery.ts`, `follow-deploy.ts`, `observed.ts`, `digest`, `remove-candidate.ts`, `display-check.ts`, `repair-tip.ts`, `.emit`, `vendor-issue.ts`, `provider-observation.ts`, `notifications.ts`, `admit-improvement.ts`, `Engine`, `SessionBridge`, `config.ts`, `agents.ts`, `ticket-stage-runner.ts`, `poll-timings.ts`, `service-health.ts`, `sanitize`, `requireProof`, `record-push.ts`, `restart-writer.ts`, `canonical`, `api-routes.ts`, `original-git.ts`, `knowledge.ts`, `candidate-workspace.ts`, `repair-session.ts`, `controller-runtime.ts`, `azure.ts`, `projects.ts`, `trial-pr-edit.ts`, `follow-operations.ts`, `cost-ledger.ts`, `deploy.ts`, `GitHubDelivery`, `authorize.ts`, `offices.ts`, `command.ts`, `.getEffect`, `hours-history.ts`, `worker-runtime.ts`, `trial-proof.ts`, `CommandRegistry`, `CommandFailure`, `call-scope.ts`, `incidents/routes.ts`, `Incident`, `cms-handoff/capture.ts`, `.save`, `vendor-readback-action.ts`, `publish-pr.ts`, `ref_zod`, `coordination.ts`, `copy.ts`, `source-review-evidence.ts`, `Store`, `jiraBinding`, `failed-native-archive.ts`, `accessibility-sources.ts`, `jira-time.ts`, `github-readiness.ts`, `JiraIssuePublisher`, `project-graphql.ts`, `session-bridge.ts`, `deploy-plan.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03568971448228414 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `recover-source-scan.ts`, `verify-retirement.ts`, `github-delivery.ts`, `StageResult`, `digest`, `release-marker-policy.ts`, `board-preflight.ts`, `park-writes.ts`, `observed.ts`, `display-check.ts`, `.emit`, `recovery-route.ts`, `failed-native-files.ts`, `covered-alert/observe.ts`, `run-accounting.ts`, `worker-result.ts`, `unsettledEffects`, `accept-stage-result.ts`, `sanitize`, `outbox.ts`, `plan-handoff.ts`, `currentAssignment`, `record-push.ts`, `delivery-subject.ts`, `draft-provenance.ts`, `repair-session.ts`, `projects.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `GitHubDelivery`, `marker-correction.ts`, `quota-writer-attribution.ts`, `vendor-readback-action.ts`, `publish-pr.ts`, `ref_zod`, `copy.ts`, `source-review-evidence.ts`, `Store`, `Execute`, `failed-native-archive.ts`, `github-readiness.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.04865993734772015 - nodes in this community are weakly interconnected._
- **Should `StageResult` be split into smaller, more focused modules?**
  _Cohesion score 0.04919160646714826 - nodes in this community are weakly interconnected._