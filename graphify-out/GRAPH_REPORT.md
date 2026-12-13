# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1835 files · ~822,646 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10187 nodes · 46976 edges · 211 communities (201 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1451 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d575607`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- digest
- board-preflight.ts
- repair-selection.ts
- HistoryRefusal
- coordination.ts
- holdReason
- OfficeSnapshot
- retrospective-subject.ts
- MapView.tsx
- Library.tsx
- wiki-observation.ts
- shared.ts
- decide-review.ts
- knowledge.ts
- App.tsx
- rate-limit-samples.ts
- resume-arrivals.ts
- redactEvidence
- store.ts
- work.ts
- stopped-record.ts
- record-event.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- team-conversation-pump.ts
- authorize.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- .getEffect
- incidents.ts
- scheduled-work.ts
- activeEffectId
- stopped-record.ts
- provider-observation.ts
- retire-history.ts
- qa/assignment.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- digest
- projectPolicy
- deploy-command.ts
- ref_zod
- trial-proof.ts
- github-delivery.ts
- project-graphql.ts
- sign-in-unpark.ts
- time-scope.ts
- command.ts
- queue-repairs.ts
- restart-writer.ts
- lane-effect.ts
- config.ts
- readable-jira-comment.ts
- office-authors.ts
- tracking-issue.ts
- release-manifest.ts
- coordination-pump.ts
- pilot-delivery.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- app-config.ts
- maintenance/maintenance.ts
- process.ts
- projects.ts
- jira-attempts.ts
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- installation-token.ts
- copy.ts
- backup-stores.ts
- RecoveryReadEvidence
- owned-artifact.ts
- trial-provider.ts
- readBoundedBytesNoFollowSync
- controller-runtime.ts
- pr-discovery.ts
- return-to-pickup.ts
- Store
- index.tsx
- indeterminate
- .save
- common.cjs
- store/effects.ts
- quota-writer-attribution.ts
- merge-wiki-sync.cjs
- source-scan-archive.ts
- sanitize
- .transaction
- observe-github-merges.ts
- accessibility-sources.ts
- linked-pickup.ts
- features.ts
- credential-spans.ts
- write-boundary.ts
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- engine.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- conversations/conversations.ts
- on-merge-sync.cjs
- source-review-evidence.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- dependencies.ts
- bareSpans
- OfficeSnapshot
- vendor-issue.ts
- contract.ts
- cost-ledger.ts
- poll-timings.ts
- publication.ts
- session-bridge.ts
- harness-baseline.ts
- recovery-read-scope.ts
- MaintenanceRun
- readiness/failed-check-diagnosis.ts
- timed-statements.ts
- vendor-issue-operator.ts
- control-store.ts
- OfficeProject
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- GitHubDelivery
- recovery-cases.ts
- recover-source-scan.ts
- session-scope.ts
- call-ledger.ts
- draft-provenance.ts
- useOfficePreferences.ts
- plans.cjs
- json-layers.ts
- telemetry/report.ts
- security.ts
- audit.ts
- dependabot-tracker-timeline.ts
- continue-access-only-plan.ts
- failed-check-execution.ts
- githubIdentity
- bare-value.ts
- ref_node_child_process
- vendor-readback-action.ts
- spawn-command.ts
- resume-control.ts
- call-scope.ts
- GitHubOperations
- claude-session-inventory.ts
- it-specialist.ts
- serve-graph.cjs
- lessons-view.ts
- reconcile-merges.cjs
- pr-transitions.ts
- QAResultsCard.tsx
- restoreInPlace
- compare-handoffs.ts
- bound-writer.ts
- admit-improvement.ts
- cms-handoff/selection.ts
- TicketJob
- reuse-quality.mjs
- incident-command.ts
- session-coverage.ts
- document.ts
- CTOReview.tsx
- workKey
- project-bindings.ts
- transport.ts
- validate_pr_body.cjs
- judge-resumes.ts
- unit-test-scope.mjs
- inspect.ts
- delivery-ownership.ts
- extract-worker.mjs
- ProjectProgress
- validate_wiki_pr_body.cjs
- JiraWorklogTransport
- DeploymentFence
- evidence-text.ts
- marker-correction.ts
- ref_node_crypto
- command-registry.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- assignment-poll.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 711 edges
2. `TicketJob` - 404 edges
3. `digest()` - 307 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 202 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 154 edges
9. `workKey()` - 153 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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

## Communities (211 total, 10 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (41): [id, job, ...extra], project, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent() (+33 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (32): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), labels, toolActivity(), workerActivity(), boundCodexResult(), ClaudeStream (+24 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (134): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assertParkDecision(), metadataParkRecheck(), Park (+126 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.10
Nodes (52): hasOrdinaryLaneWrite(), retiredStageClaim(), assertCurrent(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+44 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (42): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+34 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (56): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+48 more)

### Community 6 - "coordination.ts"
Cohesion: 0.05
Nodes (41): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), HISTORICAL_ASSIGNEE, humanDefaultAssignee(), completeNativeCheckpoint(), BrainFollowup, Result (+33 more)

### Community 7 - "holdReason"
Cohesion: 0.03
Nodes (242): readOriginalWriter(), inventory(), readArtifact(), requireProof(), SessionRoots, WriterStore, observePrerequisites(), closeoutReceipt() (+234 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (116): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+108 more)

### Community 9 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (32): deliveryMetrics(), median(), DemandSection, ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts() (+24 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 11 - "Library.tsx"
Cohesion: 0.10
Nodes (34): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+26 more)

### Community 12 - "wiki-observation.ts"
Cohesion: 0.13
Nodes (22): commit(), positiveProviderId(), workflowComparison(), recordObservedAction(), wikiRepair, checks, checkWikiMerge(), earlierChecker (+14 more)

### Community 13 - "shared.ts"
Cohesion: 0.04
Nodes (76): recoverCTOInput(), Candidate, ghLogCacheEvidence(), Audit, AuditInput, reconcileCIDiagnosis(), sameAuditInput(), auditLogInput() (+68 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (98): effectiveParkPickup(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), reviewInstructions() (+90 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.06
Nodes (44): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), AssignmentLookups, Binding (+36 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (74): BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState (+66 more)

### Community 17 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (15): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+7 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (59): ReleasedBy, canonical(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+51 more)

### Community 19 - "redactEvidence"
Cohesion: 0.05
Nodes (80): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+72 more)

### Community 20 - "store.ts"
Cohesion: 0.06
Nodes (56): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+48 more)

### Community 21 - "work.ts"
Cohesion: 0.10
Nodes (25): effectiveCause(), REPLACED, repairWaitFor(), ITContext, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness() (+17 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (57): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck, lastFailedMailCheck() (+49 more)

### Community 23 - "record-event.ts"
Cohesion: 0.08
Nodes (40): FixIdentity, onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), bound, Boundary (+32 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (64): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightReads(), decidedFor() (+56 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (70): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark(), finishMetadataPark() (+62 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (39): DrawerNavigation, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), Agent, AzureBuild (+31 more)

### Community 27 - "team-conversation-pump.ts"
Cohesion: 0.10
Nodes (38): assertConversationReadback(), pump(), githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime() (+30 more)

### Community 28 - "authorize.ts"
Cohesion: 0.07
Nodes (46): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+38 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (25): legacyPRInventoryCountError, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+17 more)

### Community 30 - "index.ts"
Cohesion: 0.04
Nodes (79): recordIncidentEvent(), replayed(), readRepairIssue(), incidentsRoute(), packetOf(), resumeSwitch(), SwitchChange, Write (+71 more)

### Community 31 - "deploy.ts"
Cohesion: 0.08
Nodes (55): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+47 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (55): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+47 more)

### Community 33 - ".getEffect"
Cohesion: 0.08
Nodes (28): comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt, SlackMessages (+20 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), incidentId(), mailboxFreeze() (+44 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (57): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+49 more)

### Community 36 - "activeEffectId"
Cohesion: 0.08
Nodes (51): hasLaneEffect(), readBackLegacyLane(), Route, Execute, originalWriterPull(), protectedAlertOriginal(), recognized, activeEffectId() (+43 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 39 - "retire-history.ts"
Cohesion: 0.31
Nodes (7): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), HistoryRetirement, HistoryRetirementIntent

### Community 40 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (31): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), isQAStage() (+23 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (67): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriter() (+59 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (91): nextAttemptAt(), afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded() (+83 more)

### Community 44 - "digest"
Cohesion: 0.11
Nodes (23): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+15 more)

### Community 45 - "projectPolicy"
Cohesion: 0.14
Nodes (24): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+16 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.07
Nodes (68): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+60 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.12
Nodes (37): changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked(), TrialAccess (+29 more)

### Community 49 - "github-delivery.ts"
Cohesion: 0.03
Nodes (143): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+135 more)

### Community 50 - "project-graphql.ts"
Cohesion: 0.10
Nodes (56): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+48 more)

### Community 51 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (44): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), hasPendingDelivery() (+36 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "command.ts"
Cohesion: 0.07
Nodes (52): ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand(), ObserverIO (+44 more)

### Community 54 - "queue-repairs.ts"
Cohesion: 0.05
Nodes (81): Execute, installDependencies(), major(), removeAdoptedClone(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+73 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.09
Nodes (45): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), read() (+37 more)

### Community 56 - "lane-effect.ts"
Cohesion: 0.17
Nodes (30): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite() (+22 more)

### Community 57 - "config.ts"
Cohesion: 0.12
Nodes (36): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, automaticIntakeWait(), confirmBrief(), classifyFeatureFailure() (+28 more)

### Community 58 - "readable-jira-comment.ts"
Cohesion: 0.14
Nodes (25): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+17 more)

### Community 59 - "office-authors.ts"
Cohesion: 0.07
Nodes (62): GitHubAppConfig, bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity(), privateIdentity(), appSelected() (+54 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (77): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow(), AlertIssue (+69 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.11
Nodes (34): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+26 more)

### Community 62 - "coordination-pump.ts"
Cohesion: 0.15
Nodes (34): MergeNotifications, pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+26 more)

### Community 63 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (37): deliveryIntakeBlocker(), intakeControls(), IntakeRequest, approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate() (+29 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (54): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+46 more)

### Community 65 - "Role"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+29 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (110): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+102 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (49): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+41 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (61): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+53 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (137): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+129 more)

### Community 71 - "app-config.ts"
Cohesion: 0.24
Nodes (17): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+9 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (52): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+44 more)

### Community 73 - "process.ts"
Cohesion: 0.05
Nodes (54): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+46 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (70): AlertContext, autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS (+62 more)

### Community 75 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+20 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.06
Nodes (36): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+28 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (57): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+49 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 79 - "installation-token.ts"
Cohesion: 0.11
Nodes (21): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+13 more)

### Community 80 - "copy.ts"
Cohesion: 0.14
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 83 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (21): savedStageCompletion(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli() (+13 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.15
Nodes (35): positive(), repo, requireProof(), sha(), TrialGitHub, web, beforeIssue(), createIssue() (+27 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 86 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+9 more)

### Community 87 - "pr-discovery.ts"
Cohesion: 0.17
Nodes (16): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), publicationClosingQuery, publishedClosingIssues() (+8 more)

### Community 88 - "return-to-pickup.ts"
Cohesion: 0.21
Nodes (16): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+8 more)

### Community 89 - "Store"
Cohesion: 0.10
Nodes (22): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), HandlerRules, OfficeCapacity, PROJECT_LOCAL (+14 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (88): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+80 more)

### Community 91 - "indeterminate"
Cohesion: 0.08
Nodes (44): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+36 more)

### Community 92 - ".save"
Cohesion: 0.08
Nodes (66): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+58 more)

### Community 93 - "common.cjs"
Cohesion: 0.16
Nodes (24): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+16 more)

### Community 94 - "store/effects.ts"
Cohesion: 0.16
Nodes (9): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback, EffectVerification (+1 more)

### Community 95 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+8 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+12 more)

### Community 98 - "sanitize"
Cohesion: 0.13
Nodes (25): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+17 more)

### Community 99 - ".transaction"
Cohesion: 0.11
Nodes (27): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+19 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (31): defaultPickupStatus(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding (+23 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (71): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, WAIT_STATUSES, automaticLane() (+63 more)

### Community 103 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+31 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "write-boundary.ts"
Cohesion: 0.08
Nodes (45): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppReadiness, AMBIENT_TOKENS, appCredential() (+37 more)

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (36): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson() (+28 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.05
Nodes (53): ConversationResultSchema, followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, canFileGithubIssue(), followupAction(), githubFollowupPrompt() (+45 more)

### Community 110 - "engine.ts"
Cohesion: 0.05
Nodes (41): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+33 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 113 - "routing.cjs"
Cohesion: 0.09
Nodes (43): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+35 more)

### Community 114 - "Offices"
Cohesion: 0.15
Nodes (4): hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 116 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (45): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), finishLegacyItReadback() (+37 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, digest(), slugify(), substantive(), fieldSpan() (+22 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (71): original(), baseline, BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+63 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.05
Nodes (104): guidanceExcerpt(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), lessonForProject() (+96 more)

### Community 120 - "original-git.ts"
Cohesion: 0.15
Nodes (37): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), hasCommit() (+29 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+35 more)

### Community 123 - "dependencies.ts"
Cohesion: 0.12
Nodes (33): currentOutbox(), coveredAuthority(), deliveryAdmission(), candidateMatches(), Refusal, compatible(), dependencyEligibility(), DependencyStores (+25 more)

### Community 124 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 125 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (51): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), OwnerSteps (+43 more)

### Community 126 - "vendor-issue.ts"
Cohesion: 0.13
Nodes (18): PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), normalized(), text, vendorFinding (+10 more)

### Community 127 - "contract.ts"
Cohesion: 0.27
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+3 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (36): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+28 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "publication.ts"
Cohesion: 0.12
Nodes (13): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+5 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 133 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): quotaLinkedPR(), openPullInventory(), CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 134 - "MaintenanceRun"
Cohesion: 0.06
Nodes (46): harperReviewed(), maintenanceAction(), CheckpointEligibility, coveredMaintenanceStop(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion() (+38 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.22
Nodes (17): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), readWorkflowBinary() (+9 more)

### Community 136 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 137 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 138 - "control-store.ts"
Cohesion: 0.11
Nodes (13): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+5 more)

### Community 139 - "OfficeProject"
Cohesion: 0.09
Nodes (36): IntakeView, archiveOldReports(), RETAINED_REPORTS, AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+28 more)

### Community 140 - "request.ts"
Cohesion: 0.09
Nodes (53): NOT_LANDED_SETTLE_MS, REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+45 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 143 - "GitHubDelivery"
Cohesion: 0.05
Nodes (91): findingsBlock(), deliveryHumanHeld(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire() (+83 more)

### Community 144 - "recovery-cases.ts"
Cohesion: 0.09
Nodes (32): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+24 more)

### Community 145 - "recover-source-scan.ts"
Cohesion: 0.08
Nodes (36): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+28 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 148 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (43): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+35 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, remoteSlug(), repoRoot(), walk(), association() (+19 more)

### Community 151 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 153 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 154 - "audit.ts"
Cohesion: 0.08
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+34 more)

### Community 155 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 156 - "continue-access-only-plan.ts"
Cohesion: 0.30
Nodes (10): closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+2 more)

### Community 157 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 158 - "githubIdentity"
Cohesion: 0.19
Nodes (16): harnessMergeAttempted(), mergeEffects(), officeMerge(), githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination() (+8 more)

### Community 159 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 161 - "vendor-readback-action.ts"
Cohesion: 0.08
Nodes (42): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+34 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+16 more)

### Community 163 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ActionStores, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 164 - "call-scope.ts"
Cohesion: 0.09
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+31 more)

### Community 165 - "GitHubOperations"
Cohesion: 0.40
Nodes (3): GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "it-specialist.ts"
Cohesion: 0.12
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), diagnosticSnapshot(), recoveryHeld(), recoveryWait() (+13 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "lessons-view.ts"
Cohesion: 0.31
Nodes (10): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Group, summarize(), LessonsView, newest(), recentReports() (+2 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 172 - "QAResultsCard.tsx"
Cohesion: 0.42
Nodes (6): qaResultChanges(), QA_STAGES, qaResults(), qaStatus(), artifact(), Report()

### Community 173 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 174 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 175 - "bound-writer.ts"
Cohesion: 0.10
Nodes (24): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+16 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (73): writerRefused(), writerSuccessor(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+65 more)

### Community 177 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 178 - "TicketJob"
Cohesion: 0.04
Nodes (101): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundResult(), inspect(), pendingQuotaWriter(), activeRetry(), assertNoModelFallback() (+93 more)

### Community 179 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 180 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 181 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 183 - "CTOReview.tsx"
Cohesion: 0.48
Nodes (5): CTOReview(), goalState, InlineText(), reviewExcerpt(), ReviewText()

### Community 184 - "workKey"
Cohesion: 0.05
Nodes (59): NOT_AT_TARGET, placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval() (+51 more)

### Community 185 - "project-bindings.ts"
Cohesion: 0.05
Nodes (60): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema (+52 more)

### Community 186 - "transport.ts"
Cohesion: 0.11
Nodes (26): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog() (+18 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (41): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+33 more)

### Community 189 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 190 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 191 - "delivery-ownership.ts"
Cohesion: 0.33
Nodes (4): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 196 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 197 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 198 - "marker-correction.ts"
Cohesion: 0.06
Nodes (65): readQuotaCandidate(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+57 more)

### Community 199 - "ref_node_crypto"
Cohesion: 0.23
Nodes (13): packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic() (+5 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (40): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), dashboardBindings (+32 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `covered-alert/observe.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `coordination.ts`, `holdReason`, `OfficeSnapshot`, `retrospective-subject.ts`, `wiki-observation.ts`, `shared.ts`, `decide-review.ts`, `knowledge.ts`, `resume-arrivals.ts`, `redactEvidence`, `store.ts`, `work.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `authorize.ts`, `index.ts`, `deploy.ts`, `.getEffect`, `scheduled-work.ts`, `activeEffectId`, `provider-observation.ts`, `retire-history.ts`, `qa/assignment.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `digest`, `projectPolicy`, `ref_zod`, `trial-proof.ts`, `github-delivery.ts`, `project-graphql.ts`, `sign-in-unpark.ts`, `time-scope.ts`, `command.ts`, `queue-repairs.ts`, `restart-writer.ts`, `lane-effect.ts`, `config.ts`, `readable-jira-comment.ts`, `office-authors.ts`, `tracking-issue.ts`, `coordination-pump.ts`, `pilot-delivery.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `maintenance/maintenance.ts`, `process.ts`, `projects.ts`, `jira-attempts.ts`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `copy.ts`, `owned-artifact.ts`, `trial-provider.ts`, `controller-runtime.ts`, `pr-discovery.ts`, `return-to-pickup.ts`, `indeterminate`, `.save`, `store/effects.ts`, `sanitize`, `.transaction`, `observe-github-merges.ts`, `accessibility-sources.ts`, `linked-pickup.ts`, `write-boundary.ts`, `weekly-rollup.ts`, `agents.ts`, `engine.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `conversations/conversations.ts`, `source-review-evidence.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `dependencies.ts`, `OfficeSnapshot`, `vendor-issue.ts`, `cost-ledger.ts`, `publication.ts`, `MaintenanceRun`, `readiness/failed-check-diagnosis.ts`, `control-store.ts`, `OfficeProject`, `request.ts`, `GitHubDelivery`, `recovery-cases.ts`, `recover-source-scan.ts`, `draft-provenance.ts`, `dependabot-tracker-timeline.ts`, `continue-access-only-plan.ts`, `githubIdentity`, `vendor-readback-action.ts`, `GitHubOperations`, `it-specialist.ts`, `bound-writer.ts`, `admit-improvement.ts`, `TicketJob`, `workKey`, `project-bindings.ts`, `judge-resumes.ts`, `inspect.ts`, `ProjectProgress`, `marker-correction.ts`, `ref_node_crypto`, `assignment-poll.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09898989898989899 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `covered-alert/observe.ts`, `digest`, `board-preflight.ts`, `recovery-read-scope.ts`, `coordination.ts`, `holdReason`, `OfficeSnapshot`, `readiness/failed-check-diagnosis.ts`, `retrospective-subject.ts`, `request.ts`, `shared.ts`, `decide-review.ts`, `GitHubDelivery`, `resume-arrivals.ts`, `draft-provenance.ts`, `work.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `githubIdentity`, `.getEffect`, `incidents.ts`, `scheduled-work.ts`, `activeEffectId`, `call-scope.ts`, `ref_node_sqlite`, `QAResultsCard.tsx`, `bound-writer.ts`, `github-delivery.ts`, `project-graphql.ts`, `sign-in-unpark.ts`, `queue-repairs.ts`, `restart-writer.ts`, `lane-effect.ts`, `workKey`, `tracking-issue.ts`, `coordination-pump.ts`, `inspect.ts`, `pilot-delivery.ts`, `ProjectProgress`, `run-retrospective.ts`, `marker-correction.ts`, `officeTime`, `trial-comment.ts`, `pr-discovery.ts`, `return-to-pickup.ts`, `Store`, `observe-github-merges.ts`, `linked-pickup.ts`, `original-git.ts`, `dependencies.ts`, `OfficeSnapshot`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07686274509803921 - nodes in this community are weakly interconnected._
- **Why does `sanitize()` connect `sanitize` to `worker-runtime.ts`, `digest`, `OfficeSnapshot`, `OfficeProject`, `shared.ts`, `GitHubDelivery`, `knowledge.ts`, `resume-arrivals.ts`, `redactEvidence`, `store.ts`, `metadata-recheck-cards.ts`, `security.ts`, `team-conversation-pump.ts`, `service-health.ts`, `index.ts`, `.getEffect`, `vendor-readback-action.ts`, `spawn-command.ts`, `provider-observation.ts`, `ticket-stage-runner.ts`, `trial-proof.ts`, `queue-repairs.ts`, `restart-writer.ts`, `readable-jira-comment.ts`, `pnpm-age-violation.ts`, `marker-correction.ts`, `process.ts`, `daily-cto.ts`, `trial-comment.ts`, `store/effects.ts`, `linked-pickup.ts`, `agents.ts`, `conversations/conversations.ts`, `.emit`, `dependencies.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.045578619945407225 - nodes in this community are weakly interconnected._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10442890442890443 - nodes in this community are weakly interconnected._