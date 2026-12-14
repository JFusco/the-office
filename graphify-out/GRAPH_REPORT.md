# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1945 files · ~880,748 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10836 nodes · 50734 edges · 219 communities (210 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1546 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `168466f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- inspect.ts
- .emit
- github-delivery.ts
- TicketJob
- decide-review.ts
- digest
- redact-evidence.ts
- TicketJob
- index.tsx
- currentAssignment
- run-retrospective.ts
- park-writes.ts
- deploy.ts
- time-readback.ts
- App.tsx
- weekly-rollup.ts
- Offices
- office-lessons.ts
- decide-review.ts
- requests.ts
- MapView.tsx
- repair-activation.ts
- features/workflow.ts
- ref_zod
- linked-pickup.ts
- constellation-runtime.ts
- observed.ts
- writer-admission.ts
- EffectIntent
- blocked-implement-refusal.ts
- Store
- admit-improvement.ts
- read-inventory.ts
- failed-native-archive.ts
- resume-arrivals.ts
- assignment-poll.ts
- lesson-selection.ts
- local-config.ts
- accessibility-sources.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- trial-proof.ts
- conflict-refresh-budget.ts
- sanitize
- incidents.ts
- credential-spans.ts
- requireProof
- remove-candidate.ts
- wait-idle.ts
- change-scope.ts
- enrollment-gate.ts
- source-scan-archive.ts
- timing/timing.ts
- azure.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- knowledge.ts
- .getEffect
- repair-session.ts
- CommandRegistry
- cms-handoff/capture.ts
- tracking-issue.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- github-calls.ts
- project-bindings.ts
- api-routes.ts
- coordination.ts
- readBoundedBytesNoFollowSync
- hours-history.ts
- blocker-followups.ts
- publish-pr.ts
- replay.ts
- call-scope.ts
- http/commands.ts
- refresh-issue-state.cjs
- marker-correction.ts
- time-ledger.ts
- owned-artifact.ts
- candidate-workspace.ts
- incidents/routes.ts
- delivery-retry.ts
- engine.ts
- pre-tool-vendor-readback.ts
- transport.ts
- pnpm-age-violation.ts
- source-review-evidence.ts
- conversations/conversations.ts
- scheduler.ts
- outbox.ts
- GitHubOperations
- source-review-evidence.ts
- read-only-stop.ts
- project-policy.ts
- state-parts.ts
- classify-marked-commits.ts
- process.ts
- closeout-recovery.ts
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- jira-stage.ts
- cms-source-coverage.ts
- observe-github-merges.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- useLiveTiming.ts
- ref_node_child_process
- audit-plan-candidates.cjs
- ownedPath
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- github-workflows.ts
- deploy-plan.ts
- publish-refresh.cjs
- judge-resumes.ts
- QuestionStepper.tsx
- scheduled-features.ts
- audit.ts
- assessDeliveryEligibility
- projects.ts
- OfficeProject
- index.ts
- preflight-pr-read.ts
- digest
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- security.ts
- archive-plan.cjs
- investigations/ledger.ts
- conversations/slack.ts
- source-review-boundary.ts
- source-comparison-packet.ts
- write-boundary.ts
- .check
- preferences-store.ts
- spawn-command.ts
- store.ts
- features.ts
- contracts/failed-check-diagnosis.ts
- connectWith
- session-scope.ts
- retrospective-subject.ts
- session-scope.ts
- recorded-gh-command.ts
- advance-recovery.ts
- controller-runtime.ts
- jira-attempts.ts
- readiness/failed-check-diagnosis.ts
- publication-identity.ts
- ref_node_path
- telemetry/report.ts
- QAResultsCard.tsx
- excerpts.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- evidence-digest.ts
- poll-timings.ts
- shared.ts
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- .transaction
- move-aside.ts
- intake-owner.ts
- follow-production.ts
- vendor-readback-action.ts
- recover-it-handoff.ts
- bareSpans
- salvage-worktree.ts
- install-service.mjs
- serve-graph.cjs
- DeploymentFence
- single-missed-run.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- rejected-draft-push.ts
- follow-deploy.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- json-layers.ts
- resume-after-sign-in.ts
- serve-graph.cjs
- trial-checkpoint.ts
- unit-test-scope.mjs
- sign-in-steps.ts
- restoreInPlace
- JiraWorklogTransport
- office-qa-handoff.ts
- dependabot-tracker-timeline.ts
- interrupted-work-recovery.ts
- recover-source-scan.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- bare-value.ts
- evidence-text.ts
- repair-publisher.ts
- lesson-issue-ready.ts
- LiveSession
- validate_wiki_pr_body.cjs
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 757 edges
2. `TicketJob` - 417 edges
3. `digest()` - 332 edges
4. `command()` - 236 edges
5. `GitHubDelivery` - 218 edges
6. `holdReason()` - 195 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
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

## Communities (219 total, 9 thin omitted)

### Community 0 - "inspect.ts"
Cohesion: 0.14
Nodes (19): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+11 more)

### Community 1 - ".emit"
Cohesion: 0.07
Nodes (40): recoverCTOInput(), cleanupDeliveryScratch(), continuationScope(), discoveryRecoveryCandidate(), brainImplementationCandidate(), BrainReadback, digest(), implementationRecoveryCandidate() (+32 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.03
Nodes (115): writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+107 more)

### Community 3 - "TicketJob"
Cohesion: 0.05
Nodes (155): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+147 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.06
Nodes (82): scratchInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), byteDigest() (+74 more)

### Community 5 - "digest"
Cohesion: 0.06
Nodes (104): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+96 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.09
Nodes (25): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+17 more)

### Community 7 - "TicketJob"
Cohesion: 0.05
Nodes (138): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+130 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (107): TeamView, lessonDecisionState(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+99 more)

### Community 9 - "currentAssignment"
Cohesion: 0.08
Nodes (64): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), pendingQuotaWriter(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite() (+56 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), withDemand() (+92 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.07
Nodes (92): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+84 more)

### Community 12 - "deploy.ts"
Cohesion: 0.07
Nodes (75): Body, DeploymentFenceState, fenceTokenDigest(), controllerStartFailure(), abandon(), advance(), controllerOf(), status() (+67 more)

### Community 13 - "time-readback.ts"
Cohesion: 0.15
Nodes (15): Attempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified(), Readback, READBACK_INTERVAL_MS (+7 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (62): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+54 more)

### Community 15 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (35): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+27 more)

### Community 16 - "Offices"
Cohesion: 0.07
Nodes (12): QuestionNotifications, connectInitiative(), CommittedBrain, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+4 more)

### Community 17 - "office-lessons.ts"
Cohesion: 0.08
Nodes (56): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), lessonInProject(), decideOfficeProposal() (+48 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (94): writerOutbox(), deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+86 more)

### Community 19 - "requests.ts"
Cohesion: 0.04
Nodes (150): closeoutRecoveryCandidate(), partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+142 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (80): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+72 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (78): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+70 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.08
Nodes (60): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+52 more)

### Community 23 - "ref_zod"
Cohesion: 0.04
Nodes (125): displayBinding(), displayBySubject(), displayFailure(), displaySpec(), displaySpecs, parseUniqueJson(), authorizeRepair(), Check (+117 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (78): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+70 more)

### Community 25 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), Point, createConstellation() (+32 more)

### Community 26 - "observed.ts"
Cohesion: 0.06
Nodes (52): DeclaredReviewInput, clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip() (+44 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.19
Nodes (25): implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+17 more)

### Community 28 - "EffectIntent"
Cohesion: 0.06
Nodes (48): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+40 more)

### Community 29 - "blocked-implement-refusal.ts"
Cohesion: 0.09
Nodes (43): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightReads() (+35 more)

### Community 30 - "Store"
Cohesion: 0.04
Nodes (91): ctoInputIdentityMatches(), ctoInputRecovered(), currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery (+83 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (68): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+60 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+46 more)

### Community 33 - "failed-native-archive.ts"
Cohesion: 0.04
Nodes (83): Assessment, ownedArtifact(), Ownership, rawHash(), BrainStatusSchema, identity, parseBrainStatus(), acceptedBrainReadback() (+75 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (98): quotaReplayBlocker(), unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds() (+90 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (46): currentOutbox(), cleanupDue(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+38 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (90): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+82 more)

### Community 37 - "local-config.ts"
Cohesion: 0.07
Nodes (52): assertFeaturePlanningConfig(), ownAzureCheck(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema (+44 more)

### Community 38 - "accessibility-sources.ts"
Cohesion: 0.21
Nodes (20): actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+12 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+51 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (67): slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, featureDeliveryContext() (+59 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (61): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+53 more)

### Community 42 - "trial-proof.ts"
Cohesion: 0.12
Nodes (43): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+35 more)

### Community 43 - "conflict-refresh-budget.ts"
Cohesion: 0.39
Nodes (8): conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (86): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+78 more)

### Community 45 - "incidents.ts"
Cohesion: 0.04
Nodes (112): decidedFor(), deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident (+104 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (72): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+64 more)

### Community 48 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (52): recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), CandidateRemoval, Execute, notOwned(), removeCandidate(), cleanupRetiredCheckouts() (+44 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "change-scope.ts"
Cohesion: 0.08
Nodes (40): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+32 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.11
Nodes (63): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), featureEffectGate(), assertEnrollable(), assertFeatureGate(), bindFeature() (+55 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (17): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, sealed, ArchiveBinding, ScanOrigin, sha256 (+9 more)

### Community 53 - "timing/timing.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 54 - "azure.ts"
Cohesion: 0.10
Nodes (33): archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), fullActivePRs() (+25 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (41): readOnlyHistory(), settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+33 more)

### Community 57 - "service-health.ts"
Cohesion: 0.08
Nodes (33): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+25 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.07
Nodes (68): NOT_LANDED_SETTLE_MS, settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+60 more)

### Community 59 - "knowledge.ts"
Cohesion: 0.09
Nodes (31): learningMetrics(), learningSignals(), Input, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema, Stage (+23 more)

### Community 60 - ".getEffect"
Cohesion: 0.10
Nodes (35): rejectStalePromotions(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+27 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.07
Nodes (47): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+39 more)

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.08
Nodes (40): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+32 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (77): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody() (+69 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.07
Nodes (63): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+55 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (74): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), Hash, MaintenanceReadback (+66 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.06
Nodes (69): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+61 more)

### Community 68 - "github-calls.ts"
Cohesion: 0.10
Nodes (13): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals (+5 more)

### Community 69 - "project-bindings.ts"
Cohesion: 0.11
Nodes (20): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, defaultPickupStatus(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+12 more)

### Community 70 - "api-routes.ts"
Cohesion: 0.14
Nodes (24): assertQuestionVisibility(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, ServiceContext, OfficeConfigInputs, codeGraphBlob() (+16 more)

### Community 71 - "coordination.ts"
Cohesion: 0.06
Nodes (50): MergeNotifications, reconcileNoticeConfirmations(), Admission, admit(), dashboardBlock(), savePickup(), admitQueuedReview(), reviewAdmission() (+42 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.05
Nodes (65): ActionFact, ActionFactSchema, repairSubject(), checkIncidents(), incident, ledger, ObservedIncident, Owners (+57 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (37): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+29 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+51 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.09
Nodes (42): retryRead(), harnessStageResult(), receipt(), publishedClosingIssues(), commentAuthor(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit() (+34 more)

### Community 76 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 77 - "call-scope.ts"
Cohesion: 0.07
Nodes (50): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+42 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.08
Nodes (39): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+31 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.04
Nodes (143): readQuotaCandidate(), Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+135 more)

### Community 81 - "time-ledger.ts"
Cohesion: 0.19
Nodes (17): JiraWorklogAttempt, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded(), syncing, ScopeRow, clearUnsent() (+9 more)

### Community 82 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (77): helperTelemetry(), BoundedBytes, BoundedRead, done(), readBoundedNoFollow(), reasonOf(), attributedThread(), backfillClaudeCost() (+69 more)

### Community 83 - "candidate-workspace.ts"
Cohesion: 0.15
Nodes (21): assignableUsers(), saveHumanAssignee(), githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest() (+13 more)

### Community 84 - "incidents/routes.ts"
Cohesion: 0.03
Nodes (139): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+131 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (46): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+38 more)

### Community 86 - "engine.ts"
Cohesion: 0.05
Nodes (40): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+32 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 88 - "transport.ts"
Cohesion: 0.12
Nodes (23): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+15 more)

### Community 89 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+31 more)

### Community 91 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (44): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+36 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.14
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 93 - "outbox.ts"
Cohesion: 0.06
Nodes (48): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+40 more)

### Community 94 - "GitHubOperations"
Cohesion: 0.26
Nodes (7): diagnosticProof(), recoverDiscovery(), scopeNote(), GitHubOperations, Assessment, closeNativeRefresh(), fingerprint()

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (52): original(), BaselineClaim, readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+44 more)

### Community 96 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (38): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop() (+30 more)

### Community 97 - "project-policy.ts"
Cohesion: 0.11
Nodes (29): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+21 more)

### Community 98 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.08
Nodes (56): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+48 more)

### Community 100 - "process.ts"
Cohesion: 0.05
Nodes (69): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+61 more)

### Community 101 - "closeout-recovery.ts"
Cohesion: 0.10
Nodes (40): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+32 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+47 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "work.ts"
Cohesion: 0.10
Nodes (26): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+18 more)

### Community 105 - "jira-stage.ts"
Cohesion: 0.05
Nodes (64): waitingStep(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeMembership(), projectListScope(), movedHeadNote() (+56 more)

### Community 106 - "cms-source-coverage.ts"
Cohesion: 0.25
Nodes (13): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, CmsSourceCoverageMode (+5 more)

### Community 107 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.14
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.05
Nodes (82): [id, job, ...extra], project, OwnerCloseoutBoard, boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable() (+74 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.16
Nodes (9): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription(), jiraBinding(), jiraAssignmentOwners() (+1 more)

### Community 114 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "ownedPath"
Cohesion: 0.11
Nodes (29): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+21 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 122 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 123 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+33 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (59): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered, COVERING (+51 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.16
Nodes (21): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+13 more)

### Community 127 - "scheduled-features.ts"
Cohesion: 0.33
Nodes (16): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+8 more)

### Community 128 - "audit.ts"
Cohesion: 0.09
Nodes (40): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+32 more)

### Community 129 - "assessDeliveryEligibility"
Cohesion: 0.09
Nodes (64): accountedWrite(), publishedHead(), sha(), assessDeliveryEligibility(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure() (+56 more)

### Community 130 - "projects.ts"
Cohesion: 0.18
Nodes (13): intakeLocation(), LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), defaultProjectId, DeliverySlot (+5 more)

### Community 131 - "OfficeProject"
Cohesion: 0.20
Nodes (13): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+5 more)

### Community 132 - "index.ts"
Cohesion: 0.07
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+17 more)

### Community 133 - "preflight-pr-read.ts"
Cohesion: 0.08
Nodes (36): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+28 more)

### Community 134 - "digest"
Cohesion: 0.05
Nodes (60): createdContentSha256(), decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), OriginalGap (+52 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.10
Nodes (25): [cmd,...rawArgs], AppTrialCommandIO, BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row() (+17 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (39): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+31 more)

### Community 139 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (42): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidenceDigests(), finishedSubjectResolution(), investigationFollowUpRequest() (+34 more)

### Community 142 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (25): channelNoticeAuthorized(), comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt() (+17 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 144 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 145 - "write-boundary.ts"
Cohesion: 0.11
Nodes (30): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+22 more)

### Community 146 - ".check"
Cohesion: 0.21
Nodes (10): replacedReadback(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, delays, recoverAttempt() (+2 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (33): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+25 more)

### Community 149 - "store.ts"
Cohesion: 0.05
Nodes (56): ConversationRetry, reconcileConversation(), readBoundRecovery(), readBoundResult(), inspect(), ClaimStore, originalClaimIds(), originalClaims() (+48 more)

### Community 150 - "features.ts"
Cohesion: 0.10
Nodes (36): confirmBrief(), FeaturePlanningBindings, applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), pendingQuestions(), canReleaseOrdinary() (+28 more)

### Community 151 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.40
Nodes (9): FailedCheckDiagnosis, FailedCheckIdentity, failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail() (+1 more)

### Community 152 - "connectWith"
Cohesion: 0.38
Nodes (5): health(), connectWith(), data(), envelope(), JiraWorklogs

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (33): BrainOverlap, brainOverlap(), clip(), fits(), withBrainOverlap(), DemandSection, ARTIFACT_LIMIT, clip() (+25 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "advance-recovery.ts"
Cohesion: 0.21
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, RecoveryCase, due(), finishCases(), FollowUp (+6 more)

### Community 158 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (20): DATA, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+12 more)

### Community 159 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+1 more)

### Community 160 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (23): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+15 more)

### Community 161 - "publication-identity.ts"
Cohesion: 0.09
Nodes (28): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+20 more)

### Community 162 - "ref_node_path"
Cohesion: 0.04
Nodes (56): qualify(), HistoryLimits, historyLimits, MiB, HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts() (+48 more)

### Community 163 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 164 - "QAResultsCard.tsx"
Cohesion: 0.40
Nodes (7): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), QAResultsCard(), Report()

### Community 165 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), RequirementPostimage

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "shared.ts"
Cohesion: 0.04
Nodes (154): currentBoundWorker(), removeAdoptedClone(), findingsBlock(), OPEN_FINDINGS_STOP, namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+146 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView() (+10 more)

### Community 173 - ".transaction"
Cohesion: 0.12
Nodes (32): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+24 more)

### Community 174 - "move-aside.ts"
Cohesion: 0.31
Nodes (15): protectIgnoredFiles(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal() (+7 more)

### Community 175 - "intake-owner.ts"
Cohesion: 0.30
Nodes (9): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), latestProposalGroup() (+1 more)

### Community 176 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.16
Nodes (20): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, ActionState, ORDINARY_VENDOR_WORKER_UNAVAILABLE, requiresVendorReadback(), vendorReadbackRoute(), bindVendorReadbackOwner() (+12 more)

### Community 178 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (17): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+9 more)

### Community 179 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 180 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 181 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 182 - "serve-graph.cjs"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 184 - "single-missed-run.ts"
Cohesion: 0.40
Nodes (5): leftToNextRun(), NEXT_RUN_DUE_MS, night(), STOPPED, REOBSERVED

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 187 - "rejected-draft-push.ts"
Cohesion: 0.14
Nodes (18): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+10 more)

### Community 188 - "follow-deploy.ts"
Cohesion: 0.08
Nodes (47): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm() (+39 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 192 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "trial-checkpoint.ts"
Cohesion: 0.23
Nodes (13): database(), claimTrial(), cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint() (+5 more)

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "sign-in-steps.ts"
Cohesion: 0.50
Nodes (4): commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 201 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 202 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 205 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (27): sourceReview(), changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting (+19 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 216 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 217 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 218 - "repair-publisher.ts"
Cohesion: 0.09
Nodes (16): TrialProvider, Publication, PublicationInput, adapters, body, branch, pr, RepairAction (+8 more)

### Community 220 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 221 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 224 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `inspect.ts`, `.emit`, `github-delivery.ts`, `decide-review.ts`, `digest`, `TicketJob`, `currentAssignment`, `run-retrospective.ts`, `park-writes.ts`, `time-readback.ts`, `weekly-rollup.ts`, `Offices`, `office-lessons.ts`, `decide-review.ts`, `requests.ts`, `repair-activation.ts`, `features/workflow.ts`, `ref_zod`, `linked-pickup.ts`, `observed.ts`, `writer-admission.ts`, `EffectIntent`, `blocked-implement-refusal.ts`, `admit-improvement.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `lesson-selection.ts`, `accessibility-sources.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `sanitize`, `incidents.ts`, `requireProof`, `remove-candidate.ts`, `enrollment-gate.ts`, `azure.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `knowledge.ts`, `.getEffect`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `ref_node_crypto`, `worker-runtime.ts`, `project-bindings.ts`, `api-routes.ts`, `coordination.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `publish-pr.ts`, `http/commands.ts`, `marker-correction.ts`, `time-ledger.ts`, `owned-artifact.ts`, `candidate-workspace.ts`, `incidents/routes.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `conversations/conversations.ts`, `scheduler.ts`, `GitHubOperations`, `source-review-evidence.ts`, `read-only-stop.ts`, `project-policy.ts`, `state-parts.ts`, `process.ts`, `closeout-recovery.ts`, `pr-observation-graphql.ts`, `jira-stage.ts`, `observe-github-merges.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `HistoryRefusal`, `ref_node_child_process`, `ownedPath`, `session-bridge.ts`, `daily-cto.ts`, `github-workflows.ts`, `judge-resumes.ts`, `scheduled-features.ts`, `assessDeliveryEligibility`, `OfficeProject`, `preflight-pr-read.ts`, `digest`, `maintenance/maintenance.ts`, `investigations/ledger.ts`, `conversations/slack.ts`, `source-review-boundary.ts`, `source-comparison-packet.ts`, `write-boundary.ts`, `store.ts`, `features.ts`, `retrospective-subject.ts`, `advance-recovery.ts`, `controller-runtime.ts`, `jira-attempts.ts`, `publication-identity.ts`, `ref_node_path`, `telemetry/report.ts`, `shared.ts`, `ITDeskBlockers.tsx`, `.transaction`, `intake-owner.ts`, `follow-production.ts`, `vendor-readback-action.ts`, `recover-it-handoff.ts`, `rejected-draft-push.ts`, `resume-after-sign-in.ts`, `trial-checkpoint.ts`, `dependabot-tracker-timeline.ts`, `interrupted-work-recovery.ts`, `recover-source-scan.ts`, `repair-publisher.ts`, `lesson-issue-ready.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `inspect.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Why does `workKey()` connect `store.ts` to `assessDeliveryEligibility`, `github-delivery.ts`, `.emit`, `digest`, `TicketJob`, `currentAssignment`, `write-boundary.ts`, `requests.ts`, `features/workflow.ts`, `linked-pickup.ts`, `writer-admission.ts`, `EffectIntent`, `Store`, `read-inventory.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `ref_node_path`, `accessibility-sources.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `shared.ts`, `trial-proof.ts`, `incidents.ts`, `requireProof`, `remove-candidate.ts`, `scheduled-work.ts`, `rejected-draft-push.ts`, `tracking-issue.ts`, `coordination.ts`, `readBoundedBytesNoFollowSync`, `dependabot-tracker-timeline.ts`, `hours-history.ts`, `publish-pr.ts`, `interrupted-work-recovery.ts`, `recover-source-scan.ts`, `marker-correction.ts`, `incidents/routes.ts`, `repair-publisher.ts`, `scheduler.ts`, `read-only-stop.ts`, `closeout-recovery.ts`, `work.ts`, `HistoryRefusal`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `.emit` be split into smaller, more focused modules?**
  _Cohesion score 0.07259528130671507 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `github-delivery.ts` to `audit.ts`, `assessDeliveryEligibility`, `.emit`, `decide-review.ts`, `digest`, `digest`, `TicketJob`, `currentAssignment`, `park-writes.ts`, `requests.ts`, `store.ts`, `linked-pickup.ts`, `writer-admission.ts`, `blocked-implement-refusal.ts`, `Store`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `shared.ts`, `remove-candidate.ts`, `.getEffect`, `tracking-issue.ts`, `ref_node_crypto`, `coordination.ts`, `publish-pr.ts`, `http/commands.ts`, `marker-correction.ts`, `engine.ts`, `transport.ts`, `classify-marked-commits.ts`, `closeout-recovery.ts`, `observe-github-merges.ts`, `HistoryRefusal`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03329682365826944 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.046128344778593414 - nodes in this community are weakly interconnected._