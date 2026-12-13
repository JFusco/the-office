# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1867 files · ~843,968 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10423 nodes · 48236 edges · 206 communities (198 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1499 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ea373118`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- digest
- currentAssignment
- repair-session.ts
- HistoryRefusal
- coordination.ts
- ref_node_util
- OfficeSnapshot
- write-boundary.ts
- constellation-runtime.ts
- ref_react
- subjectKey
- jira-stage.ts
- decide-review.ts
- team-conversation-pump.ts
- App.tsx
- backlog-promotion.ts
- resume-arrivals.ts
- settle-incidents.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- follow-operations.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- sanitize
- features.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- conversations/slack.ts
- incidents.ts
- scheduled-work.ts
- statusField
- stopped-record.ts
- provider-observation.ts
- wiki-observation.ts
- change-scope.ts
- github.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- LearningSubject
- cms-handoff/ledger.ts
- follow-deploy.ts
- ref_zod
- trial-proof.ts
- dependencies.ts
- reconcileGitHubWrite
- own-work.ts
- time-scope.ts
- command.ts
- .getEffect
- shared.ts
- board-preflight.ts
- config.ts
- Ticket
- repair-activation.ts
- tracking-issue.ts
- recovery-cases.ts
- record-trigger.ts
- project-graphql.ts
- scheduled-captures.ts
- Role
- run-retrospective.ts
- blocker-followups.ts
- run-accounting.ts
- pnpm-age-violation.ts
- officeTime
- outbox.ts
- maintenance/maintenance.ts
- ticket-evidence.ts
- OfficeProject
- jira-attempts.ts
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- connectWith
- ownedPath
- backup-stores.ts
- recovery-read-scope.ts
- ref_node_path
- requireProof
- review-dependencies.ts
- deploy-command.ts
- GitHubDelivery
- OfficeConfigView.tsx
- Store
- index.tsx
- indeterminate
- project-bindings-config.ts
- common.cjs
- command-registry.ts
- QuotaObservation
- merge-wiki-sync.cjs
- Coordinator
- excerpts.ts
- .transaction
- observe-github-merges.ts
- api-routes.ts
- linked-pickup.ts
- QuestionStepper.tsx
- continue-access-only-plan.ts
- reuse-quality.mjs
- weekly-rollup.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- assignment-poll.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- activeEffectId
- on-merge-sync.cjs
- accessibility-sources.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- knowledge.ts
- credential-spans.ts
- Outbox.tsx
- github/issue-publication.ts
- project-binding-blocks.ts
- cost-ledger.ts
- poll-timings.ts
- continue-unsealed-qa.ts
- session-bridge.ts
- harness-baseline.ts
- follow-production.ts
- recover-native.ts
- readiness/failed-check-diagnosis.ts
- failed-native-archive.ts
- record-push.ts
- engine.ts
- project-bindings.ts
- request.ts
- diagnostic-snapshot.ts
- session-context-file.ts
- deliveryInputSha256
- incidents/routes.ts
- recover-source-scan.ts
- session-scope.ts
- bareSpans
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- sign-in-unpark.ts
- telemetry/report.ts
- refresh-issue-state.cjs
- audit.ts
- store/effects.ts
- useLiveTiming.ts
- checkout-status.ts
- write-credential-scope.ts
- retire-backlogged.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- timed-statements.ts
- draft-provenance.ts
- process.ts
- claude-session-inventory.ts
- evidence-artifacts.ts
- repoRoot
- projects.ts
- reconcile-merges.cjs
- original-evidence.ts
- time-ledger.ts
- json-layers.ts
- bare-value.ts
- release-marker-policy.ts
- admit-improvement.ts
- commit-object.ts
- github-delivery.ts
- normalize-question.ts
- intake-owner.ts
- compare-handoffs.ts
- HistoryBudget
- cms-handoff/selection.ts
- incident-command.ts
- intent.ts
- transport.ts
- validate_pr_body.cjs
- judge-resumes.ts
- restoreInPlace
- inspect.ts
- call-scope.ts
- extract-worker.mjs
- wait-idle.ts
- office-qa-handoff.ts
- DeploymentFence
- marker-correction.ts
- seeded-office-lessons.ts
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 721 edges
2. `TicketJob` - 404 edges
3. `digest()` - 315 edges
4. `command()` - 219 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 154 edges
10. `StageResult` - 145 edges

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

## Communities (206 total, 8 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (27): coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds() (+19 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (48): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), assignmentSubject() (+40 more)

### Community 2 - "digest"
Cohesion: 0.04
Nodes (134): assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), METADATA_PARKS_PER_OBSERVATION (+126 more)

### Community 3 - "currentAssignment"
Cohesion: 0.05
Nodes (85): pendingQuotaWriter(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility() (+77 more)

### Community 4 - "repair-session.ts"
Cohesion: 0.07
Nodes (45): exclusive, codexLogin(), evidence(), repairAvailability(), RepairQualification, files(), invalid(), priorSessions() (+37 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.10
Nodes (46): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+38 more)

### Community 6 - "coordination.ts"
Cohesion: 0.08
Nodes (61): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+53 more)

### Community 7 - "ref_node_util"
Cohesion: 0.03
Nodes (229): closeoutReceipt(), verifyQuotaWriterReview(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+221 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (90): TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction(), savedAction() (+82 more)

### Community 9 - "write-boundary.ts"
Cohesion: 0.05
Nodes (63): harnessMergeAttempted(), mergeEffects(), Write, GitHubAppConfig, appJwt(), base64url(), signingKey(), AppKeySource (+55 more)

### Community 10 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 11 - "ref_react"
Cohesion: 0.07
Nodes (60): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), AssignmentKnowledge() (+52 more)

### Community 12 - "subjectKey"
Cohesion: 0.10
Nodes (41): WriterEvidence, attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait(), FailedMailCheck, lastFailedMailCheck() (+33 more)

### Community 13 - "jira-stage.ts"
Cohesion: 0.06
Nodes (59): intakeMembership(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+51 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (107): effectiveParkPickup(), decisionMarker(), DECISION_KINDS, needsDecision(), park(), RefusalPickupParkFailure, HarnessPark, recordMetadataPark() (+99 more)

### Community 15 - "team-conversation-pump.ts"
Cohesion: 0.06
Nodes (52): assertConversationReadback(), ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, finishSupersededReadback() (+44 more)

### Community 16 - "App.tsx"
Cohesion: 0.03
Nodes (91): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+83 more)

### Community 17 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (51): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+43 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (62): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+54 more)

### Community 19 - "settle-incidents.ts"
Cohesion: 0.12
Nodes (19): assessResumes(), Standing, recoveryBreakdown(), admittedId(), absent(), NEVER_ENABLED, ResumeControl, stated() (+11 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (53): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+45 more)

### Community 21 - "work.ts"
Cohesion: 0.07
Nodes (43): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+35 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.10
Nodes (36): capabilityBlockedReviews(), latestReviews(), StopFacts, LANES, foldMirroredTicketWorkers(), outboxCoverage(), COVERED, EXPECTED (+28 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.04
Nodes (95): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+87 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.04
Nodes (109): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+101 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.10
Nodes (59): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark(), finishMetadataPark(), startMetadataParkReadBack() (+51 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.17
Nodes (21): TelemetryReport, DrawerNavigation, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+13 more)

### Community 27 - "sanitize"
Cohesion: 0.07
Nodes (53): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), finishLegacyItReadback() (+45 more)

### Community 28 - "features.ts"
Cohesion: 0.06
Nodes (80): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+72 more)

### Community 29 - "service-health.ts"
Cohesion: 0.10
Nodes (25): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+17 more)

### Community 30 - "index.ts"
Cohesion: 0.07
Nodes (28): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+20 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (82): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+74 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 33 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (26): slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema (+18 more)

### Community 34 - "incidents.ts"
Cohesion: 0.10
Nodes (38): ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync(), Provenance (+30 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (58): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+50 more)

### Community 36 - "statusField"
Cohesion: 0.10
Nodes (45): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), laneEffectKey(), LaneOperation, laneWrite() (+37 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.12
Nodes (26): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+18 more)

### Community 39 - "wiki-observation.ts"
Cohesion: 0.07
Nodes (43): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation() (+35 more)

### Community 40 - "change-scope.ts"
Cohesion: 0.10
Nodes (36): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+28 more)

### Community 41 - "github.ts"
Cohesion: 0.04
Nodes (80): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+72 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+50 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (83): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+75 more)

### Community 44 - "LearningSubject"
Cohesion: 0.06
Nodes (41): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+33 more)

### Community 45 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 46 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (49): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), binding(), buildRunner(), deployFollow(), Input (+41 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.09
Nodes (50): keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile() (+42 more)

### Community 49 - "dependencies.ts"
Cohesion: 0.05
Nodes (68): notOwned(), coveredAuthority(), deliveryAdmission(), legacyRecovery(), AdmissionOwners, admittedOwners(), matchingOwner(), CardResumeRoute (+60 more)

### Community 50 - "reconcileGitHubWrite"
Cohesion: 0.41
Nodes (11): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), returnSelection() (+3 more)

### Community 51 - "own-work.ts"
Cohesion: 0.12
Nodes (25): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+17 more)

### Community 52 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (36): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive, AgentPaths, escape() (+28 more)

### Community 54 - ".getEffect"
Cohesion: 0.12
Nodes (33): MergeNotifications, settleNotLanded(), findComment(), readIssue(), commentDecision(), commentRefused(), decisionComment(), effectFields() (+25 more)

### Community 55 - "shared.ts"
Cohesion: 0.06
Nodes (66): readBoundRecovery(), readBoundResult(), inspect(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs (+58 more)

### Community 56 - "board-preflight.ts"
Cohesion: 0.12
Nodes (44): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), assertCurrent(), blockEffects(), BlockReadPhase, intent(), receipt() (+36 more)

### Community 57 - "config.ts"
Cohesion: 0.13
Nodes (34): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure(), automaticEnabled(), automaticFeature() (+26 more)

### Community 58 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.05
Nodes (81): ActiveEntry, effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp() (+73 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (68): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), harnessEffect(), readBackOrThrow() (+60 more)

### Community 61 - "recovery-cases.ts"
Cohesion: 0.08
Nodes (38): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+30 more)

### Community 62 - "record-trigger.ts"
Cohesion: 0.07
Nodes (74): bindLegacyRetries(), LEGACY_LIMIT, isBlocking(), learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning(), expireLearningPackets() (+66 more)

### Community 63 - "project-graphql.ts"
Cohesion: 0.13
Nodes (36): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), originalBoardWrite(), settleOriginalBoard(), CARD_STATUS_QUERY, cardFieldValuesFrom() (+28 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (65): accounting, DeliverySubject, nonDelivery, originalReads, admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature() (+57 more)

### Community 65 - "Role"
Cohesion: 0.10
Nodes (42): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+34 more)

### Community 66 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (57): BLOCKING, BlockingTrigger, blockingTrigger(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits() (+49 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (74): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+66 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (74): BoundedRead, attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexRollout, CodexTokens (+66 more)

### Community 69 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (121): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+113 more)

### Community 71 - "outbox.ts"
Cohesion: 0.05
Nodes (78): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox() (+70 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+32 more)

### Community 73 - "ticket-evidence.ts"
Cohesion: 0.13
Nodes (25): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+17 more)

### Community 74 - "OfficeProject"
Cohesion: 0.07
Nodes (49): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig() (+41 more)

### Community 75 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+18 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.07
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (54): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+46 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.12
Nodes (33): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+25 more)

### Community 79 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 80 - "ownedPath"
Cohesion: 0.05
Nodes (57): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+49 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 82 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (40): openPullInventory(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll (+32 more)

### Community 83 - "ref_node_path"
Cohesion: 0.03
Nodes (85): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+77 more)

### Community 84 - "requireProof"
Cohesion: 0.09
Nodes (62): operatorRollbackCredential(), OPERATOR_LOGIN, withWriteCredential(), OFFICE_REPOSITORY, branchChecklist(), Gate, originalEffect(), PullDescription (+54 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 86 - "deploy-command.ts"
Cohesion: 0.09
Nodes (39): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+31 more)

### Community 87 - "GitHubDelivery"
Cohesion: 0.09
Nodes (27): installDependencies(), AlertContext, HarnessControl, withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+19 more)

### Community 88 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 89 - "Store"
Cohesion: 0.04
Nodes (54): ConversationRetry, reconcileConversation(), scheduledReconciliation(), packedConsumerPnpmRepair(), sha256(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState() (+46 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (96): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+88 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "project-bindings-config.ts"
Cohesion: 0.11
Nodes (37): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+29 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 94 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "Coordinator"
Cohesion: 0.08
Nodes (17): deliveryIntakeBlocker(), intakeControls(), closingCandidates(), savePickup(), HISTORICAL_ASSIGNEE, enumerateIntakeList(), applyIntakeObservation(), jiraIssueRows() (+9 more)

### Community 98 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 99 - ".transaction"
Cohesion: 0.12
Nodes (24): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), reserveReplacement(), stageBudget(), wakeFeature(), applyHarnessAction(), HarnessActionInput (+16 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "api-routes.ts"
Cohesion: 0.15
Nodes (23): implementationPreview(), implementationContinuationRoute(), goalHistory(), saveGoal(), apiRoute(), codeGraphBlob(), exec, Git (+15 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (62): appendPage(), boundQuery, closesByDirective(), ClosingIssuePull, closingIssues(), DEPENDABOT, refusal(), knownDependabotTracker() (+54 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 104 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 105 - "reuse-quality.mjs"
Cohesion: 0.19
Nodes (11): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), { execFileSync }, hasCanonicalWikiBody() (+3 more)

### Community 106 - "weekly-rollup.ts"
Cohesion: 0.12
Nodes (28): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+20 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.05
Nodes (49): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext(), jiraIntakePrompt(), RefusedQAResult (+41 more)

### Community 110 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (47): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), openDependabotPulls(), adoptDependencyBot() (+39 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.10
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 114 - "Offices"
Cohesion: 0.12
Nodes (4): QuestionNotifications, hasUnsavedOfficeMirror(), InFlightOperations, Offices

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, overlaps() (+7 more)

### Community 116 - "activeEffectId"
Cohesion: 0.15
Nodes (29): hasLaneEffect(), readBackLegacyLane(), Route, Execute, activeEffectId(), HarnessEffect, NEEDS_EFFECT_ID, runGuard() (+21 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 118 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (112): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+104 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (97): digest(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), lessonForProject() (+89 more)

### Community 120 - "original-git.ts"
Cohesion: 0.13
Nodes (34): boundedOutput(), Classification, ClassifyInput, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, Execute (+26 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.08
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+35 more)

### Community 123 - "knowledge.ts"
Cohesion: 0.09
Nodes (26): Input, Kind, RetrospectiveResult, RetrospectiveResultSchema, RollupResultSchema, Stage, ImprovementGrant, KnowledgeRetry (+18 more)

### Community 124 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 125 - "Outbox.tsx"
Cohesion: 0.06
Nodes (41): ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS, dueLessonDecisions() (+33 more)

### Community 126 - "github/issue-publication.ts"
Cohesion: 0.05
Nodes (56): JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+48 more)

### Community 127 - "project-binding-blocks.ts"
Cohesion: 0.14
Nodes (25): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema (+17 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.20
Nodes (22): costLedger(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost(), publishing (+14 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "continue-unsealed-qa.ts"
Cohesion: 0.17
Nodes (20): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+12 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 134 - "recover-native.ts"
Cohesion: 0.09
Nodes (35): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+27 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.23
Nodes (16): completedCheckFailed(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), checkLogLimit, retainedCheckLog() (+8 more)

### Community 136 - "failed-native-archive.ts"
Cohesion: 0.19
Nodes (19): coveredMaintenanceStop(), nativeRecoveryAuthority(), readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records() (+11 more)

### Community 137 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 138 - "engine.ts"
Cohesion: 0.08
Nodes (11): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), drainMaintenance(), reconcileMaintenance() (+3 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.10
Nodes (33): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+25 more)

### Community 140 - "request.ts"
Cohesion: 0.09
Nodes (55): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), belongsTo() (+47 more)

### Community 141 - "diagnostic-snapshot.ts"
Cohesion: 0.15
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth() (+11 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+7 more)

### Community 143 - "deliveryInputSha256"
Cohesion: 0.04
Nodes (104): namedRepairIds(), deliveryHumanHeld(), assertMayMutate(), MISSING_NATIVE_LINK, resumeLinkedDelivery(), botAccount(), LABEL, readBotClosure() (+96 more)

### Community 144 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (79): ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory() (+71 more)

### Community 145 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (27): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, openSourceIssues() (+19 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 150 - "plans.cjs"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+15 more)

### Community 151 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (19): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages() (+11 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): CostEntry, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 153 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), runRead() (+36 more)

### Community 155 - "store/effects.ts"
Cohesion: 0.19
Nodes (8): TrialProvider, RepairAction, RepairTransport, Request, EffectReadback, EffectVerification, EffectVerificationReason, WriteQualification

### Community 156 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 157 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 158 - "write-credential-scope.ts"
Cohesion: 0.15
Nodes (22): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+14 more)

### Community 159 - "retire-backlogged.ts"
Cohesion: 0.22
Nodes (12): initialBacklog(), initialManualStart(), NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+4 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+33 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.08
Nodes (37): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+29 more)

### Community 163 - "timed-statements.ts"
Cohesion: 0.22
Nodes (12): StoreTimings, NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed() (+4 more)

### Community 164 - "draft-provenance.ts"
Cohesion: 0.24
Nodes (14): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+6 more)

### Community 165 - "process.ts"
Cohesion: 0.06
Nodes (43): [id, job, ...extra], project, recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+35 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "projects.ts"
Cohesion: 0.17
Nodes (13): LEGACY_JIRA_CONNECTION, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects(), contextPacket(), defaultProjectId, DeliverySlot (+5 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "original-evidence.ts"
Cohesion: 0.23
Nodes (12): RunRead, decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots (+4 more)

### Community 172 - "time-ledger.ts"
Cohesion: 0.19
Nodes (15): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), clearUnsent() (+7 more)

### Community 173 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 174 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (68): writerRefused(), writerSuccessor(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+60 more)

### Community 177 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 178 - "github-delivery.ts"
Cohesion: 0.03
Nodes (150): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+142 more)

### Community 179 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 180 - "intake-owner.ts"
Cohesion: 0.29
Nodes (8): Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), cmsOwns(), reroutedBeforeEffects(), latestProposalGroup(), Step

### Community 181 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 183 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 184 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 185 - "intent.ts"
Cohesion: 0.13
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 186 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+17 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (53): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, recordIncidentEvent(), replayed() (+45 more)

### Community 189 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 190 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 191 - "call-scope.ts"
Cohesion: 0.05
Nodes (68): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+60 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 194 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 196 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+44 more)

### Community 200 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `covered-alert/observe.ts`, `worker-runtime.ts`, `digest`, `currentAssignment`, `HistoryRefusal`, `coordination.ts`, `ref_node_util`, `OfficeSnapshot`, `write-boundary.ts`, `subjectKey`, `jira-stage.ts`, `decide-review.ts`, `team-conversation-pump.ts`, `backlog-promotion.ts`, `resume-arrivals.ts`, `investigations/ledger.ts`, `work.ts`, `follow-operations.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `sanitize`, `features.ts`, `deploy.ts`, `conversations/slack.ts`, `scheduled-work.ts`, `statusField`, `provider-observation.ts`, `wiki-observation.ts`, `github.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `LearningSubject`, `cms-handoff/ledger.ts`, `ref_zod`, `trial-proof.ts`, `dependencies.ts`, `reconcileGitHubWrite`, `own-work.ts`, `time-scope.ts`, `command.ts`, `.getEffect`, `shared.ts`, `board-preflight.ts`, `config.ts`, `Ticket`, `repair-activation.ts`, `tracking-issue.ts`, `recovery-cases.ts`, `record-trigger.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `run-retrospective.ts`, `blocker-followups.ts`, `run-accounting.ts`, `outbox.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `jira-attempts.ts`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `ownedPath`, `ref_node_path`, `requireProof`, `indeterminate`, `project-bindings-config.ts`, `QuotaObservation`, `.transaction`, `observe-github-merges.ts`, `api-routes.ts`, `linked-pickup.ts`, `continue-access-only-plan.ts`, `weekly-rollup.ts`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `activeEffectId`, `accessibility-sources.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `knowledge.ts`, `github/issue-publication.ts`, `cost-ledger.ts`, `continue-unsealed-qa.ts`, `session-bridge.ts`, `follow-production.ts`, `recover-native.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `record-push.ts`, `engine.ts`, `project-bindings.ts`, `request.ts`, `diagnostic-snapshot.ts`, `deliveryInputSha256`, `recover-source-scan.ts`, `sign-in-unpark.ts`, `audit.ts`, `store/effects.ts`, `write-credential-scope.ts`, `retire-backlogged.ts`, `pre-tool-vendor-readback.ts`, `draft-provenance.ts`, `process.ts`, `evidence-artifacts.ts`, `original-evidence.ts`, `time-ledger.ts`, `admit-improvement.ts`, `github-delivery.ts`, `intake-owner.ts`, `intent.ts`, `judge-resumes.ts`, `inspect.ts`, `marker-correction.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05672926447574335 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `covered-alert/observe.ts`, `digest`, `currentAssignment`, `HistoryRefusal`, `coordination.ts`, `ref_node_util`, `readiness/failed-check-diagnosis.ts`, `write-boundary.ts`, `record-push.ts`, `OfficeSnapshot`, `request.ts`, `subjectKey`, `decide-review.ts`, `deliveryInputSha256`, `team-conversation-pump.ts`, `backlog-promotion.ts`, `resume-arrivals.ts`, `App.tsx`, `sign-in-unpark.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `retire-backlogged.ts`, `conversations/slack.ts`, `scheduled-work.ts`, `statusField`, `process.ts`, `draft-provenance.ts`, `original-evidence.ts`, `dependencies.ts`, `github-delivery.ts`, `reconcileGitHubWrite`, `board-preflight.ts`, `tracking-issue.ts`, `record-trigger.ts`, `project-graphql.ts`, `scheduled-captures.ts`, `inspect.ts`, `call-scope.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `marker-correction.ts`, `outbox.ts`, `officeTime`, `trial-comment.ts`, `ownedPath`, `recovery-read-scope.ts`, `ref_node_path`, `GitHubDelivery`, `Store`, `observe-github-merges.ts`, `linked-pickup.ts`, `assignment-poll.ts`, `activeEffectId`, `original-git.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04456859093730602 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `cost-ledger.ts`, `worker-runtime.ts`, `continue-unsealed-qa.ts`, `session-bridge.ts`, `repair-session.ts`, `coordination.ts`, `ref_node_util`, `recover-native.ts`, `record-push.ts`, `engine.ts`, `write-boundary.ts`, `request.ts`, `project-bindings.ts`, `failed-native-archive.ts`, `incidents/routes.ts`, `recover-source-scan.ts`, `follow-operations.ts`, `delivery-retry.ts`, `features.ts`, `service-health.ts`, `index.ts`, `retire-backlogged.ts`, `write-credential-scope.ts`, `pre-tool-vendor-readback.ts`, `deploy.ts`, `statusField`, `provider-observation.ts`, `wiki-observation.ts`, `change-scope.ts`, `github.ts`, `ticket-stage-runner.ts`, `LearningSubject`, `cms-handoff/ledger.ts`, `follow-deploy.ts`, `ref_zod`, `admit-improvement.ts`, `dependencies.ts`, `github-delivery.ts`, `trial-proof.ts`, `time-ledger.ts`, `command.ts`, `shared.ts`, `intent.ts`, `Ticket`, `repair-activation.ts`, `project-graphql.ts`, `call-scope.ts`, `marker-correction.ts`, `maintenance/maintenance.ts`, `ticket-evidence.ts`, `jira-attempts.ts`, `jira-time.ts`, `connectWith`, `ref_node_path`, `requireProof`, `deploy-command.ts`, `GitHubDelivery`, `Store`, `project-bindings-config.ts`, `command-registry.ts`, `api-routes.ts`, `linked-pickup.ts`, `continue-access-only-plan.ts`, `weekly-rollup.ts`, `agents.ts`, `session-bridge.ts`, `accessibility-sources.ts`, `original-git.ts`, `.emit`, `github/issue-publication.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.050250515767757145 - nodes in this community are weakly interconnected._
- **Should `repair-session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0662004662004662 - nodes in this community are weakly interconnected._