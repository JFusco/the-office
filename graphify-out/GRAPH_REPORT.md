# Graph Report - the-office  (2026-12-19)

## Corpus Check
- 2114 files · ~966,943 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11780 nodes · 56318 edges · 228 communities (219 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1670 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a3ff37b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- Execute
- officeTime
- request.ts
- metadata-admission.ts
- process.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- knowledge.ts
- constellation-runtime.ts
- Ticket
- App.tsx
- ref_react
- sanitize
- work.ts
- decide-review.ts
- github/issue-publication.ts
- retrospective-subject.ts
- repair-activation.ts
- blocker-followups.ts
- index.ts
- linked-pickup.ts
- http/commands.ts
- jiraBinding
- github-delivery.ts
- investigation/session.ts
- worker-runtime.ts
- judge-resumes.ts
- GitHubDelivery
- read-inventory.ts
- deploy-command.ts
- ref_node_crypto
- admit-improvement.ts
- Lesson
- supervision/session.ts
- agents.ts
- ref_node_sqlite
- deploy.ts
- ticket-stage-runner.ts
- JiraIssuePublisher
- state-parts.ts
- vendor-readback-action.ts
- incidents.ts
- cx
- requireProof
- repair-tip.ts
- Offices
- outbox.ts
- stopped-record.ts
- it-specialist.ts
- inbox.ts
- installation-token.ts
- pr-observation-graphql.ts
- features/commands.ts
- covered-alert/observe.ts
- read-only-stop.ts
- marker-correction.ts
- digest
- repair-session.ts
- ref_zod
- ref_node_fs
- park-writes.ts
- trial-pr-edit.ts
- .save
- OfficeScene.tsx
- recovery.ts
- ServiceHealthPanel.tsx
- features/workflow.ts
- ControlStore
- enrollment-gate.ts
- hours-history.ts
- refusal.ts
- security.ts
- change-scope.ts
- pre-tool-vendor-readback.ts
- TicketJob
- accessibility-sources.ts
- indeterminate
- observation.ts
- assignment-poll.ts
- sign-in-unpark.ts
- control-store.ts
- hasUncertainEffects
- original-git.ts
- features.ts
- SourceScanArchive
- Goals.tsx
- release-marker-stop.ts
- recovery-route.ts
- cases/projection.ts
- offices.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- CaseDetails.tsx
- cost-ledger.ts
- telemetry.ts
- recorded-gh-command.ts
- .emit
- github.ts
- investigation/wake.ts
- workflow-log/capture.ts
- digest
- observe-github-merges.ts
- call-scope.ts
- repoRoot
- jira-time.ts
- common.cjs
- routing.cjs
- snapshot-stores.ts
- conversations/slack.ts
- excerpts.ts
- Engine
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- follow-operations.ts
- remove-candidate.ts
- run.ts
- publish-refresh.cjs
- cms-handoff/replay.ts
- provider-observation.ts
- Store
- audit.ts
- schema-refusal.ts
- run-accounting.ts
- projects.ts
- deployed-fixes.ts
- display-check.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- OfficeProject
- ref_node_path
- telemetry/report.ts
- it-request.ts
- pnpm-age-violation.ts
- harnessDelivers
- .getEffect
- preferences-store.ts
- TelemetryPanel.tsx
- owned-artifact.ts
- recovery-read-scope.ts
- cms-handoff/capture.ts
- shared.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- write-boundary.ts
- ref_node_child_process
- claude-session-inventory.ts
- read-return.ts
- history-budget.ts
- time-readback.ts
- repair-routes.ts
- quota-writer-attribution.ts
- migrations.ts
- reconcile-merges.cjs
- coordination-pump.ts
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- cms-source-coverage.ts
- on-merge-sync.cjs
- pre-push-boundary.ts
- cms-handoff/ledger.ts
- source-scan-archive.ts
- QuestionNotifications
- accept-stage-result.ts
- goal-reviews.ts
- unsent-time.ts
- lifecycle/contract.ts
- incidents/routes.ts
- daily-cto.ts
- recover-source-scan.ts
- release-manifest.ts
- readBoundedBytesNoFollowSync
- validate_pr_body.cjs
- Role
- time-scope.ts
- release-marker-policy.ts
- prewriter.ts
- detail-html.cjs
- frozen-handoff.ts
- admit-repair-waits.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- repair-session-receipt.ts
- validate_wiki_pr_body.cjs
- dates.cjs
- failed-check-execution.ts
- ref_node_os
- restoreInPlace
- candidate-build.ts
- publisher-wait.ts
- evidence-packet.ts
- source-recheck-coverage.ts
- OfficeConfigView.tsx
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- SessionBridge
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- jira-attempts.ts
- project-policy-config.ts
- command-registry.ts
- spawn-command.ts
- wait-idle.ts
- session-inventory-worker.ts
- canonical
- outcomes/source-comparison.ts
- InFlightOperations
- save-report.ts
- packed-consumer-pnpm.ts
- metadata-park-words.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 833 edges
2. `TicketJob` - 466 edges
3. `digest()` - 416 edges
4. `GitHubDelivery` - 253 edges
5. `command()` - 247 edges
6. `holdReason()` - 205 edges
7. `currentAssignment()` - 190 edges
8. `workKey()` - 181 edges
9. `OfficeSnapshot` - 160 edges
10. `StageResult` - 156 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (228 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (59): currentResolution(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report(), resolution() (+51 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+29 more)

### Community 2 - "Execute"
Cohesion: 0.06
Nodes (77): Execute, closure(), comment(), readBackOrThrow(), adoptDependabot(), AlertIssue, alertIssueBody(), alertIssueTitle() (+69 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (104): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+96 more)

### Community 4 - "request.ts"
Cohesion: 0.09
Nodes (63): accountedWrite(), publishedHead(), sha(), MISSING_NATIVE_LINK, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), REBASE (+55 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (96): metadataParkRecheck(), Park, requestPublishedMetadataRecheck(), recoverMetadataPark(), assertDescriptionScope(), reviewedDescription(), acceptedConflictUpdate(), Binding (+88 more)

### Community 6 - "process.ts"
Cohesion: 0.06
Nodes (67): [id, job, ...extra], project, keychainKeySource(), fetchTransport(), canonicalDigest(), changeDigest(), credentialOptions(), appTrial() (+59 more)

### Community 7 - "scan.ts"
Cohesion: 0.05
Nodes (91): checkProvenance(), carry(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels (+83 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (101): checkpointWorkHistory(), lessonDecisionState(), isLessonDecision(), outboxStop(), groups, Outbox(), ctoInputFailure(), OutboxCTOInput() (+93 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (97): harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), recordLearningOpportunity() (+89 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.05
Nodes (58): brainMaintenance(), PUBLICATION_EVIDENCE, Origin, previewResult, PrivatePreview, safe(), suggestion, suggestionInstruction (+50 more)

### Community 11 - "knowledge.ts"
Cohesion: 0.04
Nodes (97): read(), artifactSchema, commitSchema, DeclaredReviewInput, reviewCandidateSchema, reviewInputSchema, reviewRecoverySchema, sha256Schema (+89 more)

### Community 12 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 13 - "Ticket"
Cohesion: 0.04
Nodes (81): PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), intakeEnumeration() (+73 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (68): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+60 more)

### Community 15 - "ref_react"
Cohesion: 0.06
Nodes (75): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ApprovalPreview(), loadPreview(), DeliveryProps (+67 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (45): assertConversationReadback(), ConversationResultSchema, Conversations, MessageInput, consultDeliveryTeam(), DiscussionHelp, Result, validateDiscussionHelp() (+37 more)

### Community 17 - "work.ts"
Cohesion: 0.06
Nodes (47): hasReaderRecoveryEvidence(), effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness() (+39 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (102): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+94 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (44): assertEnrollable(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+36 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (40): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), withDemand(), appendLearningFacts() (+32 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (89): harnessMergeAttempted(), mergeEffects(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject (+81 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.05
Nodes (89): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), ctoInputIdentityMatches(), ctoInputRecovered() (+81 more)

### Community 23 - "index.ts"
Cohesion: 0.04
Nodes (66): assertQuestionVisibility(), LANES, close(), config, itSpecialist, loadedRevision, offices, releaseLock (+58 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (97): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+89 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.08
Nodes (36): configureNotices(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), declineLessonIssue(), reactivateLesson(), retireLesson() (+28 more)

### Community 26 - "jiraBinding"
Cohesion: 0.07
Nodes (53): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+45 more)

### Community 27 - "github-delivery.ts"
Cohesion: 0.03
Nodes (140): BasePreflightBoardRetry, findingsBlock(), OPEN_FINDINGS_STOP, publishedClosingIssues(), dependabotReviewGuidance(), assertParkDecision(), resumeProviderReviews(), nextJobStage() (+132 more)

### Community 28 - "investigation/session.ts"
Cohesion: 0.08
Nodes (44): caseContext(), turnHistory(), CaseTool, toolContext(), checkout(), paths, finishPlan(), Tools (+36 more)

### Community 29 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (111): candidateWorkspaceEnvironment(), ReviewCompletion, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+103 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (59): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+51 more)

### Community 31 - "GitHubDelivery"
Cohesion: 0.03
Nodes (227): unresolvedVerification(), closeoutReceipt(), GitHubDelivery, assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+219 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 33 - "deploy-command.ts"
Cohesion: 0.06
Nodes (70): StoreDatabase, checkRepairTarget(), health, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, CONTROLLER_ENTRY, ControllerPin (+62 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.10
Nodes (63): releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility() (+55 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (94): discoveredAuthor(), writerRefused(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+86 more)

### Community 36 - "Lesson"
Cohesion: 0.07
Nodes (65): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+57 more)

### Community 37 - "supervision/session.ts"
Cohesion: 0.06
Nodes (64): ledger, ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand() (+56 more)

### Community 38 - "agents.ts"
Cohesion: 0.06
Nodes (46): ReplySchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+38 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency (+55 more)

### Community 40 - "deploy.ts"
Cohesion: 0.09
Nodes (52): Body, DeploymentFenceState, fenceTokenDigest(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+44 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (66): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), approachFingerprint() (+58 more)

### Community 42 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 43 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 44 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (43): completeNativeCheckpoint(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance() (+35 more)

### Community 45 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+39 more)

### Community 46 - "cx"
Cohesion: 0.11
Nodes (36): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+28 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (74): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+66 more)

### Community 48 - "repair-tip.ts"
Cohesion: 0.20
Nodes (17): Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR, repairHistory(), check(), commit() (+9 more)

### Community 49 - "Offices"
Cohesion: 0.18
Nodes (3): GitHubCalls, connectInitiative(), Offices

### Community 50 - "outbox.ts"
Cohesion: 0.07
Nodes (50): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved(), priorConversationResolution() (+42 more)

### Community 51 - "stopped-record.ts"
Cohesion: 0.11
Nodes (35): capabilityBlockedReviews(), latestReviews(), StopFacts, foldMirroredTicketWorkers(), outboxCoverage(), COVERED, EXPECTED, FALLBACK (+27 more)

### Community 52 - "it-specialist.ts"
Cohesion: 0.14
Nodes (22): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld() (+14 more)

### Community 53 - "inbox.ts"
Cohesion: 0.11
Nodes (36): descriptionContext(), historicalCopy(), reviewCopy(), safe(), parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), suggestionReceipt() (+28 more)

### Community 54 - "installation-token.ts"
Cohesion: 0.11
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceIdentity (+11 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "features/commands.ts"
Cohesion: 0.18
Nodes (34): commandFeature(), reviewQuestions(), captureRequest(), automaticIntakeWait(), planningContext(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+26 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (34): OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), observeCoveredAlert(), observeOriginal() (+26 more)

### Community 58 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop(), Run (+26 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.15
Nodes (30): applyCorrection(), moveBranch(), CorrectionInput, CorrectionOutcome, retain(), assertCorrectionCheckout(), bindCorrectionClaim(), correctionInstruction() (+22 more)

### Community 60 - "digest"
Cohesion: 0.10
Nodes (24): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+16 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (36): accountHeld(), reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability() (+28 more)

### Community 62 - "ref_zod"
Cohesion: 0.04
Nodes (78): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+70 more)

### Community 63 - "ref_node_fs"
Cohesion: 0.04
Nodes (102): readQuotaCandidate(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch, candidateIdentity() (+94 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.10
Nodes (58): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+50 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (106): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+98 more)

### Community 66 - ".save"
Cohesion: 0.08
Nodes (65): assignableUsers(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+57 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 68 - "recovery.ts"
Cohesion: 0.14
Nodes (25): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+17 more)

### Community 69 - "ServiceHealthPanel.tsx"
Cohesion: 0.13
Nodes (25): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), nativeDeliveryResolved(), DailyCTOSummary, deskBlockerSummary() (+17 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (63): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), planPrompt(), artifactPath() (+55 more)

### Community 71 - "ControlStore"
Cohesion: 0.19
Nodes (3): Briefing, saveReviewBriefing(), ControlStore

### Community 72 - "enrollment-gate.ts"
Cohesion: 0.24
Nodes (20): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+12 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.15
Nodes (29): Finding, spentHours(), Project, Registry, ticketNumber(), correctHours(), HoursGrant, HoursResult (+21 more)

### Community 74 - "refusal.ts"
Cohesion: 0.09
Nodes (21): accountKey(), currentSubscription(), Subscription, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota(), retainQuotaRefusal() (+13 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 76 - "change-scope.ts"
Cohesion: 0.11
Nodes (34): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+26 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (41): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+33 more)

### Community 78 - "TicketJob"
Cohesion: 0.05
Nodes (134): basePreflightLane(), resumeBasePreflightBoard(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), harnessBlockMove(), harnessParkedCard() (+126 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (22): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+14 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "observation.ts"
Cohesion: 0.17
Nodes (23): boundedEvidence(), FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome, normalizeCause(), IncidentCollector, ProjectObservation (+15 more)

### Community 82 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (79): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+71 more)

### Community 83 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 84 - "control-store.ts"
Cohesion: 0.09
Nodes (13): Clock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema() (+5 more)

### Community 85 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (89): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+81 more)

### Community 86 - "original-git.ts"
Cohesion: 0.12
Nodes (35): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+27 more)

### Community 87 - "features.ts"
Cohesion: 0.11
Nodes (24): FeaturePlanningConfig, normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+16 more)

### Community 88 - "SourceScanArchive"
Cohesion: 0.17
Nodes (7): CaptureRecipient, ArchiveBinding, ScanOrigin, buildSourcePacket(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 89 - "Goals.tsx"
Cohesion: 0.12
Nodes (22): SendMessage, CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card() (+14 more)

### Community 90 - "release-marker-stop.ts"
Cohesion: 0.14
Nodes (21): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+13 more)

### Community 91 - "recovery-route.ts"
Cohesion: 0.10
Nodes (29): PlanningOwner, planningOwner(), followPolicy(), approval, binding, commit, entry, hash (+21 more)

### Community 92 - "cases/projection.ts"
Cohesion: 0.19
Nodes (18): history(), caseLearning(), caseSubject(), caseRevision(), Control, projectCases(), status(), subject() (+10 more)

### Community 93 - "offices.ts"
Cohesion: 0.10
Nodes (62): ConversationRetry, automaticPickupStatus(), createFeature(), discoveryPrompt(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+54 more)

### Community 94 - "service-health.ts"
Cohesion: 0.08
Nodes (32): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+24 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (44): readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), checkedScope, compareSource(), comparison (+36 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.15
Nodes (22): FeatureQuestionProjection, OutboxQuestionRound(), send(), authors, FeatureConversation(), draftKey(), readDraft(), saveDraft() (+14 more)

### Community 97 - "CaseDetails.tsx"
Cohesion: 0.15
Nodes (31): endpoint(), digest, event, lesson, overlordCase, OverlordCase, text, CaseReport() (+23 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (34): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+26 more)

### Community 99 - "telemetry.ts"
Cohesion: 0.09
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - ".emit"
Cohesion: 0.15
Nodes (13): reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+5 more)

### Community 102 - "github.ts"
Cohesion: 0.04
Nodes (84): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+76 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.07
Nodes (69): referInvestigation(), withoutProviderOccurrence(), knowledgeOutbox(), paused(), actions, Attribution, attribution(), attributionSummary() (+61 more)

### Community 104 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (30): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+22 more)

### Community 105 - "digest"
Cohesion: 0.03
Nodes (190): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), assertOriginal(), recoverCompletedQuota(), hasOrdinaryLaneWrite() (+182 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (61): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+53 more)

### Community 108 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (42): twgProfile(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+34 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "conversations/slack.ts"
Cohesion: 0.08
Nodes (28): reconcileNoticeConfirmations(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, settleRequestedSlackReplacement(), SlackMessages, SlackRequestSchema (+20 more)

### Community 114 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 115 - "Engine"
Cohesion: 0.06
Nodes (18): DirectoryConnection, DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search (+10 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.11
Nodes (38): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+30 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "follow-operations.ts"
Cohesion: 0.04
Nodes (105): displayEnabled(), verifiedDisplayOutcome(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge (+97 more)

### Community 122 - "remove-candidate.ts"
Cohesion: 0.17
Nodes (23): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+15 more)

### Community 123 - "run.ts"
Cohesion: 0.12
Nodes (27): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+19 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "cms-handoff/replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 126 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 127 - "Store"
Cohesion: 0.04
Nodes (84): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), verifySuccessorTag() (+76 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 130 - "run-accounting.ts"
Cohesion: 0.11
Nodes (27): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting() (+19 more)

### Community 131 - "projects.ts"
Cohesion: 0.05
Nodes (68): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeJql(), intakeLocation(), projectListScope(), goalEvidencePath() (+60 more)

### Community 132 - "deployed-fixes.ts"
Cohesion: 0.09
Nodes (43): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+35 more)

### Community 133 - "display-check.ts"
Cohesion: 0.06
Nodes (75): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+67 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (52): ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+44 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, overlaps() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "OfficeProject"
Cohesion: 0.07
Nodes (50): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+42 more)

### Community 142 - "ref_node_path"
Cohesion: 0.05
Nodes (110): pendingQuotaBaseRecovery(), reviewedImplementer(), cleanupDeliveryScratch(), scratchInstructions(), actionInventory(), NativeAction, passiveEvents, passiveItems (+102 more)

### Community 143 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 146 - "harnessDelivers"
Cohesion: 0.03
Nodes (151): ATTEMPT_DELAYS_MS, nextAttemptAt(), quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal() (+143 more)

### Community 147 - ".getEffect"
Cohesion: 0.10
Nodes (31): rejectStalePromotions(), boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+23 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 150 - "owned-artifact.ts"
Cohesion: 0.07
Nodes (48): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+40 more)

### Community 151 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (48): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned() (+40 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 153 - "shared.ts"
Cohesion: 0.04
Nodes (93): BLOCK, initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+85 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "write-boundary.ts"
Cohesion: 0.05
Nodes (52): CommentReceipt, GitHubOperations, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppTrialResult, nextStep() (+44 more)

### Community 158 - "ref_node_child_process"
Cohesion: 0.13
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "read-return.ts"
Cohesion: 0.19
Nodes (17): assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking, due() (+9 more)

### Community 161 - "history-budget.ts"
Cohesion: 0.12
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 162 - "time-readback.ts"
Cohesion: 0.15
Nodes (15): Attempt, JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, dueReadback(), missedSinceVerified() (+7 more)

### Community 163 - "repair-routes.ts"
Cohesion: 0.15
Nodes (16): ModelRoute, effort, pin, policy, provider, Selection, task, claudeArguments() (+8 more)

### Community 164 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (17): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+9 more)

### Community 165 - "migrations.ts"
Cohesion: 0.19
Nodes (13): GoalChangeSchema, pumpCTO(), queueCTOHandoff(), saveGoals(), bindLegacyRetries(), LEGACY_LIMIT, seedProjectLessons(), GoalInput (+5 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (36): MergeNotifications, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+28 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.25
Nodes (15): describe(), diagnoseFailedCheck(), Result, sameExecution(), checkLogLimit, retainedCheckLog(), FailedCheckDiagnosis, FailedCheckIdentity (+7 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "cms-source-coverage.ts"
Cohesion: 0.19
Nodes (15): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+7 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 173 - "cms-handoff/ledger.ts"
Cohesion: 0.17
Nodes (19): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+11 more)

### Community 174 - "source-scan-archive.ts"
Cohesion: 0.15
Nodes (16): captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed (+8 more)

### Community 176 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (120): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+112 more)

### Community 177 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (21): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+13 more)

### Community 178 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 179 - "lifecycle/contract.ts"
Cohesion: 0.21
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 180 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+48 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.17
Nodes (15): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+7 more)

### Community 182 - "recover-source-scan.ts"
Cohesion: 0.17
Nodes (15): changed, Result, sourceScanBusy(), timeout, waiting, digest(), manifest, Owner (+7 more)

### Community 183 - "release-manifest.ts"
Cohesion: 0.11
Nodes (32): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+24 more)

### Community 184 - "readBoundedBytesNoFollowSync"
Cohesion: 0.18
Nodes (14): read(), ghConfigIsCurrent(), ProviderRead, ReadGap, readWorkflowBinary(), config(), ghLaunchProfile(), verify() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "Role"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "frozen-handoff.ts"
Cohesion: 0.18
Nodes (15): ReviewArtifact, ReviewCandidate, ReviewRecovery, compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview (+7 more)

### Community 192 - "admit-repair-waits.ts"
Cohesion: 0.19
Nodes (14): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+6 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 196 - "repair-session-receipt.ts"
Cohesion: 0.23
Nodes (13): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+5 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 199 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 200 - "ref_node_os"
Cohesion: 0.17
Nodes (8): Fetch, NpmPublication, statementSchema, SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "candidate-build.ts"
Cohesion: 0.08
Nodes (40): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+32 more)

### Community 203 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 204 - "evidence-packet.ts"
Cohesion: 0.23
Nodes (10): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+2 more)

### Community 205 - "source-recheck-coverage.ts"
Cohesion: 0.27
Nodes (10): SourceIssue, sourceMarker, baselineOnly(), covered(), finding, historicalGap(), verifiedCoverage(), priorComparisons() (+2 more)

### Community 206 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "SessionBridge"
Cohesion: 0.22
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 216 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 217 - "project-policy-config.ts"
Cohesion: 0.40
Nodes (5): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, parseHolds(), policySchema, ProjectPolicyInput

### Community 218 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 219 - "spawn-command.ts"
Cohesion: 0.13
Nodes (18): ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), GIT_NETWORK (+10 more)

### Community 220 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 221 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 222 - "canonical"
Cohesion: 0.46
Nodes (8): assertActionableFinding(), canonical(), scopeContains(), assertCurrentSourceAcceptance(), baselineLinksMatch(), checkedOrigin(), completeBaselineComparison(), historyEligibility()

### Community 223 - "outcomes/source-comparison.ts"
Cohesion: 0.38
Nodes (6): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), SourceCoverage, CheckedSourceIssue

### Community 225 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 228 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `Execute`, `request.ts`, `metadata-admission.ts`, `process.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `knowledge.ts`, `Ticket`, `sanitize`, `work.ts`, `decide-review.ts`, `github/issue-publication.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `blocker-followups.ts`, `index.ts`, `linked-pickup.ts`, `http/commands.ts`, `jiraBinding`, `github-delivery.ts`, `investigation/session.ts`, `worker-runtime.ts`, `judge-resumes.ts`, `GitHubDelivery`, `deploy-command.ts`, `ref_node_crypto`, `admit-improvement.ts`, `Lesson`, `supervision/session.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `JiraIssuePublisher`, `state-parts.ts`, `vendor-readback-action.ts`, `requireProof`, `Offices`, `outbox.ts`, `it-specialist.ts`, `inbox.ts`, `features/commands.ts`, `covered-alert/observe.ts`, `read-only-stop.ts`, `marker-correction.ts`, `digest`, `ref_zod`, `ref_node_fs`, `park-writes.ts`, `trial-pr-edit.ts`, `.save`, `recovery.ts`, `ServiceHealthPanel.tsx`, `features/workflow.ts`, `enrollment-gate.ts`, `hours-history.ts`, `refusal.ts`, `pre-tool-vendor-readback.ts`, `TicketJob`, `accessibility-sources.ts`, `indeterminate`, `observation.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `control-store.ts`, `hasUncertainEffects`, `original-git.ts`, `release-marker-stop.ts`, `recovery-route.ts`, `cases/projection.ts`, `offices.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `.emit`, `github.ts`, `investigation/wake.ts`, `workflow-log/capture.ts`, `digest`, `observe-github-merges.ts`, `jira-time.ts`, `conversations/slack.ts`, `Engine`, `HistoryRefusal`, `session-bridge.ts`, `follow-operations.ts`, `remove-candidate.ts`, `run.ts`, `provider-observation.ts`, `run-accounting.ts`, `deployed-fixes.ts`, `display-check.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `OfficeProject`, `ref_node_path`, `it-request.ts`, `harnessDelivers`, `.getEffect`, `owned-artifact.ts`, `cms-handoff/capture.ts`, `shared.ts`, `write-boundary.ts`, `read-return.ts`, `history-budget.ts`, `time-readback.ts`, `migrations.ts`, `coordination-pump.ts`, `readiness/failed-check-diagnosis.ts`, `poll-timings.ts`, `cms-handoff/ledger.ts`, `QuestionNotifications`, `accept-stage-result.ts`, `goal-reviews.ts`, `unsent-time.ts`, `incidents/routes.ts`, `recover-source-scan.ts`, `Role`, `time-scope.ts`, `prewriter.ts`, `admit-repair-waits.ts`, `scheduler.ts`, `candidate-build.ts`, `source-recheck-coverage.ts`, `SessionBridge`, `jira-attempts.ts`, `outcomes/source-comparison.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.060882800608828 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `run-accounting.ts`, `metadata-admission.ts`, `maintenance/maintenance.ts`, `knowledge.ts`, `ref_node_path`, `work.ts`, `harnessDelivers`, `blocker-followups.ts`, `shared.ts`, `github-delivery.ts`, `worker-runtime.ts`, `GitHubDelivery`, `read-return.ts`, `Lesson`, `supervision/session.ts`, `quota-writer-attribution.ts`, `ref_node_sqlite`, `vendor-readback-action.ts`, `cms-handoff/ledger.ts`, `accept-stage-result.ts`, `it-specialist.ts`, `inbox.ts`, `recover-source-scan.ts`, `covered-alert/observe.ts`, `Role`, `marker-correction.ts`, `release-marker-policy.ts`, `repair-session.ts`, `ref_zod`, `ref_node_fs`, `trial-pr-edit.ts`, `pre-tool-vendor-readback.ts`, `TicketJob`, `hasUncertainEffects`, `recovery-route.ts`, `outcomes/source-comparison.ts`, `source-review-evidence.ts`, `follow-operations.ts`, `Store`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11304347826086956 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `Execute`, `officeTime`, `request.ts`, `metadata-admission.ts`, `scan.ts`, `run-retrospective.ts`, `knowledge.ts`, `ref_node_path`, `App.tsx`, `sanitize`, `harnessDelivers`, `decide-review.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `recovery-read-scope.ts`, `linked-pickup.ts`, `shared.ts`, `github-delivery.ts`, `worker-runtime.ts`, `GitHubDelivery`, `read-return.ts`, `ref_node_crypto`, `migrations.ts`, `coordination-pump.ts`, `readiness/failed-check-diagnosis.ts`, `vendor-readback-action.ts`, `accept-stage-result.ts`, `outbox.ts`, `it-specialist.ts`, `inbox.ts`, `covered-alert/observe.ts`, `Role`, `marker-correction.ts`, `prewriter.ts`, `ref_node_fs`, `park-writes.ts`, `trial-pr-edit.ts`, `scheduler.ts`, `enrollment-gate.ts`, `observation.ts`, `assignment-poll.ts`, `sign-in-unpark.ts`, `hasUncertainEffects`, `release-marker-stop.ts`, `investigation/wake.ts`, `workflow-log/capture.ts`, `digest`, `observe-github-merges.ts`, `call-scope.ts`, `conversations/slack.ts`, `remove-candidate.ts`, `Store`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Execute` be split into smaller, more focused modules?**
  _Cohesion score 0.06248600223964166 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06677722498618022 - nodes in this community are weakly interconnected._