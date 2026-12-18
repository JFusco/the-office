# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2064 files · ~944,238 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11540 nodes · 54645 edges · 228 communities (220 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1648 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9c6bba87`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- .getEffect
- officeTime
- github-readiness.ts
- metadata-admission.ts
- trial-proof.ts
- repair.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- hasUncertainEffects
- follow-deploy.ts
- holdReason
- App.tsx
- github.ts
- conversations/conversations.ts
- vendor-issue.ts
- decide-review.ts
- vendor-issue-operator.ts
- retrospective-subject.ts
- repair-activation.ts
- blocker-followups.ts
- index.ts
- linked-pickup.ts
- http/commands.ts
- outbox.ts
- accept-stage-result.ts
- features/commands.ts
- failed-native-archive.ts
- work.ts
- write-boundary.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- observed.ts
- ref_zod
- agents.ts
- ref_node_sqlite
- shared.ts
- Ticket
- sign-in-unpark.ts
- snapshot-stores.ts
- authorization.ts
- stopped-record.ts
- ref_node_path
- requireProof
- process.ts
- Offices
- command-registry.ts
- scheduled-captures.ts
- excerpts.ts
- read-only-stop.ts
- identity-runtime.ts
- pr-observation-graphql.ts
- MaintenanceRun
- workKey
- readBoundedNoFollowSync
- marker-correction-task.ts
- contracts/write-identity.ts
- follow-worker.ts
- remove-candidate.ts
- CommittedBrain
- move-lane.ts
- trial-pr-edit.ts
- app-config.ts
- OfficeScene.tsx
- run-accounting.ts
- MapView.tsx
- features.ts
- daily-cto.ts
- goal-reporting.ts
- hours-history.ts
- handoff-admission.ts
- credential-spans.ts
- jira-stage.ts
- pre-tool-vendor-readback.ts
- ref_node_util
- accessibility-sources.ts
- indeterminate
- it-report.ts
- store.ts
- spawn-command.ts
- Store
- recover-source-scan.ts
- original-git.ts
- state-parts.ts
- call-scope.ts
- Outbox.tsx
- deploy-command.ts
- azure.ts
- marker-correction.ts
- config.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- move-aside.ts
- cost-ledger.ts
- security.ts
- recorded-gh-command.ts
- engine.ts
- pr-observation-graphql.ts
- recovery-route.ts
- inspect.ts
- delivery-task.ts
- observe-github-merges.ts
- Goals.tsx
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- scan.ts
- it-agent.ts
- jira-azure/issue-publication.ts
- action-facts.ts
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- repair-publisher.ts
- bound-writer.ts
- weekly-rollup.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- accept-retrospective.ts
- copy.ts
- audit.ts
- jiraBinding
- github-check-selection.ts
- projects.ts
- assignment-poll.ts
- incidents.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- coordination-pump.ts
- restart-writer.ts
- ref_node_crypto
- it-request.ts
- initiative/candidate.ts
- feature-schema.ts
- file-lesson-issue.ts
- preferences-store.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- decide-review.ts
- cms-handoff/capture.ts
- accepted.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- restart-stopped-writers.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- scoped-reads.ts
- digest
- GitHubOperations
- quota/assignment.ts
- initiative.ts
- follow-operations.ts
- reconcile-merges.cjs
- coordination.ts
- worker-runtime.ts
- poll-timings.ts
- turn.ts
- on-merge-sync.cjs
- replay.ts
- source-comparison-packet.ts
- release-unpark.ts
- repair-tip.ts
- HistoryRefusal
- checkedProjectKey
- windowFor
- history-budget.ts
- pre-push-boundary.ts
- it-specialist.ts
- transport.ts
- candidate-build.ts
- telemetry/report.ts
- validate_pr_body.cjs
- sanitize
- time-scope.ts
- release-marker-policy.ts
- context-failure-transport.ts
- detail-html.cjs
- request-contract.ts
- trial-checkpoint.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- server/cli.ts
- validate_wiki_pr_body.cjs
- session-inventory-worker.ts
- session-coverage.ts
- session-snapshot-cleanup.ts
- restoreInPlace
- live-reach.ts
- owner-merged-stopped.ts
- .transaction
- schema-refusal.ts
- expired-refusal.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- constellation-runtime.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- delivery-metrics.ts
- jira-reads.ts
- StageResult
- scheduled
- quota/original.ts
- dependencies.ts
- native-reads.ts
- assignment-poll-interval.ts
- resume-control.ts
- closeout-supervision-proof.ts
- dependabot-tracker-timeline.ts
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 806 edges
2. `TicketJob` - 450 edges
3. `digest()` - 385 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 240 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 181 edges
8. `workKey()` - 175 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts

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
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (228 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+38 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (38): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+30 more)

### Community 2 - ".getEffect"
Cohesion: 0.03
Nodes (161): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), initialBacklog() (+153 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (114): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+106 more)

### Community 4 - "github-readiness.ts"
Cohesion: 0.05
Nodes (101): accountedWrite(), publishedHead(), sha(), botAccount(), LABEL, readBotClosure(), retirable(), retire() (+93 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (124): retryRead(), runHarnessStage(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+116 more)

### Community 6 - "trial-proof.ts"
Cohesion: 0.15
Nodes (33): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+25 more)

### Community 7 - "repair.ts"
Cohesion: 0.09
Nodes (52): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), check, commit (+44 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (98): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+90 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (96): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning(), recordLearningOpportunity(), baselined() (+88 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.05
Nodes (65): learningSignals(), LessonBrainAudit, LessonBrainOverlap, INSTALLED, installedLesson(), lessonRank(), priority(), normal() (+57 more)

### Community 11 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (101): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop() (+93 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.10
Nodes (46): dueSlackReread(), rereadUncertainSlack(), runningRevision(), runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), binding() (+38 more)

### Community 13 - "holdReason"
Cohesion: 0.06
Nodes (71): defaultPickupStatus(), partialLocalCleanupCandidate(), implementationRecoveryCandidate(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts() (+63 more)

### Community 14 - "App.tsx"
Cohesion: 0.03
Nodes (95): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+87 more)

### Community 15 - "github.ts"
Cohesion: 0.07
Nodes (38): withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+30 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (31): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+23 more)

### Community 17 - "vendor-issue.ts"
Cohesion: 0.17
Nodes (16): closingPull(), assignProducedIssue(), ProducedIssue, Result, candidateOwner(), SETTLED, normalized(), text (+8 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (89): deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+81 more)

### Community 19 - "vendor-issue-operator.ts"
Cohesion: 0.25
Nodes (14): hasMarker(), invalidVendorIssueOperatorIntent(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (59): brainMaintenance(), PUBLICATION_EVIDENCE, BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap() (+51 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.10
Nodes (52): ActiveEntry, RouteEntry, prEditProofRefusal(), bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity() (+44 more)

### Community 22 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (44): vendorReadbackConversationHistory(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest() (+36 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (55): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+47 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (74): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+66 more)

### Community 25 - "http/commands.ts"
Cohesion: 0.05
Nodes (59): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+51 more)

### Community 26 - "outbox.ts"
Cohesion: 0.09
Nodes (39): ctoInputIdentityMatches(), ctoInputRecovered(), refreshBacklogPromotionOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+31 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (108): currentBoundWorker(), readBoundRecovery(), recoverCompletedQuota(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES (+100 more)

### Community 28 - "features/commands.ts"
Cohesion: 0.14
Nodes (33): commandFeature(), reviewQuestions(), draftAccessWait(), draftCaptureRetryOption(), failedDraftCapture(), DRAFT_CAPTURE_WAIT, isCaptureRound(), recoverSavedDraftCapture() (+25 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.04
Nodes (82): reconcileNoticeConfirmations(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified (+74 more)

### Community 30 - "work.ts"
Cohesion: 0.07
Nodes (44): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+36 more)

### Community 31 - "write-boundary.ts"
Cohesion: 0.12
Nodes (28): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+20 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (56): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (96): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, checkRepairTarget(), health, ControllerEffects, controllerEffects() (+88 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (92): canonical(), expectedWait(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+84 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (28): admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), completedRepairCoverage(), ExistingWork (+20 more)

### Community 36 - "observed.ts"
Cohesion: 0.07
Nodes (66): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+58 more)

### Community 37 - "ref_zod"
Cohesion: 0.05
Nodes (63): checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget, subject, checkpoint() (+55 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (87): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+79 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (62): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+54 more)

### Community 40 - "shared.ts"
Cohesion: 0.04
Nodes (126): ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight(), writerRestartInstruction(), activeRetry() (+118 more)

### Community 41 - "Ticket"
Cohesion: 0.06
Nodes (73): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+65 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (21): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+13 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 44 - "authorization.ts"
Cohesion: 0.32
Nodes (12): employeeTargetChanged, hasSource(), initiativePolicy, proposalDigest(), readEmployeeTarget(), advanceProposal(), mergedCandidate(), assessed() (+4 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.04
Nodes (114): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), ObservedIncident (+106 more)

### Community 46 - "ref_node_path"
Cohesion: 0.03
Nodes (184): qualify(), recoverCTOInput(), cleanupDeliveryScratch(), closeoutReceipt(), resumeReviewedMerge(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+176 more)

### Community 47 - "requireProof"
Cohesion: 0.06
Nodes (94): keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, fetchTransport() (+86 more)

### Community 48 - "process.ts"
Cohesion: 0.05
Nodes (81): credentialOptions(), sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+73 more)

### Community 49 - "Offices"
Cohesion: 0.11
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.13
Nodes (55): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+47 more)

### Community 52 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 53 - "read-only-stop.ts"
Cohesion: 0.11
Nodes (32): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop(), Run (+24 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (24): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceAppPrincipals (+16 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "MaintenanceRun"
Cohesion: 0.08
Nodes (46): currentOutbox(), Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly(), verifiedCreate(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup() (+38 more)

### Community 57 - "workKey"
Cohesion: 0.08
Nodes (48): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+40 more)

### Community 58 - "readBoundedNoFollowSync"
Cohesion: 0.10
Nodes (22): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+14 more)

### Community 59 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (36): CheckoutMismatch, assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), startWorking() (+28 more)

### Community 60 - "contracts/write-identity.ts"
Cohesion: 0.20
Nodes (18): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), botEditor(), comparePatchHistory(), matchesPatchTarget() (+10 more)

### Community 61 - "follow-worker.ts"
Cohesion: 0.07
Nodes (51): displayProposalPrompt(), accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity, evidenceResponse, followWorker(), proposal (+43 more)

### Community 62 - "remove-candidate.ts"
Cohesion: 0.05
Nodes (62): cardStatusFrom(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf() (+54 more)

### Community 64 - "move-lane.ts"
Cohesion: 0.06
Nodes (103): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialManualStart(), Lane, laneName(), MOVABLE (+95 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (77): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment, readCommentId() (+69 more)

### Community 66 - "app-config.ts"
Cohesion: 0.11
Nodes (30): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+22 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): files(), invalid(), priorSessions(), rollouts(), BoundedRead, done(), readBoundedNoFollow(), attributedThread() (+67 more)

### Community 69 - "MapView.tsx"
Cohesion: 0.05
Nodes (67): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), Activity(), ActivityTimeline() (+59 more)

### Community 70 - "features.ts"
Cohesion: 0.07
Nodes (61): approveFeature(), mutation(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+53 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.05
Nodes (44): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+36 more)

### Community 72 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (34): githubPRDescription(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB (+26 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.10
Nodes (40): Attempt, ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted() (+32 more)

### Community 74 - "handoff-admission.ts"
Cohesion: 0.13
Nodes (32): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+24 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (66): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+58 more)

### Community 76 - "jira-stage.ts"
Cohesion: 0.06
Nodes (55): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+47 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 78 - "ref_node_util"
Cohesion: 0.04
Nodes (110): readBoundResult(), inspect(), assertOriginal(), assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), assess(), assessDeliveryAuthority() (+102 more)

### Community 79 - "accessibility-sources.ts"
Cohesion: 0.12
Nodes (36): disqualifiedPlacements, initialBacklogStatus(), previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+28 more)

### Community 80 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 81 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 82 - "store.ts"
Cohesion: 0.03
Nodes (91): comparableSlackText(), labelIsUrl(), unreplayableQuotaWriter(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, deliveryAdmission(), deliveryHumanHeld() (+83 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.14
Nodes (21): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+13 more)

### Community 84 - "Store"
Cohesion: 0.05
Nodes (60): savePickup(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership (+52 more)

### Community 85 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (31): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+23 more)

### Community 86 - "original-git.ts"
Cohesion: 0.16
Nodes (31): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+23 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (61): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+53 more)

### Community 89 - "Outbox.tsx"
Cohesion: 0.08
Nodes (35): checkpointWorkHistory(), runStatusLabels, Conversation(), send(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS (+27 more)

### Community 90 - "deploy-command.ts"
Cohesion: 0.12
Nodes (28): CONTROLLER_ENTRY, ControllerPin, Pin, readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure() (+20 more)

### Community 91 - "azure.ts"
Cohesion: 0.07
Nodes (50): az(), buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+42 more)

### Community 92 - "marker-correction.ts"
Cohesion: 0.11
Nodes (37): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+29 more)

### Community 93 - "config.ts"
Cohesion: 0.16
Nodes (38): discoveryPrompt(), planPrompt(), readEvidence(), automaticIntakeWait(), planningContext(), reserveReplacement(), stageBudget(), confirmBrief() (+30 more)

### Community 94 - "service-health.ts"
Cohesion: 0.08
Nodes (33): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+25 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (55): baseline, BaselineClaim, checkSourceComparison(), assertActionableFinding(), readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource() (+47 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "move-aside.ts"
Cohesion: 0.31
Nodes (15): protectIgnoredFiles(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal() (+7 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (41): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+33 more)

### Community 99 - "security.ts"
Cohesion: 0.10
Nodes (25): BARE_CREDENTIAL, URL_USERINFO, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE (+17 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "engine.ts"
Cohesion: 0.08
Nodes (12): ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+4 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, includeBody(), ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.05
Nodes (88): PlanningOwner, planningOwner(), referInvestigation(), withoutProviderOccurrence(), approval, binding, commit, entry (+80 more)

### Community 104 - "inspect.ts"
Cohesion: 0.14
Nodes (18): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+10 more)

### Community 105 - "delivery-task.ts"
Cohesion: 0.12
Nodes (20): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+12 more)

### Community 106 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 107 - "Goals.tsx"
Cohesion: 0.12
Nodes (24): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), blank() (+16 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+45 more)

### Community 110 - "common.cjs"
Cohesion: 0.12
Nodes (33): main(), parse(), connections(), fs, main(), path, fs, main() (+25 more)

### Community 111 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 112 - "scan.ts"
Cohesion: 0.12
Nodes (25): Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation, observations() (+17 more)

### Community 113 - "it-agent.ts"
Cohesion: 0.38
Nodes (8): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps()

### Community 114 - "jira-azure/issue-publication.ts"
Cohesion: 0.07
Nodes (26): featureById(), JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+18 more)

### Community 115 - "action-facts.ts"
Cohesion: 0.16
Nodes (20): independentPlan(), planningRejection(), ActionFact, ActionFactSchema, ActionStores, currentContract(), Finding, finding() (+12 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (103): OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), trackingIdentity(), coveredIssueReadback(), closure(), comment(), AlertContext (+95 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (16): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+8 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "repair-publisher.ts"
Cohesion: 0.16
Nodes (9): TrialProvider, RepairAction, Access, repairPublisher(), RepairTransport, Request, EffectReadback, EffectVerification (+1 more)

### Community 122 - "bound-writer.ts"
Cohesion: 0.19
Nodes (12): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaObservations, QuotaRoute, QuotaSetting (+4 more)

### Community 123 - "weekly-rollup.ts"
Cohesion: 0.13
Nodes (27): learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult (+19 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+39 more)

### Community 126 - "accept-retrospective.ts"
Cohesion: 0.19
Nodes (17): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+9 more)

### Community 127 - "copy.ts"
Cohesion: 0.12
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 128 - "audit.ts"
Cohesion: 0.07
Nodes (52): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+44 more)

### Community 129 - "jiraBinding"
Cohesion: 0.08
Nodes (67): blocks(), commentWords(), markdownWords(), storedWords(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake (+59 more)

### Community 130 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (90): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+82 more)

### Community 131 - "projects.ts"
Cohesion: 0.04
Nodes (80): project, [projectId, jobId, ...extra], [id, job, ...extra], project, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt() (+72 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (44): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), boundDashboard(), dashboardBindings, DashboardDisposition (+36 more)

### Community 133 - "incidents.ts"
Cohesion: 0.04
Nodes (83): actionFacts(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+75 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.27
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, MAX_CONTEXT_READ_MS, sameContextFile() (+4 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (32): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BrainMaintenance, brainResultStop(), gateMark(), CmsFollowUpContext (+24 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, overlaps() (+7 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "coordination-pump.ts"
Cohesion: 0.13
Nodes (34): MergeNotifications, implementationLane(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+26 more)

### Community 142 - "restart-writer.ts"
Cohesion: 0.22
Nodes (17): latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter(), stoppedWriterRun(), WRITER_STAGES (+9 more)

### Community 143 - "ref_node_crypto"
Cohesion: 0.26
Nodes (10): packedConsumerPnpmRepair(), sha256(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl() (+2 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 145 - "initiative/candidate.ts"
Cohesion: 0.35
Nodes (12): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft() (+4 more)

### Community 146 - "feature-schema.ts"
Cohesion: 0.13
Nodes (14): DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity, ManifestSchema (+6 more)

### Community 147 - "file-lesson-issue.ts"
Cohesion: 0.11
Nodes (41): writerRefused(), writerSuccessor(), hasIssueBody(), proposalIssue(), assessLessonGap(), assessment, sentence, checkExistingWork() (+33 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (44): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+36 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.16
Nodes (20): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+12 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.06
Nodes (106): reviewedImplementer(), assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT (+98 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 153 - "accepted.ts"
Cohesion: 0.31
Nodes (11): recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), WorkerKnowledgeResult, LessonReference, KnowledgeCitation (+3 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - "restart-stopped-writers.ts"
Cohesion: 0.32
Nodes (10): restartStoppedWriters(), unchangedSinceAccepted(), writerRestarted(), Execute, keptWork(), Read, refObject(), SalvageRetry (+2 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "scoped-reads.ts"
Cohesion: 0.26
Nodes (9): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+1 more)

### Community 161 - "digest"
Cohesion: 0.04
Nodes (80): pendingQuotaWriter(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+72 more)

### Community 162 - "GitHubOperations"
Cohesion: 0.40
Nodes (3): GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 163 - "quota/assignment.ts"
Cohesion: 0.13
Nodes (20): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+12 more)

### Community 164 - "initiative.ts"
Cohesion: 0.27
Nodes (8): narrowScope(), proveRegression(), Contribution, Limits, Mode, Specialty, Suggestion, trialTargets

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (100): displayBinding(), displayBySubject(), displayIncident(), displaySpecs, isDisplayRecovery(), displayEnabled(), parseUniqueJson(), incidentId() (+92 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "coordination.ts"
Cohesion: 0.05
Nodes (28): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainResult, GateMark, MAX_START_RETRIES, neverStarted(), START_RETRY_MS, unstartedCandidate() (+20 more)

### Community 168 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (47): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), contextPacket(), sessionReceipt(), CODEX_DEFAULT_EFFORT (+39 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "turn.ts"
Cohesion: 0.15
Nodes (30): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+22 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (39): fs, main(), path, { spawnSync }, hasSymlinkComponent(), substantive(), fieldSpan(), frontmatterProblems() (+31 more)

### Community 172 - "replay.ts"
Cohesion: 0.08
Nodes (34): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+26 more)

### Community 173 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 174 - "release-unpark.ts"
Cohesion: 0.31
Nodes (8): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 175 - "repair-tip.ts"
Cohesion: 0.20
Nodes (18): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR, repairHistory(), check() (+10 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.08
Nodes (52): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+44 more)

### Community 177 - "checkedProjectKey"
Cohesion: 0.05
Nodes (71): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), attemptedFiling(), AssignmentHints, assignmentQuery(), common, problems (+63 more)

### Community 178 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 179 - "history-budget.ts"
Cohesion: 0.12
Nodes (14): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent (+6 more)

### Community 180 - "pre-push-boundary.ts"
Cohesion: 0.26
Nodes (11): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+3 more)

### Community 181 - "it-specialist.ts"
Cohesion: 0.09
Nodes (36): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), OwnerStepItem (+28 more)

### Community 182 - "transport.ts"
Cohesion: 0.11
Nodes (24): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+16 more)

### Community 183 - "candidate-build.ts"
Cohesion: 0.07
Nodes (47): digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect(), unresolved(), assertionTitle() (+39 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "sanitize"
Cohesion: 0.15
Nodes (30): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+22 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "context-failure-transport.ts"
Cohesion: 0.33
Nodes (5): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextReadPhase, SessionContextDeadline

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "request-contract.ts"
Cohesion: 0.33
Nodes (7): contractCli(), Category, enabled(), Provider, sha(), workerContract(), WorkerContractFailure

### Community 192 - "trial-checkpoint.ts"
Cohesion: 0.46
Nodes (7): claimTrial(), cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.11
Nodes (16): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+8 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.19
Nodes (9): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+1 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "session-inventory-worker.ts"
Cohesion: 0.33
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 199 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 202 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 203 - "owner-merged-stopped.ts"
Cohesion: 0.10
Nodes (28): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+20 more)

### Community 204 - ".transaction"
Cohesion: 0.10
Nodes (21): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), canReleaseOrdinary(), offerOrdinaryRelease() (+13 more)

### Community 205 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 206 - "expired-refusal.ts"
Cohesion: 0.20
Nodes (15): expiredRefusal(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), originalQuotaReceipts() (+7 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (38): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+30 more)

### Community 216 - "delivery-metrics.ts"
Cohesion: 0.50
Nodes (3): deliveryMetrics(), median(), DeliveryMetrics

### Community 217 - "jira-reads.ts"
Cohesion: 0.06
Nodes (56): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), jiraIntakePrompt() (+48 more)

### Community 218 - "StageResult"
Cohesion: 0.06
Nodes (46): plainWords(), tidy(), commentMarkdown(), ReadableComment, address, github, issue, jira (+38 more)

### Community 219 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 220 - "quota/original.ts"
Cohesion: 0.25
Nodes (15): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+7 more)

### Community 221 - "dependencies.ts"
Cohesion: 0.21
Nodes (22): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet() (+14 more)

### Community 222 - "native-reads.ts"
Cohesion: 0.50
Nodes (4): decode(), Native, NativeRead, nativeReads()

### Community 226 - "assignment-poll-interval.ts"
Cohesion: 0.32
Nodes (6): BACKLOG_PROMOTION, IDLE_POLL_INTERVAL_MS, intakeWritePending(), POLL_INTERVAL_MS, PollFacts, Saved

### Community 227 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 228 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 232 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 236 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `.getEffect`, `github-readiness.ts`, `metadata-admission.ts`, `trial-proof.ts`, `run-retrospective.ts`, `knowledge.ts`, `hasUncertainEffects`, `follow-deploy.ts`, `holdReason`, `github.ts`, `conversations/conversations.ts`, `vendor-issue.ts`, `decide-review.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `blocker-followups.ts`, `index.ts`, `linked-pickup.ts`, `http/commands.ts`, `outbox.ts`, `accept-stage-result.ts`, `features/commands.ts`, `failed-native-archive.ts`, `write-boundary.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `observed.ts`, `ref_zod`, `agents.ts`, `ref_node_sqlite`, `shared.ts`, `Ticket`, `sign-in-unpark.ts`, `authorization.ts`, `stopped-record.ts`, `ref_node_path`, `requireProof`, `process.ts`, `Offices`, `scheduled-captures.ts`, `read-only-stop.ts`, `identity-runtime.ts`, `MaintenanceRun`, `workKey`, `marker-correction-task.ts`, `contracts/write-identity.ts`, `remove-candidate.ts`, `move-lane.ts`, `trial-pr-edit.ts`, `app-config.ts`, `run-accounting.ts`, `features.ts`, `daily-cto.ts`, `goal-reporting.ts`, `hours-history.ts`, `jira-stage.ts`, `pre-tool-vendor-readback.ts`, `ref_node_util`, `accessibility-sources.ts`, `indeterminate`, `store.ts`, `recover-source-scan.ts`, `original-git.ts`, `state-parts.ts`, `azure.ts`, `marker-correction.ts`, `config.ts`, `source-review-evidence.ts`, `cost-ledger.ts`, `security.ts`, `engine.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `inspect.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `jira-time.ts`, `it-agent.ts`, `jira-azure/issue-publication.ts`, `action-facts.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `repair-publisher.ts`, `bound-writer.ts`, `weekly-rollup.ts`, `accept-retrospective.ts`, `copy.ts`, `audit.ts`, `jiraBinding`, `github-check-selection.ts`, `assignment-poll.ts`, `incidents.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `coordination-pump.ts`, `restart-writer.ts`, `ref_node_crypto`, `it-request.ts`, `initiative/candidate.ts`, `file-lesson-issue.ts`, `ticket-evidence.ts`, `decide-review.ts`, `cms-handoff/capture.ts`, `accepted.ts`, `scoped-reads.ts`, `digest`, `GitHubOperations`, `quota/assignment.ts`, `follow-operations.ts`, `coordination.ts`, `worker-runtime.ts`, `poll-timings.ts`, `turn.ts`, `source-comparison-packet.ts`, `release-unpark.ts`, `HistoryRefusal`, `checkedProjectKey`, `it-specialist.ts`, `sanitize`, `time-scope.ts`, `request-contract.ts`, `trial-checkpoint.ts`, `scheduler.ts`, `owner-merged-stopped.ts`, `.transaction`, `delivery-metrics.ts`, `jira-reads.ts`, `StageResult`, `quota/original.ts`, `dependencies.ts`, `assignment-poll-interval.ts`, `resume-control.ts`, `closeout-supervision-proof.ts`, `dependabot-tracker-timeline.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06957047791893527 - nodes in this community are weakly interconnected._
- **Why does `OfficeSnapshot` connect `decide-review.ts` to `Role`, `projects.ts`, `assignment-poll.ts`, `officeTime`, `harness-baseline.ts`, `index.tsx`, `coordination-pump.ts`, `restart-writer.ts`, `App.tsx`, `it-request.ts`, `vendor-issue.ts`, `conversations/conversations.ts`, `TelemetryPanel.tsx`, `blocker-followups.ts`, `decide-review.ts`, `index.ts`, `http/commands.ts`, `outbox.ts`, `failed-native-archive.ts`, `work.ts`, `digest`, `resume-arrivals.ts`, `ref_node_sqlite`, `shared.ts`, `Ticket`, `replay.ts`, `stopped-record.ts`, `process.ts`, `checkedProjectKey`, `scheduled-captures.ts`, `it-specialist.ts`, `MaintenanceRun`, `workKey`, `OfficeScene.tsx`, `MapView.tsx`, `daily-cto.ts`, `ref_node_util`, `it-report.ts`, `store.ts`, `Store`, `recover-source-scan.ts`, `Outbox.tsx`, `azure.ts`, `service-health.ts`, `assignment-poll-interval.ts`, `Goals.tsx`, `it-agent.ts`, `action-facts.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.1147086031452359 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `audit.ts`, `.getEffect`, `github-check-selection.ts`, `github-readiness.ts`, `metadata-admission.ts`, `officeTime`, `run-retrospective.ts`, `hasUncertainEffects`, `coordination-pump.ts`, `restart-writer.ts`, `holdReason`, `App.tsx`, `initiative/candidate.ts`, `decide-review.ts`, `retrospective-subject.ts`, `decide-review.ts`, `linked-pickup.ts`, `http/commands.ts`, `outbox.ts`, `accept-stage-result.ts`, `restart-stopped-writers.ts`, `digest`, `resume-arrivals.ts`, `Ticket`, `sign-in-unpark.ts`, `authorization.ts`, `stopped-record.ts`, `ref_node_path`, `release-unpark.ts`, `HistoryRefusal`, `checkedProjectKey`, `it-specialist.ts`, `MaintenanceRun`, `workKey`, `marker-correction-task.ts`, `remove-candidate.ts`, `move-lane.ts`, `scheduler.ts`, `features.ts`, `goal-reporting.ts`, `owner-merged-stopped.ts`, `ref_node_util`, `expired-refusal.ts`, `store.ts`, `Store`, `original-git.ts`, `call-scope.ts`, `StageResult`, `quota/original.ts`, `marker-correction.ts`, `assignment-poll-interval.ts`, `closeout-supervision-proof.ts`, `inspect.ts`, `delivery-task.ts`, `observe-github-merges.ts`, `scan.ts`, `action-facts.ts`, `covered-alert/observe.ts`, `bound-writer.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.034220124436816136 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06410596026490066 - nodes in this community are weakly interconnected._