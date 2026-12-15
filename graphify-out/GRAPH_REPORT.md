# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1974 files · ~897,749 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11032 nodes · 51809 edges · 219 communities (211 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1566 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8149ece7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- transport.ts
- OfficeSnapshot
- github-delivery.ts
- officeTime
- decide-review.ts
- metadata-context.ts
- resume-control.ts
- board-preflight.ts
- index.tsx
- link-draft-issue.ts
- run-retrospective.ts
- assertDeliveryMayMutate
- follow-deploy.ts
- ref_node_path
- App.tsx
- accept-stage-result.ts
- daily-cto.ts
- knowledge.ts
- decide-review.ts
- artifact
- MapView.tsx
- repair-activation.ts
- move-aside.ts
- incidents/routes.ts
- linked-pickup.ts
- observe-github-merges.ts
- github.ts
- http/commands.ts
- store/effects.ts
- project-bindings.ts
- outbox.ts
- admit-improvement.ts
- read-inventory.ts
- failed-native-files.ts
- repairFreeze
- engine.ts
- task-briefing.ts
- .transaction
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- stage-result-schema.ts
- service-health.ts
- sanitize
- stopped-record.ts
- credential-spans.ts
- requireProof
- projects.ts
- EffectIntent
- ref_node_util
- enrollment-gate.ts
- canonical
- TelemetryPanel.tsx
- enrollment-gate.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- original-git.ts
- lesson-selection.ts
- indeterminate
- repair-session.ts
- deploy.ts
- projectPolicy
- covered-alert/observe.ts
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- controller-runtime.ts
- ci-publication.ts
- process.ts
- Offices
- command.ts
- hours-history.ts
- blocker-followups.ts
- delivery-retry.ts
- trial-proof.ts
- metered-runner.ts
- CommandFailure
- refresh-issue-state.cjs
- marker-correction.ts
- deployed-fixes.ts
- quota-writer-attribution.ts
- resume-arrivals.ts
- ref_zod
- cms-handoff/capture.ts
- jiraBinding
- pre-tool-vendor-readback.ts
- publish-pr.ts
- checkpoint-completion.ts
- ITDeskBlockers.tsx
- coordination.ts
- scheduler.ts
- ref_node_crypto
- ownedPath
- source-review-evidence.ts
- own-work.ts
- digest
- snapshot-stores.ts
- recovery-read-scope.ts
- readBoundedNoFollowSync
- offices.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- work.ts
- sign-in-unpark.ts
- failed-native-archive.ts
- accessibility-sources.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- request.ts
- JiraIssuePublisher
- .getEffect
- follow-production.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- weekly-rollup.ts
- metadata-admission.ts
- brain-maintenance.ts
- publish-refresh.cjs
- observe-metadata-patch.ts
- QuestionStepper.tsx
- assignment-poll.ts
- audit.ts
- Goals.tsx
- prewriter.ts
- owned-artifact.ts
- index.ts
- release-marker-policy.ts
- attested-metadata-advisories.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- .emit
- archive-plan.cjs
- investigations/ledger.ts
- excerpts.ts
- source-review-boundary.ts
- timed-statements.ts
- original-writer.ts
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- github-check-selection.ts
- Ticket
- restart-planning.ts
- time-readback.ts
- session-scope.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- advance-recovery.ts
- .save
- state-parts.ts
- readiness/failed-check-diagnosis.ts
- ref_node_url
- HistoryRefusal
- run-accounting.ts
- wiki-observation.ts
- repair-publisher.ts
- reconcile-merges.cjs
- inspect.ts
- pnpm-age-violation.ts
- poll-timings.ts
- shared.ts
- on-merge-sync.cjs
- time-ledger.ts
- telemetry/report.ts
- brain-audit-reuse.ts
- useLiveTiming.ts
- publisher-wait.ts
- vendor-readback-action.ts
- record-push.ts
- security.ts
- restart-writer.ts
- interrupted-work-recovery.ts
- failed-check-execution.ts
- DeploymentFence
- closeout-supervision-proof.ts
- validate_pr_body.cjs
- vendor-handoff.ts
- cost-ledger.ts
- OFFICE_REPOSITORY
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- history-archive.ts
- landed-fix.ts
- serve-graph.cjs
- candidate-build.ts
- OfficeConfigView.tsx
- command-registry.ts
- contracts/failed-check-diagnosis.ts
- source-comparison-packet.ts
- writer-outbox.ts
- jira-attempts.ts
- connectWith
- session-inventory-worker.ts
- select-attempt.ts
- write-boundary.ts
- continue-access-only-plan.ts
- workflow-recovery-audit.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- owner-step-items.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- restoreInPlace
- JiraWorklogTransport
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 423 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
5. `GitHubDelivery` - 225 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 175 edges
8. `workKey()` - 165 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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

## Communities (219 total, 8 thin omitted)

### Community 0 - "transport.ts"
Cohesion: 0.12
Nodes (22): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+14 more)

### Community 1 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (80): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, checkpointWorkHistory() (+72 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.05
Nodes (79): BasePreflightBoardRetry, writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+71 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (116): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+108 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (107): scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+99 more)

### Community 5 - "metadata-context.ts"
Cohesion: 0.16
Nodes (38): verifyAttestedPostWrite(), assertAttestedSelection(), attestedPredecessor(), assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment() (+30 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 7 - "board-preflight.ts"
Cohesion: 0.09
Nodes (59): hasOrdinaryLaneWrite(), laneEffectKey(), retiredStageClaim(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt() (+51 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (89): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+81 more)

### Community 9 - "link-draft-issue.ts"
Cohesion: 0.10
Nodes (36): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessControl, withHarnessWork(), runHarnessStage(), harnessStageResult() (+28 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (139): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+131 more)

### Community 11 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (91): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+83 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (66): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+58 more)

### Community 13 - "ref_node_path"
Cohesion: 0.06
Nodes (71): file, folder, logs, root, qualify(), removeAdoptedClone(), withoutReviewAdvisories(), hasUncertainEffects() (+63 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (86): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+78 more)

### Community 15 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (71): currentBoundWorker(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), needsDecision() (+63 more)

### Community 16 - "daily-cto.ts"
Cohesion: 0.05
Nodes (69): GoalChangeSchema, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), githubPRDescription(), leadershipContext(), collectCTOFacts() (+61 more)

### Community 17 - "knowledge.ts"
Cohesion: 0.05
Nodes (83): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+75 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (95): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+87 more)

### Community 19 - "artifact"
Cohesion: 0.05
Nodes (112): closeoutReceipt(), quotaProposal(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+104 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (102): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), Activity(), ActivityTimeline() (+94 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.07
Nodes (74): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+66 more)

### Community 22 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (130): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+122 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (116): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+108 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "github.ts"
Cohesion: 0.09
Nodes (26): boardReadFailure(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+18 more)

### Community 27 - "http/commands.ts"
Cohesion: 0.13
Nodes (21): configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), declineLessonIssue(), reactivateLesson(), retireLesson(), decideOfficeProposal() (+13 more)

### Community 28 - "store/effects.ts"
Cohesion: 0.06
Nodes (47): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+39 more)

### Community 29 - "project-bindings.ts"
Cohesion: 0.05
Nodes (67): nextAttemptAt(), az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+59 more)

### Community 30 - "outbox.ts"
Cohesion: 0.05
Nodes (69): capabilityBlockedReviews(), latestReviews(), assertConversationReadback(), Conversations, MessageInput, currentOutbox(), refreshBacklogPromotionOutbox(), finishLegacyItReadback() (+61 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (66): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+58 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (54): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+46 more)

### Community 33 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 34 - "repairFreeze"
Cohesion: 0.14
Nodes (49): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume(), ResumeAdmission, ResumeIntent (+41 more)

### Community 35 - "engine.ts"
Cohesion: 0.07
Nodes (9): ResumeProject, AzureMonitor, enableNightly(), drainMaintenance(), reconcileMaintenance(), requestMaintenance(), OfficeCapacity, officeCapacity() (+1 more)

### Community 36 - "task-briefing.ts"
Cohesion: 0.07
Nodes (46): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+38 more)

### Community 37 - ".transaction"
Cohesion: 0.09
Nodes (44): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+36 more)

### Community 38 - "incidents.ts"
Cohesion: 0.07
Nodes (56): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+48 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (50): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+42 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (92): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+84 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (70): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable(), heldApproachLevels() (+62 more)

### Community 42 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (41): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+33 more)

### Community 43 - "service-health.ts"
Cohesion: 0.09
Nodes (29): cleanupDue(), BACKLOG_PROMOTION, unsettledAlert(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow() (+21 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (70): deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+62 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.06
Nodes (87): operatorRollbackCredential(), OPERATOR_LOGIN, currentWriteCredential(), scope, withWriteCredential(), Publication, publishApproved(), branchChecklist() (+79 more)

### Community 48 - "projects.ts"
Cohesion: 0.06
Nodes (62): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+54 more)

### Community 49 - "EffectIntent"
Cohesion: 0.06
Nodes (49): quotaEffects(), readQuotaEffects(), initialManualStart(), originalBoardWrite(), settleOriginalBoard(), recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval (+41 more)

### Community 50 - "ref_node_util"
Cohesion: 0.06
Nodes (60): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), adoptedQuotaWriter(), assess(), assessDeliveryAuthority(), assessDeliveryEligibility() (+52 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+49 more)

### Community 52 - "canonical"
Cohesion: 0.08
Nodes (32): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, CaptureRecipient (+24 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 54 - "enrollment-gate.ts"
Cohesion: 0.21
Nodes (23): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+15 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): conversationResolved(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership (+40 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.13
Nodes (27): initiativeRoute(), implementationContinuationRoute(), knowledgeRoute(), goalHistory(), apiRoute(), officeConfigRoute(), officeConfigSummary(), codeGraphBlob() (+19 more)

### Community 58 - "original-git.ts"
Cohesion: 0.11
Nodes (47): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+39 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (46): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+38 more)

### Community 60 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (43): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+35 more)

### Community 62 - "deploy.ts"
Cohesion: 0.09
Nodes (60): controllerStartFailure(), abandon(), advance(), deploy(), exclusively(), unfinishedDeployments(), Commit, DEPLOY_STEPS (+52 more)

### Community 63 - "projectPolicy"
Cohesion: 0.07
Nodes (49): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+41 more)

### Community 64 - "covered-alert/observe.ts"
Cohesion: 0.04
Nodes (127): coveredAuthority(), coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), coveringOwner(), commentId() (+119 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (86): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY (+78 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (42): SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+34 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "controller-runtime.ts"
Cohesion: 0.07
Nodes (52): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+44 more)

### Community 69 - "ci-publication.ts"
Cohesion: 0.13
Nodes (21): Execute, installDependencies(), major(), PatchReadSink, lintPRContent(), ciCheckout(), finishCISetup(), verifyCIHooks() (+13 more)

### Community 70 - "process.ts"
Cohesion: 0.06
Nodes (62): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+54 more)

### Community 71 - "Offices"
Cohesion: 0.09
Nodes (11): QuestionNotifications, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations (+3 more)

### Community 72 - "command.ts"
Cohesion: 0.07
Nodes (49): ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey() (+41 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (36): ticketNumber(), approval, binding, commit, entry, hash, hoursApproval(), HoursReport (+28 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+43 more)

### Community 75 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (78): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+70 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.12
Nodes (42): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+34 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.05
Nodes (63): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+55 more)

### Community 78 - "CommandFailure"
Cohesion: 0.10
Nodes (28): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+20 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 81 - "deployed-fixes.ts"
Cohesion: 0.12
Nodes (33): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+25 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (27): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), attributedThread(), add(), CodexRequest (+19 more)

### Community 83 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (77): sourceVersions(), invalidateDismissals(), confirmsDisplay(), expectedComparison(), eventId(), PacketInput, absent(), IncidentChange (+69 more)

### Community 84 - "ref_zod"
Cohesion: 0.05
Nodes (89): displayEnabled(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+81 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (65): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+57 more)

### Community 86 - "jiraBinding"
Cohesion: 0.08
Nodes (72): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+64 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 88 - "publish-pr.ts"
Cohesion: 0.16
Nodes (18): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR(), PRContent (+10 more)

### Community 89 - "checkpoint-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+11 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.11
Nodes (27): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+19 more)

### Community 91 - "coordination.ts"
Cohesion: 0.09
Nodes (57): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+49 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 93 - "ref_node_crypto"
Cohesion: 0.09
Nodes (37): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+29 more)

### Community 94 - "ownedPath"
Cohesion: 0.05
Nodes (55): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, implementationReplacementResolution() (+47 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (59): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+51 more)

### Community 96 - "own-work.ts"
Cohesion: 0.07
Nodes (42): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP (+34 more)

### Community 97 - "digest"
Cohesion: 0.07
Nodes (47): ctoInputIdentityMatches(), ctoInputRecovered(), draftPushEffectId(), readBackRejectedDraftPush(), readRejection(), rejectedDraftPushes(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+39 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (48): openPullInventory(), CallCounts, boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned(), scopes (+40 more)

### Community 100 - "readBoundedNoFollowSync"
Cohesion: 0.10
Nodes (35): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+27 more)

### Community 101 - "offices.ts"
Cohesion: 0.06
Nodes (41): ConversationRetry, reconcileConversation(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader (+33 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.09
Nodes (45): planningOwner(), investigatedRecord(), referInvestigation(), withoutProviderOccurrence(), followPolicy(), accountHeld(), workerPolicy, due() (+37 more)

### Community 104 - "work.ts"
Cohesion: 0.05
Nodes (56): independentPlan(), planningRejection(), inspectRejectedPlan(), planningAction(), FLAGS, incidentCommand(), IncidentCommandIO, option() (+48 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop() (+13 more)

### Community 106 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (44): enqueueMetadataRecovery(), hash, originalMetadataWorker(), changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion() (+36 more)

### Community 107 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (31): disqualifiedPlacements, initialBacklogStatus(), GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), previouslyAssigned(), actionable() (+23 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.13
Nodes (36): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+28 more)

### Community 110 - "common.cjs"
Cohesion: 0.23
Nodes (17): connections(), fs, main(), path, slash(), collect(), add(), frontmatterTarget() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 112 - "request.ts"
Cohesion: 0.08
Nodes (69): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+61 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.11
Nodes (14): FeatureErrorCode, RecoveryDecision, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+6 more)

### Community 114 - ".getEffect"
Cohesion: 0.05
Nodes (133): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+125 more)

### Community 115 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "weekly-rollup.ts"
Cohesion: 0.04
Nodes (51): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson() (+43 more)

### Community 122 - "metadata-admission.ts"
Cohesion: 0.12
Nodes (37): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), attestedDescriptionProof(), Binding, historyBeforeWrite(), matchesBoundDescription() (+29 more)

### Community 123 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (22): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+14 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "observe-metadata-patch.ts"
Cohesion: 0.16
Nodes (22): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+14 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.16
Nodes (21): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+13 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (39): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings, pinCourier (+31 more)

### Community 128 - "audit.ts"
Cohesion: 0.09
Nodes (40): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+32 more)

### Community 129 - "Goals.tsx"
Cohesion: 0.14
Nodes (21): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), blank() (+13 more)

### Community 130 - "prewriter.ts"
Cohesion: 0.10
Nodes (37): project, [projectId, jobId, ...extra], [id, job, ...extra], project, matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims() (+29 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (23): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow() (+15 more)

### Community 132 - "index.ts"
Cohesion: 0.06
Nodes (41): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+33 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "attested-metadata-advisories.ts"
Cohesion: 0.17
Nodes (20): namedRepairIds(), acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), conflictMetadataAdvisories(), uniquelyAdvisory() (+12 more)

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
Nodes (28): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+20 more)

### Community 139 - ".emit"
Cohesion: 0.04
Nodes (100): recoverCTOInput(), cleanupDeliveryScratch(), resumeLinkedDelivery(), savedActivationFailure(), continuationScope(), continuationWorktree(), continuationGuard(), Assessment (+92 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+41 more)

### Community 142 - "excerpts.ts"
Cohesion: 0.31
Nodes (7): attemptArchive(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext (+8 more)

### Community 144 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 145 - "original-writer.ts"
Cohesion: 0.13
Nodes (24): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+16 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.11
Nodes (24): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+16 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 149 - "github-check-selection.ts"
Cohesion: 0.20
Nodes (20): checksPassed(), checksPending(), CheckStillFinishing, CurrentChecksWait, currentMergeChecks(), pass(), pending(), requireThat() (+12 more)

### Community 150 - "Ticket"
Cohesion: 0.08
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 151 - "restart-planning.ts"
Cohesion: 0.19
Nodes (21): assertPlanIssue(), assertPlanOwner(), canProposePlan(), planBinding(), planningCandidate(), planWorker(), readPlanBinding(), rejectedPlanBinding() (+13 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.14
Nodes (16): Attempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified(), Readback (+8 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "common.cjs"
Cohesion: 0.10
Nodes (22): fs, main(), parse(), path, crypto, { execFileSync }, fs, path (+14 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 157 - "advance-recovery.ts"
Cohesion: 0.18
Nodes (16): actions, advanceRecovery(), Commit, RecoveryActions, planningHold(), RecoveryCase, due(), finishCases() (+8 more)

### Community 158 - ".save"
Cohesion: 0.08
Nodes (28): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+20 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.20
Nodes (17): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, diagnoseFailedCheck() (+9 more)

### Community 161 - "ref_node_url"
Cohesion: 0.23
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 163 - "run-accounting.ts"
Cohesion: 0.06
Nodes (56): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+48 more)

### Community 164 - "wiki-observation.ts"
Cohesion: 0.15
Nodes (17): wikiRepair, checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree (+9 more)

### Community 165 - "repair-publisher.ts"
Cohesion: 0.19
Nodes (7): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "shared.ts"
Cohesion: 0.05
Nodes (75): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal() (+67 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (31): fs, main(), path, { spawnSync }, ensureInside(), hasSymlinkComponent(), substantive(), fieldSpan() (+23 more)

### Community 172 - "time-ledger.ts"
Cohesion: 0.25
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, clearUnsent(), dueUnsent(), markUnsent() (+5 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 174 - "brain-audit-reuse.ts"
Cohesion: 0.20
Nodes (13): bindBrainAuditEffects(), Effect, Known, assertPriorBrainAudit(), brainAuditRetryFingerprint(), Context, jsonAfter(), nativeSessionPath() (+5 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.12
Nodes (24): maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS, night(), STOPPED (+16 more)

### Community 178 - "record-push.ts"
Cohesion: 0.16
Nodes (17): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+9 more)

### Community 179 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.12
Nodes (35): quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+27 more)

### Community 181 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 182 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 184 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "vendor-handoff.ts"
Cohesion: 0.18
Nodes (16): closingPull(), assignProducedIssue(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner(), SETTLED (+8 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+22 more)

### Community 188 - "OFFICE_REPOSITORY"
Cohesion: 0.11
Nodes (29): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), OFFICE_REPOSITORY (+21 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 192 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-build.ts"
Cohesion: 0.09
Nodes (26): RepairAdmission, assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate() (+18 more)

### Community 195 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.38
Nodes (9): describe(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), PackageAgeFailure, withoutPackageAgeDetail(), failedCheckDetail() (+1 more)

### Community 198 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 199 - "writer-outbox.ts"
Cohesion: 0.40
Nodes (5): writerOutbox(), deliveryTeamQueue(), officeDiagnostics(), activeImplementRefusal(), refusalDetail()

### Community 200 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 201 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 203 - "select-attempt.ts"
Cohesion: 0.29
Nodes (6): LogSelection, Selection, WorkflowLogAssignment, WorkflowLogGap, WorkflowLogInput, WorkflowLogOwner

### Community 204 - "write-boundary.ts"
Cohesion: 0.05
Nodes (59): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly, executeAppOnly() (+51 more)

### Community 205 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 206 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "owner-step-items.ts"
Cohesion: 0.53
Nodes (4): OwnerStepItem, ownerStepItems(), signIn(), OwnerSteps

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `OfficeSnapshot`, `github-delivery.ts`, `decide-review.ts`, `metadata-context.ts`, `resume-control.ts`, `board-preflight.ts`, `link-draft-issue.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `ref_node_path`, `accept-stage-result.ts`, `daily-cto.ts`, `knowledge.ts`, `artifact`, `repair-activation.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `github.ts`, `http/commands.ts`, `store/effects.ts`, `project-bindings.ts`, `outbox.ts`, `admit-improvement.ts`, `repairFreeze`, `engine.ts`, `task-briefing.ts`, `.transaction`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `EffectIntent`, `ref_node_util`, `enrollment-gate.ts`, `canonical`, `enrollment-gate.ts`, `scheduled-work.ts`, `api-routes.ts`, `original-git.ts`, `lesson-selection.ts`, `indeterminate`, `projectPolicy`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `controller-runtime.ts`, `process.ts`, `Offices`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `delivery-retry.ts`, `trial-proof.ts`, `CommandFailure`, `marker-correction.ts`, `deployed-fixes.ts`, `resume-arrivals.ts`, `ref_zod`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `publish-pr.ts`, `checkpoint-completion.ts`, `ITDeskBlockers.tsx`, `coordination.ts`, `scheduler.ts`, `ref_node_crypto`, `ownedPath`, `source-review-evidence.ts`, `own-work.ts`, `digest`, `readBoundedNoFollowSync`, `offices.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `work.ts`, `sign-in-unpark.ts`, `failed-native-archive.ts`, `accessibility-sources.ts`, `time-scope.ts`, `jira-time.ts`, `request.ts`, `JiraIssuePublisher`, `.getEffect`, `follow-production.ts`, `session-bridge.ts`, `weekly-rollup.ts`, `metadata-admission.ts`, `brain-maintenance.ts`, `observe-metadata-patch.ts`, `assignment-poll.ts`, `prewriter.ts`, `owned-artifact.ts`, `attested-metadata-advisories.ts`, `maintenance/maintenance.ts`, `.emit`, `investigations/ledger.ts`, `source-review-boundary.ts`, `original-writer.ts`, `it-specialist.ts`, `Ticket`, `restart-planning.ts`, `time-readback.ts`, `advance-recovery.ts`, `.save`, `state-parts.ts`, `readiness/failed-check-diagnosis.ts`, `HistoryRefusal`, `run-accounting.ts`, `wiki-observation.ts`, `repair-publisher.ts`, `inspect.ts`, `poll-timings.ts`, `time-ledger.ts`, `brain-audit-reuse.ts`, `record-push.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `closeout-supervision-proof.ts`, `vendor-handoff.ts`, `cost-ledger.ts`, `source-comparison-packet.ts`, `writer-outbox.ts`, `jira-attempts.ts`, `write-boundary.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `transport.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12043010752688173 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github-delivery.ts`, `resume-control.ts`, `link-draft-issue.ts`, `follow-deploy.ts`, `ref_node_path`, `accept-stage-result.ts`, `knowledge.ts`, `move-aside.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `github.ts`, `http/commands.ts`, `store/effects.ts`, `project-bindings.ts`, `admit-improvement.ts`, `engine.ts`, `.transaction`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitize`, `requireProof`, `EffectIntent`, `canonical`, `enrollment-gate.ts`, `api-routes.ts`, `original-git.ts`, `repair-session.ts`, `deploy.ts`, `projectPolicy`, `worker-runtime.ts`, `controller-runtime.ts`, `ci-publication.ts`, `command.ts`, `hours-history.ts`, `delivery-retry.ts`, `trial-proof.ts`, `metered-runner.ts`, `CommandFailure`, `deployed-fixes.ts`, `resume-arrivals.ts`, `ref_zod`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `publish-pr.ts`, `checkpoint-completion.ts`, `coordination.ts`, `ownedPath`, `source-review-evidence.ts`, `digest`, `recovery-read-scope.ts`, `readBoundedNoFollowSync`, `offices.ts`, `investigation/wake.ts`, `failed-native-archive.ts`, `accessibility-sources.ts`, `jira-time.ts`, `request.ts`, `JiraIssuePublisher`, `.getEffect`, `session-bridge.ts`, `weekly-rollup.ts`, `brain-maintenance.ts`, `prewriter.ts`, `index.ts`, `maintenance/maintenance.ts`, `.emit`, `it-specialist.ts`, `Ticket`, `time-readback.ts`, `.save`, `wiki-observation.ts`, `poll-timings.ts`, `shared.ts`, `time-ledger.ts`, `record-push.ts`, `restart-writer.ts`, `vendor-handoff.ts`, `cost-ledger.ts`, `OFFICE_REPOSITORY`, `candidate-build.ts`, `command-registry.ts`, `connectWith`, `write-boundary.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `OfficeSnapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.04488124488124488 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `github-delivery.ts`, `owned-artifact.ts`, `prewriter.ts`, `decide-review.ts`, `attested-metadata-advisories.ts`, `metadata-context.ts`, `board-preflight.ts`, `link-draft-issue.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `.emit`, `ref_node_path`, `App.tsx`, `accept-stage-result.ts`, `daily-cto.ts`, `original-writer.ts`, `it-specialist.ts`, `artifact`, `decide-review.ts`, `github-check-selection.ts`, `officeTime`, `restart-planning.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `repairFreeze`, `inspect.ts`, `service-health.ts`, `sanitize`, `stopped-record.ts`, `brain-audit-reuse.ts`, `EffectIntent`, `ref_node_util`, `record-push.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `enrollment-gate.ts`, `scheduled-work.ts`, `closeout-supervision-proof.ts`, `original-git.ts`, `covered-alert/observe.ts`, `landed-fix.ts`, `ci-publication.ts`, `contracts/failed-check-diagnosis.ts`, `writer-outbox.ts`, `delivery-retry.ts`, `CommandFailure`, `marker-correction.ts`, `publish-pr.ts`, `coordination.ts`, `scheduler.ts`, `ownedPath`, `digest`, `recovery-read-scope.ts`, `sign-in-unpark.ts`, `failed-native-archive.ts`, `request.ts`, `.getEffect`, `metadata-admission.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04514851485148515 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0655280585569885 - nodes in this community are weakly interconnected._