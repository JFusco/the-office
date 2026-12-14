# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1950 files · ~885,419 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10882 nodes · 51054 edges · 207 communities (199 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1549 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f6b614e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- OfficeSnapshot
- github-delivery.ts
- TicketJob
- technical-review/assignment.ts
- digest
- resume-control.ts
- project-graphql.ts
- index.tsx
- board-preflight.ts
- run-retrospective.ts
- metadata-recheck-cards.ts
- deploy.ts
- time-readback.ts
- App.tsx
- weekly-rollup.ts
- original-git.ts
- observed.ts
- decide-review.ts
- holdReason
- MapView.tsx
- repair-activation.ts
- features/workflow.ts
- follow-checkpoint.ts
- linked-pickup.ts
- DrawerTopic.tsx
- Library.tsx
- coordination-pump.ts
- EffectIntent
- currentAssignment
- conversations/conversations.ts
- admit-improvement.ts
- read-inventory.ts
- failed-native-archive.ts
- resume-arrivals.ts
- assignment-poll.ts
- knowledge.ts
- projects.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- trial-proof.ts
- activeEffectId
- authorization.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- GitHubDelivery
- wait-idle.ts
- report-evidence.ts
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- engine.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- lesson-selection.ts
- reconcileGitHubWrite
- repair-session.ts
- command-registry.ts
- cms-handoff/capture.ts
- tracking-issue.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- effect.ts
- Ticket
- .transaction
- coordination.ts
- readBoundedBytesNoFollowSync
- recovery-route.ts
- blocker-followups.ts
- StageResult
- replay.ts
- call-scope.ts
- http/commands.ts
- refresh-issue-state.cjs
- marker-correction.ts
- incidents/routes.ts
- owned-artifact.ts
- Incident
- display-check.ts
- delivery-retry.ts
- jira-to-do.ts
- pre-tool-vendor-readback.ts
- deployed-fixes.ts
- recover-native.ts
- source-review-evidence.ts
- team-conversation-pump.ts
- scheduler.ts
- outbox.ts
- discovery-recovery.ts
- accessibility-sources.ts
- own-work.ts
- project-policy.ts
- state-parts.ts
- classify-marked-commits.ts
- jira-azure/issue-publication.ts
- local-history.ts
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- jira-reads.ts
- cms-source-coverage.ts
- track-alerts.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- covered-alert/observe.ts
- JiraIssuePublisher
- marker-adoption.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- store.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- github-workflows.ts
- deploy-plan.ts
- publish-refresh.cjs
- judge-resumes.ts
- features.ts
- pilot-delivery.ts
- audit.ts
- github-readiness.ts
- verify-retirement.ts
- wiki-observation.ts
- index.ts
- ref_node_crypto
- continue-ownership-read.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- alert-issue.ts
- archive-plan.cjs
- investigations/ledger.ts
- sanitize
- source-review-boundary.ts
- source-comparison-packet.ts
- write-boundary.ts
- it-specialist.ts
- SoundPlayer
- spawn-command.ts
- TicketJob
- harness-action.ts
- Execute
- connectWith
- session-scope.ts
- release-marker-policy.ts
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- metadata-park-words.ts
- project-policy-config.ts
- readiness/failed-check-diagnosis.ts
- reuse-quality.mjs
- readBoundedNoFollowSync
- telemetry.ts
- settle-card-adds.ts
- queue-repairs.ts
- reconcile-merges.cjs
- board-preflight-event.ts
- ticket-evidence.ts
- poll-timings.ts
- accept-stage-result.ts
- on-merge-sync.cjs
- shared.ts
- offices.ts
- Store
- MaintenanceRun
- follow-production.ts
- vendor-review-readback.ts
- recover-it-handoff.ts
- office-merge.ts
- restart-writer.ts
- serve-graph.cjs
- DeploymentFence
- validate_pr_body.cjs
- retire-backlogged.ts
- follow-deploy.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- serve-graph.cjs
- deploy-command.ts
- recovery-ledger.ts
- restoreInPlace
- JiraWorklogTransport
- interrupted-work-recovery.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- LessonCard.tsx
- LiveSession
- validate_wiki_pr_body.cjs
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 761 edges
2. `TicketJob` - 420 edges
3. `digest()` - 344 edges
4. `command()` - 236 edges
5. `GitHubDelivery` - 221 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 174 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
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

## Communities (207 total, 8 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (33): auditGhOptions, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+25 more)

### Community 1 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (44): checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS, dueLessonDecisions() (+36 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.05
Nodes (87): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), namedRepairIds(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+79 more)

### Community 3 - "TicketJob"
Cohesion: 0.06
Nodes (124): GoalProgress, officeDate(), officeTime(), FeatureList(), reportHistory(), ServiceHealthPanel(), followUp(), labels (+116 more)

### Community 4 - "technical-review/assignment.ts"
Cohesion: 0.06
Nodes (62): byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes(), verifyReviewBytes(), artifactSchema, commitSchema (+54 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (127): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult(), retainsMetadataAdvisories() (+119 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 7 - "project-graphql.ts"
Cohesion: 0.09
Nodes (58): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+50 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (102): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review() (+94 more)

### Community 9 - "board-preflight.ts"
Cohesion: 0.10
Nodes (50): hasOrdinaryLaneWrite(), retiredStageClaim(), assertCurrent(), restoreBlockedDecision(), assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId() (+42 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (132): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+124 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, finishMetadataPark(), startMetadataParkReadBack() (+68 more)

### Community 12 - "deploy.ts"
Cohesion: 0.07
Nodes (66): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, health, ControllerEffects, controllerEffects() (+58 more)

### Community 13 - "time-readback.ts"
Cohesion: 0.21
Nodes (11): Attempt, correctionAttempted(), Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified(), Readback (+3 more)

### Community 14 - "App.tsx"
Cohesion: 0.06
Nodes (56): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+48 more)

### Community 15 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (35): deliveryMetrics(), median(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+27 more)

### Community 16 - "original-git.ts"
Cohesion: 0.08
Nodes (55): Classification, ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool (+47 more)

### Community 17 - "observed.ts"
Cohesion: 0.06
Nodes (74): positiveProviderId(), assessments(), forLesson(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext(), checkedProjectKey() (+66 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): writerOutbox(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), clockOptions, day (+92 more)

### Community 19 - "holdReason"
Cohesion: 0.03
Nodes (235): recoverCTOInput(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+227 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (65): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview() (+57 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (81): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+73 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.07
Nodes (48): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+40 more)

### Community 23 - "follow-checkpoint.ts"
Cohesion: 0.04
Nodes (107): displayEnabled(), parseUniqueJson(), authorizeRepair(), Check, hasPublicationRoutes(), manual(), Merge, positive() (+99 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (96): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+88 more)

### Community 25 - "DrawerTopic.tsx"
Cohesion: 0.13
Nodes (28): jiraQueueProgress(), nextStage(), createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), breadcrumb() (+20 more)

### Community 26 - "Library.tsx"
Cohesion: 0.08
Nodes (36): ChatMarkdown(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), DocumentMetadata, documentText() (+28 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (52): MergeNotifications, reconcileNoticeConfirmations(), pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+44 more)

### Community 28 - "EffectIntent"
Cohesion: 0.11
Nodes (29): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+21 more)

### Community 29 - "currentAssignment"
Cohesion: 0.05
Nodes (84): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundRecovery(), readBoundResult(), inspect(), boardOnly(), DraftAdmission (+76 more)

### Community 30 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (19): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+11 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (72): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+64 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (52): [cmd,...rawArgs], AppTrialCommandIO, approvedReview(), approvedTargets(), checked(), digest, document, evidence (+44 more)

### Community 33 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (43): dailyCheckpointRoute(), Project, projectById(), readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent (+35 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): canonical(), eventId(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+67 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (75): currentOutbox(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit() (+67 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (91): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+83 more)

### Community 37 - "projects.ts"
Cohesion: 0.05
Nodes (66): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), ownAzureCheck() (+58 more)

### Community 38 - "incidents.ts"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+40 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (63): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+55 more)

### Community 40 - "agents.ts"
Cohesion: 0.03
Nodes (82): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), comparableSlackText() (+74 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (65): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+57 more)

### Community 42 - "trial-proof.ts"
Cohesion: 0.06
Nodes (65): appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness, serviceAppPrincipals (+57 more)

### Community 43 - "activeEffectId"
Cohesion: 0.12
Nodes (42): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), activeEffectId() (+34 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (84): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+76 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (66): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+58 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (75): operatorRollbackCredential(), OFFICE_REPOSITORY, diagnosisOnly(), Publication, publishApproved(), BranchQuality, branchQuality(), Candidate (+67 more)

### Community 48 - "GitHubDelivery"
Cohesion: 0.07
Nodes (44): recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), deliveryHumanHeld(), GitHubDelivery, assertPlanIssue() (+36 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+15 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.16
Nodes (42): automaticPickupStatus(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+34 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (13): CaptureRecipient, maximumSealedCapture, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse (+5 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (39): args, build, buildDisplay, confirmed, TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable() (+31 more)

### Community 54 - "engine.ts"
Cohesion: 0.05
Nodes (54): IntakeView, noQuotaHold, ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl() (+46 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (41): deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), gateFeatureWork(), itRecoveryRequest() (+33 more)

### Community 57 - "service-health.ts"
Cohesion: 0.09
Nodes (31): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+23 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.07
Nodes (66): settleNotLanded(), rejectStalePromotions(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment() (+58 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (51): guidanceExcerpt(), lessonForProject(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+43 more)

### Community 60 - "reconcileGitHubWrite"
Cohesion: 0.11
Nodes (29): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+21 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.05
Nodes (65): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+57 more)

### Community 62 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.11
Nodes (36): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), ensureTrackingIssue(), findTrackingIssue() (+28 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.08
Nodes (60): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+52 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (53): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), LOCAL_BINDINGS, sessionReceipt(), boundCheckFiles(), checkDirectory(), directory() (+45 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+58 more)

### Community 68 - "effect.ts"
Cohesion: 0.11
Nodes (41): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightReads() (+33 more)

### Community 69 - "Ticket"
Cohesion: 0.08
Nodes (38): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+30 more)

### Community 70 - ".transaction"
Cohesion: 0.10
Nodes (27): commandFeature(), createFeature(), featureById(), reviewQuestions(), discoveryPrompt(), planPrompt(), assertEnrollable(), GitHubFeaturePublisher (+19 more)

### Community 71 - "coordination.ts"
Cohesion: 0.04
Nodes (31): Candidate, Detail, Entry, Inventory, MergeNoticeEvidence, Outcome, Scope, Stage (+23 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (46): ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive (+38 more)

### Community 73 - "recovery-route.ts"
Cohesion: 0.10
Nodes (41): Finding, spentHours(), planningOwner(), ticketNumber(), recoveryKey(), hoursApproval(), HoursReport, HoursActions (+33 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (57): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+49 more)

### Community 75 - "StageResult"
Cohesion: 0.06
Nodes (83): activeRetry(), installDependencies(), major(), removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions() (+75 more)

### Community 76 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.04
Nodes (68): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), add(), addSource(), busiest() (+60 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.07
Nodes (46): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+38 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.07
Nodes (68): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+60 more)

### Community 81 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (47): actionFacts(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+39 more)

### Community 82 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (69): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+61 more)

### Community 83 - "Incident"
Cohesion: 0.09
Nodes (29): sourceVersions(), dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen() (+21 more)

### Community 84 - "display-check.ts"
Cohesion: 0.04
Nodes (94): ActionFact, ActionFactSchema, ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+86 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (47): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+39 more)

### Community 86 - "jira-to-do.ts"
Cohesion: 0.13
Nodes (26): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), escaped(), IntakeBinding (+18 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 88 - "deployed-fixes.ts"
Cohesion: 0.11
Nodes (36): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+28 more)

### Community 89 - "recover-native.ts"
Cohesion: 0.09
Nodes (33): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+25 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.10
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 91 - "team-conversation-pump.ts"
Cohesion: 0.14
Nodes (30): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+22 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "outbox.ts"
Cohesion: 0.08
Nodes (41): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+33 more)

### Community 94 - "discovery-recovery.ts"
Cohesion: 0.10
Nodes (28): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), read() (+20 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (84): readRepo(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), affectedScopes, assertActionableFinding() (+76 more)

### Community 96 - "own-work.ts"
Cohesion: 0.12
Nodes (24): consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld (+16 more)

### Community 97 - "project-policy.ts"
Cohesion: 0.15
Nodes (20): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+12 more)

### Community 98 - "state-parts.ts"
Cohesion: 0.09
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.08
Nodes (44): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence (+36 more)

### Community 100 - "jira-azure/issue-publication.ts"
Cohesion: 0.09
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 101 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (75): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+67 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 105 - "jira-reads.ts"
Cohesion: 0.06
Nodes (53): MAX_SIGN_IN_UNPARKS, waitingStep(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait() (+45 more)

### Community 106 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+4 more)

### Community 107 - "track-alerts.ts"
Cohesion: 0.18
Nodes (18): AlertContext, observeCoveredAlert(), fixedPrewriter(), closeAlertIssue(), ALERT_SCAN_INTERVAL_MS, alertScanDue(), recordAlertScan(), scanned (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+21 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (44): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+36 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 114 - "marker-adoption.ts"
Cohesion: 0.21
Nodes (17): readQuotaCandidate(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+9 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (32): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), publishableEntry() (+24 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "store.ts"
Cohesion: 0.03
Nodes (92): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+84 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.04
Nodes (41): connectInitiative(), employeeDecisionCount(), queueLessonIssueCheck(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+33 more)

### Community 122 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 123 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (43): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+35 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+33 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (40): FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+32 more)

### Community 127 - "pilot-delivery.ts"
Cohesion: 0.18
Nodes (30): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+22 more)

### Community 128 - "audit.ts"
Cohesion: 0.06
Nodes (64): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+56 more)

### Community 129 - "github-readiness.ts"
Cohesion: 0.07
Nodes (80): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredSubjects(), MISSING_NATIVE_LINK, botAccount(), LABEL (+72 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.25
Nodes (16): coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers() (+8 more)

### Community 131 - "wiki-observation.ts"
Cohesion: 0.16
Nodes (16): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+8 more)

### Community 132 - "index.ts"
Cohesion: 0.05
Nodes (59): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+51 more)

### Community 133 - "ref_node_crypto"
Cohesion: 0.07
Nodes (40): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+32 more)

### Community 134 - "continue-ownership-read.ts"
Cohesion: 0.19
Nodes (17): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+9 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (43): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+35 more)

### Community 139 - "alert-issue.ts"
Cohesion: 0.30
Nodes (13): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard, issueTarget() (+5 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+44 more)

### Community 142 - "sanitize"
Cohesion: 0.09
Nodes (31): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input (+23 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 144 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 145 - "write-boundary.ts"
Cohesion: 0.06
Nodes (53): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AMBIENT_TOKENS, appCredential(), ChildCredential (+45 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.21
Nodes (12): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, delays (+4 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.08
Nodes (36): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+28 more)

### Community 149 - "TicketJob"
Cohesion: 0.04
Nodes (85): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), harnessDelivers(), legacyRecovery() (+77 more)

### Community 150 - "harness-action.ts"
Cohesion: 0.34
Nodes (10): applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), canReleaseOrdinary(), offerOrdinaryRelease(), QuestionOwnership, releaseOrdinary() (+2 more)

### Community 151 - "Execute"
Cohesion: 0.26
Nodes (5): boundedOutput(), HistoryBudget, closure(), comment(), Execute

### Community 152 - "connectWith"
Cohesion: 0.38
Nodes (5): health(), connectWith(), data(), envelope(), JiraWorklogs

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (31): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, origin (+23 more)

### Community 158 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 159 - "project-policy-config.ts"
Cohesion: 0.32
Nodes (6): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubObjectId, positiveId, parseHolds(), policySchema

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.09
Nodes (43): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+35 more)

### Community 161 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 162 - "readBoundedNoFollowSync"
Cohesion: 0.08
Nodes (32): ghLogCacheEvidence(), savedStageCompletion(), cmsCaptureRecipient(), openCaptureEnvelope(), payload, readPrivateKey(), recipientFingerprint(), sealed (+24 more)

### Community 163 - "telemetry.ts"
Cohesion: 0.07
Nodes (39): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+31 more)

### Community 164 - "settle-card-adds.ts"
Cohesion: 0.47
Nodes (5): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds()

### Community 165 - "queue-repairs.ts"
Cohesion: 0.11
Nodes (34): Execute, readSuppliedInstructions(), runsInPrimaryCheckout(), SUPPLIED_INSTRUCTIONS_LIMIT, suppliedInstructionsBlock(), suppliedInstructionsCodexArguments(), suppliedInstructionsReference(), CIInstructions (+26 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "board-preflight-event.ts"
Cohesion: 0.47
Nodes (5): boardPreflightEvent(), boardPreflightEvents(), LaterBoardMove, second(), StatusEvent

### Community 168 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+19 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (117): currentBoundWorker(), scratchInstructions(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds() (+109 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "shared.ts"
Cohesion: 0.06
Nodes (51): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, PreferencesRouteContext (+43 more)

### Community 173 - "offices.ts"
Cohesion: 0.11
Nodes (41): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+33 more)

### Community 174 - "Store"
Cohesion: 0.05
Nodes (44): [id, job, ...extra], project, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+36 more)

### Community 175 - "MaintenanceRun"
Cohesion: 0.19
Nodes (17): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+9 more)

### Community 176 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 177 - "vendor-review-readback.ts"
Cohesion: 0.24
Nodes (10): vendorReadbackRoute(), isCmsVendorStop(), refusals, VENDOR_READBACK_DONE, VENDOR_READBACK_PENDING, VENDOR_REJECTION_DIAGNOSTIC, VendorReadbackDisposition, VendorReadbackRefusal (+2 more)

### Community 178 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 179 - "office-merge.ts"
Cohesion: 0.83
Nodes (3): harnessMergeAttempted(), mergeEffects(), officeMerge()

### Community 180 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): nextAttemptAt(), quotaReplayBlocker(), unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart() (+19 more)

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 187 - "retire-backlogged.ts"
Cohesion: 0.17
Nodes (13): initialBacklog(), initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged() (+5 more)

### Community 188 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (38): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+30 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "deploy-command.ts"
Cohesion: 0.08
Nodes (58): checkRepairTarget(), CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure() (+50 more)

### Community 196 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.21
Nodes (13): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), assertionReport(), regression(), verifyCandidate(), ancestors() (+5 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 217 - "LessonCard.tsx"
Cohesion: 0.57
Nodes (5): evidenceText(), field(), jsonString(), opening(), Evidence()

### Community 221 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 224 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workflow-log/capture.ts`, `OfficeSnapshot`, `github-delivery.ts`, `technical-review/assignment.ts`, `digest`, `resume-control.ts`, `project-graphql.ts`, `board-preflight.ts`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `deploy.ts`, `time-readback.ts`, `weekly-rollup.ts`, `original-git.ts`, `observed.ts`, `decide-review.ts`, `holdReason`, `repair-activation.ts`, `features/workflow.ts`, `follow-checkpoint.ts`, `linked-pickup.ts`, `coordination-pump.ts`, `EffectIntent`, `currentAssignment`, `conversations/conversations.ts`, `admit-improvement.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `knowledge.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `activeEffectId`, `authorization.ts`, `stopped-record.ts`, `requireProof`, `GitHubDelivery`, `enrollment-gate.ts`, `engine.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `lesson-selection.ts`, `reconcileGitHubWrite`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `ref_node_crypto`, `worker-runtime.ts`, `OfficeScene.tsx`, `effect.ts`, `Ticket`, `.transaction`, `coordination.ts`, `readBoundedBytesNoFollowSync`, `recovery-route.ts`, `blocker-followups.ts`, `StageResult`, `http/commands.ts`, `marker-correction.ts`, `incidents/routes.ts`, `owned-artifact.ts`, `Incident`, `display-check.ts`, `delivery-retry.ts`, `pre-tool-vendor-readback.ts`, `deployed-fixes.ts`, `recover-native.ts`, `team-conversation-pump.ts`, `scheduler.ts`, `outbox.ts`, `discovery-recovery.ts`, `accessibility-sources.ts`, `own-work.ts`, `project-policy.ts`, `state-parts.ts`, `jira-azure/issue-publication.ts`, `pr-observation-graphql.ts`, `jira-reads.ts`, `track-alerts.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `covered-alert/observe.ts`, `marker-adoption.ts`, `ref_node_child_process`, `store.ts`, `session-bridge.ts`, `daily-cto.ts`, `github-workflows.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `audit.ts`, `github-readiness.ts`, `verify-retirement.ts`, `wiki-observation.ts`, `index.ts`, `ref_node_crypto`, `continue-ownership-read.ts`, `maintenance/maintenance.ts`, `alert-issue.ts`, `investigations/ledger.ts`, `sanitize`, `source-review-boundary.ts`, `source-comparison-packet.ts`, `write-boundary.ts`, `it-specialist.ts`, `TicketJob`, `harness-action.ts`, `recover-source-scan.ts`, `readBoundedNoFollowSync`, `settle-card-adds.ts`, `queue-repairs.ts`, `ticket-evidence.ts`, `accept-stage-result.ts`, `shared.ts`, `offices.ts`, `MaintenanceRun`, `follow-production.ts`, `recover-it-handoff.ts`, `office-merge.ts`, `restart-writer.ts`, `retire-backlogged.ts`, `follow-deploy.ts`, `recovery-ledger.ts`, `interrupted-work-recovery.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09513742071881606 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `GitHubDelivery` to `audit.ts`, `github-readiness.ts`, `github-delivery.ts`, `workflow-log/capture.ts`, `digest`, `project-graphql.ts`, `board-preflight.ts`, `metadata-recheck-cards.ts`, `holdReason`, `TicketJob`, `linked-pickup.ts`, `coordination-pump.ts`, `currentAssignment`, `readiness/failed-check-diagnosis.ts`, `assignment-poll.ts`, `queue-repairs.ts`, `board-preflight-event.ts`, `accept-stage-result.ts`, `activeEffectId`, `Store`, `restart-writer.ts`, `retire-backlogged.ts`, `reconcileGitHubWrite`, `effect.ts`, `StageResult`, `http/commands.ts`, `marker-correction.ts`, `discovery-recovery.ts`, `classify-marked-commits.ts`, `track-alerts.ts`, `covered-alert/observe.ts`, `marker-adoption.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `OfficeSnapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06538461538461539 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `audit.ts`, `github-readiness.ts`, `verify-retirement.ts`, `github-delivery.ts`, `technical-review/assignment.ts`, `ref_node_crypto`, `continue-ownership-read.ts`, `project-graphql.ts`, `wiki-observation.ts`, `board-preflight.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `holdReason`, `TicketJob`, `follow-checkpoint.ts`, `release-marker-policy.ts`, `currentAssignment`, `conversations/conversations.ts`, `recover-source-scan.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `queue-repairs.ts`, `accept-stage-result.ts`, `authorization.ts`, `Store`, `GitHubDelivery`, `vendor-review-readback.ts`, `scheduled-work.ts`, `repair-session.ts`, `worker-runtime.ts`, `effect.ts`, `blocker-followups.ts`, `StageResult`, `marker-correction.ts`, `owned-artifact.ts`, `pre-tool-vendor-readback.ts`, `recover-native.ts`, `accessibility-sources.ts`, `project-policy.ts`, `covered-alert/observe.ts`, `store.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04538680395610351 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.0582010582010582 - nodes in this community are weakly interconnected._