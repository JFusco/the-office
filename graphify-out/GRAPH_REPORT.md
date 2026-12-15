# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1974 files · ~897,861 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11033 nodes · 51814 edges · 221 communities (213 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1566 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0633e89c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- Role
- github-delivery.ts
- officeTime
- decide-review.ts
- hasUncertainEffects
- redact-evidence.ts
- board-preflight.ts
- OfficeSnapshot
- publish-pr.ts
- run-retrospective.ts
- assertDeliveryMayMutate
- follow-deploy.ts
- holdReason
- App.tsx
- accept-stage-result.ts
- conversations/conversations.ts
- observed.ts
- decide-review.ts
- ref_node_path
- MapView.tsx
- repair-activation.ts
- remove-candidate.ts
- command
- linked-pickup.ts
- observe-github-merges.ts
- pr-observation-shape.ts
- http/commands.ts
- vendor-issue.ts
- provider-observation.ts
- outbox.ts
- admit-improvement.ts
- read-inventory.ts
- failed-native-files.ts
- resume-arrivals.ts
- engine.ts
- knowledge.ts
- process.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- qa/assignment.ts
- service-health.ts
- sanitize
- stopped-record.ts
- credential-spans.ts
- requireProof
- projects.ts
- action-facts.ts
- GitHubDelivery
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- enrollment-gate.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- original-git.ts
- lesson-selection.ts
- classify-marked-commits.ts
- repair-selection.ts
- deploy.ts
- projectPolicy
- EffectIntent
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- controller-runtime.ts
- constellation-runtime.ts
- authorize.ts
- offices.ts
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- delivery-retry.ts
- trial-proof.ts
- quota-governor.ts
- deploy-plan.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- quota-writer-attribution.ts
- judge-resumes.ts
- ref_zod
- cms-handoff/capture.ts
- .emit
- pre-tool-vendor-readback.ts
- call-scope.ts
- recover-native.ts
- ITDeskBlockers.tsx
- coordination-pump.ts
- scheduler.ts
- ref_node_crypto
- digest
- accessibility-sources.ts
- jira-stage.ts
- accept-retrospective.ts
- store-fingerprint.ts
- recovery-read-scope.ts
- ticket-evidence.ts
- digest
- pr-observation-graphql.ts
- investigation/wake.ts
- work.ts
- sign-in-unpark.ts
- failed-native-archive.ts
- GitHubOperations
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
- daily-cto.ts
- write-boundary.ts
- control-store.ts
- publish-refresh.cjs
- observe-metadata-patch.ts
- features.ts
- assignment-poll.ts
- audit.ts
- Conversation.tsx
- covered-alert/observe.ts
- owned-artifact.ts
- index.ts
- release-marker-policy.ts
- history-budget.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- workKey
- archive-plan.cjs
- investigations/ledger.ts
- transport.ts
- run-cost.ts
- timed-statements.ts
- owner-merged-stopped.ts
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- Coordinator
- Ticket
- plan-handoff.ts
- time-readback.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- conversations/slack.ts
- security.ts
- readiness/failed-check-diagnosis.ts
- unit-test-scope.mjs
- HistoryRefusal
- run-accounting.ts
- bot-redo/ledger.ts
- store/effects.ts
- reconcile-merges.cjs
- launch-profile.ts
- pnpm-age-violation.ts
- poll-timings.ts
- shared.ts
- on-merge-sync.cjs
- unsent-time.ts
- telemetry/report.ts
- recover-it-handoff.ts
- useLiveTiming.ts
- publisher-wait.ts
- goal-reviews.ts
- record-push.ts
- jira-azure/workflow.ts
- restart-writer.ts
- interrupted-work-recovery.ts
- failed-check-execution.ts
- DeploymentFence
- own-work.ts
- validate_pr_body.cjs
- defaultPickupStatus
- cost-ledger.ts
- candidate-workspace.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- repair-routes.ts
- repair-session.ts
- serve-graph.cjs
- candidate-sandbox.ts
- proof-comment.ts
- command-registry.ts
- bot-redo/reconcile.ts
- recover-source-scan.ts
- call-ledger.ts
- repair-session-receipt.ts
- WorkerRuntime
- session-inventory-worker.ts
- workflow-log/assignment.ts
- identity-runtime.ts
- repair-tip.ts
- metadata-park-words.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- LessonReviewState.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- restoreInPlace
- QAResultsCard.tsx
- compare-handoffs.ts
- install-service.mjs
- validate_wiki_pr_body.cjs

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

## Communities (221 total, 8 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (23): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+15 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (160): queueMergeNotice(), BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), Execute, installDependencies(), major(), removeAdoptedClone() (+152 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (117): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+109 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.06
Nodes (96): scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+88 more)

### Community 5 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (120): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), hasUncertainEffects(), acceptedConflictUpdate(), Binding (+112 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 7 - "board-preflight.ts"
Cohesion: 0.07
Nodes (89): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+81 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (124): knowledgeOutbox(), TeamView, DailyCTOSummary, checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions() (+116 more)

### Community 9 - "publish-pr.ts"
Cohesion: 0.13
Nodes (28): CARD_STATUS_QUERY, retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead() (+20 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (139): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+131 more)

### Community 11 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (93): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+85 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (68): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), binding(), buildRunner(), deployFollow(), Input (+60 more)

### Community 13 - "holdReason"
Cohesion: 0.11
Nodes (41): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+33 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (84): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor, App() (+76 more)

### Community 15 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (79): currentBoundWorker(), readBoundRecovery(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+71 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (56): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+48 more)

### Community 17 - "observed.ts"
Cohesion: 0.05
Nodes (101): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+93 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (89): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+81 more)

### Community 19 - "ref_node_path"
Cohesion: 0.03
Nodes (101): qualify(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+93 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (71): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+63 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (81): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+73 more)

### Community 22 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (26): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+18 more)

### Community 23 - "command"
Cohesion: 0.04
Nodes (113): planningOwner(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory() (+105 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (110): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+102 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "pr-observation-shape.ts"
Cohesion: 0.15
Nodes (23): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+15 more)

### Community 27 - "http/commands.ts"
Cohesion: 0.07
Nodes (44): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+36 more)

### Community 28 - "vendor-issue.ts"
Cohesion: 0.07
Nodes (42): featureById(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), GitHubIssuePublisher (+34 more)

### Community 29 - "provider-observation.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), correlatedBuild(), consecutiveReadOnlyStops(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+26 more)

### Community 30 - "outbox.ts"
Cohesion: 0.06
Nodes (51): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+43 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.08
Nodes (57): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+49 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+49 more)

### Community 33 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (72): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+64 more)

### Community 35 - "engine.ts"
Cohesion: 0.07
Nodes (25): noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), IntakeMatch, text(), applyIntakeObservation(), checkMail() (+17 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.06
Nodes (46): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), clip(), DEMAND_LIMIT, demandFacts(), key() (+38 more)

### Community 37 - "process.ts"
Cohesion: 0.10
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), automaticIntakeWait(), helperTelemetry() (+33 more)

### Community 38 - "incidents.ts"
Cohesion: 0.06
Nodes (67): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+59 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+51 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (70): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+62 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (70): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+62 more)

### Community 42 - "qa/assignment.ts"
Cohesion: 0.17
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+12 more)

### Community 43 - "service-health.ts"
Cohesion: 0.07
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 44 - "sanitize"
Cohesion: 0.08
Nodes (79): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+71 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.05
Nodes (80): writerOutbox(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+72 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (78): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+70 more)

### Community 48 - "projects.ts"
Cohesion: 0.04
Nodes (82): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor (+74 more)

### Community 49 - "action-facts.ts"
Cohesion: 0.07
Nodes (41): Evidence, independentPlan(), planningRejection(), rejectedDecision(), REROUTE_FINDINGS, ActionFact, ActionFactSchema, actionFacts() (+33 more)

### Community 50 - "GitHubDelivery"
Cohesion: 0.07
Nodes (44): readBoundResult(), inspect(), pendingQuotaWriter(), assess(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, retiredStageClaim() (+36 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.13
Nodes (55): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+47 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.15
Nodes (25): CostCompleteness, CostLedgerState, TelemetryReport, TelemetryRow, TelemetrySync, UsageCompleteness, UsageSource, ValuationSource (+17 more)

### Community 54 - "enrollment-gate.ts"
Cohesion: 0.28
Nodes (18): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+10 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (52): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+44 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.09
Nodes (35): Link, linkFeature(), featureRoute(), respond(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext (+27 more)

### Community 58 - "original-git.ts"
Cohesion: 0.13
Nodes (37): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+29 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (65): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+57 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 61 - "repair-selection.ts"
Cohesion: 0.12
Nodes (22): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairSessionInput, RepairRoute, RepairTask, accountIsCurrent() (+14 more)

### Community 62 - "deploy.ts"
Cohesion: 0.06
Nodes (70): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), abandon(), advance(), DeployContext (+62 more)

### Community 63 - "projectPolicy"
Cohesion: 0.09
Nodes (36): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+28 more)

### Community 64 - "EffectIntent"
Cohesion: 0.04
Nodes (112): Execute, maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredIssueReadback(), closure() (+104 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (82): CommentReceipt, PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload (+74 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (30): candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+22 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (22): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, ControllerEffects (+14 more)

### Community 69 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+27 more)

### Community 70 - "authorize.ts"
Cohesion: 0.08
Nodes (50): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+42 more)

### Community 71 - "offices.ts"
Cohesion: 0.06
Nodes (29): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), employeeDecisionCount(), leadershipContext(), expireLessons(), expiring() (+21 more)

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.07
Nodes (57): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Confirmation, DisplayResult, recoveryKey() (+49 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+21 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (64): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), vendorReadbackConversationHistory() (+56 more)

### Community 75 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (49): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+41 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.12
Nodes (40): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+32 more)

### Community 77 - "quota-governor.ts"
Cohesion: 0.08
Nodes (20): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, credentialOptions(), CORE_RESERVE, PROBE_INTERVAL_MS (+12 more)

### Community 78 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (39): Body, DeploymentFenceState, fenceTokenDigest(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, deploy() (+31 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.07
Nodes (71): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+63 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.10
Nodes (36): IntakeView, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+28 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.20
Nodes (14): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (59): citationFault(), dismissalLapse(), invalidateDismissals(), PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option() (+51 more)

### Community 84 - "ref_zod"
Cohesion: 0.03
Nodes (137): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+129 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 86 - ".emit"
Cohesion: 0.09
Nodes (61): enumerateIntakeBoard(), Intake, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential (+53 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (46): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+38 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.10
Nodes (40): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+32 more)

### Community 89 - "recover-native.ts"
Cohesion: 0.09
Nodes (36): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+28 more)

### Community 90 - "ITDeskBlockers.tsx"
Cohesion: 0.20
Nodes (16): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+8 more)

### Community 91 - "coordination-pump.ts"
Cohesion: 0.08
Nodes (56): MergeNotifications, reconcileNoticeConfirmations(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+48 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "ref_node_crypto"
Cohesion: 0.22
Nodes (17): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertEnrollable(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+9 more)

### Community 94 - "digest"
Cohesion: 0.06
Nodes (62): recoverCTOInput(), createdContentSha256(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+54 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (91): previouslyAssigned(), baseline, BaselineClaim, checkSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+83 more)

### Community 96 - "jira-stage.ts"
Cohesion: 0.05
Nodes (73): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), jiraIntakePrompt() (+65 more)

### Community 97 - "accept-retrospective.ts"
Cohesion: 0.07
Nodes (40): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+32 more)

### Community 98 - "store-fingerprint.ts"
Cohesion: 0.20
Nodes (16): storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, startEvent(), withoutStartValue() (+8 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+21 more)

### Community 101 - "digest"
Cohesion: 0.11
Nodes (22): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+14 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (37): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+29 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.12
Nodes (31): referInvestigation(), withoutProviderOccurrence(), followPolicy(), due(), Entry, latest(), observe(), record() (+23 more)

### Community 104 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 106 - "failed-native-archive.ts"
Cohesion: 0.26
Nodes (12): coveredMaintenanceStop(), projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), inventory(), requireArchive(), SessionOwnership (+4 more)

### Community 107 - "GitHubOperations"
Cohesion: 0.19
Nodes (11): diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment (+3 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.24
Nodes (19): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), ticketDayTotals() (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (42): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+34 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "request.ts"
Cohesion: 0.15
Nodes (25): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+17 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.11
Nodes (13): verifyFeatureEnhance(), JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+5 more)

### Community 114 - ".getEffect"
Cohesion: 0.05
Nodes (115): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), hasLaneEffect(), readBackLegacyLane(), Route (+107 more)

### Community 115 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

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

### Community 121 - "daily-cto.ts"
Cohesion: 0.09
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), queueGoalEvidenceRequest(), DailyResultSchema (+17 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.13
Nodes (27): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+19 more)

### Community 123 - "control-store.ts"
Cohesion: 0.09
Nodes (14): Clock, systemClock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache() (+6 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "observe-metadata-patch.ts"
Cohesion: 0.20
Nodes (17): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+9 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption, FeaturePhase (+30 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (73): currentOutbox(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), admittedOwners(), matchingOwner(), confirmedGone(), goneQuery() (+65 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 129 - "Conversation.tsx"
Cohesion: 0.08
Nodes (35): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+27 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (32): [id, job, ...extra], project, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims() (+24 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.11
Nodes (32): unassigned(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli() (+24 more)

### Community 132 - "index.ts"
Cohesion: 0.07
Nodes (23): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+15 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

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
Cohesion: 0.07
Nodes (41): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+33 more)

### Community 139 - "workKey"
Cohesion: 0.04
Nodes (168): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+160 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+41 more)

### Community 142 - "transport.ts"
Cohesion: 0.17
Nodes (12): attemptArchive(), auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport (+4 more)

### Community 143 - "run-cost.ts"
Cohesion: 0.11
Nodes (24): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+16 more)

### Community 144 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 145 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+12 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.09
Nodes (30): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait() (+22 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.05
Nodes (54): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At (+46 more)

### Community 149 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 150 - "Ticket"
Cohesion: 0.09
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 151 - "plan-handoff.ts"
Cohesion: 0.15
Nodes (29): eligibleForPlanRecovery(), BOARD_RULE, DECISION_RULE, implementInstruction(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs() (+21 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.12
Nodes (22): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+14 more)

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
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.09
Nodes (34): actions, advanceRecovery(), Commit, RecoveryActions, approval, binding, commit, entry (+26 more)

### Community 158 - "conversations/slack.ts"
Cohesion: 0.11
Nodes (23): finishLegacyItReadback(), comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt() (+15 more)

### Community 159 - "security.ts"
Cohesion: 0.10
Nodes (23): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+15 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 161 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 162 - "HistoryRefusal"
Cohesion: 0.10
Nodes (46): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+38 more)

### Community 163 - "run-accounting.ts"
Cohesion: 0.13
Nodes (23): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES (+15 more)

### Community 164 - "bot-redo/ledger.ts"
Cohesion: 0.25
Nodes (19): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), botOf(), matchesRedo() (+11 more)

### Community 165 - "store/effects.ts"
Cohesion: 0.14
Nodes (11): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback, EffectVerification (+3 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "launch-profile.ts"
Cohesion: 0.23
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "shared.ts"
Cohesion: 0.04
Nodes (107): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+99 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, missedSinceVerified(), readBackTime(), dueUnsent() (+6 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 174 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 175 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (19): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+11 more)

### Community 178 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 179 - "jira-azure/workflow.ts"
Cohesion: 0.19
Nodes (15): unresolvedVerification(), externalPlanGap(), Carried, findingsOwedToRetest(), missingRetestDispositions(), qaPlanEvidenceGap(), qaRunDirectory(), MISSING_SAVED_PLAN (+7 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.12
Nodes (36): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+28 more)

### Community 181 - "interrupted-work-recovery.ts"
Cohesion: 0.24
Nodes (10): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+2 more)

### Community 182 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 184 - "own-work.ts"
Cohesion: 0.16
Nodes (17): finishedSubjectResolution(), ACTIVE, AttemptBody, AttemptRow, completedStageResult(), hasUnverifiedTransition(), IN_FLIGHT, LIVE_WORKER (+9 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "defaultPickupStatus"
Cohesion: 0.17
Nodes (16): defaultPickupStatus(), closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner(), SETTLED (+8 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 188 - "candidate-workspace.ts"
Cohesion: 0.19
Nodes (17): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+9 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "repair-routes.ts"
Cohesion: 0.14
Nodes (17): ModelRoute, effort, pin, policy, provider, RepairPolicy, Selection, task (+9 more)

### Community 192 - "repair-session.ts"
Cohesion: 0.23
Nodes (13): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), repairSession(), proposalArgs() (+5 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-sandbox.ts"
Cohesion: 0.35
Nodes (9): assertionReport(), regression(), verifyCandidate(), ancestors(), candidateCheck(), literal(), testArgs(), Tool (+1 more)

### Community 195 - "proof-comment.ts"
Cohesion: 0.28
Nodes (16): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+8 more)

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 198 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (24): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+16 more)

### Community 199 - "call-ledger.ts"
Cohesion: 0.25
Nodes (10): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+2 more)

### Community 200 - "repair-session-receipt.ts"
Cohesion: 0.23
Nodes (13): files(), invalid(), priorSessions(), rollouts(), add(), CodexRequest, CodexTokens, FIELDS (+5 more)

### Community 201 - "WorkerRuntime"
Cohesion: 0.19
Nodes (3): FeatureReviewRunner, FeatureWorkflow, WorkerRuntime

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 203 - "workflow-log/assignment.ts"
Cohesion: 0.38
Nodes (9): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+1 more)

### Community 204 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (34): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+26 more)

### Community 205 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 206 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 218 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 219 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `workflow-log/capture.ts`, `github-delivery.ts`, `decide-review.ts`, `hasUncertainEffects`, `board-preflight.ts`, `OfficeSnapshot`, `publish-pr.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `holdReason`, `accept-stage-result.ts`, `conversations/conversations.ts`, `observed.ts`, `ref_node_path`, `repair-activation.ts`, `remove-candidate.ts`, `command`, `linked-pickup.ts`, `observe-github-merges.ts`, `http/commands.ts`, `vendor-issue.ts`, `provider-observation.ts`, `outbox.ts`, `admit-improvement.ts`, `resume-arrivals.ts`, `engine.ts`, `knowledge.ts`, `process.ts`, `incidents.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `action-facts.ts`, `GitHubDelivery`, `enrollment-gate.ts`, `enrollment-gate.ts`, `scheduled-work.ts`, `api-routes.ts`, `original-git.ts`, `lesson-selection.ts`, `classify-marked-commits.ts`, `projectPolicy`, `EffectIntent`, `trial-pr-edit.ts`, `worker-runtime.ts`, `controller-runtime.ts`, `authorize.ts`, `offices.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `delivery-retry.ts`, `trial-proof.ts`, `marker-correction.ts`, `project-bindings.ts`, `judge-resumes.ts`, `ref_zod`, `cms-handoff/capture.ts`, `.emit`, `pre-tool-vendor-readback.ts`, `recover-native.ts`, `ITDeskBlockers.tsx`, `coordination-pump.ts`, `scheduler.ts`, `ref_node_crypto`, `digest`, `accessibility-sources.ts`, `jira-stage.ts`, `accept-retrospective.ts`, `ticket-evidence.ts`, `digest`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `sign-in-unpark.ts`, `failed-native-archive.ts`, `GitHubOperations`, `time-scope.ts`, `jira-time.ts`, `request.ts`, `JiraIssuePublisher`, `.getEffect`, `follow-production.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `control-store.ts`, `observe-metadata-patch.ts`, `assignment-poll.ts`, `covered-alert/observe.ts`, `owned-artifact.ts`, `history-budget.ts`, `maintenance/maintenance.ts`, `workKey`, `investigations/ledger.ts`, `owner-merged-stopped.ts`, `it-specialist.ts`, `spawn-command.ts`, `Ticket`, `plan-handoff.ts`, `time-readback.ts`, `recovery-route.ts`, `conversations/slack.ts`, `security.ts`, `readiness/failed-check-diagnosis.ts`, `HistoryRefusal`, `run-accounting.ts`, `bot-redo/ledger.ts`, `store/effects.ts`, `poll-timings.ts`, `unsent-time.ts`, `recover-it-handoff.ts`, `goal-reviews.ts`, `record-push.ts`, `jira-azure/workflow.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `own-work.ts`, `defaultPickupStatus`, `cost-ledger.ts`, `candidate-workspace.ts`, `proof-comment.ts`, `bot-redo/reconcile.ts`, `recover-source-scan.ts`, `WorkerRuntime`, `workflow-log/assignment.ts`, `identity-runtime.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `workflow-log/capture.ts`, `github-delivery.ts`, `covered-alert/observe.ts`, `decide-review.ts`, `hasUncertainEffects`, `officeTime`, `board-preflight.ts`, `OfficeSnapshot`, `publish-pr.ts`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `workKey`, `holdReason`, `accept-stage-result.ts`, `conversations/conversations.ts`, `owner-merged-stopped.ts`, `decide-review.ts`, `ref_node_path`, `it-specialist.ts`, `spawn-command.ts`, `remove-candidate.ts`, `plan-handoff.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `outbox.ts`, `readiness/failed-check-diagnosis.ts`, `HistoryRefusal`, `resume-arrivals.ts`, `knowledge.ts`, `bot-redo/ledger.ts`, `sanitize`, `stopped-record.ts`, `action-facts.ts`, `GitHubDelivery`, `record-push.ts`, `restart-writer.ts`, `interrupted-work-recovery.ts`, `enrollment-gate.ts`, `scheduled-work.ts`, `original-git.ts`, `lesson-selection.ts`, `EffectIntent`, `proof-comment.ts`, `bot-redo/reconcile.ts`, `delivery-retry.ts`, `workflow-log/assignment.ts`, `marker-correction.ts`, `call-scope.ts`, `QAResultsCard.tsx`, `coordination-pump.ts`, `scheduler.ts`, `recovery-read-scope.ts`, `sign-in-unpark.ts`, `request.ts`, `.getEffect`, `assignment-poll.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11933395004625347 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `github-delivery.ts`, `hasUncertainEffects`, `board-preflight.ts`, `publish-pr.ts`, `follow-deploy.ts`, `holdReason`, `accept-stage-result.ts`, `observed.ts`, `ref_node_path`, `remove-candidate.ts`, `http/commands.ts`, `vendor-issue.ts`, `provider-observation.ts`, `admit-improvement.ts`, `engine.ts`, `process.ts`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitize`, `requireProof`, `action-facts.ts`, `GitHubDelivery`, `source-scan-archive.ts`, `api-routes.ts`, `original-git.ts`, `lesson-selection.ts`, `repair-selection.ts`, `deploy.ts`, `projectPolicy`, `EffectIntent`, `worker-runtime.ts`, `controller-runtime.ts`, `authorize.ts`, `offices.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `trial-proof.ts`, `quota-governor.ts`, `deploy-plan.ts`, `project-bindings.ts`, `ref_zod`, `cms-handoff/capture.ts`, `.emit`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `recover-native.ts`, `coordination-pump.ts`, `digest`, `accessibility-sources.ts`, `ticket-evidence.ts`, `digest`, `investigation/wake.ts`, `failed-native-archive.ts`, `GitHubOperations`, `jira-time.ts`, `request.ts`, `JiraIssuePublisher`, `.getEffect`, `session-bridge.ts`, `assignment-poll.ts`, `covered-alert/observe.ts`, `index.ts`, `maintenance/maintenance.ts`, `workKey`, `spawn-command.ts`, `Ticket`, `time-readback.ts`, `poll-timings.ts`, `shared.ts`, `unsent-time.ts`, `record-push.ts`, `restart-writer.ts`, `defaultPickupStatus`, `cost-ledger.ts`, `candidate-workspace.ts`, `repair-session.ts`, `candidate-sandbox.ts`, `command-registry.ts`, `recover-source-scan.ts`, `WorkerRuntime`, `identity-runtime.ts`, `repair-tip.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.029468289557975657 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06492948056415548 - nodes in this community are weakly interconnected._