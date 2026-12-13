# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1822 files · ~814,394 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10091 nodes · 46473 edges · 212 communities (203 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1430 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66be341e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Conversation.tsx
- worker-runtime.ts
- TicketJob
- project-graphql.ts
- repair-selection.ts
- HistoryRefusal
- coordination.ts
- ref_node_path
- OfficeSnapshot
- retrospective-subject.ts
- constellation-runtime.ts
- ref_react
- knowledge.ts
- intent.ts
- decide-review.ts
- LearningSubject
- App.tsx
- api-routes.ts
- ref_node_crypto
- incidents/routes.ts
- run.ts
- work.ts
- stopped-record.ts
- repair-case.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- process.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- conversations/slack.ts
- incidents.ts
- scheduled-work.ts
- board-write.ts
- stopped-record.ts
- provider-observation.ts
- accessibility-sources.ts
- ServiceHealthPanel.tsx
- pr-observation-graphql.ts
- ref_node_sqlite
- agents.ts
- local-config.ts
- cms-handoff/ledger.ts
- ref_zod
- cms-handoff/capture.ts
- trial-proof.ts
- GitHubDelivery
- statusField
- writer-admission.ts
- time-scope.ts
- trial-checkpoint.ts
- conflict-refresh-budget.ts
- dependencies.ts
- owner-merged-stopped.ts
- features.ts
- readable-jira-comment.ts
- office-authors.ts
- tracking-issue.ts
- deploy-plan.ts
- activeEffectId
- enrollment-gate.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- brain-maintenance.ts
- maintenance/maintenance.ts
- jira-azure/issue-publication.ts
- project-binding-blocks.ts
- it-specialist.ts
- goal-reviews.ts
- trial-comment.ts
- jira-time.ts
- marker-correction.ts
- useLiveTiming.ts
- backup-stores.ts
- office-config.ts
- investigations/ledger.ts
- trial-provider.ts
- review-dependencies.ts
- dependabot-tracker-timeline.ts
- engine.ts
- daily-cto.ts
- scheduler.ts
- index.tsx
- indeterminate
- .getEffect
- common.cjs
- write-boundary.ts
- quota-writer-attribution.ts
- merge-wiki-sync.cjs
- readBoundedNoFollowSync
- sanitize
- config.ts
- observe-github-merges.ts
- repair-assignment-readback.ts
- linked-pickup.ts
- QuestionStepper.tsx
- credential-spans.ts
- app-config.ts
- continue-access-only-plan.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- project-bindings.ts
- github.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- offices.ts
- source-review-boundary.ts
- time-readback.ts
- on-merge-sync.cjs
- source-review-evidence.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- outbox.ts
- github-check-selection.ts
- Outbox.tsx
- github/issue-publication.ts
- observe-prs.ts
- cost-ledger.ts
- poll-timings.ts
- release-marker-stop.ts
- session-bridge.ts
- harness-baseline.ts
- RecoveryReadEvidence
- retired-completion.ts
- readiness/failed-check-diagnosis.ts
- bareSpans
- admit-improvement.ts
- evidence-artifacts.ts
- OfficeProject
- request.ts
- record-push.ts
- session-context-file.ts
- github-delivery.ts
- json-layers.ts
- security.ts
- session-scope.ts
- interrupted-work-recovery.ts
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- projects.ts
- audit.ts
- sign-in-unpark.ts
- pr-body.ts
- failed-check-execution.ts
- push-credentials.ts
- bare-value.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- redact-evidence.ts
- recovery-read-scope.ts
- provider-evidence.ts
- claude-session-inventory.ts
- currentAssignment
- repoRoot
- wiki-check.ts
- reconcile-merges.cjs
- unsent-time.ts
- refresh-issue-state.cjs
- .transaction
- compare-handoffs.ts
- QuotaObservation
- accept-retrospective.ts
- source-comparison-packet.ts
- publish-pr.ts
- cms-handoff/selection.ts
- incident-command.ts
- SessionBridge
- launch-profile.ts
- install-service.mjs
- effect.ts
- shared.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- moved-by-hand.ts
- unit-test-scope.mjs
- transport.ts
- wait-idle.ts
- extract-worker.mjs
- exit-failure.ts
- validate_wiki_pr_body.cjs
- packed-consumer-pnpm.ts
- deployment-fence.ts
- schema-refusal.ts
- marker-correction-task.ts
- ticket-evidence.ts
- command-registry.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- marker-adoption.ts
- session-snapshot-cleanup.ts
- assignment-poll.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 700 edges
2. `TicketJob` - 404 edges
3. `digest()` - 294 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 199 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 151 edges
9. `workKey()` - 145 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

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

## Communities (212 total, 9 thin omitted)

### Community 0 - "Conversation.tsx"
Cohesion: 0.11
Nodes (32): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+24 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (72): pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), checkedProjectKey() (+64 more)

### Community 2 - "TicketJob"
Cohesion: 0.05
Nodes (121): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding, Content (+113 more)

### Community 3 - "project-graphql.ts"
Cohesion: 0.07
Nodes (62): basePreflightLane(), resumeBasePreflightBoard(), quotaEffects(), readQuotaEffects(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+54 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.08
Nodes (33): ModelRoute, effort, pin, policy, provider, RepairPolicy, RepairRoute, repairRoutes() (+25 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (52): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+44 more)

### Community 6 - "coordination.ts"
Cohesion: 0.06
Nodes (38): MergeNotifications, reconcileNoticeConfirmations(), savePickup(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), observePrerequisites(), deliverySource() (+30 more)

### Community 7 - "ref_node_path"
Cohesion: 0.03
Nodes (260): recoverCTOInput(), outputs, closeoutReceipt(), readRejection(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+252 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (91): jiraQueueProgress(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+83 more)

### Community 9 - "retrospective-subject.ts"
Cohesion: 0.13
Nodes (20): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+12 more)

### Community 10 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 11 - "ref_react"
Cohesion: 0.06
Nodes (65): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+57 more)

### Community 12 - "knowledge.ts"
Cohesion: 0.05
Nodes (84): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), lessonInProject() (+76 more)

### Community 13 - "intent.ts"
Cohesion: 0.08
Nodes (37): assertFeatureGate(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+29 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.06
Nodes (94): APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+86 more)

### Community 15 - "LearningSubject"
Cohesion: 0.05
Nodes (63): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+55 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (71): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+63 more)

### Community 17 - "api-routes.ts"
Cohesion: 0.12
Nodes (27): ITSpecialist, implementationPreview(), implementationContinuationRoute(), goalHistory(), ROOT, apiRoute(), RequestContext, ServiceContext (+19 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.08
Nodes (82): canonical(), eventId(), redactEvidence(), admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId() (+74 more)

### Community 19 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (101): actionFacts(), ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory (+93 more)

### Community 20 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 21 - "work.ts"
Cohesion: 0.06
Nodes (46): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+38 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.07
Nodes (69): decidedFor(), currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+61 more)

### Community 23 - "repair-case.ts"
Cohesion: 0.15
Nodes (24): authorizeRepair(), Check, manual(), Merge, positive(), Publication, RepairAdmission, Search (+16 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (73): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+65 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (85): effectIdGuard(), admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+77 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles(), command() (+9 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (64): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+56 more)

### Community 28 - "process.ts"
Cohesion: 0.06
Nodes (68): [id, job, ...extra], project, approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder() (+60 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+15 more)

### Community 30 - "index.ts"
Cohesion: 0.06
Nodes (33): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+25 more)

### Community 31 - "deploy.ts"
Cohesion: 0.07
Nodes (71): fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine, option() (+63 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 33 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (23): comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), coherentSendReceipt(), Receipt (+15 more)

### Community 34 - "incidents.ts"
Cohesion: 0.07
Nodes (60): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), FailedMailCheck, lastFailedMailCheck() (+52 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): settledSlackReadback(), slackRequestSettled(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+41 more)

### Community 36 - "board-write.ts"
Cohesion: 0.13
Nodes (26): hasLaneEffect(), readBackLegacyLane(), Route, revisionTime(), ownedQACard(), readReviewStopComment(), reviewStopReceipts(), eventTypes (+18 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.09
Nodes (39): nextAttemptAt(), correlatedBuild(), resumeAfterSignIn(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss() (+31 more)

### Community 39 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (26): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+18 more)

### Community 40 - "ServiceHealthPanel.tsx"
Cohesion: 0.16
Nodes (21): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+13 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (59): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+51 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (64): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), project, backupDependencies(), record() (+56 more)

### Community 43 - "agents.ts"
Cohesion: 0.02
Nodes (215): namedRepairIds(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, DECISION_KINDS, afterDraft(), APPROACH_GUARD_REJECTION, ApproachSchema, firstBuildStage() (+207 more)

### Community 44 - "local-config.ts"
Cohesion: 0.12
Nodes (29): assertFeaturePlanningConfig(), escaped(), projectListScope(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys() (+21 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.10
Nodes (35): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+27 more)

### Community 46 - "ref_zod"
Cohesion: 0.08
Nodes (52): OfficeQAHandoffInput, checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+44 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (58): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+50 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.10
Nodes (36): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), appTrial(), preview(), qualify(), reconcile() (+28 more)

### Community 49 - "GitHubDelivery"
Cohesion: 0.07
Nodes (45): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+37 more)

### Community 50 - "statusField"
Cohesion: 0.12
Nodes (47): recheckBasePreflight(), laneName(), movableLane(), moveLane(), resolveLane(), cardStatus(), projectCards(), setCardStatus() (+39 more)

### Community 51 - "writer-admission.ts"
Cohesion: 0.20
Nodes (26): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+18 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "trial-checkpoint.ts"
Cohesion: 0.06
Nodes (55): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, subject (+47 more)

### Community 54 - "conflict-refresh-budget.ts"
Cohesion: 0.39
Nodes (8): conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 55 - "dependencies.ts"
Cohesion: 0.06
Nodes (79): quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker(), unreplayableQuotaWriter() (+71 more)

### Community 56 - "owner-merged-stopped.ts"
Cohesion: 0.16
Nodes (23): notOwned(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+15 more)

### Community 57 - "features.ts"
Cohesion: 0.09
Nodes (26): DELAYS, MAX_EXECUTIONS, MAX_REPLANS, FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument (+18 more)

### Community 58 - "readable-jira-comment.ts"
Cohesion: 0.13
Nodes (24): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+16 more)

### Community 59 - "office-authors.ts"
Cohesion: 0.07
Nodes (68): ActiveEntry, QualifyEntry, RouteEntry, checkpointPublisher(), githubIdentity(), discoveredAuthor(), discoveryAuthors(), expectedAuthor() (+60 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (51): coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+43 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+32 more)

### Community 62 - "activeEffectId"
Cohesion: 0.08
Nodes (66): assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject() (+58 more)

### Community 63 - "enrollment-gate.ts"
Cohesion: 0.21
Nodes (21): bindFeature(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+13 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (50): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+42 more)

### Community 65 - "Role"
Cohesion: 0.11
Nodes (40): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+32 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (117): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), nativeDeliveryResolved(), BLOCKING, BlockingTrigger, blockingTrigger() (+109 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+44 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (61): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader (+53 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.05
Nodes (136): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+128 more)

### Community 71 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (29): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS (+21 more)

### Community 73 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (12): intakeJql(), Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+4 more)

### Community 74 - "project-binding-blocks.ts"
Cohesion: 0.19
Nodes (18): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+10 more)

### Community 75 - "it-specialist.ts"
Cohesion: 0.15
Nodes (20): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+12 more)

### Community 76 - "goal-reviews.ts"
Cohesion: 0.11
Nodes (24): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+16 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (49): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+41 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.07
Nodes (55): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+47 more)

### Community 79 - "marker-correction.ts"
Cohesion: 0.15
Nodes (21): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+13 more)

### Community 80 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "office-config.ts"
Cohesion: 0.20
Nodes (15): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, OfficeConfigInputs, officeConfigRoute() (+7 more)

### Community 83 - "investigations/ledger.ts"
Cohesion: 0.15
Nodes (23): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+15 more)

### Community 84 - "trial-provider.ts"
Cohesion: 0.14
Nodes (36): Bot, positive(), repo, requireProof(), sha(), TrialGitHub, web, beforeIssue() (+28 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (55): [cmd,...rawArgs], AppTrialCommandIO, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest, document (+47 more)

### Community 86 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 87 - "engine.ts"
Cohesion: 0.07
Nodes (12): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.04
Nodes (57): expireLearningPackets(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+49 more)

### Community 89 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (91): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+83 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - ".getEffect"
Cohesion: 0.07
Nodes (72): plainWords(), tidy(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition() (+64 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.09
Nodes (42): CommentReceipt, Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppTrialResult, operatorRollbackCredential() (+34 more)

### Community 95 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (16): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+8 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "readBoundedNoFollowSync"
Cohesion: 0.11
Nodes (19): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, ArchiveBinding (+11 more)

### Community 98 - "sanitize"
Cohesion: 0.16
Nodes (21): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+13 more)

### Community 99 - "config.ts"
Cohesion: 0.11
Nodes (40): featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+32 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "repair-assignment-readback.ts"
Cohesion: 0.17
Nodes (16): assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), readBackRepairAssignments() (+8 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (102): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+94 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 105 - "app-config.ts"
Cohesion: 0.06
Nodes (53): effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only(), parseGitHubApp() (+45 more)

### Community 106 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "project-bindings.ts"
Cohesion: 0.04
Nodes (70): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+62 more)

### Community 110 - "github.ts"
Cohesion: 0.09
Nodes (28): boardReadFailure(), refusedByRateLimit(), GitHubMonitor, Field, issueBoardValue(), Option, Project, backgroundHold() (+20 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.09
Nodes (26): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+18 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "offices.ts"
Cohesion: 0.07
Nodes (22): ConversationRetry, reconcileConversation(), QuestionNotifications, GitHubCalls, leadershipContext(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), knowledgeEntries() (+14 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 116 - "time-readback.ts"
Cohesion: 0.24
Nodes (9): Attempt, Ledger, Read, dueReadback(), missedSinceVerified(), Readback, READBACK_INTERVAL_MS, readBackTime() (+1 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (64): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence (+56 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.12
Nodes (39): lessonForProject(), INSTALLED, installedLesson(), appliesAtStage(), appliesToProject(), Bucket, LESSON_LIMIT, lessonPurpose() (+31 more)

### Community 120 - "original-git.ts"
Cohesion: 0.25
Nodes (20): fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable(), walkCommits() (+12 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+32 more)

### Community 123 - "outbox.ts"
Cohesion: 0.07
Nodes (47): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+39 more)

### Community 124 - "github-check-selection.ts"
Cohesion: 0.23
Nodes (17): CurrentChecksFailed, checksFailed(), checksPassed(), checksPending(), CheckStillFinishing, CurrentChecksWait, currentMergeChecks(), pass() (+9 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.09
Nodes (25): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+17 more)

### Community 126 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (45): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+37 more)

### Community 127 - "observe-prs.ts"
Cohesion: 0.22
Nodes (16): resumeProviderReviews(), observe(), checksReadAgain(), applyReviewWait(), executing(), readReviewWait(), ReviewWait, reviewWait() (+8 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "release-marker-stop.ts"
Cohesion: 0.15
Nodes (15): Classification, MarkerInspection, MarkerRefsMoved, ReleaseMarkerRefusal, releaseMarkerStop(), short(), wording(), CorrectionCheckout (+7 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 134 - "retired-completion.ts"
Cohesion: 0.15
Nodes (15): brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), completion, digest, file, followup, pr (+7 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.17
Nodes (21): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+13 more)

### Community 136 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 137 - "admit-improvement.ts"
Cohesion: 0.13
Nodes (19): GitHubOperations, writerRefused(), writerSuccessor(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches() (+11 more)

### Community 138 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 139 - "OfficeProject"
Cohesion: 0.07
Nodes (46): followupAction(), archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs() (+38 more)

### Community 140 - "request.ts"
Cohesion: 0.06
Nodes (82): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), deliveryHumanHeld(), MISSING_NATIVE_LINK, botAccount() (+74 more)

### Community 141 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "github-delivery.ts"
Cohesion: 0.03
Nodes (167): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+159 more)

### Community 144 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 145 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.18
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation (+9 more)

### Community 147 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.19
Nodes (17): TelemetryReport, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 153 - "projects.ts"
Cohesion: 0.13
Nodes (16): intakeLocation(), LEGACY_JIRA_CONNECTION, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings() (+8 more)

### Community 154 - "audit.ts"
Cohesion: 0.13
Nodes (25): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+17 more)

### Community 155 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (15): MAX_SIGN_IN_UNPARKS, waitingStep(), BrowserPage, browserPages(), ReadPages, SignInState, signInState(), web() (+7 more)

### Community 156 - "pr-body.ts"
Cohesion: 0.29
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 157 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 159 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (33): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+25 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.11
Nodes (27): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+19 more)

### Community 163 - "redact-evidence.ts"
Cohesion: 0.12
Nodes (23): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+15 more)

### Community 164 - "recovery-read-scope.ts"
Cohesion: 0.04
Nodes (102): quotaLinkedPR(), openPullInventory(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows() (+94 more)

### Community 165 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "currentAssignment"
Cohesion: 0.06
Nodes (85): readBoundRecovery(), readBoundResult(), inspect(), unsettledFor(), placedAfter(), spentPreflightRefusal(), hasOrdinaryLaneWrite(), assessDeliveryAuthority() (+77 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - ".transaction"
Cohesion: 0.20
Nodes (12): helperTelemetry(), observeHelperGroups(), stopHelperGroups(), stopReview(), reconcileStoppingClaims(), releases, retainStoppingClaim(), identity() (+4 more)

### Community 174 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 176 - "accept-retrospective.ts"
Cohesion: 0.09
Nodes (53): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+45 more)

### Community 177 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 178 - "publish-pr.ts"
Cohesion: 0.13
Nodes (27): retryRead(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict, boardRecoveryDraft(), createdContentSha256() (+19 more)

### Community 179 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 180 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 181 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 182 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 183 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 184 - "effect.ts"
Cohesion: 0.10
Nodes (33): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot() (+25 more)

### Community 185 - "shared.ts"
Cohesion: 0.03
Nodes (111): ctoInputIdentityMatches(), ctoInputRecovered(), originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), requeueSpentPreflight(), actionInventory() (+103 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (22): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+14 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "moved-by-hand.ts"
Cohesion: 0.40
Nodes (5): checkpointRetried(), movedByHand(), OPERATOR_MOVES, retryQueued(), REVIEW_MOVES

### Community 189 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 190 - "transport.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 191 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "exit-failure.ts"
Cohesion: 0.60
Nodes (3): exitFailure(), MONTHS, providerLimit()

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 196 - "deployment-fence.ts"
Cohesion: 0.30
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceState

### Community 197 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 198 - "marker-correction-task.ts"
Cohesion: 0.13
Nodes (35): applyCorrection(), moveBranch(), retain(), assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun (+27 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (25): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+17 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 211 - "marker-adoption.ts"
Cohesion: 0.16
Nodes (19): readQuotaCandidate(), ClassifyInput, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+11 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 221 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): currentOutbox(), noticeState(), queueMergeNotice(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+40 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `worker-runtime.ts`, `TicketJob`, `project-graphql.ts`, `coordination.ts`, `ref_node_path`, `OfficeSnapshot`, `retrospective-subject.ts`, `knowledge.ts`, `intent.ts`, `decide-review.ts`, `LearningSubject`, `api-routes.ts`, `ref_node_crypto`, `incidents/routes.ts`, `run.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `process.ts`, `deploy.ts`, `conversations/slack.ts`, `incidents.ts`, `scheduled-work.ts`, `board-write.ts`, `provider-observation.ts`, `accessibility-sources.ts`, `ServiceHealthPanel.tsx`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `agents.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `trial-proof.ts`, `GitHubDelivery`, `statusField`, `writer-admission.ts`, `time-scope.ts`, `trial-checkpoint.ts`, `dependencies.ts`, `owner-merged-stopped.ts`, `readable-jira-comment.ts`, `office-authors.ts`, `tracking-issue.ts`, `activeEffectId`, `enrollment-gate.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `brain-maintenance.ts`, `maintenance/maintenance.ts`, `jira-azure/issue-publication.ts`, `it-specialist.ts`, `goal-reviews.ts`, `trial-comment.ts`, `jira-time.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `trial-provider.ts`, `dependabot-tracker-timeline.ts`, `engine.ts`, `daily-cto.ts`, `scheduler.ts`, `indeterminate`, `.getEffect`, `write-boundary.ts`, `quota-writer-attribution.ts`, `sanitize`, `config.ts`, `observe-github-merges.ts`, `repair-assignment-readback.ts`, `linked-pickup.ts`, `app-config.ts`, `continue-access-only-plan.ts`, `project-bindings.ts`, `github.ts`, `session-bridge.ts`, `state-parts.ts`, `offices.ts`, `source-review-boundary.ts`, `time-readback.ts`, `source-review-evidence.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `outbox.ts`, `github/issue-publication.ts`, `cost-ledger.ts`, `session-bridge.ts`, `retired-completion.ts`, `admit-improvement.ts`, `evidence-artifacts.ts`, `OfficeProject`, `request.ts`, `record-push.ts`, `github-delivery.ts`, `interrupted-work-recovery.ts`, `sign-in-unpark.ts`, `pr-body.ts`, `push-credentials.ts`, `pre-tool-vendor-readback.ts`, `recovery-read-scope.ts`, `currentAssignment`, `unsent-time.ts`, `.transaction`, `QuotaObservation`, `accept-retrospective.ts`, `source-comparison-packet.ts`, `publish-pr.ts`, `SessionBridge`, `effect.ts`, `moved-by-hand.ts`, `marker-correction-task.ts`, `ticket-evidence.ts`, `marker-adoption.ts`, `assignment-poll.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `Conversation.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11313131313131314 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `release-marker-stop.ts`, `project-graphql.ts`, `HistoryRefusal`, `coordination.ts`, `ref_node_path`, `readiness/failed-check-diagnosis.ts`, `OfficeSnapshot`, `retrospective-subject.ts`, `request.ts`, `record-push.ts`, `decide-review.ts`, `github-delivery.ts`, `App.tsx`, `ref_node_crypto`, `interrupted-work-recovery.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `sign-in-unpark.ts`, `pr-body.ts`, `conversations/conversations.ts`, `incidents.ts`, `scheduled-work.ts`, `recovery-read-scope.ts`, `board-write.ts`, `currentAssignment`, `agents.ts`, `GitHubDelivery`, `statusField`, `writer-admission.ts`, `publish-pr.ts`, `conflict-refresh-budget.ts`, `dependencies.ts`, `effect.ts`, `shared.ts`, `owner-merged-stopped.ts`, `tracking-issue.ts`, `activeEffectId`, `run-retrospective.ts`, `marker-correction-task.ts`, `officeTime`, `it-specialist.ts`, `trial-comment.ts`, `marker-correction.ts`, `marker-adoption.ts`, `scheduler.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `original-git.ts`, `outbox.ts`, `github-check-selection.ts`, `observe-prs.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04079065588499551 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `GitHubDelivery` to `TicketJob`, `project-graphql.ts`, `HistoryRefusal`, `coordination.ts`, `ref_node_path`, `readiness/failed-check-diagnosis.ts`, `request.ts`, `decide-review.ts`, `github-delivery.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `recovery-read-scope.ts`, `board-write.ts`, `currentAssignment`, `agents.ts`, `statusField`, `writer-admission.ts`, `publish-pr.ts`, `dependencies.ts`, `effect.ts`, `owner-merged-stopped.ts`, `shared.ts`, `workflow-log/capture.ts`, `tracking-issue.ts`, `activeEffectId`, `transport.ts`, `marker-correction-task.ts`, `marker-correction.ts`, `marker-adoption.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `.emit`, `github-check-selection.ts`, `observe-prs.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.05157232704402516 - nodes in this community are weakly interconnected._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0731585518102372 - nodes in this community are weakly interconnected._