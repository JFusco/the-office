# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1937 files · ~878,064 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10807 nodes · 50554 edges · 219 communities (211 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1542 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6df3c03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- firstDiagnosticAssignment
- ref_node_path
- observe-prs.ts
- TicketJob
- decide-review.ts
- digest
- redact-evidence.ts
- activeEffectId
- index.tsx
- holdReason
- run-retrospective.ts
- park-writes.ts
- deploy.ts
- shared.ts
- App.tsx
- weekly-rollup.ts
- Offices
- observed.ts
- decide-review.ts
- metadata-recheck-cards.ts
- MapView.tsx
- repair-activation.ts
- features/workflow.ts
- ref_zod
- linked-pickup.ts
- ref_node_sqlite
- knowledge.ts
- writer-admission.ts
- EffectIntent
- marker-correction.ts
- accept-stage-result.ts
- admit-improvement.ts
- read-inventory.ts
- checkpoint-completion.ts
- ref_node_crypto
- .emit
- lesson-selection.ts
- project-binding-blocks.ts
- source-review-evidence.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- trial-proof.ts
- investigations/ledger.ts
- cto-collector.ts
- incidents.ts
- credential-spans.ts
- requireProof
- retire-backlogged.ts
- wait-idle.ts
- change-scope.ts
- enrollment-gate.ts
- stopped-record.ts
- AgentDesk.tsx
- project-bindings.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- LearningSubject
- Library.tsx
- repair-session.ts
- process.ts
- cms-handoff/capture.ts
- tracking-issue.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- quota-governor.ts
- audit.ts
- api-routes.ts
- github-check-selection.ts
- readBoundedBytesNoFollowSync
- hours-history.ts
- blocker-followups.ts
- publish-pr.ts
- CommandFailure
- call-scope.ts
- http/commands.ts
- incidents/routes.ts
- original-git.ts
- Conversation.tsx
- run-accounting.ts
- write-credential-scope.ts
- display-check.ts
- delivery-retry.ts
- engine.ts
- pre-tool-vendor-readback.ts
- workflow-log/capture.ts
- features.ts
- source-review-evidence.ts
- sanitize
- scheduler.ts
- outbox.ts
- Outbox.tsx
- source-scan-archive.ts
- read-only-stop.ts
- projectPolicy
- file-lesson-issue.ts
- classify-marked-commits.ts
- Ticket
- failed-native-archive.ts
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- setup-stop-cap.ts
- ticket-evidence.ts
- notifications.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- Goals.tsx
- ref_node_child_process
- audit-plan-candidates.cjs
- brain-maintenance.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- provider-observation.ts
- retrospective-triggers.ts
- publish-refresh.cjs
- resume-arrivals.ts
- refresh-issue-state.cjs
- enrollment-gate.ts
- provider-evidence.ts
- request.ts
- repair-freeze.ts
- github-readiness.ts
- index.ts
- intent.ts
- jira-stage.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- accessibility-sources.ts
- inspect.ts
- archive-plan.cjs
- run.ts
- conversations/slack.ts
- source-review-boundary.ts
- failed-native-files.ts
- .getEffect
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- covered-alert/observe.ts
- features.ts
- pr-conversation-comment.ts
- history-budget.ts
- session-scope.ts
- retrospective-facts.ts
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- controller-runtime.ts
- source-comparison-packet.ts
- pnpm-age-violation.ts
- installation-token.ts
- owned-artifact.ts
- telemetry/report.ts
- OfficeProject
- security.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- indeterminate
- poll-timings.ts
- github-delivery.ts
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- .transaction
- wiki-check.ts
- draft-provenance.ts
- follow-production.ts
- MaintenanceRun
- recover-it-handoff.ts
- call-ledger.ts
- accept-retrospective.ts
- retire-bot-closed-pr.ts
- serve-graph.cjs
- DeploymentFence
- brain/reader.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- pre-push-boundary.ts
- follow-deploy.ts
- claude-session-inventory.ts
- local-config.ts
- pr-transitions.ts
- resume-after-sign-in.ts
- serve-graph.cjs
- model-routes.ts
- unit-test-scope.mjs
- quota-writer-attribution.ts
- restoreInPlace
- it-report.ts
- session-snapshot-cleanup.ts
- document.ts
- dependabot-tracker-timeline.ts
- projects.ts
- repair-session-receipt.ts
- repair-tip.ts
- recover-read-only.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- install-service.mjs
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- harness-parked-card.ts
- evidence-text.ts
- validate_wiki_pr_body.cjs

## God Nodes (most connected - your core abstractions)
1. `Store` - 753 edges
2. `TicketJob` - 414 edges
3. `digest()` - 332 edges
4. `command()` - 233 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 195 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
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

## Communities (219 total, 8 thin omitted)

### Community 0 - "firstDiagnosticAssignment"
Cohesion: 0.26
Nodes (10): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), Selection, selectLogAttempt(), WorkflowLogAssignment, WorkflowLogGap (+2 more)

### Community 1 - "ref_node_path"
Cohesion: 0.03
Nodes (238): recoverCTOInput(), closeoutReceipt(), verifyQuotaWriterReview(), resumeReviewedMerge(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+230 more)

### Community 2 - "observe-prs.ts"
Cohesion: 0.15
Nodes (25): resumeProviderReviews(), observeFailedMergeChecks(), observe(), settleOwnerMergedStopped(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait() (+17 more)

### Community 3 - "TicketJob"
Cohesion: 0.07
Nodes (97): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+89 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (99): findingsBlock(), needsDecision(), assertRecoveredImplementationApproach(), recordJobApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+91 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (136): ctoInputIdentityMatches(), ctoInputRecovered(), namedRepairIds(), runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent() (+128 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.11
Nodes (20): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+12 more)

### Community 7 - "activeEffectId"
Cohesion: 0.07
Nodes (87): recheckBasePreflight(), initialBacklog(), readBackLegacyLane(), Lane, laneName(), MOVABLE, movableLane(), moveLane() (+79 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (103): TeamView, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation() (+95 more)

### Community 9 - "holdReason"
Cohesion: 0.06
Nodes (95): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+87 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (78): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), withDemand(), learningDigest(), captureLearning() (+70 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.08
Nodes (71): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+63 more)

### Community 12 - "deploy.ts"
Cohesion: 0.06
Nodes (94): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, writeControllerPin(), controllerStartFailure(), abandon() (+86 more)

### Community 13 - "shared.ts"
Cohesion: 0.03
Nodes (142): ConversationRetry, quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+134 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (77): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+69 more)

### Community 15 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (41): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson() (+33 more)

### Community 16 - "Offices"
Cohesion: 0.12
Nodes (4): QuestionNotifications, connectInitiative(), InFlightOperations, Offices

### Community 17 - "observed.ts"
Cohesion: 0.07
Nodes (72): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+64 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (97): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+89 more)

### Community 19 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (52): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+44 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.06
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge() (+53 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (77): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+69 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.08
Nodes (55): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+47 more)

### Community 23 - "ref_zod"
Cohesion: 0.04
Nodes (120): displayEnabled(), parseUniqueJson(), commit, comparison, sha, authorizeRepair(), Check, diagnosisOnly() (+112 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (99): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+91 more)

### Community 25 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+78 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.16
Nodes (21): recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, rememberWikiRepair(), ImprovementGrant (+13 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.12
Nodes (36): implementationLane(), promotionBase(), promotionEffects(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+28 more)

### Community 28 - "EffectIntent"
Cohesion: 0.07
Nodes (44): GitHubFeaturePublisher, PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), closingPull(), Handoff (+36 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+53 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (73): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+65 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (52): proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue(), find() (+44 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (55): writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+47 more)

### Community 33 - "checkpoint-completion.ts"
Cohesion: 0.13
Nodes (19): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+11 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.15
Nodes (40): packedConsumerPnpmRepair(), sha256(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume() (+32 more)

### Community 35 - ".emit"
Cohesion: 0.04
Nodes (79): currentOutbox(), MergeNotifications, reconcileNoticeConfirmations(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+71 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.07
Nodes (67): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+59 more)

### Community 37 - "project-binding-blocks.ts"
Cohesion: 0.13
Nodes (27): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), jiraTransitionPrompt() (+19 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (67): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+59 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (48): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+40 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (75): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+67 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (49): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+41 more)

### Community 42 - "trial-proof.ts"
Cohesion: 0.06
Nodes (66): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+58 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.13
Nodes (26): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+18 more)

### Community 44 - "cto-collector.ts"
Cohesion: 0.14
Nodes (24): githubPRDescription(), initiativeFacts(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+16 more)

### Community 45 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+44 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 47 - "requireProof"
Cohesion: 0.09
Nodes (64): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, withWriteCredential() (+56 more)

### Community 48 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (25): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+17 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "change-scope.ts"
Cohesion: 0.10
Nodes (34): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+26 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (55): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+47 more)

### Community 52 - "stopped-record.ts"
Cohesion: 0.07
Nodes (62): boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause() (+54 more)

### Community 53 - "AgentDesk.tsx"
Cohesion: 0.09
Nodes (45): TelemetryReport, PORTRAIT, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text() (+37 more)

### Community 54 - "project-bindings.ts"
Cohesion: 0.11
Nodes (30): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+22 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (38): deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), freshOwnershipRead(), requestPriority(), closedTicketReport() (+30 more)

### Community 57 - "service-health.ts"
Cohesion: 0.09
Nodes (28): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+20 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.08
Nodes (70): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+62 more)

### Community 59 - "LearningSubject"
Cohesion: 0.10
Nodes (25): knowledgeActivity(), assignmentKnowledge(), knowledgeChatPrompt(), chatRecords(), KnowledgeContext, storeKnowledgeSnapshot(), learningSignals(), AssignmentLookups (+17 more)

### Community 60 - "Library.tsx"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (39): repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+31 more)

### Community 62 - "process.ts"
Cohesion: 0.08
Nodes (41): ActionStores, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+33 more)

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (74): Execute, readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+66 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (52): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+44 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (33): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), resolveModelRoute(), labels (+25 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (55): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+47 more)

### Community 68 - "quota-governor.ts"
Cohesion: 0.10
Nodes (20): bindGitHubRunner(), Runner, GitHubCalls, credentialOptions(), CORE_RESERVE, PROBE_INTERVAL_MS, QuotaGovernor, QuotaRefusal (+12 more)

### Community 69 - "audit.ts"
Cohesion: 0.11
Nodes (29): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+21 more)

### Community 70 - "api-routes.ts"
Cohesion: 0.09
Nodes (40): initiativeRoute(), ITSpecialist, implementationContinuationRoute(), knowledgeActivityPage(), assignmentLookups, knowledgeRoute(), goalHistory(), DATA (+32 more)

### Community 71 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+21 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.05
Nodes (65): ledger, Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey() (+57 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.07
Nodes (52): Finding, Attempt, spentHours(), ticketNumber(), approval, binding, commit, entry (+44 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+43 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.06
Nodes (62): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+54 more)

### Community 76 - "CommandFailure"
Cohesion: 0.10
Nodes (22): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, Subscription (+14 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.07
Nodes (46): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), failed(), githubAuthError(), graphqlCounts() (+38 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.09
Nodes (31): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+23 more)

### Community 79 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (48): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+40 more)

### Community 80 - "original-git.ts"
Cohesion: 0.15
Nodes (35): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+27 more)

### Community 81 - "Conversation.tsx"
Cohesion: 0.10
Nodes (36): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+28 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.06
Nodes (54): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+46 more)

### Community 83 - "write-credential-scope.ts"
Cohesion: 0.17
Nodes (20): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+12 more)

### Community 84 - "display-check.ts"
Cohesion: 0.05
Nodes (79): ActionFact, ActionFactSchema, actionFacts(), currentContract(), finding(), readback, Source, stoppedAction() (+71 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+56 more)

### Community 86 - "engine.ts"
Cohesion: 0.04
Nodes (43): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+35 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+31 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.18
Nodes (16): supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap (+8 more)

### Community 89 - "features.ts"
Cohesion: 0.11
Nodes (38): reconcileConversation(), discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure(), automaticEnabled() (+30 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+33 more)

### Community 91 - "sanitize"
Cohesion: 0.06
Nodes (48): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+40 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.13
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 93 - "outbox.ts"
Cohesion: 0.07
Nodes (43): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+35 more)

### Community 94 - "Outbox.tsx"
Cohesion: 0.09
Nodes (22): checkpointWorkHistory(), runStatusLabels, SendMessage, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+14 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (26): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+18 more)

### Community 96 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (40): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped (+32 more)

### Community 97 - "projectPolicy"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.08
Nodes (32): assessmentSubject(), privateInventory(), readSavedState(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+24 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (38): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+30 more)

### Community 100 - "Ticket"
Cohesion: 0.08
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 101 - "failed-native-archive.ts"
Cohesion: 0.09
Nodes (37): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryAuthority(), nativeRecoveryEvidence() (+29 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "work.ts"
Cohesion: 0.05
Nodes (64): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), admitRepairWaits(), Covered (+56 more)

### Community 105 - "setup-stop-cap.ts"
Cohesion: 0.09
Nodes (34): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA() (+26 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+21 more)

### Community 107 - "notifications.ts"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+32 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.10
Nodes (45): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+37 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.10
Nodes (13): FeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+5 more)

### Community 114 - "Goals.tsx"
Cohesion: 0.10
Nodes (30): LessonsView(), CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+22 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "brain-maintenance.ts"
Cohesion: 0.15
Nodes (14): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+6 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (44): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+36 more)

### Community 122 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): az(), correlatedBuild(), alreadyObserved(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read (+19 more)

### Community 123 - "retrospective-triggers.ts"
Cohesion: 0.11
Nodes (30): bindLegacyRetries(), LEGACY_LIMIT, ownerDecision(), clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId() (+22 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (61): isDisplayRecovery(), eventId(), PacketInput, absent(), IncidentChange, IncidentLedger, Recorded, assessResumes() (+53 more)

### Community 126 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (26): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate() (+18 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (23): checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs(), graphifyPath, id (+15 more)

### Community 129 - "request.ts"
Cohesion: 0.13
Nodes (37): notOwned(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), matchesRedo(), RedoPayload, retirePreparation() (+29 more)

### Community 130 - "repair-freeze.ts"
Cohesion: 0.09
Nodes (48): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+40 more)

### Community 131 - "github-readiness.ts"
Cohesion: 0.15
Nodes (31): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+23 more)

### Community 132 - "index.ts"
Cohesion: 0.07
Nodes (24): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+16 more)

### Community 133 - "intent.ts"
Cohesion: 0.06
Nodes (56): enqueueMetadataRecovery(), hash, originalMetadataWorker(), PRMetadataRecoveryInput, GitRead, nativeGitRead(), patchArgs, savedImplementation() (+48 more)

### Community 134 - "jira-stage.ts"
Cohesion: 0.13
Nodes (24): reviewInstructions(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, applies() (+16 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (46): qualify(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+38 more)

### Community 139 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 142 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (24): slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+16 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 144 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 145 - ".getEffect"
Cohesion: 0.06
Nodes (54): Write, diagnosticProof(), recoverDiscovery(), scopeNote(), publishFeature(), GitHubOperations, AppOnly, executeAppOnly() (+46 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.14
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+24 more)

### Community 149 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (35): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix() (+27 more)

### Community 150 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+33 more)

### Community 151 - "pr-conversation-comment.ts"
Cohesion: 0.29
Nodes (10): REBASE, rebaseArgs(), rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl() (+2 more)

### Community 152 - "history-budget.ts"
Cohesion: 0.10
Nodes (19): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace() (+11 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "retrospective-facts.ts"
Cohesion: 0.11
Nodes (25): BrainOverlap, brainOverlap(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT, demandFacts() (+17 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (27): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+19 more)

### Community 158 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+10 more)

### Community 159 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.13
Nodes (30): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+22 more)

### Community 161 - "installation-token.ts"
Cohesion: 0.10
Nodes (20): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceAppPrincipals (+12 more)

### Community 162 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (26): unassigned(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), accountKey() (+18 more)

### Community 163 - "telemetry/report.ts"
Cohesion: 0.13
Nodes (24): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+16 more)

### Community 164 - "OfficeProject"
Cohesion: 0.14
Nodes (21): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+13 more)

### Community 165 - "security.ts"
Cohesion: 0.11
Nodes (21): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL (+13 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "indeterminate"
Cohesion: 0.08
Nodes (44): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+36 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "github-delivery.ts"
Cohesion: 0.03
Nodes (162): BasePreflightBoardRetry, readQuotaCandidate(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+154 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (17): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+9 more)

### Community 173 - ".transaction"
Cohesion: 0.09
Nodes (25): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), wakeFeature() (+17 more)

### Community 174 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 175 - "draft-provenance.ts"
Cohesion: 0.15
Nodes (22): closeoutRequestResolved(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), DraftProvenance (+14 more)

### Community 176 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 177 - "MaintenanceRun"
Cohesion: 0.11
Nodes (33): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+25 more)

### Community 178 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 179 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 180 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (19): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+11 more)

### Community 181 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 182 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 184 - "brain/reader.ts"
Cohesion: 0.13
Nodes (9): committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash, Note (+1 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 187 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 188 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (63): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+55 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "local-config.ts"
Cohesion: 0.21
Nodes (17): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+9 more)

### Community 191 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 192 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "model-routes.ts"
Cohesion: 0.15
Nodes (16): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), validModelSetting(), claudeArguments() (+8 more)

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (24): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+16 more)

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "dependabot-tracker-timeline.ts"
Cohesion: 0.23
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 202 - "projects.ts"
Cohesion: 0.19
Nodes (12): LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs() (+4 more)

### Community 203 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 204 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 205 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 216 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 217 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `ref_node_path`, `decide-review.ts`, `digest`, `activeEffectId`, `holdReason`, `run-retrospective.ts`, `park-writes.ts`, `deploy.ts`, `weekly-rollup.ts`, `Offices`, `observed.ts`, `decide-review.ts`, `metadata-recheck-cards.ts`, `repair-activation.ts`, `features/workflow.ts`, `ref_zod`, `linked-pickup.ts`, `ref_node_sqlite`, `knowledge.ts`, `writer-admission.ts`, `EffectIntent`, `marker-correction.ts`, `accept-stage-result.ts`, `admit-improvement.ts`, `checkpoint-completion.ts`, `ref_node_crypto`, `.emit`, `lesson-selection.ts`, `source-review-evidence.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `investigations/ledger.ts`, `cto-collector.ts`, `requireProof`, `retire-backlogged.ts`, `enrollment-gate.ts`, `stopped-record.ts`, `project-bindings.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `LearningSubject`, `process.ts`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `ref_node_crypto`, `worker-runtime.ts`, `api-routes.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `publish-pr.ts`, `CommandFailure`, `http/commands.ts`, `original-git.ts`, `run-accounting.ts`, `write-credential-scope.ts`, `display-check.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `features.ts`, `sanitize`, `scheduler.ts`, `outbox.ts`, `read-only-stop.ts`, `projectPolicy`, `file-lesson-issue.ts`, `Ticket`, `failed-native-archive.ts`, `pr-observation-graphql.ts`, `work.ts`, `setup-stop-cap.ts`, `ticket-evidence.ts`, `notifications.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `HistoryRefusal`, `JiraIssuePublisher`, `ref_node_child_process`, `brain-maintenance.ts`, `session-bridge.ts`, `daily-cto.ts`, `provider-observation.ts`, `resume-arrivals.ts`, `enrollment-gate.ts`, `request.ts`, `repair-freeze.ts`, `github-readiness.ts`, `intent.ts`, `jira-stage.ts`, `accessibility-sources.ts`, `inspect.ts`, `run.ts`, `conversations/slack.ts`, `source-review-boundary.ts`, `.getEffect`, `it-specialist.ts`, `covered-alert/observe.ts`, `pr-conversation-comment.ts`, `history-budget.ts`, `retrospective-facts.ts`, `recover-source-scan.ts`, `controller-runtime.ts`, `source-comparison-packet.ts`, `owned-artifact.ts`, `telemetry/report.ts`, `OfficeProject`, `indeterminate`, `poll-timings.ts`, `github-delivery.ts`, `ITDeskBlockers.tsx`, `.transaction`, `draft-provenance.ts`, `follow-production.ts`, `MaintenanceRun`, `recover-it-handoff.ts`, `accept-retrospective.ts`, `resume-after-sign-in.ts`, `dependabot-tracker-timeline.ts`, `recover-read-only.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.02871531126111647 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `ref_node_path`, `activeEffectId`, `deploy.ts`, `shared.ts`, `weekly-rollup.ts`, `observed.ts`, `metadata-recheck-cards.ts`, `repair-activation.ts`, `features/workflow.ts`, `ref_zod`, `ref_node_sqlite`, `EffectIntent`, `accept-stage-result.ts`, `admit-improvement.ts`, `checkpoint-completion.ts`, `.emit`, `source-review-evidence.ts`, `agents.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `requireProof`, `retire-backlogged.ts`, `change-scope.ts`, `project-bindings.ts`, `scheduled-work.ts`, `service-health.ts`, `project-bindings-config.ts`, `repair-session.ts`, `cms-handoff/capture.ts`, `worker-runtime.ts`, `quota-governor.ts`, `api-routes.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `publish-pr.ts`, `CommandFailure`, `call-scope.ts`, `http/commands.ts`, `incidents/routes.ts`, `original-git.ts`, `write-credential-scope.ts`, `display-check.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `features.ts`, `scheduler.ts`, `source-scan-archive.ts`, `projectPolicy`, `Ticket`, `failed-native-archive.ts`, `ticket-evidence.ts`, `notifications.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `JiraIssuePublisher`, `brain-maintenance.ts`, `session-bridge.ts`, `provider-observation.ts`, `repair-freeze.ts`, `github-readiness.ts`, `index.ts`, `intent.ts`, `accessibility-sources.ts`, `.getEffect`, `covered-alert/observe.ts`, `pr-conversation-comment.ts`, `recover-source-scan.ts`, `controller-runtime.ts`, `owned-artifact.ts`, `poll-timings.ts`, `github-delivery.ts`, `.transaction`, `wiki-check.ts`, `draft-provenance.ts`, `brain/reader.ts`, `follow-deploy.ts`, `repair-tip.ts`, `candidate-sandbox.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `ref_node_path`, `repair-freeze.ts`, `request.ts`, `decide-review.ts`, `digest`, `github-readiness.ts`, `activeEffectId`, `observe-prs.ts`, `holdReason`, `intent.ts`, `park-writes.ts`, `inspect.ts`, `run-retrospective.ts`, `conversations/slack.ts`, `App.tsx`, `TicketJob`, `decide-review.ts`, `metadata-recheck-cards.ts`, `it-specialist.ts`, `covered-alert/observe.ts`, `linked-pickup.ts`, `ref_node_sqlite`, `writer-admission.ts`, `marker-correction.ts`, `accept-stage-result.ts`, `pnpm-age-violation.ts`, `ref_node_crypto`, `.emit`, `github-delivery.ts`, `cto-collector.ts`, `draft-provenance.ts`, `retire-backlogged.ts`, `MaintenanceRun`, `stopped-record.ts`, `retire-bot-closed-pr.ts`, `scheduled-work.ts`, `tracking-issue.ts`, `ref_node_crypto`, `github-check-selection.ts`, `publish-pr.ts`, `CommandFailure`, `call-scope.ts`, `original-git.ts`, `delivery-retry.ts`, `harness-parked-card.ts`, `outbox.ts`, `classify-marked-commits.ts`, `notifications.ts`, `HistoryRefusal`, `retrospective-triggers.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `decide-review.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054749015748031496 - nodes in this community are weakly interconnected._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04327170005136107 - nodes in this community are weakly interconnected._