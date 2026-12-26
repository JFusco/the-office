# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2023 files · ~913,217 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11134 nodes · 52393 edges · 217 communities (212 shown, 5 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1510 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e324d90e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .activeClaims
- workKey
- hasUncertainEffects
- officeTime
- StageResult
- requests.ts
- github-delivery.ts
- index.tsx
- resume-arrivals.ts
- observed.ts
- run-retrospective.ts
- conversations/conversations.ts
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- ticket-stage-runner.ts
- Role
- ownedPath
- metadata-recheck-cards.ts
- continuation-evidence.ts
- MapView.tsx
- handsOff
- activeEffectId
- process.ts
- ref_node_fs
- MapView.tsx
- accessibility-sources.ts
- judge-resumes.ts
- .save
- Conversation.tsx
- trial-pr-edit.ts
- project-bindings.ts
- write-boundary.ts
- offices.ts
- review-dependencies.ts
- assignment-prompt.ts
- LessonsPanel.tsx
- agents.ts
- conversations/conversations.ts
- currentAssignment
- it-request.ts
- route-activation.ts
- retrospective-subject.ts
- holdReason
- park-unadmitted-metadata.ts
- index.ts
- maintenance/maintenance.ts
- jira-stage.ts
- read-only-stop.ts
- deploy.ts
- goal-reviews.ts
- ref_zod
- credential-spans.ts
- stopped-record.ts
- quota/reconcile.ts
- scheduled-captures.ts
- blocker-followups.ts
- tracking-issue.ts
- metadata-context.ts
- accept-retrospective.ts
- scheduled-captures.ts
- incidents.ts
- pre-tool-command-inventory.py
- call-scope.ts
- telemetry/subscription/boundary.ts
- pr-conversation-comment.ts
- HistoryRefusal
- it-specialist.ts
- http/commands.ts
- local-config.ts
- assignment-poll.ts
- pr-observation-graphql.ts
- incidents/routes.ts
- Outbox.tsx
- ITDeskBlockers.tsx
- archive-plan.cjs
- marker-correction-task.ts
- source-review-evidence.ts
- .emit
- run-accounting.ts
- artifact
- qa/assignment.ts
- investigations/ledger.ts
- conversations/slack.ts
- knowledge.ts
- weekly-rollup.ts
- vendor-readback-action.ts
- pre-tool-vendor-readback.ts
- prompts/conversations.ts
- project-binding-blocks.ts
- Role
- TelemetryPanel.tsx
- jiraBinding
- service-plist.ts
- features/commands.ts
- features.ts
- promotion-pr.ts
- worker-runtime.ts
- admit.ts
- covered-alert/observe.ts
- activation-recovery.ts
- ticket-evidence.ts
- Ticket
- Offices
- hours-history.ts
- outbox.ts
- recovery-read-scope.ts
- repair.ts
- continue-unsealed-qa.ts
- source-scan-archive.ts
- credential-spans.ts
- timed-statements.ts
- provider-observation.ts
- session-bridge.ts
- on-merge-sync.cjs
- cms-handoff/ledger.ts
- indeterminate
- admit.ts
- cms-handoff/verify.ts
- admit-improvement.ts
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- refresh.cjs
- model-launches/inventory.ts
- merge-wiki-sync.cjs
- notifications.ts
- restart-writer.ts
- publish-refresh.cjs
- original-git.ts
- original-writer.ts
- Execute
- shared.ts
- maintenance-readback.ts
- jira-time.ts
- scoped-reads.ts
- service-health.ts
- transport.ts
- cost-ledger.ts
- scheduler.ts
- session-context-client.ts
- authorization.ts
- store/effects.ts
- exercise.cjs
- resume-control.ts
- delivery-hints.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- cms-source-coverage.ts
- poll-timings.ts
- retired-completion.ts
- features/workflow.ts
- projects.ts
- failed-native-archive.ts
- recorded-gh-command.ts
- ref_node_path
- daily-cto.ts
- plans.cjs
- coordination-pump.ts
- .getEffect
- work.ts
- preferences-store.ts
- session-scope.ts
- bot-redo/request.ts
- release-unpark.ts
- jira-reads.ts
- session-scope.ts
- common.cjs
- history-archive.ts
- source-review-boundary.ts
- validTicket
- record-push.ts
- bot-redo/ledger.ts
- reconcile-merges.cjs
- failed-check-execution.ts
- publisher-wait.ts
- quota-writer-attribution.ts
- ref_node_child_process
- workflow-audit/audit.ts
- jira-attempts.ts
- DeploymentFence
- retired-links.cjs
- cms-handoff/selection.ts
- session-inventory-worker.ts
- brain-suggestion.ts
- incident-command.ts
- replay.ts
- release-marker-policy.ts
- restoreInPlace
- failed-native-files.ts
- serve-graph.cjs
- move-aside.ts
- scan.ts
- reuse-quality.mjs
- vendor-handoff.ts
- push-credentials.ts
- retired-links.cjs
- qa-plan-retry.ts
- windowFor
- AssignmentKnowledge.tsx
- wiki-observation.ts
- sanitize
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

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
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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

## Communities (217 total, 5 thin omitted)

### Community 0 - ".activeClaims"
Cohesion: 0.06
Nodes (53): continuationReviewArtifacts(), continuationScope(), continuationGuard(), reconcileContinuationReview(), savedNegativeContinuationReview(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact() (+45 more)

### Community 1 - "workKey"
Cohesion: 0.04
Nodes (118): pendingQuotaWriter(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), recordCandidateCleanup(), notOwned() (+110 more)

### Community 2 - "hasUncertainEffects"
Cohesion: 0.03
Nodes (155): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), readBoundResult(), inspect(), draftStoppedByInvestigation() (+147 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (123): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+115 more)

### Community 4 - "StageResult"
Cohesion: 0.04
Nodes (150): currentBoundWorker(), readBoundRecovery(), reviewedImplementer(), scratchInstructions(), findingsBlock(), OPEN_FINDINGS_STOP, unownedFinding(), DECISION_KINDS (+142 more)

### Community 5 - "requests.ts"
Cohesion: 0.08
Nodes (29): blockedBoardId(), boardPreflightCandidate(), CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant() (+21 more)

### Community 6 - "github-delivery.ts"
Cohesion: 0.04
Nodes (128): BasePreflightBoardRetry, assertDeliveryMayMutate(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), publishedClosingIssues(), dependabotReviewGuidance() (+120 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (98): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+90 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (72): coveredAuthority(), compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet(), canonical(), displayBySubject(), redactEvidence() (+64 more)

### Community 9 - "observed.ts"
Cohesion: 0.06
Nodes (73): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+65 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), learningDigest() (+95 more)

### Community 11 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (54): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+46 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (95): deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+87 more)

### Community 13 - "App.tsx"
Cohesion: 0.04
Nodes (70): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+62 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (48): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+40 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+63 more)

### Community 16 - "Role"
Cohesion: 0.09
Nodes (64): checkEmployeeTarget(), permitted(), directions, meetingBrief(), changeTeam(), id, patch, revision (+56 more)

### Community 17 - "ownedPath"
Cohesion: 0.10
Nodes (33): cleanupDeliveryScratch(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+25 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (78): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+70 more)

### Community 19 - "continuation-evidence.ts"
Cohesion: 0.14
Nodes (37): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+29 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (82): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, Activity(), ActivityTimeline(), BrainDrawer(), BrainWorkspace() (+74 more)

### Community 21 - "handsOff"
Cohesion: 0.05
Nodes (107): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+99 more)

### Community 22 - "activeEffectId"
Cohesion: 0.03
Nodes (206): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate() (+198 more)

### Community 23 - "process.ts"
Cohesion: 0.05
Nodes (87): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+79 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (64): record(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+56 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.07
Nodes (47): Write, FeaturePublisher, PublicationReceipt, publishFeature(), changeDigest(), Assign, Board, Content (+39 more)

### Community 26 - "accessibility-sources.ts"
Cohesion: 0.03
Nodes (133): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding() (+125 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): absent(), IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing, Progress, CheckpointProgress (+41 more)

### Community 28 - ".save"
Cohesion: 0.08
Nodes (62): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+54 more)

### Community 29 - "Conversation.tsx"
Cohesion: 0.10
Nodes (34): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+26 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (88): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+80 more)

### Community 31 - "project-bindings.ts"
Cohesion: 0.09
Nodes (38): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+30 more)

### Community 32 - "write-boundary.ts"
Cohesion: 0.06
Nodes (52): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, appCredential() (+44 more)

### Community 33 - "offices.ts"
Cohesion: 0.10
Nodes (35): ConversationRetry, featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+27 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.05
Nodes (74): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), backupDependencies(), RecoveryDependency, backupObserver() (+66 more)

### Community 35 - "assignment-prompt.ts"
Cohesion: 0.19
Nodes (13): concernsInvestigation(), assignmentSubject(), contextPacket(), assignmentPrompt(), duration(), projectContext(), PromptInput, timeBudget() (+5 more)

### Community 36 - "LessonsPanel.tsx"
Cohesion: 0.12
Nodes (32): OfficeProposal, RetrospectiveRecord, WeeklyRollup, evidenceText(), field(), jsonString(), opening(), LearningCoverage() (+24 more)

### Community 37 - "agents.ts"
Cohesion: 0.04
Nodes (63): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, featureDeliveryContext(), canFileGithubIssue() (+55 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (68): labels, toolActivity(), workerActivity(), outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark (+60 more)

### Community 39 - "currentAssignment"
Cohesion: 0.03
Nodes (124): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), withdrawRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite() (+116 more)

### Community 40 - "it-request.ts"
Cohesion: 0.17
Nodes (33): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+25 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (63): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+55 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (50): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, clip() (+42 more)

### Community 43 - "holdReason"
Cohesion: 0.09
Nodes (56): idle(), partialLocalCleanupCandidate(), savedActivationFailure(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence() (+48 more)

### Community 44 - "park-unadmitted-metadata.ts"
Cohesion: 0.20
Nodes (16): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+8 more)

### Community 45 - "index.ts"
Cohesion: 0.06
Nodes (54): alertScanHealth(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+46 more)

### Community 46 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (65): maintenancePolicies(), CheckpointEligibility, captureLearning(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES (+57 more)

### Community 47 - "jira-stage.ts"
Cohesion: 0.08
Nodes (39): jiraChatPrompt(), intakeMembership(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), REVIEW_FINDINGS_RULE, historicalQAInterruptions() (+31 more)

### Community 48 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run (+28 more)

### Community 49 - "deploy.ts"
Cohesion: 0.05
Nodes (121): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), StoreDatabase, ControllerEffects (+113 more)

### Community 50 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (19): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+11 more)

### Community 51 - "ref_zod"
Cohesion: 0.10
Nodes (31): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+23 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.09
Nodes (48): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), digest(), fingerprint(), normalizeCause(), IncidentCollector (+40 more)

### Community 54 - "quota/reconcile.ts"
Cohesion: 0.16
Nodes (21): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+13 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+51 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 57 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (59): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+51 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.05
Nodes (138): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+130 more)

### Community 59 - "accept-retrospective.ts"
Cohesion: 0.09
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+40 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (65): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+57 more)

### Community 61 - "incidents.ts"
Cohesion: 0.05
Nodes (73): deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, BARE_CREDENTIAL, URL_USERINFO (+65 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.11
Nodes (39): guidanceExcerpt(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), lessonForProject(), INSTALLED, installedLesson(), lessonRank() (+31 more)

### Community 63 - "call-scope.ts"
Cohesion: 0.05
Nodes (67): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+59 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.07
Nodes (54): examples(), rehearsal(), replayTime, trace(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+46 more)

### Community 65 - "pr-conversation-comment.ts"
Cohesion: 0.29
Nodes (10): REBASE, rebaseArgs(), rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl() (+2 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.06
Nodes (61): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+53 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.10
Nodes (28): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+20 more)

### Community 68 - "http/commands.ts"
Cohesion: 0.09
Nodes (44): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote(), requeueWaitedImplement() (+36 more)

### Community 69 - "local-config.ts"
Cohesion: 0.13
Nodes (27): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+19 more)

### Community 70 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (93): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+85 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (69): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option (+61 more)

### Community 72 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (61): ActionFact, actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+53 more)

### Community 73 - "Outbox.tsx"
Cohesion: 0.10
Nodes (28): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+20 more)

### Community 74 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (23): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+15 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction-task.ts"
Cohesion: 0.07
Nodes (54): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+46 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (30): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+22 more)

### Community 78 - ".emit"
Cohesion: 0.08
Nodes (27): reconcileConversation(), recoverCTOInput(), retryCaseLaneReadback(), enqueueCaseReadback(), decideImplementation(), followResume(), note(), reconcileAndResumeParked() (+19 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+45 more)

### Community 80 - "artifact"
Cohesion: 0.14
Nodes (34): assertContinuationWorker(), dependencyVersion(), handoffSavedPrerequisites(), hasSavedPrerequisiteResult(), Ownership, qualified(), readDependencies(), requireSavedPrerequisites() (+26 more)

### Community 81 - "qa/assignment.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 82 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (63): ctoInputIdentityMatches(), ctoInputRecovered(), failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId() (+55 more)

### Community 83 - "conversations/slack.ts"
Cohesion: 0.13
Nodes (15): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+7 more)

### Community 84 - "knowledge.ts"
Cohesion: 0.07
Nodes (47): read(), assignmentQuery(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, LessonSelection, AssignmentLookups (+39 more)

### Community 85 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (29): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+21 more)

### Community 86 - "vendor-readback-action.ts"
Cohesion: 0.17
Nodes (22): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, localVendorReadback(), vendorReadbackAction(), vendorReadbackInvestigation(), vendorReadbackInvestigationAlias() (+14 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 88 - "prompts/conversations.ts"
Cohesion: 0.11
Nodes (18): ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT (+10 more)

### Community 89 - "project-binding-blocks.ts"
Cohesion: 0.19
Nodes (18): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+10 more)

### Community 90 - "Role"
Cohesion: 0.11
Nodes (35): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+27 more)

### Community 91 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): args, build, buildDisplay, confirmed, AzureBuild, BreakdownTable(), CostBar(), coverage() (+29 more)

### Community 92 - "jiraBinding"
Cohesion: 0.15
Nodes (7): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 93 - "service-plist.ts"
Cohesion: 0.10
Nodes (35): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+27 more)

### Community 94 - "features/commands.ts"
Cohesion: 0.16
Nodes (35): requestReplan(), confirmBrief(), FeaturePlanningBindings, POLICY_VERSION, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftInputDigest() (+27 more)

### Community 95 - "features.ts"
Cohesion: 0.09
Nodes (39): FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): candidateWorkspaceEnvironment(), boundCheckFiles(), checkDirectory(), directory(), boundCodexArguments(), boundCodexResult(), BoundWriter, boundWriter() (+36 more)

### Community 98 - "admit.ts"
Cohesion: 0.05
Nodes (73): controller, messages, MONTHS, providerLimit(), account(), codexRevision(), emailAddress, expiration() (+65 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (59): [id, job, ...extra], project, OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback() (+51 more)

### Community 100 - "activation-recovery.ts"
Cohesion: 0.21
Nodes (21): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+13 more)

### Community 101 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (34): discoveryPrompt(), planPrompt(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+26 more)

### Community 102 - "Ticket"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 103 - "Offices"
Cohesion: 0.10
Nodes (9): writerOutbox(), QuestionNotifications, connectInitiative(), InFlightOperations, deliveryTeamQueue(), officeDiagnostics(), Offices, activeImplementRefusal() (+1 more)

### Community 104 - "hours-history.ts"
Cohesion: 0.09
Nodes (39): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+31 more)

### Community 105 - "outbox.ts"
Cohesion: 0.09
Nodes (35): finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved() (+27 more)

### Community 106 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+38 more)

### Community 107 - "repair.ts"
Cohesion: 0.08
Nodes (57): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+49 more)

### Community 108 - "continue-unsealed-qa.ts"
Cohesion: 0.16
Nodes (16): OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), continueUnsealedQA() (+8 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (35): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+27 more)

### Community 110 - "credential-spans.ts"
Cohesion: 0.06
Nodes (67): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+59 more)

### Community 111 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 112 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 115 - "cms-handoff/ledger.ts"
Cohesion: 0.17
Nodes (14): captureEvidence, CmsHandoffObservation, instant, observation, positive, sha256, cmsIssueOwner, cmsSourceHandoffPolicy (+6 more)

### Community 116 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 117 - "admit.ts"
Cohesion: 0.17
Nodes (25): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 118 - "cms-handoff/verify.ts"
Cohesion: 0.24
Nodes (14): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), cmsHandoffHistory(), cmsHandoffSubject(), cmsIssueBinding() (+6 more)

### Community 119 - "admit-improvement.ts"
Cohesion: 0.27
Nodes (12): initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), improvementManifest(), improvementMarker() (+4 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (23): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+15 more)

### Community 121 - "process.ts"
Cohesion: 0.10
Nodes (31): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+23 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 123 - "refresh.cjs"
Cohesion: 0.26
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 124 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "notifications.ts"
Cohesion: 0.05
Nodes (61): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+53 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.13
Nodes (29): quotaReplayBlocker(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+21 more)

### Community 128 - "publish-refresh.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 129 - "original-git.ts"
Cohesion: 0.13
Nodes (42): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 130 - "original-writer.ts"
Cohesion: 0.21
Nodes (13): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+5 more)

### Community 131 - "Execute"
Cohesion: 0.14
Nodes (27): Execute, closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls() (+19 more)

### Community 132 - "shared.ts"
Cohesion: 0.04
Nodes (87): outputs, recognized, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+79 more)

### Community 133 - "maintenance-readback.ts"
Cohesion: 0.20
Nodes (11): Hash, maintenanceCoveragePassed(), maintenanceCoverageSchema(), MaintenanceReadback, names, Receipt, Text, Observation (+3 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.09
Nodes (42): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+34 more)

### Community 135 - "scoped-reads.ts"
Cohesion: 0.23
Nodes (11): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+3 more)

### Community 136 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+18 more)

### Community 137 - "transport.ts"
Cohesion: 0.07
Nodes (43): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+35 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "scheduler.ts"
Cohesion: 0.13
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "authorization.ts"
Cohesion: 0.19
Nodes (19): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), gitRead(), verifiedReferences(), narrowScope(), safePath() (+11 more)

### Community 142 - "store/effects.ts"
Cohesion: 0.21
Nodes (15): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), SelectedWriter, EffectOperation, EffectReadback (+7 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 145 - "delivery-hints.ts"
Cohesion: 0.21
Nodes (11): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+3 more)

### Community 146 - "routing.cjs"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "cms-source-coverage.ts"
Cohesion: 0.29
Nodes (10): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), cmsSourceCoverageMode(), CmsSourceCoverageReport (+2 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "retired-completion.ts"
Cohesion: 0.08
Nodes (29): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+21 more)

### Community 153 - "features/workflow.ts"
Cohesion: 0.07
Nodes (57): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+49 more)

### Community 154 - "projects.ts"
Cohesion: 0.10
Nodes (31): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+23 more)

### Community 155 - "failed-native-archive.ts"
Cohesion: 0.27
Nodes (11): checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive(), SessionOwnership (+3 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "ref_node_path"
Cohesion: 0.04
Nodes (54): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+46 more)

### Community 158 - "daily-cto.ts"
Cohesion: 0.10
Nodes (19): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+11 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (65): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+57 more)

### Community 161 - ".getEffect"
Cohesion: 0.08
Nodes (33): settleNotLanded(), GitHubOperations, reconcileGitHubWrite(), writerRefused(), writerSuccessor(), proposalIssue(), fileLessonIssue(), find() (+25 more)

### Community 162 - "work.ts"
Cohesion: 0.07
Nodes (43): StopFacts, admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+35 more)

### Community 163 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.08
Nodes (39): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+31 more)

### Community 165 - "bot-redo/request.ts"
Cohesion: 0.16
Nodes (33): observeAutomationConflict(), automationMergePolicy(), adoptionFor(), retirePreparation(), checkboxArgs(), renovateControl(), readBackRedo(), awaitOutcome() (+25 more)

### Community 166 - "release-unpark.ts"
Cohesion: 0.24
Nodes (9): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts(), returnSelection() (+1 more)

### Community 167 - "jira-reads.ts"
Cohesion: 0.11
Nodes (28): jiraReadbackPrompt(), plainResume(), readbackDispatchGuidance(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted (+20 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 170 - "history-archive.ts"
Cohesion: 0.35
Nodes (8): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS, ITReport

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "record-push.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 174 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (17): belongsTo(), botOf(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+9 more)

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.25
Nodes (20): featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight (+12 more)

### Community 176 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 177 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 178 - "quota-writer-attribution.ts"
Cohesion: 0.09
Nodes (33): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+25 more)

### Community 179 - "ref_node_child_process"
Cohesion: 0.22
Nodes (6): { basename }, result, { spawnSync }, { execFileSync }, mergeGh(), repositoryRead()

### Community 180 - "workflow-audit/audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 181 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "cms-handoff/selection.ts"
Cohesion: 0.31
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 185 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 186 - "brain-suggestion.ts"
Cohesion: 0.10
Nodes (23): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, prepareSuggestion(), previewResult, PrivatePreview, safe(), suggestion (+15 more)

### Community 187 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 188 - "replay.ts"
Cohesion: 0.13
Nodes (21): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+13 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 192 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.19
Nodes (17): TelemetryReport, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 195 - "move-aside.ts"
Cohesion: 0.17
Nodes (22): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+14 more)

### Community 196 - "scan.ts"
Cohesion: 0.13
Nodes (23): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, incident (+15 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "vendor-handoff.ts"
Cohesion: 0.16
Nodes (18): closingPull(), assignProducedIssue(), ProducedIssue, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner() (+10 more)

### Community 200 - "push-credentials.ts"
Cohesion: 0.22
Nodes (11): KeychainKeySource, Execute, keychainKeySource(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 205 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 208 - "AssignmentKnowledge.tsx"
Cohesion: 0.15
Nodes (19): MarkdownBody, AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText, DocumentPreview(), empty (+11 more)

### Community 209 - "wiki-observation.ts"
Cohesion: 0.08
Nodes (35): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, checkInput(), observeComparisonInputs(), comparisonEvaluator(), evaluate(), confirmed (+27 more)

### Community 210 - "sanitize"
Cohesion: 0.13
Nodes (21): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), redactCredentials(), redactUnquoted(), BEARER_CREDENTIAL (+13 more)

### Community 211 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 212 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 215 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `.activeClaims`, `workKey`, `hasUncertainEffects`, `StageResult`, `requests.ts`, `github-delivery.ts`, `resume-arrivals.ts`, `observed.ts`, `run-retrospective.ts`, `conversations/conversations.ts`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `Role`, `ownedPath`, `metadata-recheck-cards.ts`, `continuation-evidence.ts`, `handsOff`, `activeEffectId`, `process.ts`, `MapView.tsx`, `accessibility-sources.ts`, `judge-resumes.ts`, `.save`, `trial-pr-edit.ts`, `project-bindings.ts`, `write-boundary.ts`, `offices.ts`, `review-dependencies.ts`, `assignment-prompt.ts`, `agents.ts`, `currentAssignment`, `it-request.ts`, `route-activation.ts`, `retrospective-subject.ts`, `holdReason`, `index.ts`, `maintenance/maintenance.ts`, `jira-stage.ts`, `read-only-stop.ts`, `deploy.ts`, `goal-reviews.ts`, `ref_zod`, `scheduled-captures.ts`, `blocker-followups.ts`, `tracking-issue.ts`, `metadata-context.ts`, `accept-retrospective.ts`, `scheduled-captures.ts`, `incidents.ts`, `pre-tool-command-inventory.py`, `pr-conversation-comment.ts`, `HistoryRefusal`, `it-specialist.ts`, `http/commands.ts`, `assignment-poll.ts`, `pr-observation-graphql.ts`, `incidents/routes.ts`, `ITDeskBlockers.tsx`, `marker-correction-task.ts`, `source-review-evidence.ts`, `.emit`, `run-accounting.ts`, `artifact`, `investigations/ledger.ts`, `conversations/slack.ts`, `knowledge.ts`, `weekly-rollup.ts`, `vendor-readback-action.ts`, `pre-tool-vendor-readback.ts`, `prompts/conversations.ts`, `jiraBinding`, `features/commands.ts`, `promotion-pr.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `activation-recovery.ts`, `ticket-evidence.ts`, `Ticket`, `Offices`, `hours-history.ts`, `outbox.ts`, `continue-unsealed-qa.ts`, `source-scan-archive.ts`, `provider-observation.ts`, `session-bridge.ts`, `on-merge-sync.cjs`, `cms-handoff/ledger.ts`, `indeterminate`, `admit.ts`, `cms-handoff/verify.ts`, `admit-improvement.ts`, `readiness/failed-check-diagnosis.ts`, `notifications.ts`, `restart-writer.ts`, `original-git.ts`, `original-writer.ts`, `Execute`, `maintenance-readback.ts`, `jira-time.ts`, `scoped-reads.ts`, `transport.ts`, `scheduler.ts`, `authorization.ts`, `store/effects.ts`, `delivery-hints.ts`, `routing.cjs`, `time-scope.ts`, `retired-completion.ts`, `features/workflow.ts`, `projects.ts`, `failed-native-archive.ts`, `ref_node_path`, `coordination-pump.ts`, `.getEffect`, `work.ts`, `session-scope.ts`, `bot-redo/request.ts`, `release-unpark.ts`, `jira-reads.ts`, `bot-redo/ledger.ts`, `reconcile-merges.cjs`, `workflow-audit/audit.ts`, `jira-attempts.ts`, `brain-suggestion.ts`, `move-aside.ts`, `vendor-handoff.ts`, `wiki-observation.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `.activeClaims` be split into smaller, more focused modules?**
  _Cohesion score 0.0649452269170579 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `.activeClaims`, `workKey`, `hasUncertainEffects`, `original-writer.ts`, `Execute`, `StageResult`, `github-delivery.ts`, `original-git.ts`, `resume-arrivals.ts`, `requests.ts`, `run-retrospective.ts`, `transport.ts`, `OfficeSnapshot`, `authorization.ts`, `delivery-retry.ts`, `conversations/conversations.ts`, `scheduler.ts`, `delivery-hints.ts`, `metadata-recheck-cards.ts`, `continuation-evidence.ts`, `officeTime`, `handsOff`, `activeEffectId`, `ref_node_path`, `trial-pr-edit.ts`, `coordination-pump.ts`, `index.tsx`, `bot-redo/request.ts`, `release-unpark.ts`, `currentAssignment`, `retrospective-subject.ts`, `holdReason`, `park-unadmitted-metadata.ts`, `bot-redo/ledger.ts`, `reconcile-merges.cjs`, `maintenance/maintenance.ts`, `workflow-audit/audit.ts`, `stopped-record.ts`, `quota/reconcile.ts`, `tracking-issue.ts`, `metadata-context.ts`, `scheduled-captures.ts`, `incidents.ts`, `call-scope.ts`, `HistoryRefusal`, `move-aside.ts`, `it-specialist.ts`, `scan.ts`, `assignment-poll.ts`, `marker-correction-task.ts`, `artifact`, `wiki-observation.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `activation-recovery.ts`, `Offices`, `outbox.ts`, `recovery-read-scope.ts`, `source-scan-archive.ts`, `on-merge-sync.cjs`, `readiness/failed-check-diagnosis.ts`, `notifications.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.03570469798657718 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `recovery-read-scope.ts` to `routing.cjs`, `assignment-poll.ts`, `call-scope.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.032164589973920604 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05607886089813801 - nodes in this community are weakly interconnected._