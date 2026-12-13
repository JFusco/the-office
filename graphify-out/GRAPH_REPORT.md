# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1926 files · ~870,816 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10741 nodes · 50101 edges · 211 communities (204 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1528 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e3a9764`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_path
- holdReason
- github-delivery.ts
- TicketJob
- decide-review.ts
- digest
- display-check.ts
- GitHubDelivery
- index.tsx
- board-preflight.ts
- run-retrospective.ts
- features.ts
- deploy.ts
- TicketJob
- App.tsx
- lesson-selection.ts
- daily-cto.ts
- observed.ts
- decide-review.ts
- retrospective-subject.ts
- activeEffectId
- repair-activation.ts
- features/workflow.ts
- follow-operations.ts
- linked-pickup.ts
- sanitize
- jira-stage.ts
- writer-admission.ts
- EffectIntent
- marker-correction.ts
- .getEffect
- admit-improvement.ts
- read-inventory.ts
- engine.ts
- ref_node_sqlite
- assignment-poll.ts
- recover-read-only.ts
- projects.ts
- source-review-evidence.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- judge-resumes.ts
- investigations/ledger.ts
- team-conversation-pump.ts
- coordination.ts
- credential-spans.ts
- requireProof
- request.ts
- deploy-command.ts
- stopped-record.ts
- enrollment-gate.ts
- incidents.ts
- Goals.tsx
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- qa/assignment.ts
- project-bindings-config.ts
- knowledge.ts
- Library.tsx
- repair-session.ts
- repair-tip.ts
- resume-arrivals.ts
- tracking-issue.ts
- ref_node_crypto
- .transaction
- OfficeScene.tsx
- scheduled-work.ts
- audit.ts
- index.ts
- shared.ts
- readBoundedBytesNoFollowSync
- retire-backlogged.ts
- blocker-followups.ts
- publish-pr.ts
- worker-runtime.ts
- call-scope.ts
- http/commands.ts
- routing.ts
- Role
- command
- run-accounting.ts
- record-push.ts
- incidents/routes.ts
- delivery-retry.ts
- knowledge/routes.ts
- pre-tool-vendor-readback.ts
- workflow-log/capture.ts
- features.ts
- source-review-evidence.ts
- conversations/conversations.ts
- scheduler.ts
- vendor-readback-action.ts
- OfficeSnapshot
- source-scan-archive.ts
- service-health.ts
- cms-handoff/ledger.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- ticket-evidence.ts
- Ticket
- pr-observation-graphql.ts
- snapshot-stores.ts
- readiness/failed-check-diagnosis.ts
- telemetry.ts
- intent.ts
- Engine
- audit-plan-candidates.cjs
- routing.cjs
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- weekly-rollup.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- maintenance/maintenance.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- matchingOwner
- merge-wiki-sync.cjs
- RepairAction
- publish-refresh.cjs
- work.ts
- refresh-issue-state.cjs
- config.ts
- on-merge-sync.cjs
- installation-token.ts
- Execute
- review-dependencies.ts
- follow-production.ts
- QuestionStepper.tsx
- poll-timings.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- features.ts
- original-writer.ts
- archive-plan.cjs
- release-marker-stop.ts
- supersedingDelivery
- readBoundedNoFollowSync
- failed-native-files.ts
- repair-session-receipt.ts
- Store
- preferences-store.ts
- spawn-command.ts
- covered-alert/observe.ts
- time-readback.ts
- link-draft-issue.ts
- evidence-artifacts.ts
- session-scope.ts
- recover-it-handoff.ts
- session-scope.ts
- recorded-gh-command.ts
- security.ts
- connectWith
- recover-source-scan.ts
- pnpm-age-violation.ts
- history-archive.ts
- run.ts
- plans.cjs
- unsent-time.ts
- excerpts.ts
- reconcile-merges.cjs
- jira-attempts.ts
- indeterminate
- release-marker-policy.ts
- LessonReviewState.tsx
- on-merge-sync.cjs
- read-only-stop.ts
- continue-access-only-plan.ts
- salvage-worktree.ts
- lane-effect.ts
- workflow-recovery-audit.ts
- install-service.mjs
- failed-native-archive.ts
- commit-object.ts
- JiraWorklogTransport
- bareSpans
- serve-graph.cjs
- DeploymentFence
- validate_pr_body.cjs
- compare-handoffs.ts
- service-plist.ts
- claude-session-inventory.ts
- useLiveTiming.ts
- json-layers.ts
- serve-graph.cjs
- unit-test-scope.mjs
- validate_pr_body.cjs
- session-snapshot-cleanup.ts
- SessionBridge
- bare-value.ts
- wiki-check.ts
- wait-idle.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- candidate-sandbox.ts
- command-registry.ts
- launch-profile.ts
- validate_wiki_pr_body.cjs
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 745 edges
2. `TicketJob` - 414 edges
3. `digest()` - 332 edges
4. `command()` - 229 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 193 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (211 total, 7 thin omitted)

### Community 0 - "ref_node_path"
Cohesion: 0.04
Nodes (99): namedRepairIds(), DeliveryAuthorityInput, readRejection(), assertUnpublishedEffects(), closeoutRequestResolved(), CloseoutSupervisionProofRef, Envelope, hash (+91 more)

### Community 1 - "holdReason"
Cohesion: 0.03
Nodes (218): recoverCTOInput(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+210 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (175): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+167 more)

### Community 3 - "TicketJob"
Cohesion: 0.06
Nodes (118): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+110 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (115): effectiveParkPickup(), decisionMarker(), DECISION_KINDS, needsDecision(), park(), RefusalPickupParkFailure, HarnessPark, recordMetadataPark() (+107 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (128): assertParkDecision(), assertParkLocal(), Parked, metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck() (+120 more)

### Community 6 - "display-check.ts"
Cohesion: 0.04
Nodes (86): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+78 more)

### Community 7 - "GitHubDelivery"
Cohesion: 0.08
Nodes (31): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+23 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (97): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+89 more)

### Community 9 - "board-preflight.ts"
Cohesion: 0.11
Nodes (50): readBoundRecovery(), readBoundResult(), inspect(), hasOrdinaryLaneWrite(), protectedAlertOriginal(), requireDeliveryAuthority(), retiredStageClaim(), restoreBlockedDecision() (+42 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (92): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+84 more)

### Community 11 - "features.ts"
Cohesion: 0.08
Nodes (72): laneName(), movableLane(), moveLane(), cardsAtStatus(), ProjectCard, advanceMetadataPark(), Parked, releaseWords() (+64 more)

### Community 12 - "deploy.ts"
Cohesion: 0.06
Nodes (83): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+75 more)

### Community 13 - "TicketJob"
Cohesion: 0.03
Nodes (119): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+111 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (85): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+77 more)

### Community 15 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (47): AssignmentHints, digest(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+39 more)

### Community 16 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+35 more)

### Community 17 - "observed.ts"
Cohesion: 0.06
Nodes (87): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+79 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (82): deliveryRoles, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+74 more)

### Community 19 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (21): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+13 more)

### Community 20 - "activeEffectId"
Cohesion: 0.07
Nodes (88): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), hasLaneEffect(), readBackLegacyLane(), Route, Lane (+80 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (89): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+81 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.08
Nodes (54): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+46 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.05
Nodes (85): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+77 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (106): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+98 more)

### Community 25 - "sanitize"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 26 - "jira-stage.ts"
Cohesion: 0.06
Nodes (65): jiraChatPrompt(), waitingStep(), intakeMembership(), movedHeadNote(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume() (+57 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.11
Nodes (37): ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+29 more)

### Community 28 - "EffectIntent"
Cohesion: 0.06
Nodes (53): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same(), closingPull() (+45 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.08
Nodes (53): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+45 more)

### Community 30 - ".getEffect"
Cohesion: 0.06
Nodes (60): CommentReceipt, settleNotLanded(), settleReceiptlessPromotion(), harnessMergeAttempted(), mergeEffects(), officeMerge(), Write, pushUnread() (+52 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (57): writerRefused(), writerSuccessor(), hasIssueBody(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible() (+49 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, readActiveRelease(), INVENTORY_FILE, writeDurableIfAbsent(), releasePaths(), restoreInventory(), approvedReview() (+49 more)

### Community 33 - "engine.ts"
Cohesion: 0.07
Nodes (39): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+31 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (71): canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+63 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): currentOutbox(), requeueSpentPreflight(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+40 more)

### Community 36 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 37 - "projects.ts"
Cohesion: 0.05
Nodes (79): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+71 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (80): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+72 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (57): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+49 more)

### Community 40 - "agents.ts"
Cohesion: 0.03
Nodes (74): ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT (+66 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (77): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+69 more)

### Community 42 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (76): citationFault(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+68 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (30): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUpRequest() (+22 more)

### Community 44 - "team-conversation-pump.ts"
Cohesion: 0.09
Nodes (41): assertConversationReadback(), pump(), githubPRDescription(), closingDirectives(), restPR(), collectCTOFacts(), boundedIntake(), boundedJobs() (+33 more)

### Community 45 - "coordination.ts"
Cohesion: 0.06
Nodes (48): reconcileNoticeConfirmations(), dependencyCompletionKey(), enrolled(), latestAssessment(), openAssessment(), closeIntakeEpisode(), IntakeDisposition, intakeDisposition() (+40 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (77): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+69 more)

### Community 48 - "request.ts"
Cohesion: 0.07
Nodes (70): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+62 more)

### Community 49 - "deploy-command.ts"
Cohesion: 0.10
Nodes (41): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory() (+33 more)

### Community 50 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): boundedEvidence(), DisplayReading, expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+55 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (38): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+30 more)

### Community 52 - "incidents.ts"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), digest(), mailboxFreeze() (+40 more)

### Community 53 - "Goals.tsx"
Cohesion: 0.07
Nodes (49): TelemetryReport, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+41 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.11
Nodes (32): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+24 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+35 more)

### Community 57 - "qa/assignment.ts"
Cohesion: 0.11
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.08
Nodes (67): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), checkMail(), drainMail() (+59 more)

### Community 59 - "knowledge.ts"
Cohesion: 0.04
Nodes (72): assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary, clip() (+64 more)

### Community 60 - "Library.tsx"
Cohesion: 0.04
Nodes (96): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+88 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.06
Nodes (54): repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+46 more)

### Community 62 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (79): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody() (+71 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (51): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+43 more)

### Community 66 - ".transaction"
Cohesion: 0.13
Nodes (23): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+15 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (14): reconcileConversation(), assertQuestionVisibility(), pendingQuestions(), QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries() (+6 more)

### Community 69 - "audit.ts"
Cohesion: 0.07
Nodes (50): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+42 more)

### Community 70 - "index.ts"
Cohesion: 0.05
Nodes (70): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+62 more)

### Community 71 - "shared.ts"
Cohesion: 0.07
Nodes (46): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+38 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.06
Nodes (64): ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey() (+56 more)

### Community 73 - "retire-backlogged.ts"
Cohesion: 0.12
Nodes (24): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+16 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), vendorReadbackConversationHistory() (+48 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.06
Nodes (61): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+53 more)

### Community 76 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (36): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+28 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.05
Nodes (65): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+57 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.05
Nodes (67): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), bindLegacyRetries(), LEGACY_LIMIT, DiscoveryResumeInput, requeueWaitedImplement() (+59 more)

### Community 79 - "routing.ts"
Cohesion: 0.10
Nodes (26): qaPolicyRoute(), validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment (+18 more)

### Community 80 - "Role"
Cohesion: 0.20
Nodes (24): Classification, fetchMissingTips(), MarkerObservation, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+16 more)

### Community 81 - "command"
Cohesion: 0.10
Nodes (44): keychainKeySource(), fetchTransport(), canonicalDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+36 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.07
Nodes (48): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), BoundedBytes, BoundedRead, byteIdentity(), done() (+40 more)

### Community 83 - "record-push.ts"
Cohesion: 0.10
Nodes (31): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+23 more)

### Community 84 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (80): ActionStores, CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+72 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (62): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+54 more)

### Community 86 - "knowledge/routes.ts"
Cohesion: 0.09
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+17 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (30): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+22 more)

### Community 89 - "features.ts"
Cohesion: 0.23
Nodes (17): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertEnrollable(), applyHarnessAction(), HarnessActionInput, harnessQuestion() (+9 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (34): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+26 more)

### Community 91 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (17): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+9 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.12
Nodes (15): Clock, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (35): vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock() (+27 more)

### Community 94 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (83): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+75 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 96 - "service-health.ts"
Cohesion: 0.06
Nodes (48): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot(), recoveryHeld() (+40 more)

### Community 97 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.08
Nodes (35): CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll (+27 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 101 - "Ticket"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.22
Nodes (16): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+8 more)

### Community 105 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 106 - "intent.ts"
Cohesion: 0.06
Nodes (49): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+41 more)

### Community 107 - "Engine"
Cohesion: 0.04
Nodes (42): channelNoticeAuthorized(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate (+34 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.16
Nodes (28): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+20 more)

### Community 109 - "routing.cjs"
Cohesion: 0.12
Nodes (37): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+29 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.08
Nodes (49): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+41 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.09
Nodes (19): FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assignment, contentSchema(), coverageFields (+11 more)

### Community 114 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (31): expireLearningPackets(), packetReferences(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+23 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (46): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+38 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "matchingOwner"
Cohesion: 0.12
Nodes (24): matchingOwner(), activeMetadataPark(), finishMetadataPark(), startMetadataParkReadBack(), recordMetadataParkIssueStop(), parkRestoreWords(), metadataReturnEffectIds(), idle() (+16 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.08
Nodes (41): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+33 more)

### Community 123 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "work.ts"
Cohesion: 0.07
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 126 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 127 - "config.ts"
Cohesion: 0.15
Nodes (29): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure(), automaticEnabled(), automaticFeature() (+21 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 129 - "installation-token.ts"
Cohesion: 0.10
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceAppPrincipals (+13 more)

### Community 130 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 131 - "review-dependencies.ts"
Cohesion: 0.14
Nodes (25): CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf(), append(), assertNext(), deployJournalPath() (+17 more)

### Community 132 - "follow-production.ts"
Cohesion: 0.13
Nodes (25): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+17 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.07
Nodes (42): [id, job, ...extra], project, CheckpointEligibility, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+34 more)

### Community 134 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "features.ts"
Cohesion: 0.10
Nodes (25): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+17 more)

### Community 139 - "original-writer.ts"
Cohesion: 0.08
Nodes (29): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+21 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "release-marker-stop.ts"
Cohesion: 0.16
Nodes (20): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, publicationRefs() (+12 more)

### Community 142 - "supersedingDelivery"
Cohesion: 0.20
Nodes (14): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input (+6 more)

### Community 143 - "readBoundedNoFollowSync"
Cohesion: 0.13
Nodes (25): sourceGap, coverage, sourceMarker, unassigned(), readBoundedNoFollowSync(), contractCli(), Category, enabled() (+17 more)

### Community 144 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 145 - "repair-session-receipt.ts"
Cohesion: 0.17
Nodes (15): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), add(), CodexRequest, CodexTokens (+7 more)

### Community 146 - "Store"
Cohesion: 0.06
Nodes (38): ConversationRetry, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+30 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+25 more)

### Community 149 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (39): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory() (+31 more)

### Community 150 - "time-readback.ts"
Cohesion: 0.22
Nodes (9): Attempt, Ledger, Read, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, SETTLE_MS, LiveAnchor (+1 more)

### Community 151 - "link-draft-issue.ts"
Cohesion: 0.20
Nodes (15): NOT_AT_TARGET, CARD_STATUS_QUERY, cardStatusFrom(), readBackSavedDraftUpdates(), commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate() (+7 more)

### Community 152 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "recover-it-handoff.ts"
Cohesion: 0.33
Nodes (16): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+8 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 158 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 159 - "recover-source-scan.ts"
Cohesion: 0.08
Nodes (41): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+33 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 161 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 162 - "run.ts"
Cohesion: 0.13
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 163 - "plans.cjs"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 165 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 168 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 169 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 170 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (31): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+23 more)

### Community 173 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 174 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 175 - "lane-effect.ts"
Cohesion: 0.11
Nodes (40): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+32 more)

### Community 176 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 177 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 178 - "failed-native-archive.ts"
Cohesion: 0.17
Nodes (20): coveredMaintenanceStop(), nativeRecoveryAuthority(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent (+12 more)

### Community 179 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 181 - "bareSpans"
Cohesion: 0.21
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 188 - "service-plist.ts"
Cohesion: 0.11
Nodes (26): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+18 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 191 - "json-layers.ts"
Cohesion: 0.24
Nodes (8): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt(), SIMPLE, strings()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 201 - "bare-value.ts"
Cohesion: 0.31
Nodes (12): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+4 more)

### Community 202 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 204 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 218 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 219 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 221 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 223 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_path`, `holdReason`, `github-delivery.ts`, `decide-review.ts`, `digest`, `display-check.ts`, `GitHubDelivery`, `board-preflight.ts`, `run-retrospective.ts`, `features.ts`, `deploy.ts`, `TicketJob`, `lesson-selection.ts`, `daily-cto.ts`, `observed.ts`, `retrospective-subject.ts`, `activeEffectId`, `repair-activation.ts`, `features/workflow.ts`, `follow-operations.ts`, `linked-pickup.ts`, `sanitize`, `jira-stage.ts`, `writer-admission.ts`, `EffectIntent`, `marker-correction.ts`, `.getEffect`, `admit-improvement.ts`, `engine.ts`, `ref_node_sqlite`, `assignment-poll.ts`, `recover-read-only.ts`, `source-review-evidence.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `judge-resumes.ts`, `investigations/ledger.ts`, `team-conversation-pump.ts`, `coordination.ts`, `requireProof`, `request.ts`, `stopped-record.ts`, `enrollment-gate.ts`, `maintenance/maintenance.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `knowledge.ts`, `resume-arrivals.ts`, `tracking-issue.ts`, `ref_node_crypto`, `.transaction`, `scheduled-work.ts`, `index.ts`, `shared.ts`, `readBoundedBytesNoFollowSync`, `retire-backlogged.ts`, `blocker-followups.ts`, `publish-pr.ts`, `worker-runtime.ts`, `http/commands.ts`, `routing.ts`, `Role`, `command`, `run-accounting.ts`, `record-push.ts`, `delivery-retry.ts`, `knowledge/routes.ts`, `pre-tool-vendor-readback.ts`, `workflow-log/capture.ts`, `features.ts`, `conversations/conversations.ts`, `scheduler.ts`, `vendor-readback-action.ts`, `OfficeSnapshot`, `service-health.ts`, `cms-handoff/ledger.ts`, `file-lesson-issue.ts`, `ticket-evidence.ts`, `Ticket`, `pr-observation-graphql.ts`, `readiness/failed-check-diagnosis.ts`, `intent.ts`, `Engine`, `audit-plan-candidates.cjs`, `routing.cjs`, `JiraIssuePublisher`, `weekly-rollup.ts`, `ref_node_child_process`, `maintenance/maintenance.ts`, `session-bridge.ts`, `matchingOwner`, `merge-wiki-sync.cjs`, `config.ts`, `Execute`, `follow-production.ts`, `QuestionStepper.tsx`, `poll-timings.ts`, `original-writer.ts`, `release-marker-stop.ts`, `supersedingDelivery`, `readBoundedNoFollowSync`, `covered-alert/observe.ts`, `time-readback.ts`, `link-draft-issue.ts`, `evidence-artifacts.ts`, `recover-it-handoff.ts`, `recover-source-scan.ts`, `run.ts`, `unsent-time.ts`, `jira-attempts.ts`, `indeterminate`, `read-only-stop.ts`, `continue-access-only-plan.ts`, `lane-effect.ts`, `failed-native-archive.ts`, `SessionBridge`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.037505904581955594 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `ref_node_path`, `holdReason`, `github-delivery.ts`, `decide-review.ts`, `display-check.ts`, `GitHubDelivery`, `deploy.ts`, `TicketJob`, `observed.ts`, `activeEffectId`, `repair-activation.ts`, `features/workflow.ts`, `follow-operations.ts`, `sanitize`, `EffectIntent`, `marker-correction.ts`, `.getEffect`, `admit-improvement.ts`, `engine.ts`, `projects.ts`, `source-review-evidence.ts`, `agents.ts`, `ticket-stage-runner.ts`, `judge-resumes.ts`, `coordination.ts`, `requireProof`, `request.ts`, `deploy-command.ts`, `maintenance/maintenance.ts`, `project-bindings-config.ts`, `repair-session.ts`, `repair-tip.ts`, `resume-arrivals.ts`, `.transaction`, `index.ts`, `shared.ts`, `readBoundedBytesNoFollowSync`, `retire-backlogged.ts`, `publish-pr.ts`, `worker-runtime.ts`, `call-scope.ts`, `http/commands.ts`, `routing.ts`, `Role`, `record-push.ts`, `incidents/routes.ts`, `knowledge/routes.ts`, `pre-tool-vendor-readback.ts`, `source-scan-archive.ts`, `service-health.ts`, `cms-handoff/ledger.ts`, `ticket-evidence.ts`, `Ticket`, `intent.ts`, `Engine`, `audit-plan-candidates.cjs`, `routing.cjs`, `JiraIssuePublisher`, `weekly-rollup.ts`, `maintenance/maintenance.ts`, `session-bridge.ts`, `merge-wiki-sync.cjs`, `review-dependencies.ts`, `QuestionStepper.tsx`, `poll-timings.ts`, `time-readback.ts`, `link-draft-issue.ts`, `connectWith`, `recover-source-scan.ts`, `unsent-time.ts`, `continue-access-only-plan.ts`, `salvage-worktree.ts`, `lane-effect.ts`, `failed-native-archive.ts`, `service-plist.ts`, `SessionBridge`, `wiki-check.ts`, `candidate-sandbox.ts`, `command-registry.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.032924300034566194 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_node_path`, `holdReason`, `github-delivery.ts`, `TicketJob`, `decide-review.ts`, `digest`, `follow-production.ts`, `GitHubDelivery`, `QuestionStepper.tsx`, `board-preflight.ts`, `run-retrospective.ts`, `original-writer.ts`, `features.ts`, `release-marker-stop.ts`, `App.tsx`, `Store`, `retrospective-subject.ts`, `activeEffectId`, `covered-alert/observe.ts`, `decide-review.ts`, `link-draft-issue.ts`, `linked-pickup.ts`, `sanitize`, `writer-admission.ts`, `marker-correction.ts`, `.getEffect`, `ref_node_sqlite`, `assignment-poll.ts`, `ticket-stage-runner.ts`, `team-conversation-pump.ts`, `coordination.ts`, `lane-effect.ts`, `request.ts`, `stopped-record.ts`, `scheduled-work.ts`, `tracking-issue.ts`, `ref_node_crypto`, `shared.ts`, `retire-backlogged.ts`, `publish-pr.ts`, `worker-runtime.ts`, `call-scope.ts`, `http/commands.ts`, `routing.ts`, `Role`, `run-accounting.ts`, `record-push.ts`, `delivery-retry.ts`, `workflow-log/capture.ts`, `scheduler.ts`, `OfficeSnapshot`, `service-health.ts`, `readiness/failed-check-diagnosis.ts`, `Engine`, `HistoryRefusal`, `matchingOwner`, `config.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.028318843769487546 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.06243550051599587 - nodes in this community are weakly interconnected._