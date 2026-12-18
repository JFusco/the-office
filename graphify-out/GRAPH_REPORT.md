# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2054 files · ~939,316 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11498 nodes · 54297 edges · 211 communities (204 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1642 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3a11893a`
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
- scan.ts
- index.tsx
- run-retrospective.ts
- lesson-selection.ts
- delivery-retry.ts
- deploy-plan.ts
- jiraBinding
- App.tsx
- ref_zod
- conversations/conversations.ts
- Ticket
- decide-review.ts
- accessibility-sources.ts
- worker-result.ts
- app-config.ts
- request-contract.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- owner-merged-stopped.ts
- writer-admission.ts
- tracking-issue.ts
- recover-native.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- knowledge.ts
- observed.ts
- .getEffect
- agents.ts
- ref_node_sqlite
- work.ts
- ticket-stage-runner.ts
- change-scope.ts
- snapshot-stores.ts
- sanitize
- stopped-record.ts
- ref_node_util
- requireProof
- service-ticks.ts
- MapView.tsx
- process.ts
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- project-graphql.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- hasUncertainEffects
- readiness/failed-check-diagnosis.ts
- marker-correction.ts
- restart-writer.ts
- repair-session.ts
- link-draft-issue.ts
- windowFor
- park-writes.ts
- trial-pr-edit.ts
- it-specialist.ts
- OfficeScene.tsx
- owned-artifact.ts
- goal-reviews.ts
- authorize.ts
- Offices
- command.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- time-readback.ts
- GitHubDelivery
- installation-token.ts
- indeterminate
- project-bindings.ts
- MaintenanceRun
- spawn-command.ts
- investigations/ledger.ts
- cms-handoff/capture.ts
- unsettledEffects
- state-parts.ts
- call-scope.ts
- reconcileGitHubWrite
- http/commands.ts
- normalize-question.ts
- retrospective-subject.ts
- features/commands.ts
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- request.ts
- original-git.ts
- OfficeSnapshot
- recorded-gh-command.ts
- candidate-workspace.ts
- github.ts
- recovery-route.ts
- transport.ts
- enrollment-gate.ts
- stop-evidence.ts
- coordination.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- github-delivery.ts
- ITDeskBlockers.tsx
- features.ts
- pnpm-age-policy.ts
- audit-plan-candidates.cjs
- covered-alert/observe.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- repair-session-receipt.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- retry-binding.ts
- jira-azure/workflow.ts
- audit.ts
- dependabot-tracker-timeline.ts
- sign-in-unpark.ts
- local-config.ts
- assignment-poll.ts
- worker-runtime.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- commit-object.ts
- archive-plan.cjs
- recover-read-only.ts
- proof-comment.ts
- TelemetryPanel.tsx
- outbox.ts
- intent.ts
- Engine
- candidate-sandbox.ts
- preferences-store.ts
- recover-source-scan.ts
- ticket-evidence.ts
- StageResult
- replay.ts
- draft-provenance.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- release-unpark.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- source-comparison-packet.ts
- shared.ts
- ITFollowUps.tsx
- readBoundedNoFollowSync
- store.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- native-reads.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- landed-fix.ts
- telemetry.ts
- DeploymentFence
- repair-tip.ts
- history-budget.ts
- scheduled
- wait-idle.ts
- RepairAction
- bounded-session-refresh.ts
- plan-handoff.ts
- packed-consumer-pnpm.ts
- telemetry/report.ts
- validate_pr_body.cjs
- cost-ledger.ts
- release-marker-policy.ts
- detail-html.cjs
- scan
- serve-graph.cjs
- Store
- handover-cms.ts
- repair-routes.ts
- validate_wiki_pr_body.cjs
- retire-backlogged.ts
- incidents.ts
- github-readiness.ts
- unit-test-scope.mjs
- session-snapshot-cleanup.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- FeatureWorkspace.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- excerpts.ts
- transition-readback.ts
- incident-command.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 803 edges
2. `TicketJob` - 443 edges
3. `digest()` - 379 edges
4. `command()` - 246 edges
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

## Communities (211 total, 7 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.09
Nodes (38): approveFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), GitHubFeaturePublisher, helperTelemetry(), planningContext() (+30 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (40): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+32 more)

### Community 2 - "activeEffectId"
Cohesion: 0.10
Nodes (51): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+43 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (114): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+106 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (126): actionFacts(), ActionStores, currentContract(), Finding, finding(), readback, Source, stoppedAction() (+118 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (155): assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck(), recoverMetadataPark() (+147 more)

### Community 6 - "repair-activation.ts"
Cohesion: 0.06
Nodes (90): GitHubAppConfig, keychainKeySource(), prEditProofRefusal(), bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity() (+82 more)

### Community 7 - "scan.ts"
Cohesion: 0.08
Nodes (59): Checks, ChecksForHead, labels, Observation, terminal, jobTimes(), JobTimes, event() (+51 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (96): lessonDecisionState(), OutboxLessonDecision(), LinkedFeatures(), MemoryRow(), evidenceText(), field(), jsonString(), opening() (+88 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (105): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+97 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (44): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+36 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.17
Nodes (24): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+16 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.10
Nodes (40): runningRevision(), runningRevision(), ROOT, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+32 more)

### Community 13 - "jiraBinding"
Cohesion: 0.07
Nodes (80): storedWords(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation() (+72 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (79): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, ChatMarkdown, MessageText(), slackMessageStatus() (+71 more)

### Community 15 - "ref_zod"
Cohesion: 0.10
Nodes (44): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), checkRepairTarget(), health, CONTROLLER_ENTRY (+36 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (52): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+44 more)

### Community 17 - "Ticket"
Cohesion: 0.05
Nodes (66): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume() (+58 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (100): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+92 more)

### Community 19 - "accessibility-sources.ts"
Cohesion: 0.07
Nodes (49): defaultPickupStatus(), PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+41 more)

### Community 20 - "worker-result.ts"
Cohesion: 0.04
Nodes (74): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints (+66 more)

### Community 21 - "app-config.ts"
Cohesion: 0.07
Nodes (52): ActiveEntry, effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive() (+44 more)

### Community 22 - "request-contract.ts"
Cohesion: 0.33
Nodes (7): contractCli(), Category, enabled(), Provider, sha(), workerContract(), WorkerContractFailure

### Community 23 - "index.ts"
Cohesion: 0.04
Nodes (70): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+62 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (105): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+97 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "owner-merged-stopped.ts"
Cohesion: 0.09
Nodes (36): notOwned(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), pendingCoveredBinding(), originalAlertClaimRows(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot() (+28 more)

### Community 27 - "writer-admission.ts"
Cohesion: 0.12
Nodes (35): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+27 more)

### Community 28 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (71): coveredIssueReadback(), closure(), comment(), coveredSubjects(), HarnessEffect, harnessEffect(), runGuard(), readBackOrThrow() (+63 more)

### Community 29 - "recover-native.ts"
Cohesion: 0.09
Nodes (35): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+27 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (65): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), COVERING (+57 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.06
Nodes (75): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), manifestMatchesProject(), receiptMatches() (+67 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (79): DATA, Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+71 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.11
Nodes (59): canonical(), CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), admitCheckpointResume(), admitResume(), ResumeAdmission, ResumeIntent (+51 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.08
Nodes (35): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+27 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (88): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), chatRecords(), confirmedBy(), coverageGuidance() (+80 more)

### Community 37 - ".getEffect"
Cohesion: 0.08
Nodes (55): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), writerRestartPending(), hasLaneEffect(), readBackLegacyLane() (+47 more)

### Community 38 - "agents.ts"
Cohesion: 0.03
Nodes (95): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+87 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (66): assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter(), privateInventory(), backupDependencies() (+58 more)

### Community 40 - "work.ts"
Cohesion: 0.08
Nodes (37): ActionFact, ActionFactSchema, effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE (+29 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (60): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+52 more)

### Community 42 - "change-scope.ts"
Cohesion: 0.09
Nodes (35): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+27 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (88): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+80 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (68): capabilityBlockedReviews(), latestReviews(), decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+60 more)

### Community 46 - "ref_node_util"
Cohesion: 0.03
Nodes (264): recoverCTOInput(), currentBoundWorker(), readBoundResult(), inspect(), withoutReviewAdvisories(), AdmissionOwners, matchingOwner(), acceptStageResult() (+256 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (74): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+66 more)

### Community 48 - "service-ticks.ts"
Cohesion: 0.07
Nodes (53): citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory() (+45 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+56 more)

### Community 50 - "process.ts"
Cohesion: 0.08
Nodes (25): project, [projectId, jobId, ...extra], [id, job, ...extra], project, boundGitHubRunner(), credentialOptions(), Assessment, PublishedPR (+17 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+44 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+14 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), classifyStop(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopReason(), recordedReadOnlyStop() (+26 more)

### Community 54 - "project-graphql.ts"
Cohesion: 0.11
Nodes (50): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+42 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (45): stoppedDeliveryTitle(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership (+37 more)

### Community 57 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (81): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), draftStoppedByInvestigation() (+73 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.10
Nodes (38): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+30 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.07
Nodes (61): readQuotaCandidate(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput (+53 more)

### Community 60 - "restart-writer.ts"
Cohesion: 0.12
Nodes (33): quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+25 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.10
Nodes (34): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+26 more)

### Community 62 - "link-draft-issue.ts"
Cohesion: 0.11
Nodes (32): NOT_AT_TARGET, CARD_STATUS_QUERY, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult() (+24 more)

### Community 63 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.09
Nodes (63): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), startMetadataParkReadBack(), advanceHistoricalPark(), inspectMetadataPark() (+55 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (102): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, botEditor() (+94 more)

### Community 66 - "it-specialist.ts"
Cohesion: 0.14
Nodes (23): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, followUpPicture(), recoveryHeld(), recoveryWait(), informationalRecovery() (+15 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (27): BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), attributedThread(), codexHome(), createdAt() (+19 more)

### Community 69 - "goal-reviews.ts"
Cohesion: 0.06
Nodes (47): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, dailyGoalCoverage(), repeats(), boundedIntake() (+39 more)

### Community 70 - "authorize.ts"
Cohesion: 0.07
Nodes (53): featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+45 more)

### Community 71 - "Offices"
Cohesion: 0.11
Nodes (10): connectInitiative(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+2 more)

### Community 72 - "command.ts"
Cohesion: 0.07
Nodes (51): ObservedIncident, Owners, RecoveryTarget, checkpoint(), exists(), observerCommand(), ObserverIO, recoveryKey() (+43 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (27): ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+19 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), vendorReadbackConversationHistory() (+51 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 77 - "time-readback.ts"
Cohesion: 0.14
Nodes (22): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+14 more)

### Community 78 - "GitHubDelivery"
Cohesion: 0.06
Nodes (77): pendingQuotaBaseRecovery(), hasOrdinaryLaneWrite(), DeliveryAuthorityInput, GitHubDelivery, stopReason(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding() (+69 more)

### Community 79 - "installation-token.ts"
Cohesion: 0.13
Nodes (17): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+9 more)

### Community 80 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.05
Nodes (67): archiveOldReports(), RETAINED_REPORTS, attemptKnowledge(), az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl() (+59 more)

### Community 82 - "MaintenanceRun"
Cohesion: 0.08
Nodes (51): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+43 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.06
Nodes (44): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+36 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (65): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+57 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 86 - "unsettledEffects"
Cohesion: 0.17
Nodes (21): nativeRecoveryAuthority(), projectById(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent (+13 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (66): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+58 more)

### Community 89 - "reconcileGitHubWrite"
Cohesion: 0.18
Nodes (13): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds() (+5 more)

### Community 90 - "http/commands.ts"
Cohesion: 0.11
Nodes (28): configureNotices(), noticeState(), retryRecipientLookup(), lookupSentNothing(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), declineLessonIssue() (+20 more)

### Community 91 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 92 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (51): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, clip() (+43 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.16
Nodes (37): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+29 more)

### Community 94 - "service-health.ts"
Cohesion: 0.08
Nodes (33): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+25 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (76): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource() (+68 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 97 - "request.ts"
Cohesion: 0.05
Nodes (92): recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles() (+84 more)

### Community 98 - "original-git.ts"
Cohesion: 0.14
Nodes (37): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+29 more)

### Community 99 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (47): knowledgeOutbox(), vendorReadbackDetail(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+39 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "candidate-workspace.ts"
Cohesion: 0.11
Nodes (25): KeychainKeySource, Execute, githubIdentity(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute (+17 more)

### Community 102 - "github.ts"
Cohesion: 0.05
Nodes (73): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+65 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.05
Nodes (96): PlanningOwner, planningOwner(), investigatedRecord(), referInvestigation(), approval, binding, commit, entry (+88 more)

### Community 104 - "transport.ts"
Cohesion: 0.08
Nodes (39): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+31 more)

### Community 105 - "enrollment-gate.ts"
Cohesion: 0.24
Nodes (20): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate() (+12 more)

### Community 106 - "stop-evidence.ts"
Cohesion: 0.21
Nodes (14): inScope(), applyLateWindow(), endDeliveryQuota(), iso(), noteDeliveryStop(), QUOTA_FALLBACK_MS, SERVER_ERROR_TAIL_MS, stopFailure() (+6 more)

### Community 107 - "coordination.ts"
Cohesion: 0.05
Nodes (57): MergeNotifications, reconcileNoticeConfirmations(), savePickup(), admitQueuedReview(), compatible(), dependencyCompletionKey(), dependencyEligibility(), issueKey() (+49 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (40): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+32 more)

### Community 110 - "common.cjs"
Cohesion: 0.10
Nodes (39): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+31 more)

### Community 111 - "routing.cjs"
Cohesion: 0.11
Nodes (30): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+22 more)

### Community 112 - "github-delivery.ts"
Cohesion: 0.04
Nodes (114): BasePreflightBoardRetry, exhaustBasePreflight(), pendingQuotaWriter(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), cleanupDeliveryScratch(), scratchInstructions() (+106 more)

### Community 113 - "ITDeskBlockers.tsx"
Cohesion: 0.26
Nodes (12): deskBlockerSummary(), DeskRecord, reason(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner() (+4 more)

### Community 114 - "features.ts"
Cohesion: 0.06
Nodes (33): verifyFeatureEnhance(), JiraFeaturePublisher, FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assignment (+25 more)

### Community 115 - "pnpm-age-policy.ts"
Cohesion: 0.27
Nodes (11): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+3 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (51): OwnerCloseoutBoard, assessOriginal(), privatePath(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), HistoryRefusal, assertHistoryIdentity() (+43 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (24): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+16 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.07
Nodes (40): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), retire() (+32 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.07
Nodes (45): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), GitHubIdentityRuntime, appToken(), bindingOf() (+37 more)

### Community 123 - "repair-session-receipt.ts"
Cohesion: 0.25
Nodes (12): files(), invalid(), priorSessions(), rollouts(), add(), CodexRequest, CodexTokens, FIELDS (+4 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (48): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned() (+40 more)

### Community 126 - "retry-binding.ts"
Cohesion: 0.35
Nodes (10): iso(), planDeliveryRetry(), bindingChanged(), bindRetry(), freshRetry(), queuedDetail(), queuedRetry(), scopedRetry() (+2 more)

### Community 127 - "jira-azure/workflow.ts"
Cohesion: 0.12
Nodes (25): unresolvedVerification(), externalPlanGap(), continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+17 more)

### Community 128 - "audit.ts"
Cohesion: 0.07
Nodes (52): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+44 more)

### Community 129 - "dependabot-tracker-timeline.ts"
Cohesion: 0.26
Nodes (10): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+2 more)

### Community 130 - "sign-in-unpark.ts"
Cohesion: 0.17
Nodes (20): MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage (+12 more)

### Community 131 - "local-config.ts"
Cohesion: 0.08
Nodes (47): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+39 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (52): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), unsettledAlert() (+44 more)

### Community 133 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): candidateWorkspaceEnvironment(), IntakeView, assignmentDiagnostics(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), checkedProjectKey() (+36 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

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
Cohesion: 0.06
Nodes (44): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+36 more)

### Community 139 - "commit-object.ts"
Cohesion: 0.35
Nodes (10): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+2 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 142 - "proof-comment.ts"
Cohesion: 0.53
Nodes (10): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+2 more)

### Community 143 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+27 more)

### Community 144 - "outbox.ts"
Cohesion: 0.06
Nodes (72): githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+64 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (27): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+19 more)

### Community 146 - "Engine"
Cohesion: 0.04
Nodes (44): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+36 more)

### Community 147 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (29): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+21 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (28): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+20 more)

### Community 151 - "StageResult"
Cohesion: 0.04
Nodes (142): readBoundRecovery(), assertOriginal(), recoverCompletedQuota(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed (+134 more)

### Community 152 - "replay.ts"
Cohesion: 0.09
Nodes (33): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+25 more)

### Community 153 - "draft-provenance.ts"
Cohesion: 0.18
Nodes (19): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+11 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.10
Nodes (30): fs, main(), parse(), path, remoteSlug(), repoRoot(), walk(), association() (+22 more)

### Community 157 - "release-unpark.ts"
Cohesion: 0.31
Nodes (7): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, compare(), highestStableAtLeast(), parts()

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 161 - "shared.ts"
Cohesion: 0.03
Nodes (116): outputs, Execute, installDependencies(), major(), removeAdoptedClone(), actionInventory(), NativeAction, passiveEvents (+108 more)

### Community 162 - "ITFollowUps.tsx"
Cohesion: 0.67
Nodes (4): itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps()

### Community 163 - "readBoundedNoFollowSync"
Cohesion: 0.11
Nodes (23): unassigned(), readBoundedNoFollowSync(), CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait (+15 more)

### Community 164 - "store.ts"
Cohesion: 0.05
Nodes (56): ConversationRetry, reconcileConversation(), diagnosticContext(), diagnosticSnapshot(), nativeDeliveryResolved(), queueLessonIssueCheck(), queueImprovements(), systemClock (+48 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (117): parseUniqueJson(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+109 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "native-reads.ts"
Cohesion: 0.50
Nodes (4): decode(), Native, NativeRead, nativeReads()

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.17
Nodes (28): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+20 more)

### Community 172 - "landed-fix.ts"
Cohesion: 0.16
Nodes (16): historyOid(), HistorySource, CoveringPull, MergeAfterAlertFix, verifyLanding(), ambiguous(), commitSeries(), LandedPull (+8 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.20
Nodes (8): assertToken(), DeploymentFence, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action, DeploymentFenceRouteContext

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "history-budget.ts"
Cohesion: 0.08
Nodes (37): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+29 more)

### Community 177 - "scheduled"
Cohesion: 0.70
Nodes (5): earlier(), runKey(), scheduled(), lineage(), root()

### Community 178 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 179 - "RepairAction"
Cohesion: 0.17
Nodes (6): TrialProvider, Publication, PublicationInput, RepairAction, RepairTransport, Request

### Community 180 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 181 - "plan-handoff.ts"
Cohesion: 0.11
Nodes (39): eligibleForPlanRecovery(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), assertPlanIssue(), assertPlanOwner(), canProposePlan() (+31 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 187 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (38): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+30 more)

### Community 189 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 192 - "scan"
Cohesion: 0.33
Nodes (10): alternatingIndex(), cursor(), walk(), delivery(), isRow(), maintenance(), prInventory(), recent() (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "Store"
Cohesion: 0.05
Nodes (36): accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), laneRefusal, retryCaseLaneReadback(), commit (+28 more)

### Community 195 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 196 - "repair-routes.ts"
Cohesion: 0.09
Nodes (29): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+21 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "retire-backlogged.ts"
Cohesion: 0.15
Nodes (14): initialBacklog(), initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS, settleNotLanded(), needsReconciliation(), pickupLane(), placedSince() (+6 more)

### Community 202 - "incidents.ts"
Cohesion: 0.05
Nodes (77): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+69 more)

### Community 203 - "github-readiness.ts"
Cohesion: 0.05
Nodes (78): findingsBlock(), OPEN_FINDINGS_STOP, APPROACH_GUIDANCE, nextJobStage(), observeFailedMergeChecks(), observe(), Counts, planningCheck (+70 more)

### Community 204 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 205 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "FeatureWorkspace.tsx"
Cohesion: 0.05
Nodes (63): TeamView, KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), authors, FeatureConversation(), ApprovalPreview(), DeliveryProps (+55 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "transition-readback.ts"
Cohesion: 0.07
Nodes (45): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, address (+37 more)

### Community 225 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `repair-activation.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `delivery-retry.ts`, `jiraBinding`, `conversations/conversations.ts`, `Ticket`, `decide-review.ts`, `accessibility-sources.ts`, `worker-result.ts`, `app-config.ts`, `request-contract.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `writer-admission.ts`, `tracking-issue.ts`, `recover-native.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `ref_node_crypto`, `knowledge.ts`, `observed.ts`, `.getEffect`, `agents.ts`, `ref_node_sqlite`, `work.ts`, `ticket-stage-runner.ts`, `sanitize`, `stopped-record.ts`, `ref_node_util`, `requireProof`, `service-ticks.ts`, `process.ts`, `scheduled-captures.ts`, `read-only-stop.ts`, `project-graphql.ts`, `scheduled-work.ts`, `hasUncertainEffects`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `restart-writer.ts`, `link-draft-issue.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `it-specialist.ts`, `goal-reviews.ts`, `authorize.ts`, `Offices`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `time-readback.ts`, `GitHubDelivery`, `indeterminate`, `project-bindings.ts`, `MaintenanceRun`, `investigations/ledger.ts`, `cms-handoff/capture.ts`, `unsettledEffects`, `state-parts.ts`, `reconcileGitHubWrite`, `http/commands.ts`, `retrospective-subject.ts`, `features/commands.ts`, `source-review-evidence.ts`, `request.ts`, `original-git.ts`, `OfficeSnapshot`, `candidate-workspace.ts`, `github.ts`, `recovery-route.ts`, `transport.ts`, `enrollment-gate.ts`, `stop-evidence.ts`, `coordination.ts`, `time-scope.ts`, `jira-time.ts`, `github-delivery.ts`, `features.ts`, `covered-alert/observe.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `retry-binding.ts`, `jira-azure/workflow.ts`, `audit.ts`, `dependabot-tracker-timeline.ts`, `sign-in-unpark.ts`, `assignment-poll.ts`, `worker-runtime.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `recover-read-only.ts`, `proof-comment.ts`, `outbox.ts`, `intent.ts`, `Engine`, `recover-source-scan.ts`, `ticket-evidence.ts`, `StageResult`, `draft-provenance.ts`, `release-unpark.ts`, `source-comparison-packet.ts`, `shared.ts`, `readBoundedNoFollowSync`, `store.ts`, `follow-operations.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `history-budget.ts`, `RepairAction`, `plan-handoff.ts`, `cost-ledger.ts`, `retire-backlogged.ts`, `github-readiness.ts`, `transition-readback.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.0913081650570676 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `.transaction`, `activeEffectId`, `incidents/routes.ts`, `digest`, `repair-activation.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `deploy-plan.ts`, `jiraBinding`, `ref_zod`, `intent.ts`, `Engine`, `accessibility-sources.ts`, `Ticket`, `worker-result.ts`, `ticket-evidence.ts`, `index.ts`, `recover-source-scan.ts`, `candidate-sandbox.ts`, `tracking-issue.ts`, `recover-native.ts`, `admit-improvement.ts`, `shared.ts`, `deploy.ts`, `readBoundedNoFollowSync`, `observed.ts`, `follow-operations.ts`, `agents.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `change-scope.ts`, `poll-timings.ts`, `sanitize`, `ref_node_util`, `requireProof`, `service-ticks.ts`, `repair-tip.ts`, `source-scan-archive.ts`, `project-graphql.ts`, `cost-ledger.ts`, `restart-writer.ts`, `repair-session.ts`, `link-draft-issue.ts`, `Store`, `retire-backlogged.ts`, `authorize.ts`, `command.ts`, `hours-history.ts`, `github-readiness.ts`, `time-readback.ts`, `GitHubDelivery`, `project-bindings.ts`, `MaintenanceRun`, `cms-handoff/capture.ts`, `unsettledEffects`, `reconcileGitHubWrite`, `transition-readback.ts`, `http/commands.ts`, `service-health.ts`, `source-review-evidence.ts`, `request.ts`, `original-git.ts`, `candidate-workspace.ts`, `github.ts`, `recovery-route.ts`, `coordination.ts`, `jira-time.ts`, `github-delivery.ts`, `features.ts`, `session-bridge.ts`, `daily-cto.ts`, `jira-azure/workflow.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.10530612244897959 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `audit.ts`, `activeEffectId`, `sign-in-unpark.ts`, `assignment-poll.ts`, `digest`, `officeTime`, `scan.ts`, `run-retrospective.ts`, `delivery-retry.ts`, `proof-comment.ts`, `App.tsx`, `outbox.ts`, `Ticket`, `decide-review.ts`, `worker-result.ts`, `StageResult`, `linked-pickup.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `writer-admission.ts`, `tracking-issue.ts`, `release-unpark.ts`, `draft-provenance.ts`, `ref_node_crypto`, `readBoundedNoFollowSync`, `.getEffect`, `ref_node_sqlite`, `landed-fix.ts`, `stopped-record.ts`, `ref_node_util`, `sanitize`, `plan-handoff.ts`, `project-graphql.ts`, `scheduled-work.ts`, `hasUncertainEffects`, `readiness/failed-check-diagnosis.ts`, `marker-correction.ts`, `restart-writer.ts`, `link-draft-issue.ts`, `park-writes.ts`, `Store`, `it-specialist.ts`, `goal-reviews.ts`, `retire-backlogged.ts`, `github-readiness.ts`, `GitHubDelivery`, `call-scope.ts`, `reconcileGitHubWrite`, `retrospective-subject.ts`, `request.ts`, `original-git.ts`, `transport.ts`, `enrollment-gate.ts`, `stop-evidence.ts`, `coordination.ts`, `github-delivery.ts`, `ITDeskBlockers.tsx`, `covered-alert/observe.ts`, `recovery-read-scope.ts`, `retry-binding.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.10240384615384615 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06151969327291739 - nodes in this community are weakly interconnected._