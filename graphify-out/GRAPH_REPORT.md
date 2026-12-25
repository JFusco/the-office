# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2004 files · ~905,716 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11039 nodes · 52059 edges · 216 communities (210 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1507 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e9e75d19`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- engine.ts
- officeTime
- ref_node_fs
- metadata-admission.ts
- codex-rollout-file.ts
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- weekly-rollup.ts
- metadata-recheck-cards.ts
- model-launches/inventory.ts
- read-only-stop.ts
- App.tsx
- telemetry/subscription/boundary.ts
- activeEffectId
- work.ts
- decide-review.ts
- knowledge.ts
- retrospective-subject.ts
- worker-runtime.ts
- sign-in-unpark.ts
- owner-merged-stopped.ts
- linked-pickup.ts
- write-boundary.ts
- failed-native-archive.ts
- restart-writer.ts
- jiraBinding
- knowledge/routes.ts
- judge-resumes.ts
- hours-history.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- admit-improvement.ts
- checkedProjectKey
- .getEffect
- controller-runtime.ts
- ref_node_sqlite
- hasUncertainEffects
- ticket-stage-runner.ts
- stopped-record.ts
- app-config.ts
- source-scan-archive.ts
- display-check.ts
- assignment-poll-interval.ts
- qa/assignment.ts
- deploy-command.ts
- Offices
- TicketJob
- incidents.ts
- index.ts
- windowFor
- intent.ts
- pr-observation-graphql.ts
- .transaction
- ticket-evidence.ts
- http/commands.ts
- InspectorContent.tsx
- Store
- sanitize
- Ticket
- office-config.ts
- GitHubDelivery
- proof-comment.ts
- .save
- OfficeScene.tsx
- coordination.ts
- shared.ts
- command
- DeploymentFence
- retired-completion.ts
- scan.ts
- ci-publication.ts
- credential-spans.ts
- identity-runtime.ts
- store.ts
- useLiveTiming.ts
- MapView.tsx
- investigations/ledger.ts
- Outbox.tsx
- pnpm-age-violation.ts
- installation-token.ts
- reconcileGitHubWrite
- StateParts
- original-git.ts
- recovery-read-scope.ts
- route-activation.ts
- bot-redo/request.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- service-health.ts
- accessibility-sources.ts
- features.ts
- marker-correction.ts
- time-scope.ts
- remove-candidate.ts
- recorded-gh-command.ts
- inspect.ts
- pr-observation-graphql.ts
- Execute
- bareSpans
- github-check-selection.ts
- observe-github-merges.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- lifecycle/contract.ts
- .emit
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- features/commands.ts
- agents.ts
- json-layers.ts
- admit.ts
- link-draft-issue.ts
- exercise.cjs
- pre-tool-command-inventory.ts
- workflow-audit/audit.ts
- writer-admission.ts
- ownedPath
- bare-value.ts
- incidents/routes.ts
- authorization.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- source-comparison-packet.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- azure.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- readiness/failed-check-diagnosis.ts
- digest
- enrollment-gate.ts
- preferences-store.ts
- ServiceHealthPanel.tsx
- projects.ts
- covered-alert/observe.ts
- ref_zod
- cost-ledger.ts
- owned-artifact.ts
- session-scope.ts
- recorded-gh-command.ts
- retire-history.ts
- validate_wiki_pr_body.cjs
- claude-session-inventory.ts
- reuse-quality.mjs
- session-inventory-worker.ts
- live-reach.ts
- decide-review.ts
- schema-refusal.ts
- merge-reads.cjs
- reconcile-merges.cjs
- record-push.ts
- delivery-authority.ts
- trial-comment.ts
- publish-refresh.cjs
- ref_node_child_process
- provider-observation.ts
- wiki-check.ts
- scheduled
- repair.ts
- local-config.ts
- packed-consumer-pnpm.ts
- process.ts
- common.cjs
- assertWorkerSchema
- daily-cto.ts
- unsent-time.ts
- deploy-plan.ts
- telemetry/report.ts
- validate_pr_body.cjs
- currentAssignment
- cms-handoff/ledger.ts
- detail-html.cjs
- security.ts
- notifications.ts
- serve-graph.cjs
- scheduler.ts
- workflow-log/assignment.ts
- redactEvidence
- release-marker-policy.ts
- validate-stage.ts
- api-routes.ts
- command-registry.ts
- contracts/write-identity.ts
- interrupted-work-recovery.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- transport.ts
- EffectIntent
- outbox.ts
- artifact
- session-coverage.ts
- incident-command.ts
- time-readback.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 773 edges
2. `TicketJob` - 463 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 249 edges
5. `command()` - 219 edges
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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

## Communities (216 total, 6 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved() (+34 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (40): Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+32 more)

### Community 2 - "engine.ts"
Cohesion: 0.04
Nodes (37): withGitHubOperation(), GitHubMonitor, Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+29 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (125): OfficeProposal, RetrospectiveRecord, WeeklyRollup, clockOptions, day, Instant, milliseconds, minutes (+117 more)

### Community 4 - "ref_node_fs"
Cohesion: 0.06
Nodes (77): removeAdoptedClone(), withoutReviewAdvisories(), closeoutReceipt(), assertUnpublishedEffects(), resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+69 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (140): retryRead(), reviewedDescription(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+132 more)

### Community 6 - "codex-rollout-file.ts"
Cohesion: 0.12
Nodes (25): readBoundedNoFollow(), attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, codexHome(), createdAt() (+17 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), NO_RECORD (+48 more)

### Community 8 - "index.tsx"
Cohesion: 0.07
Nodes (60): authors, MemoryRow(), releaseSoundEvents, themeColor, SaveFeedback(), TONE, GoalNoticeForm(), MergeCloseoutForm() (+52 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+95 more)

### Community 10 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (31): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), Input, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+23 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (101): admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute(), effectiveParkPickup() (+93 more)

### Community 12 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 13 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure(), StoppedReadTicket (+24 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (75): createConversationDrafts(), SendMessage, activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context (+67 more)

### Community 15 - "telemetry/subscription/boundary.ts"
Cohesion: 0.10
Nodes (34): examples(), rehearsal(), replayTime, ModelRoute, codexPricedModels(), compareBoundary(), discussion(), Invocation (+26 more)

### Community 16 - "activeEffectId"
Cohesion: 0.04
Nodes (172): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+164 more)

### Community 17 - "work.ts"
Cohesion: 0.06
Nodes (50): dismissalLapse(), clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS (+42 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (104): jiraQueueProgress(), nextStage(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+96 more)

### Community 19 - "knowledge.ts"
Cohesion: 0.05
Nodes (80): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+72 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (52): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+44 more)

### Community 21 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (66): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), MISSING_SAVED_PLAN, Hash, names, Receipt, Text, resolveModelRoute() (+58 more)

### Community 22 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 23 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (89): refreshBacklogPromotionOutbox(), Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES (+81 more)

### Community 25 - "write-boundary.ts"
Cohesion: 0.11
Nodes (25): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential (+17 more)

### Community 26 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (41): file, project, root, projectById(), checkFailedNative(), completedClaim(), FailedNativeOwnership, failedNativeScope() (+33 more)

### Community 27 - "restart-writer.ts"
Cohesion: 0.20
Nodes (19): writerRestartInstruction(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+11 more)

### Community 28 - "jiraBinding"
Cohesion: 0.07
Nodes (54): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+46 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.06
Nodes (40): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+32 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (46): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+38 more)

### Community 31 - "hours-history.ts"
Cohesion: 0.18
Nodes (21): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+13 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, record(), INVENTORY_FILE, recoveryFile(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.10
Nodes (47): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+39 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.11
Nodes (64): canonical(), displayBySubject(), assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+56 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (85): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+77 more)

### Community 36 - "checkedProjectKey"
Cohesion: 0.05
Nodes (90): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+82 more)

### Community 37 - ".getEffect"
Cohesion: 0.16
Nodes (9): settleNotLanded(), GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner(), controllerEffects(), Effects (+1 more)

### Community 38 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (16): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, alive(), ControllerMachine, option(), realMachine() (+8 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (72): privateInventory(), backupDependencies(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+64 more)

### Community 40 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (123): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+115 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (62): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+54 more)

### Community 42 - "stopped-record.ts"
Cohesion: 0.07
Nodes (63): decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+55 more)

### Community 43 - "app-config.ts"
Cohesion: 0.25
Nodes (16): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+8 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+12 more)

### Community 45 - "display-check.ts"
Cohesion: 0.06
Nodes (79): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+71 more)

### Community 46 - "assignment-poll-interval.ts"
Cohesion: 0.13
Nodes (17): maintenanceCandidate(), cleanupDue(), ALERT_SCAN_INTERVAL_MS, alertScanDue(), recordAlertScan(), scanned, unsettledAlert(), listenerHealth() (+9 more)

### Community 47 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+18 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (60): readControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf(), deployCommand(), DeployCommandOptions (+52 more)

### Community 49 - "Offices"
Cohesion: 0.11
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "TicketJob"
Cohesion: 0.03
Nodes (163): BasePreflightBoardRetry, currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+155 more)

### Community 51 - "incidents.ts"
Cohesion: 0.07
Nodes (53): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+45 more)

### Community 52 - "index.ts"
Cohesion: 0.07
Nodes (25): close(), config, itSpecialist, loadedRevision, offices, releaseLock, serviceHealth, snapshot() (+17 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "intent.ts"
Cohesion: 0.06
Nodes (59): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+51 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - ".transaction"
Cohesion: 0.11
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+22 more)

### Community 57 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+20 more)

### Community 58 - "http/commands.ts"
Cohesion: 0.10
Nodes (33): configureNotices(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueCaseReadback(), approvedGap(), declineLessonIssue(), reactivateLesson() (+25 more)

### Community 59 - "InspectorContent.tsx"
Cohesion: 0.05
Nodes (79): employeeDecision(), TeamView, GoalProgress, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+71 more)

### Community 60 - "Store"
Cohesion: 0.05
Nodes (71): ctoInputIdentityMatches(), ctoInputRecovered(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single() (+63 more)

### Community 61 - "sanitize"
Cohesion: 0.05
Nodes (57): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+49 more)

### Community 62 - "Ticket"
Cohesion: 0.07
Nodes (38): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, readbackDispatchGuidance(), waitText(), rerunsInterruptedQA(), officeRefusedQA() (+30 more)

### Community 63 - "office-config.ts"
Cohesion: 0.14
Nodes (21): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, cmsSourceHandoffPolicy (+13 more)

### Community 64 - "GitHubDelivery"
Cohesion: 0.05
Nodes (70): unreplayableQuotaWriter(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+62 more)

### Community 65 - "proof-comment.ts"
Cohesion: 0.19
Nodes (21): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+13 more)

### Community 66 - ".save"
Cohesion: 0.08
Nodes (64): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+56 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (66): labels, outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+58 more)

### Community 68 - "coordination.ts"
Cohesion: 0.05
Nodes (41): savePickup(), admitQueuedReview(), dependencyCompletionKey(), deliverySource(), withGitHubSource(), captureGitHubFailures(), completeNativeCheckpoint(), BrainFollowup (+33 more)

### Community 69 - "shared.ts"
Cohesion: 0.07
Nodes (44): OwnerStepItem, ownerStepItems(), signIn(), assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport() (+36 more)

### Community 70 - "command"
Cohesion: 0.06
Nodes (63): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+55 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 72 - "retired-completion.ts"
Cohesion: 0.12
Nodes (20): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+12 more)

### Community 73 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 74 - "ci-publication.ts"
Cohesion: 0.13
Nodes (24): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+16 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 76 - "identity-runtime.ts"
Cohesion: 0.13
Nodes (19): KeychainKeySource, Execute, keychainKeySource(), bound, service, fetchTransport(), Execute, assertBoundPushDestination() (+11 more)

### Community 77 - "store.ts"
Cohesion: 0.06
Nodes (45): ConversationRetry, reconcileConversation(), Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, DATA (+37 more)

### Community 78 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 79 - "MapView.tsx"
Cohesion: 0.04
Nodes (97): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+89 more)

### Community 80 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (63): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+55 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.09
Nodes (30): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+22 more)

### Community 82 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 83 - "installation-token.ts"
Cohesion: 0.12
Nodes (19): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceAppPrincipals, serviceIdentity, API_VERSION (+11 more)

### Community 84 - "reconcileGitHubWrite"
Cohesion: 0.06
Nodes (93): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+85 more)

### Community 85 - "StateParts"
Cohesion: 0.18
Nodes (7): LARGE_KEY_CHARS, plain(), RedactedEntries, redactEntries(), PartRow, partSize(), StateParts

### Community 86 - "original-git.ts"
Cohesion: 0.11
Nodes (44): readQuotaCandidate(), CheckoutMismatch, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+36 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 88 - "route-activation.ts"
Cohesion: 0.08
Nodes (48): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), githubIdentity(), discoveryAuthors(), appHistory() (+40 more)

### Community 89 - "bot-redo/request.ts"
Cohesion: 0.08
Nodes (72): accountedWrite(), publishedHead(), sha(), assertMayMutate(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure() (+64 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (40): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+32 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "indeterminate"
Cohesion: 0.10
Nodes (43): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+35 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (47): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), automaticPickupStatus(), createFeature(), assessmentSignal() (+39 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (31): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+23 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (90): disqualifiedPlacements, initialBacklogStatus(), readRepo(), boardStatusIdentity(), original(), baseline, BaselineClaim, checkSourceComparison() (+82 more)

### Community 96 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 97 - "marker-correction.ts"
Cohesion: 0.07
Nodes (55): Classification, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+47 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (29): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), boardUsd() (+21 more)

### Community 99 - "remove-candidate.ts"
Cohesion: 0.19
Nodes (20): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+12 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "inspect.ts"
Cohesion: 0.18
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (48): responseBody(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR (+40 more)

### Community 103 - "Execute"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, closure(), comment(), ClassifyInput, Execute

### Community 104 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 105 - "github-check-selection.ts"
Cohesion: 0.06
Nodes (74): resumeProviderReviews(), observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive() (+66 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.11
Nodes (26): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+18 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (47): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+39 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 114 - ".emit"
Cohesion: 0.08
Nodes (52): requeueSpentPreflight(), cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+44 more)

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.07
Nodes (57): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+49 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "features/commands.ts"
Cohesion: 0.20
Nodes (32): commandFeature(), reviewQuestions(), readEvidence(), automaticIntakeWait(), privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait() (+24 more)

### Community 122 - "agents.ts"
Cohesion: 0.03
Nodes (99): ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+91 more)

### Community 123 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 124 - "admit.ts"
Cohesion: 0.10
Nodes (36): controller, messages, Provider, DEVELOPER_MODEL, account(), codexRevision(), emailAddress, expiration() (+28 more)

### Community 125 - "link-draft-issue.ts"
Cohesion: 0.16
Nodes (22): CARD_STATUS_QUERY, publishedClosingIssues(), commentAuthor(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+14 more)

### Community 126 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 127 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 128 - "workflow-audit/audit.ts"
Cohesion: 0.08
Nodes (42): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+34 more)

### Community 129 - "writer-admission.ts"
Cohesion: 0.07
Nodes (59): admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+51 more)

### Community 130 - "ownedPath"
Cohesion: 0.06
Nodes (55): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriterPull() (+47 more)

### Community 131 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 132 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (56): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf() (+48 more)

### Community 133 - "authorization.ts"
Cohesion: 0.07
Nodes (80): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+72 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (65): maintenancePolicies(), CheckpointEligibility, captureMaintenanceStep(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+57 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.13
Nodes (23): sourceGap, receipt, sourceStop(), priorComparisons(), savedSourceEvidence(), accessibilitySources(), dailyCheckpointRoute(), Project (+15 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "azure.ts"
Cohesion: 0.10
Nodes (35): githubPRDescription(), az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+27 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.06
Nodes (49): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, CacheWriteDuration (+41 more)

### Community 144 - "it-request.ts"
Cohesion: 0.15
Nodes (37): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+29 more)

### Community 145 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.21
Nodes (17): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+9 more)

### Community 146 - "digest"
Cohesion: 0.07
Nodes (69): readBoundRecovery(), readBoundResult(), inspect(), assertQuotaEffectsSettled(), actionInventory(), NativeAction, passiveEvents, passiveItems (+61 more)

### Community 147 - "enrollment-gate.ts"
Cohesion: 0.11
Nodes (50): deliveryIntakeBlocker(), intakeControls(), dependencyEligibility(), validatePrerequisites(), approvedDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature() (+42 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "ServiceHealthPanel.tsx"
Cohesion: 0.10
Nodes (36): TelemetryReport, reportHistory(), currentServices(), ServiceHealthPanel(), followUp(), loadOfficeConfig(), OfficeConfigSection(), autoAdoptText() (+28 more)

### Community 150 - "projects.ts"
Cohesion: 0.08
Nodes (36): IntakeView, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+28 more)

### Community 151 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (43): [id, job, ...extra], project, OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix() (+35 more)

### Community 152 - "ref_zod"
Cohesion: 0.05
Nodes (59): Fetch, NpmPublication, statementSchema, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+51 more)

### Community 153 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (27): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+19 more)

### Community 154 - "owned-artifact.ts"
Cohesion: 0.21
Nodes (14): acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf(), contractCli() (+6 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "retire-history.ts"
Cohesion: 0.15
Nodes (17): effectId, input, queueAttestedMetadataReview(), sha256, verifyOriginalLead(), enqueueMetadataRecovery(), readHistoryScope(), applyDisposition() (+9 more)

### Community 158 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 161 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 162 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 163 - "decide-review.ts"
Cohesion: 0.04
Nodes (137): pendingQuotaBaseRecovery(), reviewedImplementer(), scratchInstructions(), requireDeliveryAuthority(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask() (+129 more)

### Community 164 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 165 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 168 - "delivery-authority.ts"
Cohesion: 0.10
Nodes (36): quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict() (+28 more)

### Community 169 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+32 more)

### Community 170 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 171 - "ref_node_child_process"
Cohesion: 0.13
Nodes (12): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), file, folder, logs, root (+4 more)

### Community 172 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 173 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 174 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 175 - "repair.ts"
Cohesion: 0.08
Nodes (58): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+50 more)

### Community 176 - "local-config.ts"
Cohesion: 0.09
Nodes (40): assertFeaturePlanningConfig(), assertAlertAssessors(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, assertUniqueProjectKeys() (+32 more)

### Community 178 - "process.ts"
Cohesion: 0.19
Nodes (13): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+5 more)

### Community 179 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 180 - "assertWorkerSchema"
Cohesion: 0.67
Nodes (3): assertCodexFormats(), assertStrictOutputSchema(), assertWorkerSchema()

### Community 181 - "daily-cto.ts"
Cohesion: 0.05
Nodes (55): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO (+47 more)

### Community 182 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 183 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (46): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+38 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "currentAssignment"
Cohesion: 0.04
Nodes (111): recoverCTOInput(), draftStoppedByInvestigation(), isInvestigationClaim(), assertOriginal(), recoverCompletedQuota(), assessDeliveryAuthority(), accountQuotaWait(), recordJobApproach() (+103 more)

### Community 189 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 192 - "notifications.ts"
Cohesion: 0.05
Nodes (46): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+38 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.17
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 195 - "workflow-log/assignment.ts"
Cohesion: 0.19
Nodes (15): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts() (+7 more)

### Community 196 - "redactEvidence"
Cohesion: 0.10
Nodes (28): attributedRecords(), foldsItsRun(), groupCandidates(), displayFailure(), mailboxFreeze(), frozenKey(), AWS_KEY_ID, JSON_WEB_TOKEN (+20 more)

### Community 197 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 199 - "validate-stage.ts"
Cohesion: 0.39
Nodes (7): withHarnessWork(), Check, harnessChecks(), harnessValidate(), harnessValidationEligible(), scriptExit(), recordWorkerFailure()

### Community 200 - "api-routes.ts"
Cohesion: 0.09
Nodes (37): Link, linkFeature(), assertQuestionVisibility(), featureRoute(), respond(), server, implementationContinuationRoute(), goalHistory() (+29 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "contracts/write-identity.ts"
Cohesion: 0.26
Nodes (14): CommentReceipt, botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep() (+6 more)

### Community 205 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 218 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog() (+16 more)

### Community 219 - "EffectIntent"
Cohesion: 0.04
Nodes (63): Write, featureById(), assertEnrollable(), externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, FeaturePublisher, PublicationReceipt (+55 more)

### Community 224 - "outbox.ts"
Cohesion: 0.06
Nodes (64): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+56 more)

### Community 228 - "artifact"
Cohesion: 0.05
Nodes (110): replacedReadback(), closeoutRecoveryCandidate(), CloseoutRecoveryKind, closeoutRequestResolved(), completedClaim(), savedActivationFailure(), continuationArtifacts(), continuationNativeReview() (+102 more)

### Community 232 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): DesktopSessions, scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained()

### Community 233 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 237 - "time-readback.ts"
Cohesion: 0.11
Nodes (21): Attempt, JiraWorklogAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, TimeLedger, missedSinceVerified() (+13 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `engine.ts`, `ref_node_fs`, `metadata-admission.ts`, `blocker-followups.ts`, `run-retrospective.ts`, `weekly-rollup.ts`, `metadata-recheck-cards.ts`, `read-only-stop.ts`, `activeEffectId`, `work.ts`, `decide-review.ts`, `knowledge.ts`, `retrospective-subject.ts`, `worker-runtime.ts`, `sign-in-unpark.ts`, `owner-merged-stopped.ts`, `linked-pickup.ts`, `write-boundary.ts`, `failed-native-archive.ts`, `restart-writer.ts`, `jiraBinding`, `knowledge/routes.ts`, `judge-resumes.ts`, `hours-history.ts`, `deploy.ts`, `ref_node_crypto`, `admit-improvement.ts`, `checkedProjectKey`, `.getEffect`, `ref_node_sqlite`, `hasUncertainEffects`, `ticket-stage-runner.ts`, `stopped-record.ts`, `assignment-poll-interval.ts`, `Offices`, `TicketJob`, `incidents.ts`, `intent.ts`, `.transaction`, `ticket-evidence.ts`, `http/commands.ts`, `sanitize`, `Ticket`, `office-config.ts`, `GitHubDelivery`, `proof-comment.ts`, `.save`, `OfficeScene.tsx`, `coordination.ts`, `shared.ts`, `command`, `retired-completion.ts`, `ci-publication.ts`, `identity-runtime.ts`, `store.ts`, `investigations/ledger.ts`, `reconcileGitHubWrite`, `StateParts`, `original-git.ts`, `route-activation.ts`, `bot-redo/request.ts`, `trial-pr-edit.ts`, `poll-timings.ts`, `indeterminate`, `scheduled-captures.ts`, `accessibility-sources.ts`, `marker-correction.ts`, `time-scope.ts`, `remove-candidate.ts`, `inspect.ts`, `pr-observation-graphql.ts`, `Execute`, `github-check-selection.ts`, `observe-github-merges.ts`, `jira-time.ts`, `.emit`, `HistoryRefusal`, `session-bridge.ts`, `features/commands.ts`, `agents.ts`, `link-draft-issue.ts`, `writer-admission.ts`, `ownedPath`, `incidents/routes.ts`, `authorization.ts`, `promotion-pr.ts`, `source-comparison-packet.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `azure.ts`, `run-accounting.ts`, `it-request.ts`, `readiness/failed-check-diagnosis.ts`, `digest`, `enrollment-gate.ts`, `projects.ts`, `covered-alert/observe.ts`, `ref_zod`, `cost-ledger.ts`, `owned-artifact.ts`, `retire-history.ts`, `decide-review.ts`, `record-push.ts`, `delivery-authority.ts`, `trial-comment.ts`, `provider-observation.ts`, `daily-cto.ts`, `unsent-time.ts`, `telemetry/report.ts`, `currentAssignment`, `cms-handoff/ledger.ts`, `notifications.ts`, `scheduler.ts`, `workflow-log/assignment.ts`, `redactEvidence`, `api-routes.ts`, `interrupted-work-recovery.ts`, `EffectIntent`, `outbox.ts`, `artifact`, `time-readback.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07607843137254902 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `engine.ts`, `ownedPath`, `ref_node_fs`, `metadata-admission.ts`, `incidents/routes.ts`, `authorization.ts`, `maintenance/maintenance.ts`, `azure.ts`, `activeEffectId`, `enrollment-gate.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `ref_zod`, `cost-ledger.ts`, `failed-native-archive.ts`, `jiraBinding`, `knowledge/routes.ts`, `retire-history.ts`, `hours-history.ts`, `deploy.ts`, `admit-improvement.ts`, `checkedProjectKey`, `.getEffect`, `controller-runtime.ts`, `record-push.ts`, `delivery-authority.ts`, `hasUncertainEffects`, `ticket-stage-runner.ts`, `ref_node_sqlite`, `source-scan-archive.ts`, `display-check.ts`, `assignment-poll-interval.ts`, `wiki-check.ts`, `deploy-command.ts`, `provider-observation.ts`, `TicketJob`, `process.ts`, `index.ts`, `intent.ts`, `deploy-plan.ts`, `.transaction`, `ticket-evidence.ts`, `currentAssignment`, `http/commands.ts`, `Store`, `cms-handoff/ledger.ts`, `Ticket`, `notifications.ts`, `GitHubDelivery`, `proof-comment.ts`, `.save`, `redactEvidence`, `coordination.ts`, `retired-completion.ts`, `api-routes.ts`, `ci-publication.ts`, `command-registry.ts`, `identity-runtime.ts`, `reconcileGitHubWrite`, `original-git.ts`, `EffectIntent`, `poll-timings.ts`, `service-health.ts`, `accessibility-sources.ts`, `outbox.ts`, `marker-correction.ts`, `remove-candidate.ts`, `call-scope.ts`, `jira-time.ts`, `time-readback.ts`, `session-bridge.ts`, `agents.ts`, `admit.ts`, `link-draft-issue.ts`, `pre-tool-command-inventory.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.1096938775510204 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `writer-admission.ts`, `ownedPath`, `officeTime`, `ref_node_fs`, `metadata-admission.ts`, `authorization.ts`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `metadata-recheck-cards.ts`, `activeEffectId`, `readiness/failed-check-diagnosis.ts`, `decide-review.ts`, `digest`, `enrollment-gate.ts`, `worker-runtime.ts`, `sign-in-unpark.ts`, `covered-alert/observe.ts`, `linked-pickup.ts`, `owner-merged-stopped.ts`, `retrospective-subject.ts`, `restart-writer.ts`, `retire-history.ts`, `ref_node_crypto`, `decide-review.ts`, `record-push.ts`, `hasUncertainEffects`, `delivery-authority.ts`, `ticket-stage-runner.ts`, `stopped-record.ts`, `assignment-poll-interval.ts`, `daily-cto.ts`, `currentAssignment`, `InspectorContent.tsx`, `Store`, `GitHubDelivery`, `proof-comment.ts`, `scheduler.ts`, `workflow-log/assignment.ts`, `coordination.ts`, `shared.ts`, `validate-stage.ts`, `scan.ts`, `ci-publication.ts`, `interrupted-work-recovery.ts`, `store.ts`, `reconcileGitHubWrite`, `original-git.ts`, `recovery-read-scope.ts`, `bot-redo/request.ts`, `scheduled-captures.ts`, `outbox.ts`, `marker-correction.ts`, `remove-candidate.ts`, `artifact`, `inspect.ts`, `github-check-selection.ts`, `observe-github-merges.ts`, `call-scope.ts`, `.emit`, `HistoryRefusal`, `link-draft-issue.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `engine.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04395604395604396 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05145310942412391 - nodes in this community are weakly interconnected._