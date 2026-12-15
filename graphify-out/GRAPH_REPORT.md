# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1981 files · ~902,479 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11077 nodes · 52072 edges · 221 communities (212 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1580 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1656dfd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- Role
- store.ts
- officeTime
- writer-handoff.ts
- EffectIntent
- resume-control.ts
- holdReason
- index.tsx
- run-retrospective.ts
- MaintenanceRun
- assertDeliveryMayMutate
- deploy-plan.ts
- artifact
- App.tsx
- incidents/routes.ts
- team-conversation-pump.ts
- github.ts
- decide-review.ts
- source-comparison-packet.ts
- MapView.tsx
- repair-activation.ts
- digest
- Incident
- linked-pickup.ts
- observe-github-merges.ts
- coordination-pump.ts
- indeterminate
- github/issue-publication.ts
- jira-azure/issue-publication.ts
- shared.ts
- admit-improvement.ts
- read-inventory.ts
- controller-runtime.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- OutboxLessonDecision.tsx
- action-facts.ts
- ref_node_sqlite
- ref_node_path
- ticket-stage-runner.ts
- jira-azure/workflow.ts
- service-health.ts
- authorization.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- projects.ts
- Library.tsx
- assign-unowned-issue.ts
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- pilot-delivery.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- original-git.ts
- lesson-selection.ts
- Execute
- repair-session.ts
- deploy.ts
- cms-handoff/ledger.ts
- activeEffectId
- trial-pr-edit.ts
- it-specialist.ts
- OfficeScene.tsx
- index.ts
- owned-artifact.ts
- reader-attempts.ts
- Offices
- follow-office.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- trial-proof.ts
- publication-identity.ts
- follow-deploy.ts
- repoRoot
- marker-correction.ts
- azure.ts
- quota-writer-attribution.ts
- incidents.ts
- display-check.ts
- cms-handoff/capture.ts
- .getEffect
- pre-tool-vendor-readback.ts
- call-scope.ts
- checkpoint-completion.ts
- readRepo
- coordination.ts
- workKey
- process.ts
- ref_node_crypto
- source-review-evidence.ts
- setup-stop-cap.ts
- clock.ts
- snapshot-stores.ts
- attested-metadata-intent.ts
- ticket-evidence.ts
- worker-result.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- work.ts
- sign-in-unpark.ts
- timed-statements.ts
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- FeatureWorkflow
- command
- repair-routes.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- http/commands.ts
- publish-refresh.cjs
- provider-observation.ts
- features.ts
- assignment-poll.ts
- provider-evidence.ts
- GitHubOperations
- verify-retirement.ts
- readBoundedNoFollowSync
- failed-native-files.ts
- release-marker-policy.ts
- sanitize
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- transport.ts
- archive-plan.cjs
- investigations/ledger.ts
- recover-source-scan.ts
- telemetry.ts
- recover-it-handoff.ts
- TicketJob
- outbox.ts
- useOfficePreferences.ts
- spawn-command.ts
- audit.ts
- jiraBinding
- digest
- time-readback.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- conversations/slack.ts
- state-parts.ts
- json-layers.ts
- ref_node_child_process
- covered-alert/observe.ts
- refusal.ts
- observe-prs.ts
- follow-operations.ts
- reconcile-merges.cjs
- close-office-improvement.ts
- github-check-selection.ts
- poll-timings.ts
- .emit
- on-merge-sync.cjs
- contract.ts
- telemetry/report.ts
- conversations/conversations.ts
- dates.cjs
- checkout-status.ts
- closeout-supervision-proof.ts
- original-evidence.ts
- repair-session-receipt.ts
- harnessDelivers
- accessibility-sources.ts
- launch-profile.ts
- DeploymentFence
- bare-value.ts
- validate_pr_body.cjs
- Store
- cost-ledger.ts
- bareSpans
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- wiki-check.ts
- run-evidence.ts
- serve-graph.cjs
- candidate-workspace.ts
- restoreInPlace
- continue-access-only-plan.ts
- cms-handoff/selection.ts
- detail-html.cjs
- merge-notice-evidence.ts
- merge-summary.ts
- rejected-draft-push.ts
- session-inventory-worker.ts
- github-delivery.ts
- server/cli.ts
- repair-tip.ts
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- http/context.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- bounded-diagnostics.ts
- excerpts.ts
- CommandRegistry
- schema-refusal.ts
- highestStableAtLeast

## God Nodes (most connected - your core abstractions)
1. `Store` - 775 edges
2. `TicketJob` - 427 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
5. `GitHubDelivery` - 228 edges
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
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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

## Communities (221 total, 9 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (26): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+18 more)

### Community 1 - "Role"
Cohesion: 0.09
Nodes (44): label(), personaContext(), Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+36 more)

### Community 2 - "store.ts"
Cohesion: 0.04
Nodes (129): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+121 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (111): coherentSendReceipt(), Receipt, clockOptions, day, Instant, milliseconds, minutes, officeTime() (+103 more)

### Community 4 - "writer-handoff.ts"
Cohesion: 0.05
Nodes (81): scratchInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), byteDigest() (+73 more)

### Community 5 - "EffectIntent"
Cohesion: 0.05
Nodes (110): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), attestedMetadataAdvisories() (+102 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 7 - "holdReason"
Cohesion: 0.06
Nodes (84): hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assess(), assessDeliveryAuthority(), DeliveryAuthorityInput, deliveryHumanHeld(), eligibleForPlanRecovery(), incompleteDeliveryWriters() (+76 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (106): TeamView, ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+98 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (117): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+109 more)

### Community 10 - "MaintenanceRun"
Cohesion: 0.07
Nodes (55): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject, SubjectStepResult, ticketSubject() (+47 more)

### Community 11 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (91): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+83 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.17
Nodes (24): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+16 more)

### Community 13 - "artifact"
Cohesion: 0.04
Nodes (150): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+142 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (73): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+65 more)

### Community 15 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (57): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+49 more)

### Community 16 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (32): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+24 more)

### Community 17 - "github.ts"
Cohesion: 0.06
Nodes (41): disqualifiedPlacements, initialBacklogStatus(), boardReadFailure(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+33 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (98): writerOutbox(), jiraQueueProgress(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+90 more)

### Community 19 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+58 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (91): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+83 more)

### Community 22 - "digest"
Cohesion: 0.07
Nodes (34): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, common, problems, products, relevantNote() (+26 more)

### Community 23 - "Incident"
Cohesion: 0.06
Nodes (63): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+55 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (96): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext (+88 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.20
Nodes (16): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, MergeNoticeEvidence, isMergeCommit() (+8 more)

### Community 26 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (34): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+26 more)

### Community 27 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (45): featureById(), assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), reserveIdentity() (+37 more)

### Community 29 - "jira-azure/issue-publication.ts"
Cohesion: 0.09
Nodes (22): assertFeatureDependencyOrder(), featureDependencyEdges(), key(), JiraFeaturePublisher, FeatureError, FeatureErrorCode, RecoveryDecision, assertRetainedItems() (+14 more)

### Community 30 - "shared.ts"
Cohesion: 0.05
Nodes (71): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS (+63 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (76): discoveredAuthor(), writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+68 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (32): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+24 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (72): canonical(), redactEvidence(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+64 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.09
Nodes (28): deliveryMetrics(), median(), learningMetrics(), learningSignals(), Input, BRAIN_SCOPE, retired(), retrospectivePrompt() (+20 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (96): positiveProviderId(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext() (+88 more)

### Community 37 - "OutboxLessonDecision.tsx"
Cohesion: 0.13
Nodes (26): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), evidenceText(), field(), jsonString(), opening(), lessonIssueFeedback() (+18 more)

### Community 38 - "action-facts.ts"
Cohesion: 0.22
Nodes (12): ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+4 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (74): Checkpoint, database(), pending(), project, readCheckpoint(), cloneCheckpoint(), stat(), TrialMode (+66 more)

### Community 40 - "ref_node_path"
Cohesion: 0.03
Nodes (112): file, folder, logs, root, qualify(), followupReadOnly(), SlackResultSchema, SlackVerificationSchema (+104 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (77): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), heldApproachLevels(), LEVELS (+69 more)

### Community 42 - "jira-azure/workflow.ts"
Cohesion: 0.05
Nodes (61): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), unresolvedVerification(), stagePrompt() (+53 more)

### Community 43 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+15 more)

### Community 44 - "authorization.ts"
Cohesion: 0.08
Nodes (78): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+70 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (79): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, digest(), fingerprint() (+71 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (78): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+70 more)

### Community 48 - "projects.ts"
Cohesion: 0.05
Nodes (79): project, [projectId, jobId, ...extra], AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+71 more)

### Community 49 - "Library.tsx"
Cohesion: 0.08
Nodes (40): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+32 more)

### Community 50 - "assign-unowned-issue.ts"
Cohesion: 0.12
Nodes (28): defaultPickupStatus(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+20 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (45): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+37 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+15 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (42): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+34 more)

### Community 54 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (43): admissionBlocker(), compatible(), issueKey(), validatePrerequisites(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate() (+35 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+40 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.14
Nodes (23): implementationContinuationRoute(), goalHistory(), ROOT, apiRoute(), RequestContext, preferencesRoute(), codeGraphBlob(), exec (+15 more)

### Community 58 - "original-git.ts"
Cohesion: 0.11
Nodes (48): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+40 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (44): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+36 more)

### Community 60 - "Execute"
Cohesion: 0.25
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, moveBranch(), Execute

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (37): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+29 more)

### Community 62 - "deploy.ts"
Cohesion: 0.08
Nodes (60): controllerStartFailure(), abandon(), advance(), deploy(), exclusively(), unfinishedDeployments(), Commit, DEPLOY_STEPS (+52 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (33): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+25 more)

### Community 64 - "activeEffectId"
Cohesion: 0.03
Nodes (194): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+186 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (105): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+97 more)

### Community 66 - "it-specialist.ts"
Cohesion: 0.16
Nodes (18): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+10 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 68 - "index.ts"
Cohesion: 0.10
Nodes (21): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+13 more)

### Community 69 - "owned-artifact.ts"
Cohesion: 0.11
Nodes (30): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, done() (+22 more)

### Community 70 - "reader-attempts.ts"
Cohesion: 0.08
Nodes (33): mutation(), artifactPath(), digest(), document(), featureRoot(), DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema (+25 more)

### Community 71 - "Offices"
Cohesion: 0.09
Nodes (10): connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations, recoveryReadProject() (+2 more)

### Community 72 - "follow-office.ts"
Cohesion: 0.06
Nodes (59): ActionFact, ActionFactSchema, releaseIdentity(), checkIncidents(), incident, ledger, ObservedIncident, Owners (+51 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (34): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+26 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+44 more)

### Community 75 - "security.ts"
Cohesion: 0.10
Nodes (24): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+16 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.09
Nodes (44): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+36 more)

### Community 77 - "publication-identity.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+18 more)

### Community 78 - "follow-deploy.ts"
Cohesion: 0.08
Nodes (52): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), BUILD_ENV, buildRelease() (+44 more)

### Community 79 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput, CorrectionOutcome (+43 more)

### Community 81 - "azure.ts"
Cohesion: 0.11
Nodes (28): az(), AzureMonitor, buildUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+20 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (17): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+9 more)

### Community 83 - "incidents.ts"
Cohesion: 0.04
Nodes (77): ObservedIncident, ObservedSubject, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole() (+69 more)

### Community 84 - "display-check.ts"
Cohesion: 0.04
Nodes (100): DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_REVERSED, DISPLAY_STAGE, DISPLAY_SUBJECT (+92 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 86 - ".getEffect"
Cohesion: 0.10
Nodes (49): settleNotLanded(), enumerateIntakeBoard(), Intake, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+41 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (61): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+53 more)

### Community 89 - "checkpoint-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+11 more)

### Community 90 - "readRepo"
Cohesion: 0.15
Nodes (22): coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), fixedPrewriter(), closeAlertIssue(), listOwnIssues() (+14 more)

### Community 91 - "coordination.ts"
Cohesion: 0.06
Nodes (31): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance() (+23 more)

### Community 92 - "workKey"
Cohesion: 0.08
Nodes (27): completedPRReview(), completedPRReviews(), completedPreparation(), eligible(), ownerMergedWorkFinished(), ownerSettles(), settledExternalRepair(), historicalPrLink() (+19 more)

### Community 93 - "process.ts"
Cohesion: 0.08
Nodes (67): approveFeature(), commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), FeatureCommandSchema (+59 more)

### Community 94 - "ref_node_crypto"
Cohesion: 0.07
Nodes (45): packedConsumerPnpmRepair(), sha256(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+37 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (66): baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+58 more)

### Community 96 - "setup-stop-cap.ts"
Cohesion: 0.07
Nodes (43): plainWords(), tidy(), ReadableComment, devUpdate(), HEADLINE, parksInJira(), readbackDispatchGuidance(), OUTCOME (+35 more)

### Community 97 - "clock.ts"
Cohesion: 0.20
Nodes (16): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), lastFriday(), rollupDue() (+8 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "attested-metadata-intent.ts"
Cohesion: 0.13
Nodes (20): effectId, input, queueAttestedMetadataReview(), sha256, verifyOriginalLead(), enqueueMetadataRecovery(), hash, originalMetadataWorker() (+12 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+19 more)

### Community 101 - "worker-result.ts"
Cohesion: 0.07
Nodes (45): assignmentQuery(), clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), LessonBrainAudit (+37 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.08
Nodes (48): planningOwner(), nativeDeliveryResolved(), NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), investigationOwner, investigationStage (+40 more)

### Community 104 - "work.ts"
Cohesion: 0.09
Nodes (27): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+19 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 106 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.05
Nodes (73): activeRetry(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+65 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (43): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+35 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "engine.ts"
Cohesion: 0.06
Nodes (23): MergeNotifications, noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), IntakeMatch, text(), applyIntakeObservation() (+15 more)

### Community 114 - "command"
Cohesion: 0.13
Nodes (25): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+17 more)

### Community 115 - "repair-routes.ts"
Cohesion: 0.12
Nodes (22): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), effort (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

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
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.11
Nodes (33): botEditor(), comparePatchHistory(), AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), editQualification(), isFirstAppEdit() (+25 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.12
Nodes (26): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), configureNotices(), Identity, NoticeSettings (+18 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "provider-observation.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), correlatedBuild(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld (+25 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (41): FeaturePlanningConfig, normalizeRound(), FeatureApproval, FeatureAuthority, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+33 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+39 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 129 - "GitHubOperations"
Cohesion: 0.29
Nodes (5): GitHubOperations, validateGitHubIssue(), Assessment, closeNativeRefresh(), fingerprint()

### Community 130 - "verify-retirement.ts"
Cohesion: 0.19
Nodes (19): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+11 more)

### Community 131 - "readBoundedNoFollowSync"
Cohesion: 0.13
Nodes (25): sourceGap, unassigned(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha() (+17 more)

### Community 132 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "sanitize"
Cohesion: 0.08
Nodes (36): candidateBranchMoved(), JiraOperations, awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow() (+28 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (39): maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+31 more)

### Community 139 - "transport.ts"
Cohesion: 0.18
Nodes (8): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, DocumentMetadata, KnowledgeDocumentText

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+43 more)

### Community 142 - "recover-source-scan.ts"
Cohesion: 0.18
Nodes (15): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+7 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.10
Nodes (24): CodexRollout, CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+16 more)

### Community 144 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 145 - "TicketJob"
Cohesion: 0.06
Nodes (53): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+45 more)

### Community 146 - "outbox.ts"
Cohesion: 0.09
Nodes (35): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+27 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.15
Nodes (16): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), probeProcessGroup() (+8 more)

### Community 149 - "audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 150 - "jiraBinding"
Cohesion: 0.05
Nodes (73): blocks(), commentMarkdown(), commentWords(), markdownWords(), storedWords(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY (+65 more)

### Community 151 - "digest"
Cohesion: 0.07
Nodes (86): currentBoundWorker(), readBoundRecovery(), readBoundResult(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds() (+78 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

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

### Community 157 - "recovery-route.ts"
Cohesion: 0.06
Nodes (74): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+66 more)

### Community 158 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (23): ConversationResultSchema, slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), SlackMessages, SlackRequestSchema, interruptAdoptions() (+15 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 160 - "json-layers.ts"
Cohesion: 0.23
Nodes (11): nonStringSpans(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 161 - "ref_node_child_process"
Cohesion: 0.20
Nodes (9): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody() (+1 more)

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (57): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+49 more)

### Community 163 - "refusal.ts"
Cohesion: 0.18
Nodes (12): validModelSetting(), accountKey(), attachments, classifyRefusal(), confirmedRefusal(), metadata, terminalRefusal(), QuotaRoute (+4 more)

### Community 164 - "observe-prs.ts"
Cohesion: 0.05
Nodes (97): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure() (+89 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.06
Nodes (63): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+55 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "close-office-improvement.ts"
Cohesion: 0.27
Nodes (11): displayDescendant(), inHistoryOf(), FixIdentity, onMain(), PULL, readFix(), readGitHub(), closeOfficeImprovement() (+3 more)

### Community 168 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (75): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+67 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - ".emit"
Cohesion: 0.03
Nodes (107): reconcileConversation(), recoverCTOInput(), cleanupDeliveryScratch(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation() (+99 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 174 - "conversations/conversations.ts"
Cohesion: 0.11
Nodes (15): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+7 more)

### Community 175 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 176 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

### Community 177 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 178 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap, originalWorkflowEvidence() (+2 more)

### Community 179 - "repair-session-receipt.ts"
Cohesion: 0.17
Nodes (15): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), add(), CodexRequest, CodexTokens (+7 more)

### Community 180 - "harnessDelivers"
Cohesion: 0.06
Nodes (69): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+61 more)

### Community 181 - "accessibility-sources.ts"
Cohesion: 0.19
Nodes (22): observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+14 more)

### Community 182 - "launch-profile.ts"
Cohesion: 0.32
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 183 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 184 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Store"
Cohesion: 0.04
Nodes (69): ctoInputIdentityMatches(), ctoInputRecovered(), ConversationRetry, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+61 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (37): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+29 more)

### Community 188 - "bareSpans"
Cohesion: 0.24
Nodes (11): apostropheEnd(), bareSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd(), nextAssignmentAt() (+3 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "run-evidence.ts"
Cohesion: 0.24
Nodes (6): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), recordQuotaWriterSettings(), RunAccounting

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-workspace.ts"
Cohesion: 0.16
Nodes (20): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+12 more)

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 197 - "cms-handoff/selection.ts"
Cohesion: 0.33
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 198 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 200 - "merge-summary.ts"
Cohesion: 0.36
Nodes (7): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), mergeText()

### Community 201 - "rejected-draft-push.ts"
Cohesion: 0.16
Nodes (17): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+9 more)

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 203 - "github-delivery.ts"
Cohesion: 0.03
Nodes (130): BasePreflightBoardRetry, writerRestartInstruction(), removeAdoptedClone(), OPEN_FINDINGS_STOP, namedRepairIds(), legacyRecovery(), BOARD_RULE, conflictRefreshInstruction() (+122 more)

### Community 205 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 206 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "http/context.ts"
Cohesion: 0.18
Nodes (9): runningRevision(), runningRevision(), ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport (+1 more)

### Community 216 - "bounded-diagnostics.ts"
Cohesion: 0.33
Nodes (6): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 217 - "excerpts.ts"
Cohesion: 0.33
Nodes (6): attemptArchive(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory()

### Community 219 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 220 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workflow-log/capture.ts`, `store.ts`, `writer-handoff.ts`, `EffectIntent`, `resume-control.ts`, `holdReason`, `run-retrospective.ts`, `MaintenanceRun`, `assertDeliveryMayMutate`, `artifact`, `incidents/routes.ts`, `team-conversation-pump.ts`, `github.ts`, `decide-review.ts`, `source-comparison-packet.ts`, `repair-activation.ts`, `digest`, `Incident`, `linked-pickup.ts`, `observe-github-merges.ts`, `coordination-pump.ts`, `indeterminate`, `github/issue-publication.ts`, `jira-azure/issue-publication.ts`, `shared.ts`, `admit-improvement.ts`, `controller-runtime.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `action-facts.ts`, `ref_node_sqlite`, `ref_node_path`, `ticket-stage-runner.ts`, `jira-azure/workflow.ts`, `authorization.ts`, `stopped-record.ts`, `requireProof`, `assign-unowned-issue.ts`, `enrollment-gate.ts`, `TelemetryPanel.tsx`, `pilot-delivery.ts`, `scheduled-work.ts`, `api-routes.ts`, `original-git.ts`, `lesson-selection.ts`, `Execute`, `cms-handoff/ledger.ts`, `activeEffectId`, `trial-pr-edit.ts`, `it-specialist.ts`, `owned-artifact.ts`, `reader-attempts.ts`, `Offices`, `hours-history.ts`, `blocker-followups.ts`, `trial-proof.ts`, `publication-identity.ts`, `marker-correction.ts`, `azure.ts`, `quota-writer-attribution.ts`, `incidents.ts`, `display-check.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `checkpoint-completion.ts`, `readRepo`, `coordination.ts`, `workKey`, `process.ts`, `ref_node_crypto`, `source-review-evidence.ts`, `setup-stop-cap.ts`, `clock.ts`, `attested-metadata-intent.ts`, `ticket-evidence.ts`, `worker-result.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `sign-in-unpark.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `FeatureWorkflow`, `command`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `http/commands.ts`, `provider-observation.ts`, `assignment-poll.ts`, `GitHubOperations`, `verify-retirement.ts`, `readBoundedNoFollowSync`, `sanitize`, `maintenance/maintenance.ts`, `investigations/ledger.ts`, `recover-source-scan.ts`, `recover-it-handoff.ts`, `TicketJob`, `outbox.ts`, `jiraBinding`, `digest`, `time-readback.ts`, `recovery-route.ts`, `conversations/slack.ts`, `state-parts.ts`, `covered-alert/observe.ts`, `observe-prs.ts`, `follow-operations.ts`, `close-office-improvement.ts`, `github-check-selection.ts`, `poll-timings.ts`, `.emit`, `telemetry/report.ts`, `conversations/conversations.ts`, `closeout-supervision-proof.ts`, `original-evidence.ts`, `harnessDelivers`, `accessibility-sources.ts`, `cost-ledger.ts`, `run-evidence.ts`, `candidate-workspace.ts`, `continue-access-only-plan.ts`, `rejected-draft-push.ts`, `github-delivery.ts`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `store.ts`, `resume-control.ts`, `deploy-plan.ts`, `artifact`, `incidents/routes.ts`, `github.ts`, `repair-activation.ts`, `digest`, `Incident`, `github/issue-publication.ts`, `jira-azure/issue-publication.ts`, `admit-improvement.ts`, `controller-runtime.ts`, `observed.ts`, `ref_node_path`, `ticket-stage-runner.ts`, `jira-azure/workflow.ts`, `service-health.ts`, `authorization.ts`, `requireProof`, `assign-unowned-issue.ts`, `source-scan-archive.ts`, `api-routes.ts`, `original-git.ts`, `repair-session.ts`, `deploy.ts`, `cms-handoff/ledger.ts`, `activeEffectId`, `trial-pr-edit.ts`, `index.ts`, `reader-attempts.ts`, `follow-office.ts`, `hours-history.ts`, `trial-proof.ts`, `publication-identity.ts`, `follow-deploy.ts`, `marker-correction.ts`, `azure.ts`, `display-check.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `checkpoint-completion.ts`, `coordination.ts`, `workKey`, `process.ts`, `ref_node_crypto`, `source-review-evidence.ts`, `clock.ts`, `attested-metadata-intent.ts`, `ticket-evidence.ts`, `investigation/wake.ts`, `publish-pr.ts`, `jira-time.ts`, `engine.ts`, `FeatureWorkflow`, `session-bridge.ts`, `http/commands.ts`, `provider-observation.ts`, `assignment-poll.ts`, `GitHubOperations`, `verify-retirement.ts`, `sanitize`, `maintenance/maintenance.ts`, `recover-source-scan.ts`, `TicketJob`, `jiraBinding`, `digest`, `time-readback.ts`, `recovery-route.ts`, `follow-operations.ts`, `close-office-improvement.ts`, `poll-timings.ts`, `.emit`, `harnessDelivers`, `accessibility-sources.ts`, `cost-ledger.ts`, `wiki-check.ts`, `candidate-workspace.ts`, `continue-access-only-plan.ts`, `rejected-draft-push.ts`, `github-delivery.ts`, `repair-tip.ts`, `CommandRegistry`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.0936026936026936 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `store.ts`, `verify-retirement.ts`, `writer-handoff.ts`, `EffectIntent`, `release-marker-policy.ts`, `holdReason`, `failed-native-files.ts`, `MaintenanceRun`, `assertDeliveryMayMutate`, `artifact`, `recover-source-scan.ts`, `audit.ts`, `recovery-route.ts`, `covered-alert/observe.ts`, `observe-prs.ts`, `observed.ts`, `ref_node_path`, `github-check-selection.ts`, `.emit`, `jira-azure/workflow.ts`, `authorization.ts`, `closeout-supervision-proof.ts`, `original-evidence.ts`, `harnessDelivers`, `accessibility-sources.ts`, `source-scan-archive.ts`, `Store`, `repair-session.ts`, `wiki-check.ts`, `activeEffectId`, `trial-pr-edit.ts`, `cms-handoff/ledger.ts`, `run-evidence.ts`, `rejected-draft-push.ts`, `github-delivery.ts`, `marker-correction.ts`, `quota-writer-attribution.ts`, `display-check.ts`, `pre-tool-vendor-readback.ts`, `workKey`, `ref_node_crypto`, `source-review-evidence.ts`, `attested-metadata-intent.ts`, `worker-result.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03967977723633832 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06520240323057225 - nodes in this community are weakly interconnected._