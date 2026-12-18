# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2047 files · ~936,473 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11470 nodes · 54097 edges · 229 communities (221 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1638 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `453726e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- Role
- activeEffectId
- officeTime
- incidents/routes.ts
- digest
- repair-activation.ts
- work-results.ts
- Button
- run-retrospective.ts
- lesson-selection.ts
- delivery-retry.ts
- deploy-plan.ts
- project-bindings-config.ts
- App.tsx
- follow-deploy.ts
- conversations/conversations.ts
- Engine
- decide-review.ts
- EffectIntent
- task-briefing.ts
- app-config.ts
- owned-artifact.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- retirement-hold.ts
- coordination-pump.ts
- Execute
- process.ts
- judge-resumes.ts
- instruction-coverage.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- office-lessons.ts
- github.ts
- agents.ts
- ref_node_sqlite
- work.ts
- ticket-stage-runner.ts
- stage-result-schema.ts
- snapshot-stores.ts
- turn.ts
- incidents.ts
- holdReason
- requireProof
- office-config.ts
- constellation-runtime.ts
- launch-controller.ts
- pilot-delivery.ts
- SourceScanArchive
- read-only-stop.ts
- provider-observation.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- retry-entry.ts
- failed-check-execution.ts
- verifyRepairCandidate
- observed.ts
- repair-session.ts
- publish-pr.ts
- goal-evidence.ts
- park-writes.ts
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- records.ts
- goal-reviews.ts
- features/workflow.ts
- Offices
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- DrawerTopic.tsx
- board-preflight.ts
- refresh-issue-state.cjs
- package-impact.ts
- project-bindings.ts
- MaintenanceRun
- spawn-command.ts
- investigations/ledger.ts
- cms-handoff/capture.ts
- .save
- sha
- call-scope.ts
- .getEffect
- http/commands.ts
- features.ts
- retrospective-subject.ts
- features/commands.ts
- shared.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- request.ts
- original-git.ts
- OfficeSnapshot
- trial-packet.ts
- write-credential-scope.ts
- pr-observation-graphql.ts
- ref_zod
- transport.ts
- scheduled-features.ts
- jira-plan-gate.ts
- coordination.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- harnessDelivers
- ITDeskBlockers.tsx
- jiraBinding
- cms-source-coverage.ts
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- RateLimitSamples
- publish-refresh.cjs
- recovery-read-scope.ts
- local-history.ts
- .activeClaims
- audit.ts
- admit-improvement.ts
- metadata-park-words.ts
- local-config.ts
- .emit
- worker-runtime.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- offices.ts
- dependencies.ts
- TelemetryPanel.tsx
- sanitize
- intent.ts
- notifications.ts
- provider-evidence.ts
- useOfficePreferences.ts
- recovery-cases.ts
- ref_node_crypto
- github-context.ts
- replay.ts
- draft-provenance.ts
- common.cjs
- session-scope.ts
- recorded-gh-command.ts
- authorization.ts
- remove-candidate.ts
- claude-session-inventory.ts
- source-comparison-packet.ts
- Store
- HistoryRefusal
- CommandFailure
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- contracts/write-identity.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- landed-fix.ts
- run-accounting.ts
- DeploymentFence
- repair-tip.ts
- history-budget.ts
- jira-to-do.ts
- recover-source-scan.ts
- store/effects.ts
- RecoveryReadEvidence
- accept-stage-result.ts
- inspect.ts
- cms-handoff/ledger.ts
- telemetry/report.ts
- validate_pr_body.cjs
- repair.ts
- cost-ledger.ts
- lifecycle/contract.ts
- release-marker-policy.ts
- detail-html.cjs
- source-scan-archive.ts
- scan.ts
- serve-graph.cjs
- scheduler.ts
- assessment.ts
- QuotaObservations
- validate_wiki_pr_body.cjs
- Effects
- verify.ts
- call-ledger.ts
- record-push.ts
- resume-control.ts
- github-delivery.ts
- unit-test-scope.mjs
- ref_node_os
- checkout-status.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- canonical
- excerpts.ts
- transition-readback.ts
- conversations/slack.ts
- publication-identity.ts
- provider-email.ts
- readOriginalWriter
- continue-access-only-plan.ts
- schema-refusal.ts
- incident-command.ts
- restoreInPlace
- live-reach.ts
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 798 edges
2. `TicketJob` - 443 edges
3. `digest()` - 379 edges
4. `command()` - 243 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 171 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 153 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (229 total, 8 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.09
Nodes (31): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+23 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (34): Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+26 more)

### Community 2 - "activeEffectId"
Cohesion: 0.04
Nodes (165): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), quotaEffects(), readQuotaEffects(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite() (+157 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (107): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+99 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (96): CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest, dismissalRequest() (+88 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (145): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), verifyPublishedMetadataComment() (+137 more)

### Community 6 - "repair-activation.ts"
Cohesion: 0.10
Nodes (51): ActiveEntry, RouteEntry, prEditProofRefusal(), admitBound(), checkpointPublisher(), checkpointRoutes, appHistory(), bindingMatches() (+43 more)

### Community 7 - "work-results.ts"
Cohesion: 0.07
Nodes (53): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+45 more)

### Community 8 - "Button"
Cohesion: 0.07
Nodes (78): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+70 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+92 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (43): INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage(), appliesToProject() (+35 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.11
Nodes (47): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+39 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (35): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+27 more)

### Community 13 - "project-bindings-config.ts"
Cohesion: 0.18
Nodes (21): enumerateIntakeBoard(), Intake, IntakeMatch, jiraAccount(), JiraCredential, jiraCredential(), KEYCHAIN_SERVICE, readFailure() (+13 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (68): TeamView, Briefing(), ReviewTable(), Thread(), activity, modes, TeamSettings(), TrialSummary() (+60 more)

### Community 15 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (48): ReleaseIdentity, releaseIdentity(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), read() (+40 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (44): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+36 more)

### Community 17 - "Engine"
Cohesion: 0.10
Nodes (3): ResumeProject, AzureMonitor, Engine

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (94): jiraQueueProgress(), nextStage(), packageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+86 more)

### Community 19 - "EffectIntent"
Cohesion: 0.07
Nodes (43): FeaturePublisher, PublicationReceipt, publishFeature(), assignableUsers(), saveHumanAssignee(), humanDefaultAssignee(), Assign, Board (+35 more)

### Community 20 - "task-briefing.ts"
Cohesion: 0.05
Nodes (59): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+51 more)

### Community 21 - "app-config.ts"
Cohesion: 0.10
Nodes (34): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+26 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (21): readWriterReceipts(), read(), unassigned(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+13 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (64): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+56 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (114): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+106 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "retirement-hold.ts"
Cohesion: 0.21
Nodes (15): cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), deliveryHumanHeld(), DependencyStores, clearPlanningOwner(), ownerCompletionCheckout(), completedClosure() (+7 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.17
Nodes (31): MergeNotifications, implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+23 more)

### Community 28 - "Execute"
Cohesion: 0.06
Nodes (83): Execute, coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), readBackOrThrow() (+75 more)

### Community 29 - "process.ts"
Cohesion: 0.03
Nodes (90): [id, job, ...extra], project, Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+82 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (76): citationFault(), sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison() (+68 more)

### Community 31 - "instruction-coverage.ts"
Cohesion: 0.14
Nodes (32): find(), fresh(), checkExistingWork(), completedRepairCoverage(), ExistingWork, improvementConflict(), knownImprovement(), distinct() (+24 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (64): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+56 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (104): quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker(), writerRestartInstruction() (+96 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.06
Nodes (41): deliveryMetrics(), median(), learningMetrics(), learningSignals(), LessonBrainAudit, LessonBrainOverlap, CheckedMethod, Input (+33 more)

### Community 36 - "office-lessons.ts"
Cohesion: 0.07
Nodes (65): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+57 more)

### Community 37 - "github.ts"
Cohesion: 0.08
Nodes (36): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+28 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (91): followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+83 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (50): backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput, BackupInventory, backupStores(), schemaOf() (+42 more)

### Community 40 - "work.ts"
Cohesion: 0.07
Nodes (40): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+32 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (52): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+44 more)

### Community 42 - "stage-result-schema.ts"
Cohesion: 0.05
Nodes (65): MAX_SIGN_IN_UNPARKS, waitingStep(), ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage() (+57 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 44 - "turn.ts"
Cohesion: 0.14
Nodes (28): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+20 more)

### Community 45 - "incidents.ts"
Cohesion: 0.03
Nodes (137): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, ActionStores, currentContract(), Finding (+129 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (245): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+237 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (78): operatorRollbackCredential(), OPERATOR_LOGIN, withWriteCredential(), OFFICE_REPOSITORY, branchChecklist(), Gate, originalEffect(), PullDescription (+70 more)

### Community 48 - "office-config.ts"
Cohesion: 0.24
Nodes (12): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, OfficeConfigInputs, projectSettingsSummary(), LegacyJiraConnection (+4 more)

### Community 49 - "constellation-runtime.ts"
Cohesion: 0.06
Nodes (42): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, Constellation() (+34 more)

### Community 50 - "launch-controller.ts"
Cohesion: 0.14
Nodes (29): controllerStartFailure(), controllerOf(), exclusively(), unfinishedDeployments(), Commit, DeployOutcome, DeployStatus, Digest (+21 more)

### Community 51 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (60): automaticPickupStatus(), createFeature(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertEnrollable(), assertFeatureGate() (+52 more)

### Community 52 - "SourceScanArchive"
Cohesion: 0.20
Nodes (5): CaptureRecipient, ArchiveBinding, ScanOrigin, ExpiredSourceArchive, SourceScanArchive

### Community 53 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (63): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), readbackDispatchGuidance(), currentEnvironmentWait(), waitText(), rerunsInterruptedQA(), officeRefusedQA() (+55 more)

### Community 54 - "provider-observation.ts"
Cohesion: 0.13
Nodes (26): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+18 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (45): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership (+37 more)

### Community 57 - "retry-entry.ts"
Cohesion: 0.29
Nodes (14): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+6 more)

### Community 58 - "failed-check-execution.ts"
Cohesion: 0.11
Nodes (32): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+24 more)

### Community 59 - "verifyRepairCandidate"
Cohesion: 0.03
Nodes (140): readQuotaCandidate(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+132 more)

### Community 60 - "observed.ts"
Cohesion: 0.09
Nodes (38): recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), lessonCitation(), Assignment, CheckedInput, Corroboration (+30 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (41): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+33 more)

### Community 62 - "publish-pr.ts"
Cohesion: 0.10
Nodes (33): recordCandidateCleanup(), CandidateRemoval, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), harnessStageResult() (+25 more)

### Community 63 - "goal-evidence.ts"
Cohesion: 0.15
Nodes (18): withGitHubOperation(), checkProvenance(), carry(), githubPRDescription(), closingDirectives(), restPR(), Api, terminalPRs() (+10 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.08
Nodes (65): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark() (+57 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (75): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+67 more)

### Community 66 - "it-request.ts"
Cohesion: 0.20
Nodes (28): pumpIT(), queuedITMessage(), ConversationState, isEllisReplyInThread(), isItHandoffReply(), ItDisposition, itDisposition(), itHandoffId() (+20 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 68 - "records.ts"
Cohesion: 0.16
Nodes (27): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), reconcileExperience() (+19 more)

### Community 69 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (34): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+26 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.09
Nodes (47): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+39 more)

### Community 71 - "Offices"
Cohesion: 0.11
Nodes (6): QuestionNotifications, connectInitiative(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.04
Nodes (92): ActionFact, ActionFactSchema, displaySpecs, displayEnabled(), checkIncidents(), incident, ledger, ObservedIncident (+84 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.10
Nodes (42): Attempt, correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+34 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), existingItHandoff(), queueItHandoff() (+48 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 77 - "DrawerTopic.tsx"
Cohesion: 0.16
Nodes (23): createConversationDrafts(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb(), DrawerEntry, drawerPageState() (+15 more)

### Community 78 - "board-preflight.ts"
Cohesion: 0.13
Nodes (39): pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId() (+31 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 80 - "package-impact.ts"
Cohesion: 0.29
Nodes (8): Change, Impact, Inventories, namedEntries(), packageImpact(), listed(), PackagePaths, PATHS

### Community 81 - "project-bindings.ts"
Cohesion: 0.09
Nodes (38): archiveOldReports(), RETAINED_REPORTS, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+30 more)

### Community 82 - "MaintenanceRun"
Cohesion: 0.06
Nodes (65): currentOutbox(), vendorRetrospective(), ProducedIssue, hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, historicalApprovals, HistoricalCommandPair (+57 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.16
Nodes (14): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+6 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (62): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+54 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.10
Nodes (31): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+23 more)

### Community 86 - ".save"
Cohesion: 0.15
Nodes (31): resolveBlockedTransition(), document(), transitionWithComment(), jiraCollection(), findComment(), LiveIssue, readIssue(), commentDecision() (+23 more)

### Community 87 - "sha"
Cohesion: 0.14
Nodes (28): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), IssueEvidence, issueLines(), issueSource(), matchesScannerObservation(), readBinding() (+20 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.08
Nodes (50): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+42 more)

### Community 89 - ".getEffect"
Cohesion: 0.06
Nodes (57): defaultPickupStatus(), published(), GitHubOperations, executeGitHubWrite(), reconcileGitHubWrite(), writerRefused(), writerSuccessor(), proposalIssue() (+49 more)

### Community 90 - "http/commands.ts"
Cohesion: 0.06
Nodes (50): configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback() (+42 more)

### Community 91 - "features.ts"
Cohesion: 0.11
Nodes (24): discoveryPrompt(), planPrompt(), planningContext(), normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument (+16 more)

### Community 92 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (46): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+38 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.13
Nodes (46): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, FeaturePlanningConfig, POLICY_VERSION, privateDraftEnabled() (+38 more)

### Community 94 - "shared.ts"
Cohesion: 0.04
Nodes (70): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args (+62 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.10
Nodes (36): baseline, BaselineClaim, readRetainedSource(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+28 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.21
Nodes (17): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+9 more)

### Community 97 - "request.ts"
Cohesion: 0.07
Nodes (75): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), MISSING_NATIVE_LINK, botAccount(), LABEL (+67 more)

### Community 98 - "original-git.ts"
Cohesion: 0.19
Nodes (24): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips(), Git (+16 more)

### Community 99 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (83): checkpointWorkHistory(), Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS, dueLessonDecisions(), easternWeek() (+75 more)

### Community 100 - "trial-packet.ts"
Cohesion: 0.10
Nodes (27): QualifyEntry, BoundEditTrial, EditPayload, EditTrialPacket, positive, Revision, approvedEntry(), AppTrialPacket (+19 more)

### Community 101 - "write-credential-scope.ts"
Cohesion: 0.17
Nodes (20): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+12 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "ref_zod"
Cohesion: 0.04
Nodes (110): PlanningOwner, planningOwner(), referInvestigation(), withoutProviderOccurrence(), recoveryKey(), followPolicy(), accountHeld(), workerPolicy (+102 more)

### Community 104 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+17 more)

### Community 105 - "scheduled-features.ts"
Cohesion: 0.28
Nodes (16): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+8 more)

### Community 106 - "jira-plan-gate.ts"
Cohesion: 0.53
Nodes (3): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher

### Community 107 - "coordination.ts"
Cohesion: 0.06
Nodes (15): savePickup(), withGitHubSource(), checkpointWindow(), coordination(), Coordinator, dueAt(), localDay(), ReviewResult (+7 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (50): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+42 more)

### Community 110 - "common.cjs"
Cohesion: 0.20
Nodes (19): connections(), fs, main(), path, slash(), collect(), add(), frontmatterTarget() (+11 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "harnessDelivers"
Cohesion: 0.08
Nodes (54): removeAdoptedClone(), recoverSuccessorPublication(), namedRepairIds(), assertDeliveryMayMutate(), harnessDelivers(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+46 more)

### Community 113 - "ITDeskBlockers.tsx"
Cohesion: 0.26
Nodes (12): deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner() (+4 more)

### Community 114 - "jiraBinding"
Cohesion: 0.14
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 115 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (33): assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), observeOriginal(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+25 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (29): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+21 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (43): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), DailyCTO, EvidenceRequestConflict (+35 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.06
Nodes (57): appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp, requireIssuer() (+49 more)

### Community 123 - "RateLimitSamples"
Cohesion: 0.13
Nodes (8): GitHubCalls, AppPrincipals, credentialOptions(), QuotaGovernor, iso(), of(), RateLimitSamples, view()

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (26): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), changedPaths(), { execFileSync } (+18 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (47): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned() (+39 more)

### Community 126 - "local-history.ts"
Cohesion: 0.24
Nodes (12): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+4 more)

### Community 127 - ".activeClaims"
Cohesion: 0.13
Nodes (24): recoverCTOInput(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+16 more)

### Community 128 - "audit.ts"
Cohesion: 0.12
Nodes (29): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+21 more)

### Community 129 - "admit-improvement.ts"
Cohesion: 0.18
Nodes (20): checkEmployeeTarget(), initiativePolicy, permitted(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor(), admitImprovement() (+12 more)

### Community 130 - "metadata-park-words.ts"
Cohesion: 0.16
Nodes (19): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+11 more)

### Community 131 - "local-config.ts"
Cohesion: 0.09
Nodes (41): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+33 more)

### Community 132 - ".emit"
Cohesion: 0.07
Nodes (53): cleanupDeliveryScratch(), maintenanceCandidate(), removeCandidate(), cleanupDue(), retryCandidateCleanup(), confirmedGone(), goneQuery(), STOPPED (+45 more)

### Community 133 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (71): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), IntakeView, boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+63 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (47): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+39 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.20
Nodes (15): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+7 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (54): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+46 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.14
Nodes (35): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+27 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "offices.ts"
Cohesion: 0.15
Nodes (15): ConversationRetry, reconcileConversation(), noQuotaHold, enableNightly(), leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+7 more)

### Community 142 - "dependencies.ts"
Cohesion: 0.15
Nodes (17): reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), PrerequisiteSchema, validatePrerequisites(), BrainFollowup (+9 more)

### Community 143 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): args, build, buildDisplay, confirmed, TelemetryReport, AzureBuild, BreakdownTable(), CostBar() (+32 more)

### Community 144 - "sanitize"
Cohesion: 0.05
Nodes (63): finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, conversationResolved(), priorConversationResolution() (+55 more)

### Community 145 - "intent.ts"
Cohesion: 0.11
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 146 - "notifications.ts"
Cohesion: 0.09
Nodes (30): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+22 more)

### Community 147 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 148 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 149 - "recovery-cases.ts"
Cohesion: 0.10
Nodes (34): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+26 more)

### Community 150 - "ref_node_crypto"
Cohesion: 0.09
Nodes (35): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+27 more)

### Community 151 - "github-context.ts"
Cohesion: 0.05
Nodes (109): effectiveParkPickup(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), quotaWriterReview() (+101 more)

### Community 152 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 153 - "draft-provenance.ts"
Cohesion: 0.09
Nodes (39): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+31 more)

### Community 154 - "common.cjs"
Cohesion: 0.11
Nodes (23): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+15 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (19): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+11 more)

### Community 157 - "authorization.ts"
Cohesion: 0.20
Nodes (19): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), narrowScope(), advanceProposal(), mergedCandidate(), proveRegression() (+11 more)

### Community 158 - "remove-candidate.ts"
Cohesion: 0.16
Nodes (25): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+17 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 161 - "Store"
Cohesion: 0.03
Nodes (140): readBoundResult(), inspect(), draftStoppedByInvestigation(), boardOnly(), DraftAdmission, draftRetryAdmission(), NOT_AT_TARGET, ref() (+132 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.23
Nodes (19): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+11 more)

### Community 163 - "CommandFailure"
Cohesion: 0.17
Nodes (18): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, recheckAccount(), requireCurrentQuota() (+10 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.08
Nodes (25): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+17 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (94): displayIncident(), displaySubject(), isDisplayRecovery(), regression(), readGitHub(), authorizeRepair(), Check, diagnosisOnly() (+86 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "contracts/write-identity.ts"
Cohesion: 0.45
Nodes (7): botEditor(), comparePatchHistory(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot, WriterGrant

### Community 169 - "poll-timings.ts"
Cohesion: 0.12
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "landed-fix.ts"
Cohesion: 0.19
Nodes (16): historyOid(), CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), ambiguous(), commitSeries(), LandedPull (+8 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+67 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "history-budget.ts"
Cohesion: 0.22
Nodes (6): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, Execute

### Community 177 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (18): enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+10 more)

### Community 178 - "recover-source-scan.ts"
Cohesion: 0.15
Nodes (17): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, origin (+9 more)

### Community 179 - "store/effects.ts"
Cohesion: 0.13
Nodes (12): TrialProvider, RepairAction, repairAction(), Access, repairPublisher(), RepairTransport, Request, EffectReadback (+4 more)

### Community 181 - "accept-stage-result.ts"
Cohesion: 0.03
Nodes (126): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+118 more)

### Community 182 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 183 - "cms-handoff/ledger.ts"
Cohesion: 0.15
Nodes (16): captureEvidence, CmsHandoffObservation, decode(), instant, observation, positive, recordCmsHandoff(), sha256 (+8 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "repair.ts"
Cohesion: 0.17
Nodes (24): JobTimes, acceptedWriter(), completedAfter(), commit, distinct(), repairInventory(), boundRetry(), compatibleMode() (+16 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (38): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+30 more)

### Community 188 - "lifecycle/contract.ts"
Cohesion: 0.25
Nodes (11): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+3 more)

### Community 189 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "source-scan-archive.ts"
Cohesion: 0.14
Nodes (17): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+9 more)

### Community 192 - "scan.ts"
Cohesion: 0.13
Nodes (19): ITSpecialist, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport (+11 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.16
Nodes (14): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+6 more)

### Community 195 - "assessment.ts"
Cohesion: 0.13
Nodes (14): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter() (+6 more)

### Community 196 - "QuotaObservations"
Cohesion: 0.14
Nodes (9): validModelSetting(), QuotaAssignment, QuotaObservations, QuotaRoute, QuotaSetting, setting, settings, stage (+1 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "Effects"
Cohesion: 0.11
Nodes (16): initialBacklog(), initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS, settleNotLanded(), needsReconciliation(), pickupLane(), placedSince() (+8 more)

### Community 199 - "verify.ts"
Cohesion: 0.28
Nodes (12): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), cmsHandoffHistory(), cmsHandoffSubject(), cmsIssueBinding() (+4 more)

### Community 200 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 201 - "record-push.ts"
Cohesion: 0.20
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 202 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 203 - "github-delivery.ts"
Cohesion: 0.03
Nodes (160): BasePreflightBoardRetry, restartStoppedWriters(), unchangedSinceAccepted(), scratchInstructions(), Execute, installDependencies(), major(), notOwned() (+152 more)

### Community 204 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 205 - "ref_node_os"
Cohesion: 0.11
Nodes (12): file, folder, logs, root, Fetch, NpmPublication, statementSchema, SNAPSHOT_PREFIX (+4 more)

### Community 206 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.06
Nodes (56): guidanceExcerpt(), KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge() (+48 more)

### Community 216 - "canonical"
Cohesion: 0.30
Nodes (12): checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff(), canonical(), scopeContains(), assertCurrentSourceAcceptance() (+4 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "transition-readback.ts"
Cohesion: 0.13
Nodes (23): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+15 more)

### Community 219 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (23): comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema, SlackVerificationSchema (+15 more)

### Community 220 - "publication-identity.ts"
Cohesion: 0.29
Nodes (8): KeychainKeySource, Execute, keychainKeySource(), fetchTransport(), approvedBot(), identity(), publicationIdentity(), publicationRoutes()

### Community 221 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 222 - "readOriginalWriter"
Cohesion: 0.27
Nodes (9): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+1 more)

### Community 223 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 224 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 225 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 226 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 227 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `repair-activation.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `project-bindings-config.ts`, `conversations/conversations.ts`, `Engine`, `EffectIntent`, `task-briefing.ts`, `app-config.ts`, `owned-artifact.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `retirement-hold.ts`, `coordination-pump.ts`, `Execute`, `process.ts`, `judge-resumes.ts`, `instruction-coverage.ts`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `office-lessons.ts`, `github.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `stage-result-schema.ts`, `turn.ts`, `incidents.ts`, `holdReason`, `requireProof`, `pilot-delivery.ts`, `read-only-stop.ts`, `provider-observation.ts`, `scheduled-work.ts`, `retry-entry.ts`, `verifyRepairCandidate`, `observed.ts`, `publish-pr.ts`, `goal-evidence.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `records.ts`, `goal-reviews.ts`, `features/workflow.ts`, `Offices`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `board-preflight.ts`, `project-bindings.ts`, `MaintenanceRun`, `investigations/ledger.ts`, `cms-handoff/capture.ts`, `.save`, `sha`, `.getEffect`, `http/commands.ts`, `retrospective-subject.ts`, `features/commands.ts`, `shared.ts`, `source-review-evidence.ts`, `request.ts`, `OfficeSnapshot`, `write-credential-scope.ts`, `pr-observation-graphql.ts`, `ref_zod`, `scheduled-features.ts`, `jira-plan-gate.ts`, `coordination.ts`, `time-scope.ts`, `jira-time.ts`, `harnessDelivers`, `jiraBinding`, `covered-alert/observe.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `.activeClaims`, `admit-improvement.ts`, `.emit`, `worker-runtime.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `offices.ts`, `dependencies.ts`, `sanitize`, `intent.ts`, `notifications.ts`, `recovery-cases.ts`, `ref_node_crypto`, `github-context.ts`, `draft-provenance.ts`, `authorization.ts`, `remove-candidate.ts`, `source-comparison-packet.ts`, `HistoryRefusal`, `CommandFailure`, `state-parts.ts`, `follow-operations.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `recover-source-scan.ts`, `store/effects.ts`, `accept-stage-result.ts`, `inspect.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `scheduler.ts`, `assessment.ts`, `QuotaObservations`, `Effects`, `verify.ts`, `record-push.ts`, `resume-control.ts`, `github-delivery.ts`, `transition-readback.ts`, `conversations/slack.ts`, `publication-identity.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.09013914095583787 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `deploy-plan.ts`, `project-bindings-config.ts`, `follow-deploy.ts`, `Engine`, `EffectIntent`, `task-briefing.ts`, `index.ts`, `judge-resumes.ts`, `deploy.ts`, `office-lessons.ts`, `github.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `holdReason`, `requireProof`, `launch-controller.ts`, `SourceScanArchive`, `provider-observation.ts`, `observed.ts`, `repair-session.ts`, `publish-pr.ts`, `features/workflow.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `project-bindings.ts`, `MaintenanceRun`, `cms-handoff/capture.ts`, `sha`, `call-scope.ts`, `.getEffect`, `http/commands.ts`, `shared.ts`, `source-review-evidence.ts`, `request.ts`, `original-git.ts`, `write-credential-scope.ts`, `ref_zod`, `jira-plan-gate.ts`, `coordination.ts`, `jira-time.ts`, `harnessDelivers`, `jiraBinding`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `RateLimitSamples`, `.activeClaims`, `admit-improvement.ts`, `.emit`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `offices.ts`, `dependencies.ts`, `intent.ts`, `notifications.ts`, `ref_node_crypto`, `authorization.ts`, `remove-candidate.ts`, `Store`, `CommandFailure`, `follow-operations.ts`, `poll-timings.ts`, `repair-tip.ts`, `recover-source-scan.ts`, `accept-stage-result.ts`, `cms-handoff/ledger.ts`, `cost-ledger.ts`, `source-scan-archive.ts`, `Effects`, `verify.ts`, `record-push.ts`, `resume-control.ts`, `github-delivery.ts`, `transition-readback.ts`, `publication-identity.ts`, `provider-email.ts`, `continue-access-only-plan.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11517165005537099 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `admit-improvement.ts`, `activeEffectId`, `officeTime`, `.emit`, `worker-runtime.ts`, `digest`, `run-retrospective.ts`, `delivery-retry.ts`, `App.tsx`, `sanitize`, `conversations/conversations.ts`, `decide-review.ts`, `task-briefing.ts`, `github-context.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `retirement-hold.ts`, `coordination-pump.ts`, `Execute`, `draft-provenance.ts`, `remove-candidate.ts`, `authorization.ts`, `resume-arrivals.ts`, `CommandFailure`, `github.ts`, `stage-result-schema.ts`, `landed-fix.ts`, `incidents.ts`, `holdReason`, `pilot-delivery.ts`, `accept-stage-result.ts`, `inspect.ts`, `scheduled-work.ts`, `retry-entry.ts`, `verifyRepairCandidate`, `publish-pr.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `scan.ts`, `assessment.ts`, `goal-reviews.ts`, `Effects`, `record-push.ts`, `github-delivery.ts`, `board-preflight.ts`, `MaintenanceRun`, `call-scope.ts`, `conversations/slack.ts`, `retrospective-subject.ts`, `shared.ts`, `request.ts`, `harnessDelivers`, `ITDeskBlockers.tsx`, `covered-alert/observe.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.03852397876354701 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06389505976938538 - nodes in this community are weakly interconnected._