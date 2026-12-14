# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1962 files · ~890,765 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10951 nodes · 51382 edges · 205 communities (196 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1548 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b3492161`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- transport.ts
- Outbox.tsx
- github-delivery.ts
- officeTime
- technical-review/assignment.ts
- digest
- redact-evidence.ts
- shared.ts
- index.tsx
- publish-pr.ts
- run-retrospective.ts
- assertDeliveryMayMutate
- ref_zod
- time-readback.ts
- App.tsx
- retrospective-subject.ts
- weekly-rollup.ts
- checkedProjectKey
- decide-review.ts
- digest
- MapView.tsx
- repair-activation.ts
- Store
- display-check.ts
- linked-pickup.ts
- observe-github-merges.ts
- InspectorContent.tsx
- coordination-pump.ts
- EffectIntent
- reconcileGitHubWrite
- conversations/conversations.ts
- knowledge.ts
- read-inventory.ts
- failed-native-archive.ts
- .emit
- engine.ts
- observed.ts
- office-config.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- investigations/ledger.ts
- service-health.ts
- sanitize
- stopped-record.ts
- credential-spans.ts
- requireProof
- projects.ts
- retire-backlogged.ts
- report-evidence.ts
- enrollment-gate.ts
- SourceScanArchive
- TimeBook.tsx
- brain/reader.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- json-layers.ts
- indeterminate
- lesson-selection.ts
- classify-marked-commits.ts
- repair-session.ts
- command-registry.ts
- projectPolicy
- assignment-poll.ts
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- AssignmentKnowledge.tsx
- jira-stage.ts
- features.ts
- offices.ts
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- currentAssignment
- brain-maintenance.ts
- metered-runner.ts
- release-marker-check.ts
- refresh-issue-state.cjs
- marker-correction.ts
- incidents/routes.ts
- run-accounting.ts
- display-recheck.ts
- action-facts.ts
- producer.ts
- .save
- pre-tool-vendor-readback.ts
- goal-reviews.ts
- recover-native.ts
- source-review-evidence.ts
- cto-collector.ts
- scheduler.ts
- outbox.ts
- accessibility-sources.ts
- source-review-evidence.ts
- own-work.ts
- continue-ownership-read.ts
- state-parts.ts
- recovery-read-scope.ts
- Ticket
- observe-metadata-patch.ts
- pr-observation-graphql.ts
- replay.ts
- work.ts
- sign-in-unpark.ts
- http/commands.ts
- tracking-issue.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- vendor-issue.ts
- JiraIssuePublisher
- lesson-issue-ready.ts
- vendor-issue-operator.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- provider-observation.ts
- followRepair
- publish-refresh.cjs
- judge-resumes.ts
- QuestionStepper.tsx
- pilot-delivery.ts
- audit.ts
- request.ts
- prewriter.ts
- owned-artifact.ts
- index.ts
- release-marker-policy.ts
- office-qa-handoff.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- GitHubOperations
- archive-plan.cjs
- security.ts
- follow-production.ts
- source-review-boundary.ts
- maintenance/source-recheck.ts
- bare-value.ts
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- owner-merged-stopped.ts
- RepairAction
- Execute
- repair-tip.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- advance-recovery.ts
- incident-command.ts
- continueAccessOnlyPlan
- readiness/failed-check-diagnosis.ts
- reuse-quality.mjs
- HistoryRefusal
- telemetry.ts
- SessionBridge
- pushHookChain
- reconcile-merges.cjs
- poll-timings.ts
- accept-stage-result.ts
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- ticket-evidence.ts
- RateLimitSamples
- telemetry/report.ts
- MaintenanceRun
- restart-writer.ts
- call-ledger.ts
- bareSpans
- DeploymentFence
- validate_pr_body.cjs
- store.ts
- cost-ledger.ts
- ref_node_os
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- project-bindings.ts
- checkout-status.ts
- serve-graph.cjs
- restoreInPlace
- highestStableAtLeast
- compare-handoffs.ts
- github.ts
- write-boundary.ts
- unit-test-scope.mjs
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- Conversation.tsx
- api-routes.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 765 edges
2. `TicketJob` - 420 edges
3. `digest()` - 348 edges
4. `command()` - 236 edges
5. `GitHubDelivery` - 221 edges
6. `holdReason()` - 197 edges
7. `currentAssignment()` - 174 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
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

## Communities (205 total, 9 thin omitted)

### Community 0 - "transport.ts"
Cohesion: 0.06
Nodes (51): Original, Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh (+43 more)

### Community 1 - "Outbox.tsx"
Cohesion: 0.08
Nodes (41): checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+33 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (163): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), scratchInstructions(), removeAdoptedClone(), AlertContext, BOARD_RULE, conflictRefreshInstruction() (+155 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (91): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), clockOptions, day, Instant (+83 more)

### Community 4 - "technical-review/assignment.ts"
Cohesion: 0.08
Nodes (48): byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes(), verifyReviewBytes(), artifactSchema, commitSchema (+40 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (109): namedRepairIds(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding (+101 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.12
Nodes (19): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactUnquoted(), JudgeResumesInput, ResumeArrivalsInput, absent(), NEVER_ENABLED (+11 more)

### Community 7 - "shared.ts"
Cohesion: 0.03
Nodes (216): resumeBasePreflightBoard(), recheckBasePreflight(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+208 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (87): FeatureRound, authors, FeatureConversation(), LinkedFeatures(), QuestionRound(), EmployeeJournal(), MemoryRow(), activity (+79 more)

### Community 9 - "publish-pr.ts"
Cohesion: 0.07
Nodes (56): installDependencies(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessControl, withHarnessWork(), retryRead() (+48 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (112): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+104 more)

### Community 11 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (98): assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+90 more)

### Community 12 - "ref_zod"
Cohesion: 0.03
Nodes (172): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), releaseIdentity(), runtimeRevision(), activatedFollow() (+164 more)

### Community 13 - "time-readback.ts"
Cohesion: 0.11
Nodes (25): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+17 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (61): createConversationDrafts(), SendMessage, BrainDrawer(), releaseSoundEvents, themeColor, App(), BrainWorkspace, CONNECTION (+53 more)

### Community 15 - "retrospective-subject.ts"
Cohesion: 0.11
Nodes (24): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+16 more)

### Community 16 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (31): learningMetrics(), learningSignals(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT, Kind, RetrospectiveResult (+23 more)

### Community 17 - "checkedProjectKey"
Cohesion: 0.09
Nodes (58): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+50 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (93): JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+85 more)

### Community 19 - "digest"
Cohesion: 0.03
Nodes (229): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+221 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (77): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+69 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (83): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+75 more)

### Community 22 - "Store"
Cohesion: 0.03
Nodes (78): ConversationRetry, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+70 more)

### Community 23 - "display-check.ts"
Cohesion: 0.04
Nodes (128): actionFacts(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED (+120 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (89): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+81 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "InspectorContent.tsx"
Cohesion: 0.10
Nodes (49): FeatureList(), FeatureOverview(), FeatureWorkspace(), phases, reportHistory(), ServiceHealthPanel(), blank(), goalInput (+41 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.05
Nodes (79): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+71 more)

### Community 28 - "EffectIntent"
Cohesion: 0.13
Nodes (16): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+8 more)

### Community 29 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (48): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), keychainKeySource(), fetchTransport(), canonicalDigest() (+40 more)

### Community 30 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (45): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+37 more)

### Community 31 - "knowledge.ts"
Cohesion: 0.06
Nodes (80): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+72 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 33 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (35): nativeRecoveryAuthority(), applyDisposition(), historicalRecordDigest(), records(), retireIncompleteHistory(), checkFailedNative(), completedClaim(), FailedNativeOwnership (+27 more)

### Community 34 - ".emit"
Cohesion: 0.10
Nodes (72): reconcileConversation(), DeliveryAuthorityInput, retryCaseLaneReadback(), enqueueCaseReadback(), canonical(), assessResumes(), Standing, checkpointEligibility() (+64 more)

### Community 35 - "engine.ts"
Cohesion: 0.08
Nodes (12): noQuotaHold, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+4 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (60): assignmentKnowledge(), assignmentQuery(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey (+52 more)

### Community 37 - "office-config.ts"
Cohesion: 0.22
Nodes (12): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, OfficeConfigInputs, officeConfigRoute(), officeConfigSummary() (+4 more)

### Community 38 - "incidents.ts"
Cohesion: 0.07
Nodes (62): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+54 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (67): privateInventory(), systemClock, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+59 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (74): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+66 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (70): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+62 more)

### Community 42 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (36): projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), diagnosticSnapshot() (+28 more)

### Community 43 - "service-health.ts"
Cohesion: 0.08
Nodes (34): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+26 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (84): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+76 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+54 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (80): operatorRollbackCredential(), assertPushCredential(), currentWriteCredential(), withWriteCredential(), OFFICE_REPOSITORY, Publication, publishApproved(), branchChecklist() (+72 more)

### Community 48 - "projects.ts"
Cohesion: 0.06
Nodes (64): assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+56 more)

### Community 49 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (34): requeueSpentPreflight(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+26 more)

### Community 50 - "report-evidence.ts"
Cohesion: 0.12
Nodes (27): originalCase(), refusal, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+19 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (49): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), createFeature(), assessmentSignal() (+41 more)

### Community 52 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 53 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (32): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+24 more)

### Community 54 - "brain/reader.ts"
Cohesion: 0.08
Nodes (27): knowledgeActivity(), AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary (+19 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved() (+37 more)

### Community 57 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 58 - "indeterminate"
Cohesion: 0.17
Nodes (34): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), fetchMissingTips() (+26 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (48): guidanceExcerpt(), digest(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), lessonRank(), priority() (+40 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (44): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession(), RepairSessionInput (+36 more)

### Community 62 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 63 - "projectPolicy"
Cohesion: 0.10
Nodes (34): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+26 more)

### Community 64 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (84): noticeState(), queueMergeNotice(), readBackOrThrow(), BACKLOG_PROMOTION, rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+76 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (100): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+92 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (79): candidateWorkspaceEnvironment(), PICKUP_CHAT, PickupSchema, suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), DATA (+71 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+57 more)

### Community 68 - "AssignmentKnowledge.tsx"
Cohesion: 0.12
Nodes (22): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+14 more)

### Community 69 - "jira-stage.ts"
Cohesion: 0.05
Nodes (66): intakeMembership(), movedHeadNote(), jiraReadbackPrompt(), jiraTransitionPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+58 more)

### Community 70 - "features.ts"
Cohesion: 0.04
Nodes (113): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+105 more)

### Community 71 - "offices.ts"
Cohesion: 0.07
Nodes (19): QuestionNotifications, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), knowledgeEntries(), knowledgeOfficeState() (+11 more)

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.04
Nodes (96): planningOwner(), displayEnabled(), Loaded, parseUniqueJson(), selectedDisplay(), stat(), ObservedIncident, Owners (+88 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (28): ticketNumber(), HoursActions, correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted() (+20 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 75 - "currentAssignment"
Cohesion: 0.04
Nodes (146): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+138 more)

### Community 76 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (20): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+12 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.08
Nodes (44): failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), boundGitHubRunner() (+36 more)

### Community 78 - "release-marker-check.ts"
Cohesion: 0.14
Nodes (25): readQuotaCandidate(), Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+17 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (48): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+40 more)

### Community 81 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (43): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+35 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.08
Nodes (45): BoundedRead, EvidenceOutcome, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout (+37 more)

### Community 83 - "display-recheck.ts"
Cohesion: 0.07
Nodes (60): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+52 more)

### Community 84 - "action-facts.ts"
Cohesion: 0.14
Nodes (18): ActionFact, ActionFactSchema, ActionStores, currentContract(), Finding, finding(), readback, Source (+10 more)

### Community 85 - "producer.ts"
Cohesion: 0.11
Nodes (27): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+19 more)

### Community 86 - ".save"
Cohesion: 0.07
Nodes (68): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+60 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 88 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+15 more)

### Community 89 - "recover-native.ts"
Cohesion: 0.06
Nodes (44): project, [projectId, jobId, ...extra], [id, job, ...extra], project, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+36 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (33): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+25 more)

### Community 91 - "cto-collector.ts"
Cohesion: 0.25
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 93 - "outbox.ts"
Cohesion: 0.09
Nodes (35): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+27 more)

### Community 94 - "accessibility-sources.ts"
Cohesion: 0.17
Nodes (24): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding (+16 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (74): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+66 more)

### Community 96 - "own-work.ts"
Cohesion: 0.12
Nodes (27): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+19 more)

### Community 97 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (18): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+10 more)

### Community 98 - "state-parts.ts"
Cohesion: 0.06
Nodes (54): redactedText(), absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE (+46 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (49): openPullInventory(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, CallCounts, currentGitHubProject(), currentGitHubSource() (+41 more)

### Community 100 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 101 - "observe-metadata-patch.ts"
Cohesion: 0.18
Nodes (17): botEditor(), comparePatchHistory(), errorDetail(), matchingField(), observedResponse(), ReadSource, refField(), editQualification() (+9 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+45 more)

### Community 103 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 104 - "work.ts"
Cohesion: 0.10
Nodes (26): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+18 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (21): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 106 - "http/commands.ts"
Cohesion: 0.13
Nodes (25): configureNotices(), recoverCTOInput(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), decideImplementation(), declineLessonIssue(), reactivateLesson() (+17 more)

### Community 107 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (61): coveredIssueReadback(), closure(), comment(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+53 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (42): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+34 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "vendor-issue.ts"
Cohesion: 0.20
Nodes (17): closingPull(), unrelatedStoppedNightly(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup(), Step, normalized() (+9 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 114 - "lesson-issue-ready.ts"
Cohesion: 0.25
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 115 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.09
Nodes (25): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+17 more)

### Community 122 - "provider-observation.ts"
Cohesion: 0.12
Nodes (29): az(), correlatedBuild(), nativeRead(), alreadyObserved(), observeWikiRepair(), Azure, azurePipelines(), outcome() (+21 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (58): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+50 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 127 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (58): deliveryIntakeBlocker(), savePickup(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+50 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 129 - "request.ts"
Cohesion: 0.09
Nodes (64): maintenanceCandidate(), accountedWrite(), publishedHead(), sha(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+56 more)

### Community 130 - "prewriter.ts"
Cohesion: 0.17
Nodes (25): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+17 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (64): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution() (+56 more)

### Community 132 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+18 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+29 more)

### Community 139 - "GitHubOperations"
Cohesion: 0.35
Nodes (6): diagnosticProof(), recoverDiscovery(), GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "security.ts"
Cohesion: 0.08
Nodes (34): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+26 more)

### Community 142 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): partName(), readComparisonPacket(), priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory (+9 more)

### Community 144 - "maintenance/source-recheck.ts"
Cohesion: 0.31
Nodes (8): eligibleSourceStop(), recoverSourceScan(), origin, receipt, recheckProof(), sourceStop(), accessibilitySources(), SourceRecheck

### Community 145 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.10
Nodes (30): serviceAppPrincipals, observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno() (+22 more)

### Community 149 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 150 - "RepairAction"
Cohesion: 0.26
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 151 - "Execute"
Cohesion: 0.31
Nodes (4): boundedOutput(), HistoryBudget, moveBranch(), Execute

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
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 157 - "advance-recovery.ts"
Cohesion: 0.17
Nodes (20): planningRejection(), sourceScanBusy(), actions, advanceRecovery(), Commit, RecoveryActions, planningCases(), planningHold() (+12 more)

### Community 158 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 159 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.09
Nodes (44): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+36 more)

### Community 161 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 162 - "HistoryRefusal"
Cohesion: 0.09
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+37 more)

### Community 163 - "telemetry.ts"
Cohesion: 0.09
Nodes (29): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+21 more)

### Community 165 - "pushHookChain"
Cohesion: 0.80
Nodes (5): digest(), file(), pushHookChain(), inspect(), unresolved()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (121): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+113 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.21
Nodes (15): followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers(), date() (+7 more)

### Community 173 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (36): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+28 more)

### Community 174 - "RateLimitSamples"
Cohesion: 0.12
Nodes (7): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, QuotaGovernor, of(), RateLimitSamples

### Community 175 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 177 - "MaintenanceRun"
Cohesion: 0.08
Nodes (44): currentOutbox(), BacklogPromotionAction, WriterReads, deliveryRetryDecisions(), CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+36 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.11
Nodes (36): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+28 more)

### Community 181 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 182 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "store.ts"
Cohesion: 0.03
Nodes (133): outputs, quotaOriginal(), sameQuotaOriginal(), ReleasedBy, cleanupDeliveryScratch(), actionInventory(), NativeAction, passiveEvents (+125 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (37): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+29 more)

### Community 188 - "ref_node_os"
Cohesion: 0.05
Nodes (53): file, folder, logs, root, qualify(), pushArguments(), Event, exactCommand() (+45 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "project-bindings.ts"
Cohesion: 0.08
Nodes (44): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+36 more)

### Community 192 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 200 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 201 - "github.ts"
Cohesion: 0.09
Nodes (30): boardReadFailure(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+22 more)

### Community 204 - "write-boundary.ts"
Cohesion: 0.05
Nodes (64): Write, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppOnly (+56 more)

### Community 206 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 217 - "Conversation.tsx"
Cohesion: 0.07
Nodes (53): Conversation(), ConversationDraft, handoffStatusLabel, lessonDecisionState(), OutboxLessonDecision(), slackMessageStatus(), SlackDeliveryCard(), followUp() (+45 more)

### Community 218 - "api-routes.ts"
Cohesion: 0.11
Nodes (32): Link, linkFeature(), featureRoute(), respond(), implementationContinuationRoute(), knowledgeActivityPage(), committedNotePage(), assignmentLookups (+24 more)

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `transport.ts`, `github-delivery.ts`, `technical-review/assignment.ts`, `digest`, `redact-evidence.ts`, `shared.ts`, `publish-pr.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `ref_zod`, `time-readback.ts`, `retrospective-subject.ts`, `weekly-rollup.ts`, `checkedProjectKey`, `decide-review.ts`, `digest`, `repair-activation.ts`, `display-check.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `coordination-pump.ts`, `EffectIntent`, `reconcileGitHubWrite`, `conversations/conversations.ts`, `knowledge.ts`, `failed-native-archive.ts`, `.emit`, `engine.ts`, `observed.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `investigations/ledger.ts`, `service-health.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `retire-backlogged.ts`, `report-evidence.ts`, `enrollment-gate.ts`, `brain/reader.ts`, `scheduled-work.ts`, `lesson-selection.ts`, `classify-marked-commits.ts`, `projectPolicy`, `assignment-poll.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `jira-stage.ts`, `features.ts`, `offices.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `currentAssignment`, `brain-maintenance.ts`, `release-marker-check.ts`, `marker-correction.ts`, `incidents/routes.ts`, `run-accounting.ts`, `display-recheck.ts`, `action-facts.ts`, `.save`, `pre-tool-vendor-readback.ts`, `goal-reviews.ts`, `recover-native.ts`, `scheduler.ts`, `outbox.ts`, `accessibility-sources.ts`, `source-review-evidence.ts`, `own-work.ts`, `continue-ownership-read.ts`, `state-parts.ts`, `Ticket`, `observe-metadata-patch.ts`, `pr-observation-graphql.ts`, `sign-in-unpark.ts`, `tracking-issue.ts`, `time-scope.ts`, `jira-time.ts`, `vendor-issue.ts`, `JiraIssuePublisher`, `lesson-issue-ready.ts`, `session-bridge.ts`, `daily-cto.ts`, `provider-observation.ts`, `judge-resumes.ts`, `pilot-delivery.ts`, `audit.ts`, `request.ts`, `prewriter.ts`, `owned-artifact.ts`, `maintenance/maintenance.ts`, `security.ts`, `follow-production.ts`, `source-review-boundary.ts`, `it-specialist.ts`, `owner-merged-stopped.ts`, `advance-recovery.ts`, `HistoryRefusal`, `SessionBridge`, `accept-stage-result.ts`, `ticket-evidence.ts`, `MaintenanceRun`, `restart-writer.ts`, `store.ts`, `cost-ledger.ts`, `ref_node_os`, `project-bindings.ts`, `github.ts`, `write-boundary.ts`, `api-routes.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `transport.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.057971014492753624 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `request.ts`, `github-delivery.ts`, `owned-artifact.ts`, `index.ts`, `shared.ts`, `publish-pr.ts`, `maintenance/maintenance.ts`, `ref_zod`, `time-readback.ts`, `checkedProjectKey`, `digest`, `display-check.ts`, `repair-tip.ts`, `coordination-pump.ts`, `EffectIntent`, `reconcileGitHubWrite`, `knowledge.ts`, `failed-native-archive.ts`, `engine.ts`, `agents.ts`, `ticket-stage-runner.ts`, `accept-stage-result.ts`, `service-health.ts`, `sanitize`, `ticket-evidence.ts`, `requireProof`, `retire-backlogged.ts`, `restart-writer.ts`, `SourceScanArchive`, `brain/reader.ts`, `store.ts`, `indeterminate`, `ref_node_os`, `repair-session.ts`, `cost-ledger.ts`, `project-bindings.ts`, `projectPolicy`, `command-registry.ts`, `worker-runtime.ts`, `features.ts`, `github.ts`, `hours-history.ts`, `currentAssignment`, `write-boundary.ts`, `brain-maintenance.ts`, `metered-runner.ts`, `marker-correction.ts`, `incidents/routes.ts`, `display-recheck.ts`, `producer.ts`, `.save`, `pre-tool-vendor-readback.ts`, `recover-native.ts`, `api-routes.ts`, `accessibility-sources.ts`, `source-review-evidence.ts`, `continue-ownership-read.ts`, `Ticket`, `http/commands.ts`, `tracking-issue.ts`, `jira-time.ts`, `vendor-issue.ts`, `JiraIssuePublisher`, `lesson-issue-ready.ts`, `session-bridge.ts`, `daily-cto.ts`, `provider-observation.ts`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Outbox.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07542087542087542 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `audit.ts`, `request.ts`, `prewriter.ts`, `owned-artifact.ts`, `github-delivery.ts`, `digest`, `transport.ts`, `technical-review/assignment.ts`, `officeTime`, `publish-pr.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `App.tsx`, `retrospective-subject.ts`, `it-specialist.ts`, `digest`, `decide-review.ts`, `owner-merged-stopped.ts`, `Store`, `linked-pickup.ts`, `observe-github-merges.ts`, `coordination-pump.ts`, `readiness/failed-check-diagnosis.ts`, `HistoryRefusal`, `.emit`, `observed.ts`, `accept-stage-result.ts`, `sanitize`, `stopped-record.ts`, `retire-backlogged.ts`, `report-evidence.ts`, `enrollment-gate.ts`, `restart-writer.ts`, `MaintenanceRun`, `brain/reader.ts`, `scheduled-work.ts`, `store.ts`, `indeterminate`, `ref_node_os`, `assignment-poll.ts`, `trial-pr-edit.ts`, `worker-runtime.ts`, `features.ts`, `currentAssignment`, `release-marker-check.ts`, `marker-correction.ts`, `cto-collector.ts`, `scheduler.ts`, `outbox.ts`, `recovery-read-scope.ts`, `sign-in-unpark.ts`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.026877614111656664 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06212121212121212 - nodes in this community are weakly interconnected._