# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1892 files · ~857,860 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10587 nodes · 49111 edges · 214 communities (205 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1514 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `180ef1b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- digest
- post-conflict-preparation.ts
- process.ts
- TicketJob
- cx
- weekly-rollup.ts
- index.tsx
- OfficeSnapshot
- recover-it-handoff.ts
- coordination.ts
- github/issue-publication.ts
- features.ts
- repair-activation.ts
- marker-correction.ts
- handsOff
- deploy.ts
- board-preflight.ts
- worker-runtime.ts
- decide-review.ts
- call-scope.ts
- github-readiness.ts
- run-retrospective.ts
- App.tsx
- MapView.tsx
- ref_node_path
- accept-stage-result.ts
- record-trigger.ts
- metadata-recheck-cards.ts
- daily-cto.ts
- covered-alert/observe.ts
- follow-operations.ts
- api-routes.ts
- run.ts
- ticket-stage-runner.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- index.ts
- requireProof
- incidents.ts
- delivery-retry.ts
- ref_zod
- judge-resumes.ts
- .transaction
- assignment-poll.ts
- Store
- engine.ts
- write-boundary.ts
- investigations/ledger.ts
- agents.ts
- ownedPath
- features/commands.ts
- EvidencePacket.tsx
- reconcileGitHubWrite
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- assignments.ts
- pre-tool-command-inventory.py
- jiraBinding
- cms-handoff/capture.ts
- conversations/conversations.ts
- vendor-readback-action.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- workKey
- incidents/routes.ts
- scheduled-work.ts
- state-parts.ts
- Ticket
- trial-comment.ts
- continue-unsealed-qa.ts
- cx
- release-marker-stop.ts
- state-parts.ts
- http/commands.ts
- blocker-followups.ts
- OfficeProject
- run-accounting.ts
- Role
- bare-value.ts
- provider-observation.ts
- app-trial.ts
- work.ts
- office-lessons.ts
- repair-session.ts
- github.ts
- preferences-store.ts
- HistoryRefusal
- source-review-evidence.ts
- it-specialist.ts
- store/effects.ts
- offices.ts
- retire-backlogged.ts
- repair-selection.ts
- jira-attempts.ts
- controller-runtime.ts
- file-lesson-issue.ts
- classify-marked-commits.ts
- attested-metadata-intent.ts
- projectPolicy
- Coordinator
- service-plist.ts
- quota-writer-attribution.ts
- github-check-selection.ts
- jira-stage.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- cost-ledger.ts
- RecoveryReadEvidence
- request-contract.ts
- telemetry.ts
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- installation-token.ts
- ref_node_crypto
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- transport.ts
- OfficeSnapshot
- trial-checkpoint.ts
- resume-after-sign-in.ts
- scheduled-features.ts
- on-merge-sync.cjs
- sanitize
- HistoryBudget
- TicketJob
- harness-baseline.ts
- QuestionStepper.tsx
- original-git.ts
- accessibility-sources.ts
- projects.ts
- it-report.ts
- spawn-command.ts
- viewer.js
- workflow-recovery-audit.ts
- poll-timings.ts
- session-context-file.ts
- notifications.ts
- TelemetryPanel.tsx
- archive-plan.cjs
- session-scope.ts
- scheduler.ts
- session-context-file.ts
- repoRoot
- vendor-issue-operator.ts
- contract.ts
- dates.cjs
- session-scope.ts
- github-calls.ts
- audit.ts
- recorded-gh-command.ts
- json
- evidence-packet.ts
- recover-read-only.ts
- app-config.ts
- checkout-status.ts
- security.ts
- plans.cjs
- codex-rollout.ts
- inspect.ts
- interrupted-work-recovery.ts
- observed.ts
- FeatureWorkflow
- recover-source-scan.ts
- reconcile-merges.cjs
- unblock-brief.ts
- telemetry/report.ts
- excerpts.ts
- reconcile-merges.cjs
- unsent-time.ts
- shared.ts
- pre-push-boundary.ts
- release-marker-policy.ts
- resume-control.ts
- LiveSession
- pre-tool-vendor-readback.ts
- GitHubOperations
- retry-lane-readback.ts
- Outbox.tsx
- holdReason
- select-attempt.ts
- continue-access-only-plan.ts
- seeded-office-lessons.ts
- project-graphql.ts
- detail-html.cjs
- live-reach.ts
- deploy-command.ts
- serve-graph.cjs
- wait-idle.ts
- candidate-build.ts
- command-registry.ts
- validate_pr_body.cjs
- run-evidence.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- routing.js
- LessonsPanel.tsx
- qa-plan-retry.ts
- slack-supersession.ts
- session-snapshot-cleanup.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 727 edges
2. `TicketJob` - 408 edges
3. `digest()` - 323 edges
4. `command()` - 225 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 156 edges
10. `StageResult` - 146 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (214 total, 9 thin omitted)

### Community 0 - "digest"
Cohesion: 0.04
Nodes (128): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), verifyQuotaWriterReview(), quotaProposal() (+120 more)

### Community 1 - "post-conflict-preparation.ts"
Cohesion: 0.08
Nodes (49): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+41 more)

### Community 2 - "process.ts"
Cohesion: 0.04
Nodes (84): [id, job, ...extra], project, Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+76 more)

### Community 3 - "TicketJob"
Cohesion: 0.04
Nodes (134): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, retryRead(), runHarnessStage(), acceptedConflictUpdate() (+126 more)

### Community 4 - "cx"
Cohesion: 0.06
Nodes (111): SendMessage, FeatureList(), FeatureWorkspace(), ServiceHealthPanel(), ServiceHealthRow(), goalKey(), GoalList(), card() (+103 more)

### Community 5 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): learningMetrics(), learningSignals(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+27 more)

### Community 6 - "index.tsx"
Cohesion: 0.06
Nodes (85): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+77 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (123): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), projectOutbox(), item(), syncOutbox() (+115 more)

### Community 8 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 9 - "coordination.ts"
Cohesion: 0.08
Nodes (60): reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+52 more)

### Community 10 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (28): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same(), contentSchema() (+20 more)

### Community 11 - "features.ts"
Cohesion: 0.06
Nodes (73): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+65 more)

### Community 12 - "repair-activation.ts"
Cohesion: 0.13
Nodes (41): ActiveEntry, RouteEntry, checkpointPublisher(), appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+33 more)

### Community 13 - "marker-correction.ts"
Cohesion: 0.13
Nodes (34): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+26 more)

### Community 14 - "handsOff"
Cohesion: 0.07
Nodes (82): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+74 more)

### Community 15 - "deploy.ts"
Cohesion: 0.08
Nodes (64): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+56 more)

### Community 16 - "board-preflight.ts"
Cohesion: 0.07
Nodes (75): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog(), laneEffectKey() (+67 more)

### Community 17 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (52): candidateWorkspaceEnvironment(), assignmentSubject(), contextPacket(), sessionReceipt(), resolveModelRoute(), labels, toolActivity(), workerActivity() (+44 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), byteDigest() (+92 more)

### Community 19 - "call-scope.ts"
Cohesion: 0.06
Nodes (56): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+48 more)

### Community 20 - "github-readiness.ts"
Cohesion: 0.07
Nodes (79): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), subjectEffects(), publishedClosingIssues(), approveMerge() (+71 more)

### Community 21 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (59): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlap(), brainOverlapQuery(), clip(), fits() (+51 more)

### Community 22 - "App.tsx"
Cohesion: 0.03
Nodes (83): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+75 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.04
Nodes (79): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+71 more)

### Community 24 - "ref_node_path"
Cohesion: 0.06
Nodes (50): file, folder, logs, root, qualify(), removeAdoptedClone(), HarnessControl, withHarnessWork() (+42 more)

### Community 25 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (101): currentBoundWorker(), findingsBlock(), withoutReviewAdvisories(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+93 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.07
Nodes (73): bindLegacyRetries(), LEGACY_LIMIT, learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES (+65 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (97): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+89 more)

### Community 28 - "daily-cto.ts"
Cohesion: 0.05
Nodes (44): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+36 more)

### Community 29 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (78): assessmentDomain, assessmentSubject(), assessOriginal(), hash, payload, row, coveredAuthority(), matchesCoveredCloseIntent() (+70 more)

### Community 30 - "follow-operations.ts"
Cohesion: 0.05
Nodes (92): displayBinding(), displayBySubject(), displayFailure(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual() (+84 more)

### Community 31 - "api-routes.ts"
Cohesion: 0.14
Nodes (20): implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git() (+12 more)

### Community 32 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 33 - "ticket-stage-runner.ts"
Cohesion: 0.04
Nodes (106): waitingStep(), afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded() (+98 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+50 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.07
Nodes (59): [cmd,...rawArgs], ghConfigIsCurrent(), AppTrialCommandIO, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+51 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (55): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+47 more)

### Community 37 - "index.ts"
Cohesion: 0.06
Nodes (44): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+36 more)

### Community 38 - "requireProof"
Cohesion: 0.04
Nodes (140): Execute, keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS (+132 more)

### Community 39 - "incidents.ts"
Cohesion: 0.04
Nodes (126): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, currentContract(), Finding, finding(), readback (+118 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (46): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+38 more)

### Community 41 - "ref_zod"
Cohesion: 0.05
Nodes (65): ActionFact, ActionFactSchema, repairSubject(), checkIncidents(), incident, ledger, ObservedIncident, Owners (+57 more)

### Community 42 - "judge-resumes.ts"
Cohesion: 0.04
Nodes (80): eventId(), PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole() (+72 more)

### Community 43 - ".transaction"
Cohesion: 0.11
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), verifyFeatureEnhance(), JiraFeaturePublisher, DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+26 more)

### Community 44 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): noticeState(), queueMergeNotice(), BACKLOG_PROMOTION, promotionEffects(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+40 more)

### Community 45 - "Store"
Cohesion: 0.05
Nodes (89): pendingQuotaWriter(), unreplayableQuotaWriter(), hasLaneEffect(), readBackLegacyLane(), Route, originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal() (+81 more)

### Community 46 - "engine.ts"
Cohesion: 0.07
Nodes (12): ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 47 - "write-boundary.ts"
Cohesion: 0.14
Nodes (26): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), GitHubIdentityRuntime, InstallationTokens, appToken() (+18 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (23): acceptedCompletionResolution(), investigationCandidates(), investigationId(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+15 more)

### Community 49 - "agents.ts"
Cohesion: 0.03
Nodes (91): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+83 more)

### Community 50 - "ownedPath"
Cohesion: 0.06
Nodes (43): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, privatePath(), readOriginalWriter(), inventory() (+35 more)

### Community 51 - "features/commands.ts"
Cohesion: 0.16
Nodes (26): commandFeature(), reviewQuestions(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+18 more)

### Community 52 - "EvidencePacket.tsx"
Cohesion: 0.13
Nodes (17): guidanceExcerpt(), ChatMarkdown(), ChatMarkdown, MessageText(), DocumentMetadata, documentText(), KnowledgeDocumentText, DocumentPreview() (+9 more)

### Community 53 - "reconcileGitHubWrite"
Cohesion: 0.05
Nodes (78): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), ensureTrackingIssue(), findTrackingIssue() (+70 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+32 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (54): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+46 more)

### Community 56 - "assignments.ts"
Cohesion: 0.06
Nodes (42): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+34 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 58 - "jiraBinding"
Cohesion: 0.07
Nodes (76): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+68 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (62): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+54 more)

### Community 61 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (35): currentOutbox(), refreshBacklogPromotionOutbox(), BacklogPromotionAction, WriterReads, vendorReadbackConversationHistory(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+27 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (62): automaticPickupStatus(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal() (+54 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (94): restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+86 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (55): LessonBrainAudit, LessonBrainOverlap, prepareExposure(), checkedProjectKey(), INSTALLED, installedLesson(), lessonRank(), priority() (+47 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 66 - "workKey"
Cohesion: 0.05
Nodes (80): continuationJsonArtifact(), continuationScope(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+72 more)

### Community 67 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (83): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+75 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (43): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+35 more)

### Community 69 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 70 - "Ticket"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.10
Nodes (44): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, readCommentId() (+36 more)

### Community 72 - "continue-unsealed-qa.ts"
Cohesion: 0.16
Nodes (19): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadHistory() (+11 more)

### Community 73 - "cx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 74 - "release-marker-stop.ts"
Cohesion: 0.12
Nodes (30): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+22 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 76 - "http/commands.ts"
Cohesion: 0.12
Nodes (23): configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), declineLessonIssue(), reactivateLesson(), retireLesson() (+15 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+43 more)

### Community 78 - "OfficeProject"
Cohesion: 0.09
Nodes (37): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+29 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.13
Nodes (25): BoundedRead, backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), codexPriceRef(), recordQuotaWriterSettings(), claudeAccounting() (+17 more)

### Community 80 - "Role"
Cohesion: 0.10
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 81 - "bare-value.ts"
Cohesion: 0.11
Nodes (35): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+27 more)

### Community 82 - "provider-observation.ts"
Cohesion: 0.16
Nodes (21): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+13 more)

### Community 83 - "app-trial.ts"
Cohesion: 0.23
Nodes (21): changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked(), TrialAccess (+13 more)

### Community 84 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 85 - "office-lessons.ts"
Cohesion: 0.08
Nodes (58): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+50 more)

### Community 86 - "repair-session.ts"
Cohesion: 0.27
Nodes (10): exclusive, held(), files(), invalid(), priorSessions(), rollouts(), repairSession(), proposalArgs() (+2 more)

### Community 87 - "github.ts"
Cohesion: 0.07
Nodes (31): boardReadFailure(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+23 more)

### Community 88 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 89 - "HistoryRefusal"
Cohesion: 0.09
Nodes (49): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+41 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (78): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+70 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.13
Nodes (23): replacedReadback(), boardPreflightCandidate(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoverBoardPreflights(), ITContext (+15 more)

### Community 92 - "store/effects.ts"
Cohesion: 0.24
Nodes (9): CommentReceipt, AppTrialResult, nextStep(), trialResult(), EffectVerification, verification(), WriterRefused, EffectVerificationReason (+1 more)

### Community 93 - "offices.ts"
Cohesion: 0.06
Nodes (26): ConversationRetry, QuestionNotifications, bindGitHubRunner(), GitHubCalls, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), collectCTOFacts() (+18 more)

### Community 94 - "retire-backlogged.ts"
Cohesion: 0.07
Nodes (52): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+44 more)

### Community 95 - "repair-selection.ts"
Cohesion: 0.08
Nodes (36): codexLogin(), evidence(), repairAvailability(), RepairQualification, RepairSessionInput, ModelRoute, effort, pin (+28 more)

### Community 96 - "jira-attempts.ts"
Cohesion: 0.09
Nodes (28): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+20 more)

### Community 97 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (17): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+9 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.06
Nodes (82): hasIssueBody(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches(), improvementEligible() (+74 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 100 - "attested-metadata-intent.ts"
Cohesion: 0.10
Nodes (29): effectId, input, queueAttestedMetadataReview(), sha256, verifyOriginalLead(), GitRead, nativeGitRead(), patchArgs (+21 more)

### Community 101 - "projectPolicy"
Cohesion: 0.07
Nodes (48): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+40 more)

### Community 102 - "Coordinator"
Cohesion: 0.08
Nodes (3): savePickup(), coordination(), Coordinator

### Community 103 - "service-plist.ts"
Cohesion: 0.12
Nodes (29): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+21 more)

### Community 104 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (16): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 105 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (67): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+59 more)

### Community 106 - "jira-stage.ts"
Cohesion: 0.07
Nodes (48): APPROACH_GUIDANCE, reviewInstructions(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, latestQA() (+40 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (19): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, ProviderStatusChecks, claudeSignedOut() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 109 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 110 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+18 more)

### Community 112 - "request-contract.ts"
Cohesion: 0.27
Nodes (9): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertWorkerSchema() (+1 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.09
Nodes (26): CodexRollout, CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+18 more)

### Community 114 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+31 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 118 - "installation-token.ts"
Cohesion: 0.17
Nodes (14): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, HttpsTransport, InstallationToken, normalized() (+6 more)

### Community 119 - "ref_node_crypto"
Cohesion: 0.22
Nodes (12): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+4 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 121 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 122 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 123 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 124 - "OfficeSnapshot"
Cohesion: 0.17
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), FeatureWorkspaceProps, itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+12 more)

### Community 125 - "trial-checkpoint.ts"
Cohesion: 0.22
Nodes (13): claimTrial(), cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint(), acquireDeployLock() (+5 more)

### Community 126 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 127 - "scheduled-features.ts"
Cohesion: 0.16
Nodes (22): featureById(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), FeaturePublisher, publishFeature(), DeliveryPreflight (+14 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 129 - "sanitize"
Cohesion: 0.07
Nodes (49): nextAttemptAt(), finishedSubjectResolution(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow() (+41 more)

### Community 131 - "TicketJob"
Cohesion: 0.03
Nodes (144): outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), writerRestartInstruction(), originalBoardWrite(), settleOriginalBoard() (+136 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 134 - "original-git.ts"
Cohesion: 0.11
Nodes (45): ClassifyInput, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+37 more)

### Community 135 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (33): disqualifiedPlacements, initialBacklogStatus(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding (+25 more)

### Community 136 - "projects.ts"
Cohesion: 0.05
Nodes (68): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), Assignment (+60 more)

### Community 137 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.13
Nodes (19): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+11 more)

### Community 139 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 140 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 141 - "poll-timings.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 143 - "notifications.ts"
Cohesion: 0.15
Nodes (17): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+9 more)

### Community 144 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): args, build, buildDisplay, TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage() (+31 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.09
Nodes (27): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+19 more)

### Community 147 - "scheduler.ts"
Cohesion: 0.07
Nodes (30): reconcileConversation(), retryCaseLaneReadback(), enqueueCaseReadback(), createFeature(), saveHumanAssignee(), queueGoalEvidenceRequest(), reconcileNativeDelivery(), PROJECT_LOCAL (+22 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 149 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 150 - "vendor-issue-operator.ts"
Cohesion: 0.24
Nodes (14): hasMarker(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode, Reads (+6 more)

### Community 151 - "contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 152 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 154 - "github-calls.ts"
Cohesion: 0.24
Nodes (6): Runner, AppPrincipals, AppReadiness, serviceAppPrincipals, serviceIdentity, AuthenticationCounters

### Community 155 - "audit.ts"
Cohesion: 0.09
Nodes (40): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+32 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 157 - "json"
Cohesion: 0.18
Nodes (12): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+4 more)

### Community 158 - "evidence-packet.ts"
Cohesion: 0.23
Nodes (10): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+2 more)

### Community 159 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 160 - "app-config.ts"
Cohesion: 0.11
Nodes (31): effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only(), parseGitHubApp() (+23 more)

### Community 161 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 162 - "security.ts"
Cohesion: 0.05
Nodes (50): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+42 more)

### Community 163 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 164 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 165 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 166 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 167 - "observed.ts"
Cohesion: 0.05
Nodes (71): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+63 more)

### Community 169 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (27): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+19 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.23
Nodes (15): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, overlaps() (+7 more)

### Community 171 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 172 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 173 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): attemptArchive(), descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "unsent-time.ts"
Cohesion: 0.25
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), clearUnsent(), dueUnsent(), markUnsent(), releaseUnsent() (+4 more)

### Community 176 - "shared.ts"
Cohesion: 0.07
Nodes (52): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+44 more)

### Community 177 - "pre-push-boundary.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 180 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 181 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (42): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+34 more)

### Community 182 - "GitHubOperations"
Cohesion: 0.15
Nodes (16): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+8 more)

### Community 183 - "retry-lane-readback.ts"
Cohesion: 0.29
Nodes (6): readerStage, laneRefusal, commit, evidence, selection, sha

### Community 184 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): OwnerStepItem, ownerStepItems(), signIn(), OwnerSteps, vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, Conversation() (+34 more)

### Community 185 - "holdReason"
Cohesion: 0.07
Nodes (67): DeliveryAuthorityInput, closeoutReceipt(), refreshMergeReview(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+59 more)

### Community 186 - "select-attempt.ts"
Cohesion: 0.29
Nodes (6): LogSelection, Selection, WorkflowLogAssignment, WorkflowLogGap, WorkflowLogInput, WorkflowLogOwner

### Community 187 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 188 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 189 - "project-graphql.ts"
Cohesion: 0.05
Nodes (95): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+87 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.38
Nodes (4): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 191 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 192 - "deploy-command.ts"
Cohesion: 0.09
Nodes (49): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+41 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 194 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 195 - "candidate-build.ts"
Cohesion: 0.10
Nodes (33): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+25 more)

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 198 - "run-evidence.ts"
Cohesion: 0.67
Nodes (3): comparable(), EvidenceOutcome, recordRunEvidence()

### Community 199 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 202 - "routing.js"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "LessonsPanel.tsx"
Cohesion: 0.15
Nodes (24): followUp(), BlockerFollowups(), evidenceText(), field(), jsonString(), opening(), LearningCoverage(), Evidence() (+16 more)

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "slack-supersession.ts"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 210 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 213 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 214 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `digest`, `post-conflict-preparation.ts`, `process.ts`, `TicketJob`, `weekly-rollup.ts`, `OfficeSnapshot`, `recover-it-handoff.ts`, `coordination.ts`, `github/issue-publication.ts`, `features.ts`, `repair-activation.ts`, `marker-correction.ts`, `handsOff`, `deploy.ts`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `github-readiness.ts`, `run-retrospective.ts`, `ref_node_path`, `accept-stage-result.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `daily-cto.ts`, `covered-alert/observe.ts`, `follow-operations.ts`, `api-routes.ts`, `run.ts`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `requireProof`, `incidents.ts`, `delivery-retry.ts`, `ref_zod`, `judge-resumes.ts`, `.transaction`, `assignment-poll.ts`, `engine.ts`, `write-boundary.ts`, `investigations/ledger.ts`, `agents.ts`, `ownedPath`, `features/commands.ts`, `reconcileGitHubWrite`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `assignments.ts`, `jiraBinding`, `cms-handoff/capture.ts`, `conversations/conversations.ts`, `vendor-readback-action.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `workKey`, `scheduled-work.ts`, `state-parts.ts`, `Ticket`, `trial-comment.ts`, `continue-unsealed-qa.ts`, `release-marker-stop.ts`, `http/commands.ts`, `blocker-followups.ts`, `OfficeProject`, `run-accounting.ts`, `provider-observation.ts`, `app-trial.ts`, `office-lessons.ts`, `github.ts`, `HistoryRefusal`, `source-review-evidence.ts`, `it-specialist.ts`, `store/effects.ts`, `offices.ts`, `retire-backlogged.ts`, `jira-attempts.ts`, `controller-runtime.ts`, `file-lesson-issue.ts`, `classify-marked-commits.ts`, `attested-metadata-intent.ts`, `projectPolicy`, `github-check-selection.ts`, `jira-stage.ts`, `cost-ledger.ts`, `request-contract.ts`, `jira-time.ts`, `observe-github-merges.ts`, `ref_node_crypto`, `session-bridge.ts`, `OfficeSnapshot`, `trial-checkpoint.ts`, `resume-after-sign-in.ts`, `scheduled-features.ts`, `sanitize`, `TicketJob`, `harness-baseline.ts`, `original-git.ts`, `accessibility-sources.ts`, `projects.ts`, `poll-timings.ts`, `notifications.ts`, `scheduler.ts`, `recover-read-only.ts`, `app-config.ts`, `inspect.ts`, `interrupted-work-recovery.ts`, `observed.ts`, `FeatureWorkflow`, `recover-source-scan.ts`, `reconcile-merges.cjs`, `unsent-time.ts`, `shared.ts`, `pre-push-boundary.ts`, `pre-tool-vendor-readback.ts`, `GitHubOperations`, `retry-lane-readback.ts`, `holdReason`, `continue-access-only-plan.ts`, `project-graphql.ts`, `run-evidence.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.044926040591675265 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `digest`, `post-conflict-preparation.ts`, `TicketJob`, `cx`, `original-git.ts`, `OfficeSnapshot`, `index.tsx`, `coordination.ts`, `marker-correction.ts`, `handsOff`, `board-preflight.ts`, `worker-runtime.ts`, `decide-review.ts`, `call-scope.ts`, `github-readiness.ts`, `run-retrospective.ts`, `scheduler.ts`, `ref_node_path`, `accept-stage-result.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `covered-alert/observe.ts`, `recovery-read-scope.ts`, `inspect.ts`, `interrupted-work-recovery.ts`, `incidents.ts`, `delivery-retry.ts`, `assignment-poll.ts`, `Store`, `shared.ts`, `pre-push-boundary.ts`, `ownedPath`, `reconcileGitHubWrite`, `retry-lane-readback.ts`, `assignments.ts`, `holdReason`, `project-graphql.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `workKey`, `scheduled-work.ts`, `release-marker-stop.ts`, `HistoryRefusal`, `it-specialist.ts`, `offices.ts`, `retire-backlogged.ts`, `attested-metadata-intent.ts`, `github-check-selection.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `post-conflict-preparation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08305084745762711 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `TicketJob`, `TicketJob`, `weekly-rollup.ts`, `original-git.ts`, `accessibility-sources.ts`, `projects.ts`, `coordination.ts`, `github/issue-publication.ts`, `features.ts`, `poll-timings.ts`, `notifications.ts`, `board-preflight.ts`, `deploy.ts`, `session-scope.ts`, `worker-runtime.ts`, `github-readiness.ts`, `ref_node_path`, `accept-stage-result.ts`, `follow-operations.ts`, `api-routes.ts`, `ticket-stage-runner.ts`, `index.ts`, `requireProof`, `observed.ts`, `FeatureWorkflow`, `recover-source-scan.ts`, `ref_zod`, `.transaction`, `Store`, `engine.ts`, `shared.ts`, `pre-push-boundary.ts`, `agents.ts`, `ownedPath`, `reconcileGitHubWrite`, `GitHubOperations`, `maintenance/maintenance.ts`, `assignments.ts`, `holdReason`, `jiraBinding`, `continue-access-only-plan.ts`, `cms-handoff/capture.ts`, `project-graphql.ts`, `pre-tool-vendor-readback.ts`, `deploy-command.ts`, `ref_node_crypto`, `workKey`, `incidents/routes.ts`, `candidate-build.ts`, `command-registry.ts`, `Ticket`, `continue-unsealed-qa.ts`, `http/commands.ts`, `OfficeProject`, `provider-observation.ts`, `office-lessons.ts`, `repair-session.ts`, `github.ts`, `source-review-evidence.ts`, `retire-backlogged.ts`, `repair-selection.ts`, `jira-attempts.ts`, `controller-runtime.ts`, `file-lesson-issue.ts`, `attested-metadata-intent.ts`, `projectPolicy`, `service-plist.ts`, `backup-stores.ts`, `cost-ledger.ts`, `jira-time.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `process.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03963963963963964 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.04153784110767576 - nodes in this community are weakly interconnected._