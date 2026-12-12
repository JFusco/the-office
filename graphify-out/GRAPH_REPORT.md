# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1716 files · ~759,833 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9355 nodes · 42970 edges · 224 communities (215 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1340 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `42757203`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- harnessDelivers
- ref_node_path
- digest
- activeEffectId
- index.tsx
- HistoryRefusal
- agents.ts
- assignments.ts
- OfficeSnapshot
- run-retrospective.ts
- board-preflight.ts
- ref_react
- officeTime
- worker-runtime.ts
- github-delivery.ts
- sanitize
- App.tsx
- index.ts
- dispatch-resume.ts
- jiraBinding
- features.ts
- ref_zod
- stopped-record.ts
- Conversation.tsx
- delivery-retry.ts
- metadata-recheck-cards.ts
- project-graphql.ts
- Store
- scheduled-captures.ts
- incidents/routes.ts
- requests.ts
- deploy.ts
- OfficeScene.tsx
- github-check-selection.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- setup-stop-cap.ts
- source-review-evidence.ts
- Coordinator
- pr-observation-graphql.ts
- intent.ts
- pilot-delivery.ts
- .transaction
- judge-resumes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- telemetry.ts
- store/effects.ts
- holdReason
- transition-readback.ts
- constellation-runtime.ts
- knowledge.ts
- state-parts.ts
- engine.ts
- call-scope.ts
- github-calls.ts
- StageResult
- stopped-card/reconcile.ts
- release-manifest.ts
- project-bindings.ts
- jiraBinding
- scheduled-captures.ts
- record-trigger.ts
- coordination-pump.ts
- accessibility-sources.ts
- record-trigger.ts
- QuestionStepper.tsx
- InspectorContent.tsx
- source-scan-archive.ts
- ticket-evidence.ts
- GitHubDelivery
- github.ts
- learning-events.ts
- recovery-read-scope.ts
- Role
- jira-time.ts
- rollback.ts
- write-boundary.ts
- backup-stores.ts
- ticket-evidence.ts
- marker-correction.ts
- jira-stage.ts
- dependencies.ts
- routing.ts
- it-specialist.ts
- control-store.ts
- scheduler.ts
- shared.ts
- indeterminate
- OfficeSnapshot
- common.cjs
- weekly-rollup.ts
- github-readiness.ts
- merge-wiki-sync.cjs
- request.ts
- repair-assignment-readback.ts
- dashboard-identity.ts
- observe-github-merges.ts
- stage-prompts.ts
- linked-pickup.ts
- service-health.ts
- credential-spans.ts
- quota-writer-attribution.ts
- server/cli.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- api-routes.ts
- spawn-command.ts
- session-bridge.ts
- MaintenanceRun
- routing.cjs
- session-context-client.ts
- projects.ts
- deploy-plan.ts
- on-merge-sync.cjs
- assignment-poll.ts
- coordination.ts
- original-git.ts
- archive-plan.cjs
- conversations/slack.ts
- pr-conversation-comment.ts
- resume-arrivals.ts
- transport.ts
- admission.ts
- run-accounting.ts
- cost-ledger.ts
- poll-timings.ts
- security.ts
- session-bridge.ts
- harness-baseline.ts
- provider-observation.ts
- follow-production.ts
- change-scope.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- Engine
- bare-value.ts
- pickup-owners.ts
- dates.cjs
- session-context-file.ts
- DeploymentFence
- investigations/ledger.ts
- coordination-tick.ts
- session-scope.ts
- record-push.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- .getEffect
- own-binding-blocks.ts
- readBoundedBytesNoFollowSync
- continue-ownership-read.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- deployed-fixes.ts
- source-review-boundary.ts
- command
- ref_node_child_process
- observe-prs.ts
- model-routes.ts
- verify-covered-alert.ts
- codex-rollout.ts
- commit-object.ts
- cms-handoff/ledger.ts
- push-credentials.ts
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- telemetry/report.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- detail-html.cjs
- restoreInPlace
- RecoveryReadEvidence
- spawn-command.ts
- notifications.ts
- session-coverage.ts
- DailyCTO.tsx
- resume-after-sign-in.ts
- vendor-readback-action.ts
- admit-improvement.ts
- work.ts
- backlog-promotion.ts
- vendor-handoff.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- release-identity.ts
- retire-backlogged.ts
- pnpm-age-violation.ts
- extract-worker.mjs
- inspect.ts
- daily-cto.ts
- restart-writer.ts
- unit-test-scope.mjs
- lesson-selection.ts
- excerpts.ts
- prewriter.ts
- bareSpans
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- useLiveTiming.ts
- processGroupAlive
- workflow-log/assignment.ts
- session-snapshot-cleanup.ts
- owned-artifact.ts
- interrupted-work-recovery.ts
- pr-body.ts
- OfficeConfigView.tsx
- conflict-refresh-budget.ts
- MergeNoticeEvidence
- merge-notice-evidence.ts
- incident-command.ts
- install-service.mjs
- document.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 662 edges
2. `TicketJob` - 401 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 215 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts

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

## Communities (224 total, 9 thin omitted)

### Community 0 - "harnessDelivers"
Cohesion: 0.09
Nodes (39): pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld(), incompleteDeliveryWriters(), gateRegisteredDelivery() (+31 more)

### Community 1 - "ref_node_path"
Cohesion: 0.04
Nodes (116): qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction (+108 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (120): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding, Content (+112 more)

### Community 3 - "activeEffectId"
Cohesion: 0.06
Nodes (83): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, coveredEffects() (+75 more)

### Community 4 - "index.tsx"
Cohesion: 0.07
Nodes (67): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), LinkedFeatures(), QuestionRound(), lessonIssueFeedback(), LABELS (+59 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 6 - "agents.ts"
Cohesion: 0.04
Nodes (75): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+67 more)

### Community 7 - "assignments.ts"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+24 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (82): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, deliveryRepairProjection(), failedCheckDetail() (+74 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (61): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+53 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.07
Nodes (75): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+67 more)

### Community 11 - "ref_react"
Cohesion: 0.06
Nodes (67): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ApprovalPreview(), DeliveryProps, FeatureDelivery() (+59 more)

### Community 12 - "officeTime"
Cohesion: 0.07
Nodes (99): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+91 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (37): candidateWorkspaceEnvironment(), assignmentSubject(), assertBriefingScope(), LOCAL_BINDINGS, ModelRoute, labels, toolActivity(), workerActivity() (+29 more)

### Community 14 - "github-delivery.ts"
Cohesion: 0.03
Nodes (165): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+157 more)

### Community 15 - "sanitize"
Cohesion: 0.07
Nodes (53): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+45 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (63): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+55 more)

### Community 17 - "index.ts"
Cohesion: 0.06
Nodes (40): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+32 more)

### Community 18 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (55): ReleasedBy, coveredAuthority(), deliveryAdmission(), dependencyEligibility(), admissible(), OWN_RECONCILIATION, STOPPED, stoppedCardEligible() (+47 more)

### Community 19 - "jiraBinding"
Cohesion: 0.09
Nodes (59): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+51 more)

### Community 20 - "features.ts"
Cohesion: 0.10
Nodes (41): commandFeature(), reviewQuestions(), confirmBrief(), FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+33 more)

### Community 21 - "ref_zod"
Cohesion: 0.12
Nodes (20): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest (+12 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+60 more)

### Community 23 - "Conversation.tsx"
Cohesion: 0.10
Nodes (37): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+29 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (72): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+64 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (88): ProjectCard, effectIdGuard(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked (+80 more)

### Community 26 - "project-graphql.ts"
Cohesion: 0.08
Nodes (70): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+62 more)

### Community 27 - "Store"
Cohesion: 0.05
Nodes (64): ConversationRetry, NOT_AT_TARGET, CARD_STATUS_QUERY, cardStatusFrom(), accounting, DeliverySubject, nonDelivery, originalReads (+56 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.07
Nodes (56): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+48 more)

### Community 29 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+48 more)

### Community 30 - "requests.ts"
Cohesion: 0.06
Nodes (58): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+50 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (33): abandon(), advance(), deploy(), exclusively(), append(), assertNext(), deployJournalPath(), DeployStepState (+25 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (32): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+24 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (44): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+36 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+38 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "setup-stop-cap.ts"
Cohesion: 0.10
Nodes (30): currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops() (+22 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (58): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+50 more)

### Community 40 - "Coordinator"
Cohesion: 0.07
Nodes (5): savePickup(), withGitHubSource(), coordination(), Coordinator, PollTrace

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (44): responseBody(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+36 more)

### Community 42 - "intent.ts"
Cohesion: 0.14
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 43 - "pilot-delivery.ts"
Cohesion: 0.08
Nodes (58): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+50 more)

### Community 44 - ".transaction"
Cohesion: 0.10
Nodes (39): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+31 more)

### Community 45 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+34 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (45): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+37 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "outbox.ts"
Cohesion: 0.07
Nodes (43): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved(), priorConversationResolution() (+35 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 50 - "store/effects.ts"
Cohesion: 0.08
Nodes (34): GitHubFeaturePublisher, OPERATOR_LOGIN, Assign, Board, Content, GitHubIssuePublisher, number(), same() (+26 more)

### Community 51 - "holdReason"
Cohesion: 0.04
Nodes (177): reconcileConversation(), recoverCTOInput(), blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof() (+169 more)

### Community 52 - "transition-readback.ts"
Cohesion: 0.09
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 53 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.08
Nodes (30): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, CONSOLIDATED, CONSOLIDATED_AT (+22 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 56 - "engine.ts"
Cohesion: 0.12
Nodes (36): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+28 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (46): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+38 more)

### Community 58 - "github-calls.ts"
Cohesion: 0.06
Nodes (28): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, bindGitHubRunner() (+20 more)

### Community 59 - "StageResult"
Cohesion: 0.07
Nodes (26): implementationWorkerContext(), JiraOperations, QA_STAGES, REFUSED_RECEIPT, RefusedQAResult, Run, SAVE_REFUSALS, savedStageCompletion() (+18 more)

### Community 60 - "stopped-card/reconcile.ts"
Cohesion: 0.08
Nodes (53): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, pendingCoveredBinding(), protectedAlertOriginal() (+45 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.16
Nodes (18): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+10 more)

### Community 62 - "project-bindings.ts"
Cohesion: 0.11
Nodes (31): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+23 more)

### Community 63 - "jiraBinding"
Cohesion: 0.10
Nodes (21): assertEnrollable(), JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+13 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (51): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+43 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (40): DeliverySlot, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 66 - "coordination-pump.ts"
Cohesion: 0.14
Nodes (37): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+29 more)

### Community 67 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (51): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), captureLearning(), captureMaintenanceStep(), actionable(), affectedScopes, assignedAsExpected() (+43 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 69 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 70 - "InspectorContent.tsx"
Cohesion: 0.09
Nodes (44): TelemetryReport, FeatureList(), FeatureOverview(), FeatureWorkspace(), blank(), goalInput, Goals(), resetDraft() (+36 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 72 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+26 more)

### Community 73 - "GitHubDelivery"
Cohesion: 0.06
Nodes (56): removeAdoptedClone(), parkUnadmittedMetadata(), observePrerequisites(), dispatchLeadAssessment(), GitHubDelivery, MetadataDecision, assertUnpublishedEffects(), resumeReviewedMerge() (+48 more)

### Community 74 - "github.ts"
Cohesion: 0.10
Nodes (27): withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project, githubPRDescription(), closingDirectives() (+19 more)

### Community 75 - "learning-events.ts"
Cohesion: 0.10
Nodes (34): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), recordLearningOpportunity(), clip() (+26 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "Role"
Cohesion: 0.09
Nodes (56): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+48 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (56): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+48 more)

### Community 79 - "rollback.ts"
Cohesion: 0.09
Nodes (36): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), option(), realMachine() (+28 more)

### Community 80 - "write-boundary.ts"
Cohesion: 0.04
Nodes (104): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+96 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (34): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+26 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+52 more)

### Community 84 - "jira-stage.ts"
Cohesion: 0.10
Nodes (30): carriedNotRepeated(), changeScopeNote(), Scoped, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE (+22 more)

### Community 85 - "dependencies.ts"
Cohesion: 0.23
Nodes (13): compatible(), DependencyStores, issueKey(), PrerequisiteSchema, validatePrerequisites(), completedClosure(), retirable(), retireCompletedIssues() (+5 more)

### Community 86 - "routing.ts"
Cohesion: 0.11
Nodes (21): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.16
Nodes (18): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery() (+10 more)

### Community 88 - "control-store.ts"
Cohesion: 0.08
Nodes (20): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+12 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.09
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 90 - "shared.ts"
Cohesion: 0.11
Nodes (24): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, jiraQueueProgress(), nextStage(), archiveByMonth(), archiveHistory() (+16 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (54): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), nativeDeliveryResolved(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions() (+46 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (31): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+23 more)

### Community 95 - "github-readiness.ts"
Cohesion: 0.24
Nodes (12): approveMerge(), AdoptionBinding, assertAutomationAuthority(), finishLeadReview(), merge(), verifyPR(), mergeAuthorityNote(), assertHarnessMayMerge() (+4 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.11
Nodes (49): observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), adoptionFor(), belongsTo(), matchesRedo() (+41 more)

### Community 98 - "repair-assignment-readback.ts"
Cohesion: 0.20
Nodes (10): assignProducedIssue(), ProducedIssue, BrainFollowup, Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), SETTLED (+2 more)

### Community 99 - "dashboard-identity.ts"
Cohesion: 0.21
Nodes (13): boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+5 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 101 - "stage-prompts.ts"
Cohesion: 0.10
Nodes (28): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+20 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.15
Nodes (26): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+18 more)

### Community 103 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+15 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (16): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 106 - "server/cli.ts"
Cohesion: 0.16
Nodes (8): [cmd,...rawArgs], AppTrialCommandIO, cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "api-routes.ts"
Cohesion: 0.12
Nodes (22): implementationPreview(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), apiRoute(), codeGraphBlob(), exec (+14 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "MaintenanceRun"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.12
Nodes (5): seedOfficeLessons(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 115 - "projects.ts"
Cohesion: 0.11
Nodes (33): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, OfficeConfigInputs, officeConfigSummary() (+25 more)

### Community 116 - "deploy-plan.ts"
Cohesion: 0.17
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+17 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (63): Execute, rejectStalePromotions(), reconcileBacklogPromotions(), stoppedReviewKeys(), adoptDependabot(), closesIssue(), linkedBody(), linkPR() (+55 more)

### Community 119 - "coordination.ts"
Cohesion: 0.14
Nodes (18): confirmedGone(), goneQuery(), STOPPED, readGoneTickets(), checkpointWindow(), dueAt(), localDay(), ReviewResult (+10 more)

### Community 120 - "original-git.ts"
Cohesion: 0.12
Nodes (39): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+31 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - "conversations/slack.ts"
Cohesion: 0.18
Nodes (12): reconcileNoticeConfirmations(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, goalNoticeAuthorized(), sendGoalNotice() (+4 more)

### Community 123 - "pr-conversation-comment.ts"
Cohesion: 0.24
Nodes (12): REBASE, rebaseArgs(), rebaseComment(), checkedBox(), readBackRedo(), Execute, postPrComment(), prCommentArgs() (+4 more)

### Community 124 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (44): eventId(), mailboxFreeze(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted() (+36 more)

### Community 125 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 126 - "admission.ts"
Cohesion: 0.15
Nodes (23): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+15 more)

### Community 127 - "run-accounting.ts"
Cohesion: 0.12
Nodes (26): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES (+18 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.06
Nodes (75): NOT_LANDED_SETTLE_MS, CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), captureCost() (+67 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 135 - "change-scope.ts"
Cohesion: 0.10
Nodes (37): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+29 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.09
Nodes (33): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), normalizeStatement(), configureKnowledge(), declineLessonIssue() (+25 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "Engine"
Cohesion: 0.08
Nodes (3): MergeNotifications, ResumeProject, Engine

### Community 139 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 140 - "pickup-owners.ts"
Cohesion: 0.22
Nodes (20): hasTriagePromotion(), adoptedTrackerHandoff(), pendingTrackerLink(), relinkedTrackerLane(), pickupBlocker(), PickupOwners, pickupOwners(), stoppedReview (+12 more)

### Community 141 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): Bound, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline (+6 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 144 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (48): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+40 more)

### Community 145 - "coordination-tick.ts"
Cohesion: 0.13
Nodes (17): dependencyCompletionKey(), legacy, reconcileContinuations(), NEXT_RUN_DUE_MS, STOPPED, REOBSERVED, dailyCheckpointRoute(), BEFORE_POLICY (+9 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+8 more)

### Community 147 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - ".getEffect"
Cohesion: 0.07
Nodes (38): settleNotLanded(), mergeEffects(), officeMerge(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack() (+30 more)

### Community 152 - "own-binding-blocks.ts"
Cohesion: 0.16
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 153 - "readBoundedBytesNoFollowSync"
Cohesion: 0.29
Nodes (6): ghConfigIsCurrent(), byteIdentity(), readBoundedBytesNoFollowSync(), BinaryFileIdentity, ObserveBinaryWrite, WriteObservation

### Community 154 - "continue-ownership-read.ts"
Cohesion: 0.23
Nodes (14): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+6 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 157 - "deployed-fixes.ts"
Cohesion: 0.18
Nodes (23): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+15 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (17): priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 159 - "command"
Cohesion: 0.10
Nodes (12): PublishedPR, ControllerMachine, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, DeployCommandOptions, ControllerLaunch, CommandRegistry (+4 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 161 - "observe-prs.ts"
Cohesion: 0.21
Nodes (18): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), teamReviewedHead(), retireInactiveDeliveries(), conflictRefreshesUsed(), MAX_BASE_UPDATES (+10 more)

### Community 162 - "model-routes.ts"
Cohesion: 0.15
Nodes (19): assertFeaturePlanningConfig(), assertAlertAssessors(), LocalBindings, localBindings(), assertModelOverrides(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS (+11 more)

### Community 163 - "verify-covered-alert.ts"
Cohesion: 0.17
Nodes (8): project, [projectId, jobId, ...extra], [id, job, ...extra], project, file, project, root, projectById()

### Community 164 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 165 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 167 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "telemetry/report.ts"
Cohesion: 0.23
Nodes (15): telemetryRoute(), TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+7 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "detail-html.cjs"
Cohesion: 0.38
Nodes (4): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 175 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 177 - "spawn-command.ts"
Cohesion: 0.16
Nodes (16): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+8 more)

### Community 178 - "notifications.ts"
Cohesion: 0.17
Nodes (16): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+8 more)

### Community 179 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 180 - "DailyCTO.tsx"
Cohesion: 0.18
Nodes (15): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), InlineText() (+7 more)

### Community 181 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 182 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (57): currentOutbox(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+49 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.23
Nodes (14): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+6 more)

### Community 184 - "work.ts"
Cohesion: 0.07
Nodes (44): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+36 more)

### Community 185 - "backlog-promotion.ts"
Cohesion: 0.21
Nodes (17): refreshBacklogPromotionOutbox(), markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore, promotionEffects() (+9 more)

### Community 186 - "vendor-handoff.ts"
Cohesion: 0.18
Nodes (16): closingPull(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects() (+8 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "release-identity.ts"
Cohesion: 0.19
Nodes (15): releaseIdentity(), ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+7 more)

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (30): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+22 more)

### Community 191 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 194 - "daily-cto.ts"
Cohesion: 0.06
Nodes (56): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, boundedIntake(), boundedJobs() (+48 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.11
Nodes (37): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+29 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "lesson-selection.ts"
Cohesion: 0.15
Nodes (16): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection, MAINTENANCE, MAX_LESSONS (+8 more)

### Community 198 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 199 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 200 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 201 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 211 - "processGroupAlive"
Cohesion: 0.18
Nodes (17): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery() (+9 more)

### Community 212 - "workflow-log/assignment.ts"
Cohesion: 0.29
Nodes (11): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "owned-artifact.ts"
Cohesion: 0.28
Nodes (10): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow() (+2 more)

### Community 215 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 216 - "pr-body.ts"
Cohesion: 0.35
Nodes (9): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+1 more)

### Community 217 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 218 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 220 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 222 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `harnessDelivers`, `ref_node_path`, `digest`, `activeEffectId`, `HistoryRefusal`, `agents.ts`, `assignments.ts`, `run-retrospective.ts`, `board-preflight.ts`, `worker-runtime.ts`, `github-delivery.ts`, `sanitize`, `dispatch-resume.ts`, `jiraBinding`, `features.ts`, `ref_zod`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `requests.ts`, `OfficeScene.tsx`, `scheduled-work.ts`, `blocker-followups.ts`, `setup-stop-cap.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `store/effects.ts`, `holdReason`, `transition-readback.ts`, `state-parts.ts`, `engine.ts`, `StageResult`, `stopped-card/reconcile.ts`, `project-bindings.ts`, `jiraBinding`, `scheduled-captures.ts`, `coordination-pump.ts`, `accessibility-sources.ts`, `record-trigger.ts`, `ticket-evidence.ts`, `GitHubDelivery`, `github.ts`, `learning-events.ts`, `Role`, `jira-time.ts`, `rollback.ts`, `write-boundary.ts`, `ticket-evidence.ts`, `marker-correction.ts`, `jira-stage.ts`, `dependencies.ts`, `routing.ts`, `control-store.ts`, `scheduler.ts`, `indeterminate`, `OfficeSnapshot`, `weekly-rollup.ts`, `github-readiness.ts`, `request.ts`, `repair-assignment-readback.ts`, `observe-github-merges.ts`, `stage-prompts.ts`, `linked-pickup.ts`, `api-routes.ts`, `session-bridge.ts`, `MaintenanceRun`, `session-context-client.ts`, `assignment-poll.ts`, `coordination.ts`, `original-git.ts`, `conversations/slack.ts`, `pr-conversation-comment.ts`, `resume-arrivals.ts`, `admission.ts`, `run-accounting.ts`, `cost-ledger.ts`, `provider-observation.ts`, `follow-production.ts`, `http/commands.ts`, `Engine`, `pickup-owners.ts`, `investigations/ledger.ts`, `coordination-tick.ts`, `record-push.ts`, `.getEffect`, `continue-ownership-read.ts`, `readiness/failed-check-diagnosis.ts`, `source-review-boundary.ts`, `command`, `observe-prs.ts`, `cms-handoff/ledger.ts`, `push-credentials.ts`, `telemetry/report.ts`, `notifications.ts`, `resume-after-sign-in.ts`, `vendor-readback-action.ts`, `admit-improvement.ts`, `work.ts`, `backlog-promotion.ts`, `vendor-handoff.ts`, `retire-backlogged.ts`, `inspect.ts`, `daily-cto.ts`, `restart-writer.ts`, `lesson-selection.ts`, `prewriter.ts`, `processGroupAlive`, `workflow-log/assignment.ts`, `owned-artifact.ts`, `interrupted-work-recovery.ts`, `pr-body.ts`, `MergeNoticeEvidence`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `harnessDelivers` be split into smaller, more focused modules?**
  _Cohesion score 0.08941176470588236 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `ref_node_path`, `provider-observation.ts`, `agents.ts`, `change-scope.ts`, `assignments.ts`, `http/commands.ts`, `Engine`, `board-preflight.ts`, `worker-runtime.ts`, `github-delivery.ts`, `index.ts`, `record-push.ts`, `jiraBinding`, `ref_zod`, `.getEffect`, `project-graphql.ts`, `Store`, `scheduled-captures.ts`, `incidents/routes.ts`, `deployed-fixes.ts`, `continue-ownership-read.ts`, `requests.ts`, `verify-covered-alert.ts`, `cms-handoff/ledger.ts`, `source-review-evidence.ts`, `intent.ts`, `pilot-delivery.ts`, `.transaction`, `deploy-command.ts`, `cms-handoff/capture.ts`, `notifications.ts`, `holdReason`, `store/effects.ts`, `transition-readback.ts`, `vendor-readback-action.ts`, `admit-improvement.ts`, `engine.ts`, `call-scope.ts`, `vendor-handoff.ts`, `StageResult`, `release-manifest.ts`, `retire-backlogged.ts`, `jiraBinding`, `project-bindings.ts`, `restart-writer.ts`, `accessibility-sources.ts`, `source-scan-archive.ts`, `ticket-evidence.ts`, `GitHubDelivery`, `github.ts`, `jira-time.ts`, `rollback.ts`, `write-boundary.ts`, `marker-correction.ts`, `processGroupAlive`, `dependencies.ts`, `routing.ts`, `pr-body.ts`, `MergeNoticeEvidence`, `weekly-rollup.ts`, `github-readiness.ts`, `repair-assignment-readback.ts`, `stage-prompts.ts`, `service-health.ts`, `api-routes.ts`, `session-bridge.ts`, `MaintenanceRun`, `deploy-plan.ts`, `coordination.ts`, `original-git.ts`, `pr-conversation-comment.ts`, `resume-arrivals.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.03542142761123807 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `metadata-recheck-cards.ts` to `harnessDelivers`, `ref_node_path`, `digest`, `activeEffectId`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `pickup-owners.ts`, `officeTime`, `github-delivery.ts`, `App.tsx`, `dispatch-resume.ts`, `record-push.ts`, `ref_zod`, `stopped-record.ts`, `.getEffect`, `delivery-retry.ts`, `project-graphql.ts`, `Store`, `readiness/failed-check-diagnosis.ts`, `requests.ts`, `github-check-selection.ts`, `observe-prs.ts`, `scheduled-work.ts`, `pilot-delivery.ts`, `outbox.ts`, `holdReason`, `work.ts`, `call-scope.ts`, `StageResult`, `stopped-card/reconcile.ts`, `retire-backlogged.ts`, `inspect.ts`, `coordination-pump.ts`, `restart-writer.ts`, `record-trigger.ts`, `daily-cto.ts`, `InspectorContent.tsx`, `prewriter.ts`, `GitHubDelivery`, `recovery-read-scope.ts`, `Role`, `marker-correction.ts`, `processGroupAlive`, `dependencies.ts`, `owned-artifact.ts`, `interrupted-work-recovery.ts`, `pr-body.ts`, `workflow-log/assignment.ts`, `conflict-refresh-budget.ts`, `routing.ts`, `merge-notice-evidence.ts`, `shared.ts`, `scheduler.ts`, `github-readiness.ts`, `OfficeSnapshot`, `request.ts`, `observe-github-merges.ts`, `stage-prompts.ts`, `linked-pickup.ts`, `assignment-poll.ts`, `original-git.ts`, `admission.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.05086848635235732 - nodes in this community are weakly interconnected._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.058442794593565585 - nodes in this community are weakly interconnected._