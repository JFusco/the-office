# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2013 files · ~909,321 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11093 nodes · 52220 edges · 227 communities (221 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1508 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f541a04a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- PeoplePanel.tsx
- worker-runtime.ts
- officeTime
- hasUncertainEffects
- metadata-admission.ts
- artifact
- blocker-followups.ts
- index.tsx
- run-retrospective.ts
- reconcileGitHubWrite
- assertDeliveryMayMutate
- model-launches/inventory.ts
- store.ts
- App.tsx
- app-readiness.ts
- activeEffectId
- work.ts
- decide-review.ts
- Coordinator
- retrospective-subject.ts
- restart-writer.ts
- sign-in-unpark.ts
- dependency-bots/adopt.ts
- handsOff
- installation-token.ts
- delivery-retry.ts
- read-only-stop.ts
- Ticket
- knowledge/routes.ts
- judge-resumes.ts
- hours-history.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- admit-improvement.ts
- knowledge.ts
- write-boundary.ts
- MapView.tsx
- ref_node_sqlite
- accept-stage-result.ts
- ticket-stage-runner.ts
- stopped-record.ts
- .api
- source-scan-archive.ts
- service-ticks.ts
- proof-comment.ts
- change-scope.ts
- deploy-command.ts
- Offices
- TicketJob
- incidents.ts
- subscription/request.ts
- windowFor
- repair.ts
- pr-observation-graphql.ts
- telemetry/subscription/boundary.ts
- readiness/failed-check-diagnosis.ts
- .emit
- Outbox.tsx
- covered-alert/observe.ts
- agents.ts
- service-health.ts
- owned-artifact.ts
- coordination.ts
- enrollment-gate.ts
- .getEffect
- OfficeScene.tsx
- assignment-poll.ts
- office-time.ts
- process.ts
- DeploymentFence
- retired-completion.ts
- scan.ts
- controller-runtime.ts
- security.ts
- push-credentials.ts
- state-parts.ts
- app-config.ts
- LoadingState
- investigations/ledger.ts
- outbox.ts
- provider-observation.ts
- digest
- ref_node_util
- telemetry.ts
- original-git.ts
- recovery-read-scope.ts
- office-authors.ts
- github-readiness.ts
- trial-pr-edit.ts
- poll-timings.ts
- indeterminate
- scheduled-captures.ts
- it-specialist.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- marker-correction.ts
- time-scope.ts
- delivery-authority.ts
- recorded-gh-command.ts
- inspect.ts
- pr-observation-graphql.ts
- resume-control.ts
- result.ts
- github-check-selection.ts
- bot-redo/request.ts
- call-scope.ts
- refresh-issue-state.cjs
- jira-time.ts
- wiki-graph.cjs
- routing.cjs
- snapshot-stores.ts
- delivery-task.ts
- retire-bot-closed-pr.ts
- on-merge-sync.cjs
- audit-plan-candidates.cjs
- HistoryRefusal
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- config.ts
- dependabot-tracker-progress.ts
- draft-provenance.ts
- admit.ts
- retire-external-delivery.ts
- exercise.cjs
- refresh.cjs
- provider-evidence.ts
- coordination-pump.ts
- ref_node_path
- action-facts.ts
- incidents/routes.ts
- Role
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- telemetry/report.ts
- maintenance/maintenance.ts
- source-review-boundary.ts
- archive-plan.cjs
- project-bindings.ts
- retired-links.cjs
- run-accounting.ts
- it-request.ts
- useLiveTiming.ts
- readback-evidence.ts
- publish-refresh.cjs
- preferences-store.ts
- TelemetryPanel.tsx
- workflow-log/assignment.ts
- alert-issue.ts
- ref_zod
- cost-ledger.ts
- jira-stage.ts
- session-scope.ts
- recorded-gh-command.ts
- OfficeProject
- validate_wiki_pr_body.cjs
- claude-session-inventory.ts
- reuse-quality.mjs
- github.ts
- Execute
- decide-review.ts
- observe-prs.ts
- RecoveryReadEvidence
- reconcile-merges.cjs
- record-push.ts
- delivery-repairs.ts
- trial-comment.ts
- closeout-supervision-proof.ts
- unit-test-scope.mjs
- wait-idle.ts
- wiki-check.ts
- accessibility-sources.ts
- work-results.ts
- project-binding-blocks.ts
- normalize-question.ts
- spawn-command.ts
- common.cjs
- publish-pr.ts
- daily-cto.ts
- claude-session-context.ts
- release-manifest.ts
- time-readback.ts
- validate_pr_body.cjs
- holdReason
- workflow-audit/audit.ts
- historical-link-edit.ts
- cms-handoff/ledger.ts
- detail-html.cjs
- source-comparison-packet.ts
- observe-github-merges.ts
- serve-graph.cjs
- Store
- original-cache.ts
- LessonReviewState.tsx
- session-coverage.ts
- ticket-evidence.ts
- github-backlog.ts
- index.ts
- command-registry.ts
- contracts/write-identity.ts
- time-ledger.ts
- delivery-subject.ts
- display-check.ts
- save-report.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- call-ledger.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- transport.ts
- EffectIntent
- shared.ts
- writerSuccessor
- connectWith
- inventory-startup-wait.ts
- api-routes.ts
- verify-incident.ts
- projects.ts
- ref_node_child_process
- LessonsPanel.tsx

## God Nodes (most connected - your core abstractions)
1. `Store` - 775 edges
2. `TicketJob` - 465 edges
3. `digest()` - 401 edges
4. `GitHubDelivery` - 250 edges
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
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts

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

## Communities (227 total, 6 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): conversationResolved(), HISTORY_RULE, settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), Ownership (+41 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+29 more)

### Community 2 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (97): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+89 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (108): officeTime(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard(), FeatureList() (+100 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.05
Nodes (77): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), draftStoppedByInvestigation(), isInvestigationClaim(), boardOnly() (+69 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (112): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), attestedMetadataAdvisories() (+104 more)

### Community 6 - "artifact"
Cohesion: 0.05
Nodes (113): completedPreparation(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal (+105 more)

### Community 7 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+48 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (95): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+87 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (108): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), Origin, prepareSuggestion() (+100 more)

### Community 10 - "reconcileGitHubWrite"
Cohesion: 0.08
Nodes (48): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+40 more)

### Community 11 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (101): requireDeliveryAuthority(), assertDeliveryMayMutate(), assertMayMutate(), admittedOwners(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+93 more)

### Community 12 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (26): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+18 more)

### Community 13 - "store.ts"
Cohesion: 0.04
Nodes (64): ConversationRetry, reconcileConversation(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), packedConsumerPnpmRepair(), sha256() (+56 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (80): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+72 more)

### Community 15 - "app-readiness.ts"
Cohesion: 0.07
Nodes (18): GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER (+10 more)

### Community 16 - "activeEffectId"
Cohesion: 0.05
Nodes (120): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+112 more)

### Community 17 - "work.ts"
Cohesion: 0.09
Nodes (29): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+21 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (97): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+89 more)

### Community 19 - "Coordinator"
Cohesion: 0.07
Nodes (18): savePickup(), enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), ingest() (+10 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (58): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+50 more)

### Community 21 - "restart-writer.ts"
Cohesion: 0.05
Nodes (66): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+58 more)

### Community 22 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (23): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn() (+15 more)

### Community 23 - "dependency-bots/adopt.ts"
Cohesion: 0.10
Nodes (35): closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), openDependabotPulls(), refusal(), adoptOne() (+27 more)

### Community 24 - "handsOff"
Cohesion: 0.09
Nodes (62): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+54 more)

### Community 25 - "installation-token.ts"
Cohesion: 0.16
Nodes (16): appJwt(), base64url(), signingKey(), AppKeySource, API_VERSION, fetchTransport(), HttpsTransport, InstallationToken (+8 more)

### Community 26 - "delivery-retry.ts"
Cohesion: 0.12
Nodes (44): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+36 more)

### Community 27 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop() (+27 more)

### Community 28 - "Ticket"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 29 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+24 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered (+35 more)

### Community 31 - "hours-history.ts"
Cohesion: 0.17
Nodes (22): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+14 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath(), exists(), readOwner(), writeDurableIfAbsent() (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.10
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+46 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (64): ReleasedBy, canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+56 more)

### Community 35 - "admit-improvement.ts"
Cohesion: 0.05
Nodes (88): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+80 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (109): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), coverageGuidance(), coverageInputs(), knowledgeSnapshot() (+101 more)

### Community 37 - "write-boundary.ts"
Cohesion: 0.13
Nodes (27): appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, canonicalDigest(), appToken(), bindingOf(), changeDigest(), claimRefusal() (+19 more)

### Community 38 - "MapView.tsx"
Cohesion: 0.04
Nodes (81): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+73 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 40 - "accept-stage-result.ts"
Cohesion: 0.07
Nodes (53): currentBoundWorker(), findingsBlock(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+45 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.05
Nodes (80): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), reroute(), stageNeeded(), approachFingerprint(), enqueueRepairDiagnosis() (+72 more)

### Community 42 - "stopped-record.ts"
Cohesion: 0.07
Nodes (61): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+53 more)

### Community 43 - ".api"
Cohesion: 0.08
Nodes (66): hasOrdinaryLaneWrite(), protectedAlertOriginal(), publishedStep(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, receipt(), assertBoardAdmissionBinding() (+58 more)

### Community 44 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+14 more)

### Community 45 - "service-ticks.ts"
Cohesion: 0.07
Nodes (62): sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+54 more)

### Community 46 - "proof-comment.ts"
Cohesion: 0.33
Nodes (14): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), conversationUrl() (+6 more)

### Community 47 - "change-scope.ts"
Cohesion: 0.10
Nodes (35): ApproachSchema, heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase() (+27 more)

### Community 48 - "deploy-command.ts"
Cohesion: 0.07
Nodes (65): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+57 more)

### Community 49 - "Offices"
Cohesion: 0.10
Nodes (11): connectInitiative(), hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations (+3 more)

### Community 50 - "TicketJob"
Cohesion: 0.03
Nodes (127): BasePreflightBoardRetry, writerRestartInstruction(), OPEN_FINDINGS_STOP, assessDeliveryAuthority(), harnessDelivers(), legacyRecovery(), BOARD_RULE, conflictRefreshInstruction() (+119 more)

### Community 51 - "incidents.ts"
Cohesion: 0.08
Nodes (54): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+46 more)

### Community 52 - "subscription/request.ts"
Cohesion: 0.11
Nodes (25): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), claudeArguments(), claudeDiscussionArguments() (+17 more)

### Community 53 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 54 - "repair.ts"
Cohesion: 0.15
Nodes (29): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+21 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "telemetry/subscription/boundary.ts"
Cohesion: 0.11
Nodes (30): examples(), rehearsal(), replayTime, CODEX_EFFORTS, codexPricedModels(), compareBoundary(), discussion(), Invocation (+22 more)

### Community 57 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.11
Nodes (37): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), safeName(), selectedFailureSummary(), Selection, describe(), diagnoseFailedCheck() (+29 more)

### Community 58 - ".emit"
Cohesion: 0.04
Nodes (80): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+72 more)

### Community 59 - "Outbox.tsx"
Cohesion: 0.10
Nodes (26): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+18 more)

### Community 60 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (36): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment() (+28 more)

### Community 61 - "agents.ts"
Cohesion: 0.03
Nodes (108): channelNoticeAuthorized(), assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+100 more)

### Community 62 - "service-health.ts"
Cohesion: 0.09
Nodes (28): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), PROJECT_BINDINGS (+20 more)

### Community 63 - "owned-artifact.ts"
Cohesion: 0.17
Nodes (18): savedStageCompletion(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category (+10 more)

### Community 64 - "coordination.ts"
Cohesion: 0.06
Nodes (63): restartStoppedWriters(), unchangedSinceAccepted(), coveredAuthority(), deliveryAdmission(), deliveryHumanHeld(), compatible(), dependencyCompletionKey(), dependencyEligibility() (+55 more)

### Community 65 - "enrollment-gate.ts"
Cohesion: 0.35
Nodes (14): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+6 more)

### Community 66 - ".getEffect"
Cohesion: 0.06
Nodes (77): settleNotLanded(), settleReceiptlessPromotion(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch (+69 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 68 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (55): cleanupDeliveryScratch(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), reconcileBacklogPromotions(), confirmedGone(), goneQuery(), STOPPED (+47 more)

### Community 69 - "office-time.ts"
Cohesion: 0.09
Nodes (33): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), clockOptions, day, Instant, milliseconds, minutes (+25 more)

### Community 70 - "process.ts"
Cohesion: 0.05
Nodes (79): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+71 more)

### Community 71 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 72 - "retired-completion.ts"
Cohesion: 0.12
Nodes (21): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp() (+13 more)

### Community 73 - "scan.ts"
Cohesion: 0.14
Nodes (18): RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport, alternatingIndex() (+10 more)

### Community 74 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, alive(), ControllerMachine (+9 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (88): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+80 more)

### Community 76 - "push-credentials.ts"
Cohesion: 0.18
Nodes (15): KeychainKeySource, Execute, keychainKeySource(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+7 more)

### Community 77 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 78 - "app-config.ts"
Cohesion: 0.12
Nodes (25): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+17 more)

### Community 79 - "LoadingState"
Cohesion: 0.09
Nodes (32): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), DocumentMetadata, documentText(), KnowledgeDocumentText (+24 more)

### Community 80 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (63): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence() (+55 more)

### Community 81 - "outbox.ts"
Cohesion: 0.07
Nodes (55): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, projectOutbox(), item() (+47 more)

### Community 82 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+18 more)

### Community 83 - "digest"
Cohesion: 0.04
Nodes (80): recoverCTOInput(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), accountQuotaWait() (+72 more)

### Community 84 - "ref_node_util"
Cohesion: 0.06
Nodes (54): readBoundRecovery(), readBoundResult(), inspect(), deliveryNextStage(), ReviewReturn, Assessment, bindDiscoveryResume(), diagnosticProof() (+46 more)

### Community 85 - "telemetry.ts"
Cohesion: 0.11
Nodes (26): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+18 more)

### Community 86 - "original-git.ts"
Cohesion: 0.14
Nodes (34): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, publicationRefs(), pullRequestObservation(), hasCommit() (+26 more)

### Community 87 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+33 more)

### Community 88 - "office-authors.ts"
Cohesion: 0.10
Nodes (43): ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, prEditProofRefusal(), githubIdentity(), appSelected(), discoveredAuthor() (+35 more)

### Community 89 - "github-readiness.ts"
Cohesion: 0.14
Nodes (34): publishedClosingIssues(), approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), guardBoardMerge(), automationMergePolicy() (+26 more)

### Community 90 - "trial-pr-edit.ts"
Cohesion: 0.10
Nodes (39): PIN_COURIER_PR_QUERY, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, positive (+31 more)

### Community 91 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 92 - "indeterminate"
Cohesion: 0.07
Nodes (54): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+46 more)

### Community 93 - "scheduled-captures.ts"
Cohesion: 0.12
Nodes (58): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureEffectGate(), bindFeature(), enrolled(), assessmentSignal() (+50 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.09
Nodes (33): OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture() (+25 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (60): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+52 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): CheckoutMismatch, correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+53 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 99 - "delivery-authority.ts"
Cohesion: 0.06
Nodes (68): pendingQuotaWriter(), initialBacklog(), initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate() (+60 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 104 - "result.ts"
Cohesion: 0.14
Nodes (19): exitFailure(), MONTHS, providerLimit(), codexResult(), inspectCodexThread(), matchesReply(), exercise(), claudeRefusalAssistant() (+11 more)

### Community 105 - "github-check-selection.ts"
Cohesion: 0.13
Nodes (31): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, CurrentChecksFailed (+23 more)

### Community 106 - "bot-redo/request.ts"
Cohesion: 0.11
Nodes (41): REBASE, rebaseArgs(), rebaseComment(), matchesRedo(), RedoPayload, retirePreparation(), checkboxArgs(), checkedBox() (+33 more)

### Community 107 - "call-scope.ts"
Cohesion: 0.07
Nodes (50): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+42 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (45): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+37 more)

### Community 110 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 112 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 113 - "delivery-task.ts"
Cohesion: 0.20
Nodes (13): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), ReviewInstructionsSnapshot (+5 more)

### Community 114 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 115 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "HistoryRefusal"
Cohesion: 0.08
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+48 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "config.ts"
Cohesion: 0.11
Nodes (60): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), assertEnrollable(), readEvidence() (+52 more)

### Community 122 - "dependabot-tracker-progress.ts"
Cohesion: 0.20
Nodes (16): DEPENDABOT, knownDependabotTracker(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), compareCommits(), dependabotTrackerProgress() (+8 more)

### Community 123 - "draft-provenance.ts"
Cohesion: 0.10
Nodes (31): closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists() (+23 more)

### Community 124 - "admit.ts"
Cohesion: 0.10
Nodes (32): controller, messages, Provider, account(), codexRevision(), emailAddress, expiration(), admit() (+24 more)

### Community 125 - "retire-external-delivery.ts"
Cohesion: 0.24
Nodes (13): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), ownerMerged(), completedPRReview(), completedPRReviews() (+5 more)

### Community 126 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 127 - "refresh.cjs"
Cohesion: 0.26
Nodes (12): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { appendFileSync, readFileSync }, { execFileSync }, mappedCommit() (+4 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 129 - "coordination-pump.ts"
Cohesion: 0.12
Nodes (42): MergeNotifications, ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+34 more)

### Community 130 - "ref_node_path"
Cohesion: 0.04
Nodes (79): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), Fetch (+71 more)

### Community 131 - "action-facts.ts"
Cohesion: 0.21
Nodes (13): ActionFact, ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+5 more)

### Community 132 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (56): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+48 more)

### Community 133 - "Role"
Cohesion: 0.07
Nodes (82): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+74 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 137 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+32 more)

### Community 139 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (17): sourceGap, coverage, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity, inventory (+9 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "project-bindings.ts"
Cohesion: 0.11
Nodes (30): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+22 more)

### Community 142 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 143 - "run-accounting.ts"
Cohesion: 0.08
Nodes (45): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+37 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+27 more)

### Community 145 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 146 - "readback-evidence.ts"
Cohesion: 0.06
Nodes (80): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), actionInventory(), NativeAction (+72 more)

### Community 147 - "publish-refresh.cjs"
Cohesion: 0.22
Nodes (8): { execFileSync }, git(), publish(), { setTimeout: delay }, verifyBase(), readRefreshPR(), mergeCheckState(), required

### Community 148 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 150 - "workflow-log/assignment.ts"
Cohesion: 0.26
Nodes (11): firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt(), WorkflowLogAssignment (+3 more)

### Community 151 - "alert-issue.ts"
Cohesion: 0.11
Nodes (33): AlertContext, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue(), Guard (+25 more)

### Community 152 - "ref_zod"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 153 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (33): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+25 more)

### Community 154 - "jira-stage.ts"
Cohesion: 0.05
Nodes (58): implementationWorkerContext(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+50 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "OfficeProject"
Cohesion: 0.11
Nodes (35): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+27 more)

### Community 158 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 161 - "github.ts"
Cohesion: 0.08
Nodes (34): withGitHubOperation(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+26 more)

### Community 162 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 163 - "decide-review.ts"
Cohesion: 0.05
Nodes (120): assertOriginal(), assertQuotaEffectsSettled(), recoverCompletedQuota(), reviewedImplementer(), assertRecoveredImplementationApproach(), recordApproach(), recordJobApproach(), unresolvedVerification() (+112 more)

### Community 164 - "observe-prs.ts"
Cohesion: 0.13
Nodes (32): resumeProviderReviews(), observe(), checksReadAgain(), inspectTarget(), oid(), proveAdvance(), publisherBase(), publisherTarget() (+24 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 168 - "delivery-repairs.ts"
Cohesion: 0.10
Nodes (37): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), removeAdoptedClone() (+29 more)

### Community 169 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork(), admitBound() (+32 more)

### Community 170 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 171 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 172 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 173 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 174 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (31): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields (+23 more)

### Community 175 - "work-results.ts"
Cohesion: 0.09
Nodes (40): Source, safeOrigin(), Checks, ChecksForHead, labels, Observation, observations(), terminal (+32 more)

### Community 176 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 177 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 178 - "spawn-command.ts"
Cohesion: 0.09
Nodes (31): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+23 more)

### Community 179 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 180 - "publish-pr.ts"
Cohesion: 0.05
Nodes (83): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), checkCompetingCheckout() (+75 more)

### Community 181 - "daily-cto.ts"
Cohesion: 0.04
Nodes (79): brainMaintenance(), PUBLICATION_EVIDENCE, leadershipContext(), knowledgeEntries(), BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT (+71 more)

### Community 182 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 183 - "release-manifest.ts"
Cohesion: 0.11
Nodes (32): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+24 more)

### Community 184 - "time-readback.ts"
Cohesion: 0.14
Nodes (17): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified() (+9 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "holdReason"
Cohesion: 0.05
Nodes (129): observePrerequisites(), closeoutReceipt(), resumeReviewedMerge(), refreshMergeReview(), teamReviewedHead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+121 more)

### Community 187 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 188 - "historical-link-edit.ts"
Cohesion: 0.20
Nodes (8): account, answer, Binding, edit, event, id, oid, push

### Community 189 - "cms-handoff/ledger.ts"
Cohesion: 0.11
Nodes (32): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+24 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 192 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "Store"
Cohesion: 0.03
Nodes (33): GitHubFeaturePublisher, bound, service, ResumeProject, HandlerRules, deliveryHints(), safe(), versions() (+25 more)

### Community 195 - "original-cache.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 196 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 197 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 198 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (41): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+33 more)

### Community 199 - "github-backlog.ts"
Cohesion: 0.39
Nodes (7): afterProviderCutoff(), backlogIdentity(), currentBacklogArrival(), observeBacklog(), Coordination, GitHubBoard, TriageSettings

### Community 200 - "index.ts"
Cohesion: 0.09
Nodes (32): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+24 more)

### Community 201 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 202 - "contracts/write-identity.ts"
Cohesion: 0.26
Nodes (13): CommentReceipt, botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), AppTrialResult, nextStep(), trialResult() (+5 more)

### Community 203 - "time-ledger.ts"
Cohesion: 0.26
Nodes (12): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, dueUnsent(), markUnsent(), releaseUnsent() (+4 more)

### Community 204 - "delivery-subject.ts"
Cohesion: 0.33
Nodes (5): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation()

### Community 205 - "display-check.ts"
Cohesion: 0.08
Nodes (30): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+22 more)

### Community 206 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 207 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 218 - "transport.ts"
Cohesion: 0.14
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 219 - "EffectIntent"
Cohesion: 0.05
Nodes (59): JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+51 more)

### Community 222 - "shared.ts"
Cohesion: 0.09
Nodes (35): requeueSpentPreflight(), pendingCoveredBinding(), recognized, metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+27 more)

### Community 224 - "writerSuccessor"
Cohesion: 0.16
Nodes (14): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+6 more)

### Community 225 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 226 - "inventory-startup-wait.ts"
Cohesion: 0.17
Nodes (11): pendingQuotaBaseRecovery(), clearHandoffOwner(), savedStaleBaseWriter(), ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON (+3 more)

### Community 230 - "api-routes.ts"
Cohesion: 0.11
Nodes (23): alertScanHealth(), implementationContinuationRoute(), goalHistory(), GoalInput, saveGoal(), apiRoute(), codeGraphBlob(), exec (+15 more)

### Community 233 - "verify-incident.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 234 - "projects.ts"
Cohesion: 0.13
Nodes (15): LEGACY_JIRA_CONNECTION, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+7 more)

### Community 235 - "ref_node_child_process"
Cohesion: 0.22
Nodes (6): { basename }, result, { spawnSync }, { execFileSync }, mergeGh(), repositoryRead()

### Community 237 - "LessonsPanel.tsx"
Cohesion: 0.09
Nodes (41): OfficeProposal, RetrospectiveRecord, WeeklyRollup, deskBlockerSummary(), DeskRecord, reason(), followUp(), BlockerFollowups() (+33 more)

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `worker-runtime.ts`, `hasUncertainEffects`, `metadata-admission.ts`, `artifact`, `blocker-followups.ts`, `run-retrospective.ts`, `reconcileGitHubWrite`, `assertDeliveryMayMutate`, `store.ts`, `activeEffectId`, `decide-review.ts`, `retrospective-subject.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `dependency-bots/adopt.ts`, `handsOff`, `delivery-retry.ts`, `read-only-stop.ts`, `Ticket`, `knowledge/routes.ts`, `judge-resumes.ts`, `hours-history.ts`, `deploy.ts`, `resume-arrivals.ts`, `admit-improvement.ts`, `knowledge.ts`, `write-boundary.ts`, `ref_node_sqlite`, `accept-stage-result.ts`, `ticket-stage-runner.ts`, `stopped-record.ts`, `.api`, `service-ticks.ts`, `proof-comment.ts`, `Offices`, `TicketJob`, `readiness/failed-check-diagnosis.ts`, `.emit`, `covered-alert/observe.ts`, `agents.ts`, `owned-artifact.ts`, `coordination.ts`, `enrollment-gate.ts`, `.getEffect`, `assignment-poll.ts`, `office-time.ts`, `process.ts`, `retired-completion.ts`, `push-credentials.ts`, `state-parts.ts`, `app-config.ts`, `investigations/ledger.ts`, `outbox.ts`, `provider-observation.ts`, `digest`, `ref_node_util`, `original-git.ts`, `office-authors.ts`, `github-readiness.ts`, `trial-pr-edit.ts`, `indeterminate`, `scheduled-captures.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `marker-correction.ts`, `time-scope.ts`, `delivery-authority.ts`, `inspect.ts`, `pr-observation-graphql.ts`, `resume-control.ts`, `bot-redo/request.ts`, `jira-time.ts`, `delivery-task.ts`, `HistoryRefusal`, `session-bridge.ts`, `config.ts`, `dependabot-tracker-progress.ts`, `draft-provenance.ts`, `retire-external-delivery.ts`, `coordination-pump.ts`, `ref_node_path`, `action-facts.ts`, `incidents/routes.ts`, `Role`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `source-review-boundary.ts`, `project-bindings.ts`, `run-accounting.ts`, `it-request.ts`, `readback-evidence.ts`, `workflow-log/assignment.ts`, `alert-issue.ts`, `ref_zod`, `cost-ledger.ts`, `jira-stage.ts`, `OfficeProject`, `github.ts`, `Execute`, `decide-review.ts`, `observe-prs.ts`, `record-push.ts`, `delivery-repairs.ts`, `trial-comment.ts`, `closeout-supervision-proof.ts`, `accessibility-sources.ts`, `publish-pr.ts`, `daily-cto.ts`, `time-readback.ts`, `holdReason`, `workflow-audit/audit.ts`, `historical-link-edit.ts`, `cms-handoff/ledger.ts`, `source-comparison-packet.ts`, `observe-github-merges.ts`, `ticket-evidence.ts`, `github-backlog.ts`, `index.ts`, `time-ledger.ts`, `delivery-subject.ts`, `EffectIntent`, `shared.ts`, `writerSuccessor`, `inventory-startup-wait.ts`, `api-routes.ts`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0711864406779661 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `coordination-pump.ts`, `officeTime`, `hasUncertainEffects`, `metadata-admission.ts`, `artifact`, `Role`, `run-retrospective.ts`, `assertDeliveryMayMutate`, `store.ts`, `App.tsx`, `activeEffectId`, `work.ts`, `readback-evidence.ts`, `decide-review.ts`, `retrospective-subject.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `dependency-bots/adopt.ts`, `handsOff`, `alert-issue.ts`, `delivery-retry.ts`, `workflow-log/assignment.ts`, `resume-arrivals.ts`, `decide-review.ts`, `observe-prs.ts`, `record-push.ts`, `delivery-repairs.ts`, `accept-stage-result.ts`, `closeout-supervision-proof.ts`, `.api`, `stopped-record.ts`, `proof-comment.ts`, `publish-pr.ts`, `daily-cto.ts`, `readiness/failed-check-diagnosis.ts`, `holdReason`, `workflow-audit/audit.ts`, `covered-alert/observe.ts`, `observe-github-merges.ts`, `coordination.ts`, `Store`, `enrollment-gate.ts`, `assignment-poll.ts`, `office-time.ts`, `scan.ts`, `delivery-subject.ts`, `outbox.ts`, `digest`, `ref_node_util`, `original-git.ts`, `recovery-read-scope.ts`, `github-readiness.ts`, `scheduled-captures.ts`, `shared.ts`, `it-specialist.ts`, `marker-correction.ts`, `delivery-authority.ts`, `inspect.ts`, `github-check-selection.ts`, `bot-redo/request.ts`, `call-scope.ts`, `delivery-task.ts`, `retire-bot-closed-pr.ts`, `HistoryRefusal`, `draft-provenance.ts`, `retire-external-delivery.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10821256038647344 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `TicketJob` to `coordination-pump.ts`, `hasUncertainEffects`, `metadata-admission.ts`, `artifact`, `reconcileGitHubWrite`, `assertDeliveryMayMutate`, `activeEffectId`, `readback-evidence.ts`, `restart-writer.ts`, `workflow-log/assignment.ts`, `alert-issue.ts`, `dependency-bots/adopt.ts`, `handsOff`, `decide-review.ts`, `observe-prs.ts`, `delivery-repairs.ts`, `accept-stage-result.ts`, `.api`, `publish-pr.ts`, `readiness/failed-check-diagnosis.ts`, `holdReason`, `workflow-audit/audit.ts`, `covered-alert/observe.ts`, `.emit`, `observe-github-merges.ts`, `coordination.ts`, `Store`, `assignment-poll.ts`, `ref_node_util`, `recovery-read-scope.ts`, `github-readiness.ts`, `transport.ts`, `marker-correction.ts`, `delivery-authority.ts`, `github-check-selection.ts`, `bot-redo/request.ts`, `delivery-task.ts`, `retire-bot-closed-pr.ts`, `HistoryRefusal`, `dependabot-tracker-progress.ts`, `retire-external-delivery.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.038643371017471735 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06612726001398461 - nodes in this community are weakly interconnected._