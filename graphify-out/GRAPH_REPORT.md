# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1964 files · ~892,467 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10968 nodes · 51507 edges · 219 communities (207 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1551 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c54e6cd7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- transport.ts
- Outbox.tsx
- github-delivery.ts
- officeTime
- decide-review.ts
- digest
- resume-control.ts
- activeEffectId
- index.tsx
- publish-pr.ts
- run-retrospective.ts
- park-writes.ts
- follow-deploy.ts
- TicketJob
- App.tsx
- record-trigger.ts
- knowledge.ts
- observed.ts
- decide-review.ts
- holdReason
- MapView.tsx
- repair-activation.ts
- remove-candidate.ts
- follow-operations.ts
- linked-pickup.ts
- observe-github-merges.ts
- DailyCTO.tsx
- http/commands.ts
- github/issue-publication.ts
- trial-proof.ts
- sanitize
- file-lesson-issue.ts
- read-inventory.ts
- failed-native-files.ts
- ref_node_crypto
- engine.ts
- worker-result.ts
- offices.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- cx
- service-health.ts
- initiative.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- local-config.ts
- retired-checkout.ts
- currentAssignment
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- knowledge/routes.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- json-layers.ts
- indeterminate
- lesson-selection.ts
- classify-marked-commits.ts
- repair-session.ts
- deploy-command.ts
- OfficeProject
- tracking-issue.ts
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- deploy.ts
- queue-repairs.ts
- .emit
- Offices
- command.ts
- hours-history.ts
- blocker-followups.ts
- delivery-retry.ts
- identity-runtime.ts
- call-scope.ts
- CommandFailure
- refresh-issue-state.cjs
- marker-correction.ts
- incidents/routes.ts
- quota-writer-attribution.ts
- display-check.ts
- action-facts.ts
- cms-handoff/capture.ts
- .getEffect
- pre-tool-vendor-readback.ts
- records.ts
- ref_zod
- shared.ts
- coordination-pump.ts
- scheduler.ts
- recover-it-handoff.ts
- intent.ts
- accessibility-sources.ts
- own-work.ts
- continue-unsealed-qa.ts
- snapshot-stores.ts
- recovery-read-scope.ts
- process.ts
- writer-admission.ts
- pr-observation-graphql.ts
- admit-improvement.ts
- work.ts
- return-to-pickup.ts
- failed-native-archive.ts
- repair-assignment-readback.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- bot-redo/reconcile.ts
- JiraIssuePublisher
- statusField
- unsettledEffects
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- authorization.ts
- model-routes.ts
- publish-refresh.cjs
- judge-resumes.ts
- features.ts
- assignment-poll.ts
- audit.ts
- request.ts
- covered-alert/observe.ts
- owned-artifact.ts
- index.ts
- release-marker-policy.ts
- retire-bot-closed-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- GitHubDelivery
- archive-plan.cjs
- Store
- workflow-log/assignment.ts
- source-review-boundary.ts
- timed-statements.ts
- bare-value.ts
- it-specialist.ts
- useOfficePreferences.ts
- spawn-command.ts
- owner-merged-stopped.ts
- stopped-card/schedule.ts
- Execute
- repair-tip.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- accept-retrospective.ts
- state-parts.ts
- readiness/failed-check-diagnosis.ts
- ref_node_url
- HistoryRefusal
- run-accounting.ts
- SessionBridge
- retry-entry.ts
- reconcile-merges.cjs
- inspect.ts
- pnpm-age-violation.ts
- poll-timings.ts
- accept-stage-result.ts
- on-merge-sync.cjs
- quota/reconcile.ts
- evidence-artifacts.ts
- rate-limit-samples.ts
- retire-backlogged.ts
- scoped-reads.ts
- outbox.ts
- pre-push-boundary.ts
- accounted-write.ts
- restart-writer.ts
- call-ledger.ts
- bareSpans
- deployment-fence.ts
- wiki-check.ts
- validate_pr_body.cjs
- ref_node_path
- cost-ledger.ts
- write-credential-scope.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- project-bindings.ts
- source-comparison-packet.ts
- serve-graph.cjs
- candidate-sandbox.ts
- OfficeConfigView.tsx
- session-inventory-worker.ts
- restoreInPlace
- automation-authority.ts
- seeded-office-lessons.ts
- compare-handoffs.ts
- project-graphql.ts
- bounded-diagnostics.ts
- protect-original.ts
- write-boundary.ts
- QuestionNotifications
- session-coverage.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- SoundPlayer
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- upstream-window.ts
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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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

## Communities (219 total, 12 thin omitted)

### Community 0 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 1 - "Outbox.tsx"
Cohesion: 0.10
Nodes (29): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+21 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.04
Nodes (100): BasePreflightBoardRetry, writerRestartInstruction(), scratchInstructions(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+92 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (127): coherentSendReceipt(), Receipt, clockOptions, day, Instant, milliseconds, minutes, officeDate() (+119 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.06
Nodes (95): admitTechnicalReviewPark(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+87 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (102): runHarnessStage(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), botEditor() (+94 more)

### Community 6 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 7 - "activeEffectId"
Cohesion: 0.11
Nodes (50): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+42 more)

### Community 8 - "index.tsx"
Cohesion: 0.07
Nodes (76): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+68 more)

### Community 9 - "publish-pr.ts"
Cohesion: 0.07
Nodes (56): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessEffect(), retryRead(), harnessStageResult(), receipt() (+48 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (67): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+59 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.08
Nodes (79): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+71 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (66): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory() (+58 more)

### Community 13 - "TicketJob"
Cohesion: 0.06
Nodes (72): assertDeliveryMayMutate(), harnessDelivers(), legacyRecovery(), AdmissionOwners, matchingOwner(), metadataParkRecheck(), Park, parkLease() (+64 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (62): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+54 more)

### Community 15 - "record-trigger.ts"
Cohesion: 0.07
Nodes (60): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+52 more)

### Community 16 - "knowledge.ts"
Cohesion: 0.06
Nodes (46): deliveryMetrics(), median(), learningMetrics(), CheckedMethod, Input, BRAIN_SCOPE, retired(), retrospectivePrompt() (+38 more)

### Community 17 - "observed.ts"
Cohesion: 0.06
Nodes (74): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+66 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (101): jiraQueueProgress(), nextStage(), failedCheckUrl(), packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+93 more)

### Community 19 - "holdReason"
Cohesion: 0.04
Nodes (200): recoverCTOInput(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+192 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (70): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+62 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (84): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+76 more)

### Community 22 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (24): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+16 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.04
Nodes (123): DISPLAY_INPUT, DISPLAY_PROBE, displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpec(), displayEnabled() (+115 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (83): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+75 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 26 - "DailyCTO.tsx"
Cohesion: 0.12
Nodes (22): GoalProgress, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+14 more)

### Community 27 - "http/commands.ts"
Cohesion: 0.06
Nodes (48): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+40 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (46): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+38 more)

### Community 29 - "trial-proof.ts"
Cohesion: 0.10
Nodes (41): revokeRoute(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+33 more)

### Community 30 - "sanitize"
Cohesion: 0.04
Nodes (83): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+75 more)

### Community 31 - "file-lesson-issue.ts"
Cohesion: 0.14
Nodes (35): proposalIssue(), fileLessonIssue(), find(), fresh(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker() (+27 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (51): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+43 more)

### Community 33 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (75): coveredAuthority(), deliveryAdmission(), compatible(), dependencyEligibility(), DependencyStores, issueKey(), PrerequisiteSchema, PrerequisitesSchema (+67 more)

### Community 35 - "engine.ts"
Cohesion: 0.06
Nodes (23): withGitHubOperation(), Api, terminalPRs(), backgroundHold(), CORE_RESERVE, GRAPHQL_WORK, noQuotaHold, PROBE_INTERVAL_MS (+15 more)

### Community 36 - "worker-result.ts"
Cohesion: 0.10
Nodes (31): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), Binding, clip() (+23 more)

### Community 37 - "offices.ts"
Cohesion: 0.07
Nodes (69): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), assertFeatureGate(), bindFeature(), currentApproval() (+61 more)

### Community 38 - "incidents.ts"
Cohesion: 0.05
Nodes (77): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), clip() (+69 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+57 more)

### Community 40 - "agents.ts"
Cohesion: 0.02
Nodes (132): followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+124 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.04
Nodes (115): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), classifyStop() (+107 more)

### Community 42 - "cx"
Cohesion: 0.06
Nodes (59): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+51 more)

### Community 43 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), PROJECT_BINDINGS, providers (+14 more)

### Community 44 - "initiative.ts"
Cohesion: 0.13
Nodes (34): directions, gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor() (+26 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.09
Nodes (46): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES, COLLECTORS, SOURCE_OF (+38 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (79): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+71 more)

### Community 48 - "local-config.ts"
Cohesion: 0.08
Nodes (49): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership() (+41 more)

### Community 49 - "retired-checkout.ts"
Cohesion: 0.21
Nodes (15): recordCandidateCleanup(), maintenanceCandidate(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), cleanupDue() (+7 more)

### Community 50 - "currentAssignment"
Cohesion: 0.06
Nodes (84): readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assess(), assessDeliveryAuthority(), assessDeliveryEligibility() (+76 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (56): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+48 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (17): recoverSourceScan(), CaptureRecipient, openSourceCapture(), archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan (+9 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+32 more)

### Community 54 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (23): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+15 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (59): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+51 more)

### Community 57 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 58 - "indeterminate"
Cohesion: 0.11
Nodes (53): readQuotaCandidate(), classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+45 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (67): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+59 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.09
Nodes (35): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (42): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+34 more)

### Community 62 - "deploy-command.ts"
Cohesion: 0.08
Nodes (61): projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+53 more)

### Community 63 - "OfficeProject"
Cohesion: 0.07
Nodes (50): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence (+42 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (77): readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+69 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (84): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+76 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LOCAL_BINDINGS, contextPacket() (+36 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (67): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+59 more)

### Community 68 - "deploy.ts"
Cohesion: 0.09
Nodes (47): fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, ROLLED_BACK, readDeployToken() (+39 more)

### Community 69 - "queue-repairs.ts"
Cohesion: 0.08
Nodes (51): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork(), Check (+43 more)

### Community 70 - ".emit"
Cohesion: 0.06
Nodes (68): reconcileConversation(), approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt() (+60 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (42): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+34 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.08
Nodes (51): Attempt, ticketNumber(), approval, binding, commit, entry, hash, HoursReport (+43 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 75 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (42): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+34 more)

### Community 76 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (42): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+34 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.09
Nodes (42): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+34 more)

### Community 78 - "CommandFailure"
Cohesion: 0.11
Nodes (21): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (53): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+45 more)

### Community 81 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (54): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+46 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (25): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+17 more)

### Community 83 - "display-check.ts"
Cohesion: 0.06
Nodes (76): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+68 more)

### Community 84 - "action-facts.ts"
Cohesion: 0.07
Nodes (48): planningRejection(), rejectedDecision(), ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding (+40 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (64): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+56 more)

### Community 86 - ".getEffect"
Cohesion: 0.04
Nodes (107): settleNotLanded(), rejectStalePromotions(), settleReceiptlessPromotion(), assignableUsers(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake (+99 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 88 - "records.ts"
Cohesion: 0.14
Nodes (31): meetingBrief(), changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview() (+23 more)

### Community 89 - "ref_zod"
Cohesion: 0.09
Nodes (38): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+30 more)

### Community 90 - "shared.ts"
Cohesion: 0.06
Nodes (67): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, OwnerSteps (+59 more)

### Community 91 - "coordination-pump.ts"
Cohesion: 0.16
Nodes (23): MergeNotifications, reconcileNoticeConfirmations(), dependencyCompletionKey(), observePrerequisites(), deliverySource(), captureGitHubFailures(), BrainFollowup, reconcileContinuations() (+15 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "recover-it-handoff.ts"
Cohesion: 0.22
Nodes (20): ctoInputIdentityMatches(), ctoInputRecovered(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff() (+12 more)

### Community 94 - "intent.ts"
Cohesion: 0.14
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (87): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+79 more)

### Community 96 - "own-work.ts"
Cohesion: 0.11
Nodes (28): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), MISSING_INTAKE, reconcileMailbox(), unusedMailbox(), dueRetry(), leftToPerson (+20 more)

### Community 97 - "continue-unsealed-qa.ts"
Cohesion: 0.14
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (44): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+36 more)

### Community 100 - "process.ts"
Cohesion: 0.04
Nodes (71): [id, job, ...extra], project, blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+63 more)

### Community 101 - "writer-admission.ts"
Cohesion: 0.21
Nodes (25): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+17 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), failPRInventory() (+46 more)

### Community 103 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (22): writerRefused(), writerSuccessor(), hasSource(), initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+14 more)

### Community 104 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 105 - "return-to-pickup.ts"
Cohesion: 0.09
Nodes (38): commentAuthor(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+30 more)

### Community 106 - "failed-native-archive.ts"
Cohesion: 0.13
Nodes (24): coveredMaintenanceStop(), nativeRecoveryAuthority(), file, project, root, projectById(), readHistoryScope(), applyDisposition() (+16 more)

### Community 107 - "repair-assignment-readback.ts"
Cohesion: 0.35
Nodes (7): assignProducedIssue(), Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), SETTLED, holdsFor()

### Community 108 - "time-scope.ts"
Cohesion: 0.08
Nodes (52): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+44 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 112 - "bot-redo/reconcile.ts"
Cohesion: 0.20
Nodes (23): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), harnessMayMerge(), adoptionFor(), restoreRedos() (+15 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.11
Nodes (14): FeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+6 more)

### Community 114 - "statusField"
Cohesion: 0.11
Nodes (37): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+29 more)

### Community 115 - "unsettledEffects"
Cohesion: 0.16
Nodes (19): BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref(), retryable(), placedAfter() (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (50): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), hasUnsavedOfficeMirror(), currentCitations() (+42 more)

### Community 122 - "authorization.ts"
Cohesion: 0.22
Nodes (20): checkEmployeeTarget(), employeeTargetChanged, permitted(), proposalDigest(), readEmployeeTarget(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock() (+12 more)

### Community 123 - "model-routes.ts"
Cohesion: 0.12
Nodes (21): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+13 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (64): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+56 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+33 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (72): requeueSpentPreflight(), promotionEffects(), reconcileBacklogPromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), pinCourier (+64 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "request.ts"
Cohesion: 0.16
Nodes (22): REBASE, rebaseArgs(), reportStop(), UNAVAILABLE(), waitingDetail(), waitOnBot(), assertRedoRoute(), attempted() (+14 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (38): assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareHistoryTarget(), historyProject(), pinHistory() (+30 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (20): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), unassigned(), BoundedBytes, done() (+12 more)

### Community 132 - "index.ts"
Cohesion: 0.03
Nodes (99): [cmd,...rawArgs], runningRevision(), runningRevision(), featureRoute(), AppTrialCommandIO, planningOwner(), resumeSwitch(), close() (+91 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "retire-bot-closed-pr.ts"
Cohesion: 0.19
Nodes (21): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+13 more)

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
Cohesion: 0.06
Nodes (40): maintenancePolicies(), HISTORICAL_ASSIGNEE, captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 139 - "GitHubDelivery"
Cohesion: 0.11
Nodes (14): GitHubDelivery, Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash() (+6 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "Store"
Cohesion: 0.04
Nodes (81): ConversationRetry, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), RepairWaitEntry, acceptedCompletionResolution() (+73 more)

### Community 142 - "workflow-log/assignment.ts"
Cohesion: 0.17
Nodes (17): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions() (+9 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 144 - "timed-statements.ts"
Cohesion: 0.15
Nodes (15): timedStep(), StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN (+7 more)

### Community 145 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.08
Nodes (22): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+14 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (31): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+23 more)

### Community 149 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 150 - "stopped-card/schedule.ts"
Cohesion: 0.19
Nodes (18): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+10 more)

### Community 151 - "Execute"
Cohesion: 0.24
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), Execute, MarkerCheckInput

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
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (28): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+20 more)

### Community 158 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (19): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+11 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (30): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+22 more)

### Community 161 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.07
Nodes (53): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+45 more)

### Community 163 - "run-accounting.ts"
Cohesion: 0.06
Nodes (50): BoundedRead, backfillClaudeCost(), CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES, CacheWriteDuration, CODEX_ROWS (+42 more)

### Community 165 - "retry-entry.ts"
Cohesion: 0.28
Nodes (15): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+7 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (103): currentBoundWorker(), readBoundRecovery(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+95 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 172 - "quota/reconcile.ts"
Cohesion: 0.26
Nodes (14): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+6 more)

### Community 173 - "evidence-artifacts.ts"
Cohesion: 0.33
Nodes (10): evidenceDirectory(), readEvidence(), storeEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+2 more)

### Community 174 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (18): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+10 more)

### Community 175 - "retire-backlogged.ts"
Cohesion: 0.22
Nodes (12): initialBacklog(), initialManualStart(), NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+4 more)

### Community 176 - "scoped-reads.ts"
Cohesion: 0.21
Nodes (11): PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure() (+3 more)

### Community 177 - "outbox.ts"
Cohesion: 0.05
Nodes (68): capabilityBlockedReviews(), latestReviews(), currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+60 more)

### Community 178 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 179 - "accounted-write.ts"
Cohesion: 0.27
Nodes (11): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox() (+3 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.15
Nodes (25): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+17 more)

### Community 181 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 182 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 183 - "deployment-fence.ts"
Cohesion: 0.24
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 184 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "ref_node_path"
Cohesion: 0.04
Nodes (89): outputs, cleanupDeliveryScratch(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+81 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (28): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+20 more)

### Community 188 - "write-credential-scope.ts"
Cohesion: 0.17
Nodes (18): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+10 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "project-bindings.ts"
Cohesion: 0.06
Nodes (60): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs() (+52 more)

### Community 192 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-sandbox.ts"
Cohesion: 0.35
Nodes (9): assertionReport(), regression(), verifyCandidate(), ancestors(), candidateCheck(), literal(), testArgs(), Tool (+1 more)

### Community 195 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 196 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "automation-authority.ts"
Cohesion: 0.39
Nodes (5): approveMerge(), AdoptionBinding, assertAutomationAuthority(), assertHarnessMayMerge(), HUMAN_MERGE

### Community 199 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 200 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 201 - "project-graphql.ts"
Cohesion: 0.06
Nodes (63): hasLaneEffect(), readBackLegacyLane(), Route, CARD_STATUS_QUERY, cardFieldValuesFrom(), cardStatusFrom(), Execute, IncompleteCardStatusRead (+55 more)

### Community 202 - "bounded-diagnostics.ts"
Cohesion: 0.33
Nodes (6): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 203 - "protect-original.ts"
Cohesion: 0.33
Nodes (5): pendingCoveredBinding(), recognized, live(), retirementHold(), settledWrites()

### Community 204 - "write-boundary.ts"
Cohesion: 0.08
Nodes (41): GitHubOperations, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, githubIdentity() (+33 more)

### Community 206 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "upstream-window.ts"
Cohesion: 0.40
Nodes (4): CheckResult, commit, comparison, sha

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `github-delivery.ts`, `decide-review.ts`, `digest`, `resume-control.ts`, `activeEffectId`, `publish-pr.ts`, `run-retrospective.ts`, `park-writes.ts`, `TicketJob`, `record-trigger.ts`, `knowledge.ts`, `observed.ts`, `decide-review.ts`, `holdReason`, `repair-activation.ts`, `remove-candidate.ts`, `follow-operations.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `http/commands.ts`, `github/issue-publication.ts`, `trial-proof.ts`, `sanitize`, `file-lesson-issue.ts`, `ref_node_crypto`, `engine.ts`, `worker-result.ts`, `offices.ts`, `incidents.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `initiative.ts`, `stopped-record.ts`, `requireProof`, `local-config.ts`, `retired-checkout.ts`, `currentAssignment`, `enrollment-gate.ts`, `knowledge/routes.ts`, `scheduled-work.ts`, `indeterminate`, `lesson-selection.ts`, `classify-marked-commits.ts`, `deploy-command.ts`, `OfficeProject`, `tracking-issue.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `OfficeScene.tsx`, `queue-repairs.ts`, `.emit`, `Offices`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `delivery-retry.ts`, `identity-runtime.ts`, `CommandFailure`, `marker-correction.ts`, `incidents/routes.ts`, `action-facts.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `records.ts`, `ref_zod`, `shared.ts`, `coordination-pump.ts`, `scheduler.ts`, `recover-it-handoff.ts`, `intent.ts`, `accessibility-sources.ts`, `own-work.ts`, `continue-unsealed-qa.ts`, `process.ts`, `writer-admission.ts`, `pr-observation-graphql.ts`, `admit-improvement.ts`, `return-to-pickup.ts`, `failed-native-archive.ts`, `repair-assignment-readback.ts`, `time-scope.ts`, `jira-time.ts`, `bot-redo/reconcile.ts`, `JiraIssuePublisher`, `statusField`, `unsettledEffects`, `session-bridge.ts`, `daily-cto.ts`, `authorization.ts`, `judge-resumes.ts`, `assignment-poll.ts`, `request.ts`, `covered-alert/observe.ts`, `owned-artifact.ts`, `index.ts`, `retire-bot-closed-pr.ts`, `maintenance/maintenance.ts`, `GitHubDelivery`, `workflow-log/assignment.ts`, `source-review-boundary.ts`, `it-specialist.ts`, `owner-merged-stopped.ts`, `stopped-card/schedule.ts`, `Execute`, `recover-source-scan.ts`, `accept-retrospective.ts`, `state-parts.ts`, `readiness/failed-check-diagnosis.ts`, `HistoryRefusal`, `run-accounting.ts`, `SessionBridge`, `retry-entry.ts`, `inspect.ts`, `poll-timings.ts`, `accept-stage-result.ts`, `quota/reconcile.ts`, `evidence-artifacts.ts`, `rate-limit-samples.ts`, `retire-backlogged.ts`, `scoped-reads.ts`, `outbox.ts`, `accounted-write.ts`, `restart-writer.ts`, `ref_node_path`, `cost-ledger.ts`, `write-credential-scope.ts`, `project-bindings.ts`, `source-comparison-packet.ts`, `automation-authority.ts`, `project-graphql.ts`, `protect-original.ts`, `write-boundary.ts`, `QuestionNotifications`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `transport.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1402116402116402 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github-delivery.ts`, `resume-control.ts`, `activeEffectId`, `publish-pr.ts`, `follow-deploy.ts`, `observed.ts`, `holdReason`, `repair-activation.ts`, `remove-candidate.ts`, `follow-operations.ts`, `http/commands.ts`, `github/issue-publication.ts`, `file-lesson-issue.ts`, `ref_node_crypto`, `engine.ts`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `initiative.ts`, `requireProof`, `retired-checkout.ts`, `source-scan-archive.ts`, `knowledge/routes.ts`, `indeterminate`, `repair-session.ts`, `deploy-command.ts`, `OfficeProject`, `worker-runtime.ts`, `deploy.ts`, `queue-repairs.ts`, `.emit`, `command.ts`, `hours-history.ts`, `identity-runtime.ts`, `call-scope.ts`, `CommandFailure`, `marker-correction.ts`, `incidents/routes.ts`, `display-check.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `ref_zod`, `coordination-pump.ts`, `scheduler.ts`, `intent.ts`, `accessibility-sources.ts`, `continue-unsealed-qa.ts`, `admit-improvement.ts`, `failed-native-archive.ts`, `repair-assignment-readback.ts`, `jira-time.ts`, `JiraIssuePublisher`, `statusField`, `unsettledEffects`, `session-bridge.ts`, `daily-cto.ts`, `authorization.ts`, `assignment-poll.ts`, `request.ts`, `index.ts`, `maintenance/maintenance.ts`, `GitHubDelivery`, `Store`, `repair-tip.ts`, `recover-source-scan.ts`, `SessionBridge`, `poll-timings.ts`, `accept-stage-result.ts`, `retire-backlogged.ts`, `restart-writer.ts`, `wiki-check.ts`, `ref_node_path`, `cost-ledger.ts`, `write-credential-scope.ts`, `project-bindings.ts`, `candidate-sandbox.ts`, `project-graphql.ts`, `write-boundary.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Outbox.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0990990990990991 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `GitHubDelivery` to `audit.ts`, `transport.ts`, `covered-alert/observe.ts`, `github-delivery.ts`, `decide-review.ts`, `digest`, `retire-bot-closed-pr.ts`, `activeEffectId`, `request.ts`, `publish-pr.ts`, `index.ts`, `park-writes.ts`, `TicketJob`, `workflow-log/assignment.ts`, `holdReason`, `owner-merged-stopped.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `http/commands.ts`, `readiness/failed-check-diagnosis.ts`, `ref_node_crypto`, `HistoryRefusal`, `engine.ts`, `retry-entry.ts`, `accept-stage-result.ts`, `quota/reconcile.ts`, `retire-backlogged.ts`, `local-config.ts`, `retired-checkout.ts`, `currentAssignment`, `accounted-write.ts`, `restart-writer.ts`, `indeterminate`, `ref_node_path`, `tracking-issue.ts`, `queue-repairs.ts`, `automation-authority.ts`, `project-graphql.ts`, `marker-correction.ts`, `coordination-pump.ts`, `recovery-read-scope.ts`, `writer-admission.ts`, `bot-redo/reconcile.ts`, `statusField`, `assignment-poll.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04259259259259259 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.054974388572253084 - nodes in this community are weakly interconnected._