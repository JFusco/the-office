# Graph Report - the-office  (2026-12-02)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 10096 nodes · 43269 edges · 221 communities (211 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1338 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `79222923`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TicketJob
- superseded-wiki-pr.ts
- index.tsx
- activeEffectId
- accessibility-sources.ts
- MapView.tsx
- OfficeSnapshot
- cx
- holdReason
- triage.ts
- outbox.ts
- launch.mjs
- assertDeliveryMayMutate
- worker-runtime.ts
- StageResult
- incidents.ts
- publish-pr.ts
- index.ts
- resume-arrivals.ts
- digest
- sanitize
- ref_node_crypto
- bot-redo/request.ts
- ticket-stage-runner.ts
- launcher-run.ts
- ref_node_path
- process.ts
- codex-handoff.ts
- overseer-launch.mjs
- .getEffect
- runner-root.ts
- command
- workKey
- OfficeScene.tsx
- jiraBinding
- overseer-launch.mjs
- .save
- credential-spans.ts
- OfficeScene.tsx
- stopped-record.ts
- App.tsx
- features/commands.ts
- accept-stage-result.ts
- unsent-draft/resume.ts
- budget-ledger.ts
- cec/issue-publication.ts
- agents.ts
- jiraBinding
- retry-entry.ts
- .activeClaims
- run-retrospective.ts
- scheduled-captures.ts
- knowledge.ts
- weekly-rollup.ts
- worker-sandbox-run.ts
- sanitizeObject
- intent.ts
- delivery-retry.ts
- marker-correction.ts
- local-config.ts
- Refused
- deploy-plan.ts
- requests.ts
- run-retrospective.ts
- maintenance/maintenance.ts
- currentAssignment
- sandbox-qualification.ts
- activation-recovery.ts
- ref_zod
- coordination.ts
- incidents/routes.ts
- record-trigger.ts
- intake/admission.ts
- recovery/stopped-base-update.ts
- guest-identity.ts
- judge-resumes.ts
- quota-governor.ts
- features.ts
- run-model.ts
- telemetry.ts
- trial-comment.ts
- deploy.ts
- useOfficePreferences.ts
- record-trigger.ts
- cases.ts
- builder_init.py
- scheduled-work.ts
- jira-time.ts
- reader_init.py
- guest-identity.ts
- Conversation.tsx
- scheduler.ts
- cases.ts
- run-accounting.ts
- backup-stores.ts
- refused-qa-result.ts
- .emit
- record-runner-failure.ts
- builder_init.py
- build-image.ts
- digest
- queue-repairs.ts
- pr-observation-graphql.ts
- archive-plan.cjs
- backup-stores.ts
- apk-package.ts
- indeterminate
- reader-layout.ts
- run-directories.ts
- time-scope.ts
- it-specialist.ts
- pr-observation-graphql.ts
- spawn-command.ts
- audit-plan-candidates.cjs
- routing.cjs
- session-bridge.ts
- archive-plan.cjs
- session-context-client.ts
- provider-observation.ts
- cost-ledger.ts
- ref_node_child_process
- assignment-poll.ts
- LaunchDescription.swift
- observe-github-merges.ts
- Engine
- session-bridge.ts
- audit-plan-candidates.cjs
- common.cjs
- Offices
- investigations/ledger.ts
- viewer.js
- ref_node_crypto
- app-config.ts
- harness-baseline.ts
- session-context-file.ts
- MachineRun
- entry.ts
- quota-writer-attribution.ts
- jira-attempts.ts
- build-guest-launcher.mjs
- slack-mapping.ts
- plans.cjs
- viewer.js
- MachineRun
- refresh-issue-state.cjs
- routing.cjs
- work.ts
- poll-timings.ts
- build-guest-launcher.mjs
- goal-reviews.ts
- demand-facts.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- runner-state.ts
- follow-production.ts
- coordination-tick.ts
- redact-evidence.ts
- admit-improvement.ts
- provider-files.ts
- route-head.ts
- recorded-gh-command.ts
- session-scope.ts
- ExitCode
- reader_result.py
- resume-after-sign-in.ts
- packet-image.ts
- source_document.py
- fault
- hashlib
- OutboxLessonDecision.tsx
- reader_result.py
- reconcile-merges.cjs
- reconcile-merges.cjs
- release-marker-policy.ts
- inventoryFault
- capture-session-clone.py
- scope-repair-resume.ts
- resume-control.ts
- ForwardingState
- cpio-newc.ts
- inventoryFault
- DeploymentFence
- SessionBridge
- Foundation
- kernel_image.py
- http/context.ts
- create-candidate.ts
- conflict-refresh-budget.ts
- capture-session-clone.py
- Foundation
- cpio_newc
- worker-sandbox-runtime.ts
- image-scan.ts
- serve-graph.cjs
- cpio_newc
- command-registry.ts
- unsent-draft.ts
- MachineConfiguration.swift
- claude-session-inventory.ts
- validate_pr_body.cjs
- CommittedBrain
- extract-worker.mjs
- extract-worker.mjs
- reuse-quality.mjs
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- incident-command.ts
- unblock-brief.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- session-snapshot-cleanup.ts
- routing.js
- routing.js
- highestStableAtLeast
- slack-supersession.ts
- qa-case-attestation.ts
- writer-restart.ts
- production.ts
- qa.ts
- qa-plan-continuation.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 606 edges
2. `TicketJob` - 361 edges
3. `digest()` - 281 edges
4. `GitHubDelivery` - 198 edges
5. `command()` - 178 edges
6. `currentAssignment()` - 165 edges
7. `holdReason()` - 165 edges
8. `artifact()` - 141 edges
9. `StageResult` - 136 edges
10. `OfficeSnapshot` - 126 edges

## Surprising Connections (you probably didn't know these)
- `EffectVerification` --references--> `WriteQualification`  [EXTRACTED]
  server/store/effects.ts → src/contracts/write-identity.ts
- `ProducedIssue` --references--> `Receipt`  [EXTRACTED]
  server/maintenance/assign-produced-issue.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `DeliverySlot` --references--> `Role`  [EXTRACTED]
  server/office/projects.ts → src/shared.ts
- `CurrentMark()` --indirect_call--> `marker()`  [INFERRED]
  src/work/timeline/TicketTimeline.tsx → server/delivery/closeout/superseded-wiki-pr.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (221 total, 10 thin omitted)

### Community 0 - "TicketJob"
Cohesion: 0.03
Nodes (127): LEGACY_LIMIT, readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), QuotaRestartAuthorization, quotaRestartGuard(), writerRestartInstruction() (+119 more)

### Community 1 - "superseded-wiki-pr.ts"
Cohesion: 0.04
Nodes (110): CommentIntent, CommentReceipt, postProofComment(), ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation() (+102 more)

### Community 2 - "index.tsx"
Cohesion: 0.06
Nodes (93): ctoInputFailure(), OutboxCTOInput(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+85 more)

### Community 3 - "activeEffectId"
Cohesion: 0.07
Nodes (87): recheckBasePreflight(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce(), Lane, MOVABLE, moveLane() (+79 more)

### Community 4 - "accessibility-sources.ts"
Cohesion: 0.04
Nodes (98): accessibilitySources(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+90 more)

### Community 5 - "MapView.tsx"
Cohesion: 0.04
Nodes (84): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+76 more)

### Community 6 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (88): capabilityBlockedReviews(), latestReviews(), metadataParkAction(), ADOPTION_STALLED_MS, projectOutbox(), item(), syncOutbox(), OwnerStepItem (+80 more)

### Community 7 - "cx"
Cohesion: 0.08
Nodes (89): Outbox(), FeatureList(), blockedSummary(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), ServiceHealthPanel() (+81 more)

### Community 8 - "holdReason"
Cohesion: 0.06
Nodes (94): closeoutCheckpoint(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, completedClaim(), coreCloseoutNative(), partialLocalCleanupCandidate(), savedActivationFailure(), continuationNativeReview() (+86 more)

### Community 9 - "triage.ts"
Cohesion: 0.04
Nodes (101): resolveRange(), Agreement, agreement(), anchor(), compare(), disposition(), factsKey(), file() (+93 more)

### Community 10 - "outbox.ts"
Cohesion: 0.04
Nodes (72): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), add(), addSource(), busiest() (+64 more)

### Community 11 - "launch.mjs"
Cohesion: 0.07
Nodes (93): RFC-9562, CHECKOUT, DEFAULT_DEADLINE_MS, existingPlist(), installOverseer(), LABEL, LAUNCHER_SOURCE, renderPlist() (+85 more)

### Community 12 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (88): assertDeliveryMayMutate(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+80 more)

### Community 13 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (62): savedStageCompletion(), pendingQuotaWriter(), candidateWorkspaceEnvironment(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), assignmentSubject(), lessonPurpose() (+54 more)

### Community 14 - "StageResult"
Cohesion: 0.04
Nodes (77): carriedNotRepeated(), changeScopeNote(), Scoped, confirmsMovedHead(), Moved, JiraOperations, movedHeadNote(), parksInJira() (+69 more)

### Community 15 - "incidents.ts"
Cohesion: 0.05
Nodes (85): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), digest(), fingerprint() (+77 more)

### Community 16 - "publish-pr.ts"
Cohesion: 0.07
Nodes (81): retryRead(), Binding, historyBeforeWrite(), matchesBoundDescription(), DescriptionEdit, DescriptionHistory, DescriptionHistoryUnavailable, descriptionRevision() (+73 more)

### Community 17 - "index.ts"
Cohesion: 0.04
Nodes (74): implementationContinuationRoute(), qaPlanRetryRoute(), servedOutbox(), bindLegacyRetries(), isNotice(), close(), config, itSpecialist (+66 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (80): compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet(), localProof(), canonical() (+72 more)

### Community 19 - "digest"
Cohesion: 0.05
Nodes (78): FailureAnswer, failureDigest(), FailureEvent, failureLine(), FailureReceipt, HaltAnswer, haltCondition(), LINE_LIMIT (+70 more)

### Community 20 - "sanitize"
Cohesion: 0.05
Nodes (53): channelNoticeAuthorized(), assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+45 more)

### Community 21 - "ref_node_crypto"
Cohesion: 0.06
Nodes (52): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval() (+44 more)

### Community 22 - "bot-redo/request.ts"
Cohesion: 0.07
Nodes (78): MISSING_NATIVE_LINK, approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), VERB, assertAutomationEffects(), automationMergePolicy() (+70 more)

### Community 23 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (75): attemptKnowledge(), candidateBranchMoved(), applyChangeScope(), endChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+67 more)

### Community 24 - "launcher-run.ts"
Cohesion: 0.04
Nodes (70): bootPart(), attempt(), beginTerm(), AttemptContext, createMarker(), GuestLaunchInput, ignoreLateError(), LAUNCH_LIMITS (+62 more)

### Community 25 - "ref_node_path"
Cohesion: 0.07
Nodes (52): file, folder, logs, root, MISSING_SAVED_PLAN, ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput() (+44 more)

### Community 26 - "process.ts"
Cohesion: 0.08
Nodes (53): reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, readEvidence(), automaticIntakeWait() (+45 more)

### Community 27 - "codex-handoff.ts"
Cohesion: 0.06
Nodes (84): NODE_READ_FILES, PacketFileFacts, writePacketImage(), claudeGeneration(), ClaudeSignIn, normalizeClaudeToken(), readClaudeSignIn(), claimText() (+76 more)

### Community 28 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (68): admitTechnicalReviewPark(), reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, compactSteps(), byteDigest(), pathWithin(), readReviewBytes() (+60 more)

### Community 29 - ".getEffect"
Cohesion: 0.06
Nodes (64): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), findAlertIssue(), Guard (+56 more)

### Community 30 - "runner-root.ts"
Cohesion: 0.05
Nodes (77): guardPresent(), overseerCommand(), reconcileArgs(), resolveCliRoot(), runnerStatus(), DEFAULT_OFFICE_URL, officeUrl(), privateDirectories() (+69 more)

### Community 31 - "command"
Cohesion: 0.06
Nodes (56): sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+48 more)

### Community 32 - "workKey"
Cohesion: 0.06
Nodes (70): PrerequisitesSchema, adoptCandidate(), reported, Scope, advisoryPM(), assertCandidateChildContextCurrent(), readCandidateChildContext(), related (+62 more)

### Community 33 - "OfficeScene.tsx"
Cohesion: 0.11
Nodes (62): dispatchNightly(), drainDelivery(), requestDelivery(), startPilot(), OfficeQAHandoffInput, eligibility(), assertFeatureGate(), bindFeature() (+54 more)

### Community 34 - "jiraBinding"
Cohesion: 0.07
Nodes (50): read(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader (+42 more)

### Community 35 - "overseer-launch.mjs"
Cohesion: 0.07
Nodes (80): acquireLauncherLock(), alone(), ancestry(), assertDirectoryOrAbsent(), attemptRecord(), bounded(), boundedString(), checkOwnedFile() (+72 more)

### Community 36 - ".save"
Cohesion: 0.08
Nodes (61): enumerateIntakeList(), inPickupOrder(), Intake, text(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+53 more)

### Community 37 - "credential-spans.ts"
Cohesion: 0.05
Nodes (72): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+64 more)

### Community 38 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): itAgent(), itDiagnostics(), followUpStatus(), outstandingFollowUps(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark (+58 more)

### Community 39 - "stopped-record.ts"
Cohesion: 0.08
Nodes (59): deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome(), MailCheckOutcome (+51 more)

### Community 40 - "App.tsx"
Cohesion: 0.05
Nodes (64): OfficeProposal, RetrospectiveRecord, WeeklyRollup, Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish() (+56 more)

### Community 41 - "features/commands.ts"
Cohesion: 0.08
Nodes (56): approveFeature(), commandFeature(), createFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+48 more)

### Community 42 - "accept-stage-result.ts"
Cohesion: 0.07
Nodes (58): containedFile(), currentBoundWorker(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+50 more)

### Community 43 - "unsent-draft/resume.ts"
Cohesion: 0.12
Nodes (55): unsettledFor(), assertExistingPublication(), remoteRefs(), Execute, localGitRunner(), Options, originalGit(), integratePublishedTarget() (+47 more)

### Community 44 - "budget-ledger.ts"
Cohesion: 0.08
Nodes (60): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck (+52 more)

### Community 45 - "cec/issue-publication.ts"
Cohesion: 0.08
Nodes (23): intakeJql(), intakeLocation(), Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, descriptionPreimage() (+15 more)

### Community 46 - "agents.ts"
Cohesion: 0.06
Nodes (46): implementationWorkerContext(), intakeMembership(), cecReadbackPrompt(), cecReconcilePrompt(), cecTransitionPrompt(), plainResume(), readbackDispatchGuidance(), RefusedQAResult (+38 more)

### Community 47 - "jiraBinding"
Cohesion: 0.07
Nodes (50): CommentPage, commentReadback(), devUpdate(), HEADLINE, jiraRecord(), unpack(), checkMail(), drainMail() (+42 more)

### Community 48 - "retry-entry.ts"
Cohesion: 0.07
Nodes (51): basePreflightBlock(), basePreflightIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), NOT_AT_TARGET (+43 more)

### Community 49 - ".activeClaims"
Cohesion: 0.08
Nodes (50): adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, incompleteDeliveryWriters(), deliveryIntakeBlocker(), gateRegisteredDelivery(), accounting (+42 more)

### Community 50 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (39): systemClock, checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, readSavedState(), LARGE_KEY_CHARS (+31 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.06
Nodes (62): abandonExpired(), Admission, admit(), admitDeployment(), balance(), bindEvidence(), count(), errcode() (+54 more)

### Community 52 - "knowledge.ts"
Cohesion: 0.05
Nodes (50): normalizeStatement(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, LessonSelection (+42 more)

### Community 53 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (40): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), BRAIN_SCOPE (+32 more)

### Community 54 - "worker-sandbox-run.ts"
Cohesion: 0.06
Nodes (62): timeoutsValid(), CODEX_LAST_MESSAGE_ARGUMENT, CODEX_SCHEMA_ARGUMENT, errorCode(), prepareReaderInput(), ReaderFiles, readerFiles(), writeExclusive() (+54 more)

### Community 55 - "sanitizeObject"
Cohesion: 0.07
Nodes (51): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+43 more)

### Community 56 - "intent.ts"
Cohesion: 0.06
Nodes (50): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+42 more)

### Community 57 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (55): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), readOnlyStageJob(), retryable(), RetryStore, UnsettledRead, BOARD_STOP (+47 more)

### Community 58 - "marker-correction.ts"
Cohesion: 0.08
Nodes (54): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+46 more)

### Community 59 - "local-config.ts"
Cohesion: 0.08
Nodes (50): escaped(), IntakeBinding, intakeEnumeration(), projectListScope(), assertFeaturePlanningConfig(), goalEvidencePath(), azureSchema, deploymentSchema (+42 more)

### Community 60 - "Refused"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), conversationResolved(), readBackConversations() (+46 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (46): runningRevision(), releaseIdentity(), runtimeRevision(), PIN_ENTRY, pinCommand(), ActiveRelease, readActiveRelease(), BUILD_ENV (+38 more)

### Community 62 - "requests.ts"
Cohesion: 0.07
Nodes (46): observePrerequisites(), closeoutReceipt(), boardPreflightCandidate(), boardStop(), originalBoardPreflight(), reconcileBoardPreflight(), stoppedContinuation(), assertCoreCloseoutCoverage() (+38 more)

### Community 63 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (48): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+40 more)

### Community 64 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (40): maintenancePolicies(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+32 more)

### Community 65 - "currentAssignment"
Cohesion: 0.09
Nodes (44): readBoundRecovery(), readBoundResult(), inspect(), quotaWriterReview(), continuationArtifacts(), continuationWorkerProof(), pushAnchor(), sealedHistory() (+36 more)

### Community 66 - "sandbox-qualification.ts"
Cohesion: 0.05
Nodes (55): CLAUDE_PROGRAM, CODEX_PROGRAM, ReaderChoice, ReaderRecipes, readerRecipes(), recipe(), approvedOuterBackend(), OUTER_BACKEND_APPROVAL (+47 more)

### Community 67 - "activation-recovery.ts"
Cohesion: 0.09
Nodes (48): outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), sameQuotaOriginal(), writer(), activationAuditResponseSchema(), ActivationAuditSchema (+40 more)

### Community 68 - "ref_zod"
Cohesion: 0.08
Nodes (40): closingPull(), BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+32 more)

### Community 69 - "coordination.ts"
Cohesion: 0.05
Nodes (20): admitQueuedReview(), reviewAdmission(), deliverySource(), withGitHubSource(), captureGitHubFailures(), BrainFollowup, checkpointWindow(), coordination() (+12 more)

### Community 70 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (45): citationFault(), CitationSchema, ClaimedRange, ResolvedRange, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+37 more)

### Community 71 - "record-trigger.ts"
Cohesion: 0.08
Nodes (48): deliveryMetrics(), median(), baselined(), baselineLearning(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning(), packetReferences() (+40 more)

### Community 72 - "intake/admission.ts"
Cohesion: 0.13
Nodes (40): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+32 more)

### Community 73 - "recovery/stopped-base-update.ts"
Cohesion: 0.09
Nodes (44): closeoutRequestResolved(), preparationRequestResolved(), scopeRepairRequestResolved(), assertStoppedBaseAudit(), AuditRow, AWS_KEY_ID, readStoppedBaseAuditCompletion(), StoppedBaseAuditReader (+36 more)

### Community 74 - "guest-identity.ts"
Cohesion: 0.05
Nodes (37): ConversationRetry, matchingRetry(), reconcileConversation(), conversationMapping, messageDigest(), STOPPED, historyMapping, Kind (+29 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 76 - "quota-governor.ts"
Cohesion: 0.09
Nodes (36): withGitHubOperation(), GitHubMonitor, githubPRDescription(), closingDirectives(), ObservedPR, enumValue(), fail(), graphqlPR() (+28 more)

### Community 77 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+33 more)

### Community 78 - "run-model.ts"
Cohesion: 0.07
Nodes (43): LedgerOptions, AttributedFailure, InvocationResult, GroupState, groupState(), RotationEvidence, StagedCodex, PassProof (+35 more)

### Community 79 - "telemetry.ts"
Cohesion: 0.07
Nodes (44): isModelWork(), isTicketModelWork(), ScopePolicy, captureCost(), summary(), awaitingEvidence(), CaptureContext, inCostWindow() (+36 more)

### Community 80 - "trial-comment.ts"
Cohesion: 0.10
Nodes (45): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), readCommentId(), readProofComment(), sendProofComment() (+37 more)

### Community 81 - "deploy.ts"
Cohesion: 0.14
Nodes (37): DeploymentFenceState, fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+29 more)

### Community 82 - "useOfficePreferences.ts"
Cohesion: 0.06
Nodes (28): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+20 more)

### Community 83 - "record-trigger.ts"
Cohesion: 0.10
Nodes (41): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+33 more)

### Community 84 - "cases.ts"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+31 more)

### Community 85 - "builder_init.py"
Cohesion: 0.09
Nodes (22): build_initrd(), build_kernel(), build_squashfs(), concatenated_reader(), _covers(), derive_material(), file_sha256(), main() (+14 more)

### Community 86 - "scheduled-work.ts"
Cohesion: 0.09
Nodes (40): freshOwnershipRead(), settledSlackReadback(), slackRequestSettled(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved(), gateFeatureWork(), requestPriority() (+32 more)

### Community 87 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 88 - "reader_init.py"
Cohesion: 0.06
Nodes (23): list_disks(), main(), _octal(), packet_header(), packet_members(), prepare(), provider_from_cmdline(), publish() (+15 more)

### Community 89 - "guest-identity.ts"
Cohesion: 0.09
Nodes (41): canonicalDevices(), DEVICES, fieldAt(), GuestDevice, GuestIdentityError, readArray(), readRecord(), RecordReader (+33 more)

### Community 90 - "Conversation.tsx"
Cohesion: 0.11
Nodes (33): Conversation(), ConversationDraft, createConversationDrafts(), SendMessage, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), DrawerHeading() (+25 more)

### Community 91 - "scheduler.ts"
Cohesion: 0.09
Nodes (21): Clock, operationsSlot(), PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 92 - "cases.ts"
Cohesion: 0.09
Nodes (40): accepted(), BATTERY_CASES, BATTERY_QUESTION, BatteryCase, CASE_KEYS, caseByKey(), claim(), control() (+32 more)

### Community 93 - "run-accounting.ts"
Cohesion: 0.08
Nodes (36): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+28 more)

### Community 94 - "backup-stores.ts"
Cohesion: 0.09
Nodes (34): RFC-9580, admitInputs(), AdmittedInput, InputAdmissionError, readAdmitted(), AlpineExpectation, AlpineSet, alpineSet() (+26 more)

### Community 95 - "refused-qa-result.ts"
Cohesion: 0.10
Nodes (32): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, withoutReviewAdvisories(), acceptableRefusedQA() (+24 more)

### Community 96 - ".emit"
Cohesion: 0.11
Nodes (31): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+23 more)

### Community 97 - "record-runner-failure.ts"
Cohesion: 0.09
Nodes (35): incidentNotices(), NOTICE_KINDS, readNotices(), STATUS, classify(), isRestoration(), KEY, newer() (+27 more)

### Community 98 - "builder_init.py"
Cohesion: 0.12
Nodes (31): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+23 more)

### Community 99 - "build-image.ts"
Cohesion: 0.08
Nodes (35): FLAGS, REPOSITORY, BUILDER_COMMAND_LINE, BUILDER_DEADLINE_SECONDS, BUILDER_FAILURE_MARKER, BUILDER_RESOURCES, builderFailure(), BuildOptions (+27 more)

### Community 100 - "digest"
Cohesion: 0.12
Nodes (28): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+20 more)

### Community 101 - "queue-repairs.ts"
Cohesion: 0.11
Nodes (33): APPROACH_GUARD_REJECTION, SourceClosed, classifyStop(), stopReason(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive() (+25 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.12
Nodes (35): Classification, Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+27 more)

### Community 103 - "archive-plan.cjs"
Cohesion: 0.08
Nodes (29): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+21 more)

### Community 104 - "backup-stores.ts"
Cohesion: 0.10
Nodes (36): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), BackupEntry, BackupInput, BackupInventory (+28 more)

### Community 105 - "apk-package.ts"
Cohesion: 0.11
Nodes (30): RFC-1952, APK_INDEX_LIMITS, ApkIndex, ApkIndexError, ApkIndexRecord, fault(), parseRecords(), verifyApkIndex() (+22 more)

### Community 106 - "indeterminate"
Cohesion: 0.12
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 107 - "reader-layout.ts"
Cohesion: 0.12
Nodes (35): ApkPackage, BUILDER_APPLETS, BUILDER_LIBRARIES, builderInitrd(), BuilderSources, CpioArchive, CpioEntry, ancestors() (+27 more)

### Community 108 - "run-directories.ts"
Cohesion: 0.10
Nodes (35): commandLineParameters(), consoleFault(), DEADLINE_SECONDS, fault(), hostFile(), LAUNCH_DESCRIPTION_MAX_BYTES, LAUNCH_DESCRIPTION_VERSION, LaunchDescription (+27 more)

### Community 109 - "time-scope.ts"
Cohesion: 0.12
Nodes (33): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), scopeSelector(), JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved() (+25 more)

### Community 110 - "it-specialist.ts"
Cohesion: 0.12
Nodes (24): replacedReadback(), heldFor(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery(), publishITReport() (+16 more)

### Community 111 - "pr-observation-graphql.ts"
Cohesion: 0.13
Nodes (29): ChildRequest, headCheckRuns(), includeBody(), readOpenPRs(), commitOf(), ConnectionPages, embeddedHead(), fail() (+21 more)

### Community 112 - "spawn-command.ts"
Cohesion: 0.12
Nodes (26): childEnvironment(), exitFailure(), inactivityWatch(), At, Errno, errno(), GroupInventory, GroupProbe (+18 more)

### Community 113 - "audit-plan-candidates.cjs"
Cohesion: 0.10
Nodes (24): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+16 more)

### Community 114 - "routing.cjs"
Cohesion: 0.13
Nodes (33): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+25 more)

### Community 115 - "session-bridge.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+15 more)

### Community 116 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 117 - "session-context-client.ts"
Cohesion: 0.12
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_FIX_PROMPT, OfficeFixResult (+17 more)

### Community 118 - "provider-observation.ts"
Cohesion: 0.12
Nodes (27): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+19 more)

### Community 119 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (25): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+17 more)

### Community 120 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+12 more)

### Community 121 - "assignment-poll.ts"
Cohesion: 0.15
Nodes (29): currentOutbox(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), pinCourier (+21 more)

### Community 122 - "LaunchDescription.swift"
Cohesion: 0.14
Nodes (30): fs, main(), path, { spawnSync }, ensureInside(), hasSymlinkComponent(), fieldSpan(), frontmatterProblems() (+22 more)

### Community 123 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 124 - "Engine"
Cohesion: 0.08
Nodes (10): ResumeProject, assignProducedIssue(), ProducedIssue, Result, readBackRepairAssignments(), repairInPickupLane(), candidateOwner(), SETTLED (+2 more)

### Community 125 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): service, codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 126 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 127 - "common.cjs"
Cohesion: 0.14
Nodes (27): connections(), fs, main(), path, crypto, { execFileSync }, fs, path (+19 more)

### Community 128 - "Offices"
Cohesion: 0.13
Nodes (4): QuestionNotifications, mirrorOfficeKnowledge(), InFlightOperations, Offices

### Community 129 - "investigations/ledger.ts"
Cohesion: 0.17
Nodes (19): acceptedCompletionResolution(), investigationCandidates(), investigationId(), finishedSubjectResolution(), investigationFollowUps(), investigationHeld(), interruptedQARerunResolution(), investigationResolution() (+11 more)

### Community 130 - "viewer.js"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+10 more)

### Community 131 - "ref_node_crypto"
Cohesion: 0.14
Nodes (20): enableNightly(), packedConsumerPnpmRepair(), sha256(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), canReleaseOrdinary() (+12 more)

### Community 132 - "app-config.ts"
Cohesion: 0.14
Nodes (24): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+16 more)

### Community 133 - "harness-baseline.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 134 - "session-context-file.ts"
Cohesion: 0.19
Nodes (18): boolean(), BootFile, commandLineParameters(), consoleFault(), decodeLaunchDescription(), digest(), filePath(), integer() (+10 more)

### Community 135 - "MachineRun"
Cohesion: 0.14
Nodes (21): GitHubAppConfig, operatorRollbackCredential(), WriteCredential, GitHubIdentityRuntime, appToken(), bindingOf(), changeDigest(), claimRefusal() (+13 more)

### Community 136 - "entry.ts"
Cohesion: 0.11
Nodes (24): EntryRead, EntrySchema, ID_MAX, parseEntry(), PATH_MAX, PATHS_MAX, PLAYBOOK_KINDS, PLAYBOOK_STAGES (+16 more)

### Community 137 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (17): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+9 more)

### Community 138 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (24): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+16 more)

### Community 139 - "build-guest-launcher.mjs"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 140 - "slack-mapping.ts"
Cohesion: 0.19
Nodes (20): projectSlackDeliveries(), Input, resolveBoundInvestigations(), supersedeSlackDelivery(), boundReplacementRequest(), overseerReplacementRequest(), replacementContext(), slackFingerprint() (+12 more)

### Community 141 - "plans.cjs"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 142 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 143 - "MachineRun"
Cohesion: 0.15
Nodes (4): MachineRun, PendingCause, deadline, signal

### Community 144 - "refresh-issue-state.cjs"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, remoteSlug(), walk(), association(), auditedDigests() (+15 more)

### Community 145 - "routing.cjs"
Cohesion: 0.16
Nodes (24): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+16 more)

### Community 146 - "work.ts"
Cohesion: 0.14
Nodes (19): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+11 more)

### Community 147 - "poll-timings.ts"
Cohesion: 0.15
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 148 - "build-guest-launcher.mjs"
Cohesion: 0.17
Nodes (23): buildLauncher(), codesignEntitlementsArgs(), codesignSignArgs(), codesignVerifyArgs(), DEPLOYMENT_TARGET, ENTITLEMENTS, LAUNCHER_DIR, parseEntitlements() (+15 more)

### Community 149 - "goal-reviews.ts"
Cohesion: 0.13
Nodes (21): timestamp, currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema (+13 more)

### Community 150 - "demand-facts.ts"
Cohesion: 0.15
Nodes (17): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+9 more)

### Community 151 - "recorded-gh-command.ts"
Cohesion: 0.13
Nodes (6): DataPack, newc_index(), TreeSources, scratch_run_id(), take_scratch(), Refused

### Community 152 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 153 - "ExitCode"
Cohesion: 0.09
Nodes (20): knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema, EvidenceSchema, FreshResultSchema (+12 more)

### Community 154 - "runner-state.ts"
Cohesion: 0.13
Nodes (21): at, EMPTY_STATE, IncidentSample, IncidentSummary, InFlight, Intent, JournalIntent, PASS_OUTCOMES (+13 more)

### Community 155 - "follow-production.ts"
Cohesion: 0.20
Nodes (17): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), Azure, AzureRead, containedIn() (+9 more)

### Community 156 - "coordination-tick.ts"
Cohesion: 0.17
Nodes (16): reconcileNoticeConfirmations(), interruptAdoptions(), dependencyCompletionKey(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched() (+8 more)

### Community 157 - "redact-evidence.ts"
Cohesion: 0.13
Nodes (19): credentialSpans(), ordered(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS (+11 more)

### Community 158 - "admit-improvement.ts"
Cohesion: 0.21
Nodes (16): admitImprovement(), improvementEligible(), distinct(), identity(), improvementIncident(), improvementIncidentKey(), improvementManifest(), improvementMarker() (+8 more)

### Community 159 - "provider-files.ts"
Cohesion: 0.16
Nodes (20): buildGuestImage(), publishBuildArtifacts(), ArchiveExecutable, archiveExecutable(), CODEX_ARCHIVE_LIMITS, CODEX_EXECUTABLES, sha256(), Admitted (+12 more)

### Community 160 - "route-head.ts"
Cohesion: 0.16
Nodes (17): ATTEMPT_DELAYS_MS, nextAttemptAt(), NOT_RETRYABLE, releaseFunds(), StoppedWriter, stoppedWriter(), WRITER_STAGES, WriterRestartCandidate (+9 more)

### Community 161 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 162 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 163 - "ExitCode"
Cohesion: 0.12
Nodes (14): emit(), ExitCode, deadlineStop, frameworkFailure, invalidInput, inventoryMismatch, machineError, measurementMismatch (+6 more)

### Community 164 - "reader_result.py"
Cohesion: 0.15
Nodes (10): collect(), claude_verdict(), codex_verdict(), envelope(), frame(), _no_constant(), read_bounded(), stream_events() (+2 more)

### Community 165 - "resume-after-sign-in.ts"
Cohesion: 0.19
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 166 - "packet-image.ts"
Cohesion: 0.17
Nodes (17): readerPacketEntries(), ascii(), memberHeader(), octal(), PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketEntry, PacketEntryName (+9 more)

### Community 167 - "source_document.py"
Cohesion: 0.16
Nodes (5): apg_page_url(), describe(), DocumentText, index_links(), sha()

### Community 168 - "fault"
Cohesion: 0.20
Nodes (14): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+6 more)

### Community 169 - "hashlib"
Cohesion: 0.26
Nodes (15): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+7 more)

### Community 170 - "OutboxLessonDecision.tsx"
Cohesion: 0.26
Nodes (13): LessonDecisionAction, lessonDecisionState(), readLessonDecision(), OutboxLessonDecision(), act(), readStatus(), evidenceText(), field() (+5 more)

### Community 171 - "reader_result.py"
Cohesion: 0.25
Nodes (8): CryptoKit, fault(), checkAllocation(), HeldFile, measureFiles(), openHeld(), physicalPath(), sha256()

### Community 172 - "reconcile-merges.cjs"
Cohesion: 0.17
Nodes (12): BANNER, builtin(), bundleLauncher(), LAUNCHER_BUNDLE, LAUNCHER_ENTRY, launcherChunk(), REPOSITORY, SCRIPT (+4 more)

### Community 173 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 174 - "release-marker-policy.ts"
Cohesion: 0.23
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 175 - "inventoryFault"
Cohesion: 0.28
Nodes (5): className(), emptyDeviceLists(), inventoryDocument(), InventoryFault, inventoryFault()

### Community 177 - "scope-repair-resume.ts"
Cohesion: 0.36
Nodes (11): Ownership, reconcileScopeRepairReadback(), assertScopeRepairResumeFindings(), certain(), effects(), originalClaim(), Ownership, requireThat() (+3 more)

### Community 178 - "resume-control.ts"
Cohesion: 0.31
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 180 - "cpio-newc.ts"
Cohesion: 0.28
Nodes (11): checkedMode(), checkedPath(), CPIO_LIMITS, cpioNewc(), fault(), header(), hex8(), pad4() (+3 more)

### Community 181 - "inventoryFault"
Cohesion: 0.27
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 182 - "DeploymentFence"
Cohesion: 0.30
Nodes (5): assertToken(), Body, DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 183 - "SessionBridge"
Cohesion: 0.26
Nodes (8): DesktopSessions, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 184 - "Foundation"
Cohesion: 0.20
Nodes (7): Foundation, consumeHandoff(), readDescription(), Verb, check, run, Virtualization

### Community 185 - "kernel_image.py"
Cohesion: 0.29
Nodes (3): _gunzip(), kernel_image(), KernelImageError

### Community 186 - "http/context.ts"
Cohesion: 0.22
Nodes (6): ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 187 - "create-candidate.ts"
Cohesion: 0.31
Nodes (9): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+1 more)

### Community 188 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 189 - "capture-session-clone.py"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 190 - "Foundation"
Cohesion: 0.22
Nodes (10): CREDENTIAL_STORES, credentialPresent(), GENERIC_HOST_PATHS, offsets(), Origin, scanImage(), ScanItem, ScanMarkers (+2 more)

### Community 191 - "cpio_newc"
Cohesion: 0.31
Nodes (6): cpio_newc(), push(), _mode(), _path(), CpioError, _member()

### Community 192 - "worker-sandbox-runtime.ts"
Cohesion: 0.33
Nodes (10): storageOverlaps(), within(), code(), INSTALLATION, overlaps(), packageFolder(), regularFile(), RuntimeFacts (+2 more)

### Community 193 - "image-scan.ts"
Cohesion: 0.31
Nodes (7): ACCEPTED_CODEC, codecName(), fault(), KERNEL_LIMITS, KernelImage, kernelImage(), KernelImageError

### Community 194 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 195 - "cpio_newc"
Cohesion: 0.31
Nodes (4): makeConfiguration(), memoryBytes(), StorageRole, storageRoles()

### Community 196 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 197 - "unsent-draft.ts"
Cohesion: 0.36
Nodes (7): PublishedTargetEpisode, PublishedTargetInput, RefreshArtifact, StaleDraftRefresh, PublishedDraftInput, UnsentDraftRecovery, StopReason

### Community 198 - "MachineConfiguration.swift"
Cohesion: 0.39
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 199 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 200 - "validate_pr_body.cjs"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 202 - "extract-worker.mjs"
Cohesion: 0.32
Nodes (7): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR, assertCommit()

### Community 203 - "extract-worker.mjs"
Cohesion: 0.43
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 204 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 205 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 206 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 207 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 208 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 209 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

### Community 210 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 211 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 214 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 215 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **17 isolated node(s):** `RFC-1952`, `RFC-9562`, `deadline`, `deadlineStop`, `frameworkFailure` (+12 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1749 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `ref_node_crypto` to `TicketJob`, `superseded-wiki-pr.ts`, `activeEffectId`, `accessibility-sources.ts`, `OfficeSnapshot`, `holdReason`, `assertDeliveryMayMutate`, `worker-runtime.ts`, `StageResult`, `incidents.ts`, `publish-pr.ts`, `index.ts`, `resume-arrivals.ts`, `sanitize`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `ref_node_path`, `process.ts`, `overseer-launch.mjs`, `.getEffect`, `command`, `workKey`, `OfficeScene.tsx`, `jiraBinding`, `.save`, `stopped-record.ts`, `features/commands.ts`, `accept-stage-result.ts`, `unsent-draft/resume.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `retry-entry.ts`, `.activeClaims`, `run-retrospective.ts`, `knowledge.ts`, `weekly-rollup.ts`, `sanitizeObject`, `intent.ts`, `delivery-retry.ts`, `marker-correction.ts`, `Refused`, `requests.ts`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `currentAssignment`, `activation-recovery.ts`, `ref_zod`, `coordination.ts`, `record-trigger.ts`, `intake/admission.ts`, `recovery/stopped-base-update.ts`, `guest-identity.ts`, `judge-resumes.ts`, `quota-governor.ts`, `telemetry.ts`, `trial-comment.ts`, `scheduled-work.ts`, `jira-time.ts`, `scheduler.ts`, `run-accounting.ts`, `refused-qa-result.ts`, `.emit`, `builder_init.py`, `digest`, `pr-observation-graphql.ts`, `archive-plan.cjs`, `indeterminate`, `time-scope.ts`, `it-specialist.ts`, `pr-observation-graphql.ts`, `routing.cjs`, `session-context-client.ts`, `provider-observation.ts`, `cost-ledger.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `Engine`, `session-bridge.ts`, `Offices`, `investigations/ledger.ts`, `viewer.js`, `ref_node_crypto`, `MachineRun`, `jira-attempts.ts`, `slack-mapping.ts`, `poll-timings.ts`, `goal-reviews.ts`, `demand-facts.ts`, `follow-production.ts`, `coordination-tick.ts`, `admit-improvement.ts`, `route-head.ts`, `resume-after-sign-in.ts`, `fault`, `scope-repair-resume.ts`, `SessionBridge`, `create-candidate.ts`, `validate_pr_body.cjs`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **What connects `RFC-1952`, `RFC-9562`, `deadline` to the rest of the system?**
  _17 weakly-connected nodes found - possible missing edges._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.032443746729461015 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `superseded-wiki-pr.ts`, `index.tsx`, `activeEffectId`, `OfficeSnapshot`, `cx`, `holdReason`, `outbox.ts`, `assertDeliveryMayMutate`, `worker-runtime.ts`, `publish-pr.ts`, `resume-arrivals.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `ref_node_path`, `overseer-launch.mjs`, `.getEffect`, `coordination-tick.ts`, `route-head.ts`, `workKey`, `stopped-record.ts`, `App.tsx`, `hashlib`, `accept-stage-result.ts`, `unsent-draft/resume.ts`, `retry-entry.ts`, `.activeClaims`, `scope-repair-resume.ts`, `delivery-retry.ts`, `marker-correction.ts`, `create-candidate.ts`, `conflict-refresh-budget.ts`, `requests.ts`, `currentAssignment`, `activation-recovery.ts`, `record-trigger.ts`, `intake/admission.ts`, `recovery/stopped-base-update.ts`, `scheduled-work.ts`, `scheduler.ts`, `refused-qa-result.ts`, `digest`, `queue-repairs.ts`, `pr-observation-graphql.ts`, `it-specialist.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `superseded-wiki-pr.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.043228302929795466 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `TicketJob`, `viewer.js`, `activeEffectId`, `accessibility-sources.ts`, `ref_node_crypto`, `jira-attempts.ts`, `outbox.ts`, `worker-runtime.ts`, `StageResult`, `publish-pr.ts`, `index.ts`, `resume-arrivals.ts`, `poll-timings.ts`, `ref_node_crypto`, `bot-redo/request.ts`, `ticket-stage-runner.ts`, `process.ts`, `.getEffect`, `admit-improvement.ts`, `workKey`, `jiraBinding`, `.save`, `fault`, `features/commands.ts`, `accept-stage-result.ts`, `unsent-draft/resume.ts`, `budget-ledger.ts`, `cec/issue-publication.ts`, `agents.ts`, `jiraBinding`, `retry-entry.ts`, `weekly-rollup.ts`, `worker-sandbox-run.ts`, `sanitizeObject`, `intent.ts`, `SessionBridge`, `marker-correction.ts`, `create-candidate.ts`, `deploy-plan.ts`, `requests.ts`, `maintenance/maintenance.ts`, `ref_zod`, `coordination.ts`, `incidents/routes.ts`, `command-registry.ts`, `validate_pr_body.cjs`, `recovery/stopped-base-update.ts`, `extract-worker.mjs`, `quota-governor.ts`, `salvage-worktree.ts`, `deploy.ts`, `jira-time.ts`, `.emit`, `record-runner-failure.ts`, `builder_init.py`, `digest`, `archive-plan.cjs`, `session-bridge.ts`, `provider-observation.ts`, `cost-ledger.ts`, `Engine`, `session-bridge.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `index.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.056322674418604654 - nodes in this community are weakly interconnected._