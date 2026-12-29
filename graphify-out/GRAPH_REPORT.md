# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2017 files · ~916,878 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11101 nodes · 52776 edges · 218 communities (210 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1529 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5bf2b7f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- shared.ts
- it-specialist.ts
- officeTime
- artifact
- metadata-admission.ts
- ref_zod
- run-retrospective.ts
- resume-arrivals.ts
- prewriter.ts
- writer-handoff.ts
- ownedPath
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- Inspector.tsx
- authorization.ts
- scan.ts
- OfficeProject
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
- assignment-poll.ts
- features.ts
- Role
- ref_node_crypto
- project-binding-blocks.ts
- jira-azure/workflow.ts
- worker-runtime.ts
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- closeout-recovery.ts
- MapView.tsx
- trial-pr-edit.ts
- tracking-issue.ts
- subjectKey
- scheduled-captures.ts
- local-config.ts
- accessibility-sources.ts
- cx
- admit-improvement.ts
- goal-reviews.ts
- process.ts
- credential-spans.ts
- stopped-record.ts
- workflow-audit/audit.ts
- jira-attempts.ts
- digest
- maintenance/maintenance.ts
- Library.tsx
- cms-handoff/capture.ts
- scheduled-captures.ts
- remove-candidate.ts
- config.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- resume-after-sign-in.ts
- agents.ts
- coordination.ts
- pr-observation-graphql.ts
- weekly-rollup.ts
- delivery-retry.ts
- marker-correction.ts
- quota-governor.ts
- investigations/ledger.ts
- incidents.ts
- retrospective-subject.ts
- dependabot-tracker-progress.ts
- scheduled-work.ts
- provider-observation.ts
- spawn-command.ts
- recovery-read-scope.ts
- assertDeliveryMayMutate
- promotion-pr.ts
- outbox.ts
- stage-result-schema.ts
- features/commands.ts
- retry-publication.ts
- TelemetryPanel.tsx
- brain/brain-maintenance.ts
- hours-history.ts
- expired-refusal.ts
- restart-writer.ts
- source-scan-archive.ts
- common.cjs
- officeTime
- cms-handoff/ledger.ts
- it-request.ts
- repairFreeze
- Store
- write-boundary.ts
- link-draft-issue.ts
- preferences-store.ts
- state-parts.ts
- linked-pickup.ts
- deploy-plan.ts
- ticket-evidence.ts
- identity-runtime.ts
- features/publication.ts
- proof-comment.ts
- snapshot-stores.ts
- readBoundedBytesNoFollowSync
- indeterminate
- hasUncertainEffects
- command
- ref_node_child_process
- service-health.ts
- copy.ts
- unsent-time.ts
- store/effects.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- owned-artifact.ts
- security.ts
- notifications.ts
- observe-github-merges.ts
- run-accounting.ts
- close-office-improvement.ts
- RecoveryReadEvidence
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- DeploymentFence
- work.ts
- inspect.ts
- readiness/failed-check-diagnosis.ts
- covered-alert/observe.ts
- session-context-client.ts
- cms-handoff/selection.ts
- workflow-log/capture.ts
- workKey
- session-bridge.ts
- push-credentials.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- .transaction
- ServiceHealthPanel.tsx
- time-scope.ts
- session-context-file.ts
- quota-writer-attribution.ts
- JiraIssuePublisher
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- on-merge-sync.cjs
- move-aside.ts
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
- marker-correction-task.ts
- normalize-question.ts
- source-comparison-packet.ts
- route-activation.ts
- sanitize
- windowFor
- lesson-issue-ready.ts
- GitHubOperations
- claude-session-context.ts
- conflict-refresh-budget.ts
- stale-base-update.ts
- history-budget.ts
- project-settings-summary.ts
- scan
- reuse-quality.mjs
- delivery-ownership.ts
- reconcile-merges.cjs
- scheduled
- release-marker-policy.ts
- offices.ts
- transport.ts
- packed-consumer-pnpm.ts
- server/cli.ts
- detail-html.cjs
- .emit
- retired-links.cjs
- session-coverage.ts
- HistoryRefusal
- dependency-bots/adopt.ts
- unit-test-scope.mjs
- evidence-artifacts.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- extract-worker.mjs
- ref_node_child_process
- TicketJob
- sign-in-unpark.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 790 edges
2. `TicketJob` - 479 edges
3. `digest()` - 420 edges
4. `GitHubDelivery` - 261 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 195 edges
8. `workKey()` - 170 edges
9. `StageResult` - 160 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (218 total, 8 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.02
Nodes (238): BasePreflightBoardRetry, currentBoundWorker(), CheckoutMismatch, removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+230 more)

### Community 1 - "shared.ts"
Cohesion: 0.04
Nodes (207): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+199 more)

### Community 2 - "it-specialist.ts"
Cohesion: 0.13
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist (+11 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (97): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, Outbox(), slackMessageStatus(), SlackDeliveryCard(), FeatureConversation() (+89 more)

### Community 4 - "artifact"
Cohesion: 0.07
Nodes (78): savedActivationFailure(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft() (+70 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (143): retryRead(), runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+135 more)

### Community 6 - "ref_zod"
Cohesion: 0.11
Nodes (22): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+14 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (98): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+90 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (101): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, TicketProgress, WorkFailure (+93 more)

### Community 9 - "prewriter.ts"
Cohesion: 0.21
Nodes (20): [id, job, ...extra], project, matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers() (+12 more)

### Community 10 - "writer-handoff.ts"
Cohesion: 0.05
Nodes (100): pendingQuotaBaseRecovery(), reviewedImplementer(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem(), storeReviewBytes() (+92 more)

### Community 11 - "ownedPath"
Cohesion: 0.05
Nodes (83): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+75 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.08
Nodes (45): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+37 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (57): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+49 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (80): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+72 more)

### Community 15 - "Inspector.tsx"
Cohesion: 0.18
Nodes (21): SendMessage, DrawerHeading(), DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry, drawerPageState(), DrawerPath (+13 more)

### Community 16 - "authorization.ts"
Cohesion: 0.08
Nodes (70): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+62 more)

### Community 17 - "scan.ts"
Cohesion: 0.07
Nodes (65): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+57 more)

### Community 18 - "OfficeProject"
Cohesion: 0.07
Nodes (46): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+38 more)

### Community 19 - "display-check.ts"
Cohesion: 0.07
Nodes (65): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+57 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (49): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+41 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.09
Nodes (25): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+17 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (60): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+52 more)

### Community 23 - "index.tsx"
Cohesion: 0.06
Nodes (83): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+75 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (70): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+62 more)

### Community 25 - "deploy.ts"
Cohesion: 0.05
Nodes (88): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), option(), realMachine() (+80 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.05
Nodes (89): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+81 more)

### Community 27 - "action-facts.ts"
Cohesion: 0.21
Nodes (12): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+4 more)

### Community 28 - ".save"
Cohesion: 0.05
Nodes (73): assignmentKnowledge(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+65 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (63): ActiveRelease, readActiveRelease(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+55 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (43): promotionEffects(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, SettleInputs, settleStoppedReviews() (+35 more)

### Community 31 - "features.ts"
Cohesion: 0.06
Nodes (52): GitHubFeaturePublisher, PublicationReceipt, changeDigest(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+44 more)

### Community 32 - "Role"
Cohesion: 0.06
Nodes (60): label(), personaContext(), Contribution, employeeDecision(), Experience, Inquiry, Limits, Mode (+52 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.07
Nodes (87): canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactEvidence(), admitRepairWaits(), COVERING, expiryEvent() (+79 more)

### Community 34 - "project-binding-blocks.ts"
Cohesion: 0.13
Nodes (25): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema (+17 more)

### Community 35 - "jira-azure/workflow.ts"
Cohesion: 0.06
Nodes (28): HISTORICAL_ASSIGNEE, noQuotaHold, ResumeProject, AzureMonitor, applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+20 more)

### Community 36 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (86): candidateWorkspaceEnvironment(), ReviewCompletion, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+78 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+59 more)

### Community 38 - "original-git.ts"
Cohesion: 0.12
Nodes (40): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+32 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.08
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 40 - "closeout-recovery.ts"
Cohesion: 0.08
Nodes (51): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+43 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeNode, BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+55 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.08
Nodes (69): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket (+61 more)

### Community 43 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (56): readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), ensurePickupCard() (+48 more)

### Community 44 - "subjectKey"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), IncidentChange, mailboxFreeze() (+40 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), bindFeature(), enrolled(), assessmentSignal() (+49 more)

### Community 46 - "local-config.ts"
Cohesion: 0.25
Nodes (15): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+7 more)

### Community 47 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (45): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+37 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (67): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+59 more)

### Community 49 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (88): discoveredAuthor(), writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+80 more)

### Community 50 - "goal-reviews.ts"
Cohesion: 0.09
Nodes (35): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+27 more)

### Community 51 - "process.ts"
Cohesion: 0.06
Nodes (64): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+56 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint(), normalizeCause() (+45 more)

### Community 54 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 55 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 56 - "digest"
Cohesion: 0.04
Nodes (106): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), recoverCompletedQuota(), DeliveryAuthorityInput (+98 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (40): qualify(), captureMaintenanceStep(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, canonicalObservationTime(), cmsSourceCoverageView() (+32 more)

### Community 58 - "Library.tsx"
Cohesion: 0.08
Nodes (42): ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup(), BrainWorkspace() (+34 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (53): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+45 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 61 - "remove-candidate.ts"
Cohesion: 0.09
Nodes (35): initialManualStart(), recordCandidateCleanup(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+27 more)

### Community 62 - "config.ts"
Cohesion: 0.16
Nodes (29): discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), planningContext(), classifyFeatureFailure(), automaticEnabled() (+21 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (65): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), verifyResponse(), readRetainedSource(), IssueEvidence (+57 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (66): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+58 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.08
Nodes (43): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+35 more)

### Community 66 - "resume-after-sign-in.ts"
Cohesion: 0.10
Nodes (30): readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), confirmSetupStopCap() (+22 more)

### Community 67 - "agents.ts"
Cohesion: 0.04
Nodes (84): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+76 more)

### Community 68 - "coordination.ts"
Cohesion: 0.05
Nodes (62): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+54 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (63): withGitHubOperation(), responseBody(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription() (+55 more)

### Community 70 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), storeKnowledgeSnapshot(), expireLearningPackets() (+30 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (45): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+37 more)

### Community 72 - "marker-correction.ts"
Cohesion: 0.14
Nodes (31): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+23 more)

### Community 73 - "quota-governor.ts"
Cohesion: 0.09
Nodes (21): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, WriteCredential, SelectedWriter, credentialOptions() (+13 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (63): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+55 more)

### Community 75 - "incidents.ts"
Cohesion: 0.05
Nodes (62): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+54 more)

### Community 76 - "retrospective-subject.ts"
Cohesion: 0.05
Nodes (63): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), knowledgeChatPrompt(), KnowledgeContext (+55 more)

### Community 77 - "dependabot-tracker-progress.ts"
Cohesion: 0.09
Nodes (34): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), knownDependabotTracker(), dependabotTrackerEffects() (+26 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (43): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+35 more)

### Community 79 - "provider-observation.ts"
Cohesion: 0.13
Nodes (27): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+19 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+27 more)

### Community 81 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (47): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned() (+39 more)

### Community 82 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (106): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), assertDeliveryMayMutate(), majorBranch(), MISSING_NATIVE_LINK (+98 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "outbox.ts"
Cohesion: 0.07
Nodes (54): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+46 more)

### Community 85 - "stage-result-schema.ts"
Cohesion: 0.06
Nodes (48): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+40 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.16
Nodes (40): commandFeature(), reviewQuestions(), automaticIntakeWait(), stageBudget(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait() (+32 more)

### Community 87 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (33): AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+25 more)

### Community 89 - "brain/brain-maintenance.ts"
Cohesion: 0.09
Nodes (27): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+19 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.09
Nodes (36): Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection() (+28 more)

### Community 91 - "expired-refusal.ts"
Cohesion: 0.17
Nodes (24): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+16 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.09
Nodes (34): ATTEMPT_DELAYS_MS, nextAttemptAt(), deliveryRetryDecisions(), unreplayableQuotaWriter(), writerRestartInstruction(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart() (+26 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 94 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 95 - "officeTime"
Cohesion: 0.08
Nodes (69): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+61 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (27): CmsCaptureRefusal, proofStage(), verifyCmsCapture(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding() (+19 more)

### Community 97 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 98 - "repairFreeze"
Cohesion: 0.13
Nodes (29): currentOutbox(), vendorReadbackConversationHistory(), restartStoppedWriters(), unchangedSinceAccepted(), Execute, keptWork(), Read, refObject() (+21 more)

### Community 99 - "Store"
Cohesion: 0.03
Nodes (63): file, folder, logs, root, ConversationRetry, reconcileConversation(), inheritedOverrides, inspectionOverrides() (+55 more)

### Community 100 - "write-boundary.ts"
Cohesion: 0.10
Nodes (30): assignableUsers(), saveHumanAssignee(), AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+22 more)

### Community 101 - "link-draft-issue.ts"
Cohesion: 0.12
Nodes (29): harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict, boardRecoveryDraft(), savedPublication(), CARD_READ_ARGS (+21 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (72): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+64 more)

### Community 105 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (50): runningRevision(), runningRevision(), DATA, ROOT, Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision() (+42 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.15
Nodes (21): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+13 more)

### Community 107 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 108 - "features/publication.ts"
Cohesion: 0.12
Nodes (14): featureById(), assertEnrollable(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications() (+6 more)

### Community 109 - "proof-comment.ts"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+13 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "readBoundedBytesNoFollowSync"
Cohesion: 0.06
Nodes (50): retainedCheckLog(), harperRequests(), nativeRecoveryAuthority(), projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+42 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (100): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+92 more)

### Community 114 - "command"
Cohesion: 0.09
Nodes (28): readControllerPin(), writeControllerPin(), ControllerMachine, CONTROLLER_RUNTIME, ControllerStartCheck, START_CHECK_TIMEOUT_MS, controllerOf(), deployCommand() (+20 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.16
Nodes (13): { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish(), { setTimeout: delay } (+5 more)

### Community 116 - "service-health.ts"
Cohesion: 0.08
Nodes (35): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+27 more)

### Community 117 - "copy.ts"
Cohesion: 0.12
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 118 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 119 - "store/effects.ts"
Cohesion: 0.12
Nodes (28): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch() (+20 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.04
Nodes (40): QuestionNotifications, connectInitiative(), DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt() (+32 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.14
Nodes (23): read(), acceptedCheckpointResult(), captureWorkerKnowledge(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync() (+15 more)

### Community 123 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 124 - "notifications.ts"
Cohesion: 0.05
Nodes (51): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+43 more)

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.06
Nodes (57): BoundedRead, backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens, FIELDS (+49 more)

### Community 127 - "close-office-improvement.ts"
Cohesion: 0.20
Nodes (17): displayDescendant(), inHistoryOf(), regression(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+9 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (54): classifyStop(), rerunsInterruptedQA(), officeRefusedQA(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop() (+46 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.15
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 132 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 133 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, ITContext, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+17 more)

### Community 134 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.07
Nodes (51): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+43 more)

### Community 136 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (89): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), coveredAuthority(), AlertContext, coveredSubjects(), coveringOwner(), pendingCoveredBinding() (+81 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap (+12 more)

### Community 140 - "workKey"
Cohesion: 0.05
Nodes (57): project, [projectId, jobId, ...extra], isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), draftStoppedByInvestigation() (+49 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "push-credentials.ts"
Cohesion: 0.35
Nodes (9): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+1 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.15
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), boardUsd() (+18 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): NOT_LANDED_SETTLE_MS, costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+20 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - ".transaction"
Cohesion: 0.27
Nodes (11): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), recoverFeatures(), observeHelperGroups(), stopHelperGroups(), stopReview() (+3 more)

### Community 147 - "ServiceHealthPanel.tsx"
Cohesion: 0.11
Nodes (29): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+21 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "quota-writer-attribution.ts"
Cohesion: 0.23
Nodes (14): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+6 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.13
Nodes (12): FeatureError, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+33 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 155 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (20): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+12 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "scoped-reads.ts"
Cohesion: 0.23
Nodes (11): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+3 more)

### Community 163 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 167 - "projects.ts"
Cohesion: 0.19
Nodes (12): LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot, explicitBindingInputs() (+4 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): TelemetryReport, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (37): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim() (+29 more)

### Community 173 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 174 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 175 - "route-activation.ts"
Cohesion: 0.07
Nodes (62): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+54 more)

### Community 176 - "sanitize"
Cohesion: 0.06
Nodes (49): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+41 more)

### Community 177 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 178 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 179 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 180 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 181 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 182 - "stale-base-update.ts"
Cohesion: 0.12
Nodes (46): assertQuotaEffectsSettled(), intent(), receipt(), readStaleCandidate(), resumeStaleBaseUpdate(), salvageRef(), verifyLocalBase(), verifyResume() (+38 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.12
Nodes (17): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace() (+9 more)

### Community 184 - "project-settings-summary.ts"
Cohesion: 0.31
Nodes (8): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary(), resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 185 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 186 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 187 - "delivery-ownership.ts"
Cohesion: 0.40
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 189 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "offices.ts"
Cohesion: 0.04
Nodes (113): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+105 more)

### Community 192 - "transport.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+9 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.16
Nodes (13): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { appendFileSync, readFileSync } (+5 more)

### Community 203 - ".emit"
Cohesion: 0.05
Nodes (60): configureChannelNotices(), configureNotices(), recoverCTOInput(), clearOwnership(), quotaRestartDecision(), cleanupDeliveryScratch(), boardPreflightCandidate(), Assessment (+52 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 207 - "HistoryRefusal"
Cohesion: 0.10
Nodes (43): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+35 more)

### Community 208 - "dependency-bots/adopt.ts"
Cohesion: 0.07
Nodes (47): adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DEPENDABOT, DependabotPR, dependabotPR(), inPickupLane() (+39 more)

### Community 209 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 212 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), requirementDrift() (+1 more)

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

### Community 218 - "ref_node_child_process"
Cohesion: 0.18
Nodes (8): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }, { execFileSync }, mergeGh(), repositoryRead()

### Community 221 - "TicketJob"
Cohesion: 0.05
Nodes (61): identity, input, publishedConflict(), ProjectProgress, scratchInstructions(), Execute, installDependencies(), major() (+53 more)

### Community 222 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (13): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, unparkReleasedWaits(), compare(), highestStableAtLeast(), parts() (+5 more)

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
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `github-delivery.ts`, `shared.ts`, `it-specialist.ts`, `artifact`, `metadata-admission.ts`, `ref_zod`, `run-retrospective.ts`, `resume-arrivals.ts`, `prewriter.ts`, `writer-handoff.ts`, `ownedPath`, `index.ts`, `metadata-recheck-cards.ts`, `authorization.ts`, `OfficeProject`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `knowledge.ts`, `action-facts.ts`, `.save`, `assignment-poll.ts`, `features.ts`, `ref_node_crypto`, `jira-azure/workflow.ts`, `worker-runtime.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `closeout-recovery.ts`, `trial-pr-edit.ts`, `tracking-issue.ts`, `scheduled-captures.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `goal-reviews.ts`, `process.ts`, `jira-attempts.ts`, `digest`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `remove-candidate.ts`, `config.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `resume-after-sign-in.ts`, `agents.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `weekly-rollup.ts`, `delivery-retry.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `incidents.ts`, `retrospective-subject.ts`, `dependabot-tracker-progress.ts`, `scheduled-work.ts`, `provider-observation.ts`, `assertDeliveryMayMutate`, `promotion-pr.ts`, `outbox.ts`, `features/commands.ts`, `brain/brain-maintenance.ts`, `hours-history.ts`, `expired-refusal.ts`, `restart-writer.ts`, `cms-handoff/ledger.ts`, `it-request.ts`, `repairFreeze`, `write-boundary.ts`, `link-draft-issue.ts`, `state-parts.ts`, `linked-pickup.ts`, `ticket-evidence.ts`, `identity-runtime.ts`, `features/publication.ts`, `proof-comment.ts`, `readBoundedBytesNoFollowSync`, `indeterminate`, `hasUncertainEffects`, `command`, `copy.ts`, `unsent-time.ts`, `store/effects.ts`, `daily-cto.ts`, `owned-artifact.ts`, `notifications.ts`, `observe-github-merges.ts`, `run-accounting.ts`, `close-office-improvement.ts`, `read-only-stop.ts`, `scheduler.ts`, `work.ts`, `inspect.ts`, `covered-alert/observe.ts`, `workKey`, `session-bridge.ts`, `push-credentials.ts`, `time-scope.ts`, `cost-ledger.ts`, `.transaction`, `ServiceHealthPanel.tsx`, `JiraIssuePublisher`, `pre-tool-vendor-readback.ts`, `recorded-gh-command.ts`, `scoped-reads.ts`, `continue-ownership-read.ts`, `marker-correction-task.ts`, `source-comparison-packet.ts`, `route-activation.ts`, `sanitize`, `lesson-issue-ready.ts`, `GitHubOperations`, `stale-base-update.ts`, `history-budget.ts`, `offices.ts`, `.emit`, `HistoryRefusal`, `dependency-bots/adopt.ts`, `evidence-artifacts.ts`, `TicketJob`, `sign-in-unpark.ts`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.024358104061015053 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `github-delivery.ts`, `shared.ts`, `scheduler.ts`, `artifact`, `metadata-admission.ts`, `inspect.ts`, `run-retrospective.ts`, `covered-alert/observe.ts`, `prewriter.ts`, `writer-handoff.ts`, `ownedPath`, `workKey`, `readiness/failed-check-diagnosis.ts`, `metadata-recheck-cards.ts`, `call-scope.ts`, `authorization.ts`, `scan.ts`, `officeTime`, `App.tsx`, `work.ts`, `assignment-poll.ts`, `ref_node_crypto`, `worker-runtime.ts`, `original-git.ts`, `closeout-recovery.ts`, `resume-arrivals.ts`, `tracking-issue.ts`, `marker-correction-task.ts`, `scheduled-captures.ts`, `subjectKey`, `goal-reviews.ts`, `conflict-refresh-budget.ts`, `stale-base-update.ts`, `stopped-record.ts`, `digest`, `remove-candidate.ts`, `config.ts`, `coordination.ts`, `delivery-retry.ts`, `marker-correction.ts`, `.emit`, `retrospective-subject.ts`, `dependabot-tracker-progress.ts`, `scheduled-work.ts`, `HistoryRefusal`, `dependency-bots/adopt.ts`, `recovery-read-scope.ts`, `assertDeliveryMayMutate`, `outbox.ts`, `expired-refusal.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `officeTime`, `repairFreeze`, `Store`, `link-draft-issue.ts`, `linked-pickup.ts`, `proof-comment.ts`, `readBoundedBytesNoFollowSync`, `hasUncertainEffects`, `notifications.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03580623755806238 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `github-delivery.ts`, `shared.ts`, `scheduler.ts`, `metadata-admission.ts`, `ref_zod`, `covered-alert/observe.ts`, `prewriter.ts`, `ownedPath`, `call-scope.ts`, `index.ts`, `session-bridge.ts`, `authorization.ts`, `cost-ledger.ts`, `OfficeProject`, `display-check.ts`, `incidents/routes.ts`, `JiraIssuePublisher`, `ref_node_fs`, `pre-tool-vendor-readback.ts`, `deploy.ts`, `move-aside.ts`, `.save`, `recorded-gh-command.ts`, `assignment-poll.ts`, `features.ts`, `ref_node_crypto`, `jira-azure/workflow.ts`, `worker-runtime.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `closeout-recovery.ts`, `continue-ownership-read.ts`, `tracking-issue.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `lesson-issue-ready.ts`, `process.ts`, `GitHubOperations`, `digest`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `remove-candidate.ts`, `config.ts`, `offices.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `agents.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `quota-governor.ts`, `.emit`, `provider-observation.ts`, `brain/brain-maintenance.ts`, `hours-history.ts`, `TicketJob`, `source-scan-archive.ts`, `cms-handoff/ledger.ts`, `repairFreeze`, `Store`, `link-draft-issue.ts`, `deploy-plan.ts`, `ticket-evidence.ts`, `identity-runtime.ts`, `features/publication.ts`, `proof-comment.ts`, `readBoundedBytesNoFollowSync`, `hasUncertainEffects`, `service-health.ts`, `copy.ts`, `notifications.ts`, `close-office-improvement.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `it-specialist.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05797680927628948 - nodes in this community are weakly interconnected._