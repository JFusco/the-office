# Graph Report - the-office  (2026-12-10)

## Corpus Check
- 1716 files · ~762,204 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9371 nodes · 43174 edges · 202 communities (193 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1342 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a96539f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ref_node_path
- holdReason
- post-conflict-preparation.ts
- write-boundary.ts
- metadata-admission.ts
- activeEffectId
- officeTime
- index.tsx
- superseded-wiki-pr.ts
- handsOff
- PMQueue.tsx
- stage-result-schema.ts
- App.tsx
- request.ts
- GitHubDelivery
- MapView.tsx
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- conversations/conversations.ts
- trial-comment.ts
- ref_node_crypto
- publish-pr.ts
- .transaction
- run.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- TicketJob
- EffectIntent
- ref_node_crypto
- worker-result.ts
- HistoryRefusal
- stopped-record.ts
- backlog-promotion.ts
- daily-cto.ts
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- index.ts
- transition-readback.ts
- readiness/failed-check-diagnosis.ts
- cx
- blocker-followups.ts
- outbox.ts
- delivery-retry.ts
- pickup-owners.ts
- pr-observation-graphql.ts
- marker-correction.ts
- ref_zod
- linked-pickup.ts
- inspect.ts
- security.ts
- covered-alert/observe.ts
- deploy-plan.ts
- agents.ts
- Outbox.tsx
- work.ts
- worker-runtime.ts
- indeterminate
- record-trigger.ts
- investigations/ledger.ts
- metered-runner.ts
- store.ts
- audit.ts
- recovery-read-scope.ts
- assignment-poll.ts
- http/commands.ts
- coordination.ts
- deploy-plan.ts
- accept-stage-result.ts
- GitHubCalls
- Role
- ref_node_sqlite
- FeatureError
- ref_node_child_process
- lesson-issue-ready.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- security.ts
- scheduler.ts
- Offices
- MaintenanceRun
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- knowledge.ts
- routing.ts
- session-bridge.ts
- cms-handoff/ledger.ts
- archive-plan.cjs
- enrollment-gate.ts
- telemetry.ts
- cost-ledger.ts
- intent.ts
- observe-github-merges.ts
- jira-time.ts
- unblock-brief.ts
- restart-writer.ts
- OfficeProject
- backup-stores.ts
- provider-observation.ts
- weekly-rollup.ts
- quota-writer-attribution.ts
- jira-attempts.ts
- session-context-file.ts
- knowledge/routes.ts
- session-context-client.ts
- control-store.ts
- dependency-bots/adopt.ts
- retrospective-subject.ts
- pnpm-age-violation.ts
- on-merge-sync.cjs
- timed-statements.ts
- classify-marked-commits.ts
- TelemetryPanel.tsx
- run-accounting.ts
- source-review-boundary.ts
- features.ts
- time-ledger.ts
- transport.ts
- SourceScanArchive
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- shared.ts
- it-handoff.ts
- session-context-file.ts
- command-registry.ts
- owner-merged-stopped.ts
- projects.ts
- spawn-command.ts
- DeploymentFence
- .emit
- on-merge-sync.cjs
- link-draft-issue.ts
- continue-ownership-read.ts
- source-review-evidence.ts
- accessibility-sources.ts
- useOfficePreferences.ts
- refresh-issue-state.cjs
- reconcileBlockerFollowups
- copy.ts
- call-scope.ts
- pre-tool-command-inventory.ts
- supersedingDelivery
- applyCorrection
- call-ledger.ts
- harness-baseline.ts
- retired-completion.ts
- viewer.js
- dates.cjs
- session-scope.ts
- telemetry/report.ts
- plans.cjs
- RecoveryReadEvidence
- codex-rollout.ts
- OfficeConfigView.tsx
- .check
- Store
- release-unpark.ts
- continue.ts
- reconcile-merges.cjs
- record-quota-writer-settings.ts
- release-marker-policy.ts
- reconcileGitHubWrite
- cms-handoff/selection.ts
- reuse-quality.mjs
- pre-push-boundary.ts
- delivery-subject.ts
- session-coverage.ts
- run-usage.ts
- JiraWorklogTransport
- session-scope.ts
- evidence-text.ts
- serve-graph.cjs
- workflow-log/assignment.ts
- validate_pr_body.cjs
- packed-consumer-pnpm.ts
- claude-session-inventory.ts
- write-credential-scope.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- resume-outcome.ts
- reconcile-merges.cjs
- install-service.mjs
- session-snapshot-cleanup.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 661 edges
2. `TicketJob` - 400 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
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
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts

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

## Communities (202 total, 9 thin omitted)

### Community 0 - "ref_node_path"
Cohesion: 0.03
Nodes (224): qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems (+216 more)

### Community 1 - "holdReason"
Cohesion: 0.05
Nodes (78): idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resumeProviderReviews(), observe(), approveMerge() (+70 more)

### Community 2 - "post-conflict-preparation.ts"
Cohesion: 0.08
Nodes (57): assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication(), verifyInitialDraftConflictPreparation() (+49 more)

### Community 3 - "write-boundary.ts"
Cohesion: 0.04
Nodes (110): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+102 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (154): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), assertMetadataRecheckCardsCurrent(), recoverMetadataPark() (+146 more)

### Community 5 - "activeEffectId"
Cohesion: 0.05
Nodes (131): recheckBasePreflight(), resolveLane(), cardFieldValuesFrom(), cardsAtStatus(), cardStatus(), cardStatusFrom(), Execute, IncompleteCardStatusRead (+123 more)

### Community 6 - "officeTime"
Cohesion: 0.07
Nodes (98): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+90 more)

### Community 7 - "index.tsx"
Cohesion: 0.04
Nodes (121): GoalProgress, officeDate(), lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+113 more)

### Community 8 - "superseded-wiki-pr.ts"
Cohesion: 0.11
Nodes (49): coveredIssueReadback(), closure(), comment(), abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue(), CloseRevalidationError (+41 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (94): admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE (+86 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.05
Nodes (97): writerOutbox(), jiraQueueProgress(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+89 more)

### Community 11 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (41): ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same() (+33 more)

### Community 12 - "App.tsx"
Cohesion: 0.04
Nodes (75): coherentSendReceipt(), Receipt, ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+67 more)

### Community 13 - "request.ts"
Cohesion: 0.07
Nodes (84): wikiInventoryClaim(), WikiInventoryClaimDisplaced, refusal(), MISSING_NATIVE_LINK, observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy() (+76 more)

### Community 14 - "GitHubDelivery"
Cohesion: 0.05
Nodes (79): hasOrdinaryLaneWrite(), DeliveryAuthorityInput, retiredStageClaim(), GitHubDelivery, BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+71 more)

### Community 15 - "MapView.tsx"
Cohesion: 0.04
Nodes (97): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+89 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (79): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+71 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.10
Nodes (57): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, advanceHistoricalPark(), assertParkAuthority() (+49 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.05
Nodes (79): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable(), heldApproachLevels() (+71 more)

### Community 19 - "jiraBinding"
Cohesion: 0.06
Nodes (82): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+74 more)

### Community 20 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (51): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+43 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.09
Nodes (57): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+49 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.07
Nodes (81): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+73 more)

### Community 23 - "publish-pr.ts"
Cohesion: 0.06
Nodes (64): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+56 more)

### Community 24 - ".transaction"
Cohesion: 0.13
Nodes (23): featureItemComplete(), reconcileFeatureCompletion(), automaticEnabled(), automaticFeature(), FeaturePlanningBindings, FeaturePlanningConfig, POLICY_VERSION, recoveryHeld() (+15 more)

### Community 25 - "run.ts"
Cohesion: 0.13
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.05
Nodes (70): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+62 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (54): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap (+46 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (57): automaticPickupStatus(), createFeature(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal(), AssessmentSignals (+49 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.09
Nodes (76): coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), live() (+68 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+56 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (41): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+33 more)

### Community 32 - "TicketJob"
Cohesion: 0.03
Nodes (147): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+139 more)

### Community 33 - "EffectIntent"
Cohesion: 0.09
Nodes (34): PublicationReceipt, OPERATOR_LOGIN, GitHubIssuePublisher, number(), same(), normalized(), text, vendorFinding (+26 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.17
Nodes (25): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+17 more)

### Community 35 - "worker-result.ts"
Cohesion: 0.07
Nodes (47): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), assignmentKnowledge(), committedNotePage(), digest(), lessonText() (+39 more)

### Community 36 - "HistoryRefusal"
Cohesion: 0.06
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.10
Nodes (47): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, improvements(), itInvestigations(), itRecoveries() (+39 more)

### Community 38 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (54): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+46 more)

### Community 39 - "daily-cto.ts"
Cohesion: 0.06
Nodes (37): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+29 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 42 - "incidents.ts"
Cohesion: 0.08
Nodes (52): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+44 more)

### Community 43 - "deploy.ts"
Cohesion: 0.13
Nodes (42): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+34 more)

### Community 44 - "index.ts"
Cohesion: 0.06
Nodes (54): incidentsRoute(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock (+46 more)

### Community 45 - "transition-readback.ts"
Cohesion: 0.08
Nodes (41): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+33 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (25): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+17 more)

### Community 47 - "cx"
Cohesion: 0.05
Nodes (57): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+49 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (44): nativeDeliveryResolved(), recoveryRecord(), followupRecord(), handoff(), heldForRepair(), actionKey(), bindHandoff(), bound() (+36 more)

### Community 49 - "outbox.ts"
Cohesion: 0.06
Nodes (53): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+45 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (56): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+48 more)

### Community 51 - "pickup-owners.ts"
Cohesion: 0.11
Nodes (34): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+26 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (57): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+49 more)

### Community 53 - "marker-correction.ts"
Cohesion: 0.08
Nodes (50): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome (+42 more)

### Community 54 - "ref_zod"
Cohesion: 0.09
Nodes (47): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deploy() (+39 more)

### Community 55 - "linked-pickup.ts"
Cohesion: 0.09
Nodes (36): closesByDirective(), knownDependabotTracker(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), anotherTrackerOwnsPR(), compareCommits() (+28 more)

### Community 56 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 57 - "security.ts"
Cohesion: 0.13
Nodes (28): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+20 more)

### Community 58 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (62): [id, job, ...extra], project, coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject() (+54 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (48): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+40 more)

### Community 60 - "agents.ts"
Cohesion: 0.03
Nodes (105): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+97 more)

### Community 61 - "Outbox.tsx"
Cohesion: 0.08
Nodes (28): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+20 more)

### Community 62 - "work.ts"
Cohesion: 0.10
Nodes (24): stoppedDeliveryTitle(), effectiveCause(), REPLACED, NO_RECORD, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness() (+16 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (50): SlackResultSchema, SlackVerificationSchema, candidateWorkspaceEnvironment(), savedStageCompletion(), assignmentSubject(), lessonPurpose(), LessonSelection, catalogLine() (+42 more)

### Community 64 - "indeterminate"
Cohesion: 0.12
Nodes (44): readQuotaCandidate(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+36 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.09
Nodes (47): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+39 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (24): acceptedCompletionResolution(), investigationCandidates(), investigationId(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+16 more)

### Community 67 - "metered-runner.ts"
Cohesion: 0.08
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+33 more)

### Community 68 - "store.ts"
Cohesion: 0.06
Nodes (52): ConversationRetry, comparableSlackText(), labelIsUrl(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside() (+44 more)

### Community 69 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (44): quotaLinkedPR(), openPullInventory(), CallCounts, currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record (+36 more)

### Community 71 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (44): confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot(), pinCourier, wikiSync (+36 more)

### Community 72 - "http/commands.ts"
Cohesion: 0.10
Nodes (30): configureNotices(), retryRecipientLookup(), bindDiscoveryResume(), DiscoveryResumeInput, scopeNote(), requeueWaitedImplement(), normalizeStatement(), configureKnowledge() (+22 more)

### Community 73 - "coordination.ts"
Cohesion: 0.05
Nodes (34): reconcileNoticeConfirmations(), savePickup(), busy(), placedAfterStop(), requeueReturned(), dependencyCompletionKey(), revisionTime(), completeNativeCheckpoint() (+26 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (37): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+29 more)

### Community 75 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (97): currentBoundWorker(), readBoundRecovery(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+89 more)

### Community 76 - "GitHubCalls"
Cohesion: 0.16
Nodes (6): Runner, GitHubCalls, AppPrincipals, WriteCredential, SelectedWriter, QuotaGovernor

### Community 77 - "Role"
Cohesion: 0.11
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 79 - "FeatureError"
Cohesion: 0.15
Nodes (9): intakeJql(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage(), plain() (+1 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 81 - "lesson-issue-ready.ts"
Cohesion: 0.12
Nodes (22): GitHubOperations, writerRefused(), writerSuccessor(), fileLessonIssue(), find(), verify(), verifyIdentity(), lessonIssueBody() (+14 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+19 more)

### Community 83 - "own-work.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason() (+27 more)

### Community 84 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 86 - "security.ts"
Cohesion: 0.13
Nodes (16): redactUnquoted(), BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText(), POSTGRES_URL (+8 more)

### Community 87 - "scheduler.ts"
Cohesion: 0.15
Nodes (14): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 88 - "Offices"
Cohesion: 0.09
Nodes (10): project, [projectId, jobId, ...extra], file, project, root, InFlightOperations, recoveryReadProject(), projectById() (+2 more)

### Community 89 - "MaintenanceRun"
Cohesion: 0.16
Nodes (18): closingPull(), independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), maintenanceIntakeOwner(), reroutedBeforeEffects(), leftToNextRun() (+10 more)

### Community 90 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+16 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.15
Nodes (32): pendingCoveredBinding(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+24 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.12
Nodes (35): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+27 more)

### Community 93 - "knowledge.ts"
Cohesion: 0.05
Nodes (46): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson() (+38 more)

### Community 94 - "routing.ts"
Cohesion: 0.11
Nodes (22): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+14 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (30): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+22 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 98 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (22): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), FeaturePublisher, publishFeature(), DeliveryPreflight, deliveryPreflight() (+14 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.11
Nodes (24): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+16 more)

### Community 100 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+17 more)

### Community 101 - "intent.ts"
Cohesion: 0.17
Nodes (13): ImplementationDecision, OwnershipRead, entry(), handoffOwnership(), ReadbackOwnerDecision, ImplementationContinuation, ImplementationContinuationInput, ImplementationContinuationRequest (+5 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown() (+32 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.10
Nodes (39): Connection, twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects() (+31 more)

### Community 104 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 105 - "restart-writer.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 106 - "OfficeProject"
Cohesion: 0.13
Nodes (23): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), IntakeView, ownAzureCheck() (+15 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 108 - "provider-observation.ts"
Cohesion: 0.07
Nodes (42): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+34 more)

### Community 109 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (28): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+20 more)

### Community 110 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (17): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+9 more)

### Community 111 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+20 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 113 - "knowledge/routes.ts"
Cohesion: 0.10
Nodes (17): knowledgeActivity(), knowledgeActivityPage(), BrainGraph, BrainNote, BrainReader, CommittedBrain, GraphNode, GraphPage (+9 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 115 - "control-store.ts"
Cohesion: 0.10
Nodes (14): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+6 more)

### Community 116 - "dependency-bots/adopt.ts"
Cohesion: 0.13
Nodes (20): closesIssue(), linkPR(), dependabotPR(), adoptOne(), DependencyBot, Guard, headGuard(), PendingLink (+12 more)

### Community 117 - "retrospective-subject.ts"
Cohesion: 0.16
Nodes (17): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), findSubject(), jobSubject(), RetrospectiveSubject (+9 more)

### Community 118 - "pnpm-age-violation.ts"
Cohesion: 0.23
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+10 more)

### Community 120 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 121 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+27 more)

### Community 123 - "run-accounting.ts"
Cohesion: 0.16
Nodes (18): BoundedRead, done(), readBoundedNoFollow(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), COMPLETION_MAX_BYTES (+10 more)

### Community 124 - "source-review-boundary.ts"
Cohesion: 0.18
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), readBoundedNoFollowSync(), assertSourceReviewCommand(), contains() (+11 more)

### Community 125 - "features.ts"
Cohesion: 0.08
Nodes (42): assertQuestionVisibility(), normalizeRound(), pendingQuestions(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff (+34 more)

### Community 126 - "time-ledger.ts"
Cohesion: 0.20
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 127 - "transport.ts"
Cohesion: 0.13
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 128 - "SourceScanArchive"
Cohesion: 0.09
Nodes (23): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+15 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "shared.ts"
Cohesion: 0.08
Nodes (45): OwnerStepItem, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS (+37 more)

### Community 133 - "it-handoff.ts"
Cohesion: 0.28
Nodes (16): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), existingItHandoff(), queueItHandoff(), certainReceipts(), ConversationState (+8 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+8 more)

### Community 135 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 136 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+12 more)

### Community 137 - "projects.ts"
Cohesion: 0.07
Nodes (52): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeLocation(), projectListScope(), goalEvidencePath(), AlertAssessor, assertAlertAssessors() (+44 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): serviceAppPrincipals, BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure() (+22 more)

### Community 139 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 140 - ".emit"
Cohesion: 0.06
Nodes (45): reconcileConversation(), settleRequestedSlackReplacement(), SlackMessages, settleNotLanded(), rejectStalePromotions(), enqueueCaseReadback(), saveHumanAssignee(), decideImplementation() (+37 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (31): fs, main(), path, { spawnSync }, remoteSlug(), slugify(), fieldSpan(), frontmatterProblems() (+23 more)

### Community 142 - "link-draft-issue.ts"
Cohesion: 0.12
Nodes (30): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult() (+22 more)

### Community 143 - "continue-ownership-read.ts"
Cohesion: 0.29
Nodes (12): continueOwnershipRead(), expiredOwnershipRead(), ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate, readOwnershipCandidate(), ReadOwnershipView (+4 more)

### Community 144 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (54): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+46 more)

### Community 145 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (23): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+15 more)

### Community 146 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "reconcileBlockerFollowups"
Cohesion: 0.38
Nodes (13): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), priorConversationResolution(), recoverItHandoff() (+5 more)

### Community 149 - "copy.ts"
Cohesion: 0.25
Nodes (14): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), absent() (+6 more)

### Community 150 - "call-scope.ts"
Cohesion: 0.14
Nodes (11): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject() (+3 more)

### Community 151 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 152 - "supersedingDelivery"
Cohesion: 0.31
Nodes (8): finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery(), slackHealth()

### Community 153 - "applyCorrection"
Cohesion: 0.30
Nodes (12): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+4 more)

### Community 154 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 155 - "harness-baseline.ts"
Cohesion: 0.21
Nodes (17): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+9 more)

### Community 156 - "retired-completion.ts"
Cohesion: 0.11
Nodes (21): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+13 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.20
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 160 - "telemetry/report.ts"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 161 - "plans.cjs"
Cohesion: 0.11
Nodes (25): substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+17 more)

### Community 163 - "codex-rollout.ts"
Cohesion: 0.24
Nodes (11): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+3 more)

### Community 164 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 165 - ".check"
Cohesion: 0.31
Nodes (5): replacedReadback(), informationalRecovery(), ITSpecialist, delays, recoverAttempt()

### Community 166 - "Store"
Cohesion: 0.04
Nodes (23): GitHubFeaturePublisher, helperTelemetry(), JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow, credentialOptions(), ResumeProject, AzureMonitor (+15 more)

### Community 167 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 168 - "continue.ts"
Cohesion: 0.31
Nodes (6): ContinuationIO, continueImplementation(), nativeIO, assertOwnership(), assertCandidateIdle(), Read

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 170 - "record-quota-writer-settings.ts"
Cohesion: 0.31
Nodes (6): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), recordQuotaWriterSettings(), RunAccounting

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - "reconcileGitHubWrite"
Cohesion: 0.11
Nodes (38): basePreflightLane(), resumeBasePreflightBoard(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+30 more)

### Community 173 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 174 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 175 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (9): Event, exactCommand(), Invocation, localHookCommand(), one(), PushIdentity, retirementBoundary(), TraceRow (+1 more)

### Community 176 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 177 - "session-coverage.ts"
Cohesion: 0.52
Nodes (5): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 178 - "run-usage.ts"
Cohesion: 0.47
Nodes (4): claudeCrashZero(), claudeUsage(), count(), RunUsage

### Community 180 - "session-scope.ts"
Cohesion: 0.12
Nodes (17): Body, DeploymentFenceState, append(), assertNext(), DeployJournalView, DeployStepState, Entry, Header (+9 more)

### Community 181 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "workflow-log/assignment.ts"
Cohesion: 0.17
Nodes (17): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions() (+9 more)

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 187 - "write-credential-scope.ts"
Cohesion: 0.23
Nodes (14): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+6 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 194 - "resume-outcome.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `ref_node_path`, `holdReason`, `post-conflict-preparation.ts`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `superseded-wiki-pr.ts`, `handsOff`, `PMQueue.tsx`, `request.ts`, `GitHubDelivery`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `conversations/conversations.ts`, `trial-comment.ts`, `ref_node_crypto`, `publish-pr.ts`, `.transaction`, `run.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `OfficeScene.tsx`, `maintenance/maintenance.ts`, `TicketJob`, `EffectIntent`, `ref_node_crypto`, `worker-result.ts`, `HistoryRefusal`, `backlog-promotion.ts`, `daily-cto.ts`, `cms-handoff/capture.ts`, `deploy.ts`, `index.ts`, `transition-readback.ts`, `blocker-followups.ts`, `outbox.ts`, `delivery-retry.ts`, `pickup-owners.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `linked-pickup.ts`, `inspect.ts`, `security.ts`, `covered-alert/observe.ts`, `agents.ts`, `worker-runtime.ts`, `indeterminate`, `record-trigger.ts`, `investigations/ledger.ts`, `store.ts`, `audit.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination.ts`, `deploy-plan.ts`, `accept-stage-result.ts`, `FeatureError`, `lesson-issue-ready.ts`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `scheduler.ts`, `Offices`, `MaintenanceRun`, `writer-admission.ts`, `restart-writer.ts`, `knowledge.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `enrollment-gate.ts`, `cost-ledger.ts`, `intent.ts`, `observe-github-merges.ts`, `jira-time.ts`, `restart-writer.ts`, `OfficeProject`, `provider-observation.ts`, `weekly-rollup.ts`, `jira-attempts.ts`, `knowledge/routes.ts`, `control-store.ts`, `dependency-bots/adopt.ts`, `retrospective-subject.ts`, `on-merge-sync.cjs`, `classify-marked-commits.ts`, `run-accounting.ts`, `source-review-boundary.ts`, `features.ts`, `time-ledger.ts`, `shared.ts`, `it-handoff.ts`, `owner-merged-stopped.ts`, `.emit`, `link-draft-issue.ts`, `continue-ownership-read.ts`, `source-review-evidence.ts`, `accessibility-sources.ts`, `reconcileBlockerFollowups`, `copy.ts`, `supersedingDelivery`, `harness-baseline.ts`, `retired-completion.ts`, `release-unpark.ts`, `record-quota-writer-settings.ts`, `reconcileGitHubWrite`, `delivery-subject.ts`, `workflow-log/assignment.ts`, `write-credential-scope.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `ref_node_path` be split into smaller, more focused modules?**
  _Cohesion score 0.025650916104146576 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `ref_node_path`, `holdReason`, `post-conflict-preparation.ts`, `metadata-admission.ts`, `activeEffectId`, `shared.ts`, `officeTime`, `superseded-wiki-pr.ts`, `handsOff`, `owner-merged-stopped.ts`, `PMQueue.tsx`, `request.ts`, `link-draft-issue.ts`, `GitHubDelivery`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `trial-comment.ts`, `call-scope.ts`, `publish-pr.ts`, `retired-completion.ts`, `dispatch-resume.ts`, `worker-result.ts`, `HistoryRefusal`, `stopped-record.ts`, `backlog-promotion.ts`, `release-unpark.ts`, `reconcileGitHubWrite`, `readiness/failed-check-diagnosis.ts`, `delivery-subject.ts`, `outbox.ts`, `delivery-retry.ts`, `pickup-owners.ts`, `marker-correction.ts`, `linked-pickup.ts`, `workflow-log/assignment.ts`, `inspect.ts`, `covered-alert/observe.ts`, `agents.ts`, `work.ts`, `indeterminate`, `record-trigger.ts`, `store.ts`, `audit.ts`, `recovery-read-scope.ts`, `assignment-poll.ts`, `coordination.ts`, `deploy-plan.ts`, `accept-stage-result.ts`, `scheduler.ts`, `writer-admission.ts`, `restart-writer.ts`, `routing.ts`, `observe-github-merges.ts`, `dependency-bots/adopt.ts`, `retrospective-subject.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.05387397677517609 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `ref_node_path`, `holdReason`, `SourceScanArchive`, `write-boundary.ts`, `metadata-admission.ts`, `activeEffectId`, `command-registry.ts`, `request.ts`, `link-draft-issue.ts`, `continue-ownership-read.ts`, `judge-resumes.ts`, `accessibility-sources.ts`, `pilot-delivery.ts`, `jiraBinding`, `source-review-evidence.ts`, `copy.ts`, `ref_node_crypto`, `publish-pr.ts`, `pre-tool-command-inventory.ts`, `call-scope.ts`, `harness-baseline.ts`, `retired-completion.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `TicketJob`, `EffectIntent`, `ref_node_crypto`, `cms-handoff/capture.ts`, `deploy.ts`, `reconcileGitHubWrite`, `index.ts`, `transition-readback.ts`, `cx`, `pickup-owners.ts`, `marker-correction.ts`, `ref_zod`, `security.ts`, `covered-alert/observe.ts`, `deploy-plan.ts`, `agents.ts`, `worker-runtime.ts`, `indeterminate`, `store.ts`, `assignment-poll.ts`, `http/commands.ts`, `coordination.ts`, `GitHubDelivery`, `accept-stage-result.ts`, `FeatureError`, `lesson-issue-ready.ts`, `ticket-evidence.ts`, `MaintenanceRun`, `service-health.ts`, `restart-writer.ts`, `routing.ts`, `session-bridge.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `intent.ts`, `observe-github-merges.ts`, `jira-time.ts`, `provider-observation.ts`, `weekly-rollup.ts`, `jira-attempts.ts`, `knowledge/routes.ts`, `on-merge-sync.cjs`, `time-ledger.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `post-conflict-preparation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07757885763000852 - nodes in this community are weakly interconnected._
- **Should `write-boundary.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.036170212765957444 - nodes in this community are weakly interconnected._