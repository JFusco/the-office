# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2018 files · ~911,522 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11106 nodes · 52309 edges · 226 communities (220 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26eedbb9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- ticket-stage-runner.ts
- sanitize
- trial-pr-edit.ts
- metadata-admission.ts
- StageResult
- index.tsx
- write-boundary.ts
- AssignmentKnowledge.tsx
- digest
- Store
- officeTime
- call-scope.ts
- project-graphql.ts
- OfficeSnapshot
- backlog-promotion.ts
- assignment-poll.ts
- stage-result-schema.ts
- store.ts
- .getEffect
- LessonsPanel.tsx
- GitHubDelivery
- resume-arrivals.ts
- park-writes.ts
- evidence-artifacts.ts
- MapView.tsx
- it-specialist.ts
- App.tsx
- run-accounting.ts
- ref_node_sqlite
- Effects
- process.ts
- deploy.ts
- incidents.ts
- review-dependencies.ts
- delivery-repairs.ts
- github.ts
- stopped-record.ts
- conversations/conversations.ts
- scan.ts
- linked-pickup.ts
- learningDigest
- delivery-retry.ts
- goal-reporting.ts
- telemetry/subscription/boundary.ts
- shared.ts
- OfficeScene.tsx
- work.ts
- incidents/routes.ts
- features/commands.ts
- conversations/slack.ts
- office-lessons.ts
- credential-spans.ts
- github.ts
- features/workflow.ts
- pr-metadata.ts
- ref_node_fs
- vendor-readback-action.ts
- config.ts
- track-alerts.ts
- scheduled-captures.ts
- jira-azure/issue-publication.ts
- pre-tool-command-inventory.py
- engine.ts
- knowledge.ts
- HistoryRefusal
- sync-incidents.ts
- work-results.ts
- ref_zod
- cms-handoff/capture.ts
- DailyCTO.tsx
- stale-base-update.ts
- sign-in-unpark.ts
- read-only-stop.ts
- jira-time.ts
- covered-alert/observe.ts
- timed-statements.ts
- source-review-evidence.ts
- archive-plan.cjs
- offices.ts
- publish-pr.ts
- cx
- replay.ts
- github-check-selection.ts
- model-launches/inventory.ts
- scheduled-work.ts
- TimeBook.tsx
- bot-redo/ledger.ts
- assignment-prompt.ts
- QuestionStepper.tsx
- admit-improvement.ts
- investigations/ledger.ts
- maintenance/maintenance.ts
- hours-history.ts
- ref_node_path
- command
- readBoundedNoFollowSync
- judge-resumes.ts
- writer-recovery-view.ts
- Outbox.tsx
- command-registry.ts
- marker-correction.ts
- publish-metadata.ts
- OrgChart.tsx
- coordination-pump.ts
- bot-redo/request.ts
- promotion-pr.ts
- initiative/candidate.ts
- scheduler.ts
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- failed-native-archive.ts
- original-git.ts
- on-merge-sync.cjs
- agents.ts
- weekly-rollup.ts
- admit.ts
- activeEffectId
- observe-assignments.ts
- blocker-followups.ts
- checkedProjectKey
- readRepo
- projects.ts
- run.ts
- merge-wiki-sync.cjs
- outbox.ts
- index.ts
- refresh.cjs
- retired-completion.ts
- snapshot-stores.ts
- ref_zod
- observe-prs.ts
- notifications.ts
- service-health.ts
- workflow-audit/audit.ts
- release-marker-stop.ts
- time-scope.ts
- cost-ledger.ts
- publisher-wait.ts
- session-context-client.ts
- sanitize
- action-facts.ts
- retry-entry.ts
- display-check.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- ticket-evidence.ts
- project-bindings.ts
- workflow-log/capture.ts
- poll-timings.ts
- provider-evidence.ts
- wiki-graph.cjs
- indeterminate
- close-office-improvement.ts
- recorded-gh-command.ts
- retire-backlogged.ts
- record-push.ts
- .emit
- EffectIntent
- session-context-file.ts
- preferences-store.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- scan
- control-store.ts
- readiness/failed-check-diagnosis.ts
- claude-session-context.ts
- ITDeskBlockers.tsx
- source-review-boundary.ts
- validTicket
- discovery-recovery.ts
- supersedingDelivery
- reconcile-merges.cjs
- api-routes.ts
- features.ts
- effect.ts
- publish-refresh.cjs
- provider-email.ts
- detail-html.cjs
- it-report.ts
- retired-links.cjs
- windowFor
- session-coverage.ts
- push-credentials.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- claude-session-inventory.ts
- return-to-pickup.ts
- on-merge-sync.cjs
- daily-cto.ts
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- publisher-target.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- work-results/scheduled.ts
- session-snapshot-cleanup.ts
- transport.ts
- recovery-read-scope.ts
- retire-bot-closed-pr.ts
- qa-plan-retry.ts
- slack-supersession.ts
- plans.cjs
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts
- launch-profile.ts
- readback-handoff.ts
- ref_node_child_process
- executable-acl.ts
- normalize-question.ts
- common.cjs
- observed.ts
- restoreInPlace
- retest-dispositions.ts
- redact-evidence.ts
- limitFindings
- packed-consumer-pnpm.ts
- release-marker-policy.ts
- worker-runtime.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 468 edges
3. `digest()` - 405 edges
4. `GitHubDelivery` - 252 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 170 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (226 total, 6 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), captureLearning() (+95 more)

### Community 1 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (80): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+72 more)

### Community 2 - "sanitize"
Cohesion: 0.09
Nodes (66): checkEmployeeTarget(), directions, meetingBrief(), verifiedReferences(), changeTeam(), id, patch, revision (+58 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (96): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+88 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.10
Nodes (47): recoverMetadataPark(), assertDescriptionScope(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+39 more)

### Community 5 - "StageResult"
Cohesion: 0.05
Nodes (108): reviewedImplementer(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), recordJobApproach() (+100 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (106): KnowledgeActivity, KnowledgeActivityPage, OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+98 more)

### Community 7 - "write-boundary.ts"
Cohesion: 0.04
Nodes (104): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+96 more)

### Community 8 - "AssignmentKnowledge.tsx"
Cohesion: 0.18
Nodes (17): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+9 more)

### Community 9 - "digest"
Cohesion: 0.03
Nodes (106): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+98 more)

### Community 10 - "Store"
Cohesion: 0.02
Nodes (205): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), cleanupDeliveryScratch(), scratchInstructions(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds() (+197 more)

### Community 11 - "officeTime"
Cohesion: 0.07
Nodes (94): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+86 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (79): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+71 more)

### Community 13 - "project-graphql.ts"
Cohesion: 0.09
Nodes (65): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+57 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (100): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+92 more)

### Community 15 - "backlog-promotion.ts"
Cohesion: 0.08
Nodes (70): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+62 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (57): cleanupDue(), retryCandidateCleanup(), promotionBase(), promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+49 more)

### Community 17 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (27): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema (+19 more)

### Community 18 - "store.ts"
Cohesion: 0.04
Nodes (111): readBoundResult(), inspect(), draftStoppedByInvestigation(), isInvestigationClaim(), DraftAdmission, ref(), unsettledFor(), assertOriginal() (+103 more)

### Community 19 - ".getEffect"
Cohesion: 0.07
Nodes (45): resumeParked(), published(), diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, writerRefused(), writerSuccessor() (+37 more)

### Community 20 - "LessonsPanel.tsx"
Cohesion: 0.08
Nodes (44): reviewWindow, lessonDecisionState(), OutboxLessonDecision(), save(), evidenceText(), field(), jsonString(), opening() (+36 more)

### Community 21 - "GitHubDelivery"
Cohesion: 0.05
Nodes (63): recordCandidateCleanup(), CandidateRemoval, notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), adoptedQuotaWriter(), deliveryHumanHeld() (+55 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (66): canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume(), ResumeAdmission (+58 more)

### Community 23 - "park-writes.ts"
Cohesion: 0.08
Nodes (68): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, activeMetadataPark() (+60 more)

### Community 24 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift() (+1 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+58 more)

### Community 26 - "it-specialist.ts"
Cohesion: 0.13
Nodes (23): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+15 more)

### Community 27 - "App.tsx"
Cohesion: 0.04
Nodes (64): activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App(), BrainWorkspace (+56 more)

### Community 28 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader (+67 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+59 more)

### Community 30 - "Effects"
Cohesion: 0.09
Nodes (65): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+57 more)

### Community 31 - "process.ts"
Cohesion: 0.08
Nodes (51): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+43 more)

### Community 32 - "deploy.ts"
Cohesion: 0.06
Nodes (79): project, [projectId, jobId, ...extra], Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects (+71 more)

### Community 33 - "incidents.ts"
Cohesion: 0.08
Nodes (36): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+28 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (65): [cmd,...rawArgs], AppTrialCommandIO, record(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath() (+57 more)

### Community 35 - "delivery-repairs.ts"
Cohesion: 0.08
Nodes (60): hasOrdinaryLaneWrite(), CheckoutMismatch, removeAdoptedClone(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+52 more)

### Community 36 - "github.ts"
Cohesion: 0.08
Nodes (49): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+41 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+57 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 39 - "scan.ts"
Cohesion: 0.13
Nodes (38): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, hash() (+30 more)

### Community 40 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (48): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery, publishedClosingIssues() (+40 more)

### Community 41 - "learningDigest"
Cohesion: 0.08
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode, GraphPage (+30 more)

### Community 42 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+49 more)

### Community 43 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (34): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+26 more)

### Community 44 - "telemetry/subscription/boundary.ts"
Cohesion: 0.06
Nodes (55): examples(), rehearsal(), replayTime, assertModelOverrides(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+47 more)

### Community 45 - "shared.ts"
Cohesion: 0.04
Nodes (99): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, runHarnessStage() (+91 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 47 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+17 more)

### Community 48 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (59): planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+51 more)

### Community 49 - "features/commands.ts"
Cohesion: 0.17
Nodes (37): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait() (+29 more)

### Community 50 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (28): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt (+20 more)

### Community 51 - "office-lessons.ts"
Cohesion: 0.08
Nodes (59): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+51 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 53 - "github.ts"
Cohesion: 0.09
Nodes (29): withGitHubOperation(), checkProvenance(), carry(), GitHubMonitor, Field, issueBoardValue(), Option, Project (+21 more)

### Community 54 - "features/workflow.ts"
Cohesion: 0.15
Nodes (12): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+4 more)

### Community 55 - "pr-metadata.ts"
Cohesion: 0.14
Nodes (25): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+17 more)

### Community 56 - "ref_node_fs"
Cohesion: 0.03
Nodes (246): closeoutReceipt(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+238 more)

### Community 57 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (59): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+51 more)

### Community 58 - "config.ts"
Cohesion: 0.11
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget(), classifyFeatureFailure() (+24 more)

### Community 59 - "track-alerts.ts"
Cohesion: 0.14
Nodes (23): observeCoveredAlert(), fixedPrewriter(), Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS (+15 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (39): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+31 more)

### Community 61 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "engine.ts"
Cohesion: 0.06
Nodes (14): noQuotaHold, ResumeProject, AzureMonitor, JiraOperations, checkMail(), drainMail(), requestMail(), enableNightly() (+6 more)

### Community 64 - "knowledge.ts"
Cohesion: 0.08
Nodes (32): LessonBrainAudit, LessonBrainOverlap, CheckedMethod, Input, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema (+24 more)

### Community 65 - "HistoryRefusal"
Cohesion: 0.07
Nodes (48): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+40 more)

### Community 66 - "sync-incidents.ts"
Cohesion: 0.08
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), displayFailure(), digest() (+40 more)

### Community 67 - "work-results.ts"
Cohesion: 0.12
Nodes (19): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+11 more)

### Community 68 - "ref_zod"
Cohesion: 0.10
Nodes (42): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+34 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 70 - "DailyCTO.tsx"
Cohesion: 0.14
Nodes (20): Briefing(), ReviewTable(), Thread(), useTeam(), change(), CTOReview(), goalState, DailyCTO() (+12 more)

### Community 71 - "stale-base-update.ts"
Cohesion: 0.05
Nodes (100): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+92 more)

### Community 72 - "sign-in-unpark.ts"
Cohesion: 0.09
Nodes (34): MAX_SIGN_IN_UNPARKS, originalCase(), refusal, latestQA(), QACoverage, qaCoverage(), same(), Tested (+26 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (51): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run, SAVE_REFUSALS (+43 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 75 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (30): [id, job, ...extra], project, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), AlertContext, observeOriginal() (+22 more)

### Community 76 - "timed-statements.ts"
Cohesion: 0.09
Nodes (21): LARGE_KEY_CHARS, plain(), RedactedEntries, redactEntries(), PartRow, partSize(), StateParts, StoreTiming (+13 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (62): original(), BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding() (+54 more)

### Community 78 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 79 - "offices.ts"
Cohesion: 0.07
Nodes (17): QuestionNotifications, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+9 more)

### Community 80 - "publish-pr.ts"
Cohesion: 0.10
Nodes (34): retryRead(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished(), correctionPush() (+26 more)

### Community 81 - "cx"
Cohesion: 0.12
Nodes (34): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+26 more)

### Community 82 - "replay.ts"
Cohesion: 0.08
Nodes (34): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+26 more)

### Community 83 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+21 more)

### Community 84 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+38 more)

### Community 86 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (38): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+30 more)

### Community 87 - "bot-redo/ledger.ts"
Cohesion: 0.14
Nodes (24): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment() (+16 more)

### Community 88 - "assignment-prompt.ts"
Cohesion: 0.16
Nodes (16): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+8 more)

### Community 89 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 90 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (88): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+80 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (34): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+26 more)

### Community 92 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (43): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+35 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.10
Nodes (35): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+27 more)

### Community 94 - "ref_node_path"
Cohesion: 0.04
Nodes (77): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), read(), assessmentDomain, assessOriginal() (+69 more)

### Community 95 - "command"
Cohesion: 0.09
Nodes (34): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+26 more)

### Community 96 - "readBoundedNoFollowSync"
Cohesion: 0.23
Nodes (13): done(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+5 more)

### Community 97 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+33 more)

### Community 98 - "writer-recovery-view.ts"
Cohesion: 0.18
Nodes (18): quotaReplayBlocker(), restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate() (+10 more)

### Community 99 - "Outbox.tsx"
Cohesion: 0.12
Nodes (23): checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+15 more)

### Community 100 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 101 - "marker-correction.ts"
Cohesion: 0.10
Nodes (47): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+39 more)

### Community 102 - "publish-metadata.ts"
Cohesion: 0.23
Nodes (23): verifyCorrection(), assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment(), validateSaved(), metadataClaim() (+15 more)

### Community 103 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (33): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+25 more)

### Community 104 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (50): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+42 more)

### Community 105 - "bot-redo/request.ts"
Cohesion: 0.12
Nodes (48): MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), merge() (+40 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 107 - "initiative/candidate.ts"
Cohesion: 0.16
Nodes (24): employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft() (+16 more)

### Community 108 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 112 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative(), completedClaim() (+35 more)

### Community 113 - "original-git.ts"
Cohesion: 0.19
Nodes (25): Classification, fetchMissingTips(), MarkerObservation, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries() (+17 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 115 - "agents.ts"
Cohesion: 0.04
Nodes (92): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+84 more)

### Community 116 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (38): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons() (+30 more)

### Community 117 - "admit.ts"
Cohesion: 0.06
Nodes (60): controller, messages, ROLLOUT_MAX_BYTES, Provider, codexNotifyArguments(), account(), codexRevision(), emailAddress (+52 more)

### Community 118 - "activeEffectId"
Cohesion: 0.06
Nodes (90): basePreflightLane(), resumeBasePreflightBoard(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+82 more)

### Community 119 - "observe-assignments.ts"
Cohesion: 0.22
Nodes (22): deliveryIntakeBlocker(), admissionBlocker(), intakeControls(), automaticPickupStatus(), promotionWait(), enrolled(), latestAssessment(), needsPromotionSuccessor() (+14 more)

### Community 120 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+48 more)

### Community 121 - "checkedProjectKey"
Cohesion: 0.06
Nodes (68): assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+60 more)

### Community 122 - "readRepo"
Cohesion: 0.19
Nodes (21): assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert(), targetOid() (+13 more)

### Community 123 - "projects.ts"
Cohesion: 0.05
Nodes (71): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+63 more)

### Community 124 - "run.ts"
Cohesion: 0.13
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "outbox.ts"
Cohesion: 0.06
Nodes (54): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+46 more)

### Community 127 - "index.ts"
Cohesion: 0.07
Nodes (27): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+19 more)

### Community 128 - "refresh.cjs"
Cohesion: 0.26
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 129 - "retired-completion.ts"
Cohesion: 0.11
Nodes (23): CheckpointEligibility, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR, publishedWorkCleanedUp() (+15 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 131 - "ref_zod"
Cohesion: 0.09
Nodes (42): commit, comparison, sha, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+34 more)

### Community 132 - "observe-prs.ts"
Cohesion: 0.18
Nodes (22): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+14 more)

### Community 133 - "notifications.ts"
Cohesion: 0.05
Nodes (50): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+42 more)

### Community 134 - "service-health.ts"
Cohesion: 0.09
Nodes (29): quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure (+21 more)

### Community 135 - "workflow-audit/audit.ts"
Cohesion: 0.13
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 136 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (20): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, releaseMarkerStop() (+12 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.10
Nodes (39): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+31 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (30): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+22 more)

### Community 139 - "publisher-wait.ts"
Cohesion: 0.19
Nodes (12): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+4 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 141 - "sanitize"
Cohesion: 0.06
Nodes (46): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+38 more)

### Community 142 - "action-facts.ts"
Cohesion: 0.21
Nodes (13): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+5 more)

### Community 143 - "retry-entry.ts"
Cohesion: 0.19
Nodes (22): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+14 more)

### Community 144 - "display-check.ts"
Cohesion: 0.06
Nodes (73): actionFacts(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+65 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (59): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+51 more)

### Community 149 - "project-bindings.ts"
Cohesion: 0.07
Nodes (53): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+45 more)

### Community 150 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (24): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+16 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (23): checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs(), graphifyPath, id (+15 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 154 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 155 - "close-office-improvement.ts"
Cohesion: 0.17
Nodes (19): displayDescendant(), inHistoryOf(), regression(), FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY (+11 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 157 - "retire-backlogged.ts"
Cohesion: 0.16
Nodes (13): initialBacklog(), initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged() (+5 more)

### Community 158 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 159 - ".emit"
Cohesion: 0.05
Nodes (57): configureChannelNotices(), configureNotices(), ConversationRetry, reconcileConversation(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+49 more)

### Community 160 - "EffectIntent"
Cohesion: 0.06
Nodes (47): PublicationReceipt, changeDigest(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+39 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 162 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 163 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 165 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 166 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 167 - "control-store.ts"
Cohesion: 0.15
Nodes (9): Clock, DATA, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (36): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+28 more)

### Community 169 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 170 - "ITDeskBlockers.tsx"
Cohesion: 0.25
Nodes (12): assignmentDiagnostics(), diagnosticContext(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers() (+4 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 172 - "validTicket"
Cohesion: 0.22
Nodes (15): telemetryRoute(), TelemetryRow, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 173 - "discovery-recovery.ts"
Cohesion: 0.24
Nodes (6): Assessment, ownedArtifact(), Ownership, rawHash(), BrainStatusSchema, identity

### Community 174 - "supersedingDelivery"
Cohesion: 0.23
Nodes (11): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), settledSlackReadback(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+3 more)

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 176 - "api-routes.ts"
Cohesion: 0.13
Nodes (26): alertScanHealth(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, ServiceContext, codeGraphBlob() (+18 more)

### Community 177 - "features.ts"
Cohesion: 0.11
Nodes (33): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), GitHubFeaturePublisher, planningContext(), DeliveryPreflight (+25 more)

### Community 178 - "effect.ts"
Cohesion: 0.05
Nodes (90): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+82 more)

### Community 179 - "publish-refresh.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 180 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 182 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "windowFor"
Cohesion: 0.60
Nodes (5): windowFor(), date(), index(), invalid(), take()

### Community 185 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 186 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "return-to-pickup.ts"
Cohesion: 0.20
Nodes (17): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+9 more)

### Community 191 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 192 - "daily-cto.ts"
Cohesion: 0.07
Nodes (37): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+29 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "publisher-target.ts"
Cohesion: 0.31
Nodes (10): inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherTarget(), PublisherTargetNotClean, requireClean(), stalePublisher() (+2 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 198 - "work-results/scheduled.ts"
Cohesion: 0.33
Nodes (9): runEvidence(), group(), earlier(), Lineage, Root, runKey(), scheduled(), lineage() (+1 more)

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 200 - "transport.ts"
Cohesion: 0.20
Nodes (7): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, WorkflowAuditTransport, DocumentMetadata, KnowledgeDocumentText

### Community 201 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+38 more)

### Community 202 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 205 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 211 - "launch-profile.ts"
Cohesion: 0.47
Nodes (6): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 212 - "readback-handoff.ts"
Cohesion: 0.28
Nodes (7): maintenanceCoveragePassed(), maintenanceCoverageSchema(), MaintenanceReadback, Observation, Packet, priorCheck(), readbackHandoff()

### Community 213 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 214 - "executable-acl.ts"
Cohesion: 0.38
Nodes (5): aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants(), Inode, reader

### Community 215 - "normalize-question.ts"
Cohesion: 0.57
Nodes (5): normalizeRound(), folded(), normalizeQuestion(), optionId(), RawQuestion

### Community 216 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 217 - "observed.ts"
Cohesion: 0.08
Nodes (43): recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), observeComparisonInputs(), Assignment, CheckedInput (+35 more)

### Community 218 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "retest-dispositions.ts"
Cohesion: 0.67
Nodes (3): Carried, findingsOwedToRetest(), missingRetestDispositions()

### Community 220 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (21): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), JudgeResumesInput, ResumeArrivalsInput, absent() (+13 more)

### Community 221 - "limitFindings"
Cohesion: 0.83
Nodes (4): limitFindings(), apply(), reserve(), selection()

### Community 225 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 230 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (57): candidateWorkspaceEnvironment(), withHarnessWork(), suppliedInstructionsCodexArguments(), prepareExposure(), LOCAL_BINDINGS, resolveModelRoute(), labels, toolActivity() (+49 more)

### Community 238 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `ticket-stage-runner.ts`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `write-boundary.ts`, `digest`, `project-graphql.ts`, `OfficeSnapshot`, `backlog-promotion.ts`, `assignment-poll.ts`, `store.ts`, `.getEffect`, `GitHubDelivery`, `resume-arrivals.ts`, `park-writes.ts`, `evidence-artifacts.ts`, `it-specialist.ts`, `run-accounting.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `deploy.ts`, `delivery-repairs.ts`, `github.ts`, `stopped-record.ts`, `conversations/conversations.ts`, `linked-pickup.ts`, `learningDigest`, `delivery-retry.ts`, `goal-reporting.ts`, `shared.ts`, `incidents/routes.ts`, `features/commands.ts`, `conversations/slack.ts`, `office-lessons.ts`, `github.ts`, `features/workflow.ts`, `pr-metadata.ts`, `ref_node_fs`, `vendor-readback-action.ts`, `config.ts`, `track-alerts.ts`, `scheduled-captures.ts`, `jira-azure/issue-publication.ts`, `engine.ts`, `knowledge.ts`, `HistoryRefusal`, `cms-handoff/capture.ts`, `stale-base-update.ts`, `sign-in-unpark.ts`, `read-only-stop.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `timed-statements.ts`, `source-review-evidence.ts`, `offices.ts`, `publish-pr.ts`, `scheduled-work.ts`, `bot-redo/ledger.ts`, `assignment-prompt.ts`, `admit-improvement.ts`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `ref_node_path`, `command`, `readBoundedNoFollowSync`, `judge-resumes.ts`, `writer-recovery-view.ts`, `marker-correction.ts`, `coordination-pump.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `initiative/candidate.ts`, `scheduler.ts`, `failed-native-archive.ts`, `original-git.ts`, `agents.ts`, `weekly-rollup.ts`, `activeEffectId`, `observe-assignments.ts`, `blocker-followups.ts`, `checkedProjectKey`, `readRepo`, `projects.ts`, `run.ts`, `outbox.ts`, `retired-completion.ts`, `notifications.ts`, `time-scope.ts`, `cost-ledger.ts`, `sanitize`, `action-facts.ts`, `retry-entry.ts`, `session-bridge.ts`, `ticket-evidence.ts`, `project-bindings.ts`, `poll-timings.ts`, `indeterminate`, `close-office-improvement.ts`, `retire-backlogged.ts`, `record-push.ts`, `.emit`, `EffectIntent`, `control-store.ts`, `ITDeskBlockers.tsx`, `source-review-boundary.ts`, `validTicket`, `discovery-recovery.ts`, `supersedingDelivery`, `api-routes.ts`, `features.ts`, `effect.ts`, `push-credentials.ts`, `return-to-pickup.ts`, `daily-cto.ts`, `observed.ts`, `redact-evidence.ts`, `worker-runtime.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05950413223140496 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `recovery-read-scope.ts` to `assignment-poll.ts`, `call-scope.ts`, `poll-timings.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `ticket-stage-runner.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05855263157894737 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `run-retrospective.ts`, `ticket-stage-runner.ts`, `retired-completion.ts`, `trial-pr-edit.ts`, `metadata-admission.ts`, `notifications.ts`, `StageResult`, `observe-prs.ts`, `release-marker-stop.ts`, `digest`, `Store`, `officeTime`, `call-scope.ts`, `project-graphql.ts`, `OfficeSnapshot`, `retry-entry.ts`, `assignment-poll.ts`, `backlog-promotion.ts`, `store.ts`, `GitHubDelivery`, `resume-arrivals.ts`, `park-writes.ts`, `it-specialist.ts`, `retire-backlogged.ts`, `record-push.ts`, `delivery-repairs.ts`, `stopped-record.ts`, `scan.ts`, `linked-pickup.ts`, `readiness/failed-check-diagnosis.ts`, `delivery-retry.ts`, `goal-reporting.ts`, `discovery-recovery.ts`, `features.ts`, `effect.ts`, `conversations/slack.ts`, `ref_node_fs`, `vendor-readback-action.ts`, `track-alerts.ts`, `return-to-pickup.ts`, `publisher-target.ts`, `stale-base-update.ts`, `sign-in-unpark.ts`, `recovery-read-scope.ts`, `retire-bot-closed-pr.ts`, `covered-alert/observe.ts`, `publish-pr.ts`, `github-check-selection.ts`, `scheduled-work.ts`, `bot-redo/ledger.ts`, `ref_node_path`, `command`, `writer-recovery-view.ts`, `marker-correction.ts`, `worker-runtime.ts`, `publish-metadata.ts`, `coordination-pump.ts`, `bot-redo/request.ts`, `initiative/candidate.ts`, `scheduler.ts`, `original-git.ts`, `activeEffectId`, `checkedProjectKey`, `readRepo`, `outbox.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.08919753086419753 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.055036855036855035 - nodes in this community are weakly interconnected._