# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1975 files · ~899,341 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11042 nodes · 51897 edges · 219 communities (212 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1572 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d79349d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- readBoundedBytesNoFollowSync
- PeoplePanel.tsx
- delivery-retry.ts
- officeTime
- deliveryInputSha256
- digest
- redactEvidence
- holdReason
- index.tsx
- record-trigger.ts
- run-retrospective.ts
- harnessDelivers
- deploy-plan.ts
- requests.ts
- App.tsx
- refused-qa-result.ts
- goal-reporting.ts
- knowledge.ts
- decide-review.ts
- ref_node_path
- DrawerTopic.tsx
- repair-activation.ts
- move-aside.ts
- display-check.ts
- linked-pickup.ts
- observe-github-merges.ts
- goal-evidence.ts
- marker-correction.ts
- EffectIntent
- continue-unsealed-qa.ts
- outbox.ts
- admit-improvement.ts
- read-inventory.ts
- readback-evidence.ts
- resume-arrivals.ts
- jira-stage.ts
- observed.ts
- publication-identity.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- jira-azure/workflow.ts
- service-health.ts
- sanitize
- stopped-record.ts
- credential-spans.ts
- requireProof
- projects.ts
- AssignmentKnowledge.tsx
- closeout-recovery.ts
- enrollment-gate.ts
- SourceScanArchive
- TelemetryPanel.tsx
- pilot-delivery.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- security.ts
- original-git.ts
- lesson-selection.ts
- classify-marked-commits.ts
- repair-session.ts
- deploy.ts
- projectPolicy
- tracking-issue.ts
- trial-pr-edit.ts
- repair-session-receipt.ts
- OfficeScene.tsx
- controller-runtime.ts
- run-accounting.ts
- features/workflow.ts
- offices.ts
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- currentAssignment
- trial-proof.ts
- github-calls.ts
- ref_zod
- refresh-issue-state.cjs
- marker-correction-task.ts
- engine.ts
- quota-writer-attribution.ts
- judge-resumes.ts
- follow-operations.ts
- cms-handoff/capture.ts
- .save
- pre-tool-vendor-readback.ts
- metered-runner.ts
- process.ts
- ITDeskBlockers.tsx
- coordination-pump.ts
- scheduler.ts
- config.ts
- intent.ts
- source-observation.ts
- resume-reconciliation.ts
- weekly-rollup.ts
- snapshot-stores.ts
- RecoveryReadEvidence
- ticket-evidence.ts
- checkedProjectKey
- pr-observation-graphql.ts
- investigation/wake.ts
- work.ts
- resume-after-sign-in.ts
- incidents/routes.ts
- StageResult
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- Agents
- stage-result-schema.ts
- store.ts
- repair-routes.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- ControlStore
- .getEffect
- .emit
- publish-refresh.cjs
- Outbox.tsx
- features.ts
- assignment-poll.ts
- audit.ts
- failed-native-archive.ts
- prewriter.ts
- source-review-boundary.ts
- failed-native-files.ts
- release-marker-policy.ts
- history-budget.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- implementation-recovery.ts
- archive-plan.cjs
- investigations/ledger.ts
- change-scope.ts
- telemetry.ts
- pr-observation-shape.ts
- workKey
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- scoped-reads.ts
- Ticket
- github-delivery.ts
- time-readback.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- captureLearning
- conversations/slack.ts
- state-parts.ts
- control-store.ts
- reuse-quality.mjs
- HistoryRefusal
- worker-runtime.ts
- github-readiness.ts
- RepairAction
- reconcile-merges.cjs
- MaintenanceRun
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- shared.ts
- on-merge-sync.cjs
- time-ledger.ts
- telemetry/report.ts
- conversations/conversations.ts
- OfficeConfigView.tsx
- publisher-wait.ts
- daily-cto.ts
- connectWith
- codex-rollout.ts
- restart-writer.ts
- canonical
- source-review-evidence.ts
- recovery-route.ts
- read-only-stop.ts
- validate_pr_body.cjs
- draft-provenance.ts
- cost-ledger.ts
- incident-command.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- session-coverage.ts
- open-issue-list.ts
- serve-graph.cjs
- candidate-build.ts
- restoreInPlace
- CommandRegistry
- local-config.ts
- recover-source-scan.ts
- call-ledger.ts
- source-scan-archive.ts
- ITFollowUps.tsx
- session-inventory-worker.ts
- GitHubDelivery
- wait-idle.ts
- repair-tip.ts
- evidence-text.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- reread-uncertain.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- quota/reconcile.ts
- highestStableAtLeast
- compare-handoffs.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 773 edges
2. `TicketJob` - 424 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
5. `GitHubDelivery` - 226 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 167 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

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

## Communities (219 total, 7 thin omitted)

### Community 0 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+33 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 2 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (48): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+40 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (103): DailyCTOSummary, clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime() (+95 more)

### Community 4 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (103): assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT (+95 more)

### Community 5 - "digest"
Cohesion: 0.06
Nodes (109): hasUncertainEffects(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+101 more)

### Community 6 - "redactEvidence"
Cohesion: 0.07
Nodes (39): sourceVersions(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+31 more)

### Community 7 - "holdReason"
Cohesion: 0.08
Nodes (64): hasOrdinaryLaneWrite(), assertMayMutate(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+56 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (115): KnowledgeActivity, KnowledgeActivityPage, lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+107 more)

### Community 9 - "record-trigger.ts"
Cohesion: 0.10
Nodes (48): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), currentTerminalCandidates(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+40 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (80): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+72 more)

### Community 11 - "harnessDelivers"
Cohesion: 0.05
Nodes (114): ProjectCard, assertDeliveryMayMutate(), harnessDelivers(), legacyRecovery(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords() (+106 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (39): DATA, releaseIdentity(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+31 more)

### Community 13 - "requests.ts"
Cohesion: 0.06
Nodes (82): partialLocalCleanupCandidate(), savedActivationFailure(), continuationNativeReview(), continuationWorktree(), dependencyVersion(), handoffSavedPrerequisites(), hasSavedPrerequisiteResult(), Ownership (+74 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (72): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+64 more)

### Community 15 - "refused-qa-result.ts"
Cohesion: 0.24
Nodes (12): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), retireRefusedQA(), savedQAResult() (+4 more)

### Community 16 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (25): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+17 more)

### Community 17 - "knowledge.ts"
Cohesion: 0.08
Nodes (57): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), Curation, CurationAction, normalizeStatement() (+49 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (108): jiraQueueProgress(), nextStage(), JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+100 more)

### Community 19 - "ref_node_path"
Cohesion: 0.05
Nodes (55): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+47 more)

### Community 20 - "DrawerTopic.tsx"
Cohesion: 0.04
Nodes (86): KnowledgeEdge, KnowledgeMap, KnowledgeNode, createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget() (+78 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (97): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+89 more)

### Community 22 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 23 - "display-check.ts"
Cohesion: 0.05
Nodes (92): ActionFact, ActionFactSchema, ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+84 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (82): NOT_LANDED_SETTLE_MS, handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest (+74 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "goal-evidence.ts"
Cohesion: 0.20
Nodes (13): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), azureGoalFacts(), azurePRDescription() (+5 more)

### Community 27 - "marker-correction.ts"
Cohesion: 0.13
Nodes (37): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+29 more)

### Community 28 - "EffectIntent"
Cohesion: 0.06
Nodes (54): Write, FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher (+46 more)

### Community 29 - "continue-unsealed-qa.ts"
Cohesion: 0.11
Nodes (28): OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), continueOwnershipRead() (+20 more)

### Community 30 - "outbox.ts"
Cohesion: 0.10
Nodes (30): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+22 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (55): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+47 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (49): [cmd,...rawArgs], AppTrialCommandIO, approvedReview(), approvedTargets(), checked(), digest, document, evidence (+41 more)

### Community 33 - "readback-evidence.ts"
Cohesion: 0.06
Nodes (62): project, [projectId, jobId, ...extra], cleanupDeliveryScratch(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+54 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): outputs, quotaObserver(), writer(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+61 more)

### Community 35 - "jira-stage.ts"
Cohesion: 0.09
Nodes (27): waitingStep(), parksInJira(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), readbackDispatchGuidance(), REVIEW_FINDINGS_RULE, OUTCOME (+19 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (77): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), commit(), positiveProviderId(), workflowComparison(), recordAcceptedKnowledge() (+69 more)

### Community 37 - "publication-identity.ts"
Cohesion: 0.11
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+15 more)

### Community 38 - "incidents.ts"
Cohesion: 0.09
Nodes (49): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+41 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+58 more)

### Community 40 - "agents.ts"
Cohesion: 0.09
Nodes (35): slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, implementationWorkerContext(), RefusedQAResult, savedStageCompletion() (+27 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.11
Nodes (40): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+32 more)

### Community 42 - "jira-azure/workflow.ts"
Cohesion: 0.10
Nodes (34): unresolvedVerification(), externalPlanGap(), latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+26 more)

### Community 43 - "service-health.ts"
Cohesion: 0.06
Nodes (44): finishSupersededReadback(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+36 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+53 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (73): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+65 more)

### Community 48 - "projects.ts"
Cohesion: 0.08
Nodes (36): intakeLocation(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, LEGACY_JIRA_CONNECTION, DEFAULT_STAGE_STATUSES (+28 more)

### Community 49 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (19): ChatMarkdown(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText, DocumentPreview(), empty (+11 more)

### Community 50 - "closeout-recovery.ts"
Cohesion: 0.11
Nodes (43): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+35 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (37): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+29 more)

### Community 52 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (42): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+34 more)

### Community 54 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (40): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+32 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+46 more)

### Community 57 - "security.ts"
Cohesion: 0.05
Nodes (64): assertQuestionVisibility(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+56 more)

### Community 58 - "original-git.ts"
Cohesion: 0.15
Nodes (32): fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+24 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (46): guidanceExcerpt(), digest(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+38 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (31): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+23 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (34): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+26 more)

### Community 62 - "deploy.ts"
Cohesion: 0.08
Nodes (58): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+50 more)

### Community 63 - "projectPolicy"
Cohesion: 0.09
Nodes (41): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+33 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (72): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), ensurePickupCard() (+64 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (100): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+92 more)

### Community 66 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (68): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+60 more)

### Community 68 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (28): projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController() (+20 more)

### Community 69 - "run-accounting.ts"
Cohesion: 0.13
Nodes (24): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting() (+16 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.06
Nodes (66): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+58 more)

### Community 71 - "offices.ts"
Cohesion: 0.07
Nodes (23): QuestionNotifications, connectInitiative(), leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+15 more)

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.06
Nodes (64): displayEnabled(), ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand() (+56 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (37): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+29 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), recoverItHandoff(), readBackConversations() (+47 more)

### Community 75 - "currentAssignment"
Cohesion: 0.05
Nodes (82): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+74 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.15
Nodes (34): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+26 more)

### Community 77 - "github-calls.ts"
Cohesion: 0.10
Nodes (13): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, serviceIdentity, AuthenticationCounters (+5 more)

### Community 78 - "ref_zod"
Cohesion: 0.08
Nodes (50): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory() (+42 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (41): Classification, CorrectionInput, assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection() (+33 more)

### Community 81 - "engine.ts"
Cohesion: 0.04
Nodes (58): noQuotaHold, ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs() (+50 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (58): citationFault(), dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen() (+50 more)

### Community 84 - "follow-operations.ts"
Cohesion: 0.05
Nodes (96): parseUniqueJson(), regression(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge (+88 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 86 - ".save"
Cohesion: 0.07
Nodes (78): assignableUsers(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+70 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.07
Nodes (53): ProducedIssue, Hash, MaintenanceReadback, names, Receipt, Text, historicalApprovals, HistoricalCommandPair (+45 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.09
Nodes (44): failed(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), currentGitHubOperation(), currentGitHubProject() (+36 more)

### Community 89 - "process.ts"
Cohesion: 0.05
Nodes (63): JiraFeaturePublisher, boundGitHubRunner(), credentialOptions(), displayDescendant(), inHistoryOf(), FixIdentity, onMain(), PULL (+55 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.56
Nodes (6): itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps()

### Community 91 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (73): MergeNotifications, reconcileNoticeConfirmations(), deliveryIntakeBlocker(), intakeControls(), implementationLane(), closingCandidates(), conflictingAlertAdmissionClaim(), prepareWriterAdmission() (+65 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.12
Nodes (16): Clock, systemClock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 93 - "config.ts"
Cohesion: 0.08
Nodes (48): featureItemComplete(), reconcileFeatureCompletion(), requestCapture(), saveCaptureRequest(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+40 more)

### Community 94 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 95 - "source-observation.ts"
Cohesion: 0.10
Nodes (29): BaselineClaim, readRetainedSource(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition(), parsedDocument (+21 more)

### Community 96 - "resume-reconciliation.ts"
Cohesion: 0.08
Nodes (35): finishedSubjectResolution(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote(), placeholder(), withoutInterruptedResult() (+27 more)

### Community 97 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (33): deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResult (+25 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 99 - "RecoveryReadEvidence"
Cohesion: 0.10
Nodes (20): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+12 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+24 more)

### Community 101 - "checkedProjectKey"
Cohesion: 0.04
Nodes (67): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+59 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.12
Nodes (30): ChildRequest, headCheckRuns(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid(), prIdentity() (+22 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.10
Nodes (44): planningOwner(), referInvestigation(), withoutProviderOccurrence(), accountHeld(), workerPolicy, due(), Entry, latest() (+36 more)

### Community 104 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 105 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (15): hasPendingDelivery(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState(), web() (+7 more)

### Community 106 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (44): actionFacts(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+36 more)

### Community 107 - "StageResult"
Cohesion: 0.06
Nodes (63): CARD_STATUS_QUERY, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessControl, withHarnessWork(), retryRead() (+55 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.17
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), ticketUnresolved() (+16 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (45): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+37 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 112 - "Agents"
Cohesion: 0.12
Nodes (12): followupReadOnly(), ctoChatPrompt(), canFileGithubIssue(), followupAction(), githubFollowupPrompt(), jiraReconcilePrompt(), harperHandoff(), boundedCTOContext() (+4 more)

### Community 113 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 114 - "store.ts"
Cohesion: 0.05
Nodes (123): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+115 more)

### Community 115 - "repair-routes.ts"
Cohesion: 0.12
Nodes (21): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, effort, pin, policy (+13 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.28
Nodes (19): gitHubSourcePinned(), beginRecoveryReadList(), beginRecoveryReadVisit(), current(), finishRecoveryReadPoll(), inScope(), invalidate(), loss() (+11 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "ControlStore"
Cohesion: 0.13
Nodes (10): DailyCTO, EvidenceRequestConflict, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport() (+2 more)

### Community 122 - ".getEffect"
Cohesion: 0.05
Nodes (76): settleNotLanded(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+68 more)

### Community 123 - ".emit"
Cohesion: 0.05
Nodes (61): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+53 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS, dueLessonDecisions() (+34 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (39): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessOption, FeatureOption, FeaturePhase (+31 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (80): currentOutbox(), refreshBacklogPromotionOutbox(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions() (+72 more)

### Community 128 - "audit.ts"
Cohesion: 0.06
Nodes (63): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+55 more)

### Community 129 - "failed-native-archive.ts"
Cohesion: 0.19
Nodes (19): coveredMaintenanceStop(), projectById(), readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records() (+11 more)

### Community 130 - "prewriter.ts"
Cohesion: 0.13
Nodes (30): [id, job, ...extra], project, matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore (+22 more)

### Community 131 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 132 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+8 more)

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
Cohesion: 0.05
Nodes (49): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+41 more)

### Community 139 - "implementation-recovery.ts"
Cohesion: 0.06
Nodes (74): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+66 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+43 more)

### Community 142 - "change-scope.ts"
Cohesion: 0.22
Nodes (14): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+6 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+21 more)

### Community 144 - "pr-observation-shape.ts"
Cohesion: 0.24
Nodes (16): failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, enumValue(), graphqlPR(), mapped(), member() (+8 more)

### Community 145 - "workKey"
Cohesion: 0.15
Nodes (23): resumeLinkedDelivery(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+15 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.07
Nodes (41): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+33 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.07
Nodes (40): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+32 more)

### Community 149 - "scoped-reads.ts"
Cohesion: 0.22
Nodes (10): PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure() (+2 more)

### Community 150 - "Ticket"
Cohesion: 0.04
Nodes (75): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+67 more)

### Community 151 - "github-delivery.ts"
Cohesion: 0.04
Nodes (110): currentBoundWorker(), writerRestartInstruction(), AlertContext, findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore() (+102 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.13
Nodes (18): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback() (+10 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+15 more)

### Community 157 - "captureLearning"
Cohesion: 0.17
Nodes (18): captureLearning(), sourceRechecked(), advanceRecovery(), Commit, RecoveryActions, planningHold(), Route, teachPlanning() (+10 more)

### Community 158 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (24): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+16 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 160 - "control-store.ts"
Cohesion: 0.24
Nodes (7): checkpointLabel(), applyConnectionSettings(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 161 - "reuse-quality.mjs"
Cohesion: 0.19
Nodes (11): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), { execFileSync }, hasCanonicalWikiBody() (+3 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.10
Nodes (46): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+38 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (77): itChatPrompt(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentDiagnostics(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp (+69 more)

### Community 164 - "github-readiness.ts"
Cohesion: 0.06
Nodes (84): accountedWrite(), publishedHead(), sha(), assessDeliveryEligibility(), publishedClosingIssues(), MISSING_NATIVE_LINK, botAccount(), LABEL (+76 more)

### Community 165 - "RepairAction"
Cohesion: 0.13
Nodes (6): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "MaintenanceRun"
Cohesion: 0.09
Nodes (41): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject, SubjectStepResult, ticketSubject() (+33 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (49): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+41 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "shared.ts"
Cohesion: 0.03
Nodes (107): ConversationRetry, unreplayableQuotaWriter(), requeueSpentPreflight(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+99 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 172 - "time-ledger.ts"
Cohesion: 0.27
Nodes (11): publishableEntry(), settlementPending(), superseded(), syncing, dueUnsent(), markUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS (+3 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 174 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (34): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+26 more)

### Community 175 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "daily-cto.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+16 more)

### Community 178 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 179 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.16
Nodes (24): restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+16 more)

### Community 181 - "canonical"
Cohesion: 0.38
Nodes (10): assertActionableFinding(), handoffFinding(), sourceHandoff(), canonical(), scopeContains(), assertCurrentSourceAcceptance(), baselineLinksMatch(), checkedOrigin() (+2 more)

### Community 182 - "source-review-evidence.ts"
Cohesion: 0.14
Nodes (30): IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding(), scannerAuthored(), scannerIssueEvidence(), SourceIssue (+22 more)

### Community 183 - "recovery-route.ts"
Cohesion: 0.11
Nodes (19): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+11 more)

### Community 184 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop() (+24 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "draft-provenance.ts"
Cohesion: 0.19
Nodes (17): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+9 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+22 more)

### Community 188 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 192 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-build.ts"
Cohesion: 0.08
Nodes (41): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+33 more)

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 197 - "local-config.ts"
Cohesion: 0.14
Nodes (24): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor (+16 more)

### Community 198 - "recover-source-scan.ts"
Cohesion: 0.17
Nodes (14): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, origin (+6 more)

### Community 199 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 200 - "source-scan-archive.ts"
Cohesion: 0.20
Nodes (9): maximumSealedCapture, archiveBinding, sourceManifest, sourceScan, artifact, attemptResponse, events, run (+1 more)

### Community 201 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 203 - "GitHubDelivery"
Cohesion: 0.04
Nodes (114): removeAdoptedClone(), resumeProviderReviews(), dispatchLeadAssessment(), unadmitted(), Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT (+106 more)

### Community 204 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 205 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 206 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "reread-uncertain.ts"
Cohesion: 0.14
Nodes (13): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), ServiceContext, OfficeConfigInputs, DelayHistogram (+5 more)

### Community 216 - "quota/reconcile.ts"
Cohesion: 0.18
Nodes (19): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaOriginal(), sameQuotaOriginal(), QuotaRestartAuthorization, quotaRestartGuard() (+11 more)

### Community 217 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 218 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `readBoundedBytesNoFollowSync`, `delivery-retry.ts`, `deliveryInputSha256`, `digest`, `redactEvidence`, `holdReason`, `record-trigger.ts`, `run-retrospective.ts`, `harnessDelivers`, `requests.ts`, `refused-qa-result.ts`, `goal-reporting.ts`, `knowledge.ts`, `decide-review.ts`, `ref_node_path`, `repair-activation.ts`, `display-check.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `goal-evidence.ts`, `marker-correction.ts`, `EffectIntent`, `continue-unsealed-qa.ts`, `outbox.ts`, `admit-improvement.ts`, `readback-evidence.ts`, `resume-arrivals.ts`, `jira-stage.ts`, `observed.ts`, `publication-identity.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `jira-azure/workflow.ts`, `service-health.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `closeout-recovery.ts`, `enrollment-gate.ts`, `pilot-delivery.ts`, `scheduled-work.ts`, `security.ts`, `original-git.ts`, `lesson-selection.ts`, `classify-marked-commits.ts`, `deploy.ts`, `projectPolicy`, `tracking-issue.ts`, `trial-pr-edit.ts`, `OfficeScene.tsx`, `controller-runtime.ts`, `run-accounting.ts`, `features/workflow.ts`, `offices.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `currentAssignment`, `trial-proof.ts`, `marker-correction-task.ts`, `engine.ts`, `judge-resumes.ts`, `follow-operations.ts`, `cms-handoff/capture.ts`, `.save`, `pre-tool-vendor-readback.ts`, `process.ts`, `coordination-pump.ts`, `scheduler.ts`, `config.ts`, `intent.ts`, `resume-reconciliation.ts`, `weekly-rollup.ts`, `ticket-evidence.ts`, `checkedProjectKey`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `resume-after-sign-in.ts`, `incidents/routes.ts`, `StageResult`, `time-scope.ts`, `jira-time.ts`, `Agents`, `store.ts`, `session-bridge.ts`, `.getEffect`, `.emit`, `assignment-poll.ts`, `audit.ts`, `failed-native-archive.ts`, `prewriter.ts`, `source-review-boundary.ts`, `maintenance/maintenance.ts`, `implementation-recovery.ts`, `investigations/ledger.ts`, `workKey`, `it-specialist.ts`, `scoped-reads.ts`, `Ticket`, `github-delivery.ts`, `time-readback.ts`, `captureLearning`, `conversations/slack.ts`, `state-parts.ts`, `control-store.ts`, `HistoryRefusal`, `worker-runtime.ts`, `github-readiness.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `poll-timings.ts`, `time-ledger.ts`, `conversations/conversations.ts`, `daily-cto.ts`, `restart-writer.ts`, `source-review-evidence.ts`, `read-only-stop.ts`, `draft-provenance.ts`, `cost-ledger.ts`, `recover-source-scan.ts`, `GitHubDelivery`, `reread-uncertain.ts`, `quota/reconcile.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `readBoundedBytesNoFollowSync` be split into smaller, more focused modules?**
  _Cohesion score 0.07756813417190776 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `failed-native-archive.ts`, `prewriter.ts`, `deliveryInputSha256`, `release-marker-policy.ts`, `failed-native-files.ts`, `holdReason`, `harnessDelivers`, `implementation-recovery.ts`, `requests.ts`, `knowledge.ts`, `it-specialist.ts`, `ref_node_path`, `github-delivery.ts`, `marker-correction.ts`, `continue-unsealed-qa.ts`, `outbox.ts`, `captureLearning`, `readback-evidence.ts`, `worker-runtime.ts`, `github-readiness.ts`, `observed.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `shared.ts`, `sanitize`, `closeout-recovery.ts`, `source-review-evidence.ts`, `scheduled-work.ts`, `draft-provenance.ts`, `repair-session.ts`, `projectPolicy`, `trial-pr-edit.ts`, `run-accounting.ts`, `recover-source-scan.ts`, `currentAssignment`, `GitHubDelivery`, `marker-correction-task.ts`, `quota-writer-attribution.ts`, `follow-operations.ts`, `pre-tool-vendor-readback.ts`, `process.ts`, `intent.ts`, `source-observation.ts`, `StageResult`, `.emit`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11100832562442182 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `audit.ts`, `readBoundedBytesNoFollowSync`, `delivery-retry.ts`, `prewriter.ts`, `deliveryInputSha256`, `digest`, `officeTime`, `holdReason`, `index.tsx`, `record-trigger.ts`, `harnessDelivers`, `implementation-recovery.ts`, `requests.ts`, `refused-qa-result.ts`, `goal-reporting.ts`, `workKey`, `it-specialist.ts`, `ref_node_path`, `decide-review.ts`, `github-delivery.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `marker-correction.ts`, `outbox.ts`, `conversations/slack.ts`, `readback-evidence.ts`, `resume-arrivals.ts`, `worker-runtime.ts`, `github-readiness.ts`, `HistoryRefusal`, `observed.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `sanitize`, `stopped-record.ts`, `closeout-recovery.ts`, `restart-writer.ts`, `pilot-delivery.ts`, `scheduled-work.ts`, `original-git.ts`, `draft-provenance.ts`, `tracking-issue.ts`, `trial-pr-edit.ts`, `currentAssignment`, `GitHubDelivery`, `marker-correction-task.ts`, `quota/reconcile.ts`, `coordination-pump.ts`, `scheduler.ts`, `StageResult`, `store.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `delivery-retry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10714285714285714 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06775599128540305 - nodes in this community are weakly interconnected._