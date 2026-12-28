# Graph Report - the-office  (2026-12-28)

## Corpus Check
- 2009 files · ~911,335 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11055 nodes · 52371 edges · 217 communities (210 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e204559`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- activeEffectId
- accessibility-sources.ts
- officeTime
- hasUncertainEffects
- MapView.tsx
- digest
- run-retrospective.ts
- resume-arrivals.ts
- ref_node_util
- run-retrospective.ts
- GitHubDelivery
- file-lesson-issue.ts
- index.ts
- metadata-recheck-cards.ts
- observed.ts
- sanitize
- scan.ts
- project-graphql.ts
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- TicketJob
- MaintenanceRun
- .save
- review-dependencies.ts
- .emit
- features.ts
- major-upgrades/assignment.ts
- ref_node_crypto
- review-dependencies.ts
- accept-stage-result.ts
- retrospective-facts.ts
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- process.ts
- route-activation.ts
- trial-pr-edit.ts
- tracking-issue.ts
- incidents.ts
- scheduled-captures.ts
- project-binding-blocks.ts
- workKey
- cx
- command
- coordination.ts
- authorize.ts
- credential-spans.ts
- stopped-record.ts
- failed-native-archive.ts
- enrollment-gate.ts
- worker-runtime.ts
- maintenance/maintenance.ts
- constellation-runtime.ts
- cms-handoff/capture.ts
- scheduled-captures.ts
- shared.ts
- .transaction
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- cx
- jira-stage.ts
- team-conversation-pump.ts
- pr-observation-graphql.ts
- weekly-rollup.ts
- pr-observation-graphql.ts
- release-marker-stop.ts
- recovery-read-scope.ts
- investigations/ledger.ts
- Goals.tsx
- ref_zod
- automation-merge.ts
- scheduled-work.ts
- azure.ts
- spawn-command.ts
- call-scope.ts
- request.ts
- promotion-pr.ts
- outbox.ts
- agents.ts
- features/commands.ts
- LessonsPanel.tsx
- TelemetryPanel.tsx
- marker-correction.ts
- hours-history.ts
- restart-writer.ts
- provider-observation.ts
- source-scan-archive.ts
- readBoundedNoFollowSync
- draft-provenance.ts
- promotion-pr.ts
- it-request.ts
- quota-writer-attribution.ts
- bot-redo/ledger.ts
- failed-check-execution.ts
- offices.ts
- preferences-store.ts
- state-parts.ts
- linked-pickup.ts
- service-plist.ts
- ticket-evidence.ts
- coordination-pump.ts
- change-scope.ts
- .save
- snapshot-stores.ts
- lifecycle/contract.ts
- classify-marked-commits.ts
- write-boundary.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- resume-control.ts
- run.ts
- control-store.ts
- merge-wiki-sync.cjs
- it-specialist.ts
- checkout-status.ts
- credential-spans.ts
- notifications.ts
- merge-wiki-sync.cjs
- run-accounting.ts
- goal-reviews.ts
- daily-cto.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- engine.ts
- work.ts
- dates.cjs
- readiness/failed-check-diagnosis.ts
- sign-in-unpark.ts
- session-context-client.ts
- accounted-write.ts
- workflow-log/capture.ts
- features/publication.ts
- session-bridge.ts
- push-credentials.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- daily-goal-coverage.ts
- JiraIssuePublisher
- vendor-readback-action.ts
- harness-baseline.ts
- LessonReviewState.tsx
- remove-candidate.ts
- recorded-gh-command.ts
- security.ts
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- create-candidate.ts
- OfficeProject
- session-context-file.ts
- refresh-issue-state.cjs
- candidate-proof.ts
- landed-fix.ts
- session-scope.ts
- recorded-gh-command.ts
- controller-runtime.ts
- session-scope.ts
- session-inventory-worker.ts
- incident-command.ts
- ControlStore
- time-ledger.ts
- conversations/conversations.ts
- useLiveTiming.ts
- wait-idle.ts
- pnpm-age-violation.ts
- packed-consumer-pnpm.ts
- source-review-boundary.ts
- currentAssignment
- covered-alert/observe.ts
- reconcile-merges.cjs
- release-marker-policy.ts
- wiki-check.ts
- compare-handoffs.ts
- request-contract.ts
- .getEffect
- detail-html.cjs
- OfficeConfigView.tsx
- windowFor
- publisher-wait.ts
- history-archive.ts
- source-comparison-packet.ts
- retired-links.cjs
- HistoryRefusal
- pre-push-boundary.ts
- DeploymentFence
- command-registry.ts
- refresh-evidence.ts
- validate_pr_body.cjs
- extract-worker.mjs
- contracts/failed-check-diagnosis.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- restoreInPlace
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 785 edges
2. `TicketJob` - 475 edges
3. `digest()` - 411 edges
4. `GitHubDelivery` - 257 edges
5. `command()` - 219 edges
6. `holdReason()` - 205 edges
7. `currentAssignment()` - 191 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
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
- 2-file cycle: `server/knowledge/lesson-exits.ts -> server/scheduling/requests.ts -> server/knowledge/lesson-exits.ts`
- 2-file cycle: `server/conversations/conversations.ts -> server/conversations/cto-conversations.ts -> server/conversations/conversations.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (217 total, 7 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.03
Nodes (158): BasePreflightBoardRetry, assertNoModelFallback(), scratchInstructions(), file, run, runs, safeComparison(), sha (+150 more)

### Community 1 - "activeEffectId"
Cohesion: 0.05
Nodes (99): recheckBasePreflight(), initialBacklog(), laneWrite(), moveCardOnce(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart() (+91 more)

### Community 2 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (34): defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding() (+26 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (99): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+91 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (109): checkCompetingCheckout(), retryRead(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+101 more)

### Community 5 - "MapView.tsx"
Cohesion: 0.06
Nodes (72): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), authors, FeatureConversation(), ApprovalPreview(), loadPreview() (+64 more)

### Community 6 - "digest"
Cohesion: 0.04
Nodes (97): assertQuotaEffectsSettled(), inspectionOverrides(), ClaimStore, originalClaims(), namedRepairIds(), DeliveryAuthorityInput, accounting, DeliverySubject (+89 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (94): bindLegacyRetries(), LEGACY_LIMIT, blockingTrigger(), isBlocking(), captureLearning(), recordLearningOpportunity(), baselined(), baselineLearning() (+86 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (95): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+87 more)

### Community 9 - "ref_node_util"
Cohesion: 0.07
Nodes (67): pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), CheckoutMismatch, field(), FIELDS, MetadataField, metadataFields(), metadataParkWords() (+59 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (113): reviewedImplementer(), effectiveParkPickup(), decisionMarker(), park(), RefusalPickupParkFailure, HarnessPark, recordMetadataPark(), admitTechnicalReviewPark() (+105 more)

### Community 11 - "GitHubDelivery"
Cohesion: 0.03
Nodes (234): assessOriginal(), privatePath(), Fetch, NpmPublication, statementSchema, draftNoteIds(), Job, lastBefore() (+226 more)

### Community 12 - "file-lesson-issue.ts"
Cohesion: 0.09
Nodes (52): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+44 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (70): alertScanHealth(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+62 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (85): effectIdGuard(), NOT_LANDED_SETTLE_MS, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+77 more)

### Community 15 - "observed.ts"
Cohesion: 0.04
Nodes (122): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+114 more)

### Community 16 - "sanitize"
Cohesion: 0.06
Nodes (105): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+97 more)

### Community 17 - "scan.ts"
Cohesion: 0.06
Nodes (80): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+72 more)

### Community 18 - "project-graphql.ts"
Cohesion: 0.05
Nodes (86): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+78 more)

### Community 19 - "display-check.ts"
Cohesion: 0.06
Nodes (68): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+60 more)

### Community 20 - "App.tsx"
Cohesion: 0.04
Nodes (85): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, activity (+77 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.08
Nodes (43): vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+35 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (73): planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+65 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (72): lessonDecisionState(), OutboxLessonDecision(), save(), Page, ratings, lessonIssueFeedback(), LessonShape(), LessonCoverageSummary() (+64 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (73): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+65 more)

### Community 25 - "deploy.ts"
Cohesion: 0.09
Nodes (62): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, deploy() (+54 more)

### Community 26 - "TicketJob"
Cohesion: 0.10
Nodes (45): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt(), reviewedDescription() (+37 more)

### Community 27 - "MaintenanceRun"
Cohesion: 0.09
Nodes (30): ActionFact, harperReviewed(), maintenanceAction(), CheckpointEligibility, coveredMaintenanceStop(), BrainStatusSchema, identity, acceptedBrainReadback() (+22 more)

### Community 28 - ".save"
Cohesion: 0.09
Nodes (50): commitChanges(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+42 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (62): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists() (+54 more)

### Community 30 - ".emit"
Cohesion: 0.04
Nodes (87): currentOutbox(), recordCandidateCleanup(), cleanupDeliveryScratch(), maintenanceCandidate(), removeCandidate(), cleanupRetiredCheckouts(), cleanupDue(), retryCandidateCleanup() (+79 more)

### Community 31 - "features.ts"
Cohesion: 0.06
Nodes (48): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+40 more)

### Community 32 - "major-upgrades/assignment.ts"
Cohesion: 0.26
Nodes (14): assessMajor(), Candidate, majorCandidate(), majorEvidence(), majorNext(), majorSeal(), Step, majorGate() (+6 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.09
Nodes (72): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume() (+64 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.10
Nodes (32): bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+24 more)

### Community 35 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (102): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+94 more)

### Community 36 - "retrospective-facts.ts"
Cohesion: 0.04
Nodes (78): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+70 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+57 more)

### Community 38 - "original-git.ts"
Cohesion: 0.20
Nodes (24): fetchMissingTips(), Git, hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+16 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 40 - "process.ts"
Cohesion: 0.18
Nodes (15): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+7 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.05
Nodes (58): PacketInput, absent(), IncidentChange, IncidentLedger, Recorded, boundaryCrossed(), Crossing, Progress (+50 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (113): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+105 more)

### Community 43 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (67): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle() (+59 more)

### Community 44 - "incidents.ts"
Cohesion: 0.11
Nodes (33): ObservedIncident, ObservedSubject, digest(), incidentId(), details(), planSync(), Provenance, retainedSubjectKeys() (+25 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (50): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+42 more)

### Community 46 - "project-binding-blocks.ts"
Cohesion: 0.14
Nodes (26): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), azureSchema (+18 more)

### Community 47 - "workKey"
Cohesion: 0.07
Nodes (61): draftStoppedByInvestigation(), isInvestigationClaim(), pendingQuotaWriter(), notOwned(), scheduleRetiredCheckout(), coveredAuthority(), coveringOwner(), deliveryAdmission() (+53 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (65): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 49 - "command"
Cohesion: 0.09
Nodes (47): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+39 more)

### Community 50 - "coordination.ts"
Cohesion: 0.05
Nodes (36): savePickup(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+28 more)

### Community 51 - "authorize.ts"
Cohesion: 0.09
Nodes (51): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+43 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.06
Nodes (70): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+62 more)

### Community 54 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (43): withWriteCredential(), dailyCheckpointRoute(), file, project, root, projectById(), checkFailedNative(), completedClaim() (+35 more)

### Community 55 - "enrollment-gate.ts"
Cohesion: 0.18
Nodes (25): dependencyEligibility(), approvedDelivery(), bindDelivery(), featureEffectGate(), discoveryPrompt(), planPrompt(), assertFeatureGate(), bindFeature() (+17 more)

### Community 56 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (55): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LessonSelection, clearUnblockBrief(), key() (+47 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (32): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+24 more)

### Community 58 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (35): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+27 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+46 more)

### Community 61 - "shared.ts"
Cohesion: 0.02
Nodes (191): recoverCTOInput(), isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), actionInventory(), NativeAction (+183 more)

### Community 62 - ".transaction"
Cohesion: 0.12
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+22 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (58): original(), BaselineClaim, readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+50 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (67): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+59 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.08
Nodes (46): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+38 more)

### Community 66 - "cx"
Cohesion: 0.11
Nodes (38): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+30 more)

### Community 67 - "jira-stage.ts"
Cohesion: 0.11
Nodes (32): jiraChatPrompt(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, historicalQAInterruptions(), ticketHistory() (+24 more)

### Community 68 - "team-conversation-pump.ts"
Cohesion: 0.08
Nodes (31): assertConversationReadback(), Conversations, consultDeliveryTeam(), Result, validateDiscussionHelp(), finishLegacyItReadback(), decisionHistory(), existingItHandoff() (+23 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.04
Nodes (83): withGitHubOperation(), GitHubMonitor, responseBody(), issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues() (+75 more)

### Community 70 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (33): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+25 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 72 - "release-marker-stop.ts"
Cohesion: 0.11
Nodes (32): Classification, bindCorrectionClaim(), attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf() (+24 more)

### Community 73 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+38 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (37): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+29 more)

### Community 75 - "Goals.tsx"
Cohesion: 0.10
Nodes (28): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+20 more)

### Community 76 - "ref_zod"
Cohesion: 0.04
Nodes (96): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, brainMaintenance(), PUBLICATION_EVIDENCE (+88 more)

### Community 77 - "automation-merge.ts"
Cohesion: 0.26
Nodes (18): majorBranch(), majorIdentityRefusal(), majorTurn(), observeAutomationConflict(), assertAutomationEffects(), observeAutomationMerge(), routeAutomationMerge(), majorOwner() (+10 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+40 more)

### Community 79 - "azure.ts"
Cohesion: 0.11
Nodes (32): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+24 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.12
Nodes (22): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+14 more)

### Community 81 - "call-scope.ts"
Cohesion: 0.05
Nodes (67): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+59 more)

### Community 82 - "request.ts"
Cohesion: 0.19
Nodes (25): automationMergePolicy(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE (+17 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 84 - "outbox.ts"
Cohesion: 0.07
Nodes (46): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+38 more)

### Community 85 - "agents.ts"
Cohesion: 0.04
Nodes (72): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+64 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.23
Nodes (27): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), PRIVATE_DRAFT_READY (+19 more)

### Community 87 - "LessonsPanel.tsx"
Cohesion: 0.13
Nodes (27): OfficeProposal, RetrospectiveRecord, WeeklyRollup, evidenceText(), field(), jsonString(), opening(), LearningCoverage() (+19 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 89 - "marker-correction.ts"
Cohesion: 0.15
Nodes (26): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+18 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.20
Nodes (19): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+11 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.07
Nodes (61): readQuotaCandidate(), quotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+53 more)

### Community 92 - "provider-observation.ts"
Cohesion: 0.14
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 94 - "readBoundedNoFollowSync"
Cohesion: 0.11
Nodes (22): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+14 more)

### Community 95 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 97 - "it-request.ts"
Cohesion: 0.21
Nodes (27): pumpIT(), queuedITMessage(), ConversationState, isEllisReplyInThread(), isItHandoffReply(), ItDisposition, itDisposition(), itHandoffId() (+19 more)

### Community 98 - "quota-writer-attribution.ts"
Cohesion: 0.11
Nodes (28): done(), readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome() (+20 more)

### Community 99 - "bot-redo/ledger.ts"
Cohesion: 0.26
Nodes (15): MISSING_NATIVE_LINK, belongsTo(), botOf(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor() (+7 more)

### Community 100 - "failed-check-execution.ts"
Cohesion: 0.16
Nodes (18): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+10 more)

### Community 101 - "offices.ts"
Cohesion: 0.06
Nodes (19): ConversationRetry, reconcileConversation(), QuestionNotifications, GitHubCalls, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror() (+11 more)

### Community 102 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (100): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+92 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+36 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (32): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+24 more)

### Community 107 - "coordination-pump.ts"
Cohesion: 0.08
Nodes (52): MergeNotifications, reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+44 more)

### Community 108 - "change-scope.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 109 - ".save"
Cohesion: 0.14
Nodes (6): checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome, OfficeEvent

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "lifecycle/contract.ts"
Cohesion: 0.21
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (31): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+23 more)

### Community 113 - "write-boundary.ts"
Cohesion: 0.03
Nodes (129): account, answer, Binding, edit, event, id, oid, push (+121 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (37): ControllerEffects, DEPLOY_PROJECT, readControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf() (+29 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.09
Nodes (29): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), changedPaths(), { execFileSync }, files (+21 more)

### Community 116 - "service-health.ts"
Cohesion: 0.06
Nodes (39): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ITSpecialist (+31 more)

### Community 117 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 118 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 119 - "control-store.ts"
Cohesion: 0.17
Nodes (8): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "it-specialist.ts"
Cohesion: 0.13
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 122 - "checkout-status.ts"
Cohesion: 0.14
Nodes (14): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation() (+6 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 124 - "notifications.ts"
Cohesion: 0.05
Nodes (49): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+41 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.06
Nodes (52): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+44 more)

### Community 127 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+7 more)

### Community 128 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports, WAITING (+1 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 132 - "engine.ts"
Cohesion: 0.08
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 133 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+13 more)

### Community 134 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (17): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+9 more)

### Community 136 - "sign-in-unpark.ts"
Cohesion: 0.27
Nodes (9): MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages, SignInState, signInState(), web() (+1 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 138 - "accounted-write.ts"
Cohesion: 0.16
Nodes (20): accountedWrite(), publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs() (+12 more)

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (33): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+25 more)

### Community 140 - "features/publication.ts"
Cohesion: 0.11
Nodes (14): featureById(), assertEnrollable(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications() (+6 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 142 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "routing.cjs"
Cohesion: 0.08
Nodes (37): parksInJira(), currentEnvironmentWait(), environmentWait(), rerunsInterruptedQA(), officeRefusedQA(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+29 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.15
Nodes (21): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+13 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+31 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.08
Nodes (34): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+26 more)

### Community 150 - "daily-goal-coverage.ts"
Cohesion: 0.20
Nodes (9): dailyGoalCoverage(), repeats(), DailyCTOBriefing, DailyCTOResult, DailyCTOSummary, DailyGoalUpdate, GoalEvidenceRequest, GoalProgress (+1 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.09
Nodes (20): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, FeatureErrorCode, RecoveryDecision, assertQuestionVisibility(), Assignment, contentSchema() (+12 more)

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.18
Nodes (15): ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, vendorReadbackInvestigation(), vendorReadbackInvestigationAlias(), vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint() (+7 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 155 - "remove-candidate.ts"
Cohesion: 0.23
Nodes (18): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+10 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "security.ts"
Cohesion: 0.11
Nodes (21): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), redactCredentials(), redactUnquoted(), BEARER_CREDENTIAL (+13 more)

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.08
Nodes (46): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+38 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, slash(), fieldSpan(), frontmatterProblems(), keyPattern(), list() (+21 more)

### Community 161 - "plans.cjs"
Cohesion: 0.18
Nodes (20): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+12 more)

### Community 162 - "create-candidate.ts"
Cohesion: 0.39
Nodes (7): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), retiredBranchMerged()

### Community 163 - "OfficeProject"
Cohesion: 0.09
Nodes (41): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig() (+33 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.12
Nodes (36): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+28 more)

### Community 166 - "candidate-proof.ts"
Cohesion: 0.36
Nodes (6): CandidateMismatch, candidateProof(), requireMatch(), legacyMismatch, oid(), read()

### Community 167 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 168 - "session-scope.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (15): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+7 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 173 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 174 - "ControlStore"
Cohesion: 0.18
Nodes (7): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 175 - "time-ledger.ts"
Cohesion: 0.09
Nodes (35): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogAttempt, JiraWorklogExpected, JiraWorklogReconcile, publishableEntry(), settlementPending() (+27 more)

### Community 176 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (35): GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), DiscussionHelp, pumpKnowledge() (+27 more)

### Community 177 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 178 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 179 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 181 - "source-review-boundary.ts"
Cohesion: 0.11
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), sourceGap, coverage, origin, sourceMarker, receipt (+20 more)

### Community 182 - "currentAssignment"
Cohesion: 0.04
Nodes (140): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+132 more)

### Community 187 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (37): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+29 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 194 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 195 - "request-contract.ts"
Cohesion: 0.22
Nodes (14): readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats() (+6 more)

### Community 197 - ".getEffect"
Cohesion: 0.11
Nodes (20): published(), Write, GitHubOperations, executeGitHubWrite(), firstLane(), instruction(), LaneMove, move() (+12 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 200 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 201 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 202 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 204 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 207 - "HistoryRefusal"
Cohesion: 0.09
Nodes (38): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition() (+30 more)

### Community 208 - "pre-push-boundary.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 211 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 212 - "refresh-evidence.ts"
Cohesion: 0.23
Nodes (16): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+8 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `github-delivery.ts`, `activeEffectId`, `accessibility-sources.ts`, `hasUncertainEffects`, `digest`, `run-retrospective.ts`, `ref_node_util`, `run-retrospective.ts`, `GitHubDelivery`, `file-lesson-issue.ts`, `index.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `sanitize`, `project-graphql.ts`, `display-check.ts`, `Outbox.tsx`, `incidents/routes.ts`, `ref_node_fs`, `TicketJob`, `MaintenanceRun`, `.save`, `.emit`, `features.ts`, `major-upgrades/assignment.ts`, `ref_node_crypto`, `review-dependencies.ts`, `accept-stage-result.ts`, `retrospective-facts.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `route-activation.ts`, `trial-pr-edit.ts`, `tracking-issue.ts`, `scheduled-captures.ts`, `workKey`, `command`, `coordination.ts`, `authorize.ts`, `stopped-record.ts`, `failed-native-archive.ts`, `enrollment-gate.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `.transaction`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `jira-stage.ts`, `team-conversation-pump.ts`, `pr-observation-graphql.ts`, `weekly-rollup.ts`, `pr-observation-graphql.ts`, `release-marker-stop.ts`, `investigations/ledger.ts`, `ref_zod`, `scheduled-work.ts`, `azure.ts`, `request.ts`, `promotion-pr.ts`, `outbox.ts`, `agents.ts`, `features/commands.ts`, `marker-correction.ts`, `hours-history.ts`, `restart-writer.ts`, `provider-observation.ts`, `readBoundedNoFollowSync`, `draft-provenance.ts`, `promotion-pr.ts`, `bot-redo/ledger.ts`, `offices.ts`, `state-parts.ts`, `linked-pickup.ts`, `ticket-evidence.ts`, `coordination-pump.ts`, `.save`, `classify-marked-commits.ts`, `write-boundary.ts`, `deploy-command.ts`, `run.ts`, `control-store.ts`, `it-specialist.ts`, `notifications.ts`, `merge-wiki-sync.cjs`, `run-accounting.ts`, `goal-reviews.ts`, `read-only-stop.ts`, `scheduler.ts`, `engine.ts`, `sign-in-unpark.ts`, `accounted-write.ts`, `features/publication.ts`, `session-bridge.ts`, `push-credentials.ts`, `time-scope.ts`, `cost-ledger.ts`, `routing.cjs`, `exercise.cjs`, `JiraIssuePublisher`, `remove-candidate.ts`, `recorded-gh-command.ts`, `create-candidate.ts`, `controller-runtime.ts`, `time-ledger.ts`, `conversations/conversations.ts`, `source-review-boundary.ts`, `currentAssignment`, `covered-alert/observe.ts`, `request-contract.ts`, `.getEffect`, `source-comparison-packet.ts`, `HistoryRefusal`, `pre-push-boundary.ts`, `refresh-evidence.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.028659572565501206 - nodes in this community are weakly interconnected._
- **Why does `holdReason()` connect `github-delivery.ts` to `activeEffectId`, `read-only-stop.ts`, `hasUncertainEffects`, `digest`, `sign-in-unpark.ts`, `ref_node_util`, `run-retrospective.ts`, `GitHubDelivery`, `sanitize`, `routing.cjs`, `ref_node_fs`, `TicketJob`, `.save`, `.emit`, `ref_node_crypto`, `accept-stage-result.ts`, `project-bindings.ts`, `tracking-issue.ts`, `workKey`, `currentAssignment`, `enrollment-gate.ts`, `failed-native-archive.ts`, `covered-alert/observe.ts`, `scheduled-captures.ts`, `shared.ts`, `ticket-stage-runner.ts`, `automation-merge.ts`, `outbox.ts`, `features/commands.ts`, `restart-writer.ts`, `promotion-pr.ts`, `linked-pickup.ts`, `coordination-pump.ts`, `write-boundary.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.05447070914696814 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `github-delivery.ts`, `activeEffectId`, `accessibility-sources.ts`, `hasUncertainEffects`, `engine.ts`, `digest`, `ref_node_util`, `accounted-write.ts`, `GitHubDelivery`, `features/publication.ts`, `index.ts`, `file-lesson-issue.ts`, `observed.ts`, `sanitize`, `cost-ledger.ts`, `project-graphql.ts`, `display-check.ts`, `session-bridge.ts`, `session-context-file.ts`, `incidents/routes.ts`, `JiraIssuePublisher`, `ref_node_fs`, `deploy.ts`, `remove-candidate.ts`, `.save`, `MaintenanceRun`, `.emit`, `features.ts`, `recorded-gh-command.ts`, `create-candidate.ts`, `accept-stage-result.ts`, `retrospective-facts.ts`, `review-dependencies.ts`, `original-git.ts`, `project-bindings.ts`, `process.ts`, `ref_node_sqlite`, `controller-runtime.ts`, `workKey`, `time-ledger.ts`, `coordination.ts`, `authorize.ts`, `failed-native-archive.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `covered-alert/observe.ts`, `cms-handoff/capture.ts`, `shared.ts`, `wiki-check.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `pr-observation-graphql.ts`, `.getEffect`, `weekly-rollup.ts`, `azure.ts`, `pre-push-boundary.ts`, `call-scope.ts`, `command-registry.ts`, `agents.ts`, `marker-correction.ts`, `hours-history.ts`, `restart-writer.ts`, `provider-observation.ts`, `source-scan-archive.ts`, `readBoundedNoFollowSync`, `promotion-pr.ts`, `service-plist.ts`, `ticket-evidence.ts`, `coordination-pump.ts`, `write-boundary.ts`, `deploy-command.ts`, `service-health.ts`, `checkout-status.ts`, `notifications.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `accessibility-sources.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11219512195121951 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.07218992248062016 - nodes in this community are weakly interconnected._