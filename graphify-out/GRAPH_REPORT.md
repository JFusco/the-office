# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1733 files · ~769,708 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9441 nodes · 43486 edges · 203 communities (197 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1352 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b23213b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- owner-merged-stopped.ts
- github-delivery.ts
- digest
- board-preflight.ts
- index.tsx
- covered-alert/observe.ts
- qa/assignment.ts
- incidents/routes.ts
- OfficeSnapshot
- run-retrospective.ts
- TicketJob
- MapView.tsx
- officeTime
- intent.ts
- decide-review.ts
- provider-observation.ts
- App.tsx
- index.ts
- resume-arrivals.ts
- reconcileGitHubWrite
- restoreInPlace
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- worker-runtime.ts
- owned-artifact.ts
- features/workflow.ts
- service-health.ts
- learning-events.ts
- deploy.ts
- OfficeScene.tsx
- holdReason
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- Ticket
- source-review-evidence.ts
- github-check-selection.ts
- pr-observation-graphql.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- ref_node_crypto
- project-policy.ts
- deploy-command.ts
- cms-handoff/capture.ts
- investigations/ledger.ts
- telemetry.ts
- store/effects.ts
- assignment-poll.ts
- brain-maintenance.ts
- Coordinator
- projects.ts
- verify-retirement.ts
- .transaction
- call-scope.ts
- run.ts
- time-scope.ts
- project-graphql.ts
- deploy-plan.ts
- follow-production.ts
- store.ts
- scheduled-captures.ts
- record-trigger.ts
- bot-redo/ledger.ts
- coordination-pump.ts
- record-trigger.ts
- JiraIssuePublisher
- TimeBook.tsx
- SourceScanArchive
- readRepo
- api-routes.ts
- installation-token.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- continue-ownership-read.ts
- maintenance/maintenance.ts
- backup-stores.ts
- own-work.ts
- marker-correction.ts
- route-activation.ts
- controller-runtime.ts
- publish-pr.ts
- it-specialist.ts
- daily-cto.ts
- scheduler.ts
- Outbox.tsx
- indeterminate
- jiraBinding
- common.cjs
- knowledge.ts
- restart-writer.ts
- merge-wiki-sync.cjs
- incident-command.ts
- app-config.ts
- .getEffect
- observe-github-merges.ts
- ref_zod
- linked-pickup.ts
- conversations/slack.ts
- security.ts
- recover-it-handoff.ts
- highestStableAtLeast
- backup-stores.ts
- audit-plan-candidates.cjs
- Store
- Engine
- session-bridge.ts
- state-parts.ts
- routing.cjs
- session-context-client.ts
- accessibility-sources.ts
- work.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- goal-reviews.ts
- original-git.ts
- archive-plan.cjs
- .emit
- currentAssignment
- pilot-delivery.ts
- replay.ts
- unsent-time.ts
- OfficeConfigView.tsx
- cost-ledger.ts
- poll-timings.ts
- accept-retrospective.ts
- session-bridge.ts
- harness-baseline.ts
- original-evidence.ts
- jira-stage.ts
- conversations/conversations.ts
- shared.ts
- offices.ts
- source-scan-archive.ts
- sanitize
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- sanitizeObject
- observe-prs.ts
- time-readback.ts
- session-scope.ts
- Library.tsx
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- harness-parked-card.ts
- telemetry/report.ts
- outbox.ts
- quota-writer-attribution.ts
- readBoundedBytesNoFollowSync
- cms-source-coverage.ts
- http/context.ts
- resume-control.ts
- command-registry.ts
- ref_node_child_process
- vendor-readback-action.ts
- Execute
- jira-attempts.ts
- postProofComment
- write-credential-scope.ts
- conflict-refresh-budget.ts
- transport.ts
- repoRoot
- audit.ts
- reconcile-merges.cjs
- ITDeskBlockers.tsx
- refresh-issue-state.cjs
- pr-conversation-comment.ts
- unsettledEffects
- connectWith
- retirement-hold.ts
- spawn-command.ts
- ref_node_path
- DeploymentFence
- retire-history.ts
- proof-comment-qualification.ts
- continue-access-only-plan.ts
- admit-improvement.ts
- validate_wiki_pr_body.cjs
- install-service.mjs
- evidence-text.ts
- validate_pr_body.cjs
- SessionBridge
- QuestionStepper.tsx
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
1. `Store` - 666 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 189 edges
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

## Communities (203 total, 6 thin omitted)

### Community 0 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (19): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged(), prerequisitesMet() (+11 more)

### Community 1 - "github-delivery.ts"
Cohesion: 0.03
Nodes (159): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+151 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (128): runHarnessStage(), assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck() (+120 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.08
Nodes (70): BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+62 more)

### Community 4 - "index.tsx"
Cohesion: 0.05
Nodes (84): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), authors, LinkedFeatures(), LearningCoverage(), lessonIssueFeedback(), Evidence() (+76 more)

### Community 5 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (71): coveredAuthority(), boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile (+63 more)

### Community 6 - "qa/assignment.ts"
Cohesion: 0.08
Nodes (39): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, hasPendingDelivery(), resumeAfterSignIn() (+31 more)

### Community 7 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (73): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+65 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (106): jiraQueueProgress(), nextStage(), failedCheckUrl(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+98 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (59): acceptRetrospective(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery() (+51 more)

### Community 10 - "TicketJob"
Cohesion: 0.05
Nodes (61): writerRestartInstruction(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute (+53 more)

### Community 11 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+53 more)

### Community 12 - "officeTime"
Cohesion: 0.06
Nodes (107): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureConversation() (+99 more)

### Community 13 - "intent.ts"
Cohesion: 0.13
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (87): assertRecoveredImplementationApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), stopReason() (+79 more)

### Community 15 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+16 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (88): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer() (+80 more)

### Community 17 - "index.ts"
Cohesion: 0.08
Nodes (37): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+29 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.11
Nodes (66): DeliveryAuthorityInput, admissible(), OWN_RECONCILIATION, STOPPED, canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+58 more)

### Community 19 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (41): deliveryHumanHeld(), AdmissionOwners, DependencyBot, boundDashboard(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+33 more)

### Community 20 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 21 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (55): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+47 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.08
Nodes (58): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint(), FailedMailCheck (+50 more)

### Community 23 - "assignments.ts"
Cohesion: 0.07
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+29 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (68): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+60 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (95): ProjectCard, effectIdGuard(), admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+87 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (70): candidateWorkspaceEnvironment(), assignmentSubject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose(), LessonSelection (+62 more)

### Community 27 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (38): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, byteIdentity() (+30 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.08
Nodes (51): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+43 more)

### Community 29 - "service-health.ts"
Cohesion: 0.12
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+14 more)

### Community 30 - "learning-events.ts"
Cohesion: 0.10
Nodes (29): clip(), DEMAND_LIMIT, demandFacts(), key(), LessonKey, notes(), Binding, clip() (+21 more)

### Community 31 - "deploy.ts"
Cohesion: 0.12
Nodes (42): fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, DeployFacts (+34 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 33 - "holdReason"
Cohesion: 0.04
Nodes (126): partialLocalCleanupCandidate(), continuationScope(), continuationWorktree(), continuationGuard(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate() (+118 more)

### Community 34 - "incidents.ts"
Cohesion: 0.06
Nodes (64): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+56 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (50): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership (+42 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+47 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "Ticket"
Cohesion: 0.07
Nodes (48): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+40 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (58): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueSource(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+50 more)

### Community 40 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (31): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+23 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (51): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+43 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.10
Nodes (44): backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput, BackupInventory, backupStores(), INVENTORY_FILE (+36 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (62): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+54 more)

### Community 44 - "ref_node_crypto"
Cohesion: 0.08
Nodes (44): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertEnrollable(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+36 more)

### Community 45 - "project-policy.ts"
Cohesion: 0.11
Nodes (30): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+22 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.06
Nodes (66): controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+58 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (36): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+28 more)

### Community 48 - "investigations/ledger.ts"
Cohesion: 0.09
Nodes (36): ctoInputIdentityMatches(), ctoInputRecovered(), projectSlackDeliveries(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint() (+28 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.07
Nodes (37): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+29 more)

### Community 50 - "store/effects.ts"
Cohesion: 0.06
Nodes (43): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+35 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (64): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings, pinCourier (+56 more)

### Community 52 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 53 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 54 - "projects.ts"
Cohesion: 0.05
Nodes (65): project, [projectId, jobId, ...extra], [id, job, ...extra], project, assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors() (+57 more)

### Community 55 - "verify-retirement.ts"
Cohesion: 0.12
Nodes (32): matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims(), originalWorkers(), originalWriter() (+24 more)

### Community 56 - ".transaction"
Cohesion: 0.09
Nodes (41): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+33 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.04
Nodes (75): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+67 more)

### Community 58 - "run.ts"
Cohesion: 0.13
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 59 - "time-scope.ts"
Cohesion: 0.12
Nodes (31): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+23 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.05
Nodes (113): recheckBasePreflight(), Lane, laneName(), MOVABLE, movableLane(), moveLane(), resolveLane(), cardsAtStatus() (+105 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (44): runningRevision(), runningRevision(), ROOT, releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV (+36 more)

### Community 62 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 63 - "store.ts"
Cohesion: 0.06
Nodes (72): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, Execute (+64 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (49): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), createFeature(), assessmentSignal() (+41 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.13
Nodes (31): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+23 more)

### Community 66 - "bot-redo/ledger.ts"
Cohesion: 0.17
Nodes (25): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), assertHarnessMayMerge() (+17 more)

### Community 67 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (54): MergeNotifications, reconcileNoticeConfirmations(), AlertContext, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission() (+46 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.10
Nodes (38): bindLegacyRetries(), LEGACY_LIMIT, baselined(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences(), clip() (+30 more)

### Community 69 - "JiraIssuePublisher"
Cohesion: 0.22
Nodes (3): contentSchema(), JiraIssuePublisher, publicationDescription()

### Community 70 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (35): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+27 more)

### Community 71 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 72 - "readRepo"
Cohesion: 0.15
Nodes (24): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), alertIssueBody(), alertIssueTitle(), alertMarker() (+16 more)

### Community 73 - "api-routes.ts"
Cohesion: 0.12
Nodes (19): goalHistory(), GoalInput, saveGoal(), apiRoute(), codeGraphBlob(), exec, Git, git() (+11 more)

### Community 74 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), API_VERSION (+11 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (33): observeFailedMergeChecks(), safeName(), selectedFailureSummary(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution() (+25 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (43): quotaLinkedPR(), openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (37): QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitTrial(), appTrialComment() (+29 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 79 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 80 - "maintenance/maintenance.ts"
Cohesion: 0.10
Nodes (24): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate() (+16 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "own-work.ts"
Cohesion: 0.11
Nodes (31): nextAttemptAt(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+23 more)

### Community 83 - "marker-correction.ts"
Cohesion: 0.08
Nodes (59): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+51 more)

### Community 84 - "route-activation.ts"
Cohesion: 0.14
Nodes (30): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+22 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (15): [cmd,...rawArgs], AppTrialCommandIO, DATA, projectData(), StoreDatabase, alive(), ControllerMachine, option() (+7 more)

### Community 86 - "publish-pr.ts"
Cohesion: 0.09
Nodes (37): publicationClosingQuery, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), pushArguments(), createdContentSha256(), assertExistingPublication() (+29 more)

### Community 87 - "it-specialist.ts"
Cohesion: 0.14
Nodes (21): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+13 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.07
Nodes (37): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+29 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.07
Nodes (27): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+19 more)

### Community 90 - "Outbox.tsx"
Cohesion: 0.06
Nodes (53): knowledgeOutbox(), officeDate(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+45 more)

### Community 91 - "indeterminate"
Cohesion: 0.07
Nodes (53): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+45 more)

### Community 92 - "jiraBinding"
Cohesion: 0.07
Nodes (77): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+69 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "knowledge.ts"
Cohesion: 0.05
Nodes (46): normalizeStatement(), curateLesson(), Curation, CurationAction, mergeEvidence(), LessonBrainAudit, LessonBrainOverlap, decideOfficeProposal() (+38 more)

### Community 95 - "restart-writer.ts"
Cohesion: 0.12
Nodes (35): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+27 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 98 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+16 more)

### Community 99 - ".getEffect"
Cohesion: 0.05
Nodes (65): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), CommentIntent, CommentReceipt, settleNotLanded(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS (+57 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "ref_zod"
Cohesion: 0.22
Nodes (6): Body, DeploymentFenceState, Health, IdleObservation, IdleResult, WaitIdleInput

### Community 102 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (89): deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext, IntakeRequest (+81 more)

### Community 103 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (22): comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema (+14 more)

### Community 104 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 105 - "recover-it-handoff.ts"
Cohesion: 0.28
Nodes (16): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+8 more)

### Community 106 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 107 - "backup-stores.ts"
Cohesion: 0.14
Nodes (15): readTranscript, readRollout, LiveSession, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS, THREAD_STOPPED (+7 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "Store"
Cohesion: 0.04
Nodes (38): GitHubFeaturePublisher, JiraFeaturePublisher, FeatureReviewRunner, boundGitHubRunner(), credentialOptions(), Assessment, BrainStatusSchema, identity (+30 more)

### Community 110 - "Engine"
Cohesion: 0.08
Nodes (4): ResumeProject, recoveryReadProject(), Engine, markCaptureStart()

### Community 111 - "session-bridge.ts"
Cohesion: 0.12
Nodes (24): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+16 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.18
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "session-context-client.ts"
Cohesion: 0.14
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 115 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (52): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), boardStatusIdentity(), Field, Option, Project, restLogin() (+44 more)

### Community 116 - "work.ts"
Cohesion: 0.08
Nodes (37): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+29 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget() (+9 more)

### Community 119 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (22): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+14 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (39): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+31 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.07
Nodes (50): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+42 more)

### Community 123 - "currentAssignment"
Cohesion: 0.09
Nodes (41): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), incompleteDeliveryWriters() (+33 more)

### Community 124 - "pilot-delivery.ts"
Cohesion: 0.16
Nodes (34): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+26 more)

### Community 125 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 126 - "unsent-time.ts"
Cohesion: 0.25
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), clearUnsent(), dueUnsent(), markUnsent(), releaseUnsent() (+4 more)

### Community 127 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (16): Accepted, RETROSPECTIVE_HISTORY, Shared, distinct(), identity(), improvementIncident(), improvementIncidentKey(), IMPROVEMENT_POLICY (+8 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+2 more)

### Community 134 - "jira-stage.ts"
Cohesion: 0.05
Nodes (67): waitingStep(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+59 more)

### Community 135 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (44): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+36 more)

### Community 136 - "shared.ts"
Cohesion: 0.08
Nodes (39): initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+31 more)

### Community 137 - "offices.ts"
Cohesion: 0.12
Nodes (21): ConversationRetry, reconcileConversation(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), timedStep(), StoreTiming (+13 more)

### Community 138 - "source-scan-archive.ts"
Cohesion: 0.14
Nodes (17): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+9 more)

### Community 139 - "sanitize"
Cohesion: 0.07
Nodes (50): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, az(), AzureMonitor (+42 more)

### Community 140 - "request.ts"
Cohesion: 0.15
Nodes (32): rebaseArgs(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox(), renovateControl(), readBackRedo(), awaitOutcome() (+24 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "sanitizeObject"
Cohesion: 0.20
Nodes (12): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, sanitizeObject(), archiveByMonth(), archiveHistory(), archiveMonth() (+4 more)

### Community 144 - "observe-prs.ts"
Cohesion: 0.22
Nodes (16): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+8 more)

### Community 145 - "time-readback.ts"
Cohesion: 0.14
Nodes (17): JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified() (+9 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 147 - "Library.tsx"
Cohesion: 0.08
Nodes (37): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline() (+29 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "harness-parked-card.ts"
Cohesion: 0.60
Nodes (4): BLOCK, harnessBlockMove(), harnessParkedCard(), noted()

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 153 - "outbox.ts"
Cohesion: 0.06
Nodes (51): currentOutbox(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+43 more)

### Community 154 - "quota-writer-attribution.ts"
Cohesion: 0.22
Nodes (12): attributedThread(), createdAt(), dayDirs(), rolloutHeader(), scanCodexRollouts(), nativeThread(), QuotaAttribution, Receipt (+4 more)

### Community 155 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (39): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+31 more)

### Community 156 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 157 - "http/context.ts"
Cohesion: 0.15
Nodes (9): ITSpecialist, RequestContext, ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+1 more)

### Community 158 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 159 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (55): hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands() (+47 more)

### Community 162 - "Execute"
Cohesion: 0.32
Nodes (3): HistoryBudget, ClassifyInput, Execute

### Community 163 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 164 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 165 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (12): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+4 more)

### Community 166 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 167 - "transport.ts"
Cohesion: 0.15
Nodes (14): attemptArchive(), Original, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, workflowAuditTransport() (+6 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+34 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ITDeskBlockers.tsx"
Cohesion: 0.18
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), DailyCTOSummary, itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy() (+10 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseComment(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 174 - "unsettledEffects"
Cohesion: 0.36
Nodes (8): deliveryRetryDecisions(), lastFailedMailCheck(), lastMailCheckOutcome(), LANES, observeProjects(), OfficeObservation, Projected, unsettledEffects()

### Community 175 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 176 - "retirement-hold.ts"
Cohesion: 0.42
Nodes (7): completedClosure(), retirable(), retireCompletedIssues(), live(), retirementHold(), retirementRecords(), settledWrites()

### Community 177 - "spawn-command.ts"
Cohesion: 0.10
Nodes (28): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+20 more)

### Community 178 - "ref_node_path"
Cohesion: 0.03
Nodes (168): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+160 more)

### Community 179 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 180 - "retire-history.ts"
Cohesion: 0.33
Nodes (7): readHistoryScope(), historicalRecordDigest(), Intent, records(), retireIncompleteHistory(), HistoryRetirement, HistoryRetirementIntent

### Community 181 - "proof-comment-qualification.ts"
Cohesion: 0.39
Nodes (7): ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), canonicalDigest(), changeDigest()

### Community 182 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 183 - "admit-improvement.ts"
Cohesion: 0.36
Nodes (8): admitImprovement(), improvementEligible(), improvementManifest(), improvementMarker(), improvementProvider(), linkedRepairGap(), queueImprovements(), KnowledgeImprovement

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
Cohesion: 0.19
Nodes (15): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable() (+7 more)

### Community 189 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+11 more)

### Community 191 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+24 more)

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
Cohesion: 0.03
Nodes (80): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+72 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `owner-merged-stopped.ts`, `github-delivery.ts`, `digest`, `board-preflight.ts`, `covered-alert/observe.ts`, `qa/assignment.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `TicketJob`, `intent.ts`, `decide-review.ts`, `provider-observation.ts`, `index.ts`, `resume-arrivals.ts`, `reconcileGitHubWrite`, `judge-resumes.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `worker-runtime.ts`, `owned-artifact.ts`, `features/workflow.ts`, `learning-events.ts`, `holdReason`, `scheduled-work.ts`, `blocker-followups.ts`, `Ticket`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `ref_node_crypto`, `project-policy.ts`, `deploy-command.ts`, `cms-handoff/capture.ts`, `investigations/ledger.ts`, `store/effects.ts`, `assignment-poll.ts`, `brain-maintenance.ts`, `verify-retirement.ts`, `.transaction`, `run.ts`, `time-scope.ts`, `project-graphql.ts`, `follow-production.ts`, `store.ts`, `scheduled-captures.ts`, `bot-redo/ledger.ts`, `coordination-pump.ts`, `record-trigger.ts`, `readRepo`, `api-routes.ts`, `readiness/failed-check-diagnosis.ts`, `trial-comment.ts`, `jira-time.ts`, `continue-ownership-read.ts`, `maintenance/maintenance.ts`, `own-work.ts`, `marker-correction.ts`, `route-activation.ts`, `publish-pr.ts`, `it-specialist.ts`, `daily-cto.ts`, `scheduler.ts`, `indeterminate`, `jiraBinding`, `knowledge.ts`, `restart-writer.ts`, `.getEffect`, `observe-github-merges.ts`, `linked-pickup.ts`, `conversations/slack.ts`, `recover-it-handoff.ts`, `Engine`, `session-bridge.ts`, `state-parts.ts`, `session-context-client.ts`, `accessibility-sources.ts`, `work.ts`, `source-review-boundary.ts`, `goal-reviews.ts`, `original-git.ts`, `.emit`, `currentAssignment`, `pilot-delivery.ts`, `unsent-time.ts`, `cost-ledger.ts`, `accept-retrospective.ts`, `original-evidence.ts`, `jira-stage.ts`, `conversations/conversations.ts`, `shared.ts`, `offices.ts`, `sanitize`, `request.ts`, `time-readback.ts`, `outbox.ts`, `readBoundedBytesNoFollowSync`, `vendor-readback-action.ts`, `Execute`, `jira-attempts.ts`, `write-credential-scope.ts`, `ITDeskBlockers.tsx`, `pr-conversation-comment.ts`, `unsettledEffects`, `retirement-hold.ts`, `ref_node_path`, `retire-history.ts`, `proof-comment-qualification.ts`, `continue-access-only-plan.ts`, `admit-improvement.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.034427298413388395 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `owner-merged-stopped.ts`, `github-delivery.ts`, `digest`, `board-preflight.ts`, `covered-alert/observe.ts`, `original-evidence.ts`, `conversations/conversations.ts`, `shared.ts`, `OfficeSnapshot`, `run-retrospective.ts`, `request.ts`, `officeTime`, `decide-review.ts`, `observe-prs.ts`, `resume-arrivals.ts`, `reconcileGitHubWrite`, `stopped-record.ts`, `harness-parked-card.ts`, `delivery-retry.ts`, `outbox.ts`, `metadata-recheck-cards.ts`, `owned-artifact.ts`, `readBoundedBytesNoFollowSync`, `holdReason`, `scheduled-work.ts`, `conflict-refresh-budget.ts`, `github-check-selection.ts`, `retirement-hold.ts`, `ref_node_path`, `verify-retirement.ts`, `call-scope.ts`, `project-graphql.ts`, `store.ts`, `scheduled-captures.ts`, `bot-redo/ledger.ts`, `coordination-pump.ts`, `record-trigger.ts`, `readRepo`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `marker-correction.ts`, `publish-pr.ts`, `it-specialist.ts`, `scheduler.ts`, `restart-writer.ts`, `.getEffect`, `observe-github-merges.ts`, `linked-pickup.ts`, `conversations/slack.ts`, `Store`, `accessibility-sources.ts`, `original-git.ts`, `currentAssignment`, `pilot-delivery.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.0472676644622346 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `officeTime` to `cost-ledger.ts`, `index.tsx`, `conversations/conversations.ts`, `incidents/routes.ts`, `OfficeSnapshot`, `request.ts`, `App.tsx`, `Library.tsx`, `judge-resumes.ts`, `delivery-retry.ts`, `deploy.ts`, `ITDeskBlockers.tsx`, `ref_node_path`, `assignment-poll.ts`, `brain-maintenance.ts`, `evidence-text.ts`, `project-graphql.ts`, `coordination-pump.ts`, `TimeBook.tsx`, `readiness/failed-check-diagnosis.ts`, `it-specialist.ts`, `daily-cto.ts`, `Outbox.tsx`, `restart-writer.ts`, `.getEffect`, `ref_zod`, `Store`, `.emit`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08064516129032258 - nodes in this community are weakly interconnected._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05171264827402373 - nodes in this community are weakly interconnected._