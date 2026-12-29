# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2021 files · ~921,130 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11134 nodes · 53076 edges · 231 communities (220 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1538 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76fbbe27`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- .getEffect
- http/context.ts
- officeTime
- board-preflight.ts
- digest
- ref_zod
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- writer-handoff.ts
- GitHubDelivery
- metered-runner.ts
- security.ts
- metadata-recheck-cards.ts
- DrawerTopic.tsx
- Role
- repair.ts
- project-bindings.ts
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- knowledge.ts
- action-facts.ts
- .save
- review-dependencies.ts
- github.ts
- process.ts
- PeoplePanel.tsx
- ref_node_crypto
- local-config.ts
- engine.ts
- routing.ts
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- service-ticks.ts
- MapView.tsx
- trial-pr-edit.ts
- Execute
- incidents.ts
- scheduled-captures.ts
- offices.ts
- accessibility-sources.ts
- cx
- admit-improvement.ts
- goal-reviews.ts
- features/workflow.ts
- credential-spans.ts
- observation.ts
- workflow-audit/audit.ts
- time-readback.ts
- Store
- maintenance/maintenance.ts
- FeatureWorkspace.tsx
- cms-handoff/capture.ts
- scheduled-captures.ts
- remove-candidate.ts
- enrollment-gate.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- sign-in-unpark.ts
- jira-stage.ts
- coordination.ts
- pr-observation-graphql.ts
- knowledge/routes.ts
- unsettledEffects
- github-readiness.ts
- rate-limit-samples.ts
- run.ts
- judge-resumes.ts
- retrospective-subject.ts
- dependabot-tracker-timeline.ts
- scheduled-work.ts
- provider-observation.ts
- spawn-command.ts
- recovery-read-report.ts
- bot-redo/request.ts
- promotion-pr.ts
- outbox.ts
- qa/assignment.ts
- features/commands.ts
- verified-ci-retry.ts
- TelemetryPanel.tsx
- brain/brain-maintenance.ts
- hours-history.ts
- publisher/verify.ts
- restart-writer.ts
- source-scan-archive.ts
- worker-runtime.ts
- github-check-selection.ts
- projectPolicy
- it-request.ts
- unpublished-candidate.ts
- control-store.ts
- write-boundary.ts
- link-draft-issue.ts
- useOfficePreferences.ts
- state-parts.ts
- assignment-poll.ts
- release-manifest.ts
- ticket-evidence.ts
- identity-runtime.ts
- store/effects.ts
- proof-comment.ts
- snapshot-stores.ts
- failed-native-archive.ts
- indeterminate
- telemetry.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- intent.ts
- time-ledger.ts
- observe-metadata-patch.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- request-contract.ts
- credential-spans.ts
- notifications.ts
- observe-github-merges.ts
- run-accounting.ts
- app-config.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- own-work.ts
- scheduler.ts
- DeploymentFence
- work.ts
- inspect.ts
- readiness/failed-check-diagnosis.ts
- retire-backlogged.ts
- session-context-client.ts
- assignment-prompt.ts
- transport.ts
- owner-merged-stopped.ts
- session-bridge.ts
- stopped-record.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- .transaction
- shared.ts
- time-scope.ts
- session-context-file.ts
- goal-reporting.ts
- accept-retrospective.ts
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- observe-prs.ts
- controller-runtime.ts
- recorded-gh-command.ts
- wait-idle.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- scoped-reads.ts
- call-ledger.ts
- session-context-file.ts
- refresh-issue-state.cjs
- continue-ownership-read.ts
- projects.ts
- session-scope.ts
- recorded-gh-command.ts
- pre-push-boundary.ts
- session-scope.ts
- marker-correction.ts
- features.ts
- vendor-handoff.ts
- office-authors.ts
- .emit
- windowFor
- .pump
- GitHubOperations
- recovery-read-scope.ts
- redact-evidence.ts
- currentAssignment
- history-budget.ts
- interrupted-work-recovery.ts
- scan.ts
- source-review-boundary.ts
- failed-invocation.ts
- reconcile-merges.cjs
- reconcileGitHubWrite
- release-marker-policy.ts
- observed.ts
- cto-collector.ts
- packed-consumer-pnpm.ts
- model-routes.ts
- publisher-target.ts
- resume-control.ts
- cms-source-coverage.ts
- detail-html.cjs
- lifecycle/contract.ts
- retire-history.ts
- dates.cjs
- ControlStore
- http/commands.ts
- linked-pr.ts
- retired-links.cjs
- launch-profile.ts
- covered-alert/observe.ts
- validation-recheck.ts
- unit-test-scope.mjs
- compare-handoffs.ts
- .read
- command-registry.ts
- validate_pr_body.cjs
- extract-worker.mjs
- merge-notice-evidence.ts
- directory-connection.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- MergeNoticeEvidence
- JiraWorklogTransport
- validate-stage.ts
- office-qa-handoff.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 793 edges
2. `TicketJob` - 482 edges
3. `digest()` - 428 edges
4. `GitHubDelivery` - 264 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 200 edges
8. `workKey()` - 172 edges
9. `StageResult` - 161 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/scheduling/requests.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (231 total, 11 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.02
Nodes (280): currentBoundWorker(), unsettledFor(), recoverCompletedQuota(), scratchInstructions(), removeAdoptedClone(), verifySuccessorRun(), verifySuccessorTag(), Fetch (+272 more)

### Community 1 - ".getEffect"
Cohesion: 0.07
Nodes (91): recheckBasePreflight(), activeRetry(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane() (+83 more)

### Community 2 - "http/context.ts"
Cohesion: 0.16
Nodes (8): ITSpecialist, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (132): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+124 more)

### Community 4 - "board-preflight.ts"
Cohesion: 0.11
Nodes (48): hasOrdinaryLaneWrite(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+40 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (167): retryRead(), runHarnessStage(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+159 more)

### Community 6 - "ref_zod"
Cohesion: 0.07
Nodes (32): file, run, runs, safeComparison(), sha, time, commit, comparison (+24 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (102): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+94 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (104): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+96 more)

### Community 9 - "agents.ts"
Cohesion: 0.04
Nodes (61): SlackResultSchema, SlackVerificationSchema, HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), carriedNotRepeated(), changeScopeNote() (+53 more)

### Community 10 - "writer-handoff.ts"
Cohesion: 0.06
Nodes (83): pendingQuotaBaseRecovery(), reviewedImplementer(), RefusalPickupParkFailure, byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, storeReviewBytes() (+75 more)

### Community 11 - "GitHubDelivery"
Cohesion: 0.03
Nodes (145): GitHubDelivery, partialLocalCleanupCandidate(), continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof() (+137 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.10
Nodes (38): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+30 more)

### Community 13 - "security.ts"
Cohesion: 0.05
Nodes (57): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+49 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.10
Nodes (63): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+55 more)

### Community 15 - "DrawerTopic.tsx"
Cohesion: 0.18
Nodes (21): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry, drawerPageState() (+13 more)

### Community 16 - "Role"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 17 - "repair.ts"
Cohesion: 0.08
Nodes (57): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+49 more)

### Community 18 - "project-bindings.ts"
Cohesion: 0.09
Nodes (38): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+30 more)

### Community 19 - "display-check.ts"
Cohesion: 0.05
Nodes (77): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+69 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (61): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+53 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.06
Nodes (55): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage (+47 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (50): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+42 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (77): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, FeatureConversation(), LinkedFeatures(), QuestionRound(), EmployeeJournal() (+69 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (65): assignableUsers(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential (+57 more)

### Community 25 - "deploy.ts"
Cohesion: 0.06
Nodes (89): Body, DeploymentFenceState, fenceTokenDigest(), pinnedController(), controllerStartFailure(), abandon(), advance(), controllerOf() (+81 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.04
Nodes (121): knowledgeActivity(), assessments(), forLesson(), assignmentKnowledge(), attemptedFiling(), AssignmentHints, assignmentQuery(), common (+113 more)

### Community 27 - "action-facts.ts"
Cohesion: 0.20
Nodes (13): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+5 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (43): IntakeView, authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+35 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (60): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), approvedReview() (+52 more)

### Community 30 - "github.ts"
Cohesion: 0.10
Nodes (25): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, closingDirectives(), restPR() (+17 more)

### Community 31 - "process.ts"
Cohesion: 0.05
Nodes (45): GitHubFeaturePublisher, JiraFeaturePublisher, PublicationReceipt, boundGitHubRunner(), credentialOptions(), Assign, Board, Content (+37 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.11
Nodes (66): canonical(), expectedWait(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+58 more)

### Community 34 - "local-config.ts"
Cohesion: 0.09
Nodes (42): AlertContext, assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), intakeJql(), projectListScope(), goalEvidencePath(), AlertAssessor (+34 more)

### Community 35 - "engine.ts"
Cohesion: 0.06
Nodes (25): noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+17 more)

### Community 36 - "routing.ts"
Cohesion: 0.09
Nodes (30): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+22 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 38 - "original-git.ts"
Cohesion: 0.11
Nodes (42): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+34 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.11
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 40 - "service-ticks.ts"
Cohesion: 0.08
Nodes (40): sourceVersions(), invalidateDismissals(), eventId(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen() (+32 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.05
Nodes (62): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+54 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (70): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+62 more)

### Community 43 - "Execute"
Cohesion: 0.04
Nodes (101): Execute, readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+93 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (53): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), StopFacts, digest() (+45 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+47 more)

### Community 46 - "offices.ts"
Cohesion: 0.08
Nodes (20): ConversationRetry, reconcileConversation(), projectSlackDeliveries(), QuestionNotifications, GitHubCalls, connectInitiative(), employeeDecisionCount(), leadershipContext() (+12 more)

### Community 47 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (35): original(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+27 more)

### Community 48 - "cx"
Cohesion: 0.08
Nodes (62): outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+54 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (67): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+59 more)

### Community 50 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 51 - "features/workflow.ts"
Cohesion: 0.05
Nodes (69): approveFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+61 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "observation.ts"
Cohesion: 0.13
Nodes (32): boundedEvidence(), FailedMailCheck, MailCheckOutcome, normalizeCause(), IncidentCollector, ProjectObservation, OfficeObservation, COLLECTORS (+24 more)

### Community 54 - "workflow-audit/audit.ts"
Cohesion: 0.14
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 55 - "time-readback.ts"
Cohesion: 0.13
Nodes (21): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+13 more)

### Community 56 - "Store"
Cohesion: 0.02
Nodes (256): recoverCTOInput(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), outputs, read() (+248 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (33): qualify(), ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions() (+25 more)

### Community 58 - "FeatureWorkspace.tsx"
Cohesion: 0.07
Nodes (48): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+40 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (89): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+81 more)

### Community 61 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (35): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+27 more)

### Community 62 - "enrollment-gate.ts"
Cohesion: 0.30
Nodes (17): compatible(), issueKey(), validatePrerequisites(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight() (+9 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (53): BaselineClaim, readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+45 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (83): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+75 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.10
Nodes (40): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+32 more)

### Community 66 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (47): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA() (+39 more)

### Community 67 - "jira-stage.ts"
Cohesion: 0.05
Nodes (61): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), address (+53 more)

### Community 68 - "coordination.ts"
Cohesion: 0.04
Nodes (94): MergeNotifications, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+86 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 70 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (34): knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage, hash (+26 more)

### Community 71 - "unsettledEffects"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+56 more)

### Community 72 - "github-readiness.ts"
Cohesion: 0.13
Nodes (37): publishedClosingIssues(), MISSING_NATIVE_LINK, retirable(), observeFailedMergeChecks(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict() (+29 more)

### Community 73 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (15): bindGitHubRunner(), Runner, AppPrincipals, AppReadiness, serviceAppPrincipals, serviceIdentity, AuthenticationCounters, iso() (+7 more)

### Community 74 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+35 more)

### Community 76 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (51): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+43 more)

### Community 77 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (41): readOnlyHistory(), gateRegisteredDelivery(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+33 more)

### Community 79 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), observeDeliveryMethods(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.10
Nodes (27): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+19 more)

### Community 81 - "recovery-read-report.ts"
Cohesion: 0.16
Nodes (19): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+11 more)

### Community 82 - "bot-redo/request.ts"
Cohesion: 0.10
Nodes (44): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), matchesRedo(), RedoPayload (+36 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 84 - "outbox.ts"
Cohesion: 0.06
Nodes (71): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+63 more)

### Community 85 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.12
Nodes (54): commandFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), reserveReplacement() (+46 more)

### Community 87 - "verified-ci-retry.ts"
Cohesion: 0.10
Nodes (19): graphifyPath, shaPattern, Attempt, commit, date, files, id, pull (+11 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (44): args, build, buildDisplay, confirmed, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar() (+36 more)

### Community 89 - "brain/brain-maintenance.ts"
Cohesion: 0.13
Nodes (19): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+11 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): OPERATOR_LOGIN, Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt (+14 more)

### Community 91 - "publisher/verify.ts"
Cohesion: 0.06
Nodes (86): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+78 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.13
Nodes (31): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+23 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 94 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (28): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), prepareExposure(), assertBriefingScope(), taskBriefing(), ModelRoute, labels, toolActivity() (+20 more)

### Community 95 - "github-check-selection.ts"
Cohesion: 0.12
Nodes (35): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+27 more)

### Community 96 - "projectPolicy"
Cohesion: 0.07
Nodes (49): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, publisherReviewEvidence(), ReviewStart, covered() (+41 more)

### Community 97 - "it-request.ts"
Cohesion: 0.17
Nodes (33): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), ConversationState, isEllisReplyInThread() (+25 more)

### Community 98 - "unpublished-candidate.ts"
Cohesion: 0.16
Nodes (16): readQuotaCandidate(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute, keptWork() (+8 more)

### Community 99 - "control-store.ts"
Cohesion: 0.15
Nodes (10): Briefing, saveReviewBriefing(), checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache() (+2 more)

### Community 100 - "write-boundary.ts"
Cohesion: 0.12
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+17 more)

### Community 101 - "link-draft-issue.ts"
Cohesion: 0.29
Nodes (10): CARD_READ_ARGS, savedBoardUpdate(), validCardRead(), assertDraftClaimHistory(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding(), omissionId() (+2 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (122): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+114 more)

### Community 105 - "release-manifest.ts"
Cohesion: 0.11
Nodes (33): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+25 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+20 more)

### Community 107 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (22): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), bound (+14 more)

### Community 108 - "store/effects.ts"
Cohesion: 0.13
Nodes (19): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+11 more)

### Community 109 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (47): project, [projectId, jobId, ...extra], [id, job, ...extra], project, withWriteCredential(), file, project, root (+39 more)

### Community 112 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 113 - "telemetry.ts"
Cohesion: 0.08
Nodes (32): CodexRollout, summary(), CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF (+24 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.15
Nodes (23): CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), deployCommand(), DeployCommandOptions, report() (+15 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 116 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 117 - "intent.ts"
Cohesion: 0.18
Nodes (14): savedImplementation(), ContinuationIO, continueImplementation(), nativeIO, assertOwnership(), decideImplementation(), ImplementationDecision, implementationPreview() (+6 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified() (+7 more)

### Community 119 - "observe-metadata-patch.ts"
Cohesion: 0.17
Nodes (22): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch() (+14 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.16
Nodes (14): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+6 more)

### Community 122 - "request-contract.ts"
Cohesion: 0.21
Nodes (12): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+4 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 124 - "notifications.ts"
Cohesion: 0.17
Nodes (17): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+9 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.07
Nodes (49): helperTelemetry(), dispatchExposure(), BoundedRead, done(), readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader (+41 more)

### Community 127 - "app-config.ts"
Cohesion: 0.11
Nodes (28): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+20 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "own-work.ts"
Cohesion: 0.12
Nodes (24): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+16 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.06
Nodes (42): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+34 more)

### Community 132 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 133 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, NO_RECORD, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+13 more)

### Community 134 - "inspect.ts"
Cohesion: 0.21
Nodes (14): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+6 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+21 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.06
Nodes (67): requeueSpentPreflight(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), recordCandidateCleanup(), cleanupDeliveryScratch() (+59 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, InventoryScan, ContextThread (+16 more)

### Community 138 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 139 - "transport.ts"
Cohesion: 0.13
Nodes (18): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, file, hash (+10 more)

### Community 140 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 142 - "stopped-record.ts"
Cohesion: 0.14
Nodes (24): LANES, failed(), handedBack(), includes(), INTERRUPTED_RECEIPT, issue(), jobWriteUnconfirmed(), lastRun() (+16 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+21 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - ".transaction"
Cohesion: 0.25
Nodes (11): observeHelperGroups(), stopHelperGroups(), stopReview(), reconcileStoppingClaims(), releases, retainStoppingClaim(), identity(), Json (+3 more)

### Community 147 - "shared.ts"
Cohesion: 0.06
Nodes (52): OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), assignmentDiagnostics(), ITContext (+44 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "goal-reporting.ts"
Cohesion: 0.15
Nodes (21): githubPRDescription(), answersGoalEvidenceRequest(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore, GOAL_EVIDENCE_LIMITS (+13 more)

### Community 151 - "accept-retrospective.ts"
Cohesion: 0.13
Nodes (22): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+14 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (25): [cmd,...rawArgs], AppTrialCommandIO, BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row() (+17 more)

### Community 154 - "observe-prs.ts"
Cohesion: 0.20
Nodes (20): retireBotClosedPRs(), resumeProviderReviews(), observe(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+12 more)

### Community 155 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (15): StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option(), realMachine() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.15
Nodes (14): id, job, pageSchema, repository, RunBinding, runSchema, sha, step (+6 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 161 - "plans.cjs"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 162 - "scoped-reads.ts"
Cohesion: 0.13
Nodes (22): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+14 more)

### Community 163 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 166 - "continue-ownership-read.ts"
Cohesion: 0.19
Nodes (17): itChatPrompt(), OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+9 more)

### Community 167 - "projects.ts"
Cohesion: 0.09
Nodes (33): alertScanHealth(), assertQuestionVisibility(), implementationContinuationRoute(), intakeLocation(), goalHistory(), DATA, LEGACY_JIRA_CONNECTION, apiRoute() (+25 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction.ts"
Cohesion: 0.08
Nodes (53): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+45 more)

### Community 173 - "features.ts"
Cohesion: 0.12
Nodes (22): FeaturePlanningConfig, normalizeRound(), FeatureApproval, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+14 more)

### Community 174 - "vendor-handoff.ts"
Cohesion: 0.17
Nodes (16): closingPull(), assignProducedIssue(), ProducedIssue, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), candidateOwner() (+8 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.11
Nodes (42): RouteEntry, prEditProofRefusal(), admitBound(), githubIdentity(), appSelected(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+34 more)

### Community 176 - ".emit"
Cohesion: 0.04
Nodes (65): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+57 more)

### Community 177 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 178 - ".pump"
Cohesion: 0.18
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 179 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 180 - "recovery-read-scope.ts"
Cohesion: 0.28
Nodes (19): gitHubSourcePinned(), beginRecoveryReadList(), beginRecoveryReadVisit(), current(), finishRecoveryReadPoll(), inScope(), invalidate(), loss() (+11 more)

### Community 181 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (17): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+9 more)

### Community 182 - "currentAssignment"
Cohesion: 0.04
Nodes (137): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+129 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.08
Nodes (38): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+30 more)

### Community 184 - "interrupted-work-recovery.ts"
Cohesion: 0.20
Nodes (12): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeAuthorized(), goalNoticeNeverDispatched(), sendGoalNotice(), maintenanceNoticeAuthorized() (+4 more)

### Community 185 - "scan.ts"
Cohesion: 0.19
Nodes (17): Checks, ChecksForHead, labels, Observation, terminal, alternatingIndex(), cursor(), walk() (+9 more)

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 187 - "failed-invocation.ts"
Cohesion: 0.16
Nodes (11): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, captureDeliveryFailures(), steps, CapturedFailure, captureGitHubFailures() (+3 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 189 - "reconcileGitHubWrite"
Cohesion: 0.24
Nodes (14): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), officeMergeProvenance(), reconcileMergeScannerRetry(), Retry (+6 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.06
Nodes (72): commit(), positiveProviderId(), workflowComparison(), lessonInProject(), mirrorOfficeKnowledge(), OfficeKnowledgeStore, synchronizeMethods(), unsaved (+64 more)

### Community 192 - "cto-collector.ts"
Cohesion: 0.24
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 194 - "model-routes.ts"
Cohesion: 0.19
Nodes (13): CODEX_DEFAULTS, CODEX_EFFORTS, qaPolicyRoute(), resolveModelRoute(), validModelSetting(), claudeArguments(), claudeDiscussionArguments(), DEVELOPER_EFFORT (+5 more)

### Community 195 - "publisher-target.ts"
Cohesion: 0.24
Nodes (13): outstandingBodyEdit(), inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherTarget(), PublisherTargetNotClean, requireClean() (+5 more)

### Community 196 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 197 - "cms-source-coverage.ts"
Cohesion: 0.26
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, CmsSourceCoverageMode (+4 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 200 - "retire-history.ts"
Cohesion: 0.23
Nodes (11): readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory() (+3 more)

### Community 201 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 203 - "http/commands.ts"
Cohesion: 0.08
Nodes (40): configureNotices(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+32 more)

### Community 204 - "linked-pr.ts"
Cohesion: 0.33
Nodes (9): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), RecoveryReadPurpose, RecoveryReadBinding (+1 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "launch-profile.ts"
Cohesion: 0.32
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 207 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (55): OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+47 more)

### Community 208 - "validation-recheck.ts"
Cohesion: 0.11
Nodes (44): majorBranch(), majorIdentityRefusal(), majorTurn(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords() (+36 more)

### Community 209 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 210 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 212 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 216 - "directory-connection.ts"
Cohesion: 0.38
Nodes (3): DirectoryConnection, withSlackDirectory(), directoryFailure()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "validate-stage.ts"
Cohesion: 0.25
Nodes (10): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+2 more)

### Community 222 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `TicketJob`, `.getEffect`, `board-preflight.ts`, `digest`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `writer-handoff.ts`, `GitHubDelivery`, `security.ts`, `metadata-recheck-cards.ts`, `Role`, `project-bindings.ts`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `knowledge.ts`, `action-facts.ts`, `.save`, `github.ts`, `process.ts`, `ref_node_crypto`, `engine.ts`, `routing.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `service-ticks.ts`, `trial-pr-edit.ts`, `Execute`, `scheduled-captures.ts`, `offices.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `goal-reviews.ts`, `features/workflow.ts`, `time-readback.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `remove-candidate.ts`, `enrollment-gate.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `sign-in-unpark.ts`, `jira-stage.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `knowledge/routes.ts`, `unsettledEffects`, `github-readiness.ts`, `run.ts`, `judge-resumes.ts`, `retrospective-subject.ts`, `dependabot-tracker-timeline.ts`, `scheduled-work.ts`, `provider-observation.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `outbox.ts`, `features/commands.ts`, `brain/brain-maintenance.ts`, `hours-history.ts`, `publisher/verify.ts`, `restart-writer.ts`, `worker-runtime.ts`, `projectPolicy`, `it-request.ts`, `unpublished-candidate.ts`, `control-store.ts`, `write-boundary.ts`, `link-draft-issue.ts`, `state-parts.ts`, `assignment-poll.ts`, `ticket-evidence.ts`, `identity-runtime.ts`, `store/effects.ts`, `proof-comment.ts`, `failed-native-archive.ts`, `indeterminate`, `telemetry.ts`, `intent.ts`, `time-ledger.ts`, `observe-metadata-patch.ts`, `request-contract.ts`, `notifications.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `app-config.ts`, `own-work.ts`, `scheduler.ts`, `inspect.ts`, `retire-backlogged.ts`, `assignment-prompt.ts`, `owner-merged-stopped.ts`, `session-bridge.ts`, `stopped-record.ts`, `time-scope.ts`, `cost-ledger.ts`, `.transaction`, `shared.ts`, `goal-reporting.ts`, `accept-retrospective.ts`, `pre-tool-vendor-readback.ts`, `controller-runtime.ts`, `recorded-gh-command.ts`, `scoped-reads.ts`, `continue-ownership-read.ts`, `projects.ts`, `marker-correction.ts`, `vendor-handoff.ts`, `office-authors.ts`, `.emit`, `GitHubOperations`, `currentAssignment`, `history-budget.ts`, `interrupted-work-recovery.ts`, `source-review-boundary.ts`, `reconcileGitHubWrite`, `observed.ts`, `resume-control.ts`, `retire-history.ts`, `http/commands.ts`, `covered-alert/observe.ts`, `validation-recheck.ts`, `.read`, `directory-connection.ts`, `validate-stage.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.021368402248148302 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `.getEffect`, `officeTime`, `board-preflight.ts`, `digest`, `ref_zod`, `run-retrospective.ts`, `retire-backlogged.ts`, `resume-arrivals.ts`, `writer-handoff.ts`, `GitHubDelivery`, `owner-merged-stopped.ts`, `readiness/failed-check-diagnosis.ts`, `metadata-recheck-cards.ts`, `inspect.ts`, `Role`, `agents.ts`, `shared.ts`, `App.tsx`, `observe-prs.ts`, `ref_node_crypto`, `routing.ts`, `original-git.ts`, `Execute`, `marker-correction.ts`, `observation.ts`, `currentAssignment`, `Store`, `interrupted-work-recovery.ts`, `scan.ts`, `failed-invocation.ts`, `remove-candidate.ts`, `reconcileGitHubWrite`, `enrollment-gate.ts`, `ticket-stage-runner.ts`, `cto-collector.ts`, `sign-in-unpark.ts`, `publisher-target.ts`, `coordination.ts`, `unsettledEffects`, `github-readiness.ts`, `linked-pr.ts`, `retrospective-subject.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `validation-recheck.ts`, `bot-redo/request.ts`, `.read`, `outbox.ts`, `merge-notice-evidence.ts`, `verified-ci-retry.ts`, `publisher/verify.ts`, `restart-writer.ts`, `validate-stage.ts`, `worker-runtime.ts`, `github-check-selection.ts`, `unpublished-candidate.ts`, `link-draft-issue.ts`, `assignment-poll.ts`, `proof-comment.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.06526984126984127 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `TicketJob`, `.getEffect`, `scheduler.ts`, `digest`, `ref_zod`, `retire-backlogged.ts`, `agents.ts`, `GitHubDelivery`, `security.ts`, `session-bridge.ts`, `Role`, `cost-ledger.ts`, `project-bindings.ts`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `pre-tool-vendor-readback.ts`, `knowledge.ts`, `controller-runtime.ts`, `.save`, `deploy.ts`, `github.ts`, `recorded-gh-command.ts`, `engine.ts`, `routing.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `continue-ownership-read.ts`, `projects.ts`, `service-ticks.ts`, `Execute`, `marker-correction.ts`, `vendor-handoff.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `features/workflow.ts`, `GitHubOperations`, `time-readback.ts`, `Store`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `remove-candidate.ts`, `observed.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `jira-stage.ts`, `coordination.ts`, `resume-control.ts`, `knowledge/routes.ts`, `unsettledEffects`, `github-readiness.ts`, `retire-history.ts`, `http/commands.ts`, `provider-observation.ts`, `bot-redo/request.ts`, `command-registry.ts`, `directory-connection.ts`, `brain/brain-maintenance.ts`, `hours-history.ts`, `publisher/verify.ts`, `validate-stage.ts`, `source-scan-archive.ts`, `worker-runtime.ts`, `projectPolicy`, `unpublished-candidate.ts`, `link-draft-issue.ts`, `release-manifest.ts`, `ticket-evidence.ts`, `identity-runtime.ts`, `failed-native-archive.ts`, `deploy-command.ts`, `service-health.ts`, `time-ledger.ts`, `notifications.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05379310344827586 - nodes in this community are weakly interconnected._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1076388888888889 - nodes in this community are weakly interconnected._