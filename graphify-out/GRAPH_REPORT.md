# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2014 files · ~914,704 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11089 nodes · 52605 edges · 206 communities (200 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1523 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0374111`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- project-graphql.ts
- it-specialist.ts
- officeTime
- discovery-recovery.ts
- digest
- process.ts
- run-retrospective.ts
- resume-arrivals.ts
- covered-alert/observe.ts
- decide-review.ts
- holdReason
- call-scope.ts
- offices.ts
- metadata-recheck-cards.ts
- cx
- authorization.ts
- scan.ts
- reconcileGitHubWrite
- service-ticks.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- worker-runtime.ts
- action-facts.ts
- .save
- review-dependencies.ts
- assignment-poll.ts
- features.ts
- Role
- resume-arrivals.ts
- ref_zod
- jira-azure/workflow.ts
- .run
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- observe-prs.ts
- constellation-runtime.ts
- write-boundary.ts
- Execute
- incidents.ts
- scheduled-captures.ts
- local-config.ts
- accessibility-sources.ts
- cx
- admit-improvement.ts
- goal-reporting.ts
- features/workflow.ts
- credential-spans.ts
- stopped-record.ts
- workflow-audit/audit.ts
- jira-attempts.ts
- shared.ts
- maintenance/maintenance.ts
- MapView.tsx
- cms-handoff/capture.ts
- scheduled-captures.ts
- local-history.ts
- .transaction
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- resume-after-sign-in.ts
- jira-stage.ts
- coordination.ts
- pr-observation-graphql.ts
- knowledge.ts
- pr-observation-graphql.ts
- marker-correction.ts
- lifecycle/contract.ts
- run.ts
- judge-resumes.ts
- retrospective-subject.ts
- assignment-poll-interval.ts
- scheduled-work.ts
- sanitize
- spawn-command.ts
- recovery-read-scope.ts
- request.ts
- promotion-pr.ts
- outbox.ts
- agents.ts
- features/commands.ts
- verified-ci-retry.ts
- TelemetryPanel.tsx
- goal-reviews.ts
- hours-history.ts
- restart-writer.ts
- unsettledEffects
- source-scan-archive.ts
- common.cjs
- evidence-text.ts
- projectPolicy
- conversations/conversations.ts
- publisher-target.ts
- .now
- github-check-selection.ts
- Offices
- preferences-store.ts
- state-parts.ts
- handsOff
- service-plist.ts
- ticket-evidence.ts
- writer-admission.ts
- report-evidence.ts
- proof-comment.ts
- snapshot-stores.ts
- failed-native-archive.ts
- indeterminate
- github-proof.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- SessionBridge
- unsent-time.ts
- .getEffect
- merge-wiki-sync.cjs
- daily-cto.ts
- compare-handoffs.ts
- credential-spans.ts
- .emit
- observe-github-merges.ts
- run-accounting.ts
- metadata-park-words.ts
- committed-map.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- connectWith
- work.ts
- display-check.ts
- readiness/failed-check-diagnosis.ts
- remove-candidate.ts
- session-context-client.ts
- cms-handoff/selection.ts
- workflow-log/capture.ts
- owner-merged-stopped.ts
- session-bridge.ts
- push-credentials.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- session-inventory-worker.ts
- ServiceHealthPanel.tsx
- time-scope.ts
- session-context-file.ts
- CommittedBrain
- JiraIssuePublisher
- vendor-readback-action.ts
- harness-baseline.ts
- on-merge-sync.cjs
- merge-reads.cjs
- recorded-gh-command.ts
- wait-idle.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- session-context-file.ts
- refresh-issue-state.cjs
- retire-history.ts
- session-scope.ts
- recorded-gh-command.ts
- pre-push-boundary.ts
- session-scope.ts
- marker-interruption.ts
- route-activation.ts
- cto-conversations.ts
- source-review-boundary.ts
- GitHubOperations
- workKey
- history-budget.ts
- OfficeConfigView.tsx
- reconcile-merges.cjs
- release-marker-policy.ts
- observed.ts
- excerpts.ts
- controller-runtime.ts
- transport.ts
- detail-html.cjs
- http/commands.ts
- retired-links.cjs
- session-coverage.ts
- HistoryRefusal
- validation-recheck.ts
- ref_node_child_process
- ref_node_crypto
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- GitHubDelivery
- release-unpark.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 787 edges
2. `TicketJob` - 478 edges
3. `digest()` - 413 edges
4. `GitHubDelivery` - 260 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 193 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (206 total, 6 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.03
Nodes (153): BasePreflightBoardRetry, checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), verifySuccessorRun() (+145 more)

### Community 1 - "project-graphql.ts"
Cohesion: 0.07
Nodes (79): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, laneName() (+71 more)

### Community 2 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+16 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (114): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+106 more)

### Community 4 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 5 - "digest"
Cohesion: 0.03
Nodes (175): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), runHarnessStage(), harnessStageResult(), receipt() (+167 more)

### Community 6 - "process.ts"
Cohesion: 0.03
Nodes (45): [id, job, ...extra], project, GitHubFeaturePublisher, verifyFeatureEnhance(), JiraFeaturePublisher, QuotaGate, ResumeProject, AzureMonitor (+37 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (101): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+93 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.04
Nodes (125): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress (+117 more)

### Community 9 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (48): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), AlertContext (+40 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.05
Nodes (110): reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+102 more)

### Community 11 - "holdReason"
Cohesion: 0.02
Nodes (319): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), recoverCompletedQuota(), draftNoteIds(), Job, lastBefore() (+311 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (75): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+67 more)

### Community 13 - "offices.ts"
Cohesion: 0.03
Nodes (111): ctoChatPrompt(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, ConversationRetry, reconcileConversation(), alertScanHealth(), quotaCheck() (+103 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (80): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, activeMetadataPark() (+72 more)

### Community 15 - "cx"
Cohesion: 0.11
Nodes (37): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+29 more)

### Community 16 - "authorization.ts"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 17 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), Source, Checks, ChecksForHead, labels, Observation, observations() (+81 more)

### Community 18 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (55): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), originalBoardWrite() (+47 more)

### Community 19 - "service-ticks.ts"
Cohesion: 0.06
Nodes (70): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+62 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (64): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+56 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.06
Nodes (46): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+38 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (69): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+61 more)

### Community 23 - "index.tsx"
Cohesion: 0.07
Nodes (73): lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), MemoryRow(), BrainSuggestions(), save(), Page (+65 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (83): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+75 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (66): runningRevision(), runningRevision(), fenceTokenDigest(), runtimeRevision(), abandon(), advance(), DeployContext, DeployTimings (+58 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (100): assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+92 more)

### Community 27 - "action-facts.ts"
Cohesion: 0.17
Nodes (19): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+11 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (62): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+54 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (55): INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+47 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): requeueSpentPreflight(), cleanupDeliveryScratch(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls() (+39 more)

### Community 31 - "features.ts"
Cohesion: 0.05
Nodes (58): assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+50 more)

### Community 32 - "Role"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (60): canonical(), BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence() (+52 more)

### Community 34 - "ref_zod"
Cohesion: 0.11
Nodes (24): Fetch, NpmPublication, statementSchema, commit, comparison, sha, azureSchema, deploymentSchema (+16 more)

### Community 35 - "jira-azure/workflow.ts"
Cohesion: 0.13
Nodes (22): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), unresolvedVerification(), savedQAResult() (+14 more)

### Community 36 - ".run"
Cohesion: 0.05
Nodes (50): candidateWorkspaceEnvironment(), IntakeView, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+42 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+59 more)

### Community 38 - "original-git.ts"
Cohesion: 0.14
Nodes (31): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, hasCommit(), isSha(), Options (+23 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 40 - "observe-prs.ts"
Cohesion: 0.13
Nodes (29): intentState(), observeMetadataParks(), sentState(), resumeProviderReviews(), observeFailedMergeChecks(), observe(), settleOwnerMergedStopped(), checksReadAgain() (+21 more)

### Community 41 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 42 - "write-boundary.ts"
Cohesion: 0.04
Nodes (117): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), botEditor(), comparePatchHistory() (+109 more)

### Community 43 - "Execute"
Cohesion: 0.06
Nodes (74): Execute, coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+66 more)

### Community 44 - "incidents.ts"
Cohesion: 0.11
Nodes (36): ObservedIncident, ObservedSubject, digest(), details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance() (+28 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled() (+47 more)

### Community 46 - "local-config.ts"
Cohesion: 0.09
Nodes (36): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped() (+28 more)

### Community 47 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (28): actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue(), noImpact (+20 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (57): outboxSummary(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+49 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (70): writerRefused(), writerSuccessor(), hasSource(), proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+62 more)

### Community 50 - "goal-reporting.ts"
Cohesion: 0.12
Nodes (30): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+22 more)

### Community 51 - "features/workflow.ts"
Cohesion: 0.07
Nodes (56): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+48 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): capabilityBlockedReviews(), latestReviews(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), displayFailure(), expectedWait() (+60 more)

### Community 54 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 55 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 56 - "shared.ts"
Cohesion: 0.02
Nodes (179): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), ReleasedBy, actionInventory(), NativeAction (+171 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (63): maintenancePolicies(), captureLearning(), captureMaintenanceStep(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+55 more)

### Community 58 - "MapView.tsx"
Cohesion: 0.05
Nodes (68): TeamView, KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+60 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (83): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), acceptedCompletionResolution() (+75 more)

### Community 61 - "local-history.ts"
Cohesion: 0.13
Nodes (19): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+11 more)

### Community 62 - ".transaction"
Cohesion: 0.11
Nodes (38): featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), helperTelemetry(), DELAYS (+30 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (63): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+55 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (62): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+54 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 66 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (17): currentEnvironmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 67 - "jira-stage.ts"
Cohesion: 0.05
Nodes (74): HISTORY_RULE, waitingStep(), intakeEnumeration(), intakeMembership(), movedHeadNote(), parksInJira(), jiraIntakePrompt(), jiraReadbackPrompt() (+66 more)

### Community 68 - "coordination.ts"
Cohesion: 0.06
Nodes (42): savePickup(), dependencyCompletionKey(), observePrerequisites(), captureDeliveryFailures(), BrainFollowup, Result, repairInPickupLane(), reconcileContinuations() (+34 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (77): withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+69 more)

### Community 70 - "knowledge.ts"
Cohesion: 0.05
Nodes (67): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, knowledgeActivity(), knowledgeActivityPage(), brainMaintenance(), PUBLICATION_EVIDENCE (+59 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (79): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+71 more)

### Community 72 - "marker-correction.ts"
Cohesion: 0.12
Nodes (36): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+28 more)

### Community 73 - "lifecycle/contract.ts"
Cohesion: 0.21
Nodes (12): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+4 more)

### Community 74 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+34 more)

### Community 76 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (51): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+43 more)

### Community 77 - "assignment-poll-interval.ts"
Cohesion: 0.21
Nodes (11): BACKLOG_PROMOTION, quotaLow(), quotaDeferred(), listenerHealth(), IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay() (+3 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): readOnlyHistory(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+41 more)

### Community 79 - "sanitize"
Cohesion: 0.05
Nodes (70): settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), az(), buildUrl(), correlatedBuild() (+62 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.12
Nodes (22): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+14 more)

### Community 81 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 82 - "request.ts"
Cohesion: 0.10
Nodes (53): MISSING_NATIVE_LINK, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), botOf(), matchesRedo(), prefix() (+45 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "outbox.ts"
Cohesion: 0.08
Nodes (38): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item() (+30 more)

### Community 85 - "agents.ts"
Cohesion: 0.05
Nodes (60): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree() (+52 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.13
Nodes (46): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), planningContext(), confirmBrief(), FeaturePlanningBindings, FeaturePlanningConfig (+38 more)

### Community 87 - "verified-ci-retry.ts"
Cohesion: 0.10
Nodes (19): graphifyPath, shaPattern, Attempt, commit, date, files, id, pull (+11 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.08
Nodes (46): TelemetryReport, LiveAnchor, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text() (+38 more)

### Community 89 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.12
Nodes (28): Project, Registry, ticketNumber(), ticketPrefix(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+20 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.08
Nodes (55): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+47 more)

### Community 92 - "unsettledEffects"
Cohesion: 0.13
Nodes (32): BacklogPromotionAction, WriterReads, deliveryRetryDecisions(), coveredAuthority(), deliveryHumanHeld(), compatible(), dependencyEligibility(), DependencyStores (+24 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (14): CaptureRecipient, openSourceCapture(), ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), buildSourcePacket(), prepareSourceEvidence(), artifact (+6 more)

### Community 94 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 95 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 96 - "projectPolicy"
Cohesion: 0.06
Nodes (52): publisherReviewEvidence(), ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait() (+44 more)

### Community 97 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (69): assertConversationReadback(), ConversationResultSchema, Conversations, MessageInput, ReplySchema, consultDeliveryTeam(), DiscussionHelp, Result (+61 more)

### Community 98 - "publisher-target.ts"
Cohesion: 0.25
Nodes (12): inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherTarget(), PublisherTargetNotClean, requireClean(), stalePublisher() (+4 more)

### Community 99 - ".now"
Cohesion: 0.18
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 100 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (34): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+26 more)

### Community 101 - "Offices"
Cohesion: 0.14
Nodes (6): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 102 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.07
Nodes (26): applyConnectionSettings(), closeConnection(), optimizeOnOpen(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+18 more)

### Community 104 - "handsOff"
Cohesion: 0.05
Nodes (117): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+109 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.10
Nodes (35): ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare() (+27 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (33): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+25 more)

### Community 107 - "writer-admission.ts"
Cohesion: 0.13
Nodes (34): pendingCoveredBinding(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+26 more)

### Community 108 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 109 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (46): harperRequests(), indexed(), openHandoff(), dailyCheckpointRoute(), Project, file, project, root (+38 more)

### Community 112 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 113 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (47): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+39 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 117 - "SessionBridge"
Cohesion: 0.15
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 118 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 119 - ".getEffect"
Cohesion: 0.08
Nodes (48): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+40 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.09
Nodes (22): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+14 more)

### Community 122 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 124 - ".emit"
Cohesion: 0.04
Nodes (58): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+50 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (76): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader (+68 more)

### Community 127 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 128 - "committed-map.ts"
Cohesion: 0.47
Nodes (7): BrainGraph, storeKnowledgeSnapshot(), committedKnowledgeMap(), focusedPage(), byAssignment(), knowledgeMap(), KnowledgeMap

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 132 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 133 - "work.ts"
Cohesion: 0.06
Nodes (51): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+43 more)

### Community 134 - "display-check.ts"
Cohesion: 0.09
Nodes (29): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+21 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (34): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+26 more)

### Community 136 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (61): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+53 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, LiveSession, ContextThread (+11 more)

### Community 138 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+18 more)

### Community 140 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+12 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), boardUsd() (+21 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (25): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 147 - "ServiceHealthPanel.tsx"
Cohesion: 0.14
Nodes (19): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+11 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.09
Nodes (38): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+30 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (59): currentOutbox(), vendorRetrospective(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope (+51 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 155 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 157 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.10
Nodes (25): contents, inspectedGraphifyCheckout(), within(), workflow, Original, originalCacheObservation(), attemptTimestamp(), id (+17 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.24
Nodes (13): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "retire-history.ts"
Cohesion: 0.07
Nodes (43): ContinuationIO, nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, OwnershipRead, interruptedImplementation(), assertCandidateIdle() (+35 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-interruption.ts"
Cohesion: 0.18
Nodes (16): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+8 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.04
Nodes (93): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+85 more)

### Community 176 - "cto-conversations.ts"
Cohesion: 0.24
Nodes (10): GoalChangeSchema, pumpCTO(), queueCTOHandoff(), saveGoals(), GoalInput, saveGoal(), queueGoalNotice(), resolveProjectLabel() (+2 more)

### Community 177 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 179 - "GitHubOperations"
Cohesion: 0.36
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 182 - "workKey"
Cohesion: 0.04
Nodes (145): recoverCTOInput(), unsettledFor(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), unreplayableQuotaWriter(), hasOrdinaryLaneWrite(), inspectionOverrides() (+137 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.20
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute

### Community 184 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.05
Nodes (97): positiveProviderId(), assessments(), forLesson(), confirmedBy(), lessonInProject(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, synchronizeMethods() (+89 more)

### Community 192 - "excerpts.ts"
Cohesion: 0.31
Nodes (7): attemptArchive(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 196 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (21): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects() (+13 more)

### Community 197 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 203 - "http/commands.ts"
Cohesion: 0.15
Nodes (23): admitPublisherRecovery(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection (+15 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 207 - "HistoryRefusal"
Cohesion: 0.12
Nodes (39): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+31 more)

### Community 208 - "validation-recheck.ts"
Cohesion: 0.11
Nodes (48): majorBranch(), majorIdentityRefusal(), majorTurn(), approveMerge(), assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge() (+40 more)

### Community 209 - "ref_node_child_process"
Cohesion: 0.11
Nodes (17): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), full(), pathsFromDiff(), selectPaths() (+9 more)

### Community 212 - "ref_node_crypto"
Cohesion: 0.23
Nodes (12): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+4 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "GitHubDelivery"
Cohesion: 0.06
Nodes (46): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), withHarnessWork(), Check (+38 more)

### Community 222 - "release-unpark.ts"
Cohesion: 0.36
Nodes (6): checking, MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.31
Nodes (6): captureSessionContextClone(), SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `github-delivery.ts`, `project-graphql.ts`, `it-specialist.ts`, `discovery-recovery.ts`, `digest`, `process.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `decide-review.ts`, `holdReason`, `offices.ts`, `metadata-recheck-cards.ts`, `authorization.ts`, `reconcileGitHubWrite`, `service-ticks.ts`, `incidents/routes.ts`, `ref_node_fs`, `worker-runtime.ts`, `action-facts.ts`, `.save`, `assignment-poll.ts`, `features.ts`, `resume-arrivals.ts`, `jira-azure/workflow.ts`, `.run`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `write-boundary.ts`, `Execute`, `scheduled-captures.ts`, `accessibility-sources.ts`, `cx`, `admit-improvement.ts`, `goal-reporting.ts`, `features/workflow.ts`, `jira-attempts.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `.transaction`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `resume-after-sign-in.ts`, `jira-stage.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `knowledge.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `run.ts`, `judge-resumes.ts`, `retrospective-subject.ts`, `assignment-poll-interval.ts`, `scheduled-work.ts`, `sanitize`, `request.ts`, `promotion-pr.ts`, `outbox.ts`, `agents.ts`, `features/commands.ts`, `goal-reviews.ts`, `hours-history.ts`, `restart-writer.ts`, `unsettledEffects`, `projectPolicy`, `conversations/conversations.ts`, `.now`, `Offices`, `state-parts.ts`, `handsOff`, `ticket-evidence.ts`, `writer-admission.ts`, `proof-comment.ts`, `failed-native-archive.ts`, `indeterminate`, `SessionBridge`, `unsent-time.ts`, `.getEffect`, `daily-cto.ts`, `.emit`, `observe-github-merges.ts`, `run-accounting.ts`, `read-only-stop.ts`, `scheduler.ts`, `remove-candidate.ts`, `owner-merged-stopped.ts`, `session-bridge.ts`, `push-credentials.ts`, `time-scope.ts`, `cost-ledger.ts`, `JiraIssuePublisher`, `vendor-readback-action.ts`, `recorded-gh-command.ts`, `retire-history.ts`, `marker-interruption.ts`, `route-activation.ts`, `cto-conversations.ts`, `source-review-boundary.ts`, `GitHubOperations`, `workKey`, `history-budget.ts`, `observed.ts`, `controller-runtime.ts`, `http/commands.ts`, `HistoryRefusal`, `validation-recheck.ts`, `ref_node_crypto`, `GitHubDelivery`, `release-unpark.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.02832109874496803 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `github-delivery.ts`, `project-graphql.ts`, `it-specialist.ts`, `scheduler.ts`, `discovery-recovery.ts`, `digest`, `officeTime`, `run-retrospective.ts`, `remove-candidate.ts`, `covered-alert/observe.ts`, `decide-review.ts`, `holdReason`, `owner-merged-stopped.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `readiness/failed-check-diagnosis.ts`, `call-scope.ts`, `authorization.ts`, `reconcileGitHubWrite`, `scan.ts`, `worker-runtime.ts`, `action-facts.ts`, `assignment-poll.ts`, `resume-arrivals.ts`, `jira-azure/workflow.ts`, `original-git.ts`, `observe-prs.ts`, `Execute`, `marker-interruption.ts`, `scheduled-captures.ts`, `goal-reporting.ts`, `stopped-record.ts`, `workKey`, `maintenance/maintenance.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `retrospective-subject.ts`, `assignment-poll-interval.ts`, `scheduled-work.ts`, `HistoryRefusal`, `validation-recheck.ts`, `recovery-read-scope.ts`, `request.ts`, `outbox.ts`, `verified-ci-retry.ts`, `restart-writer.ts`, `unsettledEffects`, `GitHubDelivery`, `release-unpark.ts`, `publisher-target.ts`, `github-check-selection.ts`, `handsOff`, `writer-admission.ts`, `proof-comment.ts`, `github-proof.ts`, `.getEffect`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07053429730206313 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github-delivery.ts`, `project-graphql.ts`, `connectWith`, `digest`, `remove-candidate.ts`, `holdReason`, `call-scope.ts`, `offices.ts`, `session-bridge.ts`, `authorization.ts`, `cost-ledger.ts`, `reconcileGitHubWrite`, `service-ticks.ts`, `incidents/routes.ts`, `JiraIssuePublisher`, `ref_node_fs`, `vendor-readback-action.ts`, `worker-runtime.ts`, `deploy.ts`, `.save`, `recorded-gh-command.ts`, `features.ts`, `.run`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `retire-history.ts`, `route-activation.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `features/workflow.ts`, `GitHubOperations`, `shared.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `observed.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `knowledge.ts`, `pr-observation-graphql.ts`, `controller-runtime.ts`, `http/commands.ts`, `sanitize`, `ref_node_child_process`, `request.ts`, `agents.ts`, `hours-history.ts`, `restart-writer.ts`, `unsettledEffects`, `GitHubDelivery`, `source-scan-archive.ts`, `projectPolicy`, `service-plist.ts`, `ticket-evidence.ts`, `failed-native-archive.ts`, `deploy-command.ts`, `service-health.ts`, `SessionBridge`, `.getEffect`, `.emit`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `it-specialist.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05628635346756152 - nodes in this community are weakly interconnected._