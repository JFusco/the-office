# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1741 files · ~771,740 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9482 nodes · 43615 edges · 202 communities (192 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1355 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `499b0fef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- accept-stage-result.ts
- digest
- activeEffectId
- index.tsx
- HistoryRefusal
- qa/assignment.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- TicketJob
- MapView.tsx
- officeTime
- copy.ts
- decide-review.ts
- provider-observation.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- reconcileGitHubWrite
- bound-writer.ts
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- run-accounting.ts
- ref_node_crypto
- service-health.ts
- demand-facts.ts
- deploy.ts
- OfficeScene.tsx
- holdReason
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- readable-jira-comment.ts
- source-review-evidence.ts
- github-context.ts
- pr-observation-graphql.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- QuestionStepper.tsx
- project-policy.ts
- deploy-command.ts
- ref_zod
- investigations/ledger.ts
- telemetry.ts
- features.ts
- assignment-poll.ts
- coordination.ts
- command.ts
- local-config.ts
- verify-retirement.ts
- dependency-bots/adopt.ts
- call-scope.ts
- run.ts
- time-scope.ts
- effect.ts
- deploy-plan.ts
- sanitize
- dependencies.ts
- scheduled-captures.ts
- record-trigger.ts
- bot-redo/ledger.ts
- writer-admission.ts
- record-trigger.ts
- weekly-rollup.ts
- OfficeSnapshot
- sign-in-unpark.ts
- covered-alert/observe.ts
- local-history.ts
- project-binding-blocks.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- EffectIntent
- jira-time.ts
- release-marker-stop.ts
- accessibility-sources.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- jira-to-do.ts
- server/cli.ts
- publish-pr.ts
- it-specialist.ts
- daily-cto.ts
- .transaction
- Outbox.tsx
- indeterminate
- .emit
- common.cjs
- knowledge.ts
- restart-writer.ts
- merge-wiki-sync.cjs
- security.ts
- write-boundary.ts
- .getEffect
- observe-github-merges.ts
- pnpm-age-violation.ts
- linked-pickup.ts
- notifications.ts
- credential-spans.ts
- recover-it-handoff.ts
- pr-observation-query.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- Store
- Ticket
- session-bridge.ts
- state-parts.ts
- routing.cjs
- store.ts
- learning-events.ts
- work.ts
- on-merge-sync.cjs
- owned-artifact.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- deliveryInputSha256
- pilot-delivery.ts
- dependabot-tracker-timeline.ts
- time-ledger.ts
- json-layers.ts
- cost-ledger.ts
- poll-timings.ts
- unblock-brief.ts
- session-bridge.ts
- harness-baseline.ts
- audit.ts
- project-bindings.ts
- conversations/conversations.ts
- retire-backlogged.ts
- admit-repair-waits.ts
- vendor-readback-action.ts
- OfficeProject
- bot-redo/reconcile.ts
- pre-push-boundary.ts
- session-context-file.ts
- launch-profile.ts
- retire-bot-closed-pr.ts
- jira-attempts.ts
- session-scope.ts
- cx
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- outbox.ts
- pr-observation-shape.ts
- workflow-log/capture.ts
- bare-value.ts
- genuineGap
- resume-control.ts
- command-registry.ts
- ref_node_child_process
- MaintenanceRun
- history-budget.ts
- accounted-write.ts
- pr-transitions.ts
- push-credentials.ts
- claude-session-inventory.ts
- readBoundedBytesNoFollowSync
- repoRoot
- provider-evidence.ts
- reconcile-merges.cjs
- ServiceHealthPanel.tsx
- refresh-issue-state.cjs
- request.ts
- github-progress-action.ts
- record-quota-writer-settings.ts
- CommittedBrain
- spawn-command.ts
- shared.ts
- bounded-diagnostics.ts
- retire-history.ts
- JiraWorklogTransport
- packed-consumer-pnpm.ts
- admit-improvement.ts
- validate_wiki_pr_body.cjs
- install-service.mjs
- evidence-text.ts
- validate_pr_body.cjs
- SessionBridge
- unit-test-scope.mjs
- extract-worker.mjs
- ticket-evidence.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- session-snapshot-cleanup.ts
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 668 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 190 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 149 edges
9. `StageResult` - 145 edges
10. `workKey()` - 135 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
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

## Communities (202 total, 10 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (21): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+13 more)

### Community 1 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (63): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+55 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (149): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), stagePrompt(), hasUncertainEffects(), acceptedConflictUpdate() (+141 more)

### Community 3 - "activeEffectId"
Cohesion: 0.07
Nodes (78): basePreflightLane(), resumeBasePreflightBoard(), readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+70 more)

### Community 4 - "index.tsx"
Cohesion: 0.06
Nodes (95): lessonDecisionState(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), authors, FeatureConversation(), ApprovalPreview() (+87 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.11
Nodes (40): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+32 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (25): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+17 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (55): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+47 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (99): jiraQueueProgress(), nextStage(), failedCheckUrl(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+91 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (56): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+48 more)

### Community 10 - "TicketJob"
Cohesion: 0.03
Nodes (143): BasePreflightBoardRetry, readQuotaCandidate(), writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+135 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.04
Nodes (93): KnowledgeActivity, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+85 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (104): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+96 more)

### Community 13 - "copy.ts"
Cohesion: 0.12
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): ClaimStore, RefusalPickupParkFailure, assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+92 more)

### Community 15 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+17 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (76): OfficeProposal, RetrospectiveRecord, WeeklyRollup, keyOf(), LessonReviewProvider(), finish(), start(), sendingKey() (+68 more)

### Community 17 - "index.ts"
Cohesion: 0.05
Nodes (62): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+54 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (70): canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+62 more)

### Community 19 - "reconcileGitHubWrite"
Cohesion: 0.07
Nodes (68): defaultPickupStatus(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+60 more)

### Community 20 - "bound-writer.ts"
Cohesion: 0.10
Nodes (27): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey(), currentSubscription() (+19 more)

### Community 21 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (76): capabilityBlockedReviews(), latestReviews(), writerOutbox(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+68 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, GraphNode (+30 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (72): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+64 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (87): AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+79 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (39): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LessonSelection (+31 more)

### Community 27 - "run-accounting.ts"
Cohesion: 0.08
Nodes (41): BoundedRead, attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt() (+33 more)

### Community 28 - "ref_node_crypto"
Cohesion: 0.05
Nodes (94): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+86 more)

### Community 29 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 30 - "demand-facts.ts"
Cohesion: 0.15
Nodes (16): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), clip(), MISSED_QUERY_LIMIT (+8 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (70): Body, DeploymentFenceState, fenceTokenDigest(), absentAdmission(), compareAdmissions(), StoreDatabase, ControllerEffects, controllerEffects() (+62 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (56): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+48 more)

### Community 33 - "holdReason"
Cohesion: 0.04
Nodes (213): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+205 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (43): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+35 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest() (+38 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+43 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "readable-jira-comment.ts"
Cohesion: 0.10
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.05
Nodes (78): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+70 more)

### Community 40 - "github-context.ts"
Cohesion: 0.07
Nodes (62): idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resumeProviderReviews(), observe(), approveMerge() (+54 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.26
Nodes (14): headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), isOid(), prIdentity() (+6 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.09
Nodes (51): privateInventory(), backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput, BackupInventory, backupStores() (+43 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (57): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+49 more)

### Community 44 - "QuestionStepper.tsx"
Cohesion: 0.20
Nodes (16): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRound, FeatureRoundAuthor, draftKey(), readDraft() (+8 more)

### Community 45 - "project-policy.ts"
Cohesion: 0.07
Nodes (49): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+41 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (58): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+50 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (60): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+52 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (34): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+26 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 50 - "features.ts"
Cohesion: 0.05
Nodes (64): FeatureErrorCode, RecoveryDecision, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+56 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (68): noticeState(), queueMergeNotice(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+60 more)

### Community 52 - "coordination.ts"
Cohesion: 0.04
Nodes (56): reconcileNoticeConfirmations(), savePickup(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), validatePrerequisites(), completeNativeCheckpoint() (+48 more)

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (37): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, Checkpoint, checkpoint() (+29 more)

### Community 54 - "local-config.ts"
Cohesion: 0.11
Nodes (30): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+22 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.45
Nodes (9): matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), fixedHandoffObservation(), matchesFixedObservation(), coverageRows(), verifyRetirement() (+1 more)

### Community 56 - "dependency-bots/adopt.ts"
Cohesion: 0.12
Nodes (31): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), openDependabotPulls() (+23 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.04
Nodes (85): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+77 more)

### Community 58 - "run.ts"
Cohesion: 0.12
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 60 - "effect.ts"
Cohesion: 0.09
Nodes (58): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+50 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (43): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+35 more)

### Community 62 - "sanitize"
Cohesion: 0.13
Nodes (25): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS (+17 more)

### Community 63 - "dependencies.ts"
Cohesion: 0.09
Nodes (39): unreplayableQuotaWriter(), requeueSpentPreflight(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission(), originalAlertClaimRows(), assertRefusalBinding() (+31 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (52): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), createFeature(), assessmentSignal() (+44 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.11
Nodes (42): DeliverySlot, label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+34 more)

### Community 66 - "bot-redo/ledger.ts"
Cohesion: 0.36
Nodes (11): assertAutomationEffects(), belongsTo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+3 more)

### Community 67 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.11
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+29 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (32): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+24 more)

### Community 70 - "OfficeSnapshot"
Cohesion: 0.09
Nodes (45): DailyCTOSummary, displayAgentTask(), LiveAgentTask(), Props, RunningTask(), text(), AzureBuild, OfficeSnapshot (+37 more)

### Community 71 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (23): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 72 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (26): coveredAuthority(), coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert(), observeOriginal(), coveredSubjects() (+18 more)

### Community 73 - "local-history.ts"
Cohesion: 0.12
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 74 - "project-binding-blocks.ts"
Cohesion: 0.17
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (34): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+26 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (35): quotaLinkedPR(), openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap (+27 more)

### Community 77 - "EffectIntent"
Cohesion: 0.08
Nodes (64): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+56 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 79 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (20): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), blockOnReleaseMarker() (+12 more)

### Community 80 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (52): qualify(), disqualifiedPlacements, initialBacklogStatus(), maintenancePolicies(), boardStatusIdentity(), previouslyAssigned(), actionable(), affectedScopes (+44 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 82 - "own-work.ts"
Cohesion: 0.06
Nodes (57): nextAttemptAt(), finishedSubjectResolution(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap(), consecutiveSetupStops(), Counted, SETUP_STOP_CAP (+49 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.12
Nodes (31): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+23 more)

### Community 84 - "jira-to-do.ts"
Cohesion: 0.20
Nodes (16): enumerateIntakeList(), inPickupOrder(), IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+8 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.12
Nodes (29): retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), createdContentSha256() (+21 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (42): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+34 more)

### Community 89 - ".transaction"
Cohesion: 0.07
Nodes (28): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), wakeFeature(), recoverFeatures(), Clock, PROJECT_LOCAL, fifo() (+20 more)

### Community 90 - "Outbox.tsx"
Cohesion: 0.07
Nodes (43): FeatureQuestionProjection, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+35 more)

### Community 91 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 92 - ".emit"
Cohesion: 0.07
Nodes (65): enumerateIntakeBoard(), Intake, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential (+57 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.07
Nodes (32): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, BRAIN_SCOPE, retired() (+24 more)

### Community 95 - "restart-writer.ts"
Cohesion: 0.12
Nodes (33): quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+25 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 98 - "write-boundary.ts"
Cohesion: 0.04
Nodes (87): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+79 more)

### Community 99 - ".getEffect"
Cohesion: 0.11
Nodes (26): GitHubOperations, executeGitHubWrite(), writerRefused(), writerSuccessor(), firstLane(), instruction(), LaneMove, move() (+18 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "pnpm-age-violation.ts"
Cohesion: 0.25
Nodes (14): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+6 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (86): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+78 more)

### Community 103 - "notifications.ts"
Cohesion: 0.07
Nodes (39): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+31 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.33
Nodes (16): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+8 more)

### Community 106 - "pr-observation-query.ts"
Cohesion: 0.14
Nodes (14): ChildRequest, CHILD_PAGE, HEAD_QUERY, MAX_SUITES, NODE_LIMIT, PR_PAGE, REVIEW_PAGE, REVIEWS_QUERY (+6 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread(), postedProjects() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "Store"
Cohesion: 0.04
Nodes (37): CorrectionStep, GitHubFeaturePublisher, JiraFeaturePublisher, boundGitHubRunner(), ResumeProject, enableNightly(), Assessment, BrainStatusSchema (+29 more)

### Community 110 - "Ticket"
Cohesion: 0.18
Nodes (9): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest(), missingRetestDispositions(), ReleasablePilot (+1 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.12
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (25): snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow (+17 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "store.ts"
Cohesion: 0.04
Nodes (44): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ConversationRetry, reconcileConversation(), QuestionNotifications, intakeLocation() (+36 more)

### Community 115 - "learning-events.ts"
Cohesion: 0.23
Nodes (14): captureLearning(), recordLearningOpportunity(), captureMaintenanceStep(), recordAcceptedKnowledge(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult (+6 more)

### Community 116 - "work.ts"
Cohesion: 0.13
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, NONE, ProjectReadiness, AssignmentResult, BlockedCause, CompletionCondition (+11 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (25): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), sourceGap, BoundedBytes, done() (+17 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.18
Nodes (14): INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), MAINTENANCE, MAX_LESSONS, normalPath() (+6 more)

### Community 120 - "original-git.ts"
Cohesion: 0.16
Nodes (31): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+23 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.07
Nodes (41): configureNotices(), retryRecipientLookup(), lookupSentNothing(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback() (+33 more)

### Community 123 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (85): readBoundRecovery(), readBoundResult(), inspect(), hasOrdinaryLaneWrite(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput (+77 more)

### Community 124 - "pilot-delivery.ts"
Cohesion: 0.16
Nodes (34): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+26 more)

### Community 125 - "dependabot-tracker-timeline.ts"
Cohesion: 0.23
Nodes (12): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+4 more)

### Community 126 - "time-ledger.ts"
Cohesion: 0.20
Nodes (17): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, ScopeRow, clearUnsent(), dueUnsent() (+9 more)

### Community 127 - "json-layers.ts"
Cohesion: 0.25
Nodes (10): unitsFrom(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE (+2 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): NOT_LANDED_SETTLE_MS, captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "audit.ts"
Cohesion: 0.14
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 134 - "project-bindings.ts"
Cohesion: 0.06
Nodes (55): ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+47 more)

### Community 135 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (52): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+44 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.13
Nodes (25): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+17 more)

### Community 137 - "admit-repair-waits.ts"
Cohesion: 0.07
Nodes (58): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+50 more)

### Community 138 - "vendor-readback-action.ts"
Cohesion: 0.24
Nodes (13): ActionState, vendorReadbackInvestigation(), vendorReadbackInvestigationAlias(), vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint(), VENDOR_READBACK_DONE (+5 more)

### Community 139 - "OfficeProject"
Cohesion: 0.11
Nodes (34): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+26 more)

### Community 140 - "bot-redo/reconcile.ts"
Cohesion: 0.20
Nodes (25): observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo() (+17 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "launch-profile.ts"
Cohesion: 0.24
Nodes (8): config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata, KnowledgeDocumentText

### Community 144 - "retire-bot-closed-pr.ts"
Cohesion: 0.24
Nodes (12): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+4 more)

### Community 145 - "jira-attempts.ts"
Cohesion: 0.12
Nodes (23): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+15 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 147 - "cx"
Cohesion: 0.10
Nodes (38): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText() (+30 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 153 - "outbox.ts"
Cohesion: 0.07
Nodes (48): ctoInputIdentityMatches(), ctoInputRecovered(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+40 more)

### Community 154 - "pr-observation-shape.ts"
Cohesion: 0.35
Nodes (13): failPRInventory(), ObservedPR, enumValue(), graphqlPR(), mapped(), member(), MERGEABLE, PR_STATES (+5 more)

### Community 155 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 156 - "bare-value.ts"
Cohesion: 0.25
Nodes (13): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+5 more)

### Community 157 - "genuineGap"
Cohesion: 0.21
Nodes (12): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nextAssignmentAt(), nonStringSpans(), ordered() (+4 more)

### Community 158 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "MaintenanceRun"
Cohesion: 0.10
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 162 - "history-budget.ts"
Cohesion: 0.20
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, Execute, MarkerCheckInput

### Community 163 - "accounted-write.ts"
Cohesion: 0.36
Nodes (8): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), originalClaimIds(), subjectEffects(), matchesRedo()

### Community 164 - "pr-transitions.ts"
Cohesion: 0.39
Nodes (6): withGitHubOperation(), closingDirectives(), restPR(), Api, terminalPRs(), GitHubPR

### Community 165 - "push-credentials.ts"
Cohesion: 0.19
Nodes (14): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+6 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "readBoundedBytesNoFollowSync"
Cohesion: 0.13
Nodes (16): Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+8 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (25): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+17 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "request.ts"
Cohesion: 0.15
Nodes (23): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl(), readBackRedo() (+15 more)

### Community 174 - "github-progress-action.ts"
Cohesion: 0.32
Nodes (4): legacyPRInventoryCountError, PRInventoryError, credentialFailure, GitHubState

### Community 175 - "record-quota-writer-settings.ts"
Cohesion: 0.36
Nodes (5): comparable(), EvidenceOutcome, recordRunEvidence(), recordQuotaWriterSettings(), RunAccounting

### Community 177 - "spawn-command.ts"
Cohesion: 0.12
Nodes (24): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+16 more)

### Community 178 - "shared.ts"
Cohesion: 0.03
Nodes (115): recoverCTOInput(), outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+107 more)

### Community 179 - "bounded-diagnostics.ts"
Cohesion: 0.40
Nodes (5): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened()

### Community 180 - "retire-history.ts"
Cohesion: 0.31
Nodes (8): readHistoryScope(), enqueueHistoryRetirement(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), HistoryRetirement, HistoryRetirementIntent

### Community 183 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 184 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 185 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 186 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "SessionBridge"
Cohesion: 0.33
Nodes (7): SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 191 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (45): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+37 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 217 - "agents.ts"
Cohesion: 0.05
Nodes (61): ConversationResultSchema, followupReadOnly(), itChatPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, canFileGithubIssue(), followupAction() (+53 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `accept-stage-result.ts`, `digest`, `activeEffectId`, `HistoryRefusal`, `run-retrospective.ts`, `TicketJob`, `copy.ts`, `decide-review.ts`, `provider-observation.ts`, `index.ts`, `resume-arrivals.ts`, `reconcileGitHubWrite`, `bound-writer.ts`, `judge-resumes.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `run-accounting.ts`, `ref_node_crypto`, `demand-facts.ts`, `deploy.ts`, `OfficeScene.tsx`, `holdReason`, `scheduled-work.ts`, `blocker-followups.ts`, `readable-jira-comment.ts`, `source-review-evidence.ts`, `github-context.ts`, `pr-observation-graphql.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `project-policy.ts`, `ref_zod`, `investigations/ledger.ts`, `features.ts`, `assignment-poll.ts`, `coordination.ts`, `command.ts`, `verify-retirement.ts`, `dependency-bots/adopt.ts`, `run.ts`, `time-scope.ts`, `effect.ts`, `sanitize`, `dependencies.ts`, `scheduled-captures.ts`, `bot-redo/ledger.ts`, `writer-admission.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `OfficeSnapshot`, `sign-in-unpark.ts`, `covered-alert/observe.ts`, `readiness/failed-check-diagnosis.ts`, `EffectIntent`, `jira-time.ts`, `release-marker-stop.ts`, `accessibility-sources.ts`, `own-work.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `daily-cto.ts`, `.transaction`, `indeterminate`, `.emit`, `restart-writer.ts`, `write-boundary.ts`, `.getEffect`, `observe-github-merges.ts`, `linked-pickup.ts`, `notifications.ts`, `recover-it-handoff.ts`, `Ticket`, `session-bridge.ts`, `state-parts.ts`, `store.ts`, `learning-events.ts`, `owned-artifact.ts`, `lesson-selection.ts`, `original-git.ts`, `http/commands.ts`, `deliveryInputSha256`, `pilot-delivery.ts`, `dependabot-tracker-timeline.ts`, `time-ledger.ts`, `cost-ledger.ts`, `audit.ts`, `project-bindings.ts`, `conversations/conversations.ts`, `retire-backlogged.ts`, `admit-repair-waits.ts`, `OfficeProject`, `bot-redo/reconcile.ts`, `retire-bot-closed-pr.ts`, `jira-attempts.ts`, `telemetry/report.ts`, `outbox.ts`, `workflow-log/capture.ts`, `MaintenanceRun`, `history-budget.ts`, `accounted-write.ts`, `push-credentials.ts`, `ServiceHealthPanel.tsx`, `request.ts`, `record-quota-writer-settings.ts`, `shared.ts`, `retire-history.ts`, `admit-improvement.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `accept-stage-result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06022282445046673 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `accept-stage-result.ts`, `digest`, `activeEffectId`, `HistoryRefusal`, `audit.ts`, `conversations/conversations.ts`, `retire-backlogged.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `bot-redo/reconcile.ts`, `officeTime`, `decide-review.ts`, `retire-bot-closed-pr.ts`, `App.tsx`, `resume-arrivals.ts`, `reconcileGitHubWrite`, `bound-writer.ts`, `stopped-record.ts`, `delivery-retry.ts`, `outbox.ts`, `worker-runtime.ts`, `metadata-recheck-cards.ts`, `workflow-log/capture.ts`, `holdReason`, `history-budget.ts`, `accounted-write.ts`, `scheduled-work.ts`, `github-context.ts`, `ServiceHealthPanel.tsx`, `request.ts`, `shared.ts`, `assignment-poll.ts`, `coordination.ts`, `verify-retirement.ts`, `dependency-bots/adopt.ts`, `call-scope.ts`, `effect.ts`, `dependencies.ts`, `scheduled-captures.ts`, `bot-redo/ledger.ts`, `writer-admission.ts`, `record-trigger.ts`, `sign-in-unpark.ts`, `covered-alert/observe.ts`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `EffectIntent`, `release-marker-stop.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `.transaction`, `restart-writer.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `notifications.ts`, `original-git.ts`, `deliveryInputSha256`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.038329368226275445 - nodes in this community are weakly interconnected._
- **Why does `DeploymentFence` connect `index.ts` to `store.ts`, `deploy.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.06574923547400612 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05569469290399523 - nodes in this community are weakly interconnected._