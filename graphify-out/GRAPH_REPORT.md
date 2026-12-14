# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1951 files · ~885,889 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10892 nodes · 51073 edges · 220 communities (210 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1544 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1b8ee5d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- OfficeSnapshot
- github-delivery.ts
- TicketJob
- decide-review.ts
- digest
- SessionBridge
- .getEffect
- index.tsx
- board-preflight.ts
- run-retrospective.ts
- park-writes.ts
- deploy.ts
- jira-attempts.ts
- App.tsx
- run-retrospective.ts
- knowledge.ts
- observed.ts
- decide-review.ts
- digest
- MapView.tsx
- write-boundary.ts
- Store
- follow-repair.ts
- linked-pickup.ts
- observe-github-merges.ts
- transport.ts
- writer-admission.ts
- EffectIntent
- delivery-retry.ts
- conversations/conversations.ts
- accept-retrospective.ts
- read-inventory.ts
- failed-native-archive.ts
- resume-arrivals.ts
- assignment-poll.ts
- checkedProjectKey
- local-config.ts
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- coordination-pump.ts
- board-write.ts
- admit-improvement.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- project-binding-blocks.ts
- wait-idle.ts
- report-evidence.ts
- enrollment-gate.ts
- sealed-source-capture.ts
- TelemetryPanel.tsx
- security.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- bare-value.ts
- Effects
- lesson-selection.ts
- pickup-owners.ts
- repair-session.ts
- CommandRegistry
- cms-handoff/capture.ts
- project-graphql.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- stage-result-schema.ts
- jira-stage.ts
- features/commands.ts
- Coordinator
- readBoundedBytesNoFollowSync
- hours-history.ts
- blocker-followups.ts
- shared.ts
- resume-reconciliation.ts
- metered-runner.ts
- notifications.ts
- refresh-issue-state.cjs
- marker-correction.ts
- incidents/routes.ts
- run-accounting.ts
- Incident
- display-check.ts
- retry-binding.ts
- project-bindings-config.ts
- pre-tool-vendor-proof.ts
- display-proposal.ts
- ref_node_crypto
- source-review-evidence.ts
- team-conversation-pump.ts
- .emit
- outbox.ts
- accessibility-sources.ts
- source-review-evidence.ts
- read-only-stop.ts
- activation-recovery.ts
- state-parts.ts
- recovery-read-scope.ts
- setup-stop-cap.ts
- local-history.ts
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- sign-in-unpark.ts
- cms-source-coverage.ts
- tracking-issue.ts
- cost-ledger.ts
- jira-time.ts
- common.cjs
- routing.cjs
- prewriter.ts
- JiraIssuePublisher
- provider-evidence.ts
- recovery-read-report.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- github-workflows.ts
- ref_node_path
- publish-refresh.cjs
- judge-resumes.ts
- features.ts
- enrollment-gate.ts
- audit.ts
- request.ts
- verify-retirement.ts
- wiki-check.ts
- offices.ts
- packed-consumer-pnpm.ts
- office-qa-handoff.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- pnpm-age-violation.ts
- archive-plan.cjs
- investigations/ledger.ts
- sanitize
- source-review-boundary.ts
- recover-source-scan.ts
- pendingIssueAssignment
- recovery-ledger.ts
- player.ts
- live-reach.ts
- owner-merged-stopped.ts
- proof-comment.ts
- history-budget.ts
- change-scope.ts
- session-scope.ts
- bot-redo/reconcile.ts
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- metadata-park-words.ts
- pr-observation-shape.ts
- readiness/failed-check-diagnosis.ts
- reuse-quality.mjs
- HistoryRefusal
- telemetry.ts
- launch-profile.ts
- queue-repairs.ts
- reconcile-merges.cjs
- useLiveTiming.ts
- feature-schema.ts
- poll-timings.ts
- accept-stage-result.ts
- on-merge-sync.cjs
- ServiceHealthPanel.tsx
- features/workflow.ts
- process.ts
- telemetry/report.ts
- production-status.ts
- vendor-readback-action.ts
- recover-it-handoff.ts
- original-evidence.ts
- restart-writer.ts
- call-ledger.ts
- bareSpans
- DeploymentFence
- failed-check-execution.ts
- validate_pr_body.cjs
- draft-provenance.ts
- bot-redo/ledger.ts
- candidate-build.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- pr-transitions.ts
- checkout-status.ts
- serve-graph.cjs
- controller-runtime.ts
- observeOriginal
- landing-boundary.ts
- restoreInPlace
- JiraWorklogTransport
- release-unpark.ts
- compare-handoffs.ts
- .observe
- interrupted-work-recovery.ts
- github-backlog.ts
- EffectUncertainError
- trial-result.ts
- unit-test-scope.mjs
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- save-report.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- schema-refusal.ts
- DailyCTO.tsx
- bounded-session-refresh.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 762 edges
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
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (220 total, 10 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (18): supportedGh, writerGap(), FileIdentity, directories(), sameFile(), UnsafeLogDirectory, file, hash (+10 more)

### Community 1 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (35): jiraQueueProgress(), nextStage(), JiraQueueProgress, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+27 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (140): BasePreflightBoardRetry, writerRestartInstruction(), scratchInstructions(), assertDeliveryMayMutate(), assertMayMutate(), harnessDelivers(), BOARD_RULE, conflictRefreshInstruction() (+132 more)

### Community 3 - "TicketJob"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, seconds, Conversation(), ConversationDraft (+117 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.07
Nodes (83): assertRecoveredImplementationApproach(), stopReason(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+75 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (138): retryRead(), hasUncertainEffects(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+130 more)

### Community 6 - "SessionBridge"
Cohesion: 0.17
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 7 - ".getEffect"
Cohesion: 0.05
Nodes (103): resumeBasePreflightBoard(), NOT_AT_TARGET, recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+95 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (113): employeeDecision(), Experience, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation() (+105 more)

### Community 9 - "board-preflight.ts"
Cohesion: 0.10
Nodes (59): hasOrdinaryLaneWrite(), laneEffectKey(), hasStatusWriteReceipt(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt() (+51 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (84): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning(), currentTerminalCandidates() (+76 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.07
Nodes (85): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+77 more)

### Community 12 - "deploy.ts"
Cohesion: 0.09
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+46 more)

### Community 13 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (68): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+60 more)

### Community 15 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (80): BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+72 more)

### Community 16 - "knowledge.ts"
Cohesion: 0.08
Nodes (39): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations() (+31 more)

### Community 17 - "observed.ts"
Cohesion: 0.05
Nodes (93): configureNotices(), DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), chatRecords() (+85 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (85): packageAgeDetail(), withoutPackageAgeDetail(), officeTime(), TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+77 more)

### Community 19 - "digest"
Cohesion: 0.03
Nodes (244): accountQuotaWait(), observePrerequisites(), closeoutReceipt(), verifyQuotaWriterReview(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+236 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (106): guidanceExcerpt(), TeamView, KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown() (+98 more)

### Community 21 - "write-boundary.ts"
Cohesion: 0.02
Nodes (212): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+204 more)

### Community 22 - "Store"
Cohesion: 0.03
Nodes (108): ConversationRetry, maintenanceCandidate(), cleanupDue(), CARD_READ_ARGS, ExistingPublicationConflict, CorrectionStep, Read, openPublicationReadReceipt() (+100 more)

### Community 23 - "follow-repair.ts"
Cohesion: 0.05
Nodes (72): actionFacts(), displayBinding(), displayBySubject(), incidentId(), FLAGS, incidentCommand(), IncidentCommandIO, option() (+64 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (62): refreshBacklogPromotionOutbox(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), BACKLOG_PROMOTION, hasTriagePromotion(), markObservedPromotions() (+54 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 26 - "transport.ts"
Cohesion: 0.19
Nodes (10): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.20
Nodes (25): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+17 more)

### Community 28 - "EffectIntent"
Cohesion: 0.09
Nodes (33): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), normalized(), text, vendorFinding (+25 more)

### Community 29 - "delivery-retry.ts"
Cohesion: 0.16
Nodes (27): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+19 more)

### Community 30 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (24): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+16 more)

### Community 31 - "accept-retrospective.ts"
Cohesion: 0.08
Nodes (61): discoveredAuthor(), proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation (+53 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.06
Nodes (67): claimTrial(), cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint(), acquireDeployLock() (+59 more)

### Community 33 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (40): nativeRecoveryAuthority(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records() (+32 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (81): canonical(), isDisplayRecovery(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+73 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (78): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, pinCourier (+70 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.05
Nodes (53): harperContext(), suggestions(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader (+45 more)

### Community 37 - "local-config.ts"
Cohesion: 0.10
Nodes (31): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor (+23 more)

### Community 38 - "incidents.ts"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), displayFailure(), mailboxFreeze() (+40 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (60): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+52 more)

### Community 40 - "agents.ts"
Cohesion: 0.02
Nodes (159): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), ctoChatPrompt(), itChatPrompt() (+151 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.12
Nodes (35): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+27 more)

### Community 42 - "coordination-pump.ts"
Cohesion: 0.15
Nodes (25): dependencyCompletionKey(), deliverySource(), captureGitHubFailures(), BrainFollowup, checkpointOutcome(), Outcome, reconcileContinuations(), pruneCompletedReads() (+17 more)

### Community 43 - "board-write.ts"
Cohesion: 0.08
Nodes (53): hasLaneEffect(), readBackLegacyLane(), Route, cardFieldValuesFrom(), IncompleteCardStatusRead, protectedAlertOriginal(), protectedPlanning(), settledOriginalBoard() (+45 more)

### Community 44 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (93): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+85 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (58): decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+50 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (76): OPERATOR_LOGIN, assertPushCredential(), Execute, assertBoundPushDestination(), currentWriteCredential(), OFFICE_REPOSITORY, branchChecklist(), Gate (+68 more)

### Community 48 - "project-binding-blocks.ts"
Cohesion: 0.15
Nodes (24): escaped(), projectListScope(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES (+16 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.10
Nodes (65): Admission, admit(), admissionBlocker(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait(), dashboardBlock() (+57 more)

### Community 52 - "sealed-source-capture.ts"
Cohesion: 0.13
Nodes (14): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+6 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+9 more)

### Community 54 - "security.ts"
Cohesion: 0.10
Nodes (25): BARE_CREDENTIAL, URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+17 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.05
Nodes (77): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+69 more)

### Community 57 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 58 - "Effects"
Cohesion: 0.20
Nodes (25): resolveBlockedTransition(), findComment(), LiveIssue, readIssue(), readIssues(), jira(), commentDecision(), commentRefused() (+17 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (57): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+49 more)

### Community 60 - "pickup-owners.ts"
Cohesion: 0.19
Nodes (17): AdmissionOwners, boundDashboard(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+9 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.04
Nodes (104): parseUniqueJson(), regression(), displayPolicy(), displayScope(), permittedDisplay(), reservedBinding(), approvedDisplayProposal(), displayProposalPrompt() (+96 more)

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (82): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+74 more)

### Community 64 - "project-graphql.ts"
Cohesion: 0.08
Nodes (49): Execute, SelectedFieldValue, readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR (+41 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.13
Nodes (32): assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment(), AppTrialRequest (+24 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (76): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+68 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 69 - "jira-stage.ts"
Cohesion: 0.12
Nodes (24): movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, capacityInterruptedRun(), providerSaid() (+16 more)

### Community 70 - "features/commands.ts"
Cohesion: 0.09
Nodes (38): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+30 more)

### Community 71 - "Coordinator"
Cohesion: 0.07
Nodes (4): hasUnsavedOfficeMirror(), InFlightOperations, coordination(), Coordinator

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.11
Nodes (31): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+23 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (35): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+27 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (48): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+40 more)

### Community 75 - "shared.ts"
Cohesion: 0.02
Nodes (168): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+160 more)

### Community 76 - "resume-reconciliation.ts"
Cohesion: 0.13
Nodes (20): rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run, SAVE_REFUSALS, Attempt, LOCAL_STAGES (+12 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.09
Nodes (37): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+29 more)

### Community 78 - "notifications.ts"
Cohesion: 0.09
Nodes (31): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+23 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.04
Nodes (143): readQuotaCandidate(), Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+135 more)

### Community 81 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (50): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+42 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.08
Nodes (43): readBoundedNoFollow(), EvidenceOutcome, attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome() (+35 more)

### Community 83 - "Incident"
Cohesion: 0.06
Nodes (67): displayDescendant(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+59 more)

### Community 84 - "display-check.ts"
Cohesion: 0.05
Nodes (57): ActionFact, ActionFactSchema, ActionStores, currentContract(), Finding, finding(), readback, Source (+49 more)

### Community 85 - "retry-binding.ts"
Cohesion: 0.16
Nodes (23): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+15 more)

### Community 86 - "project-bindings-config.ts"
Cohesion: 0.18
Nodes (22): assignableUsers(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), jiraAccount(), JiraCredential (+14 more)

### Community 87 - "pre-tool-vendor-proof.ts"
Cohesion: 0.06
Nodes (52): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+44 more)

### Community 88 - "display-proposal.ts"
Cohesion: 0.18
Nodes (16): inHistoryOf(), onMain(), PULL, readFix(), readGitHub(), closeOfficeImprovement(), completed(), intent (+8 more)

### Community 89 - "ref_node_crypto"
Cohesion: 0.04
Nodes (79): Assessment, bindDiscoveryResume(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash(), scopeNote() (+71 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (44): DeliverySlot, WorkSlot, label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId (+36 more)

### Community 91 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (37): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+29 more)

### Community 92 - ".emit"
Cohesion: 0.05
Nodes (49): reconcileConversation(), recoverCTOInput(), cleanupDeliveryScratch(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+41 more)

### Community 93 - "outbox.ts"
Cohesion: 0.09
Nodes (33): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+25 more)

### Community 94 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (29): diagnosticProof(), recoverDiscovery(), GitHubOperations, writerRefused(), writerSuccessor(), previouslyAssigned(), actionable(), affectedScopes (+21 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (79): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison(), assertActionableFinding() (+71 more)

### Community 96 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (36): classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped (+28 more)

### Community 97 - "activation-recovery.ts"
Cohesion: 0.21
Nodes (21): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+13 more)

### Community 98 - "state-parts.ts"
Cohesion: 0.10
Nodes (22): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+14 more)

### Community 99 - "recovery-read-scope.ts"
Cohesion: 0.21
Nodes (24): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), gitHubSourcePinned(), RecoveryReadVisit, beginRecoveryReadList(), beginRecoveryReadVisit() (+16 more)

### Community 100 - "setup-stop-cap.ts"
Cohesion: 0.15
Nodes (20): parksInJira(), readbackDispatchGuidance(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait(), environmentWait() (+12 more)

### Community 101 - "local-history.ts"
Cohesion: 0.24
Nodes (12): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+4 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (31): ChildRequest, headCheckRuns(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid() (+23 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 104 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 106 - "cms-source-coverage.ts"
Cohesion: 0.15
Nodes (18): cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime() (+10 more)

### Community 107 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (49): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), fixedPrewriter(), AlertIssue, alertIssueBody(), alertIssueTitle() (+41 more)

### Community 108 - "cost-ledger.ts"
Cohesion: 0.09
Nodes (32): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), summary(), COST_FIELD (+24 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.09
Nodes (42): connections(), fs, main(), path, fs, main(), parse(), path (+34 more)

### Community 111 - "routing.cjs"
Cohesion: 0.11
Nodes (31): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+23 more)

### Community 112 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.12
Nodes (9): FeaturePublisher, publishFeature(), contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription() (+1 more)

### Community 114 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (19): Original, originalCacheObservation(), attemptTimestamp(), id, job, pageSchema, repository, Run (+11 more)

### Community 115 - "recovery-read-report.ts"
Cohesion: 0.15
Nodes (18): PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, breakdown(), emptyPhysical() (+10 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 122 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 123 - "ref_node_path"
Cohesion: 0.04
Nodes (88): file, folder, logs, root, qualify(), [cmd,...rawArgs], runningRevision(), runningRevision() (+80 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (39): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+31 more)

### Community 126 - "features.ts"
Cohesion: 0.08
Nodes (42): normalizeRound(), FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+34 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (33): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet(), featureEffectGate(), assertFeatureGate() (+25 more)

### Community 128 - "audit.ts"
Cohesion: 0.13
Nodes (25): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+17 more)

### Community 129 - "request.ts"
Cohesion: 0.14
Nodes (26): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload (+18 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.23
Nodes (17): coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers() (+9 more)

### Community 131 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 132 - "offices.ts"
Cohesion: 0.02
Nodes (116): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assertQuestionVisibility(), featureRoute(), GitHubCalls, close() (+108 more)

### Community 134 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (56): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+48 more)

### Community 139 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+44 more)

### Community 142 - "sanitize"
Cohesion: 0.12
Nodes (26): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery() (+18 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 144 - "recover-source-scan.ts"
Cohesion: 0.13
Nodes (23): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+15 more)

### Community 145 - "pendingIssueAssignment"
Cohesion: 0.48
Nodes (6): assignmentExists(), AssignmentRecord, issueNumber(), kinds, overlappingAssignment(), pendingIssueAssignment()

### Community 146 - "recovery-ledger.ts"
Cohesion: 0.13
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), diagnosticSnapshot(), recoveryHeld(), recoveryWait() (+11 more)

### Community 147 - "player.ts"
Cohesion: 0.08
Nodes (18): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+10 more)

### Community 148 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 149 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 150 - "proof-comment.ts"
Cohesion: 0.26
Nodes (17): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+9 more)

### Community 151 - "history-budget.ts"
Cohesion: 0.23
Nodes (5): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB

### Community 152 - "change-scope.ts"
Cohesion: 0.22
Nodes (14): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+6 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.10
Nodes (39): planningRejection(), rejectedDecision(), planningAction(), PlanningOwner, planningOwner(), repairWaitFor(), captureLearning(), isNativeRecoveryStage() (+31 more)

### Community 158 - "metadata-park-words.ts"
Cohesion: 0.25
Nodes (13): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+5 more)

### Community 159 - "pr-observation-shape.ts"
Cohesion: 0.26
Nodes (15): failPRInventory(), legacyPRInventoryCountError, PRInventoryError, enumValue(), graphqlPR(), mapped(), member(), MERGEABLE (+7 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+13 more)

### Community 161 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 162 - "HistoryRefusal"
Cohesion: 0.30
Nodes (11): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, HistoryPin, HistorySource, Pull (+3 more)

### Community 163 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): comparable(), recordRunEvidence(), CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS (+20 more)

### Community 164 - "launch-profile.ts"
Cohesion: 0.23
Nodes (11): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader, config(), ghLaunchProfile(), verify() (+3 more)

### Community 165 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (62): removeAdoptedClone(), namedRepairIds(), retireRefusedQA(), savedQAResult(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks() (+54 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 168 - "feature-schema.ts"
Cohesion: 0.13
Nodes (14): DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity, ManifestSchema (+6 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (107): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+99 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ServiceHealthPanel.tsx"
Cohesion: 0.09
Nodes (36): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory() (+28 more)

### Community 173 - "features/workflow.ts"
Cohesion: 0.10
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), CoverageState, EvidenceAttachment, EvidenceSection (+33 more)

### Community 174 - "process.ts"
Cohesion: 0.05
Nodes (57): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), Execute (+49 more)

### Community 175 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 176 - "production-status.ts"
Cohesion: 0.16
Nodes (19): document(), transitionWithComment(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow() (+11 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.08
Nodes (46): currentOutbox(), COVERED, EXPECTED, FALLBACK, fallbackRecord(), outboxItems(), rollupRecord(), stoppedWork() (+38 more)

### Community 178 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (17): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+9 more)

### Community 179 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.11
Nodes (37): nextAttemptAt(), quotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+29 more)

### Community 181 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 182 - "bareSpans"
Cohesion: 0.21
Nodes (13): apostropheEnd(), bareSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd(), nextAssignmentAt() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 184 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "draft-provenance.ts"
Cohesion: 0.31
Nodes (12): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+4 more)

### Community 187 - "bot-redo/ledger.ts"
Cohesion: 0.30
Nodes (12): NOT_LANDED_SETTLE_MS, belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+4 more)

### Community 188 - "candidate-build.ts"
Cohesion: 0.10
Nodes (35): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+27 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "pr-transitions.ts"
Cohesion: 0.30
Nodes (8): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GOAL_EVIDENCE_LIMITS, GitHubPR

### Community 192 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (52): StoreDatabase, controllerEffects(), alive(), ControllerMachine, option(), realMachine(), runController(), controllerStartFailure() (+44 more)

### Community 195 - "observeOriginal"
Cohesion: 0.42
Nodes (9): assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory(), readFixedAlert(), targetOid(), trackingIdentity() (+1 more)

### Community 196 - "landing-boundary.ts"
Cohesion: 0.33
Nodes (8): historyOid(), ambiguous(), commitSeries(), LandedPull, landingBoundary(), Read, targetUpdate(), windows

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 200 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 201 - ".observe"
Cohesion: 0.25
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 202 - "interrupted-work-recovery.ts"
Cohesion: 0.18
Nodes (15): interruptAdoptions(), attachCheckout(), interruptCorrectionAtStartup(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+7 more)

### Community 203 - "github-backlog.ts"
Cohesion: 0.33
Nodes (8): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), Continuation, Coordination, GitHubBoard, TriageSettings

### Community 204 - "EffectUncertainError"
Cohesion: 0.33
Nodes (3): EffectUncertainError, verification(), WriterRefused

### Community 205 - "trial-result.ts"
Cohesion: 0.53
Nodes (5): CommentReceipt, AppTrialResult, nextStep(), trialResult(), WriteQualification

### Community 206 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 216 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 217 - "DailyCTO.tsx"
Cohesion: 0.11
Nodes (25): officeDate(), evidenceText(), field(), jsonString(), opening(), Evidence(), LessonCard(), Actions (+17 more)

### Community 218 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `OfficeSnapshot`, `github-delivery.ts`, `decide-review.ts`, `digest`, `SessionBridge`, `.getEffect`, `board-preflight.ts`, `run-retrospective.ts`, `park-writes.ts`, `deploy.ts`, `jira-attempts.ts`, `run-retrospective.ts`, `knowledge.ts`, `observed.ts`, `digest`, `MapView.tsx`, `write-boundary.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `writer-admission.ts`, `EffectIntent`, `delivery-retry.ts`, `conversations/conversations.ts`, `accept-retrospective.ts`, `read-inventory.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `checkedProjectKey`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `board-write.ts`, `admit-improvement.ts`, `stopped-record.ts`, `requireProof`, `enrollment-gate.ts`, `scheduled-work.ts`, `Effects`, `lesson-selection.ts`, `pickup-owners.ts`, `repair-session.ts`, `cms-handoff/capture.ts`, `project-graphql.ts`, `ref_node_crypto`, `worker-runtime.ts`, `jira-stage.ts`, `features/commands.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `shared.ts`, `resume-reconciliation.ts`, `notifications.ts`, `marker-correction.ts`, `incidents/routes.ts`, `run-accounting.ts`, `Incident`, `display-check.ts`, `retry-binding.ts`, `project-bindings-config.ts`, `pre-tool-vendor-proof.ts`, `display-proposal.ts`, `ref_node_crypto`, `team-conversation-pump.ts`, `.emit`, `outbox.ts`, `accessibility-sources.ts`, `source-review-evidence.ts`, `read-only-stop.ts`, `activation-recovery.ts`, `state-parts.ts`, `pr-observation-graphql.ts`, `sign-in-unpark.ts`, `tracking-issue.ts`, `cost-ledger.ts`, `jira-time.ts`, `prewriter.ts`, `session-bridge.ts`, `daily-cto.ts`, `github-workflows.ts`, `ref_node_path`, `judge-resumes.ts`, `enrollment-gate.ts`, `audit.ts`, `request.ts`, `verify-retirement.ts`, `offices.ts`, `maintenance/maintenance.ts`, `investigations/ledger.ts`, `sanitize`, `source-review-boundary.ts`, `recover-source-scan.ts`, `pendingIssueAssignment`, `recovery-ledger.ts`, `owner-merged-stopped.ts`, `proof-comment.ts`, `bot-redo/reconcile.ts`, `recovery-route.ts`, `readiness/failed-check-diagnosis.ts`, `telemetry.ts`, `queue-repairs.ts`, `accept-stage-result.ts`, `ServiceHealthPanel.tsx`, `features/workflow.ts`, `process.ts`, `production-status.ts`, `vendor-readback-action.ts`, `recover-it-handoff.ts`, `original-evidence.ts`, `restart-writer.ts`, `draft-provenance.ts`, `bot-redo/ledger.ts`, `controller-runtime.ts`, `observeOriginal`, `release-unpark.ts`, `interrupted-work-recovery.ts`, `github-backlog.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1341991341991342 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `shared.ts` to `audit.ts`, `request.ts`, `github-delivery.ts`, `workflow-log/capture.ts`, `decide-review.ts`, `digest`, `offices.ts`, `.getEffect`, `board-preflight.ts`, `park-writes.ts`, `observed.ts`, `digest`, `owner-merged-stopped.ts`, `Store`, `linked-pickup.ts`, `observe-github-merges.ts`, `transport.ts`, `writer-admission.ts`, `bot-redo/reconcile.ts`, `readiness/failed-check-diagnosis.ts`, `assignment-poll.ts`, `queue-repairs.ts`, `accept-stage-result.ts`, `board-write.ts`, `coordination-pump.ts`, `enrollment-gate.ts`, `restart-writer.ts`, `pickup-owners.ts`, `project-graphql.ts`, `marker-correction.ts`, `ref_node_crypto`, `activation-recovery.ts`, `recovery-read-scope.ts`, `tracking-issue.ts`, `prewriter.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `OfficeSnapshot` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `github-delivery.ts`, `wiki-check.ts`, `offices.ts`, `digest`, `SessionBridge`, `.getEffect`, `maintenance/maintenance.ts`, `deploy.ts`, `recover-source-scan.ts`, `observed.ts`, `digest`, `write-boundary.ts`, `follow-repair.ts`, `change-scope.ts`, `observe-github-merges.ts`, `EffectIntent`, `accept-retrospective.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `queue-repairs.ts`, `agents.ts`, `ticket-stage-runner.ts`, `admit-improvement.ts`, `features/workflow.ts`, `process.ts`, `requireProof`, `restart-writer.ts`, `candidate-build.ts`, `repair-session.ts`, `CommandRegistry`, `cms-handoff/capture.ts`, `project-graphql.ts`, `controller-runtime.ts`, `worker-runtime.ts`, `hours-history.ts`, `shared.ts`, `notifications.ts`, `marker-correction.ts`, `incidents/routes.ts`, `Incident`, `project-bindings-config.ts`, `pre-tool-vendor-proof.ts`, `display-proposal.ts`, `ref_node_crypto`, `accessibility-sources.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `jira-time.ts`, `session-bridge.ts`, `ref_node_path`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03201077385268828 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.057010324704474036 - nodes in this community are weakly interconnected._