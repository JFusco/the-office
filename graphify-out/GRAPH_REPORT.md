# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1888 files · ~855,644 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10557 nodes · 48963 edges · 214 communities (205 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1507 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f6668a5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- github-delivery.ts
- recover-native.ts
- TicketJob
- officeTime
- draft-provenance.ts
- index.tsx
- OfficeSnapshot
- conversations/conversations.ts
- coordination-pump.ts
- EffectIntent
- features.ts
- repair-activation.ts
- marker-correction.ts
- handsOff
- deploy.ts
- activeEffectId
- bound-writer.ts
- decide-review.ts
- metered-runner.ts
- request.ts
- vendor-readback-action.ts
- App.tsx
- MapView.tsx
- publish-pr.ts
- shared.ts
- record-trigger.ts
- metadata-recheck-cards.ts
- daily-cto.ts
- ref_node_util
- follow-operations.ts
- github-calls.ts
- action-facts.ts
- ticket-stage-runner.ts
- ref_node_sqlite
- readBoundedBytesNoFollowSync
- recovery-read-scope.ts
- stopped-record.ts
- requireProof
- stopped-record.ts
- delivery-retry.ts
- follow-checkpoint.ts
- judge-resumes.ts
- .transaction
- holdReason
- project-graphql.ts
- task-briefing.ts
- Store
- investigations/ledger.ts
- agents.ts
- GitHubDelivery
- redactEvidence
- bounded-diagnostics.ts
- Execute
- maintenance/maintenance.ts
- pr-observation-graphql.ts
- digest
- pre-tool-command-inventory.py
- sanitize
- cms-handoff/capture.ts
- goal-reporting.ts
- outbox.ts
- scheduled-captures.ts
- resume-arrivals.ts
- scheduled-captures.ts
- ref_node_crypto
- failed-native-archive.ts
- incidents/routes.ts
- scheduled-work.ts
- PanelHeader
- Ticket
- trial-comment.ts
- maintenance-facts.ts
- cx
- tracking-issue.ts
- state-parts.ts
- http/commands.ts
- blocker-followups.ts
- projects.ts
- repair-freeze.ts
- Role
- backup-stores.ts
- local-config.ts
- trial-proof.ts
- work.ts
- observed.ts
- knowledge.ts
- github.ts
- preferences-store.ts
- HistoryRefusal
- source-review-evidence.ts
- it-specialist.ts
- bareSpans
- Offices
- store.ts
- follow-worker.ts
- publication.ts
- JiraIssuePublisher
- file-lesson-issue.ts
- classify-marked-commits.ts
- intent.ts
- projectPolicy
- controller-runtime.ts
- deploy-command.ts
- model-routes.ts
- readiness/failed-check-diagnosis.ts
- qa/assignment.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- routing.cjs
- cost-ledger.ts
- local-history.ts
- owned-artifact.ts
- telemetry.ts
- jira-time.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- observe-github-merges.ts
- features/commands.ts
- InspectorContent.tsx
- session-context-client.ts
- session-bridge.ts
- merge-wiki-sync.cjs
- transport.ts
- ServiceHealthPanel.tsx
- installation-token.ts
- sign-in-unpark.ts
- coordination.ts
- on-merge-sync.cjs
- poll-timings.ts
- history-budget.ts
- session-bridge.ts
- harness-baseline.ts
- QuestionStepper.tsx
- original-git.ts
- accessibility-sources.ts
- project-binding-blocks.ts
- features.ts
- spawn-command.ts
- viewer.js
- provider-evidence.ts
- poll-timings.ts
- session-context-file.ts
- notifications.ts
- TelemetryPanel.tsx
- archive-plan.cjs
- session-scope.ts
- scheduler.ts
- session-context-file.ts
- repoRoot
- goal-reviews.ts
- replay.ts
- quota-writer-attribution.ts
- session-scope.ts
- control-store.ts
- audit.ts
- recorded-gh-command.ts
- RecoveryReadEvidence
- correction-checks.ts
- cms-source-coverage.ts
- write-credential-scope.ts
- time-readback.ts
- security.ts
- plans.cjs
- bare-value.ts
- launch-profile.ts
- json-layers.ts
- wiki-check.ts
- recover-read-only.ts
- recover-source-scan.ts
- reconcile-merges.cjs
- worker-runtime.ts
- telemetry/report.ts
- original-cache.ts
- reconcile-merges.cjs
- history-archive.ts
- dependabot-tracker-timeline.ts
- pre-push-boundary.ts
- release-marker-policy.ts
- offices.ts
- project-settings-summary.ts
- MaintenanceRun
- continue-access-only-plan.ts
- seeded-office-lessons.ts
- Outbox.tsx
- delivery-ownership.ts
- process.ts
- schema-refusal.ts
- compare-handoffs.ts
- harness-parked-card.ts
- source-comparison-packet.ts
- repair-session-receipt.ts
- wait-idle.ts
- serve-graph.cjs
- packed-consumer-pnpm.ts
- candidate-build.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- session-coverage.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 726 edges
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

## Communities (214 total, 9 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.03
Nodes (234): qualify(), recoverCTOInput(), outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords (+226 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (146): BasePreflightBoardRetry, readBoundRecovery(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+138 more)

### Community 2 - "recover-native.ts"
Cohesion: 0.09
Nodes (34): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+26 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (124): attestedCloseoutCards(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), acceptedConflictUpdate(), Binding, Content (+116 more)

### Community 4 - "officeTime"
Cohesion: 0.07
Nodes (80): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+72 more)

### Community 5 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 6 - "index.tsx"
Cohesion: 0.06
Nodes (86): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+78 more)

### Community 7 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (102): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+94 more)

### Community 8 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (44): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+36 more)

### Community 9 - "coordination-pump.ts"
Cohesion: 0.10
Nodes (50): MergeNotifications, reconcileNoticeConfirmations(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+42 more)

### Community 10 - "EffectIntent"
Cohesion: 0.07
Nodes (49): Write, PublicationReceipt, OriginalApp, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+41 more)

### Community 11 - "features.ts"
Cohesion: 0.09
Nodes (49): approveFeature(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+41 more)

### Community 12 - "repair-activation.ts"
Cohesion: 0.05
Nodes (89): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+81 more)

### Community 13 - "marker-correction.ts"
Cohesion: 0.10
Nodes (42): applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection() (+34 more)

### Community 14 - "handsOff"
Cohesion: 0.06
Nodes (89): refreshBacklogPromotionOutbox(), handsOff(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+81 more)

### Community 15 - "deploy.ts"
Cohesion: 0.06
Nodes (89): Body, DeploymentFenceState, fenceTokenDigest(), checkRepairTarget(), health, controllerStartFailure(), abandon(), advance() (+81 more)

### Community 16 - "activeEffectId"
Cohesion: 0.13
Nodes (43): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), originalBoardWrite() (+35 more)

### Community 17 - "bound-writer.ts"
Cohesion: 0.10
Nodes (27): boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait (+19 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (107): DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), reviewParkInstruction(), reviewParkSuperseded(), APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE, assertRecoveredImplementationApproach() (+99 more)

### Community 19 - "metered-runner.ts"
Cohesion: 0.08
Nodes (46): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+38 more)

### Community 20 - "request.ts"
Cohesion: 0.09
Nodes (61): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs(), rebaseComment() (+53 more)

### Community 21 - "vendor-readback-action.ts"
Cohesion: 0.12
Nodes (28): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+20 more)

### Community 22 - "App.tsx"
Cohesion: 0.04
Nodes (57): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+49 more)

### Community 23 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+53 more)

### Community 24 - "publish-pr.ts"
Cohesion: 0.05
Nodes (84): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), NOT_AT_TARGET, readQuotaCandidate(), recheckBasePreflight(), activeRetry(), assertNoModelFallback() (+76 more)

### Community 25 - "shared.ts"
Cohesion: 0.03
Nodes (142): unreplayableQuotaWriter(), placedAfter(), spentPreflightRefusal(), initialBacklog(), initialManualStart(), Lane, laneName(), MOVABLE (+134 more)

### Community 26 - "record-trigger.ts"
Cohesion: 0.05
Nodes (109): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+101 more)

### Community 27 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (92): ProjectCard, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+84 more)

### Community 28 - "daily-cto.ts"
Cohesion: 0.09
Nodes (22): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt(), dailyReviewDate(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema (+14 more)

### Community 29 - "ref_node_util"
Cohesion: 0.06
Nodes (68): currentBoundWorker(), readBoundResult(), inspect(), pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+60 more)

### Community 30 - "follow-operations.ts"
Cohesion: 0.06
Nodes (67): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+59 more)

### Community 31 - "github-calls.ts"
Cohesion: 0.08
Nodes (19): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+11 more)

### Community 32 - "action-facts.ts"
Cohesion: 0.11
Nodes (28): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+20 more)

### Community 33 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (65): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+57 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+56 more)

### Community 35 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (58): INVENTORY_FILE, writeDurableIfAbsent(), releasePaths(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+50 more)

### Community 36 - "recovery-read-scope.ts"
Cohesion: 0.12
Nodes (38): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+30 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.04
Nodes (78): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+70 more)

### Community 38 - "requireProof"
Cohesion: 0.09
Nodes (66): operatorRollbackCredential(), OPERATOR_LOGIN, withWriteCredential(), branchChecklist(), Gate, originalEffect(), PullDescription, BranchQuality (+58 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.09
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, featureRecord() (+45 more)

### Community 40 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (60): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads() (+52 more)

### Community 41 - "follow-checkpoint.ts"
Cohesion: 0.06
Nodes (69): displayEnabled(), stat(), ObservedIncident, Owners, checkpoint(), remember(), exists(), observerCommand() (+61 more)

### Community 42 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (66): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+58 more)

### Community 43 - ".transaction"
Cohesion: 0.09
Nodes (38): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), helperTelemetry() (+30 more)

### Community 44 - "holdReason"
Cohesion: 0.04
Nodes (73): currentOutbox(), configureNotices(), noticeState(), queueMergeNotice(), retryRecipientLookup(), requeueSpentPreflight(), promotionEffects(), confirmedGone() (+65 more)

### Community 45 - "project-graphql.ts"
Cohesion: 0.08
Nodes (61): hasLaneEffect(), readBackLegacyLane(), Route, CARD_STATUS_QUERY, cardsAtStatus(), cardStatus(), cardStatusFrom(), projectCards() (+53 more)

### Community 46 - "task-briefing.ts"
Cohesion: 0.07
Nodes (44): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), AssignmentLookups (+36 more)

### Community 47 - "Store"
Cohesion: 0.06
Nodes (43): rejectStalePromotions(), CorrectionStep, GitHubOperations, AppOnly, executeAppOnly(), requireIssuer(), appCredential(), GitHubIdentityRuntime (+35 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+44 more)

### Community 49 - "agents.ts"
Cohesion: 0.02
Nodes (137): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+129 more)

### Community 50 - "GitHubDelivery"
Cohesion: 0.03
Nodes (132): hasOrdinaryLaneWrite(), resolveLane(), ClaimStore, originalClaimIds(), originalClaims(), resolveDeliveryWork(), retiredStageClaim(), admissionMarker() (+124 more)

### Community 51 - "redactEvidence"
Cohesion: 0.07
Nodes (59): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+51 more)

### Community 52 - "bounded-diagnostics.ts"
Cohesion: 0.40
Nodes (5): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 53 - "Execute"
Cohesion: 0.08
Nodes (59): Execute, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+51 more)

### Community 54 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (43): maintenancePolicies(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+35 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 56 - "digest"
Cohesion: 0.09
Nodes (20): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage (+12 more)

### Community 57 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 58 - "sanitize"
Cohesion: 0.06
Nodes (83): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+75 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 60 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (35): githubPRDescription(), leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+27 more)

### Community 61 - "outbox.ts"
Cohesion: 0.07
Nodes (45): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+37 more)

### Community 62 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (50): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), promotionWait(), createFeature() (+42 more)

### Community 63 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (61): canonical(), DISPLAY_STAGE, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+53 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.08
Nodes (55): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+47 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.11
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+23 more)

### Community 66 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (45): project, [projectId, jobId, ...extra], file, project, root, projectById(), readHistoryScope(), applyDisposition() (+37 more)

### Community 67 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (96): ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+88 more)

### Community 68 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (56): projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), settledSlackReadback(), Input, supersedeSlackDelivery() (+48 more)

### Community 69 - "PanelHeader"
Cohesion: 0.08
Nodes (39): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, Activity(), AssignmentKnowledge(), Lookup(), BrainWorkspace(), DocumentMetadata (+31 more)

### Community 70 - "Ticket"
Cohesion: 0.10
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 71 - "trial-comment.ts"
Cohesion: 0.09
Nodes (53): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+45 more)

### Community 72 - "maintenance-facts.ts"
Cohesion: 0.33
Nodes (5): ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts()

### Community 73 - "cx"
Cohesion: 0.07
Nodes (66): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+58 more)

### Community 74 - "tracking-issue.ts"
Cohesion: 0.12
Nodes (33): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), knownDependabotTracker(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor() (+25 more)

### Community 75 - "state-parts.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 76 - "http/commands.ts"
Cohesion: 0.10
Nodes (29): requeueWaitedImplement(), declineLessonIssue(), reactivateLesson(), retireLesson(), expireLessons(), expiring(), graduateLessons(), graduating() (+21 more)

### Community 77 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 78 - "projects.ts"
Cohesion: 0.04
Nodes (78): ResumeProject, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), checkMail() (+70 more)

### Community 79 - "repair-freeze.ts"
Cohesion: 0.11
Nodes (36): nextAttemptAt(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+28 more)

### Community 80 - "Role"
Cohesion: 0.11
Nodes (41): DeliverySlot, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+33 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 82 - "local-config.ts"
Cohesion: 0.21
Nodes (17): assertFeaturePlanningConfig(), FeaturePlanningBindings, goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry (+9 more)

### Community 83 - "trial-proof.ts"
Cohesion: 0.08
Nodes (49): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+41 more)

### Community 84 - "work.ts"
Cohesion: 0.05
Nodes (53): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+45 more)

### Community 85 - "observed.ts"
Cohesion: 0.06
Nodes (83): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+75 more)

### Community 86 - "knowledge.ts"
Cohesion: 0.07
Nodes (41): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+33 more)

### Community 87 - "github.ts"
Cohesion: 0.09
Nodes (29): withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+21 more)

### Community 88 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 89 - "HistoryRefusal"
Cohesion: 0.11
Nodes (39): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+31 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (64): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation() (+56 more)

### Community 91 - "it-specialist.ts"
Cohesion: 0.20
Nodes (10): replacedReadback(), heldFor(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays, recoverAttempt() (+2 more)

### Community 92 - "bareSpans"
Cohesion: 0.21
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 93 - "Offices"
Cohesion: 0.11
Nodes (5): QuestionNotifications, hasUnsavedOfficeMirror(), InFlightOperations, Offices, markCaptureStart()

### Community 94 - "store.ts"
Cohesion: 0.07
Nodes (54): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+46 more)

### Community 95 - "follow-worker.ts"
Cohesion: 0.07
Nodes (53): approvedDisplayProposal(), displayProposalPrompt(), pinned(), accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity, evidenceResponse (+45 more)

### Community 96 - "publication.ts"
Cohesion: 0.12
Nodes (13): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+5 more)

### Community 97 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (8): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription(), FeatureOperation

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.08
Nodes (59): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue(), find(), fresh() (+51 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 100 - "intent.ts"
Cohesion: 0.07
Nodes (47): itChatPrompt(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+39 more)

### Community 101 - "projectPolicy"
Cohesion: 0.11
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 102 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (19): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+11 more)

### Community 103 - "deploy-command.ts"
Cohesion: 0.07
Nodes (56): runningRevision(), runningRevision(), DATA, releaseIdentity(), runtimeRevision(), activatedFollow(), readActiveRelease(), BUILD_ENV (+48 more)

### Community 104 - "model-routes.ts"
Cohesion: 0.15
Nodes (16): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+8 more)

### Community 105 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (50): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+42 more)

### Community 106 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (35): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+27 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+18 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 109 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 110 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (36): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+28 more)

### Community 111 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 112 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (23): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), unassigned(), BoundedBytes, done(), readBoundedNoFollow() (+15 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+44 more)

### Community 114 - "jira-time.ts"
Cohesion: 0.08
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 118 - "features/commands.ts"
Cohesion: 0.23
Nodes (16): commandFeature(), assertEnrollable(), GitHubFeaturePublisher, applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), canReleaseOrdinary() (+8 more)

### Community 119 - "InspectorContent.tsx"
Cohesion: 0.06
Nodes (75): SendMessage, FeatureList(), FeatureWorkspace(), BrainDrawer(), blank(), goalInput, Goals(), resetDraft() (+67 more)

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
Cohesion: 0.13
Nodes (25): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+17 more)

### Community 124 - "ServiceHealthPanel.tsx"
Cohesion: 0.14
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+15 more)

### Community 125 - "installation-token.ts"
Cohesion: 0.14
Nodes (18): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+10 more)

### Community 126 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 127 - "coordination.ts"
Cohesion: 0.08
Nodes (61): deliveryIntakeBlocker(), Admission, admit(), admissionBlocker(), intakeControls(), admitQueuedReview(), reviewAdmission(), approvedDelivery() (+53 more)

### Community 128 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.11
Nodes (31): consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+23 more)

### Community 130 - "history-budget.ts"
Cohesion: 0.20
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute, MarkerCheckInput

### Community 131 - "session-bridge.ts"
Cohesion: 0.12
Nodes (27): namedRepairIds(), mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), settle() (+19 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 133 - "QuestionStepper.tsx"
Cohesion: 0.16
Nodes (21): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+13 more)

### Community 134 - "original-git.ts"
Cohesion: 0.15
Nodes (33): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+25 more)

### Community 135 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (20): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding(), noImpact (+12 more)

### Community 136 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (20): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+12 more)

### Community 137 - "features.ts"
Cohesion: 0.11
Nodes (22): FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+14 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 139 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 140 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 141 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 143 - "notifications.ts"
Cohesion: 0.07
Nodes (37): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+29 more)

### Community 144 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): LiveAnchor, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.09
Nodes (23): CaptureRecipient, maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+15 more)

### Community 147 - "scheduler.ts"
Cohesion: 0.13
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 148 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 149 - "repoRoot"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 150 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (19): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+11 more)

### Community 151 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 152 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+15 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 154 - "control-store.ts"
Cohesion: 0.07
Nodes (24): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, PartRow, partSize(), StateParts, statementCache() (+16 more)

### Community 155 - "audit.ts"
Cohesion: 0.20
Nodes (17): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "correction-checks.ts"
Cohesion: 0.19
Nodes (16): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+8 more)

### Community 159 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 160 - "write-credential-scope.ts"
Cohesion: 0.10
Nodes (25): KeychainKeySource, Execute, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS, WriteCredential (+17 more)

### Community 161 - "time-readback.ts"
Cohesion: 0.20
Nodes (9): Attempt, Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime() (+1 more)

### Community 162 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 163 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 164 - "bare-value.ts"
Cohesion: 0.31
Nodes (12): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+4 more)

### Community 165 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 166 - "json-layers.ts"
Cohesion: 0.24
Nodes (8): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt(), SIMPLE, strings()

### Community 167 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 168 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 169 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (28): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, openSourceIssues() (+20 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 171 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (32): candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+24 more)

### Community 172 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 173 - "original-cache.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 174 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 175 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 176 - "dependabot-tracker-timeline.ts"
Cohesion: 0.16
Nodes (14): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+6 more)

### Community 177 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 178 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 179 - "offices.ts"
Cohesion: 0.09
Nodes (29): writerOutbox(), deliveryRetryDecisions(), WriterEvidence, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, ProjectObservation (+21 more)

### Community 180 - "project-settings-summary.ts"
Cohesion: 0.31
Nodes (7): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 181 - "MaintenanceRun"
Cohesion: 0.07
Nodes (52): CheckpointEligibility, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+44 more)

### Community 182 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 183 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 184 - "Outbox.tsx"
Cohesion: 0.07
Nodes (42): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel (+34 more)

### Community 185 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 186 - "process.ts"
Cohesion: 0.08
Nodes (29): [id, job, ...extra], project, boundGitHubRunner(), FixIdentity, PULL, OFFICE_REPOSITORY, readGitHub(), CONTROLLER_RUNTIME (+21 more)

### Community 187 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 188 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 189 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 190 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 191 - "repair-session-receipt.ts"
Cohesion: 0.90
Nodes (4): files(), invalid(), priorSessions(), rollouts()

### Community 192 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 193 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 195 - "candidate-build.ts"
Cohesion: 0.11
Nodes (30): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+22 more)

### Community 197 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 200 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 201 - "session-coverage.ts"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 202 - "routing.js"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "slack-supersession.ts"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 207 - "production.ts"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 208 - "acl_record"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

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

- **Why does `Store` connect `Store` to `workKey`, `github-delivery.ts`, `recover-native.ts`, `TicketJob`, `draft-provenance.ts`, `OfficeSnapshot`, `conversations/conversations.ts`, `coordination-pump.ts`, `EffectIntent`, `features.ts`, `repair-activation.ts`, `marker-correction.ts`, `handsOff`, `activeEffectId`, `bound-writer.ts`, `decide-review.ts`, `request.ts`, `vendor-readback-action.ts`, `publish-pr.ts`, `shared.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `daily-cto.ts`, `ref_node_util`, `follow-operations.ts`, `action-facts.ts`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `stopped-record.ts`, `requireProof`, `delivery-retry.ts`, `follow-checkpoint.ts`, `judge-resumes.ts`, `.transaction`, `holdReason`, `project-graphql.ts`, `task-briefing.ts`, `investigations/ledger.ts`, `agents.ts`, `GitHubDelivery`, `Execute`, `maintenance/maintenance.ts`, `pr-observation-graphql.ts`, `digest`, `sanitize`, `cms-handoff/capture.ts`, `goal-reporting.ts`, `outbox.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-captures.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `scheduled-work.ts`, `Ticket`, `trial-comment.ts`, `cx`, `tracking-issue.ts`, `http/commands.ts`, `blocker-followups.ts`, `projects.ts`, `repair-freeze.ts`, `trial-proof.ts`, `observed.ts`, `knowledge.ts`, `github.ts`, `HistoryRefusal`, `source-review-evidence.ts`, `it-specialist.ts`, `Offices`, `store.ts`, `publication.ts`, `JiraIssuePublisher`, `file-lesson-issue.ts`, `classify-marked-commits.ts`, `intent.ts`, `projectPolicy`, `controller-runtime.ts`, `readiness/failed-check-diagnosis.ts`, `cost-ledger.ts`, `owned-artifact.ts`, `telemetry.ts`, `jira-time.ts`, `observe-github-merges.ts`, `features/commands.ts`, `session-bridge.ts`, `transport.ts`, `ServiceHealthPanel.tsx`, `sign-in-unpark.ts`, `coordination.ts`, `poll-timings.ts`, `history-budget.ts`, `session-bridge.ts`, `harness-baseline.ts`, `original-git.ts`, `accessibility-sources.ts`, `poll-timings.ts`, `notifications.ts`, `scheduler.ts`, `goal-reviews.ts`, `control-store.ts`, `correction-checks.ts`, `write-credential-scope.ts`, `time-readback.ts`, `recover-read-only.ts`, `recover-source-scan.ts`, `reconcile-merges.cjs`, `worker-runtime.ts`, `dependabot-tracker-timeline.ts`, `offices.ts`, `MaintenanceRun`, `continue-access-only-plan.ts`, `process.ts`, `source-comparison-packet.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.02689834281474153 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `workKey`, `github-delivery.ts`, `recover-native.ts`, `TicketJob`, `original-git.ts`, `accessibility-sources.ts`, `coordination-pump.ts`, `EffectIntent`, `features.ts`, `repair-activation.ts`, `marker-correction.ts`, `poll-timings.ts`, `notifications.ts`, `deploy.ts`, `bound-writer.ts`, `decide-review.ts`, `session-scope.ts`, `request.ts`, `scheduler.ts`, `publish-pr.ts`, `shared.ts`, `ref_node_util`, `follow-operations.ts`, `write-credential-scope.ts`, `ticket-stage-runner.ts`, `time-readback.ts`, `stopped-record.ts`, `requireProof`, `wiki-check.ts`, `recover-source-scan.ts`, `judge-resumes.ts`, `.transaction`, `holdReason`, `project-graphql.ts`, `follow-checkpoint.ts`, `Store`, `worker-runtime.ts`, `agents.ts`, `GitHubDelivery`, `MaintenanceRun`, `continue-access-only-plan.ts`, `maintenance/maintenance.ts`, `digest`, `sanitize`, `cms-handoff/capture.ts`, `ref_node_crypto`, `failed-native-archive.ts`, `incidents/routes.ts`, `candidate-build.ts`, `Ticket`, `http/commands.ts`, `projects.ts`, `repair-freeze.ts`, `trial-proof.ts`, `observed.ts`, `github.ts`, `source-review-evidence.ts`, `store.ts`, `follow-worker.ts`, `publication.ts`, `JiraIssuePublisher`, `file-lesson-issue.ts`, `intent.ts`, `projectPolicy`, `controller-runtime.ts`, `deploy-command.ts`, `qa/assignment.ts`, `backup-stores.ts`, `cost-ledger.ts`, `jira-time.ts`, `features/commands.ts`, `session-bridge.ts`, `coordination.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.027891156462585033 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `workKey`, `github-delivery.ts`, `history-budget.ts`, `TicketJob`, `session-bridge.ts`, `draft-provenance.ts`, `original-git.ts`, `OfficeSnapshot`, `conversations/conversations.ts`, `coordination-pump.ts`, `index.tsx`, `officeTime`, `marker-correction.ts`, `handsOff`, `notifications.ts`, `activeEffectId`, `bound-writer.ts`, `decide-review.ts`, `request.ts`, `vendor-readback-action.ts`, `publish-pr.ts`, `record-trigger.ts`, `metadata-recheck-cards.ts`, `ref_node_util`, `recovery-read-scope.ts`, `stopped-record.ts`, `delivery-retry.ts`, `holdReason`, `project-graphql.ts`, `Store`, `GitHubDelivery`, `offices.ts`, `Execute`, `MaintenanceRun`, `goal-reporting.ts`, `harness-parked-card.ts`, `outbox.ts`, `scheduled-captures.ts`, `resume-arrivals.ts`, `scheduled-work.ts`, `trial-comment.ts`, `tracking-issue.ts`, `repair-freeze.ts`, `HistoryRefusal`, `it-specialist.ts`, `store.ts`, `readiness/failed-check-diagnosis.ts`, `owned-artifact.ts`, `observe-github-merges.ts`, `InspectorContent.tsx`, `transport.ts`, `sign-in-unpark.ts`, `coordination.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `recover-native.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09080841638981174 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.04506551541316368 - nodes in this community are weakly interconnected._