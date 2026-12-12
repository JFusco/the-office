# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1726 files · ~765,000 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9396 nodes · 43255 edges · 195 communities (183 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1348 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b1c90887`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workKey
- github-delivery.ts
- digest
- project-graphql.ts
- index.tsx
- covered-alert/observe.ts
- stage-result-schema.ts
- demand-facts.ts
- OfficeSnapshot
- run-retrospective.ts
- CommandFailure
- constellation-runtime.ts
- officeTime
- shared.ts
- hasUncertainEffects
- engine.ts
- App.tsx
- index.ts
- ref_node_crypto
- dashboard-identity.ts
- restoreInPlace
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- backlog-promotion.ts
- features/workflow.ts
- service-health.ts
- github.ts
- deploy.ts
- OfficeScene.tsx
- artifact
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- jiraBinding
- source-review-evidence.ts
- dependabot-tracker-timeline.ts
- pr-observation-graphql.ts
- backup-stores.ts
- ticket-stage-runner.ts
- pendingRounds
- resume-control.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- run-accounting.ts
- EffectIntent
- assignment-poll.ts
- MaintenanceRun
- Coordinator
- local-history.ts
- verify-retirement.ts
- process.ts
- call-scope.ts
- rate-limit-samples.ts
- time-scope.ts
- tracking-issue.ts
- release-manifest.ts
- sanitize
- currentAssignment
- scheduled-captures.ts
- record-trigger.ts
- quota-governor.ts
- closeout-supervision-proof.ts
- record-trigger.ts
- FeatureWorkflow
- TimeBook.tsx
- source-scan-archive.ts
- vendor-readback-ownership.ts
- server/cli.ts
- identity-runtime.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- deploy-plan.ts
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- route-activation.ts
- controller-runtime.ts
- publish-pr.ts
- it-specialist.ts
- daily-cto.ts
- offices.ts
- Outbox.tsx
- indeterminate
- store/effects.ts
- common.cjs
- knowledge.ts
- salvage-worktree.ts
- merge-wiki-sync.cjs
- incident-command.ts
- app-config.ts
- write-boundary.ts
- observe-github-merges.ts
- ref_zod
- linked-pickup.ts
- notifications.ts
- credential-spans.ts
- conversations/conversations.ts
- highestStableAtLeast
- backup-stores.ts
- audit-plan-candidates.cjs
- RecoveryReadEvidence
- session-bridge.ts
- timed-statements.ts
- routing.cjs
- session-context-client.ts
- .getEffect
- work.ts
- on-merge-sync.cjs
- owned-artifact.ts
- Conversation.tsx
- original-git.ts
- archive-plan.cjs
- http/commands.ts
- projectPolicy
- pilot-delivery.ts
- draft-provenance.ts
- OfficeConfigView.tsx
- cost-ledger.ts
- poll-timings.ts
- command
- session-bridge.ts
- harness-baseline.ts
- audit.ts
- agents.ts
- team-conversation-pump.ts
- retire-backlogged.ts
- validate_wiki_pr_body.cjs
- json-layers.ts
- azure.ts
- request.ts
- session-context-file.ts
- bare-value.ts
- security.ts
- Execute
- session-scope.ts
- document.ts
- recorded-gh-command.ts
- useOfficePreferences.ts
- plans.cjs
- statusField
- telemetry/report.ts
- quota-writer-attribution.ts
- workflow-log/capture.ts
- github-context.ts
- quotedSpans
- command-registry.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- weekly-rollup.ts
- activeEffectId
- push-destination.ts
- projects.ts
- readBoundedBytesNoFollowSync
- serve-graph.cjs
- provider-evidence.ts
- reconcile-merges.cjs
- ITDeskBlockers.tsx
- refresh-issue-state.cjs
- release-marker-policy.ts
- interrupted-work-recovery.ts
- spawn-command.ts
- GitHubDelivery
- sign-in-unpark.ts
- admit-improvement.ts
- metadata-park-words.ts
- packed-consumer-pnpm.ts
- coordination.ts
- validate_pr_body.cjs
- claude-session-inventory.ts
- features.ts
- ref_node_url
- extract-worker.mjs
- inspect.ts
- harnessDelivers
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
- source-review-boundary.ts
- .emit

## God Nodes (most connected - your core abstractions)
1. `Store` - 664 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 189 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 146 edges
9. `StageResult` - 145 edges
10. `workKey()` - 133 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (195 total, 12 thin omitted)

### Community 0 - "workKey"
Cohesion: 0.08
Nodes (41): notOwned(), resumeLinkedDelivery(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible() (+33 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (149): currentBoundWorker(), readBoundRecovery(), readBoundResult(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+141 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (126): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, metadataParkRecheck(), Park (+118 more)

### Community 3 - "project-graphql.ts"
Cohesion: 0.07
Nodes (73): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+65 more)

### Community 4 - "index.tsx"
Cohesion: 0.04
Nodes (124): ChatMarkdown(), lessonDecisionState(), ChatMarkdown, MessageText(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision() (+116 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (53): coveredAuthority(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryLimits, historyLimits, HistoryRefusal (+45 more)

### Community 6 - "stage-result-schema.ts"
Cohesion: 0.05
Nodes (61): ApproachSchema, declaredReviewInputSchema, heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS (+53 more)

### Community 7 - "demand-facts.ts"
Cohesion: 0.08
Nodes (38): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+30 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (106): ADOPTION_STALLED_MS, BacklogPromotionAction, WriterReads, writerOutbox(), jiraQueueProgress(), deliveryRoles, JiraQueueProgress, TicketProgress (+98 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (61): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+53 more)

### Community 10 - "CommandFailure"
Cohesion: 0.10
Nodes (21): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 11 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (59): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget() (+51 more)

### Community 12 - "officeTime"
Cohesion: 0.05
Nodes (139): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+131 more)

### Community 13 - "shared.ts"
Cohesion: 0.03
Nodes (130): outputs, ReleasedBy, candidateIdentity(), candidateSlug(), Execute, assessmentDomain, hash, payload (+122 more)

### Community 14 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (95): APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+87 more)

### Community 15 - "engine.ts"
Cohesion: 0.06
Nodes (15): noQuotaHold, ResumeProject, AzureMonitor, JiraOperations, checkMail(), drainMail(), requestMail(), enableNightly() (+7 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (73): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+65 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (70): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+62 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.12
Nodes (62): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume() (+54 more)

### Community 19 - "dashboard-identity.ts"
Cohesion: 0.29
Nodes (7): boundDashboard(), dashboardBindings, dashboardReasons, ProviderIssue, pinCourierAccount(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit()

### Community 20 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 21 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (64): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+56 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (67): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest(), fingerprint() (+59 more)

### Community 23 - "assignments.ts"
Cohesion: 0.06
Nodes (41): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainOverlap, brainOverlap(), clip(), fits() (+33 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (57): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+49 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (76): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+68 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (35): candidateWorkspaceEnvironment(), assignmentSubject(), ModelRoute, labels, toolActivity(), workerActivity(), boundCodexArguments(), boundCodexResult() (+27 more)

### Community 27 - "backlog-promotion.ts"
Cohesion: 0.18
Nodes (22): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+14 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.08
Nodes (58): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges() (+50 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (23): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers (+15 more)

### Community 30 - "github.ts"
Cohesion: 0.08
Nodes (26): githubProgressAction(), resolveGitHubInventoryAction(), boardReadFailure(), refusedByRateLimit(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field (+18 more)

### Community 31 - "deploy.ts"
Cohesion: 0.13
Nodes (36): abandon(), advance(), DeployContext, DeployTimings, deploy(), DEPLOY_STEPS, DeployFacts, startDeployJournal() (+28 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 33 - "artifact"
Cohesion: 0.03
Nodes (224): assessOriginal(), privatePath(), readOriginalWriter(), inventory(), readArtifact(), requireProof(), closeoutReceipt(), readAttestedLeadResult() (+216 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (61): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+53 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (51): dueSlackReread(), rereadUncertainSlack(), runningRevision(), settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot() (+43 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "jiraBinding"
Cohesion: 0.06
Nodes (52): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+44 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (63): original(), assertActionableFinding(), sourceReview(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+55 more)

### Community 40 - "dependabot-tracker-timeline.ts"
Cohesion: 0.14
Nodes (20): CommentReceipt, dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches() (+12 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (42): ChildRequest, headCheckRuns(), failPRInventory(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages (+34 more)

### Community 42 - "backup-stores.ts"
Cohesion: 0.16
Nodes (17): ActiveRelease, readActiveRelease(), BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE, schemaOf() (+9 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+55 more)

### Community 44 - "pendingRounds"
Cohesion: 0.26
Nodes (14): confirmBrief(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), pendingQuestions(), canReleaseOrdinary(), offerOrdinaryRelease() (+6 more)

### Community 45 - "resume-control.ts"
Cohesion: 0.29
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 46 - "deploy-command.ts"
Cohesion: 0.08
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+46 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (52): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), investigationEvidence(), investigationEvidenceDigests() (+44 more)

### Community 49 - "run-accounting.ts"
Cohesion: 0.07
Nodes (48): comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CodexRollout, HELPER_STDOUT_MAX_BYTES, helperAccounting(), CacheWriteDuration (+40 more)

### Community 50 - "EffectIntent"
Cohesion: 0.08
Nodes (39): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, number() (+31 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.08
Nodes (41): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+33 more)

### Community 52 - "MaintenanceRun"
Cohesion: 0.05
Nodes (57): metadataParkAction(), projectOutbox(), item(), syncOutbox(), sameOwnerSteps(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+49 more)

### Community 54 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.08
Nodes (33): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assessmentSubject(), matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence() (+25 more)

### Community 56 - "process.ts"
Cohesion: 0.12
Nodes (34): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+26 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.08
Nodes (46): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+38 more)

### Community 58 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (15): GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope, withWriteCredential(), iso() (+7 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.08
Nodes (45): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+37 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (62): coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue() (+54 more)

### Community 61 - "release-manifest.ts"
Cohesion: 0.15
Nodes (20): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+12 more)

### Community 62 - "sanitize"
Cohesion: 0.07
Nodes (47): az(), correlatedBuild(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow() (+39 more)

### Community 63 - "currentAssignment"
Cohesion: 0.04
Nodes (114): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+106 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+36 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+28 more)

### Community 66 - "quota-governor.ts"
Cohesion: 0.19
Nodes (10): CORE_RESERVE, PROBE_INTERVAL_MS, QuotaGate, QuotaGovernor, QuotaRefusal, RefusalDeadline, quotaRefusal(), retryAfterMs() (+2 more)

### Community 67 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (39): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+31 more)

### Community 70 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (31): TelemetryReport, AzureBuild, CostBar(), coverage(), tokens(), usd(), KpiTiles(), command() (+23 more)

### Community 71 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (18): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 72 - "vendor-readback-ownership.ts"
Cohesion: 0.44
Nodes (7): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim(), vendorCheckpointMirror()

### Community 74 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (53): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+45 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.10
Nodes (44): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), ActiveEntry, QualifyEntry, RouteEntry (+36 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.06
Nodes (58): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+50 more)

### Community 79 - "deploy-plan.ts"
Cohesion: 0.16
Nodes (25): Body, DeploymentFenceState, fenceTokenDigest(), operationPaths(), planDeployment(), createDeployToken(), readDeployToken(), removeDeployToken() (+17 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (37): maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime() (+29 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "own-work.ts"
Cohesion: 0.07
Nodes (46): nextAttemptAt(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure() (+38 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (57): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+49 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.21
Nodes (22): appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute(), proofRefusal(), revokeRoute(), RouteChange (+14 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (18): projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+10 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.08
Nodes (51): NOT_AT_TARGET, activeRetry(), readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead() (+43 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.08
Nodes (38): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved() (+30 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.05
Nodes (45): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+37 more)

### Community 89 - "offices.ts"
Cohesion: 0.10
Nodes (21): ConversationRetry, leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), DELIVERY_CONCURRENCY, LOCAL_BINDINGS, OfficeCapacity (+13 more)

### Community 90 - "Outbox.tsx"
Cohesion: 0.09
Nodes (24): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+16 more)

### Community 91 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 92 - "store/effects.ts"
Cohesion: 0.06
Nodes (74): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+66 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.05
Nodes (54): curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson() (+46 more)

### Community 95 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 98 - "app-config.ts"
Cohesion: 0.13
Nodes (26): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+18 more)

### Community 99 - "write-boundary.ts"
Cohesion: 0.11
Nodes (26): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+18 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 101 - "ref_zod"
Cohesion: 0.33
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 102 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (67): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+59 more)

### Community 103 - "notifications.ts"
Cohesion: 0.08
Nodes (32): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+24 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.07
Nodes (35): BareValue, AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE (+27 more)

### Community 105 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (35): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+27 more)

### Community 106 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.09
Nodes (10): QuestionNotifications, seedOfficeLessons(), file, project, root, InFlightOperations, recoveryReadProject(), projectById() (+2 more)

### Community 115 - ".getEffect"
Cohesion: 0.05
Nodes (88): AdmissionOwners, disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), DashboardDisposition, dashboardDisposition(), observeDashboard(), Assignment (+80 more)

### Community 116 - "work.ts"
Cohesion: 0.11
Nodes (23): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+15 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, slugify(), substantive(), fieldSpan(), frontmatterProblems() (+22 more)

### Community 118 - "owned-artifact.ts"
Cohesion: 0.18
Nodes (15): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), invocationSource(), sections, BoundedBytes, BoundedRead (+7 more)

### Community 119 - "Conversation.tsx"
Cohesion: 0.15
Nodes (17): FeatureRound, ConversationDraft, handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), draftKey(), readDraft() (+9 more)

### Community 120 - "original-git.ts"
Cohesion: 0.17
Nodes (29): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+21 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - "http/commands.ts"
Cohesion: 0.10
Nodes (29): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), normalizeStatement(), configureKnowledge(), declineLessonIssue() (+21 more)

### Community 123 - "projectPolicy"
Cohesion: 0.13
Nodes (23): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+15 more)

### Community 124 - "pilot-delivery.ts"
Cohesion: 0.16
Nodes (34): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+26 more)

### Community 125 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 127 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+19 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "command"
Cohesion: 0.05
Nodes (85): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+77 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "audit.ts"
Cohesion: 0.14
Nodes (23): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+15 more)

### Community 134 - "agents.ts"
Cohesion: 0.03
Nodes (99): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+91 more)

### Community 135 - "team-conversation-pump.ts"
Cohesion: 0.10
Nodes (38): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+30 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.10
Nodes (27): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack() (+19 more)

### Community 137 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 138 - "json-layers.ts"
Cohesion: 0.22
Nodes (11): nameEnd(), nonStringSpans(), decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt() (+3 more)

### Community 139 - "azure.ts"
Cohesion: 0.12
Nodes (28): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+20 more)

### Community 140 - "request.ts"
Cohesion: 0.08
Nodes (70): MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+62 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.18
Nodes (16): Bound, packContextFailure(), PackedContextFailure, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "bare-value.ts"
Cohesion: 0.30
Nodes (14): bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt(), SIMPLE (+6 more)

### Community 144 - "security.ts"
Cohesion: 0.11
Nodes (23): URL_USERINFO, credentialSpans(), ordered(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted() (+15 more)

### Community 145 - "Execute"
Cohesion: 0.23
Nodes (7): boundedOutput(), HistoryBudget, coveredIssueReadback(), closure(), comment(), ClassifyInput, Execute

### Community 146 - "session-scope.ts"
Cohesion: 0.21
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, walk(), association(), auditedDigests(), candidate() (+18 more)

### Community 151 - "statusField"
Cohesion: 0.12
Nodes (45): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+37 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 154 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (24): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt(), dayDirs() (+16 more)

### Community 155 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (21): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image() (+13 more)

### Community 156 - "github-context.ts"
Cohesion: 0.07
Nodes (63): idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resumeProviderReviews(), observe(), checksFailed() (+55 more)

### Community 157 - "quotedSpans"
Cohesion: 0.40
Nodes (5): apostropheEnd(), labelBefore(), quotedEnd(), quotedSpans(), unresolvedAt()

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+32 more)

### Community 162 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (32): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+24 more)

### Community 164 - "activeEffectId"
Cohesion: 0.09
Nodes (48): hasLaneEffect(), readBackLegacyLane(), Route, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects() (+40 more)

### Community 165 - "push-destination.ts"
Cohesion: 0.50
Nodes (7): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved()

### Community 166 - "projects.ts"
Cohesion: 0.04
Nodes (85): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), FeaturePlanningBindings (+77 more)

### Community 167 - "readBoundedBytesNoFollowSync"
Cohesion: 0.14
Nodes (18): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, ghConfigIsCurrent(), logArchiveLimit, ProviderRead (+10 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 171 - "ITDeskBlockers.tsx"
Cohesion: 0.21
Nodes (15): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+7 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 173 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 174 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.07
Nodes (40): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+32 more)

### Community 178 - "GitHubDelivery"
Cohesion: 0.06
Nodes (49): readQuotaCandidate(), createCandidate(), readCandidate(), repositoryOf(), Execute, installDependencies(), major(), removeAdoptedClone() (+41 more)

### Community 181 - "sign-in-unpark.ts"
Cohesion: 0.24
Nodes (12): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), signInWait(), BrowserPage, browserPages() (+4 more)

### Community 183 - "admit-improvement.ts"
Cohesion: 0.16
Nodes (21): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+13 more)

### Community 184 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 186 - "coordination.ts"
Cohesion: 0.08
Nodes (59): ATTEMPT_DELAYS_MS, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+51 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 189 - "features.ts"
Cohesion: 0.09
Nodes (33): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessOption, FeatureOption (+25 more)

### Community 191 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 195 - "harnessDelivers"
Cohesion: 0.15
Nodes (29): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+21 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+21 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "source-review-boundary.ts"
Cohesion: 0.24
Nodes (15): priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 217 - ".emit"
Cohesion: 0.08
Nodes (24): reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+16 more)

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `workKey`, `github-delivery.ts`, `digest`, `project-graphql.ts`, `covered-alert/observe.ts`, `demand-facts.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `CommandFailure`, `hasUncertainEffects`, `engine.ts`, `index.ts`, `ref_node_crypto`, `dashboard-identity.ts`, `judge-resumes.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `backlog-promotion.ts`, `features/workflow.ts`, `github.ts`, `artifact`, `scheduled-work.ts`, `blocker-followups.ts`, `jiraBinding`, `source-review-evidence.ts`, `dependabot-tracker-timeline.ts`, `pr-observation-graphql.ts`, `ticket-stage-runner.ts`, `pendingRounds`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `run-accounting.ts`, `EffectIntent`, `assignment-poll.ts`, `MaintenanceRun`, `verify-retirement.ts`, `process.ts`, `time-scope.ts`, `tracking-issue.ts`, `sanitize`, `currentAssignment`, `scheduled-captures.ts`, `quota-governor.ts`, `closeout-supervision-proof.ts`, `record-trigger.ts`, `FeatureWorkflow`, `vendor-readback-ownership.ts`, `identity-runtime.ts`, `trial-comment.ts`, `jira-time.ts`, `maintenance/maintenance.ts`, `own-work.ts`, `marker-correction.ts`, `route-activation.ts`, `controller-runtime.ts`, `publish-pr.ts`, `it-specialist.ts`, `daily-cto.ts`, `offices.ts`, `indeterminate`, `store/effects.ts`, `knowledge.ts`, `write-boundary.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `notifications.ts`, `conversations/conversations.ts`, `session-bridge.ts`, `session-context-client.ts`, `.getEffect`, `owned-artifact.ts`, `original-git.ts`, `http/commands.ts`, `projectPolicy`, `pilot-delivery.ts`, `draft-provenance.ts`, `cost-ledger.ts`, `agents.ts`, `team-conversation-pump.ts`, `retire-backlogged.ts`, `azure.ts`, `request.ts`, `Execute`, `statusField`, `github-context.ts`, `pre-tool-vendor-readback.ts`, `weekly-rollup.ts`, `activeEffectId`, `ITDeskBlockers.tsx`, `interrupted-work-recovery.ts`, `spawn-command.ts`, `GitHubDelivery`, `sign-in-unpark.ts`, `admit-improvement.ts`, `coordination.ts`, `inspect.ts`, `harnessDelivers`, `ticket-evidence.ts`, `source-review-boundary.ts`, `.emit`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `workKey` be split into smaller, more focused modules?**
  _Cohesion score 0.08244680851063829 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `workKey`, `github-delivery.ts`, `digest`, `project-graphql.ts`, `covered-alert/observe.ts`, `team-conversation-pump.ts`, `OfficeSnapshot`, `retire-backlogged.ts`, `run-retrospective.ts`, `request.ts`, `officeTime`, `hasUncertainEffects`, `ref_node_crypto`, `stopped-record.ts`, `statusField`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `github-context.ts`, `artifact`, `scheduled-work.ts`, `activeEffectId`, `interrupted-work-recovery.ts`, `spawn-command.ts`, `GitHubDelivery`, `MaintenanceRun`, `sign-in-unpark.ts`, `verify-retirement.ts`, `call-scope.ts`, `coordination.ts`, `tracking-issue.ts`, `currentAssignment`, `inspect.ts`, `harnessDelivers`, `record-trigger.ts`, `closeout-supervision-proof.ts`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `offices.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `.getEffect`, `original-git.ts`, `pilot-delivery.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03201287668782974 - nodes in this community are weakly interconnected._
- **Why does `DeploymentFence` connect `index.ts` to `offices.ts`, `deploy-plan.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04622641509433962 - nodes in this community are weakly interconnected._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07412491420727522 - nodes in this community are weakly interconnected._