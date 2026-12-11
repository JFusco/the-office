# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1722 files · ~764,808 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9408 nodes · 43326 edges · 222 communities (212 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ab6f9a1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- holdReason
- dependencies.ts
- MapView.tsx
- route-activation.ts
- metadata-admission.ts
- project-graphql.ts
- officeTime
- index.tsx
- incidents/routes.ts
- handsOff
- PMQueue.tsx
- change-scope.ts
- App.tsx
- github-readiness.ts
- retirement-hold.ts
- MapView.tsx
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- team-conversation-pump.ts
- trial-comment.ts
- process.ts
- github-delivery.ts
- features/commands.ts
- github-workflows.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- accessibility-sources.ts
- currentAssignment
- EffectIntent
- draft-provenance.ts
- assignments.ts
- HistoryRefusal
- stopped-record.ts
- backlog-promotion.ts
- conversations/conversations.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- Ticket
- queue-repairs.ts
- admit-repair-waits.ts
- blocker-followups.ts
- MaintenanceRun
- delivery-retry.ts
- ref_node_path
- pr-observation-graphql.ts
- requests.ts
- ref_zod
- Conversation.tsx
- workflow-log/capture.ts
- sanitize
- superseded-wiki-pr.ts
- deploy-plan.ts
- agents.ts
- OfficeSnapshot
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- investigations/ledger.ts
- call-scope.ts
- retire-backlogged.ts
- audit.ts
- recovery-read-scope.ts
- assignment-poll.ts
- store/effects.ts
- coordination-tick.ts
- deploy-plan.ts
- shared.ts
- rate-limit-samples.ts
- Role
- ref_node_sqlite
- .emit
- ref_node_child_process
- reconcileGitHubWrite
- ticket-evidence.ts
- own-work.ts
- common.cjs
- sanitizeObject
- copy.ts
- .transaction
- Offices
- weekly-rollup.ts
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- workKey
- quota/assignment.ts
- session-bridge.ts
- vendor-issue.ts
- archive-plan.cjs
- enrollment-gate.ts
- .getEffect
- cost-ledger.ts
- security.ts
- observe-github-merges.ts
- jira-time.ts
- identity-runtime.ts
- assign-unowned-issue.ts
- telemetry.ts
- backup-stores.ts
- marker-correction-task.ts
- Goals.tsx
- owned-artifact.ts
- redactEvidence
- session-context-file.ts
- ownedPath
- session-context-client.ts
- github.ts
- outbox.ts
- time-scope.ts
- brain-maintenance.ts
- on-merge-sync.cjs
- daily-cto.ts
- indeterminate
- TelemetryPanel.tsx
- SourceScanArchive
- DeploymentFence
- features.ts
- telemetry/report.ts
- launch-profile.ts
- write-boundary.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- bare-value.ts
- JiraIssuePublisher
- session-context-file.ts
- ITDeskBlockers.tsx
- quota-writer-attribution.ts
- projects.ts
- spawn-command.ts
- Lesson
- offices.ts
- on-merge-sync.cjs
- record-push.ts
- digest
- ref_zod
- marker-correction.ts
- preferences-store.ts
- refresh-issue-state.cjs
- lesson-selection.ts
- release-marker-stop.ts
- resume-after-sign-in.ts
- release-marker-check.ts
- repair-freeze.ts
- model-routes.ts
- call-ledger.ts
- harness-baseline.ts
- command
- viewer.js
- link-draft-issue.ts
- session-scope.ts
- jira-stage.ts
- plans.cjs
- RecoveryReadEvidence
- timed-statements.ts
- conflict-refresh-budget.ts
- it-specialist.ts
- engine.ts
- retrospective-subject.ts
- publish-pr.ts
- reconcile-merges.cjs
- artifact
- release-marker-policy.ts
- board-preflight.ts
- OfficeConfigView.tsx
- connectWith
- knowledge.ts
- original-evidence.ts
- useLiveTiming.ts
- workflow-log/assignment.ts
- resume-control.ts
- source-review-boundary.ts
- release-floor.ts
- serve-graph.cjs
- supersedingDelivery
- validate_pr_body.cjs
- transport.ts
- claude-session-inventory.ts
- pr-conversation-comment.ts
- dependabot-tracker-timeline.ts
- QuotaGovernor
- extract-worker.mjs
- merge-wiki-sync.cjs
- push-credentials.ts
- session-coverage.ts
- incident-command.ts
- reconcile-merges.cjs
- bareSpans
- Execute
- time-readback.ts
- packed-consumer-pnpm.ts
- session-snapshot-cleanup.ts
- backup-stores.ts
- unsent-time.ts
- base-preflight-read.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- create-candidate.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- server/cli.ts
- reuse-quality.mjs
- discovery-recovery.ts
- restoreInPlace
- jira-attempts.ts
- continue-access-only-plan.ts
- CommandRegistry
- unblock-brief.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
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

## Communities (222 total, 10 thin omitted)

### Community 0 - "holdReason"
Cohesion: 0.07
Nodes (80): partialLocalCleanupCandidate(), savedActivationFailure(), assertContinuationWorker(), continuationScope(), continuationWorkerProof(), continuationWorktree(), negativeWorker(), continuationGuard() (+72 more)

### Community 1 - "dependencies.ts"
Cohesion: 0.11
Nodes (34): requireDeliveryAuthority(), assertMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), openJobOwner(), verifyOwnedIssueStatus(), CardResumeRoute (+26 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.07
Nodes (57): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+49 more)

### Community 3 - "route-activation.ts"
Cohesion: 0.08
Nodes (52): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+44 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (97): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), isAttestedMetadataFinding(), retainsMetadataAdvisories() (+89 more)

### Community 5 - "project-graphql.ts"
Cohesion: 0.07
Nodes (58): hasLaneEffect(), readBackLegacyLane(), Route, resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), projectCards() (+50 more)

### Community 6 - "officeTime"
Cohesion: 0.07
Nodes (106): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+98 more)

### Community 7 - "index.tsx"
Cohesion: 0.05
Nodes (96): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery() (+88 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+42 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (90): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, handsOff(), admitTechnicalReviewPark(), assertRecoveredImplementationApproach() (+82 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.06
Nodes (90): packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+82 more)

### Community 11 - "change-scope.ts"
Cohesion: 0.10
Nodes (37): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+29 more)

### Community 12 - "App.tsx"
Cohesion: 0.05
Nodes (55): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+47 more)

### Community 13 - "github-readiness.ts"
Cohesion: 0.07
Nodes (89): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), wikiInventoryClaim(), WikiInventoryClaimDisplaced, assessDeliveryEligibility(), MISSING_NATIVE_LINK (+81 more)

### Community 14 - "retirement-hold.ts"
Cohesion: 0.16
Nodes (19): deliveryHumanHeld(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+11 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.05
Nodes (113): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, laneName(), MOVABLE (+105 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), APPROACH_GUIDANCE, ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+63 more)

### Community 19 - "jiraBinding"
Cohesion: 0.09
Nodes (56): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+48 more)

### Community 20 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (35): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+27 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+47 more)

### Community 22 - "process.ts"
Cohesion: 0.07
Nodes (56): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+48 more)

### Community 23 - "github-delivery.ts"
Cohesion: 0.04
Nodes (97): queueMergeNotice(), BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), ProjectProgress, removeAdoptedClone(), findingsBlock(), assertDeliveryMayMutate() (+89 more)

### Community 24 - "features/commands.ts"
Cohesion: 0.18
Nodes (22): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction() (+14 more)

### Community 25 - "github-workflows.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.08
Nodes (31): AFTER_LABEL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME, GAP (+23 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (45): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+37 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (53): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+45 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (58): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+50 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 31 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (45): maintenancePolicies(), captureMaintenanceStep(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+37 more)

### Community 32 - "currentAssignment"
Cohesion: 0.08
Nodes (57): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), withoutReviewAdvisories(), needsDecision(), acceptStageResult(), recordJobApproach() (+49 more)

### Community 33 - "EffectIntent"
Cohesion: 0.06
Nodes (43): Write, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), reserveIdentity(), Assign, Board (+35 more)

### Community 34 - "draft-provenance.ts"
Cohesion: 0.06
Nodes (53): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+45 more)

### Community 35 - "assignments.ts"
Cohesion: 0.07
Nodes (35): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+27 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.07
Nodes (62): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+54 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.09
Nodes (51): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+43 more)

### Community 38 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (63): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+55 more)

### Community 39 - "conversations/conversations.ts"
Cohesion: 0.10
Nodes (16): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+8 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (89): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+81 more)

### Community 42 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+30 more)

### Community 43 - "deploy.ts"
Cohesion: 0.11
Nodes (45): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DEPLOY_STEPS, DeployFacts, append() (+37 more)

### Community 44 - "index.ts"
Cohesion: 0.06
Nodes (54): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+46 more)

### Community 45 - "Ticket"
Cohesion: 0.06
Nodes (56): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+48 more)

### Community 46 - "queue-repairs.ts"
Cohesion: 0.06
Nodes (75): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+67 more)

### Community 47 - "admit-repair-waits.ts"
Cohesion: 0.06
Nodes (60): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+52 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 49 - "MaintenanceRun"
Cohesion: 0.09
Nodes (41): vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), inspectHistoricalCommands(), bindOriginalComments(), comment, providerId (+33 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (51): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+43 more)

### Community 51 - "ref_node_path"
Cohesion: 0.05
Nodes (60): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), actionInventory() (+52 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.12
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+21 more)

### Community 53 - "requests.ts"
Cohesion: 0.10
Nodes (47): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+39 more)

### Community 54 - "ref_zod"
Cohesion: 0.11
Nodes (43): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+35 more)

### Community 55 - "Conversation.tsx"
Cohesion: 0.10
Nodes (36): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+28 more)

### Community 56 - "workflow-log/capture.ts"
Cohesion: 0.15
Nodes (22): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+14 more)

### Community 57 - "sanitize"
Cohesion: 0.07
Nodes (56): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+48 more)

### Community 58 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (46): abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError, closeSuperseded(), comment(), CommentStep (+38 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.12
Nodes (37): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+29 more)

### Community 60 - "agents.ts"
Cohesion: 0.04
Nodes (65): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+57 more)

### Community 61 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (35): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+27 more)

### Community 62 - "work.ts"
Cohesion: 0.11
Nodes (24): DeliveryAuthorityInput, effectiveCause(), REPLACED, ITContext, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness() (+16 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (45): pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentDiagnostics(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), lessonPurpose() (+37 more)

### Community 64 - "indeterminate"
Cohesion: 0.22
Nodes (23): fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable(), walkCommits() (+15 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (42): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), baselined(), baselineLearning(), LEARNING_BASELINES, maintainLearning(), busyMaintenanceIds() (+34 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.08
Nodes (47): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+39 more)

### Community 67 - "call-scope.ts"
Cohesion: 0.07
Nodes (51): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), failed(), githubAuthError(), graphqlCounts() (+43 more)

### Community 68 - "retire-backlogged.ts"
Cohesion: 0.08
Nodes (43): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+35 more)

### Community 69 - "audit.ts"
Cohesion: 0.09
Nodes (39): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+31 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.13
Nodes (36): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+28 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (80): ATTEMPT_DELAYS_MS, retryCandidateCleanup(), implementationLane(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+72 more)

### Community 72 - "store/effects.ts"
Cohesion: 0.07
Nodes (36): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+28 more)

### Community 73 - "coordination-tick.ts"
Cohesion: 0.13
Nodes (19): reconcileNoticeConfirmations(), dependencyCompletionKey(), legacy, reconcileContinuations(), pruneCompletedReads(), READ_OPERATIONS, RETAINED_PER_ACTION, checkpointWindow() (+11 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (46): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+38 more)

### Community 75 - "shared.ts"
Cohesion: 0.04
Nodes (72): ConversationRetry, adoptedQuotaWriter(), incompleteDeliveryWriters(), accounting, DeliverySubject, nonDelivery, originalReads, HarnessControl (+64 more)

### Community 76 - "rate-limit-samples.ts"
Cohesion: 0.09
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, WriteCredential, serviceIdentity (+11 more)

### Community 77 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 79 - ".emit"
Cohesion: 0.08
Nodes (43): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal (+35 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 81 - "reconcileGitHubWrite"
Cohesion: 0.14
Nodes (20): officeMergeProvenance(), GitHubOperations, githubIdentity(), discoveredAuthor(), discoveryAuthors(), savedAuthor(), routeCutover(), reconcileGitHubWrite() (+12 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 83 - "own-work.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop() (+28 more)

### Community 84 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 85 - "sanitizeObject"
Cohesion: 0.06
Nodes (36): project, [projectId, jobId, ...extra], privateInventory(), archiveOldReports(), RETAINED_REPORTS, DATA, sanitizeObject(), checkpointLabel() (+28 more)

### Community 86 - "copy.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 87 - ".transaction"
Cohesion: 0.11
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), JiraFeaturePublisher, DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+22 more)

### Community 88 - "Offices"
Cohesion: 0.11
Nodes (6): QuestionNotifications, InFlightOperations, recoveryReadProject(), deliveryTeamQueue(), Offices, markCaptureStart()

### Community 89 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (37): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+29 more)

### Community 90 - "service-health.ts"
Cohesion: 0.10
Nodes (25): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+17 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.15
Nodes (27): ClaimStore, originalClaimIds(), originalClaims(), retiredStageClaim(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+19 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.09
Nodes (41): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+33 more)

### Community 93 - "workKey"
Cohesion: 0.06
Nodes (73): readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+65 more)

### Community 94 - "quota/assignment.ts"
Cohesion: 0.13
Nodes (14): accountKey(), currentSubscription(), Subscription, Options, QuotaAssignment, requireCurrentQuota(), QuotaObservations, attachments (+6 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 96 - "vendor-issue.ts"
Cohesion: 0.10
Nodes (30): appendPage(), boundQuery, closesByDirective(), ClosingIssuePull, publicationClosingQuery, publishedClosingIssues(), defaultPickupStatus(), discover() (+22 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 98 - "enrollment-gate.ts"
Cohesion: 0.33
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+7 more)

### Community 99 - ".getEffect"
Cohesion: 0.07
Nodes (60): coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), AlertContext, observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+52 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId() (+18 more)

### Community 101 - "security.ts"
Cohesion: 0.11
Nodes (22): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+14 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.12
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 105 - "assign-unowned-issue.ts"
Cohesion: 0.13
Nodes (27): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+19 more)

### Community 106 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "marker-correction-task.ts"
Cohesion: 0.14
Nodes (30): applyCorrection(), moveBranch(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep (+22 more)

### Community 109 - "Goals.tsx"
Cohesion: 0.11
Nodes (26): SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+18 more)

### Community 110 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (32): acceptedCheckpointResult(), BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), readOwnedSessionArtifact(), reasonOf() (+24 more)

### Community 111 - "redactEvidence"
Cohesion: 0.14
Nodes (26): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+18 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 113 - "ownedPath"
Cohesion: 0.13
Nodes (30): assessmentSubject(), assessOriginal(), privatePath(), blob(), MODES, TreeEntry, verifySnapshot(), walk() (+22 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 115 - "github.ts"
Cohesion: 0.15
Nodes (24): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+16 more)

### Community 116 - "outbox.ts"
Cohesion: 0.10
Nodes (40): githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved() (+32 more)

### Community 117 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), boardUsd() (+19 more)

### Community 118 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.10
Nodes (29): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+21 more)

### Community 120 - "daily-cto.ts"
Cohesion: 0.07
Nodes (34): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+26 more)

### Community 121 - "indeterminate"
Cohesion: 0.15
Nodes (28): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+20 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 123 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 124 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 125 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 126 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 127 - "launch-profile.ts"
Cohesion: 0.21
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 128 - "write-boundary.ts"
Cohesion: 0.10
Nodes (33): TrackerEffects, GitHubAppConfig, AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+25 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 133 - "JiraIssuePublisher"
Cohesion: 0.20
Nodes (3): contentSchema(), JiraIssuePublisher, publicationDescription()

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 135 - "ITDeskBlockers.tsx"
Cohesion: 0.23
Nodes (13): followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps() (+5 more)

### Community 136 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+15 more)

### Community 137 - "projects.ts"
Cohesion: 0.05
Nodes (73): [id, job, ...extra], project, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, assertFeaturePlanningConfig() (+65 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 139 - "Lesson"
Cohesion: 0.13
Nodes (15): LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, Lesson (+7 more)

### Community 140 - "offices.ts"
Cohesion: 0.09
Nodes (23): reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), Clock, DELIVERY_CONCURRENCY, LOCAL_BINDINGS (+15 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (25): remoteSlug(), slugify(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render() (+17 more)

### Community 142 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 143 - "digest"
Cohesion: 0.12
Nodes (28): recoverCTOInput(), assessDeliveryAuthority(), accountQuotaWait(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership() (+20 more)

### Community 144 - "ref_zod"
Cohesion: 0.06
Nodes (79): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines() (+71 more)

### Community 145 - "marker-correction.ts"
Cohesion: 0.13
Nodes (24): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+16 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 148 - "lesson-selection.ts"
Cohesion: 0.19
Nodes (13): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, MAINTENANCE, MAX_LESSONS, normalPath(), PURPOSES (+5 more)

### Community 149 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (15): Classification, MarkerInspection, ReleaseMarkerRefusal, releaseMarkerStop(), short(), wording(), Candidate, readUnpublishedCheckout() (+7 more)

### Community 150 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 151 - "release-marker-check.ts"
Cohesion: 0.23
Nodes (16): Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate, MarkerObservation (+8 more)

### Community 152 - "repair-freeze.ts"
Cohesion: 0.13
Nodes (31): currentOutbox(), deliveryRetryDecisions(), restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject() (+23 more)

### Community 153 - "model-routes.ts"
Cohesion: 0.15
Nodes (15): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, qaPolicyRoute(), validModelSetting() (+7 more)

### Community 154 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 156 - "command"
Cohesion: 0.08
Nodes (24): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+16 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "link-draft-issue.ts"
Cohesion: 0.22
Nodes (13): CARD_STATUS_QUERY, commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), linkDraftIssue() (+5 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 160 - "jira-stage.ts"
Cohesion: 0.06
Nodes (55): waitingStep(), reviewInstructions(), changeScopeNote(), movedHeadNote(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume(), jiraStagePrompt() (+47 more)

### Community 161 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, substantive(), walk(), association(), auditedDigests() (+18 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 164 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 165 - "it-specialist.ts"
Cohesion: 0.16
Nodes (18): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery() (+10 more)

### Community 166 - "engine.ts"
Cohesion: 0.05
Nodes (36): noQuotaHold, ResumeProject, AzureMonitor, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+28 more)

### Community 167 - "retrospective-subject.ts"
Cohesion: 0.20
Nodes (14): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+6 more)

### Community 168 - "publish-pr.ts"
Cohesion: 0.08
Nodes (52): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), recheckBasePreflight(), activeRetry(), enterBoundRetry(), parentPrerequisite(), readBackSavedDraftUpdates() (+44 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "artifact"
Cohesion: 0.08
Nodes (69): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+61 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "board-preflight.ts"
Cohesion: 0.08
Nodes (78): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+70 more)

### Community 173 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 174 - "connectWith"
Cohesion: 0.44
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 175 - "knowledge.ts"
Cohesion: 0.09
Nodes (41): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), LessonSelection (+33 more)

### Community 176 - "original-evidence.ts"
Cohesion: 0.19
Nodes (14): decode(), Native, NativeRead, nativeReads(), Original, originalCacheObservation(), earliestWorkers(), missing() (+6 more)

### Community 177 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 178 - "workflow-log/assignment.ts"
Cohesion: 0.22
Nodes (14): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+6 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 180 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (16): priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 181 - "release-floor.ts"
Cohesion: 0.40
Nodes (5): Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "supersedingDelivery"
Cohesion: 0.29
Nodes (11): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext() (+3 more)

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "transport.ts"
Cohesion: 0.14
Nodes (12): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+4 more)

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "pr-conversation-comment.ts"
Cohesion: 0.27
Nodes (10): REBASE, rebaseArgs(), OPERATOR_LOGIN, Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl() (+2 more)

### Community 188 - "dependabot-tracker-timeline.ts"
Cohesion: 0.17
Nodes (12): TRACKER_WRITE_WINDOW_MS, completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect, projectAutomationActor(), trackerStatusEventFields, Field (+4 more)

### Community 189 - "QuotaGovernor"
Cohesion: 0.23
Nodes (4): GitHubMonitor, QuotaGate, QuotaGovernor, Resource

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 192 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 193 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 194 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 197 - "Execute"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), ClassifyInput, Execute

### Community 198 - "time-readback.ts"
Cohesion: 0.19
Nodes (11): JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS (+3 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "backup-stores.ts"
Cohesion: 0.26
Nodes (10): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+2 more)

### Community 202 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 203 - "base-preflight-read.ts"
Cohesion: 0.21
Nodes (18): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), unsettledFor() (+10 more)

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 207 - "create-candidate.ts"
Cohesion: 0.31
Nodes (9): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+1 more)

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 215 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (9): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+1 more)

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 218 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 220 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 221 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `holdReason`, `dependencies.ts`, `route-activation.ts`, `metadata-admission.ts`, `project-graphql.ts`, `handsOff`, `github-readiness.ts`, `retirement-hold.ts`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `team-conversation-pump.ts`, `trial-comment.ts`, `process.ts`, `github-delivery.ts`, `features/commands.ts`, `github-workflows.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `accessibility-sources.ts`, `currentAssignment`, `EffectIntent`, `draft-provenance.ts`, `assignments.ts`, `HistoryRefusal`, `backlog-promotion.ts`, `conversations/conversations.ts`, `cms-handoff/capture.ts`, `index.ts`, `Ticket`, `admit-repair-waits.ts`, `blocker-followups.ts`, `MaintenanceRun`, `delivery-retry.ts`, `ref_node_path`, `pr-observation-graphql.ts`, `requests.ts`, `workflow-log/capture.ts`, `sanitize`, `superseded-wiki-pr.ts`, `agents.ts`, `OfficeSnapshot`, `work.ts`, `worker-runtime.ts`, `record-trigger.ts`, `investigations/ledger.ts`, `retire-backlogged.ts`, `assignment-poll.ts`, `store/effects.ts`, `coordination-tick.ts`, `deploy-plan.ts`, `.emit`, `reconcileGitHubWrite`, `ticket-evidence.ts`, `own-work.ts`, `sanitizeObject`, `copy.ts`, `.transaction`, `Offices`, `weekly-rollup.ts`, `writer-admission.ts`, `restart-writer.ts`, `workKey`, `quota/assignment.ts`, `session-bridge.ts`, `vendor-issue.ts`, `enrollment-gate.ts`, `.getEffect`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `identity-runtime.ts`, `assign-unowned-issue.ts`, `marker-correction-task.ts`, `owned-artifact.ts`, `redactEvidence`, `ownedPath`, `github.ts`, `outbox.ts`, `time-scope.ts`, `on-merge-sync.cjs`, `daily-cto.ts`, `indeterminate`, `write-boundary.ts`, `poll-timings.ts`, `JiraIssuePublisher`, `offices.ts`, `record-push.ts`, `digest`, `ref_zod`, `marker-correction.ts`, `lesson-selection.ts`, `release-marker-stop.ts`, `resume-after-sign-in.ts`, `release-marker-check.ts`, `repair-freeze.ts`, `harness-baseline.ts`, `command`, `link-draft-issue.ts`, `jira-stage.ts`, `engine.ts`, `retrospective-subject.ts`, `publish-pr.ts`, `artifact`, `board-preflight.ts`, `knowledge.ts`, `original-evidence.ts`, `workflow-log/assignment.ts`, `source-review-boundary.ts`, `supersedingDelivery`, `pr-conversation-comment.ts`, `dependabot-tracker-timeline.ts`, `QuotaGovernor`, `push-credentials.ts`, `Execute`, `time-readback.ts`, `unsent-time.ts`, `base-preflight-read.ts`, `create-candidate.ts`, `discovery-recovery.ts`, `jira-attempts.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.06644736842105263 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `holdReason`, `dependencies.ts`, `metadata-admission.ts`, `project-graphql.ts`, `officeTime`, `ITDeskBlockers.tsx`, `handsOff`, `PMQueue.tsx`, `offices.ts`, `github-readiness.ts`, `record-push.ts`, `digest`, `retirement-hold.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `marker-correction.ts`, `team-conversation-pump.ts`, `trial-comment.ts`, `release-marker-stop.ts`, `github-delivery.ts`, `repair-freeze.ts`, `release-marker-check.ts`, `dispatch-resume.ts`, `link-draft-issue.ts`, `currentAssignment`, `draft-provenance.ts`, `HistoryRefusal`, `conflict-refresh-budget.ts`, `backlog-promotion.ts`, `stopped-record.ts`, `publish-pr.ts`, `retrospective-subject.ts`, `artifact`, `board-preflight.ts`, `queue-repairs.ts`, `original-evidence.ts`, `MaintenanceRun`, `delivery-retry.ts`, `ref_node_path`, `workflow-log/assignment.ts`, `requests.ts`, `workflow-log/capture.ts`, `superseded-wiki-pr.ts`, `App.tsx`, `work.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `call-scope.ts`, `retire-backlogged.ts`, `recovery-read-scope.ts`, `assignment-poll.ts`, `store/effects.ts`, `deploy-plan.ts`, `base-preflight-read.ts`, `create-candidate.ts`, `reconcileGitHubWrite`, `discovery-recovery.ts`, `writer-admission.ts`, `restart-writer.ts`, `workKey`, `vendor-issue.ts`, `.getEffect`, `observe-github-merges.ts`, `marker-correction-task.ts`, `redactEvidence`, `ownedPath`, `outbox.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `dependencies.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11184939091915837 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `holdReason`, `dependencies.ts`, `poll-timings.ts`, `project-graphql.ts`, `JiraIssuePublisher`, `incidents/routes.ts`, `projects.ts`, `change-scope.ts`, `offices.ts`, `github-readiness.ts`, `record-push.ts`, `digest`, `ref_zod`, `marker-correction.ts`, `pilot-delivery.ts`, `jiraBinding`, `process.ts`, `github-delivery.ts`, `repair-freeze.ts`, `harness-baseline.ts`, `link-draft-issue.ts`, `accessibility-sources.ts`, `currentAssignment`, `EffectIntent`, `draft-provenance.ts`, `assignments.ts`, `engine.ts`, `publish-pr.ts`, `cms-handoff/capture.ts`, `board-preflight.ts`, `index.ts`, `Ticket`, `admit-repair-waits.ts`, `MaintenanceRun`, `ref_node_path`, `resume-control.ts`, `requests.ts`, `ref_zod`, `release-floor.ts`, `sanitize`, `pr-conversation-comment.ts`, `agents.ts`, `QuotaGovernor`, `deploy-plan.ts`, `worker-runtime.ts`, `indeterminate`, `call-scope.ts`, `retire-backlogged.ts`, `time-readback.ts`, `assignment-poll.ts`, `store/effects.ts`, `shared.ts`, `rate-limit-samples.ts`, `create-candidate.ts`, `.emit`, `reconcileGitHubWrite`, `ticket-evidence.ts`, `copy.ts`, `.transaction`, `weekly-rollup.ts`, `continue-access-only-plan.ts`, `service-health.ts`, `CommandRegistry`, `quota/assignment.ts`, `session-bridge.ts`, `vendor-issue.ts`, `cost-ledger.ts`, `jira-time.ts`, `identity-runtime.ts`, `assign-unowned-issue.ts`, `github.ts`, `brain-maintenance.ts`, `on-merge-sync.cjs`, `SourceScanArchive`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06869820903501737 - nodes in this community are weakly interconnected._
- **Should `route-activation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07932310946589106 - nodes in this community are weakly interconnected._