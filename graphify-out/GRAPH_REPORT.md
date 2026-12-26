# Graph Report - the-office  (2026-12-26)

## Corpus Check
- 2019 files · ~911,884 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11114 nodes · 52336 edges · 220 communities (213 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1511 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d8cdcef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- accept-stage-result.ts
- Store
- officeTime
- StageResult
- http/commands.ts
- index.tsx
- index.tsx
- resume-arrivals.ts
- observed.ts
- run-retrospective.ts
- officeTime
- OfficeSnapshot
- App.tsx
- delivery-retry.ts
- ticket-stage-runner.ts
- authorization.ts
- eligibility.ts
- metadata-recheck-cards.ts
- statusField
- MapView.tsx
- handsOff
- investigations/ledger.ts
- display-check.ts
- ref_node_fs
- MapView.tsx
- source-review-evidence.ts
- judge-resumes.ts
- .save
- Conversation.tsx
- trial-pr-edit.ts
- azure.ts
- write-boundary.ts
- ref_node_crypto
- review-dependencies.ts
- worker-runtime.ts
- outbox.ts
- agents.ts
- conversations/conversations.ts
- GitHubDelivery
- deploy-command.ts
- route-activation.ts
- retrospective-subject.ts
- assignment-poll.ts
- hasUncertainEffects
- index.ts
- OfficeScene.tsx
- jira-stage.ts
- own-work.ts
- deploy.ts
- .transaction
- ref_zod
- credential-spans.ts
- stopped-record.ts
- .getEffect
- scheduled-captures.ts
- blocker-followups.ts
- tracking-issue.ts
- metadata-context.ts
- admit-improvement.ts
- scheduled-captures.ts
- incidents.ts
- pre-tool-command-inventory.py
- recovery-read-scope.ts
- telemetry/subscription/boundary.ts
- accounted-write.ts
- HistoryRefusal
- it-specialist.ts
- checkedProjectKey
- cms-handoff/capture.ts
- coordination-pump.ts
- pr-observation-graphql.ts
- incidents/routes.ts
- metadata-admission.ts
- shared.ts
- archive-plan.cjs
- marker-correction-task.ts
- source-review-evidence.ts
- failed-native-archive.ts
- run-accounting.ts
- workflow-audit/audit.ts
- qa/assignment.ts
- run.ts
- backlog-promotion.ts
- wiki-observation.ts
- knowledge.ts
- engine.ts
- pre-tool-vendor-readback.ts
- notifications.ts
- activeEffectId
- Role
- investigations/ledger.ts
- jiraBinding
- service-plist.ts
- features/commands.ts
- features.ts
- promotion-pr.ts
- routing.ts
- admit.ts
- covered-alert/observe.ts
- source-scan-archive.ts
- ticket-evidence.ts
- transition-readback.ts
- Offices
- hours-history.ts
- it-request.ts
- promotion-pr.ts
- repair.ts
- board-recovery-draft.ts
- source-scan-archive.ts
- security.ts
- move.ts
- provider-observation.ts
- session-bridge.ts
- on-merge-sync.cjs
- track-alerts.ts
- indeterminate
- admit.ts
- controller-runtime.ts
- MaintenanceRun
- readiness/failed-check-diagnosis.ts
- process.ts
- session-context-client.ts
- ref_node_child_process
- model-launches/inventory.ts
- merge-wiki-sync.cjs
- observe-github-merges.ts
- restart-writer.ts
- bot-redo/ledger.ts
- original-git.ts
- snapshot-stores.ts
- release-unpark.ts
- digest
- brain/brain-maintenance.ts
- jira-time.ts
- trial-packet.ts
- service-health.ts
- time-scope.ts
- cost-ledger.ts
- scheduler.ts
- session-context-client.ts
- result.ts
- contracts/write-identity.ts
- exercise.cjs
- repair-assignment-readback.ts
- owner-merged-stopped.ts
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- ref_node_crypto
- poll-timings.ts
- retired-completion.ts
- features.ts
- bot-redo/request.ts
- command
- recorded-gh-command.ts
- owned-artifact.ts
- daily-cto.ts
- plans.cjs
- Coordinator
- GitHubOperations
- work.ts
- SoundPlayer
- session-scope.ts
- bot-redo/reconcile.ts
- installation-token.ts
- control-store.ts
- session-scope.ts
- common.cjs
- RecoveryReadEvidence
- source-review-boundary.ts
- validTicket
- record-push.ts
- automation-merge.ts
- reconcile-merges.cjs
- validate-stage.ts
- publisher-wait.ts
- cto-collector.ts
- trial-comment.ts
- original-evidence.ts
- provider-email.ts
- deployment-fence.ts
- retired-links.cjs
- operator-restart.ts
- seeded-office-lessons.ts
- resume-control.ts
- validate_pr_body.cjs
- session-inventory-worker.ts
- claude-session-inventory.ts
- release-marker-policy.ts
- restoreInPlace
- serve-graph.cjs
- move-aside.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- create-candidate.ts
- retire-bot-closed-pr.ts
- push-credentials.ts
- retired-links.cjs
- qa-plan-retry.ts
- windowFor
- qa-plan-continuation.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- incident-command.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- ref_node_child_process
- session-snapshot-cleanup.ts
- ref_zod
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
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts
- `MaintenanceCandidate` --references--> `RetrospectiveTrigger`  [EXTRACTED]
  server/knowledge/maintenance-triggers.ts → src/contracts/knowledge.ts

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

## Communities (220 total, 7 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.03
Nodes (240): draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), accountQuotaWait(), unresolvedVerification(), dispatchLeadAssessment() (+232 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (86): currentBoundWorker(), OPEN_FINDINGS_STOP, legacyRecovery(), assertRefusalInputs(), candidateMatches(), Refusal, acceptStageResult(), openFindingsStop() (+78 more)

### Community 2 - "Store"
Cohesion: 0.02
Nodes (203): ConversationRetry, readBoundRecovery(), readBoundResult(), inspect(), quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs (+195 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (126): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+118 more)

### Community 4 - "StageResult"
Cohesion: 0.05
Nodes (123): recoverCompletedQuota(), reviewedImplementer(), findingsBlock(), DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), reviewParkInstruction(), reviewParkSuperseded() (+115 more)

### Community 5 - "http/commands.ts"
Cohesion: 0.13
Nodes (26): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), configureKnowledge(), declineLessonIssue(), reactivateLesson(), retireLesson() (+18 more)

### Community 6 - "index.tsx"
Cohesion: 0.03
Nodes (137): queueMergeNotice(), BasePreflightBoardRetry, assertNoModelFallback(), scratchInstructions(), file, run, runs, safeComparison() (+129 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (104): TeamView, lessonDecisionState(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+96 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (70): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha, canonical() (+62 more)

### Community 9 - "observed.ts"
Cohesion: 0.07
Nodes (68): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+60 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (94): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+86 more)

### Community 11 - "officeTime"
Cohesion: 0.06
Nodes (47): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+39 more)

### Community 12 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (102): writerOutbox(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), JiraQueueProgress, TicketProgress (+94 more)

### Community 13 - "App.tsx"
Cohesion: 0.05
Nodes (61): outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction (+53 more)

### Community 14 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (45): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+37 more)

### Community 15 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (90): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), classifyStop() (+82 more)

### Community 16 - "authorization.ts"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 17 - "eligibility.ts"
Cohesion: 0.13
Nodes (22): QA_STAGES, Reviewed, withoutReviewAdvisories(), deliveryNextStage(), casePacket(), originalCase(), refusal, caseProvider() (+14 more)

### Community 18 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (94): laneName(), movableLane(), moveLane(), effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark() (+86 more)

### Community 19 - "statusField"
Cohesion: 0.10
Nodes (48): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialManualStart(), Lane, MOVABLE (+40 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.03
Nodes (103): KnowledgeActivity, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline() (+95 more)

### Community 21 - "handsOff"
Cohesion: 0.08
Nodes (67): metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards() (+59 more)

### Community 22 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (33): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+25 more)

### Community 23 - "display-check.ts"
Cohesion: 0.07
Nodes (49): DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED, DISPLAY_STAGE (+41 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (53): restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+45 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.07
Nodes (48): assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), changeDigest() (+40 more)

### Community 26 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (79): original(), BaselineClaim, actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields (+71 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+35 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (74): plainWords(), tidy(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch (+66 more)

### Community 29 - "Conversation.tsx"
Cohesion: 0.11
Nodes (33): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+25 more)

### Community 30 - "trial-pr-edit.ts"
Cohesion: 0.13
Nodes (36): RouteEntry, bindEditPacket(), editPatchTarget(), editPreState(), assertSavedTrial(), isTrialWriter(), trialExpectedState(), trialWork() (+28 more)

### Community 31 - "azure.ts"
Cohesion: 0.09
Nodes (37): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+29 more)

### Community 32 - "write-boundary.ts"
Cohesion: 0.11
Nodes (26): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+18 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.08
Nodes (53): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+45 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (72): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+64 more)

### Community 35 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (45): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key() (+37 more)

### Community 36 - "outbox.ts"
Cohesion: 0.09
Nodes (33): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+25 more)

### Community 37 - "agents.ts"
Cohesion: 0.05
Nodes (54): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, canFileGithubIssue(), followupAction() (+46 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 39 - "GitHubDelivery"
Cohesion: 0.05
Nodes (90): hasOrdinaryLaneWrite(), removeAdoptedClone(), namedRepairIds(), acceptConflictRepair(), GitHubDelivery, restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding() (+82 more)

### Community 40 - "deploy-command.ts"
Cohesion: 0.09
Nodes (55): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+47 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (57): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+49 more)

### Community 42 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (56): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+48 more)

### Community 43 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (63): retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), refusal() (+55 more)

### Community 44 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (112): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+104 more)

### Community 45 - "index.ts"
Cohesion: 0.05
Nodes (65): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+57 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.06
Nodes (39): qualify(), ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+31 more)

### Community 47 - "jira-stage.ts"
Cohesion: 0.06
Nodes (62): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT (+54 more)

### Community 48 - "own-work.ts"
Cohesion: 0.16
Nodes (19): nextAttemptAt(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops(), StatusHeld (+11 more)

### Community 49 - "deploy.ts"
Cohesion: 0.08
Nodes (58): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), ControllerEffects, DEPLOY_PROJECT (+50 more)

### Community 50 - ".transaction"
Cohesion: 0.11
Nodes (27): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), automaticEnabled(), automaticFeature(), FeaturePlanningConfig (+19 more)

### Community 51 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (70): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), DisplayReading, expectedWait() (+62 more)

### Community 54 - ".getEffect"
Cohesion: 0.07
Nodes (28): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), comparableSlackText(), labelIsUrl(), coherentSendReceipt() (+20 more)

### Community 55 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (56): automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+48 more)

### Community 56 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+48 more)

### Community 57 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (73): coveredSubjects(), HarnessEffect, NEEDS_EFFECT_ID, runGuard(), readBackOrThrow(), retryRead(), AlertIssue, alertIssueBody() (+65 more)

### Community 58 - "metadata-context.ts"
Cohesion: 0.09
Nodes (60): retainsMetadataAdvisories(), assertAttestedSelection(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection(), selection, sha, unpublished() (+52 more)

### Community 59 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+65 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (55): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved() (+47 more)

### Community 61 - "incidents.ts"
Cohesion: 0.06
Nodes (71): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+63 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.07
Nodes (58): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+50 more)

### Community 63 - "recovery-read-scope.ts"
Cohesion: 0.03
Nodes (115): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), boardReadFailure(), add(), addSource() (+107 more)

### Community 64 - "telemetry/subscription/boundary.ts"
Cohesion: 0.08
Nodes (44): examples(), rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+36 more)

### Community 65 - "accounted-write.ts"
Cohesion: 0.16
Nodes (19): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseComment(), RedoPayload, checkboxArgs() (+11 more)

### Community 66 - "HistoryRefusal"
Cohesion: 0.07
Nodes (59): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+51 more)

### Community 67 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 68 - "checkedProjectKey"
Cohesion: 0.08
Nodes (45): knowledgeActivity(), assessLessonGap(), assessment, sentence, assignmentKnowledge(), attemptedFiling(), assignmentQuery(), KnowledgeContext (+37 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (68): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+60 more)

### Community 70 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (61): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+53 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (57): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+49 more)

### Community 72 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (65): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+57 more)

### Community 73 - "metadata-admission.ts"
Cohesion: 0.07
Nodes (69): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), attestedPredecessor(), currentAttestedRecheck() (+61 more)

### Community 74 - "shared.ts"
Cohesion: 0.03
Nodes (86): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), knowledgeOutbox(), PreferencesRouteContext (+78 more)

### Community 75 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 76 - "marker-correction-task.ts"
Cohesion: 0.07
Nodes (55): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+47 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (29): knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+21 more)

### Community 78 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (57): clip(), coveredMaintenanceStop(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId(), visibleMaintenanceTriggerIds(), dailyCheckpointRoute() (+49 more)

### Community 79 - "run-accounting.ts"
Cohesion: 0.04
Nodes (83): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), CompletionReader, add(), CodexRequest (+75 more)

### Community 80 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 81 - "qa/assignment.ts"
Cohesion: 0.08
Nodes (43): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+35 more)

### Community 82 - "run.ts"
Cohesion: 0.13
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 83 - "backlog-promotion.ts"
Cohesion: 0.08
Nodes (39): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+31 more)

### Community 84 - "wiki-observation.ts"
Cohesion: 0.11
Nodes (27): recordAcceptedKnowledge(), recordCitations(), sameSubject(), WorkerKnowledgeResult, wikiRepair, checks, checkWikiMerge(), earlierChecker (+19 more)

### Community 85 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), learningSignals(), Input, BRAIN_SCOPE (+33 more)

### Community 86 - "engine.ts"
Cohesion: 0.07
Nodes (22): dependencyEligibility(), HISTORICAL_ASSIGNEE, noQuotaHold, ResumeProject, enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail() (+14 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.08
Nodes (49): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+41 more)

### Community 88 - "notifications.ts"
Cohesion: 0.09
Nodes (29): clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), configureNotices(), mergeText() (+21 more)

### Community 89 - "activeEffectId"
Cohesion: 0.07
Nodes (73): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog() (+65 more)

### Community 90 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (43): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+35 more)

### Community 92 - "jiraBinding"
Cohesion: 0.10
Nodes (18): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), bindFeature(), verifyFeatureEnhance(), JiraFeaturePublisher, Assignment (+10 more)

### Community 93 - "service-plist.ts"
Cohesion: 0.10
Nodes (35): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+27 more)

### Community 94 - "features/commands.ts"
Cohesion: 0.13
Nodes (48): commandFeature(), reviewQuestions(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan(), reserveReplacement() (+40 more)

### Community 95 - "features.ts"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 97 - "routing.ts"
Cohesion: 0.09
Nodes (29): readBoundedNoFollowSync(), validModelSetting(), accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment (+21 more)

### Community 98 - "admit.ts"
Cohesion: 0.10
Nodes (36): controller, messages, Provider, account(), codexRevision(), emailAddress, expiration(), admit() (+28 more)

### Community 99 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (35): [id, job, ...extra], project, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment() (+27 more)

### Community 100 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 101 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+22 more)

### Community 102 - "transition-readback.ts"
Cohesion: 0.11
Nodes (28): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), carriedNotRepeated(), changeScopeNote() (+20 more)

### Community 103 - "Offices"
Cohesion: 0.10
Nodes (8): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 104 - "hours-history.ts"
Cohesion: 0.07
Nodes (48): OPERATOR_LOGIN, Attempt, Project, Registry, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+40 more)

### Community 105 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.10
Nodes (26): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, decode(), instant, observation, positive, recordCmsHandoff() (+18 more)

### Community 107 - "repair.ts"
Cohesion: 0.07
Nodes (69): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+61 more)

### Community 108 - "board-recovery-draft.ts"
Cohesion: 0.16
Nodes (22): activeRetry(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), runHarnessStage(), harnessStageResult() (+14 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 110 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 111 - "move.ts"
Cohesion: 0.32
Nodes (8): hasLaneEffect(), readBackLegacyLane(), Route, commentOnStop(), readStopComment(), assertIssueOwner(), moveStoppedCard(), StoppedCard

### Community 112 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 113 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (26): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), OUTCOME, qaComment(), remote(), STAGE, currentEnvironmentWait() (+18 more)

### Community 115 - "track-alerts.ts"
Cohesion: 0.14
Nodes (22): AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+14 more)

### Community 116 - "indeterminate"
Cohesion: 0.08
Nodes (47): Classification, ClassifyInput, CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix() (+39 more)

### Community 117 - "admit.ts"
Cohesion: 0.16
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+18 more)

### Community 118 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 119 - "MaintenanceRun"
Cohesion: 0.15
Nodes (23): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+15 more)

### Community 120 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (26): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+18 more)

### Community 121 - "process.ts"
Cohesion: 0.09
Nodes (33): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+25 more)

### Community 122 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 123 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 124 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 127 - "restart-writer.ts"
Cohesion: 0.14
Nodes (26): quotaReplayBlocker(), writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+18 more)

### Community 128 - "bot-redo/ledger.ts"
Cohesion: 0.30
Nodes (12): NOT_LANDED_SETTLE_MS, belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+4 more)

### Community 129 - "original-git.ts"
Cohesion: 0.14
Nodes (39): classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+31 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 131 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 132 - "digest"
Cohesion: 0.03
Nodes (142): recoverCTOInput(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), read(), cleanupDeliveryScratch() (+134 more)

### Community 133 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 134 - "jira-time.ts"
Cohesion: 0.09
Nodes (40): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+32 more)

### Community 135 - "trial-packet.ts"
Cohesion: 0.10
Nodes (25): ProofComment, QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, AppTrialPacket (+17 more)

### Community 136 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+15 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.10
Nodes (34): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+26 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 139 - "scheduler.ts"
Cohesion: 0.11
Nodes (19): Clock, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+11 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 141 - "result.ts"
Cohesion: 0.09
Nodes (28): MONTHS, providerLimit(), exercise(), claudeRefusalAssistant(), claudeResult(), codexRefusal(), Event, outcome() (+20 more)

### Community 142 - "contracts/write-identity.ts"
Cohesion: 0.15
Nodes (21): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+13 more)

### Community 143 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 144 - "repair-assignment-readback.ts"
Cohesion: 0.11
Nodes (31): defaultPickupStatus(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+23 more)

### Community 145 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.10
Nodes (40): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+32 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.20
Nodes (6): packedConsumerPnpmRepair(), sha256(), CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 151 - "poll-timings.ts"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 152 - "retired-completion.ts"
Cohesion: 0.09
Nodes (27): ActionFact, harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+19 more)

### Community 153 - "features.ts"
Cohesion: 0.11
Nodes (23): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+15 more)

### Community 154 - "bot-redo/request.ts"
Cohesion: 0.22
Nodes (17): observeFailedMergeChecks(), AdoptionBinding, assertAutomationAuthority(), rebaseArgs(), adoptionFor(), botOf(), assertRedoRoute(), attempted() (+9 more)

### Community 155 - "command"
Cohesion: 0.10
Nodes (40): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+32 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 157 - "owned-artifact.ts"
Cohesion: 0.19
Nodes (14): savedStageCompletion(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 158 - "daily-cto.ts"
Cohesion: 0.06
Nodes (49): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), currentCitations(), Fact (+41 more)

### Community 159 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 160 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 161 - "GitHubOperations"
Cohesion: 0.22
Nodes (9): diagnosticProof(), ownedArtifact(), rawHash(), recoverDiscovery(), scopeNote(), GitHubOperations, Assessment, closeNativeRefresh() (+1 more)

### Community 162 - "work.ts"
Cohesion: 0.06
Nodes (48): retryableMarkerStop(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+40 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 165 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 166 - "installation-token.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 167 - "control-store.ts"
Cohesion: 0.18
Nodes (9): systemClock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 169 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 173 - "record-push.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 174 - "automation-merge.ts"
Cohesion: 0.33
Nodes (10): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge(), linkState, nativeLinked() (+2 more)

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.24
Nodes (18): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), recoveryHeld(), DeliveryPreflight (+10 more)

### Community 176 - "validate-stage.ts"
Cohesion: 0.27
Nodes (10): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+2 more)

### Community 177 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 178 - "cto-collector.ts"
Cohesion: 0.15
Nodes (26): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+18 more)

### Community 179 - "trial-comment.ts"
Cohesion: 0.16
Nodes (30): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+22 more)

### Community 180 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+2 more)

### Community 181 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 182 - "deployment-fence.ts"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 183 - "retired-links.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 184 - "operator-restart.ts"
Cohesion: 0.36
Nodes (8): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), readUnpublishedCheckout()

### Community 185 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 186 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.24
Nodes (15): sourceGap, savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 188 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 195 - "move-aside.ts"
Cohesion: 0.22
Nodes (19): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+11 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 198 - "create-candidate.ts"
Cohesion: 0.43
Nodes (6): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate()

### Community 199 - "retire-bot-closed-pr.ts"
Cohesion: 0.31
Nodes (9): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+1 more)

### Community 200 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 202 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 205 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 210 - "qa-plan-continuation.ts"
Cohesion: 0.21
Nodes (11): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+3 more)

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

### Community 217 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 219 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 221 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 222 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 225 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 227 - "ref_zod"
Cohesion: 0.13
Nodes (11): commit, comparison, sha, commit, LegacyRepairBinding, path, Health, IdleObservation (+3 more)

### Community 232 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 233 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `accept-stage-result.ts`, `StageResult`, `http/commands.ts`, `index.tsx`, `resume-arrivals.ts`, `observed.ts`, `run-retrospective.ts`, `officeTime`, `OfficeSnapshot`, `delivery-retry.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `eligibility.ts`, `metadata-recheck-cards.ts`, `statusField`, `handsOff`, `investigations/ledger.ts`, `MapView.tsx`, `source-review-evidence.ts`, `judge-resumes.ts`, `.save`, `trial-pr-edit.ts`, `azure.ts`, `write-boundary.ts`, `ref_node_crypto`, `review-dependencies.ts`, `worker-runtime.ts`, `agents.ts`, `conversations/conversations.ts`, `GitHubDelivery`, `route-activation.ts`, `retrospective-subject.ts`, `assignment-poll.ts`, `hasUncertainEffects`, `index.ts`, `OfficeScene.tsx`, `jira-stage.ts`, `own-work.ts`, `deploy.ts`, `.transaction`, `ref_zod`, `stopped-record.ts`, `.getEffect`, `scheduled-captures.ts`, `blocker-followups.ts`, `tracking-issue.ts`, `metadata-context.ts`, `admit-improvement.ts`, `scheduled-captures.ts`, `pre-tool-command-inventory.py`, `accounted-write.ts`, `HistoryRefusal`, `it-specialist.ts`, `checkedProjectKey`, `cms-handoff/capture.ts`, `coordination-pump.ts`, `pr-observation-graphql.ts`, `incidents/routes.ts`, `metadata-admission.ts`, `shared.ts`, `marker-correction-task.ts`, `source-review-evidence.ts`, `failed-native-archive.ts`, `run-accounting.ts`, `qa/assignment.ts`, `run.ts`, `backlog-promotion.ts`, `wiki-observation.ts`, `knowledge.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `notifications.ts`, `activeEffectId`, `jiraBinding`, `features/commands.ts`, `promotion-pr.ts`, `routing.ts`, `covered-alert/observe.ts`, `ticket-evidence.ts`, `transition-readback.ts`, `Offices`, `hours-history.ts`, `it-request.ts`, `promotion-pr.ts`, `board-recovery-draft.ts`, `move.ts`, `provider-observation.ts`, `session-bridge.ts`, `on-merge-sync.cjs`, `track-alerts.ts`, `indeterminate`, `admit.ts`, `controller-runtime.ts`, `MaintenanceRun`, `observe-github-merges.ts`, `restart-writer.ts`, `bot-redo/ledger.ts`, `original-git.ts`, `release-unpark.ts`, `digest`, `brain/brain-maintenance.ts`, `jira-time.ts`, `time-scope.ts`, `scheduler.ts`, `contracts/write-identity.ts`, `repair-assignment-readback.ts`, `owner-merged-stopped.ts`, `routing.cjs`, `time-scope.ts`, `retired-completion.ts`, `bot-redo/request.ts`, `command`, `owned-artifact.ts`, `daily-cto.ts`, `GitHubOperations`, `session-scope.ts`, `bot-redo/reconcile.ts`, `installation-token.ts`, `control-store.ts`, `automation-merge.ts`, `reconcile-merges.cjs`, `cto-collector.ts`, `trial-comment.ts`, `original-evidence.ts`, `validate_pr_body.cjs`, `claude-session-inventory.ts`, `move-aside.ts`, `create-candidate.ts`, `push-credentials.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.028843348072994993 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `run-retrospective.ts`, `accept-stage-result.ts`, `original-git.ts`, `release-unpark.ts`, `StageResult`, `digest`, `index.tsx`, `bot-redo/ledger.ts`, `resume-arrivals.ts`, `time-scope.ts`, `run-retrospective.ts`, `scheduler.ts`, `OfficeSnapshot`, `App.tsx`, `delivery-retry.ts`, `authorization.ts`, `eligibility.ts`, `metadata-recheck-cards.ts`, `statusField`, `owner-merged-stopped.ts`, `handsOff`, `officeTime`, `retired-completion.ts`, `bot-redo/request.ts`, `worker-runtime.ts`, `outbox.ts`, `bot-redo/reconcile.ts`, `agents.ts`, `GitHubDelivery`, `retrospective-subject.ts`, `assignment-poll.ts`, `hasUncertainEffects`, `automation-merge.ts`, `reconcile-merges.cjs`, `validate-stage.ts`, `cto-collector.ts`, `trial-comment.ts`, `original-evidence.ts`, `stopped-record.ts`, `operator-restart.ts`, `tracking-issue.ts`, `metadata-context.ts`, `scheduled-captures.ts`, `recovery-read-scope.ts`, `accounted-write.ts`, `HistoryRefusal`, `move-aside.ts`, `it-specialist.ts`, `unit-test-scope.mjs`, `create-candidate.ts`, `coordination-pump.ts`, `retire-bot-closed-pr.ts`, `metadata-admission.ts`, `shared.ts`, `marker-correction-task.ts`, `backlog-promotion.ts`, `activeEffectId`, `jiraBinding`, `routing.ts`, `covered-alert/observe.ts`, `board-recovery-draft.ts`, `move.ts`, `on-merge-sync.cjs`, `track-alerts.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `observe-github-merges.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04787878787878788 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `routing.cjs`, `assignment-poll.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.024115755627009645 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05892600166628797 - nodes in this community are weakly interconnected._