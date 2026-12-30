# Graph Report - the-office  (2026-12-30)

## Corpus Check
- 2054 files · ~948,761 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11421 nodes · 54808 edges · 234 communities (227 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1578 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8326dd4c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- project-graphql.ts
- Goals.tsx
- Button
- officeTime
- unsettledEffects
- digest
- ref_zod
- run-retrospective.ts
- resume-arrivals.ts
- stage-result-schema.ts
- github-delivery.ts
- DrawerTopic.tsx
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- owner-completion/decision.ts
- blocker-followups.ts
- knowledge/routes.ts
- azure.ts
- credential-spans.ts
- App.tsx
- outbox.ts
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- retrospective-subject.ts
- redactEvidence
- .save
- review-dependencies.ts
- worker-runtime.ts
- github/issue-publication.ts
- Role
- ref_node_crypto
- assignment-poll.ts
- currentAssignment
- effect.ts
- ref_node_sqlite
- readBoundedNoFollowSync
- ticket-evidence.ts
- owner-landing.ts
- assignment-query.ts
- covered-alert/observe.ts
- trial-pr-edit.ts
- incidents.ts
- scheduled-captures.ts
- Offices
- identity-runtime.ts
- cx
- admit-improvement.ts
- Outbox.tsx
- config.ts
- credential-spans.ts
- stopped-record.ts
- reconcileGitHubWrite
- knowledge.ts
- GitHubDelivery
- maintenance/maintenance.ts
- offices.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- pre-push-boundary.ts
- brain/brain-maintenance.ts
- accessibility-sources.ts
- ticket-stage-runner.ts
- jira-time.ts
- provider-observation.ts
- accept-stage-result.ts
- time-scope.ts
- coordination-pump.ts
- scheduler.ts
- delivery-retry.ts
- authorization.ts
- dependency-bots/adopt.ts
- run.ts
- judge-resumes.ts
- display-check.ts
- original-git.ts
- scheduled-work.ts
- write-boundary.ts
- goal-reporting.ts
- work-results.ts
- readRepo
- promotion-pr.ts
- Ticket
- track-alerts.ts
- process.ts
- bot-redo/reconcile.ts
- read-only-stop.ts
- api-routes.ts
- records.ts
- .getEffect
- pnpm-age-violation.ts
- source-scan-archive.ts
- quota-writer-attribution.ts
- repair.ts
- time-ledger.ts
- projects.ts
- store/effects.ts
- http/commands.ts
- requeue-spent-preflight.ts
- notifications.ts
- preferences-store.ts
- state-parts.ts
- backlog-promotion.ts
- service-plist.ts
- GitHubOperations
- failed-native-archive.ts
- time-readback.ts
- observe-prs.ts
- snapshot-stores.ts
- sign-in-unpark.ts
- indeterminate
- automation-merge.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- shared.ts
- action-facts.ts
- workflow-audit/audit.ts
- merge-wiki-sync.cjs
- coordination.ts
- daily-cto.ts
- return-to-pickup.ts
- destination.ts
- observe-github-merges.ts
- telemetry.ts
- close-office-improvement.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- agents.ts
- DeploymentFence
- ITDeskBlockers.tsx
- work.ts
- transport.ts
- TelemetryPanel.tsx
- retry-publication.ts
- session-context-client.ts
- push-credentials.ts
- compare-handoffs.ts
- wait-idle.ts
- session-bridge.ts
- goal-reviews.ts
- hours-history.ts
- cost-ledger.ts
- archive-plan.cjs
- continue-ownership-read.ts
- pr-metadata.ts
- features.ts
- session-context-file.ts
- .pump
- board-preflight.ts
- vendor-readback-action.ts
- harness-baseline.ts
- delivery-scratch.ts
- comparison-reuse.ts
- recorded-gh-command.ts
- pr-observation-graphql.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- lifecycle/contract.ts
- validate_wiki_pr_body.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- supplemental-assignment.ts
- run-accounting.ts
- cms-handoff/ledger.ts
- recorded-gh-command.ts
- CommandFailure
- session-scope.ts
- marker-correction-task.ts
- remove-candidate.ts
- source-review-boundary.ts
- office-authors.ts
- it-request.ts
- conversations/conversations.ts
- EffectIntent
- telemetry/report.ts
- sanitize
- assertDeliveryMayMutate
- harnessDelivers
- history-budget.ts
- original-evidence.ts
- dates.cjs
- publisher-wait.ts
- wiki-check.ts
- reconcile-merges.cjs
- source-comparison-packet.ts
- release-marker-policy.ts
- checkedProjectKey
- windowFor
- controller-runtime.ts
- marker/recheck.ts
- engine.ts
- packed-consumer-pnpm.ts
- OfficeConfigView.tsx
- detail-html.cjs
- historical-link-edit.ts
- conversations/slack.ts
- command-registry.ts
- scan.ts
- sanitizeObject
- jira-attempts.ts
- retired-links.cjs
- provider-email.ts
- HistoryRefusal
- redact-evidence.ts
- unit-test-scope.mjs
- inventory-startup-wait.ts
- codex-rollout.ts
- price-table.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- contracts/failed-check-diagnosis.ts
- extract-worker.mjs
- merge-notice-evidence.ts
- SessionBridge
- helper-usage.ts
- run-evidence.ts
- readGoneTickets
- session-snapshot-cleanup.ts
- scheduled
- work-time.ts
- qa-plan-retry.ts
- slack-supersession.ts
- dependency-edges.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 807 edges
2. `TicketJob` - 495 edges
3. `digest()` - 440 edges
4. `GitHubDelivery` - 273 edges
5. `command()` - 219 edges
6. `holdReason()` - 214 edges
7. `currentAssignment()` - 208 edges
8. `workKey()` - 174 edges
9. `StageResult` - 165 edges
10. `OfficeSnapshot` - 162 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `OwnerStepItem` --references--> `OwnerSteps`  [EXTRACTED]
  server/conversations/owner-step-items.ts → src/contracts/owner-steps.ts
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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (234 total, 7 thin omitted)

### Community 0 - "project-graphql.ts"
Cohesion: 0.08
Nodes (61): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+53 more)

### Community 1 - "Goals.tsx"
Cohesion: 0.08
Nodes (33): TeamView, SendMessage, Briefing(), EmployeeJournal(), MemoryRow(), ReviewTable(), Thread(), useTeam() (+25 more)

### Community 2 - "Button"
Cohesion: 0.06
Nodes (72): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), Activity() (+64 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (118): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+110 more)

### Community 4 - "unsettledEffects"
Cohesion: 0.06
Nodes (71): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+63 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (141): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), assertMetadataRecheckCardsCurrent() (+133 more)

### Community 6 - "ref_zod"
Cohesion: 0.09
Nodes (26): Fetch, NpmPublication, statementSchema, BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+18 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (93): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction(), captureLearning(), recordLearningOpportunity() (+85 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (90): writerOutbox(), JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+82 more)

### Community 9 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (41): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+33 more)

### Community 10 - "github-delivery.ts"
Cohesion: 0.04
Nodes (104): BasePreflightBoardRetry, assertNoModelFallback(), createCandidate(), scratchInstructions(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+96 more)

### Community 11 - "DrawerTopic.tsx"
Cohesion: 0.06
Nodes (49): BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+41 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (78): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+70 more)

### Community 13 - "index.ts"
Cohesion: 0.06
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (70): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, finishMetadataPark(), startMetadataParkReadBack() (+62 more)

### Community 15 - "owner-completion/decision.ts"
Cohesion: 0.21
Nodes (18): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), clearPlanningOwner(), closedPublication(), ownerCompletionCheckout(), closingMerge(), latestClosure() (+10 more)

### Community 16 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (62): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), vendorReadbackConversationHistory() (+54 more)

### Community 17 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (23): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+15 more)

### Community 18 - "azure.ts"
Cohesion: 0.13
Nodes (27): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+19 more)

### Community 19 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (60): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+52 more)

### Community 21 - "outbox.ts"
Cohesion: 0.07
Nodes (40): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+32 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (58): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+50 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (81): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), DeliveryProps, FeatureOverview(), FeatureWorkspace(), FeatureWorkspaceProps (+73 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (74): laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha, assignableUsers() (+66 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (79): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), abandon(), advance() (+71 more)

### Community 26 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (53): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+45 more)

### Community 27 - "redactEvidence"
Cohesion: 0.06
Nodes (69): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+61 more)

### Community 28 - ".save"
Cohesion: 0.07
Nodes (58): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+50 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (56): acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), writeDurableIfAbsent(), approvedReview() (+48 more)

### Community 30 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (56): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), clearUnblockBrief(), key(), saveUnblockBrief() (+48 more)

### Community 31 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (35): assertEnrollable(), FeatureError, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+27 more)

### Community 32 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.11
Nodes (62): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+54 more)

### Community 34 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (42): currentOutbox(), refreshBacklogPromotionOutbox(), recordCandidateCleanup(), maintenanceCandidate(), removeCandidate(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION (+34 more)

### Community 35 - "currentAssignment"
Cohesion: 0.04
Nodes (131): readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), readCandidate(), pendingCoveredBinding(), namedRepairIds() (+123 more)

### Community 36 - "effect.ts"
Cohesion: 0.06
Nodes (77): recheckBasePreflight(), initialBacklog(), laneWrite(), moveCardOnce(), initialManualStart(), Lane, laneName(), MOVABLE (+69 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (71): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+63 more)

### Community 38 - "readBoundedNoFollowSync"
Cohesion: 0.22
Nodes (14): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 39 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+24 more)

### Community 40 - "owner-landing.ts"
Cohesion: 0.08
Nodes (45): inheritedOverrides, inspectionEnv, inspectionOverrides(), failing, passing, PushEvidence, PushResult, targetPush() (+37 more)

### Community 41 - "assignment-query.ts"
Cohesion: 0.22
Nodes (12): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+4 more)

### Community 42 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (27): [id, job, ...extra], project, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeCoveredAlert(), observeOriginal() (+19 more)

### Community 43 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (48): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+40 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (50): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), mailboxFreeze(), details() (+42 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (40): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+32 more)

### Community 46 - "Offices"
Cohesion: 0.14
Nodes (5): QuestionNotifications, connectInitiative(), recoveryReadProject(), Offices, markCaptureStart()

### Community 47 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (23): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+15 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (66): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+58 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (89): discoveredAuthor(), writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+81 more)

### Community 50 - "Outbox.tsx"
Cohesion: 0.06
Nodes (56): knowledgeOutbox(), OwnerSteps, checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel (+48 more)

### Community 51 - "config.ts"
Cohesion: 0.10
Nodes (63): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), automaticIntakeWait(), reserveReplacement(), stageBudget() (+55 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (65): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+57 more)

### Community 54 - "reconcileGitHubWrite"
Cohesion: 0.15
Nodes (26): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+18 more)

### Community 55 - "knowledge.ts"
Cohesion: 0.08
Nodes (34): AssignmentLookups, Binding, lookupInstructions(), LookupJournal, lookupJournal(), recordAcceptedKnowledge(), recordCitations(), sameSubject() (+26 more)

### Community 56 - "GitHubDelivery"
Cohesion: 0.03
Nodes (217): idle(), METADATA_PARKS_PER_OBSERVATION, closeoutReceipt(), GitHubDelivery, AdoptionBinding, assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+209 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (47): qualify(), captureMaintenanceStep(), closingPull(), sourceReview(), sourceReviewFindings, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+39 more)

### Community 58 - "offices.ts"
Cohesion: 0.06
Nodes (53): ConversationRetry, reconcileConversation(), brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), leadershipContext(), expireLearningPackets() (+45 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+28 more)

### Community 61 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 62 - "brain/brain-maintenance.ts"
Cohesion: 0.09
Nodes (27): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+19 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (94): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison() (+86 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (70): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+62 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.10
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 66 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): correlatedBuild(), alreadyObserved(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+18 more)

### Community 67 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (210): currentBoundWorker(), recoverCompletedQuota(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+202 more)

### Community 68 - "time-scope.ts"
Cohesion: 0.15
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 69 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (60): reconcileNoticeConfirmations(), automaticPickupStatus(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+52 more)

### Community 70 - "scheduler.ts"
Cohesion: 0.12
Nodes (17): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+9 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (66): retryingDelivery(), ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+58 more)

### Community 72 - "authorization.ts"
Cohesion: 0.09
Nodes (57): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+49 more)

### Community 73 - "dependency-bots/adopt.ts"
Cohesion: 0.09
Nodes (64): material(), reservationOutbox(), deliveryRetryDecisions(), failedTargetRun(), inPickupLane(), adoptDependencyBot(), adoptOne(), Guard (+56 more)

### Community 74 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+35 more)

### Community 76 - "display-check.ts"
Cohesion: 0.09
Nodes (42): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+34 more)

### Community 77 - "original-git.ts"
Cohesion: 0.18
Nodes (25): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+17 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+39 more)

### Community 79 - "write-boundary.ts"
Cohesion: 0.14
Nodes (22): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal(), executeGitHubWrite() (+14 more)

### Community 80 - "goal-reporting.ts"
Cohesion: 0.12
Nodes (31): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+23 more)

### Community 81 - "work-results.ts"
Cohesion: 0.11
Nodes (34): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+26 more)

### Community 82 - "readRepo"
Cohesion: 0.08
Nodes (53): coveredIssueReadback(), closure(), comment(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR (+45 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "Ticket"
Cohesion: 0.08
Nodes (38): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+30 more)

### Community 85 - "track-alerts.ts"
Cohesion: 0.14
Nodes (22): trackingIdentity(), AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS (+14 more)

### Community 86 - "process.ts"
Cohesion: 0.06
Nodes (62): approveFeature(), featureById(), mutation(), artifactPath(), digest(), document(), featureRoot(), DiscoverySchema (+54 more)

### Community 87 - "bot-redo/reconcile.ts"
Cohesion: 0.07
Nodes (78): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), assertAutomationAuthority(), observeAutomationConflict(), automationEffectsRefusal(), UnresolvedAutomationWrites (+70 more)

### Community 88 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (77): nextAttemptAt(), jiraReadbackPrompt(), plainResume(), readbackDispatchGuidance(), historicalQAInterruptions(), ticketHistory(), waitText(), capacityInterruptedRun() (+69 more)

### Community 89 - "api-routes.ts"
Cohesion: 0.12
Nodes (26): alertScanHealth(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, ServiceContext, codeGraphBlob() (+18 more)

### Community 90 - "records.ts"
Cohesion: 0.16
Nodes (29): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+21 more)

### Community 91 - ".getEffect"
Cohesion: 0.09
Nodes (71): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), assertCheckoutOwner(), assertCheckoutSession(), assertNoCompetingCheckoutSession(), CheckoutHold, CheckoutSource (+63 more)

### Community 92 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 94 - "quota-writer-attribution.ts"
Cohesion: 0.22
Nodes (15): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+7 more)

### Community 95 - "repair.ts"
Cohesion: 0.15
Nodes (29): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+21 more)

### Community 96 - "time-ledger.ts"
Cohesion: 0.19
Nodes (21): publishableEntry(), settlementPending(), superseded(), Board, boardHours(), coverageSeconds(), fullReceipt(), sameRevision() (+13 more)

### Community 97 - "projects.ts"
Cohesion: 0.05
Nodes (85): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig() (+77 more)

### Community 98 - "store/effects.ts"
Cohesion: 0.13
Nodes (21): featureEffectGate(), hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+13 more)

### Community 99 - "http/commands.ts"
Cohesion: 0.07
Nodes (42): configureNotices(), bindLegacyRetries(), LEGACY_LIMIT, bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), explainRetirement() (+34 more)

### Community 100 - "requeue-spent-preflight.ts"
Cohesion: 0.21
Nodes (14): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, busy(), placedAfterStop() (+6 more)

### Community 101 - "notifications.ts"
Cohesion: 0.13
Nodes (18): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+10 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.07
Nodes (76): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+68 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.12
Nodes (28): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+20 more)

### Community 106 - "GitHubOperations"
Cohesion: 0.33
Nodes (4): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 107 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): dailyCheckpointRoute(), Project, file, project, root, projectById(), checkFailedNative(), completedClaim() (+35 more)

### Community 108 - "time-readback.ts"
Cohesion: 0.13
Nodes (19): Attempt, correctionAttempted(), JiraWorklogAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger (+11 more)

### Community 109 - "observe-prs.ts"
Cohesion: 0.07
Nodes (59): observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE (+51 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 112 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 113 - "automation-merge.ts"
Cohesion: 0.13
Nodes (42): majorBranch(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+34 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (37): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+29 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 116 - "service-health.ts"
Cohesion: 0.06
Nodes (51): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args, expired, historical, historicalSlackDisplay (+43 more)

### Community 117 - "shared.ts"
Cohesion: 0.02
Nodes (220): recoverCTOInput(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs, reviewedImplementer() (+212 more)

### Community 118 - "action-facts.ts"
Cohesion: 0.20
Nodes (13): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+5 more)

### Community 119 - "workflow-audit/audit.ts"
Cohesion: 0.15
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+15 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "coordination.ts"
Cohesion: 0.06
Nodes (51): deliveryIntakeBlocker(), admissionBlocker(), intakeControls(), promotionWait(), closingCandidates(), savePickup(), openPulls(), dependencyEligibility() (+43 more)

### Community 122 - "daily-cto.ts"
Cohesion: 0.07
Nodes (27): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+19 more)

### Community 123 - "return-to-pickup.ts"
Cohesion: 0.19
Nodes (19): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+11 more)

### Community 124 - "destination.ts"
Cohesion: 0.13
Nodes (19): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+11 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.18
Nodes (17): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, MergeNoticeEvidence, isMergeCommit() (+9 more)

### Community 126 - "telemetry.ts"
Cohesion: 0.12
Nodes (23): CodexRollout, codexPriceRef(), basisOf(), claudeCost(), codexCost(), toMicroUsd(), unpriced(), claudeCrashZero() (+15 more)

### Community 127 - "close-office-improvement.ts"
Cohesion: 0.20
Nodes (17): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+9 more)

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (48): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubSource(), gitHubSourcePinned() (+40 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "agents.ts"
Cohesion: 0.04
Nodes (76): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+68 more)

### Community 131 - "DeploymentFence"
Cohesion: 0.25
Nodes (6): assertToken(), DeploymentFence, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand()

### Community 132 - "ITDeskBlockers.tsx"
Cohesion: 0.13
Nodes (24): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, deskBlockerSummary(), DeskRecord (+16 more)

### Community 133 - "work.ts"
Cohesion: 0.12
Nodes (22): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+14 more)

### Community 134 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 135 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+32 more)

### Community 136 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 138 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 139 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 140 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "goal-reviews.ts"
Cohesion: 0.15
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 143 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): OPERATOR_LOGIN, Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+14 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "continue-ownership-read.ts"
Cohesion: 0.22
Nodes (16): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadHistory(), ownershipReadSource() (+8 more)

### Community 147 - "pr-metadata.ts"
Cohesion: 0.11
Nodes (31): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail() (+23 more)

### Community 148 - "features.ts"
Cohesion: 0.06
Nodes (50): bindDelivery(), discoveryPrompt(), planPrompt(), bindFeature(), currentApproval(), planningContext(), DELAYS, MAX_EXECUTIONS (+42 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.08
Nodes (34): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+26 more)

### Community 150 - ".pump"
Cohesion: 0.18
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 151 - "board-preflight.ts"
Cohesion: 0.12
Nodes (47): hasOrdinaryLaneWrite(), laneEffectKey(), blockEffects(), BlockReadPhase, assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+39 more)

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.17
Nodes (19): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackRoute(), bindVendorReadbackOwner(), check() (+11 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "delivery-scratch.ts"
Cohesion: 0.25
Nodes (14): cleanOne(), cleanupDeliveryScratch(), eligible(), next, pending, terminal(), assertDirectory(), detachedEntry (+6 more)

### Community 155 - "comparison-reuse.ts"
Cohesion: 0.17
Nodes (17): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, checkInput(), observeComparisonInputs(), comparisonEvaluator(), evaluate(), confirmed (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): withGitHubOperation(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+43 more)

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 161 - "plans.cjs"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 162 - "lifecycle/contract.ts"
Cohesion: 0.21
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 163 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 164 - "session-context-file.ts"
Cohesion: 0.20
Nodes (14): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 166 - "supplemental-assignment.ts"
Cohesion: 0.10
Nodes (56): assessMajor(), Candidate, majorSeal(), pairedSelection(), Check, qaCommand(), completePrefix(), diagnosticOutput() (+48 more)

### Community 167 - "run-accounting.ts"
Cohesion: 0.18
Nodes (16): BoundedRead, backfillClaudeCost(), CompletionReader, codexAccounting(), COMPLETION_MAX_BYTES, completionAccounting(), merge(), readCompletion() (+8 more)

### Community 168 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "CommandFailure"
Cohesion: 0.11
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+16 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): claudeScopeParser(), claudeSessionScope(), LiveSession, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 172 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (41): Classification, correctionChecks(), requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun (+33 more)

### Community 173 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (22): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+14 more)

### Community 174 - "source-review-boundary.ts"
Cohesion: 0.22
Nodes (16): sourceGap, accessibilitySources(), assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext (+8 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.07
Nodes (66): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+58 more)

### Community 176 - "it-request.ts"
Cohesion: 0.15
Nodes (38): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), decisionHistory(), existingItHandoff(), queueItHandoff(), recoverItHandoff() (+30 more)

### Community 177 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (48): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+40 more)

### Community 178 - "EffectIntent"
Cohesion: 0.10
Nodes (47): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+39 more)

### Community 179 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 180 - "sanitize"
Cohesion: 0.12
Nodes (23): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+15 more)

### Community 181 - "assertDeliveryMayMutate"
Cohesion: 0.04
Nodes (94): verifyMergeActions(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+86 more)

### Community 182 - "harnessDelivers"
Cohesion: 0.04
Nodes (76): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+68 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.11
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 184 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 185 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 189 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "checkedProjectKey"
Cohesion: 0.04
Nodes (127): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+119 more)

### Community 192 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 193 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (21): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, ControllerEffects (+13 more)

### Community 194 - "marker/recheck.ts"
Cohesion: 0.06
Nodes (63): readQuotaCandidate(), CheckoutMismatch, Execute, installDependencies(), major(), subjectEffects(), readSuffix(), applyCorrection() (+55 more)

### Community 195 - "engine.ts"
Cohesion: 0.04
Nodes (42): GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+34 more)

### Community 197 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "historical-link-edit.ts"
Cohesion: 0.20
Nodes (8): account, answer, Binding, edit, event, id, oid, push

### Community 200 - "conversations/slack.ts"
Cohesion: 0.13
Nodes (15): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+7 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 203 - "sanitizeObject"
Cohesion: 0.36
Nodes (8): archiveOldReports(), RETAINED_REPORTS, sanitizeObject(), archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 204 - "jira-attempts.ts"
Cohesion: 0.29
Nodes (10): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "provider-email.ts"
Cohesion: 0.28
Nodes (8): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (41): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+33 more)

### Community 208 - "redact-evidence.ts"
Cohesion: 0.10
Nodes (22): ancestry, deferred, nodeCases(), observedCases(), pass, plan, position, success (+14 more)

### Community 209 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 210 - "inventory-startup-wait.ts"
Cohesion: 0.33
Nodes (8): pendingQuotaBaseRecovery(), ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedBaseRefresh(), stoppedReviewRepair()

### Community 211 - "codex-rollout.ts"
Cohesion: 0.33
Nodes (8): add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens(), ZERO

### Community 212 - "price-table.ts"
Cohesion: 0.22
Nodes (7): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 216 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 220 - "helper-usage.ts"
Cohesion: 0.43
Nodes (6): done(), readBoundedNoFollow(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), withReason()

### Community 221 - "run-evidence.ts"
Cohesion: 0.47
Nodes (4): comparable(), EvidenceOutcome, recordRunEvidence(), RunAccounting

### Community 222 - "readGoneTickets"
Cohesion: 0.50
Nodes (4): confirmedGone(), goneQuery(), STOPPED, readGoneTickets()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 225 - "work-time.ts"
Cohesion: 0.40
Nodes (4): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, WorkOutcome

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "dependency-edges.ts"
Cohesion: 1.00
Nodes (3): assertFeatureDependencyOrder(), featureDependencyEdges(), key()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `project-graphql.ts`, `unsettledEffects`, `digest`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-delivery.ts`, `metadata-recheck-cards.ts`, `blocker-followups.ts`, `knowledge/routes.ts`, `azure.ts`, `incidents/routes.ts`, `ref_node_fs`, `retrospective-subject.ts`, `redactEvidence`, `.save`, `worker-runtime.ts`, `github/issue-publication.ts`, `ref_node_crypto`, `assignment-poll.ts`, `currentAssignment`, `effect.ts`, `ref_node_sqlite`, `readBoundedNoFollowSync`, `ticket-evidence.ts`, `owner-landing.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `scheduled-captures.ts`, `Offices`, `identity-runtime.ts`, `admit-improvement.ts`, `config.ts`, `stopped-record.ts`, `reconcileGitHubWrite`, `knowledge.ts`, `GitHubDelivery`, `maintenance/maintenance.ts`, `offices.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `brain/brain-maintenance.ts`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `provider-observation.ts`, `accept-stage-result.ts`, `time-scope.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `dependency-bots/adopt.ts`, `run.ts`, `judge-resumes.ts`, `scheduled-work.ts`, `write-boundary.ts`, `goal-reporting.ts`, `readRepo`, `promotion-pr.ts`, `Ticket`, `track-alerts.ts`, `process.ts`, `bot-redo/reconcile.ts`, `read-only-stop.ts`, `api-routes.ts`, `records.ts`, `.getEffect`, `time-ledger.ts`, `projects.ts`, `store/effects.ts`, `http/commands.ts`, `requeue-spent-preflight.ts`, `notifications.ts`, `state-parts.ts`, `backlog-promotion.ts`, `GitHubOperations`, `failed-native-archive.ts`, `time-readback.ts`, `sign-in-unpark.ts`, `indeterminate`, `automation-merge.ts`, `service-health.ts`, `action-facts.ts`, `coordination.ts`, `daily-cto.ts`, `return-to-pickup.ts`, `observe-github-merges.ts`, `close-office-improvement.ts`, `agents.ts`, `ITDeskBlockers.tsx`, `push-credentials.ts`, `session-bridge.ts`, `goal-reviews.ts`, `hours-history.ts`, `cost-ledger.ts`, `continue-ownership-read.ts`, `pr-metadata.ts`, `features.ts`, `board-preflight.ts`, `vendor-readback-action.ts`, `delivery-scratch.ts`, `comparison-reuse.ts`, `recorded-gh-command.ts`, `pr-observation-graphql.ts`, `supplemental-assignment.ts`, `run-accounting.ts`, `cms-handoff/ledger.ts`, `marker-correction-task.ts`, `remove-candidate.ts`, `source-review-boundary.ts`, `office-authors.ts`, `it-request.ts`, `conversations/conversations.ts`, `EffectIntent`, `telemetry/report.ts`, `assertDeliveryMayMutate`, `harnessDelivers`, `original-evidence.ts`, `source-comparison-packet.ts`, `checkedProjectKey`, `controller-runtime.ts`, `marker/recheck.ts`, `engine.ts`, `historical-link-edit.ts`, `conversations/slack.ts`, `jira-attempts.ts`, `HistoryRefusal`, `redact-evidence.ts`, `inventory-startup-wait.ts`, `SessionBridge`, `run-evidence.ts`, `dependency-edges.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `project-graphql.ts`, `recovery-read-scope.ts`, `officeTime`, `unsettledEffects`, `digest`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `github-delivery.ts`, `call-scope.ts`, `metadata-recheck-cards.ts`, `owner-completion/decision.ts`, `features.ts`, `outbox.ts`, `App.tsx`, `board-preflight.ts`, `delivery-scratch.ts`, `comparison-reuse.ts`, `retrospective-subject.ts`, `ref_node_crypto`, `assignment-poll.ts`, `currentAssignment`, `effect.ts`, `supplemental-assignment.ts`, `owner-landing.ts`, `covered-alert/observe.ts`, `marker-correction-task.ts`, `remove-candidate.ts`, `EffectIntent`, `assertDeliveryMayMutate`, `harnessDelivers`, `stopped-record.ts`, `GitHubDelivery`, `original-evidence.ts`, `marker/recheck.ts`, `accept-stage-result.ts`, `coordination-pump.ts`, `scheduler.ts`, `delivery-retry.ts`, `authorization.ts`, `dependency-bots/adopt.ts`, `scan.ts`, `scheduled-work.ts`, `HistoryRefusal`, `goal-reporting.ts`, `readRepo`, `track-alerts.ts`, `bot-redo/reconcile.ts`, `contracts/failed-check-diagnosis.ts`, `merge-notice-evidence.ts`, `.getEffect`, `http/commands.ts`, `requeue-spent-preflight.ts`, `backlog-promotion.ts`, `observe-prs.ts`, `sign-in-unpark.ts`, `automation-merge.ts`, `service-health.ts`, `return-to-pickup.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Goals.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08405797101449275 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `project-graphql.ts`, `unsettledEffects`, `github-delivery.ts`, `metadata-recheck-cards.ts`, `owner-completion/decision.ts`, `continue-ownership-read.ts`, `pr-metadata.ts`, `outbox.ts`, `board-preflight.ts`, `vendor-readback-action.ts`, `comparison-reuse.ts`, `worker-runtime.ts`, `currentAssignment`, `ref_node_sqlite`, `supplemental-assignment.ts`, `cms-handoff/ledger.ts`, `covered-alert/observe.ts`, `trial-pr-edit.ts`, `marker-correction-task.ts`, `conversations/conversations.ts`, `assertDeliveryMayMutate`, `harnessDelivers`, `knowledge.ts`, `GitHubDelivery`, `original-evidence.ts`, `wiki-check.ts`, `release-marker-policy.ts`, `checkedProjectKey`, `accessibility-sources.ts`, `brain/brain-maintenance.ts`, `marker/recheck.ts`, `accept-stage-result.ts`, `historical-link-edit.ts`, `authorization.ts`, `scheduled-work.ts`, `readRepo`, `.getEffect`, `quota-writer-attribution.ts`, `failed-native-archive.ts`, `observe-prs.ts`, `automation-merge.ts`, `shared.ts`, `workflow-audit/audit.ts`, `return-to-pickup.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.0578790141896938 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06213394448688566 - nodes in this community are weakly interconnected._