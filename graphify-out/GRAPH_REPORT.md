# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1718 files · ~760,768 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9363 nodes · 43028 edges · 208 communities (199 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1342 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b476f36c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- holdReason
- digest
- covered-alert/observe.ts
- index.tsx
- HistoryRefusal
- worker-runtime.ts
- lesson-selection.ts
- OfficeSnapshot
- run-retrospective.ts
- board-preflight.ts
- MapView.tsx
- officeTime
- constellation-runtime.ts
- deliveryInputSha256
- fact-bounds.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- jiraBinding
- features/commands.ts
- retired-completion.ts
- stopped-record.ts
- Conversation.tsx
- delivery-retry.ts
- metadata-recheck-cards.ts
- project-graphql.ts
- TicketJob
- scheduled-captures.ts
- coordination-pump.ts
- accept-stage-result.ts
- deploy.ts
- OfficeScene.tsx
- unsettledEffects
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- stage-prompts.ts
- source-review-evidence.ts
- project-holds.ts
- pr-observation-graphql.ts
- intent.ts
- Ticket
- offices.ts
- incidents/routes.ts
- deploy-command.ts
- cms-handoff/capture.ts
- outbox.ts
- run-accounting.ts
- EffectIntent
- tracking-issue.ts
- transition-readback.ts
- investigations/ledger.ts
- knowledge.ts
- state-parts.ts
- pilot-delivery.ts
- metered-runner.ts
- write-boundary.ts
- time-scope.ts
- .getEffect
- service-plist.ts
- sanitize
- effect.ts
- scheduled-captures.ts
- record-trigger.ts
- admit-repair-waits.ts
- accessibility-sources.ts
- record-trigger.ts
- features.ts
- TelemetryPanel.tsx
- source-scan-archive.ts
- ref_node_crypto
- ref_node_path
- QuotaGovernor
- move-lane.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- stop-service.ts
- reconcileGitHubWrite
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- office-authors.ts
- controller-runtime.ts
- bound-writer.ts
- it-specialist.ts
- ControlStore
- Store
- OfficeSnapshot
- classify-marked-commits.ts
- daily-cto.ts
- common.cjs
- weekly-rollup.ts
- local-history.ts
- merge-wiki-sync.cjs
- request.ts
- github-readiness.ts
- bot-redo/reconcile.ts
- observe-github-merges.ts
- github-delivery.ts
- handsOff
- service-health.ts
- credential-spans.ts
- json-layers.ts
- draft-provenance.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- GitHubOperations
- recover-it-handoff.ts
- session-bridge.ts
- identity-runtime.ts
- routing.cjs
- session-context-client.ts
- local-config.ts
- deploy-plan.ts
- check.cjs
- .emit
- read-command.ts
- original-git.ts
- archive-plan.cjs
- notifications.ts
- shared.ts
- resume-control.ts
- transport.ts
- card-read.ts
- sign-in-unpark.ts
- cost-ledger.ts
- poll-timings.ts
- command
- session-bridge.ts
- harness-baseline.ts
- quota/reconcile.ts
- jira-to-do.ts
- report-evidence.ts
- http/commands.ts
- validate_wiki_pr_body.cjs
- engine.ts
- conversations/conversations.ts
- dependabot-tracker-timeline.ts
- history-budget.ts
- session-context-file.ts
- DeploymentFence
- it-report.ts
- work.ts
- session-scope.ts
- pre-push-boundary.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- qa-case/reader.ts
- telemetry/report.ts
- bareSpans
- continue-unsealed-qa.ts
- timed-statements.ts
- readiness/failed-check-diagnosis.ts
- verify-covered-alert.ts
- source-review-boundary.ts
- command-registry.ts
- ref_node_child_process
- metadata-park-words.ts
- bot-redo/ledger.ts
- github-context.ts
- original-evidence.ts
- bare-value.ts
- cms-handoff/ledger.ts
- GoalList.tsx
- serve-graph.cjs
- audit.ts
- reconcile-merges.cjs
- time-readback.ts
- refresh-issue-state.cjs
- release-marker-policy.ts
- server/cli.ts
- useOfficePreferences.ts
- recovery-ledger.ts
- spawn-command.ts
- retirement-hold.ts
- SessionBridge
- ServiceHealthChecks
- reuse-quality.mjs
- MaintenanceRun
- admit-improvement.ts
- judge-resumes.ts
- owner-step-items.ts
- brain-maintenance.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- github-backlog.ts
- retire-backlogged.ts
- pnpm-age-violation.ts
- extract-worker.mjs
- inspect.ts
- InFlightOperations
- restart-writer.ts
- unit-test-scope.mjs
- excerpts.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 402 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 215 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `StageResult` - 145 edges
9. `OfficeSnapshot` - 145 edges
10. `workKey()` - 131 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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

## Communities (208 total, 9 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.11
Nodes (30): namedRepairIds(), mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+22 more)

### Community 1 - "holdReason"
Cohesion: 0.03
Nodes (208): recoverCTOInput(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema (+200 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (140): DeliveryAuthorityInput, runHarnessStage(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck() (+132 more)

### Community 3 - "covered-alert/observe.ts"
Cohesion: 0.11
Nodes (36): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), pinHistory(), trackingIdentity(), checkoutHistoryRunner(), observeOriginal() (+28 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (108): officeDate(), lessonDecisionState(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review() (+100 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.12
Nodes (37): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, compareFixedAlert(), compareHistoryTarget(), historyOid() (+29 more)

### Community 6 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (121): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+113 more)

### Community 7 - "lesson-selection.ts"
Cohesion: 0.04
Nodes (85): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage() (+77 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (90): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+82 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (68): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+60 more)

### Community 10 - "board-preflight.ts"
Cohesion: 0.11
Nodes (54): hasOrdinaryLaneWrite(), laneEffectKey(), resolveDeliveryWork(), assertCurrent(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent() (+46 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.06
Nodes (62): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+54 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (120): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, checkpointWorkHistory() (+112 more)

### Community 13 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (91): RefusalPickupParkFailure, APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, suppliedInstructionsBlock(), DISCOVERY_GUIDANCE (+83 more)

### Community 15 - "fact-bounds.ts"
Cohesion: 0.21
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (67): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+59 more)

### Community 17 - "index.ts"
Cohesion: 0.05
Nodes (67): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+59 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.13
Nodes (58): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+50 more)

### Community 19 - "jiraBinding"
Cohesion: 0.06
Nodes (90): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+82 more)

### Community 20 - "features/commands.ts"
Cohesion: 0.17
Nodes (18): commandFeature(), reviewQuestions(), assertEnrollable(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), canReleaseOrdinary() (+10 more)

### Community 21 - "retired-completion.ts"
Cohesion: 0.13
Nodes (19): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, publishedWorkCleanedUp(), completion, digest, file (+11 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (60): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause() (+52 more)

### Community 23 - "Conversation.tsx"
Cohesion: 0.12
Nodes (30): ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading(), DrawerNavigation (+22 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (73): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup(), REVIEWABLE (+65 more)

### Community 26 - "project-graphql.ts"
Cohesion: 0.10
Nodes (47): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation, moveCardOnce(), CARD_STATUS_QUERY, cardFieldValuesFrom(), cardsAtStatus() (+39 more)

### Community 27 - "TicketJob"
Cohesion: 0.05
Nodes (93): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+85 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (67): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+59 more)

### Community 29 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (38): MergeNotifications, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+30 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (60): currentBoundWorker(), findingsBlock(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), DECISION_KINDS (+52 more)

### Community 31 - "deploy.ts"
Cohesion: 0.09
Nodes (47): CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, abandon(), advance(), deploy(), Commit (+39 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (55): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+47 more)

### Community 33 - "unsettledEffects"
Cohesion: 0.42
Nodes (7): deliveryRetryDecisions(), lastFailedMailCheck(), lastMailCheckOutcome(), LANES, observeProjects(), Projected, unsettledEffects()

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, MailCheckOutcome (+45 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (51): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+43 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), MOVED_ON_HANDOFF (+53 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "stage-prompts.ts"
Cohesion: 0.16
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, readSuppliedInstructions() (+8 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+49 more)

### Community 40 - "project-holds.ts"
Cohesion: 0.05
Nodes (43): reconcileNoticeConfirmations(), notOwned(), coveredAuthority(), coveringOwner(), savePickup(), compatible(), dependencyCompletionKey(), dependencyEligibility() (+35 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (49): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody() (+41 more)

### Community 42 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 43 - "Ticket"
Cohesion: 0.03
Nodes (115): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+107 more)

### Community 44 - "offices.ts"
Cohesion: 0.10
Nodes (34): reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure(), FeatureErrorCode (+26 more)

### Community 45 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (50): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+42 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.14
Nodes (25): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerOf(), deployCommand() (+17 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "outbox.ts"
Cohesion: 0.08
Nodes (40): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+32 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.05
Nodes (67): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout (+59 more)

### Community 50 - "EffectIntent"
Cohesion: 0.06
Nodes (45): Write, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number() (+37 more)

### Community 51 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (67): coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow() (+59 more)

### Community 52 - "transition-readback.ts"
Cohesion: 0.09
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 53 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence() (+44 more)

### Community 54 - "knowledge.ts"
Cohesion: 0.06
Nodes (38): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, SUBJECT (+30 more)

### Community 55 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 56 - "pilot-delivery.ts"
Cohesion: 0.11
Nodes (37): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+29 more)

### Community 57 - "metered-runner.ts"
Cohesion: 0.06
Nodes (54): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+46 more)

### Community 58 - "write-boundary.ts"
Cohesion: 0.09
Nodes (32): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+24 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.12
Nodes (32): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+24 more)

### Community 60 - ".getEffect"
Cohesion: 0.11
Nodes (39): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, deliveryAdmission(), activeEffectId() (+31 more)

### Community 61 - "service-plist.ts"
Cohesion: 0.10
Nodes (37): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+29 more)

### Community 62 - "sanitize"
Cohesion: 0.05
Nodes (67): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+59 more)

### Community 63 - "effect.ts"
Cohesion: 0.10
Nodes (43): recheckBasePreflight(), cardStatus(), projectCards(), setCardStatus(), statusField(), attestedCloseoutCards(), HarnessEffect, harnessEffect() (+35 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (52): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+44 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+31 more)

### Community 66 - "admit-repair-waits.ts"
Cohesion: 0.12
Nodes (22): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+14 more)

### Community 67 - "accessibility-sources.ts"
Cohesion: 0.08
Nodes (44): qualify(), captureMaintenanceStep(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding() (+36 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (35): baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip(), maintenanceBlockedId() (+27 more)

### Community 69 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 70 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (47): CostCompleteness, CostLedgerState, TelemetryReport, TelemetryRow, UsageCompleteness, UsageSource, ValuationSource, displayAgentTask() (+39 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 72 - "ref_node_crypto"
Cohesion: 0.10
Nodes (32): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+24 more)

### Community 73 - "ref_node_path"
Cohesion: 0.05
Nodes (69): Execute, installDependencies(), major(), removeAdoptedClone(), withHarnessWork(), retryRead(), Check, harnessChecks() (+61 more)

### Community 75 - "move-lane.ts"
Cohesion: 0.15
Nodes (20): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), laneWrite(), initialManualStart(), Lane (+12 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (42): openPullInventory(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+47 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.08
Nodes (46): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+38 more)

### Community 79 - "stop-service.ts"
Cohesion: 0.19
Nodes (16): ControllerEffects, controllerEffects(), DEPLOY_PROJECT, holdFence(), bootout(), bootstrap(), Execute, serviceLoaded() (+8 more)

### Community 80 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (44): Execute, boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+36 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 82 - "own-work.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+28 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.07
Nodes (71): readQuotaCandidate(), StageContext, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts() (+63 more)

### Community 84 - "office-authors.ts"
Cohesion: 0.07
Nodes (64): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig (+56 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (31): StoreDatabase, alive(), ControllerMachine, option(), realMachine(), runController(), DEFAULT_TIMINGS, DeployContext (+23 more)

### Community 86 - "bound-writer.ts"
Cohesion: 0.08
Nodes (36): HarnessControl, done(), readBoundedNoFollowSync(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter() (+28 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.18
Nodes (14): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+6 more)

### Community 88 - "ControlStore"
Cohesion: 0.12
Nodes (11): DailyCTO, EvidenceRequestConflict, reviewWeekday(), queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 89 - "Store"
Cohesion: 0.04
Nodes (48): ConversationRetry, accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), CorrectionStep, RepairWaitEntry (+40 more)

### Community 90 - "OfficeSnapshot"
Cohesion: 0.16
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), DAYS, dueLessonDecisions(), easternWeek(), LESSON_DIGEST, LessonDecision (+11 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.09
Nodes (33): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "daily-cto.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+16 more)

### Community 93 - "common.cjs"
Cohesion: 0.16
Nodes (25): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+17 more)

### Community 94 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+22 more)

### Community 95 - "local-history.ts"
Cohesion: 0.25
Nodes (10): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides(), localOverrides() (+2 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "request.ts"
Cohesion: 0.14
Nodes (25): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs() (+17 more)

### Community 98 - "github-readiness.ts"
Cohesion: 0.22
Nodes (18): observeFailedMergeChecks(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge() (+10 more)

### Community 99 - "bot-redo/reconcile.ts"
Cohesion: 0.23
Nodes (20): matchesRedo(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 101 - "github-delivery.ts"
Cohesion: 0.05
Nodes (84): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+76 more)

### Community 102 - "handsOff"
Cohesion: 0.07
Nodes (81): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+73 more)

### Community 103 - "service-health.ts"
Cohesion: 0.14
Nodes (19): githubAuthError(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, activeGitHubAccount() (+11 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 105 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 106 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (17): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+9 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "GitHubOperations"
Cohesion: 0.20
Nodes (9): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+1 more)

### Community 110 - "recover-it-handoff.ts"
Cohesion: 0.33
Nodes (16): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+8 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (39): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+31 more)

### Community 113 - "routing.cjs"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.15
Nodes (3): QuestionNotifications, deliveryTeamQueue(), Offices

### Community 115 - "local-config.ts"
Cohesion: 0.07
Nodes (53): AUTO_ADOPT_BOTS, RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation() (+45 more)

### Community 116 - "deploy-plan.ts"
Cohesion: 0.29
Nodes (13): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+5 more)

### Community 117 - "check.cjs"
Cohesion: 0.23
Nodes (15): fs, main(), path, { spawnSync }, digest(), fieldSpan(), frontmatterProblems(), keyPattern() (+7 more)

### Community 118 - ".emit"
Cohesion: 0.05
Nodes (61): currentOutbox(), recordCandidateCleanup(), maintenanceCandidate(), removeCandidate(), retryCandidateCleanup(), pendingCoveredBinding(), protectedAlertOriginal(), recognized (+53 more)

### Community 119 - "read-command.ts"
Cohesion: 0.19
Nodes (14): publicationClosingQuery, publishedClosingIssues(), MISSING_NATIVE_LINK, assertExistingPublication(), ExistingPublicationConflict, protectedOriginalClaim(), accountRead(), publicationHasNativeLink() (+6 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (36): Classification, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF() (+28 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "notifications.ts"
Cohesion: 0.08
Nodes (28): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+20 more)

### Community 123 - "shared.ts"
Cohesion: 0.07
Nodes (37): AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), IntakeView (+29 more)

### Community 124 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 125 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+17 more)

### Community 126 - "card-read.ts"
Cohesion: 0.36
Nodes (7): NOT_AT_TARGET, readBackSavedDraftUpdates(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), openPublicationReadReceipt()

### Community 127 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): MAX_SIGN_IN_UNPARKS, hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (36): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+28 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "command"
Cohesion: 0.07
Nodes (50): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+42 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "quota/reconcile.ts"
Cohesion: 0.25
Nodes (14): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+6 more)

### Community 134 - "jira-to-do.ts"
Cohesion: 0.26
Nodes (13): HISTORICAL_ASSIGNEE, enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+5 more)

### Community 135 - "report-evidence.ts"
Cohesion: 0.14
Nodes (24): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+16 more)

### Community 136 - "http/commands.ts"
Cohesion: 0.07
Nodes (39): configureChannelNotices(), configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal, retryCaseLaneReadback() (+31 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "engine.ts"
Cohesion: 0.05
Nodes (36): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+28 more)

### Community 139 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (50): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+42 more)

### Community 140 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 141 - "history-budget.ts"
Cohesion: 0.11
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace() (+10 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 144 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 145 - "work.ts"
Cohesion: 0.13
Nodes (21): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+13 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.19
Nodes (5): PreferencesRouteContext, PreferencesStore, PreferenceState, SoundPlayer, OfficePreferences

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, remoteSlug(), repoRoot(), walk(), association() (+19 more)

### Community 151 - "qa-case/reader.ts"
Cohesion: 0.22
Nodes (11): deliveryNextStage(), assessment, caseAssessment, commit, readCaseAssessment(), readerStage, sha, text (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 153 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 154 - "continue-unsealed-qa.ts"
Cohesion: 0.15
Nodes (20): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+12 more)

### Community 155 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 156 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed(), safeName() (+21 more)

### Community 157 - "verify-covered-alert.ts"
Cohesion: 0.18
Nodes (9): project, [projectId, jobId, ...extra], [id, job, ...extra], project, file, project, root, projectById() (+1 more)

### Community 158 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (15): sourceGap, savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 161 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 162 - "bot-redo/ledger.ts"
Cohesion: 0.41
Nodes (10): assertAutomationEffects(), belongsTo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+2 more)

### Community 163 - "github-context.ts"
Cohesion: 0.05
Nodes (67): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+59 more)

### Community 164 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+2 more)

### Community 165 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 166 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (38): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+30 more)

### Community 167 - "GoalList.tsx"
Cohesion: 0.32
Nodes (9): CTOReview(), goalState, goalKey(), GoalList(), card(), InlineText(), reviewExcerpt(), ReviewText() (+1 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (46): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+38 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "time-readback.ts"
Cohesion: 0.13
Nodes (16): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+8 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.13
Nodes (34): substantive(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+26 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "useOfficePreferences.ts"
Cohesion: 0.26
Nodes (10): acceptPreferences(), PreferenceCandidate, strip(), UNKNOWN_PREFERENCES, PreferenceFeedback, PreferenceField, requestPreferences(), useOfficePreferences() (+2 more)

### Community 176 - "recovery-ledger.ts"
Cohesion: 0.31
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.11
Nodes (26): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+18 more)

### Community 178 - "retirement-hold.ts"
Cohesion: 0.47
Nodes (7): completedClosure(), retirable(), retireCompletedIssues(), live(), retirementHold(), retirementRecords(), settledWrites()

### Community 179 - "SessionBridge"
Cohesion: 0.16
Nodes (13): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT, DesktopSessions, LiveSession, SessionBridge, completeSessionCoverage() (+5 more)

### Community 180 - "ServiceHealthChecks"
Cohesion: 0.33
Nodes (5): providers, ProviderStatusChecks, summary, ServiceHealthChecks, ServiceHealth

### Community 181 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 182 - "MaintenanceRun"
Cohesion: 0.10
Nodes (39): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+31 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 184 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (45): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+37 more)

### Community 185 - "owner-step-items.ts"
Cohesion: 0.53
Nodes (4): OwnerStepItem, ownerStepItems(), signIn(), OwnerSteps

### Community 186 - "brain-maintenance.ts"
Cohesion: 0.14
Nodes (16): maintenancePolicies(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+8 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "github-backlog.ts"
Cohesion: 0.60
Nodes (5): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), GitHubBoard

### Community 190 - "retire-backlogged.ts"
Cohesion: 0.15
Nodes (19): interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), CandidateRemoval, Execute (+11 more)

### Community 191 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.14
Nodes (18): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+10 more)

### Community 195 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): quotaReplayBlocker(), unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+19 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 198 - "excerpts.ts"
Cohesion: 0.52
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workKey`, `holdReason`, `digest`, `covered-alert/observe.ts`, `HistoryRefusal`, `worker-runtime.ts`, `lesson-selection.ts`, `run-retrospective.ts`, `board-preflight.ts`, `deliveryInputSha256`, `index.ts`, `resume-arrivals.ts`, `jiraBinding`, `features/commands.ts`, `retired-completion.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `TicketJob`, `scheduled-captures.ts`, `coordination-pump.ts`, `accept-stage-result.ts`, `unsettledEffects`, `scheduled-work.ts`, `blocker-followups.ts`, `stage-prompts.ts`, `source-review-evidence.ts`, `project-holds.ts`, `pr-observation-graphql.ts`, `intent.ts`, `Ticket`, `offices.ts`, `cms-handoff/capture.ts`, `outbox.ts`, `run-accounting.ts`, `EffectIntent`, `tracking-issue.ts`, `transition-readback.ts`, `investigations/ledger.ts`, `state-parts.ts`, `pilot-delivery.ts`, `write-boundary.ts`, `time-scope.ts`, `.getEffect`, `sanitize`, `effect.ts`, `scheduled-captures.ts`, `admit-repair-waits.ts`, `accessibility-sources.ts`, `record-trigger.ts`, `ref_node_crypto`, `ref_node_path`, `move-lane.ts`, `trial-comment.ts`, `jira-time.ts`, `stop-service.ts`, `reconcileGitHubWrite`, `own-work.ts`, `marker-correction.ts`, `office-authors.ts`, `bound-writer.ts`, `it-specialist.ts`, `OfficeSnapshot`, `classify-marked-commits.ts`, `daily-cto.ts`, `weekly-rollup.ts`, `request.ts`, `github-readiness.ts`, `bot-redo/reconcile.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `handsOff`, `draft-provenance.ts`, `GitHubOperations`, `recover-it-handoff.ts`, `session-bridge.ts`, `identity-runtime.ts`, `session-context-client.ts`, `local-config.ts`, `.emit`, `read-command.ts`, `original-git.ts`, `notifications.ts`, `shared.ts`, `card-read.ts`, `sign-in-unpark.ts`, `cost-ledger.ts`, `command`, `quota/reconcile.ts`, `jira-to-do.ts`, `http/commands.ts`, `engine.ts`, `conversations/conversations.ts`, `dependabot-tracker-timeline.ts`, `history-budget.ts`, `qa-case/reader.ts`, `continue-unsealed-qa.ts`, `readiness/failed-check-diagnosis.ts`, `source-review-boundary.ts`, `bot-redo/ledger.ts`, `github-context.ts`, `original-evidence.ts`, `cms-handoff/ledger.ts`, `audit.ts`, `time-readback.ts`, `retirement-hold.ts`, `SessionBridge`, `MaintenanceRun`, `admit-improvement.ts`, `judge-resumes.ts`, `brain-maintenance.ts`, `github-backlog.ts`, `retire-backlogged.ts`, `inspect.ts`, `restart-writer.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.1106612685560054 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `cost-ledger.ts`, `holdReason`, `digest`, `worker-runtime.ts`, `lesson-selection.ts`, `http/commands.ts`, `engine.ts`, `index.ts`, `jiraBinding`, `retired-completion.ts`, `project-graphql.ts`, `continue-unsealed-qa.ts`, `scheduled-captures.ts`, `verify-covered-alert.ts`, `coordination-pump.ts`, `deploy.ts`, `command-registry.ts`, `github-context.ts`, `stage-prompts.ts`, `cms-handoff/ledger.ts`, `project-holds.ts`, `source-review-evidence.ts`, `intent.ts`, `Ticket`, `time-readback.ts`, `incidents/routes.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `EffectIntent`, `SessionBridge`, `transition-readback.ts`, `ServiceHealthChecks`, `MaintenanceRun`, `admit-improvement.ts`, `pilot-delivery.ts`, `metered-runner.ts`, `brain-maintenance.ts`, `service-plist.ts`, `retire-backlogged.ts`, `effect.ts`, `sanitize`, `restart-writer.ts`, `accessibility-sources.ts`, `source-scan-archive.ts`, `ref_node_crypto`, `ref_node_path`, `move-lane.ts`, `jira-time.ts`, `stop-service.ts`, `reconcileGitHubWrite`, `marker-correction.ts`, `controller-runtime.ts`, `bound-writer.ts`, `Store`, `weekly-rollup.ts`, `request.ts`, `github-readiness.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `service-health.ts`, `GitHubOperations`, `session-bridge.ts`, `identity-runtime.ts`, `local-config.ts`, `.emit`, `read-command.ts`, `original-git.ts`, `notifications.ts`, `card-read.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03249183249183249 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `workKey`, `holdReason`, `digest`, `covered-alert/observe.ts`, `quota/reconcile.ts`, `worker-runtime.ts`, `HistoryRefusal`, `OfficeSnapshot`, `run-retrospective.ts`, `board-preflight.ts`, `conversations/conversations.ts`, `officeTime`, `history-budget.ts`, `deliveryInputSha256`, `fact-bounds.ts`, `App.tsx`, `resume-arrivals.ts`, `retired-completion.ts`, `stopped-record.ts`, `qa-case/reader.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `project-graphql.ts`, `readiness/failed-check-diagnosis.ts`, `coordination-pump.ts`, `accept-stage-result.ts`, `bot-redo/ledger.ts`, `scheduled-work.ts`, `github-context.ts`, `original-evidence.ts`, `stage-prompts.ts`, `incidents.ts`, `project-holds.ts`, `audit.ts`, `Ticket`, `outbox.ts`, `retirement-hold.ts`, `tracking-issue.ts`, `pilot-delivery.ts`, `.getEffect`, `retire-backlogged.ts`, `sanitize`, `effect.ts`, `inspect.ts`, `restart-writer.ts`, `record-trigger.ts`, `ref_node_path`, `move-lane.ts`, `recovery-read-scope.ts`, `trial-comment.ts`, `marker-correction.ts`, `office-authors.ts`, `bound-writer.ts`, `it-specialist.ts`, `Store`, `OfficeSnapshot`, `request.ts`, `github-readiness.ts`, `bot-redo/reconcile.ts`, `observe-github-merges.ts`, `github-delivery.ts`, `handsOff`, `draft-provenance.ts`, `.emit`, `read-command.ts`, `original-git.ts`, `shared.ts`, `card-read.ts`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04206815511163337 - nodes in this community are weakly interconnected._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11497584541062802 - nodes in this community are weakly interconnected._