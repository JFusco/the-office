# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2019 files · ~911,826 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11112 nodes · 52331 edges · 219 communities (210 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1511 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c32d111f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- ticket-stage-runner.ts
- sanitize
- trial-pr-edit.ts
- EffectIntent
- StageResult
- index.tsx
- office-authors.ts
- coordination.ts
- ref_node_path
- github-delivery.ts
- officeTime
- metered-runner.ts
- lesson-issue-ready.ts
- OfficeSnapshot
- handsOff
- assignment-poll.ts
- jira-reads.ts
- currentAssignment
- GitHubOperations
- office-time.ts
- dependencies.ts
- resume-arrivals.ts
- park-writes.ts
- TicketJob
- MapView.tsx
- it-specialist.ts
- App.tsx
- run-accounting.ts
- ref_node_sqlite
- Effects
- process.ts
- deploy.ts
- rate-limit-samples.ts
- review-dependencies.ts
- assignment-context.ts
- github.ts
- stopped-record.ts
- conversations/conversations.ts
- repair.ts
- tracking-issue.ts
- knowledge/routes.ts
- delivery-retry.ts
- quota-writer-attribution.ts
- telemetry/subscription/boundary.ts
- digest
- OfficeScene.tsx
- work.ts
- incidents/routes.ts
- config.ts
- conversations/slack.ts
- knowledge.ts
- credential-spans.ts
- open-issue-list.ts
- github-readiness.ts
- contracts/write-identity.ts
- GitHubDelivery
- retrospective-subject.ts
- write-boundary.ts
- trial-packet.ts
- scheduled-captures.ts
- jira-attempts.ts
- pre-tool-command-inventory.py
- azure.ts
- continue-ownership-read.ts
- HistoryRefusal
- incidents.ts
- controller-runtime.ts
- ref_zod
- cms-handoff/capture.ts
- local-config.ts
- stale-base-update.ts
- report-evidence.ts
- read-only-stop.ts
- jira-time.ts
- covered-alert/observe.ts
- state-parts.ts
- source-review-evidence.ts
- archive-plan.cjs
- offices.ts
- resume-after-sign-in.ts
- recovery-read-report.ts
- cms-handoff/ledger.ts
- github-check-selection.ts
- model-launches/inventory.ts
- scheduled-work.ts
- TelemetryPanel.tsx
- bot-redo/ledger.ts
- time-ledger.ts
- QuestionStepper.tsx
- admit-improvement.ts
- investigations/ledger.ts
- shared.ts
- hours-history.ts
- vendor-readback-action.ts
- remove-candidate.ts
- owned-artifact.ts
- judge-resumes.ts
- restart-writer.ts
- OfficeSnapshot
- command-registry.ts
- marker-correction.ts
- RecoveryReadEvidence
- directory-view.ts
- writer-admission.ts
- bot-redo/request.ts
- promotion-pr.ts
- pnpm-age-violation.ts
- scheduler.ts
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- failed-native-archive.ts
- original-git.ts
- on-merge-sync.cjs
- agents.ts
- weekly-rollup.ts
- admit.ts
- activeEffectId
- source-scan-archive.ts
- blocker-followups.ts
- checkedProjectKey
- app-config.ts
- ref_zod
- security.ts
- merge-wiki-sync.cjs
- outbox.ts
- index.ts
- publish-refresh.cjs
- Store
- snapshot-stores.ts
- deploy-command.ts
- observe-prs.ts
- notifications.ts
- service-health.ts
- workflow-audit/audit.ts
- Execute
- time-scope.ts
- cost-ledger.ts
- publisher-wait.ts
- session-context-client.ts
- sanitize
- action-facts.ts
- call-ledger.ts
- display-check.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- Ticket
- provider-observation.ts
- transport.ts
- poll-timings.ts
- provider-evidence.ts
- wiki-graph.cjs
- indeterminate
- requeue-returned.ts
- recorded-gh-command.ts
- retire-backlogged.ts
- record-push.ts
- workKey
- store/effects.ts
- session-context-file.ts
- preferences-store.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- scan.ts
- store.ts
- readiness/failed-check-diagnosis.ts
- merge-scanner-retry.ts
- source-comparison-packet.ts
- source-review-boundary.ts
- validTicket
- connectWith
- excerpts.ts
- reconcile-merges.cjs
- projects.ts
- enrollment-gate.ts
- .emit
- session-inventory-worker.ts
- ticket-evidence.ts
- detail-html.cjs
- SessionBridge
- retired-links.cjs
- windowFor
- session-coverage.ts
- identity-runtime.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- claude-session-inventory.ts
- return-to-pickup.ts
- on-merge-sync.cjs
- daily-cto.ts
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- recovery-reader.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- work-results/scheduled.ts
- session-snapshot-cleanup.ts
- document.ts
- recovery-read-scope.ts
- retire-bot-closed-pr.ts
- qa-plan-retry.ts
- slack-supersession.ts
- plans.cjs
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts
- JiraWorklogTransport
- ref_node_child_process
- destination.ts
- normalize-question.ts
- common.cjs
- wiki-check.ts
- release-marker-policy.ts
- worker-runtime.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 468 edges
3. `digest()` - 405 edges
4. `GitHubDelivery` - 252 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 170 edges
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
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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

## Communities (219 total, 9 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), learningDigest() (+95 more)

### Community 1 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (71): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+63 more)

### Community 2 - "sanitize"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.09
Nodes (39): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+31 more)

### Community 4 - "EffectIntent"
Cohesion: 0.14
Nodes (35): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+27 more)

### Community 5 - "StageResult"
Cohesion: 0.05
Nodes (121): reviewedImplementer(), scratchInstructions(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+113 more)

### Community 6 - "index.tsx"
Cohesion: 0.04
Nodes (112): officeDate(), recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), authors (+104 more)

### Community 7 - "office-authors.ts"
Cohesion: 0.08
Nodes (53): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), githubIdentity(), discoveredAuthor(), discoveryAuthors() (+45 more)

### Community 8 - "coordination.ts"
Cohesion: 0.05
Nodes (46): MergeNotifications, reconcileNoticeConfirmations(), PickupSchema, savePickup(), dependencyCompletionKey(), captureDeliveryFailures(), completeNativeCheckpoint(), BrainFollowup (+38 more)

### Community 9 - "ref_node_path"
Cohesion: 0.02
Nodes (159): recoverCTOInput(), cleanupDeliveryScratch(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull() (+151 more)

### Community 10 - "github-delivery.ts"
Cohesion: 0.03
Nodes (177): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+169 more)

### Community 11 - "officeTime"
Cohesion: 0.06
Nodes (115): officeTime(), SendMessage, FeatureList(), ServiceHealthPanel(), labels, ServiceHealthRow(), EmployeeJournal(), goalKey() (+107 more)

### Community 12 - "metered-runner.ts"
Cohesion: 0.08
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+33 more)

### Community 13 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (94): writerOutbox(), deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+86 more)

### Community 15 - "handsOff"
Cohesion: 0.05
Nodes (124): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+116 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (84): currentOutbox(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), alertScanHealth(), Attempt (+76 more)

### Community 17 - "jira-reads.ts"
Cohesion: 0.06
Nodes (59): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), jiraIntakePrompt() (+51 more)

### Community 18 - "currentAssignment"
Cohesion: 0.05
Nodes (100): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+92 more)

### Community 19 - "GitHubOperations"
Cohesion: 0.42
Nodes (4): GitHubOperations, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 20 - "office-time.ts"
Cohesion: 0.06
Nodes (56): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), clockOptions, day, Instant, milliseconds, minutes (+48 more)

### Community 21 - "dependencies.ts"
Cohesion: 0.09
Nodes (40): WriterEvidence, scheduleRetiredCheckout(), coveredAuthority(), deliveryAdmission(), subjectEffects(), compatible(), dependencyEligibility(), DependencyStores (+32 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (68): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+60 more)

### Community 23 - "park-writes.ts"
Cohesion: 0.07
Nodes (87): AdmissionOwners, admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+79 more)

### Community 24 - "TicketJob"
Cohesion: 0.10
Nodes (34): Execute, installDependencies(), major(), removeAdoptedClone(), withHarnessWork(), runHarnessStage(), Check, harnessChecks() (+26 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.04
Nodes (93): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), MarkdownBody, Activity(), ActivityTimeline(), AssignmentKnowledge() (+85 more)

### Community 26 - "it-specialist.ts"
Cohesion: 0.08
Nodes (37): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext (+29 more)

### Community 27 - "App.tsx"
Cohesion: 0.04
Nodes (85): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+77 more)

### Community 28 - "run-accounting.ts"
Cohesion: 0.06
Nodes (54): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+46 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+58 more)

### Community 30 - "Effects"
Cohesion: 0.06
Nodes (87): settleNotLanded(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+79 more)

### Community 31 - "process.ts"
Cohesion: 0.06
Nodes (80): approveFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+72 more)

### Community 32 - "deploy.ts"
Cohesion: 0.08
Nodes (50): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings (+42 more)

### Community 33 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (19): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, WriteCredential, credentialOptions(), currentWriteCredential(), scope (+11 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 35 - "assignment-context.ts"
Cohesion: 0.11
Nodes (56): hasOrdinaryLaneWrite(), laneEffectKey(), assertCurrent(), acceptConflictRepair(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, assertBoardAdmissionBinding() (+48 more)

### Community 36 - "github.ts"
Cohesion: 0.08
Nodes (48): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR, readOpenPRs() (+40 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.08
Nodes (53): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES (+45 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 39 - "repair.ts"
Cohesion: 0.09
Nodes (53): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+45 more)

### Community 40 - "tracking-issue.ts"
Cohesion: 0.14
Nodes (31): coveredSubjects(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+23 more)

### Community 41 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (31): knowledgeActivity(), knowledgeActivityPage(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode, GraphPage (+23 more)

### Community 42 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (50): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+42 more)

### Community 43 - "quota-writer-attribution.ts"
Cohesion: 0.11
Nodes (29): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+21 more)

### Community 44 - "telemetry/subscription/boundary.ts"
Cohesion: 0.07
Nodes (51): rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute() (+43 more)

### Community 45 - "digest"
Cohesion: 0.04
Nodes (160): retryRead(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), suggestionReceipt() (+152 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 47 - "work.ts"
Cohesion: 0.08
Nodes (29): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, DailyCTOSummary (+21 more)

### Community 48 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (71): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+63 more)

### Community 49 - "config.ts"
Cohesion: 0.09
Nodes (63): commandFeature(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+55 more)

### Community 50 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (18): channelNoticeAuthorized(), slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages (+10 more)

### Community 51 - "knowledge.ts"
Cohesion: 0.05
Nodes (95): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+87 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 53 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 54 - "github-readiness.ts"
Cohesion: 0.19
Nodes (22): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy(), observeAutomationMerge() (+14 more)

### Community 55 - "contracts/write-identity.ts"
Cohesion: 0.38
Nodes (9): botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), SelectedWriter, PatchObservation, PatchSnapshot, EffectWriter (+1 more)

### Community 56 - "GitHubDelivery"
Cohesion: 0.03
Nodes (228): closeoutReceipt(), GitHubDelivery, checkAdoption(), resumeReviewedMerge(), publisherReviewEvidence(), blockedBoardId(), boardPreflightCandidate(), assertCoreCloseoutCoverage() (+220 more)

### Community 57 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (55): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), Origin, prepareSuggestion() (+47 more)

### Community 58 - "write-boundary.ts"
Cohesion: 0.13
Nodes (24): AMBIENT_TOKENS, appCredential(), ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, GitHubIdentityRuntime (+16 more)

### Community 59 - "trial-packet.ts"
Cohesion: 0.13
Nodes (26): ProofComment, QualifyEntry, admitBound(), admitTrial(), approvedEntry(), AppTrialPacket, bindPacket(), BoundTrial (+18 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (53): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), enrolled(), assessmentSignal(), AssessmentSignals (+45 more)

### Community 61 - "jira-attempts.ts"
Cohesion: 0.11
Nodes (26): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+18 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "azure.ts"
Cohesion: 0.14
Nodes (25): AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+17 more)

### Community 64 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 65 - "HistoryRefusal"
Cohesion: 0.07
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+48 more)

### Community 66 - "incidents.ts"
Cohesion: 0.05
Nodes (79): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, dismissalLapse(), displayFailure(), clip() (+71 more)

### Community 67 - "controller-runtime.ts"
Cohesion: 0.10
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT (+9 more)

### Community 68 - "ref_zod"
Cohesion: 0.09
Nodes (47): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+39 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 70 - "local-config.ts"
Cohesion: 0.16
Nodes (22): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+14 more)

### Community 71 - "stale-base-update.ts"
Cohesion: 0.07
Nodes (64): assertQuotaEffectsSettled(), inspectionOverrides(), namedRepairIds(), retiredStageClaim(), METADATA_FINDING, intent(), receipt(), Pull (+56 more)

### Community 72 - "report-evidence.ts"
Cohesion: 0.15
Nodes (23): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+15 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run, stoppedReadFailure() (+25 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 75 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (57): [id, job, ...extra], project, assessmentDomain, assessOriginal(), privatePath(), hash, payload, row (+49 more)

### Community 76 - "state-parts.ts"
Cohesion: 0.07
Nodes (32): START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry (+24 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (57): original(), baseline, BaselineClaim, checkSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+49 more)

### Community 78 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 79 - "offices.ts"
Cohesion: 0.05
Nodes (44): DiscoveryResumeInput, requeueWaitedImplement(), QuestionNotifications, connectInitiative(), attemptedFiling(), approvedGap(), leadershipContext(), declineLessonIssue() (+36 more)

### Community 80 - "resume-after-sign-in.ts"
Cohesion: 0.14
Nodes (20): parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), isSetupStop(), BrowserPage (+12 more)

### Community 81 - "recovery-read-report.ts"
Cohesion: 0.16
Nodes (19): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+11 more)

### Community 82 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (38): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+30 more)

### Community 83 - "github-check-selection.ts"
Cohesion: 0.15
Nodes (28): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+20 more)

### Community 84 - "model-launches/inventory.ts"
Cohesion: 0.10
Nodes (27): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+19 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (50): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+42 more)

### Community 86 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+27 more)

### Community 87 - "bot-redo/ledger.ts"
Cohesion: 0.14
Nodes (25): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseComment(), belongsTo(), matchesRedo() (+17 more)

### Community 88 - "time-ledger.ts"
Cohesion: 0.20
Nodes (15): boardItem(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, clearUnsent() (+7 more)

### Community 89 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 90 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (88): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared (+80 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (57): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+49 more)

### Community 92 - "shared.ts"
Cohesion: 0.03
Nodes (109): disqualifiedPlacements, initialBacklogStatus(), defaultPickupStatus(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), maintenancePolicies() (+101 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.13
Nodes (28): OPERATOR_LOGIN, Finding, spentHours(), Project, Registry, ticketNumber(), correctedPublication(), correctionAttempted() (+20 more)

### Community 94 - "vendor-readback-action.ts"
Cohesion: 0.07
Nodes (59): ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter (+51 more)

### Community 95 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (28): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+20 more)

### Community 96 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (21): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow() (+13 more)

### Community 97 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (54): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent(), IncidentLedger (+46 more)

### Community 98 - "restart-writer.ts"
Cohesion: 0.07
Nodes (60): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input (+52 more)

### Community 99 - "OfficeSnapshot"
Cohesion: 0.08
Nodes (40): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, lessonDecisionState() (+32 more)

### Community 100 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 101 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+53 more)

### Community 103 - "directory-view.ts"
Cohesion: 0.16
Nodes (23): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+15 more)

### Community 104 - "writer-admission.ts"
Cohesion: 0.17
Nodes (29): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+21 more)

### Community 105 - "bot-redo/request.ts"
Cohesion: 0.18
Nodes (27): rebaseArgs(), redoBase(), retirePreparation(), readBackRedo(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive() (+19 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 107 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 108 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+7 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.16
Nodes (8): CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), buildSourcePacket(), prepareSourceEvidence(), ExpiredSourceArchive, SourceScanArchive

### Community 110 - "spawn-command.ts"
Cohesion: 0.09
Nodes (32): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+24 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 112 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (41): file, project, root, projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold (+33 more)

### Community 113 - "original-git.ts"
Cohesion: 0.10
Nodes (48): Classification, ClassifyInput, classifyMarkedCommits(), fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate (+40 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 115 - "agents.ts"
Cohesion: 0.04
Nodes (83): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+75 more)

### Community 116 - "weekly-rollup.ts"
Cohesion: 0.08
Nodes (35): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), learningMetrics(), BRAIN_SCOPE, retired(), retrospectivePrompt() (+27 more)

### Community 117 - "admit.ts"
Cohesion: 0.06
Nodes (56): controller, messages, exitFailure(), MONTHS, providerLimit(), account(), codexRevision(), emailAddress (+48 more)

### Community 118 - "activeEffectId"
Cohesion: 0.06
Nodes (110): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+102 more)

### Community 119 - "source-scan-archive.ts"
Cohesion: 0.15
Nodes (16): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+8 more)

### Community 120 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (51): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+43 more)

### Community 121 - "checkedProjectKey"
Cohesion: 0.05
Nodes (86): assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens() (+78 more)

### Community 122 - "app-config.ts"
Cohesion: 0.30
Nodes (15): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+7 more)

### Community 123 - "ref_zod"
Cohesion: 0.15
Nodes (21): commit, comparison, sha, azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema (+13 more)

### Community 124 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "outbox.ts"
Cohesion: 0.08
Nodes (36): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved() (+28 more)

### Community 127 - "index.ts"
Cohesion: 0.05
Nodes (61): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+53 more)

### Community 128 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 129 - "Store"
Cohesion: 0.04
Nodes (35): Execute, GitHubFeaturePublisher, JiraFeaturePublisher, ResumeProject, Assessment, BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion() (+27 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.17
Nodes (24): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+16 more)

### Community 131 - "deploy-command.ts"
Cohesion: 0.07
Nodes (60): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deploy() (+52 more)

### Community 132 - "observe-prs.ts"
Cohesion: 0.10
Nodes (40): resumeProviderReviews(), observe(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), checksReadAgain(), inspectTarget(), oid() (+32 more)

### Community 133 - "notifications.ts"
Cohesion: 0.05
Nodes (54): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS (+46 more)

### Community 134 - "service-health.ts"
Cohesion: 0.11
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, PROJECT_BINDINGS, providers (+14 more)

### Community 135 - "workflow-audit/audit.ts"
Cohesion: 0.14
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 136 - "Execute"
Cohesion: 0.29
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 137 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (29): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+21 more)

### Community 139 - "publisher-wait.ts"
Cohesion: 0.19
Nodes (12): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+4 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.12
Nodes (17): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextThread, contextThread(), THREAD_ANSWER_MS (+9 more)

### Community 141 - "sanitize"
Cohesion: 0.06
Nodes (53): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+45 more)

### Community 142 - "action-facts.ts"
Cohesion: 0.15
Nodes (22): clearPlanningOwner(), planningRejection(), ActionFact, actionFacts(), ActionStores, currentContract(), finding(), readback (+14 more)

### Community 143 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 144 - "display-check.ts"
Cohesion: 0.05
Nodes (88): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+80 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "Ticket"
Cohesion: 0.09
Nodes (34): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+26 more)

### Community 149 - "provider-observation.ts"
Cohesion: 0.13
Nodes (27): az(), correlatedBuild(), observeDeliveryMethods(), observeWikiRepair(), Azure, azurePipelines(), outcome(), Read (+19 more)

### Community 150 - "transport.ts"
Cohesion: 0.15
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 154 - "indeterminate"
Cohesion: 0.13
Nodes (31): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), assertSingleRoot() (+23 more)

### Community 155 - "requeue-returned.ts"
Cohesion: 0.27
Nodes (10): requeueSpentPreflight(), hasLaneEffect(), readBackLegacyLane(), Route, busy(), placedAfterStop(), requeueReturned(), revisionTime() (+2 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 157 - "retire-backlogged.ts"
Cohesion: 0.08
Nodes (40): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), cleanupDue() (+32 more)

### Community 158 - "record-push.ts"
Cohesion: 0.12
Nodes (22): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+14 more)

### Community 159 - "workKey"
Cohesion: 0.07
Nodes (44): originalAlertClaimRows(), observePrerequisites(), mergedByOwner(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+36 more)

### Community 160 - "store/effects.ts"
Cohesion: 0.05
Nodes (51): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+43 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 162 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 163 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 164 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 165 - "DeploymentFence"
Cohesion: 0.17
Nodes (11): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+3 more)

### Community 166 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 167 - "store.ts"
Cohesion: 0.06
Nodes (31): ConversationRetry, reconcileConversation(), packedConsumerPnpmRepair(), sha256(), readEvidence(), ProviderEvidence, canonical(), evidenceDigest() (+23 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.16
Nodes (22): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+14 more)

### Community 169 - "merge-scanner-retry.ts"
Cohesion: 0.44
Nodes (8): officeMergeProvenance(), reconcileMergeScannerRetry(), Retry, retryMergeScanner(), retryReadBack(), runIdentity(), savedRetry(), transientScannerJobs()

### Community 170 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 173 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 174 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 176 - "projects.ts"
Cohesion: 0.14
Nodes (17): DATA, LEGACY_JIRA_CONNECTION, OfficeConfigInputs, LegacyJiraConnection, ownProjectBindings(), explicitBindings(), ProjectBindings, ProjectPolicyInput (+9 more)

### Community 177 - "enrollment-gate.ts"
Cohesion: 0.18
Nodes (25): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+17 more)

### Community 178 - ".emit"
Cohesion: 0.08
Nodes (44): readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane(), adoptDependencyBot() (+36 more)

### Community 179 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 180 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (34): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+26 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "windowFor"
Cohesion: 0.43
Nodes (7): carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 185 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 186 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (30): harnessMergeAttempted(), mergeEffects(), officeMerge(), KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource (+22 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "return-to-pickup.ts"
Cohesion: 0.17
Nodes (21): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+13 more)

### Community 191 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 192 - "daily-cto.ts"
Cohesion: 0.05
Nodes (55): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+47 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "recovery-reader.ts"
Cohesion: 0.47
Nodes (5): MISSING_NATIVE_LINK, restoreRedos(), linkState, recovering(), withRecoveryReader()

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 198 - "work-results/scheduled.ts"
Cohesion: 0.29
Nodes (10): runEvidence(), group(), ExaminedRun, earlier(), Lineage, Root, runKey(), scheduled() (+2 more)

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "recovery-read-scope.ts"
Cohesion: 0.15
Nodes (31): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned() (+23 more)

### Community 202 - "retire-bot-closed-pr.ts"
Cohesion: 0.27
Nodes (11): deliveryHumanHeld(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+3 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 205 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 213 - "ref_node_child_process"
Cohesion: 0.12
Nodes (11): file, folder, logs, root, { basename }, result, { spawnSync }, qualify() (+3 more)

### Community 214 - "destination.ts"
Cohesion: 0.15
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 215 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 216 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 217 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 225 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 230 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (59): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), clearUnblockBrief(), key() (+51 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `ticket-stage-runner.ts`, `sanitize`, `trial-pr-edit.ts`, `EffectIntent`, `StageResult`, `office-authors.ts`, `coordination.ts`, `ref_node_path`, `github-delivery.ts`, `lesson-issue-ready.ts`, `OfficeSnapshot`, `handsOff`, `assignment-poll.ts`, `jira-reads.ts`, `currentAssignment`, `office-time.ts`, `dependencies.ts`, `resume-arrivals.ts`, `park-writes.ts`, `TicketJob`, `it-specialist.ts`, `run-accounting.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `assignment-context.ts`, `github.ts`, `conversations/conversations.ts`, `tracking-issue.ts`, `knowledge/routes.ts`, `delivery-retry.ts`, `digest`, `incidents/routes.ts`, `config.ts`, `conversations/slack.ts`, `knowledge.ts`, `github-readiness.ts`, `GitHubDelivery`, `retrospective-subject.ts`, `write-boundary.ts`, `trial-packet.ts`, `scheduled-captures.ts`, `jira-attempts.ts`, `azure.ts`, `continue-ownership-read.ts`, `HistoryRefusal`, `controller-runtime.ts`, `cms-handoff/capture.ts`, `stale-base-update.ts`, `read-only-stop.ts`, `jira-time.ts`, `covered-alert/observe.ts`, `state-parts.ts`, `source-review-evidence.ts`, `offices.ts`, `resume-after-sign-in.ts`, `cms-handoff/ledger.ts`, `scheduled-work.ts`, `bot-redo/ledger.ts`, `time-ledger.ts`, `admit-improvement.ts`, `investigations/ledger.ts`, `shared.ts`, `hours-history.ts`, `vendor-readback-action.ts`, `remove-candidate.ts`, `owned-artifact.ts`, `judge-resumes.ts`, `restart-writer.ts`, `OfficeSnapshot`, `marker-correction.ts`, `writer-admission.ts`, `bot-redo/request.ts`, `promotion-pr.ts`, `scheduler.ts`, `failed-native-archive.ts`, `original-git.ts`, `agents.ts`, `weekly-rollup.ts`, `activeEffectId`, `blocker-followups.ts`, `checkedProjectKey`, `index.ts`, `observe-prs.ts`, `notifications.ts`, `time-scope.ts`, `cost-ledger.ts`, `sanitize`, `action-facts.ts`, `display-check.ts`, `session-bridge.ts`, `Ticket`, `provider-observation.ts`, `indeterminate`, `requeue-returned.ts`, `retire-backlogged.ts`, `record-push.ts`, `workKey`, `store/effects.ts`, `store.ts`, `readiness/failed-check-diagnosis.ts`, `source-comparison-packet.ts`, `source-review-boundary.ts`, `enrollment-gate.ts`, `.emit`, `ticket-evidence.ts`, `SessionBridge`, `identity-runtime.ts`, `return-to-pickup.ts`, `daily-cto.ts`, `recovery-reader.ts`, `worker-runtime.ts`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06143250688705234 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `run-retrospective.ts`, `Store`, `sanitize`, `EffectIntent`, `notifications.ts`, `StageResult`, `observe-prs.ts`, `coordination.ts`, `ref_node_path`, `github-delivery.ts`, `officeTime`, `metered-runner.ts`, `action-facts.ts`, `handsOff`, `assignment-poll.ts`, `OfficeSnapshot`, `currentAssignment`, `dependencies.ts`, `resume-arrivals.ts`, `park-writes.ts`, `it-specialist.ts`, `requeue-returned.ts`, `retire-backlogged.ts`, `record-push.ts`, `workKey`, `assignment-context.ts`, `stopped-record.ts`, `scan.ts`, `tracking-issue.ts`, `readiness/failed-check-diagnosis.ts`, `delivery-retry.ts`, `merge-scanner-retry.ts`, `digest`, `enrollment-gate.ts`, `.emit`, `github-readiness.ts`, `GitHubDelivery`, `retrospective-subject.ts`, `identity-runtime.ts`, `scheduled-captures.ts`, `return-to-pickup.ts`, `daily-cto.ts`, `HistoryRefusal`, `incidents.ts`, `recovery-reader.ts`, `stale-base-update.ts`, `recovery-read-scope.ts`, `retire-bot-closed-pr.ts`, `covered-alert/observe.ts`, `github-check-selection.ts`, `scheduled-work.ts`, `bot-redo/ledger.ts`, `shared.ts`, `remove-candidate.ts`, `owned-artifact.ts`, `restart-writer.ts`, `marker-correction.ts`, `worker-runtime.ts`, `writer-admission.ts`, `bot-redo/request.ts`, `scheduler.ts`, `original-git.ts`, `activeEffectId`, `outbox.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `ticket-stage-runner.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06308473670141673 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `RecoveryReadEvidence` to `rate-limit-samples.ts`, `Store`, `coordination.ts`, `recovery-read-scope.ts`, `metered-runner.ts`, `recovery-read-report.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.06826801517067003 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09494949494949495 - nodes in this community are weakly interconnected._