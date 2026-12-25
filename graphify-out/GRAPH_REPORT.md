# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 1992 files · ~902,324 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 10989 nodes · 51859 edges · 231 communities (223 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1505 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e1b9eddb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- assignment-poll.ts
- officeTime
- MapView.tsx
- digest
- engine.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- http/commands.ts
- matchingOwner
- model-launches/inventory.ts
- own-work.ts
- App.tsx
- worker-runtime.ts
- tracking-issue.ts
- work.ts
- decide-review.ts
- restart-writer.ts
- retrospective-subject.ts
- boundary.ts
- coordination-tick.ts
- unsent-time.ts
- linked-pickup.ts
- notifications.ts
- exercise.cjs
- quota-governor.ts
- Ticket
- knowledge/routes.ts
- judge-resumes.ts
- hours-history.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- lesson-selection.ts
- shared.ts
- jira-stage.ts
- ref_node_sqlite
- accept-retrospective.ts
- ticket-stage-runner.ts
- outbox.ts
- app-config.ts
- source-scan-archive.ts
- display-check.ts
- daily-cto.ts
- change-scope.ts
- ref_zod
- Offices
- GitHubDelivery
- incidents.ts
- it-specialist.ts
- windowFor
- .activeClaims
- pr-observation-graphql.ts
- .transaction
- ticket-evidence.ts
- failed-native-files.ts
- github-delivery.ts
- bound-writer.ts
- sanitize
- checkpoint-completion.ts
- .getEffect
- coordination.ts
- JiraIssuePublisher
- jiraBinding
- OfficeScene.tsx
- .emit
- office-time.ts
- ref_node_crypto
- DeploymentFence
- action-facts.ts
- scan.ts
- ref_node_path
- security.ts
- push-credentials.ts
- state-parts.ts
- run.ts
- ref_react
- investigations/ledger.ts
- Outbox.tsx
- control-store.ts
- write-boundary.ts
- currentAssignment
- delivery-retry.ts
- original-git.ts
- recovery-read-scope.ts
- route-activation.ts
- request.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- service-health.ts
- source-review-evidence.ts
- features.ts
- session-coverage.ts
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- workflow-log/capture.ts
- pr-observation-graphql.ts
- marker-correction.ts
- knowledge.ts
- owner-merged-stopped.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- store-fingerprint.ts
- RecoveryReadEvidence
- excerpts.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- features/commands.ts
- agents.ts
- dependencies.ts
- draft-provenance.ts
- resume-after-sign-in.ts
- telemetry.ts
- owned-artifact.ts
- workflow-audit/audit.ts
- coordination-pump.ts
- pre-tool-vendor-readback.ts
- salvage-worktree.ts
- incidents/routes.ts
- Role
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- Incident
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- pnpm-age-violation.ts
- delivery-authority.ts
- enrollment-gate.ts
- useOfficePreferences.ts
- TelemetryPanel.tsx
- readiness/failed-check-diagnosis.ts
- covered-alert/observe.ts
- cms-handoff/capture.ts
- cost-ledger.ts
- unit-test-scope.mjs
- session-scope.ts
- recorded-gh-command.ts
- Execute
- validate_wiki_pr_body.cjs
- claude-session-inventory.ts
- reuse-quality.mjs
- trial-comment.ts
- accessibility-sources.ts
- github-context.ts
- history-budget.ts
- local-history.ts
- reconcile-merges.cjs
- pre-push-boundary.ts
- expired-refusal.ts
- trial-packet.ts
- ref_node_child_process
- brain/brain-maintenance.ts
- provider-observation.ts
- retire-backlogged.ts
- transport.ts
- repair.ts
- projects.ts
- JiraWorklogTransport
- spawn-command.ts
- common.cjs
- process.ts
- ControlStore
- cto-collector.ts
- service-plist.ts
- telemetry/report.ts
- validate_pr_body.cjs
- retired-completion.ts
- failed-native-archive.ts
- lifecycle/contract.ts
- projectPolicy
- detail-html.cjs
- compare-handoffs.ts
- resolve-recipient.ts
- serve-graph.cjs
- scheduler.ts
- publish-pr.ts
- redact-evidence.ts
- release-marker-policy.ts
- call-ledger.ts
- validate-stage.ts
- index.ts
- command-registry.ts
- contracts/write-identity.ts
- interrupted-work-recovery.ts
- github-proof.ts
- scoped-reads.ts
- pr-transitions.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- work-results/scheduled.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- failed-native-provider.ts
- evidence-artifacts.ts
- LessonReviewState.tsx
- EffectIntent
- session-inventory-worker.ts
- install-service.mjs
- open-issue-list.ts
- cms-source-coverage.ts
- handover-cms.ts
- controller-runtime.ts
- plan-competition.ts
- restoreInPlace
- workKey
- wait-idle.ts
- packed-consumer-pnpm.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 772 edges
2. `TicketJob` - 463 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 249 edges
5. `command()` - 216 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 166 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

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

## Communities (231 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): readOnlyHistory(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (59): maintenanceCandidate(), removeCandidate(), cleanupDue(), retryCandidateCleanup(), BACKLOG_PROMOTION, confirmedGone(), goneQuery(), STOPPED (+51 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (97): officeTime(), SendMessage, FeatureDocuments(), FeatureList(), FeatureOverview(), FeatureWorkspace(), phases, labels (+89 more)

### Community 4 - "MapView.tsx"
Cohesion: 0.05
Nodes (65): KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview() (+57 more)

### Community 5 - "digest"
Cohesion: 0.06
Nodes (118): runHarnessStage(), recoverMetadataPark(), assertDescriptionScope(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+110 more)

### Community 6 - "engine.ts"
Cohesion: 0.05
Nodes (16): slackSendPrompt(), slackVerifyPrompt(), PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, ResumeProject, AzureMonitor, enableNightly() (+8 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (69): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), priorConversationResolution() (+61 more)

### Community 8 - "index.tsx"
Cohesion: 0.07
Nodes (65): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), LinkedFeatures(), QuestionRound(), Briefing(), EmployeeJournal() (+57 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (108): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), learningDigest() (+100 more)

### Community 10 - "http/commands.ts"
Cohesion: 0.05
Nodes (68): clearOwnership(), quotaRestartDecision(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueCaseReadback(), decideImplementation(), attemptedFiling() (+60 more)

### Community 11 - "matchingOwner"
Cohesion: 0.07
Nodes (83): AdmissionOwners, admittedOwners(), matchingOwner(), rejectStalePromotions(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+75 more)

### Community 12 - "model-launches/inventory.ts"
Cohesion: 0.12
Nodes (24): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+16 more)

### Community 13 - "own-work.ts"
Cohesion: 0.13
Nodes (23): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+15 more)

### Community 14 - "App.tsx"
Cohesion: 0.06
Nodes (65): createConversationDrafts(), outboxSummary(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), App() (+57 more)

### Community 15 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (78): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), AssignmentHints, assignmentQuery(), common, problems, products (+70 more)

### Community 16 - "tracking-issue.ts"
Cohesion: 0.04
Nodes (102): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), readBackOrThrow(), retryRead(), AlertIssue (+94 more)

### Community 17 - "work.ts"
Cohesion: 0.07
Nodes (40): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+32 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (108): writerOutbox(), jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail() (+100 more)

### Community 19 - "restart-writer.ts"
Cohesion: 0.12
Nodes (28): deliveryRetryDecisions(), quotaReplayBlocker(), writerRestartInstruction(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+20 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (48): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+40 more)

### Community 21 - "boundary.ts"
Cohesion: 0.08
Nodes (43): examples(), rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+35 more)

### Community 22 - "coordination-tick.ts"
Cohesion: 0.19
Nodes (19): reconcileNoticeConfirmations(), dependencyCompletionKey(), checkpointOutcome(), Outcome, reconcileContinuations(), pruneCompletedReads(), pruneStoredReads(), READ_OPERATIONS (+11 more)

### Community 23 - "unsent-time.ts"
Cohesion: 0.26
Nodes (11): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), markUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS (+3 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (85): refreshBacklogPromotionOutbox(), admitReadyCards(), IntakeContext, automaticLane(), firstBacklog(), hasTriagePromotion(), markObservedPromotions(), markTriageReadyObservations() (+77 more)

### Community 25 - "notifications.ts"
Cohesion: 0.09
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+22 more)

### Community 26 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 27 - "quota-governor.ts"
Cohesion: 0.09
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, SelectedWriter, CORE_RESERVE, noQuotaHold (+15 more)

### Community 28 - "Ticket"
Cohesion: 0.09
Nodes (36): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+28 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (38): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+30 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (42): absent(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof() (+34 more)

### Community 31 - "hours-history.ts"
Cohesion: 0.10
Nodes (33): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+25 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.06
Nodes (60): [cmd,...rawArgs], AppTrialCommandIO, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner() (+52 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (72): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), absentAdmission(), compareAdmissions() (+64 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): currentOutbox(), restartStoppedWriters(), unchangedSinceAccepted(), canonical(), displayBySubject(), redactEvidence(), assessResumes(), Standing (+67 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (66): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), assessLessonGap() (+58 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.06
Nodes (93): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), coverageGuidance(), coverageInputs(), knowledgeSnapshot() (+85 more)

### Community 37 - "shared.ts"
Cohesion: 0.03
Nodes (152): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), unsettledFor() (+144 more)

### Community 38 - "jira-stage.ts"
Cohesion: 0.06
Nodes (55): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, boundedDiagnostics() (+47 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+58 more)

### Community 40 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (20): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+12 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (93): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+85 more)

### Community 42 - "outbox.ts"
Cohesion: 0.06
Nodes (49): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+41 more)

### Community 43 - "app-config.ts"
Cohesion: 0.10
Nodes (32): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+24 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+16 more)

### Community 45 - "display-check.ts"
Cohesion: 0.07
Nodes (49): DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_PROBE, DISPLAY_REVERSED, DISPLAY_STAGE (+41 more)

### Community 46 - "daily-cto.ts"
Cohesion: 0.10
Nodes (29): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats() (+21 more)

### Community 47 - "change-scope.ts"
Cohesion: 0.11
Nodes (33): LEVELS, levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled(), statedApproach(), verifiedCandidate() (+25 more)

### Community 48 - "ref_zod"
Cohesion: 0.06
Nodes (60): commit, comparison, sha, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin() (+52 more)

### Community 49 - "Offices"
Cohesion: 0.13
Nodes (6): connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "GitHubDelivery"
Cohesion: 0.03
Nodes (102): currentBoundWorker(), OPEN_FINDINGS_STOP, legacyRecovery(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords() (+94 more)

### Community 51 - "incidents.ts"
Cohesion: 0.05
Nodes (101): capabilityBlockedReviews(), latestReviews(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident, ObservedSubject (+93 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.08
Nodes (37): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, diagnosticSnapshot() (+29 more)

### Community 53 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 54 - ".activeClaims"
Cohesion: 0.06
Nodes (52): recoverCTOInput(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+44 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - ".transaction"
Cohesion: 0.09
Nodes (38): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), helperTelemetry(), planningContext() (+30 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.16
Nodes (20): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+12 more)

### Community 58 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 59 - "github-delivery.ts"
Cohesion: 0.03
Nodes (137): BasePreflightBoardRetry, readBoundRecovery(), verifySuccessorRun(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+129 more)

### Community 60 - "bound-writer.ts"
Cohesion: 0.08
Nodes (33): validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+25 more)

### Community 61 - "sanitize"
Cohesion: 0.06
Nodes (53): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+45 more)

### Community 62 - "checkpoint-completion.ts"
Cohesion: 0.22
Nodes (12): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), publishedBrainCompletion(), retiredBrainCompletion() (+4 more)

### Community 63 - ".getEffect"
Cohesion: 0.05
Nodes (122): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+114 more)

### Community 64 - "coordination.ts"
Cohesion: 0.14
Nodes (19): completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), maintenanceSuperseded(), checkpointWindow() (+11 more)

### Community 65 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (7): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 66 - "jiraBinding"
Cohesion: 0.06
Nodes (86): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+78 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - ".emit"
Cohesion: 0.07
Nodes (8): configureNotices(), savePickup(), followResume(), note(), reconcileAndResumeParked(), say(), BrainFollowup, Coordinator

### Community 69 - "office-time.ts"
Cohesion: 0.05
Nodes (73): assignmentDiagnostics(), diagnosticContext(), OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant (+65 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.07
Nodes (54): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+46 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 72 - "action-facts.ts"
Cohesion: 0.12
Nodes (20): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+12 more)

### Community 73 - "scan.ts"
Cohesion: 0.08
Nodes (32): RequestContext, ServiceContext, OfficeConfigInputs, Source, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay() (+24 more)

### Community 74 - "ref_node_path"
Cohesion: 0.04
Nodes (89): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readQuotaCandidate(), identity, input, publishedConflict(), assertNoModelFallback() (+81 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "push-credentials.ts"
Cohesion: 0.29
Nodes (12): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+4 more)

### Community 77 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 78 - "run.ts"
Cohesion: 0.11
Nodes (29): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+21 more)

### Community 79 - "ref_react"
Cohesion: 0.07
Nodes (53): guidanceExcerpt(), KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), loadPreview(), DeliveryProps (+45 more)

### Community 80 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (37): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+29 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.06
Nodes (50): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), send(), ConversationDraft, handoffStatusLabel, DAYS (+42 more)

### Community 82 - "control-store.ts"
Cohesion: 0.12
Nodes (9): Clock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot() (+1 more)

### Community 83 - "write-boundary.ts"
Cohesion: 0.06
Nodes (48): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource() (+40 more)

### Community 84 - "currentAssignment"
Cohesion: 0.08
Nodes (74): hasOrdinaryLaneWrite(), resolveDeliveryWork(), idle(), acceptConflictRepair(), DRAFT_COMMENT_REFUSAL, draftCommentOmitted(), omissionBinding(), omissionId() (+66 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (61): DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead (+53 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (30): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, pullRequestObservation(), hasCommit(), isSha() (+22 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 88 - "route-activation.ts"
Cohesion: 0.13
Nodes (32): ActiveEntry, RollbackEntry, RouteEntry, prEditProofRefusal(), appHistory(), bindingMatches(), configuredBinding(), held() (+24 more)

### Community 89 - "request.ts"
Cohesion: 0.08
Nodes (73): accountedWrite(), publishedHead(), sha(), deliveryHumanHeld(), outstandingBodyEdit(), botAccount(), LABEL, readBotClosure() (+65 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (41): bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive, Revision (+33 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.11
Nodes (64): Admission, admit(), admissionBlocker(), intakeControls(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait() (+56 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (27): quotaLow(), quotaDeferred(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure (+19 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (61): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence (+53 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 97 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (24): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+16 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (26): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+18 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "marker-correction.ts"
Cohesion: 0.07
Nodes (67): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+59 more)

### Community 104 - "knowledge.ts"
Cohesion: 0.06
Nodes (59): commit(), positiveProviderId(), workflowComparison(), learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject() (+51 more)

### Community 105 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.09
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+31 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (51): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "store-fingerprint.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.13
Nodes (34): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+26 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "features/commands.ts"
Cohesion: 0.16
Nodes (38): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+30 more)

### Community 122 - "agents.ts"
Cohesion: 0.06
Nodes (42): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, done() (+34 more)

### Community 123 - "dependencies.ts"
Cohesion: 0.15
Nodes (28): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), adoptedQuotaWriter(), incompleteDeliveryWriters(), compatible(), DependencyStores (+20 more)

### Community 124 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (27): NativeAction, passiveEvents, passiveItems, passiveRecords, DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft (+19 more)

### Community 125 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 126 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 127 - "owned-artifact.ts"
Cohesion: 0.22
Nodes (14): isFailedITReport(), isInternalReportMessage(), report(), resolution(), single(), acceptedCheckpointResult(), baseline, checkSourceComparison() (+6 more)

### Community 128 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "coordination-pump.ts"
Cohesion: 0.17
Nodes (32): MergeNotifications, ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+24 more)

### Community 130 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+32 more)

### Community 131 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 132 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (50): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+42 more)

### Community 133 - "Role"
Cohesion: 0.07
Nodes (89): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+81 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "Incident"
Cohesion: 0.09
Nodes (25): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+32 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.16
Nodes (20): digest(), partName(), readComparisonPacket(), writeComparisonPacket(), writeObject(), priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand() (+12 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "OfficeProject"
Cohesion: 0.10
Nodes (37): IntakeView, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+29 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.08
Nodes (47): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+39 more)

### Community 144 - "it-request.ts"
Cohesion: 0.17
Nodes (32): pumpIT(), queuedITMessage(), conversationResolved(), certainReceipts(), ConversationState, isEllisReplyInThread(), isItHandoffReply(), ItDisposition (+24 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "delivery-authority.ts"
Cohesion: 0.07
Nodes (71): readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), namedRepairIds(), deliveryAdmission(), assessDeliveryAuthority(), assessDeliveryEligibility() (+63 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.25
Nodes (20): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate() (+12 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (41): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+33 more)

### Community 150 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (26): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+18 more)

### Community 151 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (31): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal() (+23 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 153 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 154 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "Execute"
Cohesion: 0.16
Nodes (22): Execute, readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget() (+14 more)

### Community 158 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 161 - "trial-comment.ts"
Cohesion: 0.13
Nodes (35): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+27 more)

### Community 162 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (70): defaultPickupStatus(), ensurePickupCard(), boundDashboard(), dashboardBindings, DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+62 more)

### Community 163 - "github-context.ts"
Cohesion: 0.05
Nodes (126): pendingQuotaBaseRecovery(), recoverCompletedQuota(), reviewedImplementer(), scratchInstructions(), DECISION_KINDS, needsDecision(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach() (+118 more)

### Community 164 - "history-budget.ts"
Cohesion: 0.19
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute

### Community 165 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 168 - "expired-refusal.ts"
Cohesion: 0.17
Nodes (23): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+15 more)

### Community 169 - "trial-packet.ts"
Cohesion: 0.12
Nodes (23): ProofComment, QualifyEntry, approvedEntry(), AppTrialPacket, BoundTrial, common, digest, isPullPacket() (+15 more)

### Community 170 - "ref_node_child_process"
Cohesion: 0.11
Nodes (23): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+15 more)

### Community 171 - "brain/brain-maintenance.ts"
Cohesion: 0.17
Nodes (13): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+5 more)

### Community 172 - "provider-observation.ts"
Cohesion: 0.12
Nodes (28): az(), correlatedBuild(), nativeRead(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+20 more)

### Community 173 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (35): initialBacklog(), initialManualStart(), recordCandidateCleanup(), CandidateRemoval, attestedCloseoutCards(), AttestedCloseoutWait, harnessCloseout(), PASSING (+27 more)

### Community 174 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 175 - "repair.ts"
Cohesion: 0.10
Nodes (47): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+39 more)

### Community 176 - "projects.ts"
Cohesion: 0.05
Nodes (67): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership() (+59 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.10
Nodes (25): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+17 more)

### Community 179 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 180 - "process.ts"
Cohesion: 0.08
Nodes (51): credentialOptions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+43 more)

### Community 181 - "ControlStore"
Cohesion: 0.15
Nodes (9): DailyCTO, reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING, waitingReport(), ControlStore (+1 more)

### Community 182 - "cto-collector.ts"
Cohesion: 0.28
Nodes (13): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+5 more)

### Community 183 - "service-plist.ts"
Cohesion: 0.12
Nodes (29): DATA, ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+21 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.19
Nodes (17): CostEntry, TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay() (+9 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "retired-completion.ts"
Cohesion: 0.16
Nodes (11): BrainStatusSchema, identity, completion, digest, file, followup, pr, publicPath (+3 more)

### Community 187 - "failed-native-archive.ts"
Cohesion: 0.23
Nodes (13): checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive() (+5 more)

### Community 188 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 189 - "projectPolicy"
Cohesion: 0.07
Nodes (49): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, publisherReviewEvidence(), ReviewStart, covered() (+41 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 192 - "resolve-recipient.ts"
Cohesion: 0.16
Nodes (14): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+6 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.15
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 195 - "publish-pr.ts"
Cohesion: 0.26
Nodes (11): checkCompetingCheckout(), createdContentSha256(), publicationRefs(), assertCandidate(), Candidate, Execute, Publication, publishCandidate() (+3 more)

### Community 196 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 197 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 198 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 199 - "validate-stage.ts"
Cohesion: 0.27
Nodes (10): Execute, installDependencies(), major(), withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible() (+2 more)

### Community 200 - "index.ts"
Cohesion: 0.07
Nodes (46): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+38 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "contracts/write-identity.ts"
Cohesion: 0.45
Nodes (8): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot, EffectWriter

### Community 203 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 204 - "github-proof.ts"
Cohesion: 0.20
Nodes (10): file, run, runs, safeComparison(), sha, time, positive, PublisherRecovery (+2 more)

### Community 205 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 206 - "pr-transitions.ts"
Cohesion: 0.30
Nodes (8): withGitHubOperation(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs(), GOAL_EVIDENCE_LIMITS, GitHubPR

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "work-results/scheduled.ts"
Cohesion: 0.29
Nodes (10): runEvidence(), group(), ExaminedRun, earlier(), Lineage, Root, runKey(), scheduled() (+2 more)

### Community 216 - "failed-native-provider.ts"
Cohesion: 0.36
Nodes (8): dailyCheckpointRoute(), Project, projectById(), checkout(), page(), positive(), sha(), verifyFailedCatalog()

### Community 217 - "evidence-artifacts.ts"
Cohesion: 0.35
Nodes (9): evidenceDirectory(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+1 more)

### Community 218 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 219 - "EffectIntent"
Cohesion: 0.05
Nodes (58): Write, assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications() (+50 more)

### Community 220 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 221 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 222 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 223 - "cms-source-coverage.ts"
Cohesion: 0.16
Nodes (17): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime(), cmsSourceCoverageView() (+9 more)

### Community 224 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 225 - "controller-runtime.ts"
Cohesion: 0.13
Nodes (15): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+7 more)

### Community 226 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 227 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 228 - "workKey"
Cohesion: 0.03
Nodes (261): hasLaneEffect(), actionInventory(), assessmentDomain, assessOriginal(), privatePath(), hash, payload, row (+253 more)

### Community 229 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `assignment-poll.ts`, `digest`, `engine.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `http/commands.ts`, `matchingOwner`, `own-work.ts`, `worker-runtime.ts`, `tracking-issue.ts`, `work.ts`, `decide-review.ts`, `restart-writer.ts`, `retrospective-subject.ts`, `coordination-tick.ts`, `unsent-time.ts`, `linked-pickup.ts`, `notifications.ts`, `Ticket`, `knowledge/routes.ts`, `judge-resumes.ts`, `hours-history.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `lesson-selection.ts`, `jira-stage.ts`, `ref_node_sqlite`, `accept-retrospective.ts`, `ticket-stage-runner.ts`, `app-config.ts`, `daily-cto.ts`, `Offices`, `GitHubDelivery`, `it-specialist.ts`, `.activeClaims`, `.transaction`, `ticket-evidence.ts`, `github-delivery.ts`, `bound-writer.ts`, `sanitize`, `checkpoint-completion.ts`, `.getEffect`, `coordination.ts`, `JiraIssuePublisher`, `jiraBinding`, `.emit`, `office-time.ts`, `ref_node_crypto`, `action-facts.ts`, `ref_node_path`, `push-credentials.ts`, `state-parts.ts`, `run.ts`, `investigations/ledger.ts`, `control-store.ts`, `write-boundary.ts`, `currentAssignment`, `delivery-retry.ts`, `original-git.ts`, `route-activation.ts`, `request.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `indeterminate`, `scheduled-captures.ts`, `source-review-evidence.ts`, `time-scope.ts`, `remove-candidate.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `knowledge.ts`, `owner-merged-stopped.ts`, `observe-github-merges.ts`, `jira-time.ts`, `HistoryRefusal`, `session-bridge.ts`, `features/commands.ts`, `agents.ts`, `dependencies.ts`, `draft-provenance.ts`, `resume-after-sign-in.ts`, `owned-artifact.ts`, `coordination-pump.ts`, `pre-tool-vendor-readback.ts`, `incidents/routes.ts`, `Role`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `OfficeProject`, `run-accounting.ts`, `it-request.ts`, `delivery-authority.ts`, `enrollment-gate.ts`, `covered-alert/observe.ts`, `cms-handoff/capture.ts`, `cost-ledger.ts`, `Execute`, `trial-comment.ts`, `accessibility-sources.ts`, `github-context.ts`, `history-budget.ts`, `trial-packet.ts`, `brain/brain-maintenance.ts`, `provider-observation.ts`, `retire-backlogged.ts`, `projects.ts`, `process.ts`, `retired-completion.ts`, `failed-native-archive.ts`, `projectPolicy`, `resolve-recipient.ts`, `scheduler.ts`, `publish-pr.ts`, `index.ts`, `interrupted-work-recovery.ts`, `scoped-reads.ts`, `failed-native-provider.ts`, `evidence-artifacts.ts`, `EffectIntent`, `controller-runtime.ts`, `workKey`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07547169811320754 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `assignment-poll.ts`, `salvage-worktree.ts`, `incidents/routes.ts`, `digest`, `Role`, `engine.ts`, `pre-tool-vendor-readback.ts`, `http/commands.ts`, `maintenance/maintenance.ts`, `OfficeProject`, `worker-runtime.ts`, `tracking-issue.ts`, `covered-alert/observe.ts`, `cms-handoff/capture.ts`, `notifications.ts`, `cost-ledger.ts`, `Ticket`, `knowledge/routes.ts`, `hours-history.ts`, `trial-comment.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `deploy.ts`, `shared.ts`, `jira-stage.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `brain/brain-maintenance.ts`, `source-scan-archive.ts`, `retire-backlogged.ts`, `provider-observation.ts`, `change-scope.ts`, `ref_zod`, `GitHubDelivery`, `.activeClaims`, `service-plist.ts`, `.transaction`, `ticket-evidence.ts`, `retired-completion.ts`, `github-delivery.ts`, `failed-native-archive.ts`, `projectPolicy`, `checkpoint-completion.ts`, `.getEffect`, `resolve-recipient.ts`, `JiraIssuePublisher`, `jiraBinding`, `publish-pr.ts`, `coordination.ts`, `bound-writer.ts`, `ref_node_crypto`, `validate-stage.ts`, `index.ts`, `command-registry.ts`, `ref_node_path`, `action-facts.ts`, `scheduler.ts`, `write-boundary.ts`, `delivery-retry.ts`, `original-git.ts`, `failed-native-provider.ts`, `EffectIntent`, `poll-timings.ts`, `service-health.ts`, `source-review-evidence.ts`, `controller-runtime.ts`, `remove-candidate.ts`, `workKey`, `knowledge.ts`, `call-scope.ts`, `jira-time.ts`, `session-bridge.ts`, `agents.ts`, `dependencies.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10823311748381129 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `coordination-pump.ts`, `assignment-poll.ts`, `officeTime`, `digest`, `Role`, `run-retrospective.ts`, `matchingOwner`, `worker-runtime.ts`, `tracking-issue.ts`, `delivery-authority.ts`, `restart-writer.ts`, `decide-review.ts`, `enrollment-gate.ts`, `readiness/failed-check-diagnosis.ts`, `covered-alert/observe.ts`, `linked-pickup.ts`, `retrospective-subject.ts`, `coordination-tick.ts`, `Execute`, `trial-comment.ts`, `resume-arrivals.ts`, `github-context.ts`, `expired-refusal.ts`, `outbox.ts`, `retire-backlogged.ts`, `GitHubDelivery`, `incidents.ts`, `it-specialist.ts`, `cto-collector.ts`, `retired-completion.ts`, `github-delivery.ts`, `bound-writer.ts`, `.getEffect`, `publish-pr.ts`, `validate-stage.ts`, `action-facts.ts`, `scan.ts`, `ref_node_path`, `interrupted-work-recovery.ts`, `github-proof.ts`, `currentAssignment`, `delivery-retry.ts`, `original-git.ts`, `recovery-read-scope.ts`, `request.ts`, `scheduled-captures.ts`, `plan-competition.ts`, `remove-candidate.ts`, `workKey`, `marker-correction.ts`, `owner-merged-stopped.ts`, `observe-github-merges.ts`, `call-scope.ts`, `HistoryRefusal`, `dependencies.ts`, `draft-provenance.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `assignment-poll.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05362614913176711 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06849143857017873 - nodes in this community are weakly interconnected._