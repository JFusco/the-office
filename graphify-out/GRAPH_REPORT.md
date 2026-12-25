# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2016 files · ~910,147 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11102 nodes · 52248 edges · 224 communities (214 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1509 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef9653fd`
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
- route-activation.ts
- Library.tsx
- processGroupAlive
- .api
- officeTime
- call-scope.ts
- statusField
- OfficeSnapshot
- linked-pickup.ts
- assignment-poll.ts
- agents.ts
- decide-review.ts
- original-writer.ts
- original-evidence.ts
- owner-merged-stopped.ts
- resume-arrivals.ts
- metadata-recheck-cards.ts
- ticket-evidence.ts
- MapView.tsx
- it-specialist.ts
- App.tsx
- owned-artifact.ts
- ref_node_sqlite
- Effects
- process.ts
- read-inventory.ts
- judge-resumes.ts
- review-dependencies.ts
- project-graphql.ts
- github.ts
- work.ts
- conversations/conversations.ts
- outbox.ts
- shared.ts
- http/commands.ts
- delivery-retry.ts
- daily-cto.ts
- model-routes.ts
- github-delivery.ts
- OfficeScene.tsx
- handover-cms.ts
- command
- ref_node_crypto
- notifications.ts
- observed.ts
- credential-spans.ts
- ServiceHealthPanel.tsx
- features/publication.ts
- github-check-selection.ts
- ref_node_path
- accept-retrospective.ts
- retrospective-triggers.ts
- track-alerts.ts
- scheduled-captures.ts
- jiraBinding
- pre-tool-command-inventory.py
- Engine
- result.ts
- HistoryRefusal
- incidents.ts
- OfficeScene.tsx
- ref_zod
- cms-handoff/capture.ts
- DailyCTO.tsx
- currentAssignment
- qa/assignment.ts
- read-only-stop.ts
- jira-time.ts
- covered-alert/observe.ts
- jira-to-do.ts
- source-review-evidence.ts
- archive-plan.cjs
- offices.ts
- .getEffect
- Conversation.tsx
- failed-native-archive.ts
- source-comparison-packet.ts
- telemetry/subscription/boundary.ts
- scheduled-work.ts
- TelemetryPanel.tsx
- OfficeSnapshot
- closeout-supervision-proof.ts
- QuestionStepper.tsx
- admit-improvement.ts
- investigations/ledger.ts
- maintenance/maintenance.ts
- hours-history.ts
- worker-runtime.ts
- remove-candidate.ts
- readBoundedNoFollowSync
- resume-arrivals.ts
- restart-writer.ts
- sign-in-unpark.ts
- command-registry.ts
- GitHubDelivery
- pre-tool-vendor-readback.ts
- Role
- coordination-pump.ts
- bot-redo/request.ts
- promotion-pr.ts
- process.ts
- scheduler.ts
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- write-boundary.ts
- indeterminate
- on-merge-sync.cjs
- jira-stage.ts
- weekly-rollup.ts
- admit.ts
- reconcileGitHubWrite
- projectPolicy
- blocker-followups.ts
- knowledge.ts
- brain/brain-maintenance.ts
- projects.ts
- run.ts
- merge-wiki-sync.cjs
- MaintenanceRun
- index.ts
- publish-refresh.cjs
- retired-completion.ts
- snapshot-stores.ts
- deploy-command.ts
- pre-tool-command-inventory.ts
- observe-github-merges.ts
- service-health.ts
- harness-baseline.ts
- session-context-file.ts
- time-scope.ts
- cost-ledger.ts
- evidence-packet.ts
- session-context-client.ts
- conversations/conversations.ts
- action-facts.ts
- unsettledEffects
- display-check.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- readable-jira-comment.ts
- OfficeProject
- workflow-log/capture.ts
- poll-timings.ts
- bot-redo/ledger.ts
- wiki-graph.cjs
- classify-marked-commits.ts
- automation-conflict.ts
- recorded-gh-command.ts
- seeded-office-lessons.ts
- pre-push-boundary.ts
- Coordinator
- EffectIntent
- session-context-file.ts
- preferences-store.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- scan.ts
- time-readback.ts
- pnpm-age-violation.ts
- retire-backlogged.ts
- push-destination.ts
- source-review-boundary.ts
- validTicket
- SessionBridge
- server/cli.ts
- reconcile-merges.cjs
- intent.ts
- pilot-delivery.ts
- Execute
- sanitize
- unsent-time.ts
- detail-html.cjs
- recover-read-only.ts
- retired-links.cjs
- windowFor
- packed-consumer-pnpm.ts
- validate_pr_body.cjs
- readBoundedBytesNoFollowSync
- claude-session-inventory.ts
- on-merge-sync.cjs
- ControlStore
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- ci-publication.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- restoreInPlace
- session-snapshot-cleanup.ts
- recovery-read-scope.ts
- qa-plan-retry.ts
- slack-supersession.ts
- plans.cjs
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts
- resolve-recipient.ts
- readiness/failed-check-diagnosis.ts
- ref_node_child_process
- common.cjs
- wiki-check.ts
- history-budget.ts
- resume-control.ts
- marker-interruption.ts
- office-config.ts
- release-marker-policy.ts
- interrupted-work-recovery.ts
- compare-handoffs.ts
- quota/assignment.ts
- scheduled
- JiraWorklogTransport
- codex-result.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 775 edges
2. `TicketJob` - 466 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 251 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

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

## Communities (224 total, 10 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.10
Nodes (63): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), previewResult, suggestionInstruction(), recordLearningOpportunity() (+55 more)

### Community 1 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (61): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+53 more)

### Community 2 - "sanitize"
Cohesion: 0.08
Nodes (78): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+70 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (126): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+118 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (152): retryRead(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+144 more)

### Community 5 - "StageResult"
Cohesion: 0.06
Nodes (105): reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), stopReason(), byteDigest(), pathWithin(), readReviewBytes() (+97 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (107): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+99 more)

### Community 7 - "route-activation.ts"
Cohesion: 0.07
Nodes (64): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+56 more)

### Community 8 - "Library.tsx"
Cohesion: 0.09
Nodes (36): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+28 more)

### Community 9 - "processGroupAlive"
Cohesion: 0.07
Nodes (43): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+35 more)

### Community 10 - ".api"
Cohesion: 0.06
Nodes (63): cleanupDeliveryScratch(), namedRepairIds(), deliveryHumanHeld(), assertMayMutate(), botAccount(), LABEL, readBotClosure(), retirable() (+55 more)

### Community 11 - "officeTime"
Cohesion: 0.06
Nodes (126): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+118 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (85): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+77 more)

### Community 13 - "statusField"
Cohesion: 0.08
Nodes (68): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+60 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (87): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+79 more)

### Community 15 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (101): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+93 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (68): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+60 more)

### Community 17 - "agents.ts"
Cohesion: 0.05
Nodes (60): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, featureDeliveryContext(), canFileGithubIssue() (+52 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.10
Nodes (47): knowledgeChatPrompt(), chatRecords(), confirmedBy(), guidanceExcerpt(), coverageGuidance(), coverageInputs(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+39 more)

### Community 19 - "original-writer.ts"
Cohesion: 0.14
Nodes (19): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), hash (+11 more)

### Community 20 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 21 - "owner-merged-stopped.ts"
Cohesion: 0.10
Nodes (42): notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), originalAlertClaimRows(), DependencyStores, mergedByOwner() (+34 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (62): canonical(), displayBySubject(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume(), ResumeAdmission (+54 more)

### Community 23 - "metadata-recheck-cards.ts"
Cohesion: 0.10
Nodes (55): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+47 more)

### Community 24 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (41): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+33 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.06
Nodes (59): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+51 more)

### Community 26 - "it-specialist.ts"
Cohesion: 0.09
Nodes (34): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, diagnosticSnapshot(), followUpPicture() (+26 more)

### Community 27 - "App.tsx"
Cohesion: 0.04
Nodes (66): OfficeProposal, RetrospectiveRecord, WeeklyRollup, activity, modes, TeamSettings(), TrialSummary(), Group (+58 more)

### Community 28 - "owned-artifact.ts"
Cohesion: 0.06
Nodes (61): read(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), readOwnedSessionArtifact(), reasonOf() (+53 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (76): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+68 more)

### Community 30 - "Effects"
Cohesion: 0.08
Nodes (68): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+60 more)

### Community 31 - "process.ts"
Cohesion: 0.06
Nodes (69): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath(), digest() (+61 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.09
Nodes (34): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+26 more)

### Community 33 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (56): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentChange (+48 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (55): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), approvedReview(), approvedTargets() (+47 more)

### Community 35 - "project-graphql.ts"
Cohesion: 0.09
Nodes (51): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation, originalBoardWrite() (+43 more)

### Community 36 - "github.ts"
Cohesion: 0.05
Nodes (69): withGitHubOperation(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+61 more)

### Community 37 - "work.ts"
Cohesion: 0.05
Nodes (80): WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+72 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+27 more)

### Community 39 - "outbox.ts"
Cohesion: 0.09
Nodes (33): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+25 more)

### Community 40 - "shared.ts"
Cohesion: 0.03
Nodes (88): DraftAdmission, NOT_AT_TARGET, checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+80 more)

### Community 41 - "http/commands.ts"
Cohesion: 0.05
Nodes (53): configureNotices(), enqueueMetadataRecovery(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader (+45 more)

### Community 42 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (48): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+40 more)

### Community 43 - "daily-cto.ts"
Cohesion: 0.06
Nodes (61): githubPRDescription(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyGoalCoverage() (+53 more)

### Community 44 - "model-routes.ts"
Cohesion: 0.10
Nodes (26): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+18 more)

### Community 45 - "github-delivery.ts"
Cohesion: 0.03
Nodes (205): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+197 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 47 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 48 - "command"
Cohesion: 0.05
Nodes (92): actionFacts(), planningOwner(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory() (+84 more)

### Community 49 - "ref_node_crypto"
Cohesion: 0.13
Nodes (43): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, POLICY_VERSION, privateDraftEnabled(), draftAccessWait() (+35 more)

### Community 50 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 51 - "observed.ts"
Cohesion: 0.07
Nodes (70): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), checkedProjectKey(), lessonInProject(), mirrorOfficeKnowledge() (+62 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 53 - "ServiceHealthPanel.tsx"
Cohesion: 0.12
Nodes (26): assignmentDiagnostics(), diagnosticContext(), deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), itFollowUpView() (+18 more)

### Community 54 - "features/publication.ts"
Cohesion: 0.14
Nodes (14): featureById(), mutation(), assertEnrollable(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication() (+6 more)

### Community 55 - "github-check-selection.ts"
Cohesion: 0.14
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+21 more)

### Community 56 - "ref_node_path"
Cohesion: 0.03
Nodes (255): recoverCTOInput(), savePickup(), closeoutReceipt(), Candidate, recordedPush(), readRejection(), settledPushBoundary(), assertCoreCloseoutCoverage() (+247 more)

### Community 57 - "accept-retrospective.ts"
Cohesion: 0.05
Nodes (72): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, brainMaintenance(), PUBLICATION_EVIDENCE, BrainOverlap, brainOverlap() (+64 more)

### Community 58 - "retrospective-triggers.ts"
Cohesion: 0.11
Nodes (34): bindLegacyRetries(), LEGACY_LIMIT, coveredRecovery(), ownerDecision(), DirectReview, legacyRecoveryReport(), matchingPacket(), ReviewEntry (+26 more)

### Community 59 - "track-alerts.ts"
Cohesion: 0.14
Nodes (23): observeCoveredAlert(), fixedPrewriter(), Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS (+15 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+36 more)

### Community 61 - "jiraBinding"
Cohesion: 0.14
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "Engine"
Cohesion: 0.08
Nodes (4): ResumeProject, AzureMonitor, GitHubMaintenance, Engine

### Community 64 - "result.ts"
Cohesion: 0.14
Nodes (18): exercise(), claudeRefusalAssistant(), claudeResult(), codexRefusal(), Event, outcome(), overageFlags, paidStatuses (+10 more)

### Community 65 - "HistoryRefusal"
Cohesion: 0.13
Nodes (31): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+23 more)

### Community 66 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+44 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+56 more)

### Community 68 - "ref_zod"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+39 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 70 - "DailyCTO.tsx"
Cohesion: 0.19
Nodes (14): TeamView, officeDate(), Briefing(), ReviewTable(), Thread(), useTeam(), change(), CTOReview() (+6 more)

### Community 71 - "currentAssignment"
Cohesion: 0.04
Nodes (159): readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), hasOrdinaryLaneWrite(), inspectionOverrides(), ClaimStore (+151 more)

### Community 72 - "qa/assignment.ts"
Cohesion: 0.17
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+12 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.07
Nodes (49): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure() (+41 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 75 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (43): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert() (+35 more)

### Community 76 - "jira-to-do.ts"
Cohesion: 0.28
Nodes (13): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+5 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (89): previouslyAssigned(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes (+81 more)

### Community 78 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 79 - "offices.ts"
Cohesion: 0.08
Nodes (14): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), DELIVERY_CONCURRENCY (+6 more)

### Community 80 - ".getEffect"
Cohesion: 0.06
Nodes (75): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), bindingChanged(), laneEffectKey(), laneWrite(), moveCardOnce() (+67 more)

### Community 81 - "Conversation.tsx"
Cohesion: 0.08
Nodes (41): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), evidenceText() (+33 more)

### Community 82 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (40): coveredMaintenanceStop(), nativeRecoveryAuthority(), projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory() (+32 more)

### Community 83 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 84 - "telemetry/subscription/boundary.ts"
Cohesion: 0.06
Nodes (57): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+49 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): conversationResolved(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+42 more)

### Community 86 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+29 more)

### Community 87 - "OfficeSnapshot"
Cohesion: 0.10
Nodes (30): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+22 more)

### Community 88 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 89 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 90 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (76): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+68 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (35): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest() (+27 more)

### Community 92 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (41): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+33 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.19
Nodes (19): correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt(), hoursCorrectionId() (+11 more)

### Community 94 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (37): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), assertBriefingScope(), clearUnblockBrief() (+29 more)

### Community 95 - "remove-candidate.ts"
Cohesion: 0.23
Nodes (18): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+10 more)

### Community 96 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 97 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (56): citationFault(), sourceVersions(), dismissalLapse(), invalidateDismissals(), displayBinding(), confirmsDisplay(), expectedComparison(), eventId() (+48 more)

### Community 98 - "restart-writer.ts"
Cohesion: 0.16
Nodes (24): restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+16 more)

### Community 99 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn() (+25 more)

### Community 100 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 101 - "GitHubDelivery"
Cohesion: 0.04
Nodes (71): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+63 more)

### Community 102 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (28): ProducedIssue, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp() (+20 more)

### Community 103 - "Role"
Cohesion: 0.12
Nodes (38): Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 104 - "coordination-pump.ts"
Cohesion: 0.08
Nodes (61): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), stampAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop(), writerAdmission() (+53 more)

### Community 105 - "bot-redo/request.ts"
Cohesion: 0.14
Nodes (33): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl() (+25 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 107 - "process.ts"
Cohesion: 0.10
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), JiraFeaturePublisher, DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+25 more)

### Community 108 - "scheduler.ts"
Cohesion: 0.08
Nodes (20): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+12 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.08
Nodes (36): KeychainKeySource, Execute, keychainKeySource(), observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+28 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 112 - "write-boundary.ts"
Cohesion: 0.07
Nodes (39): GitHubOperations, appJwt(), base64url(), signingKey(), AppKeySource, appCredential(), operatorRollbackCredential(), bound (+31 more)

### Community 113 - "indeterminate"
Cohesion: 0.10
Nodes (52): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+44 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 115 - "jira-stage.ts"
Cohesion: 0.06
Nodes (56): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, defaultPickupStatus() (+48 more)

### Community 116 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (28): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+20 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (33): controller, messages, Provider, codexNotifyArguments(), account(), codexRevision(), emailAddress, expiration() (+25 more)

### Community 118 - "reconcileGitHubWrite"
Cohesion: 0.10
Nodes (34): boundDashboard(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), CARD_ADD_RETRY_MS, cardAdd() (+26 more)

### Community 119 - "projectPolicy"
Cohesion: 0.08
Nodes (40): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+32 more)

### Community 120 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (65): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+57 more)

### Community 121 - "knowledge.ts"
Cohesion: 0.06
Nodes (50): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+42 more)

### Community 122 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 123 - "projects.ts"
Cohesion: 0.07
Nodes (52): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+44 more)

### Community 124 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+20 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "MaintenanceRun"
Cohesion: 0.09
Nodes (39): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject, SubjectStepResult, ticketSubject() (+31 more)

### Community 127 - "index.ts"
Cohesion: 0.07
Nodes (46): alertScanHealth(), followupAction(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+38 more)

### Community 128 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 129 - "retired-completion.ts"
Cohesion: 0.08
Nodes (27): Fetch, NpmPublication, statementSchema, commit, comparison, sha, BrainStatusSchema, identity (+19 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 131 - "deploy-command.ts"
Cohesion: 0.07
Nodes (78): pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, abandon() (+70 more)

### Community 132 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 133 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 134 - "service-health.ts"
Cohesion: 0.10
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+36 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.07
Nodes (25): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, PartRow, partSize(), StateParts (+17 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 139 - "evidence-packet.ts"
Cohesion: 0.21
Nodes (11): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+3 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 141 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (25): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+17 more)

### Community 142 - "action-facts.ts"
Cohesion: 0.18
Nodes (15): ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+7 more)

### Community 143 - "unsettledEffects"
Cohesion: 0.04
Nodes (98): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+90 more)

### Community 144 - "display-check.ts"
Cohesion: 0.08
Nodes (31): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+23 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 146 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "readable-jira-comment.ts"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 149 - "OfficeProject"
Cohesion: 0.06
Nodes (59): IntakeView, az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+51 more)

### Community 150 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "bot-redo/ledger.ts"
Cohesion: 0.38
Nodes (11): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+3 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 154 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (26): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+18 more)

### Community 155 - "automation-conflict.ts"
Cohesion: 0.53
Nodes (8): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), nativeLinked(), assertRefreshOwner(), stalePinCourier()

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 157 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 158 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 160 - "EffectIntent"
Cohesion: 0.06
Nodes (48): Write, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+40 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 162 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer (+2 more)

### Community 163 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): claudeScopeParser(), claudeSessionScope(), LiveSession, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 165 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 166 - "scan.ts"
Cohesion: 0.14
Nodes (18): RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport, alternatingIndex() (+10 more)

### Community 167 - "time-readback.ts"
Cohesion: 0.12
Nodes (25): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+17 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 169 - "retire-backlogged.ts"
Cohesion: 0.16
Nodes (13): initialBacklog(), initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged() (+5 more)

### Community 170 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (24): sourceGap, receipt, recheckProof(), sourceRechecked(), sourceStop(), supersedablePriorRuns(), accessibilitySources(), dailyCheckpointRoute() (+16 more)

### Community 172 - "validTicket"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 176 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 177 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (37): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+29 more)

### Community 178 - "Execute"
Cohesion: 0.06
Nodes (74): Execute, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+66 more)

### Community 179 - "sanitize"
Cohesion: 0.08
Nodes (35): pumpKnowledge(), queuedKnowledgeMessage(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input (+27 more)

### Community 180 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), dueUnsent() (+6 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 182 - "recover-read-only.ts"
Cohesion: 0.62
Nodes (6): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single()

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "readBoundedBytesNoFollowSync"
Cohesion: 0.13
Nodes (18): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, config(), ghLaunchProfile(), verify() (+10 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 191 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 192 - "ControlStore"
Cohesion: 0.13
Nodes (11): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "ci-publication.ts"
Cohesion: 0.16
Nodes (21): Execute, installDependencies(), major(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure, assertCIRepairCurrent() (+13 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 198 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 205 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 211 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (14): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+6 more)

### Community 212 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.18
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 213 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 216 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 217 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 219 - "history-budget.ts"
Cohesion: 0.09
Nodes (22): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+14 more)

### Community 220 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 222 - "marker-interruption.ts"
Cohesion: 0.13
Nodes (22): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+14 more)

### Community 224 - "office-config.ts"
Cohesion: 0.20
Nodes (15): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, OfficeConfigInputs, officeConfigRoute() (+7 more)

### Community 225 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 227 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 228 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 230 - "quota/assignment.ts"
Cohesion: 0.11
Nodes (22): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+14 more)

### Community 232 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 237 - "codex-result.ts"
Cohesion: 0.11
Nodes (25): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), ROLLOUT_MAX_BYTES (+17 more)

### Community 238 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `run-retrospective.ts`, `ticket-stage-runner.ts`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `route-activation.ts`, `processGroupAlive`, `.api`, `statusField`, `linked-pickup.ts`, `assignment-poll.ts`, `agents.ts`, `decide-review.ts`, `original-writer.ts`, `original-evidence.ts`, `owner-merged-stopped.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `ticket-evidence.ts`, `it-specialist.ts`, `owned-artifact.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `read-inventory.ts`, `judge-resumes.ts`, `project-graphql.ts`, `github.ts`, `work.ts`, `conversations/conversations.ts`, `outbox.ts`, `http/commands.ts`, `delivery-retry.ts`, `daily-cto.ts`, `github-delivery.ts`, `command`, `ref_node_crypto`, `notifications.ts`, `observed.ts`, `ServiceHealthPanel.tsx`, `features/publication.ts`, `ref_node_path`, `accept-retrospective.ts`, `retrospective-triggers.ts`, `track-alerts.ts`, `scheduled-captures.ts`, `jiraBinding`, `Engine`, `cms-handoff/capture.ts`, `currentAssignment`, `read-only-stop.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `source-review-evidence.ts`, `offices.ts`, `.getEffect`, `failed-native-archive.ts`, `source-comparison-packet.ts`, `scheduled-work.ts`, `OfficeSnapshot`, `closeout-supervision-proof.ts`, `admit-improvement.ts`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `worker-runtime.ts`, `remove-candidate.ts`, `readBoundedNoFollowSync`, `resume-arrivals.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `GitHubDelivery`, `pre-tool-vendor-readback.ts`, `coordination-pump.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `process.ts`, `scheduler.ts`, `write-boundary.ts`, `indeterminate`, `jira-stage.ts`, `weekly-rollup.ts`, `reconcileGitHubWrite`, `projectPolicy`, `blocker-followups.ts`, `knowledge.ts`, `brain/brain-maintenance.ts`, `run.ts`, `MaintenanceRun`, `index.ts`, `retired-completion.ts`, `observe-github-merges.ts`, `session-context-file.ts`, `time-scope.ts`, `cost-ledger.ts`, `conversations/conversations.ts`, `action-facts.ts`, `unsettledEffects`, `session-bridge.ts`, `readable-jira-comment.ts`, `OfficeProject`, `workflow-log/capture.ts`, `poll-timings.ts`, `bot-redo/ledger.ts`, `classify-marked-commits.ts`, `EffectIntent`, `time-readback.ts`, `retire-backlogged.ts`, `source-review-boundary.ts`, `SessionBridge`, `intent.ts`, `pilot-delivery.ts`, `Execute`, `sanitize`, `unsent-time.ts`, `recover-read-only.ts`, `ci-publication.ts`, `resolve-recipient.ts`, `readiness/failed-check-diagnosis.ts`, `marker-interruption.ts`, `interrupted-work-recovery.ts`, `quota/assignment.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10144390966308775 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `recovery-read-scope.ts` to `coordination-pump.ts`, `call-scope.ts`, `poll-timings.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `ticket-stage-runner.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07323943661971831 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `run-retrospective.ts`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `observe-github-merges.ts`, `StageResult`, `processGroupAlive`, `.api`, `officeTime`, `call-scope.ts`, `statusField`, `OfficeSnapshot`, `unsettledEffects`, `linked-pickup.ts`, `assignment-poll.ts`, `original-writer.ts`, `original-evidence.ts`, `owner-merged-stopped.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `bot-redo/ledger.ts`, `workflow-log/capture.ts`, `it-specialist.ts`, `automation-conflict.ts`, `App.tsx`, `project-graphql.ts`, `work.ts`, `scan.ts`, `outbox.ts`, `retire-backlogged.ts`, `delivery-retry.ts`, `daily-cto.ts`, `github-delivery.ts`, `pilot-delivery.ts`, `Execute`, `ServiceHealthPanel.tsx`, `github-check-selection.ts`, `ref_node_path`, `retrospective-triggers.ts`, `track-alerts.ts`, `incidents.ts`, `ci-publication.ts`, `currentAssignment`, `recovery-read-scope.ts`, `covered-alert/observe.ts`, `.getEffect`, `readiness/failed-check-diagnosis.ts`, `scheduled-work.ts`, `closeout-supervision-proof.ts`, `marker-interruption.ts`, `remove-candidate.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `GitHubDelivery`, `coordination-pump.ts`, `bot-redo/request.ts`, `scheduler.ts`, `indeterminate`, `reconcileGitHubWrite`, `MaintenanceRun`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.07709750566893424 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.041266098313078176 - nodes in this community are weakly interconnected._