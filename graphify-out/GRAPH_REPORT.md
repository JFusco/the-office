# Graph Report - the-office  (2026-12-11)

## Corpus Check
- 1723 files · ~765,052 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9412 nodes · 43347 edges · 200 communities (192 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1349 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e1b02502`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- holdReason
- tracking-issue.ts
- MapView.tsx
- app-config.ts
- digest
- project-graphql.ts
- officeTime
- index.tsx
- incidents/routes.ts
- handsOff
- PMQueue.tsx
- report-evidence.ts
- App.tsx
- superseded-wiki-pr.ts
- metadata-park-words.ts
- index.ts
- judge-resumes.ts
- metadata-recheck-cards.ts
- pilot-delivery.ts
- jiraBinding
- team-conversation-pump.ts
- trial-comment.ts
- features.ts
- TicketJob
- operationPaths
- provider-observation.ts
- credential-spans.ts
- run-retrospective.ts
- scheduled-captures.ts
- dispatch-resume.ts
- OfficeScene.tsx
- maintenance/maintenance.ts
- route-activation.ts
- EffectIntent
- pre-tool-vendor-readback.ts
- assignments.ts
- activeEffectId
- stopped-record.ts
- backlog-promotion.ts
- sanitize
- pre-tool-command-inventory.py
- cms-handoff/capture.ts
- incidents.ts
- deploy.ts
- api-routes.ts
- Ticket
- readiness/failed-check-diagnosis.ts
- redactEvidence
- blocker-followups.ts
- cms-handoff/ledger.ts
- delivery-retry.ts
- ref_node_path
- pr-observation-graphql.ts
- eligible.ts
- ref_zod
- Conversation.tsx
- workflow-log/capture.ts
- azure.ts
- recover-it-handoff.ts
- deploy-plan.ts
- agents.ts
- lesson-digest.ts
- work.ts
- worker-runtime.ts
- original-git.ts
- record-trigger.ts
- investigations/ledger.ts
- call-scope.ts
- GitHubDelivery
- audit.ts
- recovery-read-scope.ts
- coordination.ts
- notifications.ts
- projects.ts
- deploy-plan.ts
- Store
- prompts/conversations.ts
- Role
- ref_node_sqlite
- .emit
- ref_node_child_process
- admit-improvement.ts
- ticket-evidence.ts
- own-work.ts
- common.cjs
- state-parts.ts
- ref_node_crypto
- config.ts
- Offices
- weekly-rollup.ts
- service-health.ts
- writer-admission.ts
- restart-writer.ts
- Execute
- proof-comment.ts
- session-bridge.ts
- MaintenanceRun
- archive-plan.cjs
- store/effects.ts
- unpublished-candidate.ts
- cost-ledger.ts
- security.ts
- observe-github-merges.ts
- jira-time.ts
- identity-runtime.ts
- accessibility-sources.ts
- run-accounting.ts
- backup-stores.ts
- marker-correction-task.ts
- retry-binding.ts
- vendor-issue-operator.ts
- it-report.ts
- session-context-file.ts
- contract.ts
- session-context-client.ts
- original-claims.ts
- outbox.ts
- time-scope.ts
- draft-retry.ts
- on-merge-sync.cjs
- daily-cto.ts
- indeterminate
- TelemetryPanel.tsx
- source-scan-archive.ts
- deployment-fence.ts
- QuestionStepper.tsx
- telemetry/report.ts
- inspect.ts
- write-boundary.ts
- poll-timings.ts
- harness-baseline.ts
- session-bridge.ts
- normalize-question.ts
- JiraIssuePublisher
- session-context-file.ts
- ITDeskBlockers.tsx
- quota-writer-attribution.ts
- local-config.ts
- spawn-command.ts
- CommittedBrain
- scheduler.ts
- on-merge-sync.cjs
- pre-push-boundary.ts
- .activeClaims
- source-review-evidence.ts
- marker-correction.ts
- preferences-store.ts
- refresh-issue-state.cjs
- lesson-selection.ts
- release-marker-stop.ts
- sign-in-unpark.ts
- live-reach.ts
- harness-parked-card.ts
- evidence-text.ts
- improvement-incident.ts
- retired-completion.ts
- viewer.js
- publish-pr.ts
- session-scope.ts
- jira-stage.ts
- plans.cjs
- timed-statements.ts
- assignment-poll.ts
- vendor-readback-action.ts
- shared.ts
- reconcile-merges.cjs
- release-marker-policy.ts
- .getEffect
- OfficeConfigView.tsx
- knowledge.ts
- workflow-log/assignment.ts
- resume-control.ts
- source-review-boundary.ts
- validate_pr_body.cjs
- excerpts.ts
- claude-session-inventory.ts
- dependabot-tracker-timeline.ts
- github.ts
- extract-worker.mjs
- merge-wiki-sync.cjs
- push-credentials.ts
- session-coverage.ts
- reconcile-merges.cjs
- jira-attempts.ts
- session-snapshot-cleanup.ts
- unsent-time.ts
- base-preflight-read.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts
- server/cli.ts
- reuse-quality.mjs
- restoreInPlace
- command-registry.ts
- unblock-brief.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 665 edges
2. `TicketJob` - 404 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 220 edges
5. `command()` - 188 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 170 edges
8. `OfficeSnapshot` - 145 edges
9. `StageResult` - 144 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `TicketTimeline()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (200 total, 8 thin omitted)

### Community 0 - "holdReason"
Cohesion: 0.03
Nodes (150): observePrerequisites(), partialLocalCleanupCandidate(), continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof() (+142 more)

### Community 1 - "tracking-issue.ts"
Cohesion: 0.13
Nodes (30): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+22 more)

### Community 2 - "MapView.tsx"
Cohesion: 0.04
Nodes (95): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+87 more)

### Community 3 - "app-config.ts"
Cohesion: 0.12
Nodes (25): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+17 more)

### Community 4 - "digest"
Cohesion: 0.05
Nodes (121): metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision() (+113 more)

### Community 5 - "project-graphql.ts"
Cohesion: 0.07
Nodes (77): recheckBasePreflight(), hasLaneEffect(), readBackLegacyLane(), Route, Lane, MOVABLE, resolveLane(), cardsAtStatus() (+69 more)

### Community 6 - "officeTime"
Cohesion: 0.05
Nodes (129): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+121 more)

### Community 7 - "index.tsx"
Cohesion: 0.04
Nodes (106): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), outboxStop(), groups, ctoInputFailure(), OutboxCTOInput(), recover() (+98 more)

### Community 8 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (53): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+45 more)

### Community 9 - "handsOff"
Cohesion: 0.06
Nodes (85): assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), quotaWriterReview(), verifyQuotaWriterReview(), compactSteps() (+77 more)

### Community 10 - "PMQueue.tsx"
Cohesion: 0.05
Nodes (96): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+88 more)

### Community 11 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 12 - "App.tsx"
Cohesion: 0.04
Nodes (67): OfficeProposal, RetrospectiveRecord, WeeklyRollup, keyOf(), LessonReviewProvider(), finish(), start(), sendingKey() (+59 more)

### Community 13 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (142): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), abandon(), assertOpenSnapshot(), awaitingContainment(), closeIssue() (+134 more)

### Community 14 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 15 - "index.ts"
Cohesion: 0.07
Nodes (26): close(), config, itSpecialist, loadedRevision, offices, releaseLock, server, serviceHealth (+18 more)

### Community 16 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 17 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (83): ProjectCard, AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+75 more)

### Community 18 - "pilot-delivery.ts"
Cohesion: 0.06
Nodes (68): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), jiraRepairable() (+60 more)

### Community 19 - "jiraBinding"
Cohesion: 0.06
Nodes (84): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+76 more)

### Community 20 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (32): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+24 more)

### Community 21 - "trial-comment.ts"
Cohesion: 0.10
Nodes (42): CommentReceipt, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial() (+34 more)

### Community 22 - "features.ts"
Cohesion: 0.06
Nodes (82): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+74 more)

### Community 23 - "TicketJob"
Cohesion: 0.03
Nodes (150): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), readBoundResult(), writerRestartInstruction(), removeAdoptedClone(), findingsBlock(), namedRepairIds() (+142 more)

### Community 24 - "operationPaths"
Cohesion: 0.15
Nodes (22): exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus, Digest, RollbackFacts, acquireDeployLock() (+14 more)

### Community 25 - "provider-observation.ts"
Cohesion: 0.08
Nodes (41): correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure (+33 more)

### Community 26 - "credential-spans.ts"
Cohesion: 0.06
Nodes (66): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+58 more)

### Community 27 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (49): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+41 more)

### Community 28 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (62): automaticPickupStatus(), createFeature(), assertEnrollable(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+54 more)

### Community 29 - "dispatch-resume.ts"
Cohesion: 0.12
Nodes (61): DeliveryAuthorityInput, canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint() (+53 more)

### Community 30 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (53): CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker(), CTORoom() (+45 more)

### Community 31 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (38): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+30 more)

### Community 32 - "route-activation.ts"
Cohesion: 0.16
Nodes (26): appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal(), revokeRoute(), RouteChange (+18 more)

### Community 33 - "EffectIntent"
Cohesion: 0.11
Nodes (25): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, number() (+17 more)

### Community 34 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (33): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+25 more)

### Community 35 - "assignments.ts"
Cohesion: 0.10
Nodes (31): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, guidanceExcerpt(), KnowledgeContext (+23 more)

### Community 36 - "activeEffectId"
Cohesion: 0.04
Nodes (113): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+105 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (84): capabilityBlockedReviews(), latestReviews(), currentOutbox(), decidedFor(), WriterEvidence, followupAction(), boundedEvidence(), BARE_CREDENTIAL (+76 more)

### Community 38 - "backlog-promotion.ts"
Cohesion: 0.06
Nodes (96): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+88 more)

### Community 39 - "sanitize"
Cohesion: 0.08
Nodes (30): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+22 more)

### Community 40 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 41 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 42 - "incidents.ts"
Cohesion: 0.09
Nodes (43): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+35 more)

### Community 43 - "deploy.ts"
Cohesion: 0.11
Nodes (40): abandon(), advance(), deploy(), DEPLOY_STEPS, DeployFacts, append(), assertNext(), deployJournalPath() (+32 more)

### Community 44 - "api-routes.ts"
Cohesion: 0.12
Nodes (32): incidentsRoute(), resumeSwitch(), respond(), implementationPreview(), implementationContinuationRoute(), goalHistory(), PORT, ROOT (+24 more)

### Community 45 - "Ticket"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 46 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (50): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+42 more)

### Community 47 - "redactEvidence"
Cohesion: 0.06
Nodes (62): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+54 more)

### Community 48 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), followupReadOnly() (+53 more)

### Community 49 - "cms-handoff/ledger.ts"
Cohesion: 0.14
Nodes (24): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+16 more)

### Community 50 - "delivery-retry.ts"
Cohesion: 0.15
Nodes (29): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+21 more)

### Community 51 - "ref_node_path"
Cohesion: 0.03
Nodes (213): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+205 more)

### Community 52 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody() (+43 more)

### Community 53 - "eligible.ts"
Cohesion: 0.18
Nodes (16): unreplayableQuotaWriter(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, live(), retirementHold(), retirementRecords() (+8 more)

### Community 54 - "ref_zod"
Cohesion: 0.11
Nodes (34): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+26 more)

### Community 55 - "Conversation.tsx"
Cohesion: 0.09
Nodes (36): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+28 more)

### Community 56 - "workflow-log/capture.ts"
Cohesion: 0.16
Nodes (17): auditGhOptions, captureWorkflowLog(), writerGap(), logDestination(), config(), ghLaunchProfile(), verify(), image() (+9 more)

### Community 57 - "azure.ts"
Cohesion: 0.11
Nodes (31): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+23 more)

### Community 58 - "recover-it-handoff.ts"
Cohesion: 0.27
Nodes (19): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), touchesUnsettled() (+11 more)

### Community 59 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (43): runningRevision(), runningRevision(), DATA, runtimeRevision(), BackupEntry, BackupInput, BackupInventory, backupStores() (+35 more)

### Community 60 - "agents.ts"
Cohesion: 0.05
Nodes (50): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, featureDeliveryContext(), githubFollowupPrompt(), implementationWorkerContext(), jiraIntakePrompt(), jiraReconcilePrompt() (+42 more)

### Community 61 - "lesson-digest.ts"
Cohesion: 0.27
Nodes (9): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+1 more)

### Community 62 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, repairWaitFor(), sameStop(), BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness() (+13 more)

### Community 63 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (60): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), assertBriefingScope(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES (+52 more)

### Community 64 - "original-git.ts"
Cohesion: 0.13
Nodes (38): ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+30 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+31 more)

### Community 66 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+41 more)

### Community 67 - "call-scope.ts"
Cohesion: 0.05
Nodes (65): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+57 more)

### Community 68 - "GitHubDelivery"
Cohesion: 0.04
Nodes (85): queueMergeNotice(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), GitHubDelivery, mergedByOwner() (+77 more)

### Community 69 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 70 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (43): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap (+35 more)

### Community 71 - "coordination.ts"
Cohesion: 0.05
Nodes (41): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), BrainFollowup, checkpointOutcome(), Outcome, queueCheckpointRetry() (+33 more)

### Community 72 - "notifications.ts"
Cohesion: 0.07
Nodes (37): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+29 more)

### Community 73 - "projects.ts"
Cohesion: 0.13
Nodes (15): LEGACY_JIRA_CONNECTION, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+7 more)

### Community 74 - "deploy-plan.ts"
Cohesion: 0.08
Nodes (43): stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+35 more)

### Community 75 - "Store"
Cohesion: 0.03
Nodes (56): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, major() (+48 more)

### Community 76 - "prompts/conversations.ts"
Cohesion: 0.16
Nodes (13): ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, boundedDiagnostics(), Diagnostics (+5 more)

### Community 77 - "Role"
Cohesion: 0.12
Nodes (39): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+31 more)

### Community 78 - "ref_node_sqlite"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 79 - ".emit"
Cohesion: 0.07
Nodes (47): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal (+39 more)

### Community 80 - "ref_node_child_process"
Cohesion: 0.08
Nodes (29): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+21 more)

### Community 81 - "admit-improvement.ts"
Cohesion: 0.13
Nodes (21): GitHubOperations, writerRefused(), writerSuccessor(), admitImprovement(), improvementEligible(), fileLessonIssue(), find(), verify() (+13 more)

### Community 82 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (38): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+30 more)

### Community 83 - "own-work.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+24 more)

### Community 84 - "common.cjs"
Cohesion: 0.09
Nodes (40): main(), parse(), connections(), fs, main(), path, fs, main() (+32 more)

### Community 85 - "state-parts.ts"
Cohesion: 0.14
Nodes (13): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), joinParts(), PartRow, SavedSelection (+5 more)

### Community 86 - "ref_node_crypto"
Cohesion: 0.12
Nodes (24): packedConsumerPnpmRepair(), sha256(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches() (+16 more)

### Community 87 - "config.ts"
Cohesion: 0.10
Nodes (47): compatible(), issueKey(), validatePrerequisites(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), reserveReplacement() (+39 more)

### Community 88 - "Offices"
Cohesion: 0.06
Nodes (27): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ConversationRetry, reconcileConversation(), QuestionNotifications, leadershipContext() (+19 more)

### Community 89 - "weekly-rollup.ts"
Cohesion: 0.09
Nodes (34): learningMetrics(), BRAIN_SCOPE, SUBJECT, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResult, RollupResultSchema (+26 more)

### Community 90 - "service-health.ts"
Cohesion: 0.06
Nodes (49): OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext (+41 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.24
Nodes (22): conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding(), coveringDeliveryOwnsAlert() (+14 more)

### Community 92 - "restart-writer.ts"
Cohesion: 0.10
Nodes (40): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal() (+32 more)

### Community 93 - "Execute"
Cohesion: 0.09
Nodes (39): Execute, readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DEPENDABOT, DependabotPR (+31 more)

### Community 94 - "proof-comment.ts"
Cohesion: 0.28
Nodes (16): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+8 more)

### Community 95 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 96 - "MaintenanceRun"
Cohesion: 0.14
Nodes (19): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray() (+11 more)

### Community 97 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 98 - "store/effects.ts"
Cohesion: 0.16
Nodes (9): featureEffectGate(), EffectOperation, EffectReadback, EffectUncertainError, EffectVerification, verification(), WriterRefused, EffectVerificationReason (+1 more)

### Community 99 - "unpublished-candidate.ts"
Cohesion: 0.38
Nodes (5): Candidate, readUnpublishedCheckout(), Candidate, ownerCompletionCheckout(), ReturnPublication

### Community 100 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 101 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 102 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 103 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 104 - "identity-runtime.ts"
Cohesion: 0.10
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+16 more)

### Community 105 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (29): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+21 more)

### Community 106 - "run-accounting.ts"
Cohesion: 0.07
Nodes (50): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+42 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 108 - "marker-correction-task.ts"
Cohesion: 0.15
Nodes (25): applyCorrection(), moveBranch(), retain(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun (+17 more)

### Community 109 - "retry-binding.ts"
Cohesion: 0.29
Nodes (14): iso(), planDeliveryRetry(), bindRetry(), freshRetry(), inScope(), queuedDetail(), scopedRetry(), withdrawRetry() (+6 more)

### Community 110 - "vendor-issue-operator.ts"
Cohesion: 0.23
Nodes (15): changeDigest(), hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object() (+7 more)

### Community 111 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 112 - "session-context-file.ts"
Cohesion: 0.15
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 113 - "contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 115 - "original-claims.ts"
Cohesion: 0.29
Nodes (11): ClaimStore, originalClaimIds(), originalClaims(), retiredStageClaim(), admissionMarker(), ClaimStore, hasDispatchEvidence(), originalAlertClaimRows() (+3 more)

### Community 116 - "outbox.ts"
Cohesion: 0.08
Nodes (37): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox() (+29 more)

### Community 117 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 118 - "draft-retry.ts"
Cohesion: 0.27
Nodes (9): BOARD_STOP, boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref(), retryable(), retryableMarkerStop() (+1 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.10
Nodes (30): fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+22 more)

### Community 120 - "daily-cto.ts"
Cohesion: 0.07
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 121 - "indeterminate"
Cohesion: 0.12
Nodes (32): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+24 more)

### Community 122 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): TelemetryReport, displayAgentTask(), withoutElapsed(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild (+32 more)

### Community 123 - "source-scan-archive.ts"
Cohesion: 0.12
Nodes (14): CaptureRecipient, maximumSealedCapture, archiveBinding, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact (+6 more)

### Community 124 - "deployment-fence.ts"
Cohesion: 0.16
Nodes (12): assertToken(), Body, DeploymentFence, DeploymentFenceState, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS (+4 more)

### Community 125 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 126 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 127 - "inspect.ts"
Cohesion: 0.19
Nodes (14): checkPrivateLogFile(), FileIdentity, directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants(), hasAclGrants() (+6 more)

### Community 128 - "write-boundary.ts"
Cohesion: 0.15
Nodes (21): GitHubAppConfig, appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, appToken(), bindingOf(), claimRefusal(), executeGitHubWrite() (+13 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 130 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 132 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 133 - "JiraIssuePublisher"
Cohesion: 0.22
Nodes (3): contentSchema(), JiraIssuePublisher, publicationDescription()

### Community 134 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 135 - "ITDeskBlockers.tsx"
Cohesion: 0.21
Nodes (15): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+7 more)

### Community 136 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (24): readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt() (+16 more)

### Community 137 - "local-config.ts"
Cohesion: 0.07
Nodes (53): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration() (+45 more)

### Community 138 - "spawn-command.ts"
Cohesion: 0.16
Nodes (14): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+6 more)

### Community 140 - "scheduler.ts"
Cohesion: 0.15
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 141 - "on-merge-sync.cjs"
Cohesion: 0.15
Nodes (29): fs, main(), path, { spawnSync }, hasSymlinkComponent(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 142 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (9): Event, exactCommand(), Invocation, localHookCommand(), one(), PushIdentity, retirementBoundary(), TraceRow (+1 more)

### Community 143 - ".activeClaims"
Cohesion: 0.10
Nodes (31): OwnershipRead, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), continueOwnershipRead() (+23 more)

### Community 144 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (56): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+48 more)

### Community 145 - "marker-correction.ts"
Cohesion: 0.15
Nodes (22): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+14 more)

### Community 146 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 147 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 148 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (24): LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+16 more)

### Community 149 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (22): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+14 more)

### Community 150 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (24): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery() (+16 more)

### Community 151 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 152 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 153 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 155 - "improvement-incident.ts"
Cohesion: 0.90
Nodes (4): distinct(), identity(), improvementIncident(), improvementIncidentKey()

### Community 156 - "retired-completion.ts"
Cohesion: 0.13
Nodes (18): BrainStatusSchema, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion, digest (+10 more)

### Community 157 - "viewer.js"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 158 - "publish-pr.ts"
Cohesion: 0.08
Nodes (41): CARD_STATUS_QUERY, retryRead(), publicationClosingQuery, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), pushArguments() (+33 more)

### Community 159 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 160 - "jira-stage.ts"
Cohesion: 0.06
Nodes (60): jiraChatPrompt(), jiraReadbackPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor(), readbackDispatchGuidance() (+52 more)

### Community 161 - "plans.cjs"
Cohesion: 0.15
Nodes (23): remoteSlug(), substantive(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover() (+15 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.22
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 166 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (47): requeueSpentPreflight(), promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+39 more)

### Community 167 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (30): deliveryMetrics(), median(), maintenanceSubject(), MaintenanceSubjectFacts, maintenanceKey(), azurePrUrl(), findSubject(), jobSubject() (+22 more)

### Community 168 - "shared.ts"
Cohesion: 0.04
Nodes (130): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), inspect(), pendingQuotaWriter(), activeRetry(), assertNoModelFallback(), enterBoundRetry() (+122 more)

### Community 169 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 172 - ".getEffect"
Cohesion: 0.07
Nodes (84): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+76 more)

### Community 173 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 175 - "knowledge.ts"
Cohesion: 0.07
Nodes (49): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), BrainNote, GraphNode, GraphPage, hash (+41 more)

### Community 178 - "workflow-log/assignment.ts"
Cohesion: 0.27
Nodes (12): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+4 more)

### Community 179 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 180 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 184 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 185 - "excerpts.ts"
Cohesion: 0.39
Nodes (5): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory()

### Community 186 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 188 - "dependabot-tracker-timeline.ts"
Cohesion: 0.13
Nodes (17): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+9 more)

### Community 189 - "github.ts"
Cohesion: 0.09
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option (+20 more)

### Community 190 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 191 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (25): countPaths(), { execFileSync }, failing, isId(), mergeWikiSync(), replay(), settle(), replayConflict() (+17 more)

### Community 192 - "push-credentials.ts"
Cohesion: 0.32
Nodes (10): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+2 more)

### Community 193 - "session-coverage.ts"
Cohesion: 0.43
Nodes (6): completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 195 - "reconcile-merges.cjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 198 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+20 more)

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "unsent-time.ts"
Cohesion: 0.20
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), clearUnsent(), dueUnsent() (+6 more)

### Community 203 - "base-preflight-read.ts"
Cohesion: 0.28
Nodes (14): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), unsettledFor() (+6 more)

### Community 205 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 206 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 216 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 219 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 220 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `holdReason`, `tracking-issue.ts`, `digest`, `project-graphql.ts`, `handsOff`, `PMQueue.tsx`, `superseded-wiki-pr.ts`, `judge-resumes.ts`, `metadata-recheck-cards.ts`, `pilot-delivery.ts`, `jiraBinding`, `team-conversation-pump.ts`, `trial-comment.ts`, `features.ts`, `TicketJob`, `provider-observation.ts`, `run-retrospective.ts`, `scheduled-captures.ts`, `dispatch-resume.ts`, `maintenance/maintenance.ts`, `route-activation.ts`, `EffectIntent`, `pre-tool-vendor-readback.ts`, `assignments.ts`, `activeEffectId`, `stopped-record.ts`, `backlog-promotion.ts`, `sanitize`, `cms-handoff/capture.ts`, `api-routes.ts`, `Ticket`, `readiness/failed-check-diagnosis.ts`, `redactEvidence`, `blocker-followups.ts`, `cms-handoff/ledger.ts`, `delivery-retry.ts`, `ref_node_path`, `pr-observation-graphql.ts`, `eligible.ts`, `azure.ts`, `recover-it-handoff.ts`, `agents.ts`, `worker-runtime.ts`, `original-git.ts`, `record-trigger.ts`, `investigations/ledger.ts`, `GitHubDelivery`, `audit.ts`, `coordination.ts`, `notifications.ts`, `deploy-plan.ts`, `prompts/conversations.ts`, `.emit`, `admit-improvement.ts`, `ticket-evidence.ts`, `own-work.ts`, `state-parts.ts`, `ref_node_crypto`, `config.ts`, `Offices`, `weekly-rollup.ts`, `service-health.ts`, `writer-admission.ts`, `restart-writer.ts`, `Execute`, `proof-comment.ts`, `session-bridge.ts`, `MaintenanceRun`, `store/effects.ts`, `unpublished-candidate.ts`, `cost-ledger.ts`, `observe-github-merges.ts`, `jira-time.ts`, `identity-runtime.ts`, `accessibility-sources.ts`, `run-accounting.ts`, `marker-correction-task.ts`, `retry-binding.ts`, `original-claims.ts`, `outbox.ts`, `time-scope.ts`, `draft-retry.ts`, `on-merge-sync.cjs`, `daily-cto.ts`, `indeterminate`, `inspect.ts`, `write-boundary.ts`, `ITDeskBlockers.tsx`, `scheduler.ts`, `.activeClaims`, `source-review-evidence.ts`, `marker-correction.ts`, `lesson-selection.ts`, `release-marker-stop.ts`, `sign-in-unpark.ts`, `improvement-incident.ts`, `retired-completion.ts`, `publish-pr.ts`, `jira-stage.ts`, `assignment-poll.ts`, `vendor-readback-action.ts`, `shared.ts`, `.getEffect`, `knowledge.ts`, `workflow-log/assignment.ts`, `source-review-boundary.ts`, `dependabot-tracker-timeline.ts`, `github.ts`, `push-credentials.ts`, `jira-attempts.ts`, `unsent-time.ts`, `base-preflight-read.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03424735464785528 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `holdReason`, `digest`, `project-graphql.ts`, `officeTime`, `handsOff`, `PMQueue.tsx`, `scheduler.ts`, `superseded-wiki-pr.ts`, `App.tsx`, `metadata-recheck-cards.ts`, `marker-correction.ts`, `team-conversation-pump.ts`, `release-marker-stop.ts`, `sign-in-unpark.ts`, `harness-parked-card.ts`, `dispatch-resume.ts`, `publish-pr.ts`, `activeEffectId`, `stopped-record.ts`, `backlog-promotion.ts`, `assignment-poll.ts`, `shared.ts`, `vendor-readback-action.ts`, `.getEffect`, `readiness/failed-check-diagnosis.ts`, `knowledge.ts`, `delivery-retry.ts`, `ref_node_path`, `workflow-log/assignment.ts`, `eligible.ts`, `original-git.ts`, `record-trigger.ts`, `call-scope.ts`, `GitHubDelivery`, `audit.ts`, `recovery-read-scope.ts`, `coordination.ts`, `notifications.ts`, `deploy-plan.ts`, `base-preflight-read.ts`, `Store`, `.emit`, `service-health.ts`, `writer-admission.ts`, `restart-writer.ts`, `Execute`, `proof-comment.ts`, `unpublished-candidate.ts`, `observe-github-merges.ts`, `marker-correction-task.ts`, `retry-binding.ts`, `original-claims.ts`, `outbox.ts`, `draft-retry.ts`, `inspect.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `tracking-issue.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12762762762762764 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `holdReason`, `digest`, `project-graphql.ts`, `incidents/routes.ts`, `superseded-wiki-pr.ts`, `index.ts`, `.activeClaims`, `marker-correction.ts`, `pilot-delivery.ts`, `jiraBinding`, `source-review-evidence.ts`, `features.ts`, `TicketJob`, `provider-observation.ts`, `retired-completion.ts`, `publish-pr.ts`, `maintenance/maintenance.ts`, `EffectIntent`, `pre-tool-vendor-readback.ts`, `shared.ts`, `cms-handoff/capture.ts`, `api-routes.ts`, `Ticket`, `redactEvidence`, `knowledge.ts`, `cms-handoff/ledger.ts`, `ref_node_path`, `resume-control.ts`, `ref_zod`, `azure.ts`, `deploy-plan.ts`, `agents.ts`, `github.ts`, `worker-runtime.ts`, `original-git.ts`, `call-scope.ts`, `GitHubDelivery`, `jira-attempts.ts`, `coordination.ts`, `notifications.ts`, `.emit`, `admit-improvement.ts`, `ticket-evidence.ts`, `ref_node_crypto`, `Offices`, `service-health.ts`, `command-registry.ts`, `restart-writer.ts`, `session-bridge.ts`, `cost-ledger.ts`, `jira-time.ts`, `identity-runtime.ts`, `accessibility-sources.ts`, `on-merge-sync.cjs`, `source-scan-archive.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `MapView.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0363433044450657 - nodes in this community are weakly interconnected._
- **Should `app-config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12258064516129032 - nodes in this community are weakly interconnected._