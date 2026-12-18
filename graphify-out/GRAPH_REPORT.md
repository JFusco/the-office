# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2061 files · ~942,340 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11525 nodes · 54518 edges · 218 communities (209 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1645 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f8ef49e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- activeEffectId
- officeTime
- github-delivery.ts
- digest
- canonicalDigest
- work-results.ts
- index.tsx
- run-retrospective.ts
- knowledge.ts
- delivery-retry.ts
- deploy-plan.ts
- .save
- App.tsx
- deploy-command.ts
- sanitize
- .getEffect
- decide-review.ts
- store/effects.ts
- retrospective-subject.ts
- repair-activation.ts
- notifications.ts
- index.ts
- handsOff
- observe-github-merges.ts
- owned-artifact.ts
- accept-stage-result.ts
- incidents.ts
- failed-native-archive.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- work.ts
- accept-retrospective.ts
- observed.ts
- ref_zod
- agents.ts
- ref_node_sqlite
- harnessDelivers
- ticket-stage-runner.ts
- sign-in-unpark.ts
- snapshot-stores.ts
- authorization.ts
- stopped-record.ts
- holdReason
- requireProof
- process.ts
- Offices
- command-registry.ts
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- installation-token.ts
- pr-observation-graphql.ts
- outbox.ts
- covered-alert/observe.ts
- scan.ts
- marker-correction.ts
- observe-metadata-patch.ts
- repair-session.ts
- board-recovery-draft.ts
- windowFor
- park-writes.ts
- trial-pr-edit.ts
- recovery-ledger.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- app-config.ts
- ref_node_crypto
- daily-cto.ts
- goal-reviews.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- qa/assignment.ts
- pre-tool-vendor-readback.ts
- hasUncertainEffects
- github-calls.ts
- indeterminate
- azure.ts
- interrupted-work-recovery.ts
- spawn-command.ts
- investigations/ledger.ts
- brain/brain-maintenance.ts
- original-git.ts
- state-parts.ts
- metered-runner.ts
- GitHubOperations
- cms-handoff/ledger.ts
- github-workflows.ts
- continue-ownership-read.ts
- config.ts
- service-health.ts
- accessibility-sources.ts
- QuestionStepper.tsx
- remove-candidate.ts
- cost-ledger.ts
- LessonReviewState.tsx
- recorded-gh-command.ts
- local-config.ts
- pr-observation-graphql.ts
- recovery-route.ts
- workflow-log/capture.ts
- pilot-delivery.ts
- time-readback.ts
- coordination.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- publisher-wait.ts
- OfficeSnapshot
- JiraIssuePublisher
- pnpm-age-violation.ts
- audit-plan-candidates.cjs
- tracking-issue.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- history-budget.ts
- write-boundary.ts
- normalize-question.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- pr-observation-shape.ts
- intent.ts
- audit.ts
- jira-move.ts
- readiness/failed-check-diagnosis.ts
- projects.ts
- .emit
- recover-source-scan.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- useLiveTiming.ts
- archive-plan.cjs
- highestStableAtLeast
- board-preflight.ts
- DailyCTO.tsx
- it-request.ts
- draft-provenance.ts
- http/commands.ts
- project-binding-blocks.ts
- preferences-store.ts
- TelemetryPanel.tsx
- ticket-evidence.ts
- decide-review.ts
- cms-handoff/capture.ts
- request.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- proof-comment.ts
- reuse-quality.mjs
- claude-session-inventory.ts
- RecoveryReadEvidence
- shared.ts
- .run
- quota/assignment.ts
- time-ledger.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- assignment-prompt.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- resolve-recipient.ts
- run-accounting.ts
- publish-pr.ts
- repair-tip.ts
- HistoryRefusal
- knowledge-snapshot.ts
- production-status.ts
- local-history.ts
- lifecycle/contract.ts
- office/readiness.ts
- transport.ts
- candidate-build.ts
- telemetry/report.ts
- validate_pr_body.cjs
- scoped-reads.ts
- time-scope.ts
- release-marker-policy.ts
- call-ledger.ts
- detail-html.cjs
- wiki-check.ts
- source-comparison-packet.ts
- serve-graph.cjs
- Store
- DeploymentFence
- security.ts
- validate_wiki_pr_body.cjs
- session-inventory-worker.ts
- session-coverage.ts
- session-snapshot-cleanup.ts
- JiraWorklogTransport
- evidence-text.ts
- observe-prs.ts
- restoreInPlace
- packed-consumer-pnpm.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- MapView.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- jira-stage.ts
- Ticket
- controller-runtime.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 806 edges
2. `TicketJob` - 448 edges
3. `digest()` - 381 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 238 edges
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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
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
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`

## Communities (218 total, 9 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (54): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+46 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (38): Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 2 - "activeEffectId"
Cohesion: 0.05
Nodes (143): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+135 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (122): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+114 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.03
Nodes (139): BasePreflightBoardRetry, readBoundRecovery(), scratchInstructions(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+131 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (133): runHarnessStage(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+125 more)

### Community 6 - "canonicalDigest"
Cohesion: 0.16
Nodes (28): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify() (+20 more)

### Community 7 - "work-results.ts"
Cohesion: 0.09
Nodes (42): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+34 more)

### Community 8 - "index.tsx"
Cohesion: 0.05
Nodes (100): lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply() (+92 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (96): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), recordLearningOpportunity(), baselined(), baselineLearning() (+88 more)

### Community 10 - "knowledge.ts"
Cohesion: 0.06
Nodes (73): assessLessonGap(), assessment, sentence, guidanceExcerpt(), approvedGap(), coverageGuidance(), coverageInputs(), learningMetrics() (+65 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+44 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+32 more)

### Community 13 - ".save"
Cohesion: 0.15
Nodes (34): resolveBlockedTransition(), jiraCollection(), findComment(), LiveIssue, readIssue(), readIssues(), jira(), commentDecision() (+26 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (83): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), lessonsView(), releaseSoundEvents (+75 more)

### Community 15 - "deploy-command.ts"
Cohesion: 0.07
Nodes (62): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+54 more)

### Community 16 - "sanitize"
Cohesion: 0.04
Nodes (71): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+63 more)

### Community 17 - ".getEffect"
Cohesion: 0.06
Nodes (48): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), subjectEffects(), AdmissionOwners, rejectStalePromotions() (+40 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (83): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+75 more)

### Community 19 - "store/effects.ts"
Cohesion: 0.06
Nodes (54): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+46 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (54): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+46 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.12
Nodes (42): ActiveEntry, RouteEntry, prEditProofRefusal(), checkpointPublisher(), checkpointRoutes, appHistory(), bindingMatches(), configuredBinding() (+34 more)

### Community 22 - "notifications.ts"
Cohesion: 0.06
Nodes (43): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+35 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (61): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+53 more)

### Community 24 - "handsOff"
Cohesion: 0.06
Nodes (98): refreshBacklogPromotionOutbox(), quotaLinkedPR(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+90 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (45): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), Fetch, NpmPublication (+37 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (84): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+76 more)

### Community 28 - "incidents.ts"
Cohesion: 0.06
Nodes (71): ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown, harperReviewed() (+63 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (59): harperRequests(), acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), completion (+51 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (65): writerRefused(), writerSuccessor(), initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+57 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.09
Nodes (51): INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+43 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (51): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+43 more)

### Community 34 - "work.ts"
Cohesion: 0.05
Nodes (119): quotaReplayBlocker(), restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WriterRestartCandidate (+111 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.10
Nodes (29): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, brainMaintenance(), PUBLICATION_EVIDENCE, curateLesson(), Curation (+21 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (71): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+63 more)

### Community 37 - "ref_zod"
Cohesion: 0.05
Nodes (74): ActionFact, ActionFactSchema, providers, summary, incident, ledger, ObservedIncident, Owners (+66 more)

### Community 38 - "agents.ts"
Cohesion: 0.05
Nodes (53): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, implementationWorkerContext(), RefusedQAResult, savedStageCompletion(), assertContinuableWorktree(), CONTINUABLE (+45 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (62): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+54 more)

### Community 40 - "harnessDelivers"
Cohesion: 0.06
Nodes (67): writerRestartInstruction(), NOT_RETRYABLE, StoppedWriter, WRITER_STAGES, writerRestartCounts(), removeAdoptedClone(), namedRepairIds(), assertDeliveryMayMutate() (+59 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.09
Nodes (45): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+37 more)

### Community 42 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (46): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), rerunsInterruptedQA(), officeRefusedQA(), hasPendingDelivery() (+38 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (85): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+77 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (70): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), retryableMarkerStop(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+62 more)

### Community 46 - "holdReason"
Cohesion: 0.03
Nodes (244): recoverCTOInput(), readBoundResult(), inspect(), idle(), closeoutReceipt(), quotaWriterReview(), verifyQuotaWriterReview(), verifyOriginalLead() (+236 more)

### Community 47 - "requireProof"
Cohesion: 0.04
Nodes (134): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+126 more)

### Community 48 - "process.ts"
Cohesion: 0.03
Nodes (128): boundGitHubRunner(), credentialOptions(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf() (+120 more)

### Community 49 - "Offices"
Cohesion: 0.07
Nodes (12): QuestionNotifications, connectInitiative(), CommittedBrain, CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+4 more)

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (49): createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+41 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (23): recoverSourceScan(), CaptureRecipient, captureRecipient(), maximumSealedCapture, payload, readPrivateKey(), recipientFingerprint(), sealed (+15 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (36): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), consecutiveReadOnlyStops(), applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped (+28 more)

### Community 54 - "installation-token.ts"
Cohesion: 0.13
Nodes (16): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, API_VERSION, HttpsTransport (+8 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "outbox.ts"
Cohesion: 0.07
Nodes (46): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+38 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (24): [id, job, ...extra], project, coveredAuthority(), matchesCoveredCloseIntent(), observeCoveredAlert(), observeOriginal(), assertOriginalClaims(), originalClaimEvidence() (+16 more)

### Community 58 - "scan.ts"
Cohesion: 0.12
Nodes (38): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+30 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.09
Nodes (46): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput (+38 more)

### Community 60 - "observe-metadata-patch.ts"
Cohesion: 0.23
Nodes (14): botEditor(), comparePatchHistory(), errorDetail(), matchingField(), observedResponse(), ReadSource, refField(), editQualification() (+6 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.06
Nodes (47): exclusive, held(), RepairQualification, repairSession(), RepairSessionInput, proposalArgs(), sessionRoot(), sessionSandbox() (+39 more)

### Community 62 - "board-recovery-draft.ts"
Cohesion: 0.16
Nodes (21): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues() (+13 more)

### Community 63 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.08
Nodes (74): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), ProjectCard, admittedOwners(), advanceMetadataPark(), Parked (+66 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (69): ProofComment, matchesPatchTarget(), observeMetadataPatch(), QualifyEntry, bindEditPacket(), BoundEditTrial, editPatchTarget(), EditPayload (+61 more)

### Community 66 - "recovery-ledger.ts"
Cohesion: 0.13
Nodes (19): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery() (+11 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+57 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (23): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+15 more)

### Community 69 - "app-config.ts"
Cohesion: 0.10
Nodes (31): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+23 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.06
Nodes (89): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+81 more)

### Community 71 - "daily-cto.ts"
Cohesion: 0.05
Nodes (53): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), RollupResult, harperFolder() (+45 more)

### Community 72 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (35): leadershipContext(), knowledgeEntries(), collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake() (+27 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), HoursActions, correctHours(), HoursGrant, HoursResult, matches() (+21 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (60): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), currentOutbox(), vendorReadbackConversationHistory() (+52 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+18 more)

### Community 77 - "pre-tool-vendor-readback.ts"
Cohesion: 0.07
Nodes (56): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+48 more)

### Community 78 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (119): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+111 more)

### Community 79 - "github-calls.ts"
Cohesion: 0.10
Nodes (13): bindGitHubRunner(), GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, appCredential(), serviceIdentity, AuthenticationCounters (+5 more)

### Community 80 - "indeterminate"
Cohesion: 0.10
Nodes (42): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), assertSingleRoot() (+34 more)

### Community 81 - "azure.ts"
Cohesion: 0.08
Nodes (40): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+32 more)

### Community 82 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.11
Nodes (23): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+15 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (63): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationEvidence() (+55 more)

### Community 85 - "brain/brain-maintenance.ts"
Cohesion: 0.11
Nodes (22): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+14 more)

### Community 86 - "original-git.ts"
Cohesion: 0.21
Nodes (23): Classification, fetchMissingTips(), hasCommit(), isSha(), Options, originalGit(), shallowBoundaries(), unreadable() (+15 more)

### Community 87 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.11
Nodes (34): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+26 more)

### Community 89 - "GitHubOperations"
Cohesion: 0.27
Nodes (6): GitHubOperations, validateGitHubIssue(), Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 90 - "cms-handoff/ledger.ts"
Cohesion: 0.12
Nodes (25): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+17 more)

### Community 91 - "github-workflows.ts"
Cohesion: 0.16
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 92 - "continue-ownership-read.ts"
Cohesion: 0.17
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 93 - "config.ts"
Cohesion: 0.12
Nodes (46): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), automaticIntakeWait(), reserveReplacement(), stageBudget(), confirmBrief(), classifyFeatureFailure() (+38 more)

### Community 94 - "service-health.ts"
Cohesion: 0.09
Nodes (28): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, ClaudeLoginRefusal (+20 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (86): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+78 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.06
Nodes (64): initialBacklog(), initialManualStart(), ProjectProgress, recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate() (+56 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 99 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "local-config.ts"
Cohesion: 0.14
Nodes (25): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), assertUniqueProjectKeys(), Entry, LocalBindings, localBindings() (+17 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (36): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), includeBody() (+28 more)

### Community 103 - "recovery-route.ts"
Cohesion: 0.05
Nodes (94): planningOwner(), referInvestigation(), DATA, followPolicy(), approval, binding, commit, entry (+86 more)

### Community 104 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (30): logArchiveLimit, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+22 more)

### Community 105 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (32): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate() (+24 more)

### Community 106 - "time-readback.ts"
Cohesion: 0.14
Nodes (21): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+13 more)

### Community 107 - "coordination.ts"
Cohesion: 0.05
Nodes (72): reconcileNoticeConfirmations(), automaticPickupStatus(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+64 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.24
Nodes (10): { execFileSync }, fs, issueRefs(), main(), markClosed(), openThreadLineIndexes(), parseArgs(), path (+2 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.12
Nodes (33): main(), parse(), connections(), fs, main(), path, fs, main() (+25 more)

### Community 111 - "routing.cjs"
Cohesion: 0.17
Nodes (22): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatGithubRef(), fs, githubRefText() (+14 more)

### Community 112 - "publisher-wait.ts"
Cohesion: 0.19
Nodes (12): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+4 more)

### Community 113 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (75): summary, assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), knowledgeOutbox(), DailyCTOSummary (+67 more)

### Community 114 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 115 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (29): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+21 more)

### Community 117 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (71): coveredIssueReadback(), closure(), comment(), AlertContext, coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody() (+63 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (23): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+15 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "history-budget.ts"
Cohesion: 0.19
Nodes (8): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, ClassifyInput, moveBranch(), Execute

### Community 122 - "write-boundary.ts"
Cohesion: 0.09
Nodes (38): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), bindCheckpointPublisher(), owners, bindGitHubIdentity(), bound (+30 more)

### Community 123 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): CallCounts, currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+33 more)

### Community 126 - "pr-observation-shape.ts"
Cohesion: 0.15
Nodes (23): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR, enumValue() (+15 more)

### Community 127 - "intent.ts"
Cohesion: 0.13
Nodes (24): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+16 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "jira-move.ts"
Cohesion: 0.21
Nodes (21): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), document() (+13 more)

### Community 130 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (21): describe(), diagnoseFailedCheck(), read(), Result, sameExecution(), bindFailedCheck(), positive(), qualityRunId() (+13 more)

### Community 131 - "projects.ts"
Cohesion: 0.07
Nodes (44): autoAdopts(), NOT_YET, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView (+36 more)

### Community 132 - ".emit"
Cohesion: 0.04
Nodes (97): cleanupDeliveryScratch(), deliveryIntakeBlocker(), disqualifiedPlacements, initialBacklogStatus(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+89 more)

### Community 133 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (32): captureLearning(), changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt (+24 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.14
Nodes (30): Azure, AzureRead, containedIn(), observeProductionDeploy(), alreadyPromoted(), canonicalOrganization(), covers(), hasPromotionReceiptToCheck() (+22 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (33): qualify(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+25 more)

### Community 139 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 142 - "board-preflight.ts"
Cohesion: 0.08
Nodes (63): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), hasOrdinaryLaneWrite(), protectedAlertOriginal(), deliveryAdmission(), field(), FIELDS (+55 more)

### Community 143 - "DailyCTO.tsx"
Cohesion: 0.23
Nodes (11): TeamView, Briefing(), ReviewTable(), Thread(), useTeam(), CTOReview(), goalState, DailyCTO() (+3 more)

### Community 144 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 145 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 146 - "http/commands.ts"
Cohesion: 0.09
Nodes (36): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal, retryCaseLaneReadback() (+28 more)

### Community 147 - "project-binding-blocks.ts"
Cohesion: 0.21
Nodes (18): projectListScope(), azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus (+10 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.20
Nodes (19): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+11 more)

### Community 150 - "ticket-evidence.ts"
Cohesion: 0.10
Nodes (34): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+26 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.04
Nodes (148): recoverCompletedQuota(), reviewedImplementer(), eligibleForPlanRecovery(), requireDeliveryAuthority(), assertRecoveredImplementationApproach(), acceptPlanRequest(), assertPlanIssue(), assertPlanOwner() (+140 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (61): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+53 more)

### Community 153 - "request.ts"
Cohesion: 0.09
Nodes (61): MISSING_NATIVE_LINK, observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), REBASE, rebaseArgs(), rebaseComment(), adoptionFor() (+53 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (22): remoteSlug(), walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown() (+14 more)

### Community 157 - "proof-comment.ts"
Cohesion: 0.22
Nodes (19): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+11 more)

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.24
Nodes (10): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+2 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 161 - "shared.ts"
Cohesion: 0.03
Nodes (138): draftStoppedByInvestigation(), NOT_AT_TARGET, quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+130 more)

### Community 162 - ".run"
Cohesion: 0.20
Nodes (10): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), boundCodexResult(), ClaudeStream, codexNotifyArguments() (+2 more)

### Community 163 - "quota/assignment.ts"
Cohesion: 0.11
Nodes (20): accountKey(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota(), retainQuotaRefusal() (+12 more)

### Community 164 - "time-ledger.ts"
Cohesion: 0.18
Nodes (16): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, missedSinceVerified(), readBackTime() (+8 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.05
Nodes (110): actionFacts(), displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpec(), displaySpecs, incidentId() (+102 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (24): itChatPrompt(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+16 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.12
Nodes (39): fs, main(), path, { spawnSync }, hasSymlinkComponent(), substantive(), fieldSpan(), frontmatterProblems() (+31 more)

### Community 172 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (55): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+47 more)

### Community 174 - "publish-pr.ts"
Cohesion: 0.05
Nodes (71): readQuotaCandidate(), CheckoutMismatch, candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute (+63 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.12
Nodes (37): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+29 more)

### Community 177 - "knowledge-snapshot.ts"
Cohesion: 0.05
Nodes (66): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+58 more)

### Community 178 - "production-status.ts"
Cohesion: 0.21
Nodes (16): jiraResponse(), awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), followProduction() (+8 more)

### Community 179 - "local-history.ts"
Cohesion: 0.13
Nodes (21): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+13 more)

### Community 180 - "lifecycle/contract.ts"
Cohesion: 0.14
Nodes (21): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+13 more)

### Community 181 - "office/readiness.ts"
Cohesion: 0.21
Nodes (11): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, BlockedCause (+3 more)

### Community 182 - "transport.ts"
Cohesion: 0.24
Nodes (10): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 183 - "candidate-build.ts"
Cohesion: 0.05
Nodes (49): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), assertionTitle(), requireShape() (+41 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "scoped-reads.ts"
Cohesion: 0.23
Nodes (11): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+3 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "Store"
Cohesion: 0.03
Nodes (43): ConversationRetry, reconcileConversation(), CorrectionStep, helperTelemetry(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, stopReview() (+35 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 196 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 199 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 200 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 202 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 203 - "observe-prs.ts"
Cohesion: 0.08
Nodes (40): queueMergeNotice(), pinCourierAccount(), pinCourierIdentityRefusal(), pinCourierVerifiedCommit(), botAccount(), LABEL, readBotClosure(), retirable() (+32 more)

### Community 204 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "MapView.tsx"
Cohesion: 0.03
Nodes (100): KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+92 more)

### Community 217 - "jira-stage.ts"
Cohesion: 0.06
Nodes (46): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+38 more)

### Community 218 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 225 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (26): project, [projectId, jobId, ...extra], [cmd,...rawArgs], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash (+18 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `scheduled-work.ts`, `activeEffectId`, `github-delivery.ts`, `digest`, `canonicalDigest`, `run-retrospective.ts`, `knowledge.ts`, `delivery-retry.ts`, `.save`, `sanitize`, `.getEffect`, `store/effects.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `notifications.ts`, `index.ts`, `handsOff`, `observe-github-merges.ts`, `accept-stage-result.ts`, `incidents.ts`, `failed-native-archive.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `work.ts`, `accept-retrospective.ts`, `observed.ts`, `ref_zod`, `agents.ts`, `ref_node_sqlite`, `harnessDelivers`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `authorization.ts`, `stopped-record.ts`, `holdReason`, `requireProof`, `process.ts`, `Offices`, `scheduled-captures.ts`, `read-only-stop.ts`, `outbox.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `observe-metadata-patch.ts`, `board-recovery-draft.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `recovery-ledger.ts`, `app-config.ts`, `ref_node_crypto`, `daily-cto.ts`, `goal-reviews.ts`, `hours-history.ts`, `blocker-followups.ts`, `pre-tool-vendor-readback.ts`, `hasUncertainEffects`, `indeterminate`, `azure.ts`, `interrupted-work-recovery.ts`, `investigations/ledger.ts`, `brain/brain-maintenance.ts`, `original-git.ts`, `state-parts.ts`, `GitHubOperations`, `cms-handoff/ledger.ts`, `github-workflows.ts`, `continue-ownership-read.ts`, `config.ts`, `accessibility-sources.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `pr-observation-graphql.ts`, `recovery-route.ts`, `workflow-log/capture.ts`, `pilot-delivery.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `OfficeSnapshot`, `JiraIssuePublisher`, `tracking-issue.ts`, `session-bridge.ts`, `history-budget.ts`, `write-boundary.ts`, `intent.ts`, `jira-move.ts`, `readiness/failed-check-diagnosis.ts`, `projects.ts`, `.emit`, `recover-source-scan.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `board-preflight.ts`, `it-request.ts`, `draft-provenance.ts`, `http/commands.ts`, `ticket-evidence.ts`, `decide-review.ts`, `cms-handoff/capture.ts`, `request.ts`, `proof-comment.ts`, `shared.ts`, `quota/assignment.ts`, `time-ledger.ts`, `follow-operations.ts`, `assignment-prompt.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `publish-pr.ts`, `HistoryRefusal`, `knowledge-snapshot.ts`, `production-status.ts`, `scoped-reads.ts`, `time-scope.ts`, `source-comparison-packet.ts`, `observe-prs.ts`, `jira-stage.ts`, `Ticket`, `controller-runtime.ts`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06448412698412699 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `scheduled-work.ts`, `activeEffectId`, `readiness/failed-check-diagnosis.ts`, `github-delivery.ts`, `digest`, `.emit`, `officeTime`, `run-retrospective.ts`, `delivery-retry.ts`, `board-preflight.ts`, `sanitize`, `.getEffect`, `decide-review.ts`, `draft-provenance.ts`, `retrospective-subject.ts`, `decide-review.ts`, `handsOff`, `observe-github-merges.ts`, `request.ts`, `accept-stage-result.ts`, `proof-comment.ts`, `work.ts`, `harnessDelivers`, `sign-in-unpark.ts`, `authorization.ts`, `stopped-record.ts`, `publish-pr.ts`, `holdReason`, `HistoryRefusal`, `knowledge-snapshot.ts`, `outbox.ts`, `covered-alert/observe.ts`, `scan.ts`, `marker-correction.ts`, `board-recovery-draft.ts`, `park-writes.ts`, `Store`, `goal-reviews.ts`, `observe-prs.ts`, `hasUncertainEffects`, `interrupted-work-recovery.ts`, `original-git.ts`, `remove-candidate.ts`, `controller-runtime.ts`, `workflow-log/capture.ts`, `pilot-delivery.ts`, `coordination.ts`, `OfficeSnapshot`, `tracking-issue.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11748381128584644 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `scheduled-work.ts`, `audit.ts`, `activeEffectId`, `github-delivery.ts`, `recover-source-scan.ts`, `board-preflight.ts`, `draft-provenance.ts`, `http/commands.ts`, `decide-review.ts`, `request.ts`, `owned-artifact.ts`, `accept-stage-result.ts`, `failed-native-archive.ts`, `shared.ts`, `.run`, `observed.ts`, `follow-operations.ts`, `harnessDelivers`, `authorization.ts`, `run-accounting.ts`, `holdReason`, `publish-pr.ts`, `source-scan-archive.ts`, `outbox.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `observe-metadata-patch.ts`, `release-marker-policy.ts`, `repair-session.ts`, `wiki-check.ts`, `park-writes.ts`, `trial-pr-edit.ts`, `quota-writer-attribution.ts`, `blocker-followups.ts`, `observe-prs.ts`, `pre-tool-vendor-readback.ts`, `hasUncertainEffects`, `cms-handoff/ledger.ts`, `continue-ownership-read.ts`, `accessibility-sources.ts`, `controller-runtime.ts`, `intent.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.04772583520211604 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05699820349501878 - nodes in this community are weakly interconnected._