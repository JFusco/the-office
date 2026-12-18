# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2058 files · ~940,555 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11511 nodes · 54385 edges · 218 communities (210 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1642 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `849d4820`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- scheduled-work.ts
- Role
- project-graphql.ts
- officeTime
- github-delivery.ts
- digest
- store/effects.ts
- scan.ts
- index.tsx
- run-retrospective.ts
- worker-runtime.ts
- delivery-retry.ts
- ref_node_path
- jiraBinding
- cx
- deploy-command.ts
- conversations/conversations.ts
- engine.ts
- decide-review.ts
- accessibility-sources.ts
- retrospective-subject.ts
- repair-activation.ts
- owned-artifact.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- failed-native-archive.ts
- accept-stage-result.ts
- incidents.ts
- action-facts.ts
- judge-resumes.ts
- file-lesson-issue.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- follow-office.ts
- agents.ts
- ref_node_sqlite
- TicketJob
- ticket-stage-runner.ts
- Ticket
- snapshot-stores.ts
- sanitize
- stopped-record.ts
- ref_node_util
- requireProof
- process.ts
- constellation-runtime.ts
- command-registry.ts
- config.ts
- SourceScanArchive
- read-only-stop.ts
- identity-runtime.ts
- pr-observation-graphql.ts
- outbox.ts
- covered-alert/observe.ts
- private-draft.ts
- marker-correction.ts
- observe-metadata-patch.ts
- repair-session.ts
- link-draft-issue.ts
- windowFor
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- work.ts
- OfficeScene.tsx
- quota-writer-attribution.ts
- display-check.ts
- features.ts
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- qa/assignment.ts
- pre-tool-vendor-proof.ts
- currentAssignment
- admit-improvement.ts
- indeterminate
- OfficeProject
- MaintenanceRun
- spawn-command.ts
- investigations/ledger.ts
- run.ts
- original-git.ts
- control-store.ts
- call-scope.ts
- shared.ts
- audit.ts
- provider-observation.ts
- continue-ownership-read.ts
- .transaction
- service-health.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- remove-candidate.ts
- cost-ledger.ts
- Outbox.tsx
- recorded-gh-command.ts
- githubIdentity
- pr-observation-graphql.ts
- investigation/wake.ts
- readBoundedBytesNoFollowSync
- delivery-preflight.ts
- time-readback.ts
- coordination.ts
- refresh-issue-state.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- projectPolicy
- OfficeSnapshot
- jira-azure/issue-publication.ts
- pnpm-age-violation.ts
- audit-plan-candidates.cjs
- effect.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- history-budget.ts
- write-boundary.ts
- reader-attempts.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- authorization.ts
- copy.ts
- transport.ts
- experience.ts
- resume-after-sign-in.ts
- projects.ts
- assignment-poll.ts
- captureLearning
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- useLiveTiming.ts
- archive-plan.cjs
- return-to-pickup.ts
- .getEffect
- Goals.tsx
- it-request.ts
- draft-provenance.ts
- .emit
- candidate-sandbox.ts
- preferences-store.ts
- TelemetryPanel.tsx
- CommandFailure
- decide-review.ts
- cms-handoff/capture.ts
- request.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- Coordinator
- reuse-quality.mjs
- claude-session-inventory.ts
- record-push.ts
- StageResult
- repair-session-receipt.ts
- routing.ts
- unsent-time.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- accept-retrospective.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- resolve-recipient.ts
- run-accounting.ts
- initiative/candidate.ts
- repair-tip.ts
- HistoryRefusal
- knowledge/routes.ts
- source-scan-archive.ts
- local-history.ts
- lifecycle/contract.ts
- plan-handoff.ts
- original-cache.ts
- redact-evidence.ts
- telemetry/report.ts
- validate_pr_body.cjs
- applyCorrection
- time-scope.ts
- release-marker-policy.ts
- dates.cjs
- detail-html.cjs
- wiki-observation.ts
- recover-source-scan.ts
- serve-graph.cjs
- scheduler.ts
- DeploymentFence
- recover-read-only.ts
- validate_wiki_pr_body.cjs
- project-settings-summary.ts
- SessionBridge
- continue-access-only-plan.ts
- salvage-worktree.ts
- unit-test-scope.mjs
- owner-merged-stopped.ts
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
- TeamMessage
- transition-readback.ts
- server/cli.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 805 edges
2. `TicketJob` - 445 edges
3. `digest()` - 381 edges
4. `command()` - 246 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 173 edges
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

## Communities (218 total, 8 thin omitted)

### Community 0 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (41): conversationResolved(), stoppedDeliveryTitle(), deliverySlot(), verifiedCloseoutCleanupRequest(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), itRecoveryRequest() (+33 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+29 more)

### Community 2 - "project-graphql.ts"
Cohesion: 0.06
Nodes (82): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+74 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (116): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+108 more)

### Community 4 - "github-delivery.ts"
Cohesion: 0.03
Nodes (147): BasePreflightBoardRetry, readBoundRecovery(), scratchInstructions(), findingsBlock(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+139 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (155): retryRead(), runHarnessStage(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId() (+147 more)

### Community 6 - "store/effects.ts"
Cohesion: 0.07
Nodes (49): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+41 more)

### Community 7 - "scan.ts"
Cohesion: 0.06
Nodes (80): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, jobTimes() (+72 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (108): TeamView, lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+100 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (97): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), recordLearningOpportunity(), baselined() (+89 more)

### Community 10 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (94): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentQuery(), relevantNote(), tokens(), assignmentSubject(), dispatchExposure() (+86 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (54): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+46 more)

### Community 12 - "ref_node_path"
Cohesion: 0.04
Nodes (84): file, folder, logs, root, qualify(), Fetch, NpmPublication, statementSchema (+76 more)

### Community 13 - "jiraBinding"
Cohesion: 0.09
Nodes (64): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+56 more)

### Community 14 - "cx"
Cohesion: 0.05
Nodes (77): ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, activity, modes, TeamSettings(), TrialSummary() (+69 more)

### Community 15 - "deploy-command.ts"
Cohesion: 0.09
Nodes (54): checkRepairTarget(), readControllerPin(), writeControllerPin(), CONTROLLER_RUNTIME, ControllerStartCheck, controllerStartFailure(), START_CHECK_TIMEOUT_MS, controllerOf() (+46 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (63): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+55 more)

### Community 17 - "engine.ts"
Cohesion: 0.08
Nodes (17): noQuotaHold, ResumeProject, AzureMonitor, enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail() (+9 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (97): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), JiraQueueProgress (+89 more)

### Community 19 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (71): defaultPickupStatus(), PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), firstLane(), instruction() (+63 more)

### Community 20 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (52): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+44 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (82): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+74 more)

### Community 22 - "owned-artifact.ts"
Cohesion: 0.15
Nodes (20): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), ghLogCacheEvidence(), acceptedCheckpointResult(), unassigned(), BoundedBytes (+12 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (68): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+60 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (99): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+91 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (44): dailyCheckpointRoute(), Project, projectById(), readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent (+36 more)

### Community 27 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (106): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+98 more)

### Community 28 - "incidents.ts"
Cohesion: 0.04
Nodes (95): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, citationFault(), dismissalLapse(), invalidateDismissals() (+87 more)

### Community 29 - "action-facts.ts"
Cohesion: 0.07
Nodes (44): ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown, harperReviewed() (+36 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.09
Nodes (38): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+30 more)

### Community 31 - "file-lesson-issue.ts"
Cohesion: 0.09
Nodes (50): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+42 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (53): INVENTORY_FILE, approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+45 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (70): [id, job, ...extra], project, fenceTokenDigest(), file, project, root, projectData(), ActiveRelease (+62 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (102): quotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard(), quotaReplayBlocker() (+94 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.05
Nodes (52): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), learningMetrics(), learningSignals() (+44 more)

### Community 36 - "observed.ts"
Cohesion: 0.06
Nodes (81): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), chatRecords(), confirmedBy(), coverageGuidance() (+73 more)

### Community 37 - "follow-office.ts"
Cohesion: 0.06
Nodes (52): ActionFact, ActionFactSchema, isDisplayRecovery(), verifiedDisplayOutcome(), recoveryBreakdown(), admittedId(), checkIncidents(), incident (+44 more)

### Community 38 - "agents.ts"
Cohesion: 0.04
Nodes (60): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, canFileGithubIssue() (+52 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (66): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload (+58 more)

### Community 40 - "TicketJob"
Cohesion: 0.04
Nodes (97): readQuotaCandidate(), CheckoutMismatch, removeAdoptedClone(), recoverSuccessorPublication(), assertDeliveryMayMutate(), withHarnessWork(), harnessDelivers(), Check (+89 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (69): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+61 more)

### Community 42 - "Ticket"
Cohesion: 0.06
Nodes (62): waitingStep(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, movedHeadNote(), jiraReadbackPrompt(), plainResume() (+54 more)

### Community 43 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 44 - "sanitize"
Cohesion: 0.12
Nodes (37): changeTeam(), id, patch, revision, text, acceptTurn(), Answer, assessor() (+29 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (66): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+58 more)

### Community 46 - "ref_node_util"
Cohesion: 0.03
Nodes (230): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+222 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (74): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+66 more)

### Community 48 - "process.ts"
Cohesion: 0.05
Nodes (87): boundGitHubRunner(), credentialOptions(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory (+79 more)

### Community 49 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 50 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 51 - "config.ts"
Cohesion: 0.10
Nodes (63): automaticPickupStatus(), createFeature(), approvedDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled() (+55 more)

### Community 52 - "SourceScanArchive"
Cohesion: 0.17
Nodes (9): recoverSourceScan(), CaptureRecipient, ArchiveBinding, ScanOrigin, assertCurrentSourceAcceptance(), buildSourcePacket(), prepareSourceEvidence(), ExpiredSourceArchive (+1 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (34): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+26 more)

### Community 54 - "identity-runtime.ts"
Cohesion: 0.08
Nodes (34): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+26 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "outbox.ts"
Cohesion: 0.10
Nodes (30): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+22 more)

### Community 57 - "covered-alert/observe.ts"
Cohesion: 0.12
Nodes (37): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), landedFix(), observeCoveredAlert(), observeOriginal() (+29 more)

### Community 58 - "private-draft.ts"
Cohesion: 0.14
Nodes (34): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), CaptureRequest, captureRequest(), planningContext(), privateDraftEnabled() (+26 more)

### Community 59 - "marker-correction.ts"
Cohesion: 0.09
Nodes (38): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, attachCheckout() (+30 more)

### Community 60 - "observe-metadata-patch.ts"
Cohesion: 0.19
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+11 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (39): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession(), RepairSessionInput (+31 more)

### Community 62 - "link-draft-issue.ts"
Cohesion: 0.13
Nodes (28): cardStatusFrom(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult(), receipt(), BoardRecoveryConflict (+20 more)

### Community 63 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (79): effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+71 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (87): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), PIN_COURIER_PR_QUERY, QualifyEntry (+79 more)

### Community 66 - "work.ts"
Cohesion: 0.07
Nodes (38): replacedReadback(), retryableMarkerStop(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), effectiveCause(), REPLACED, ITContext (+30 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "quota-writer-attribution.ts"
Cohesion: 0.14
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 69 - "display-check.ts"
Cohesion: 0.08
Nodes (34): DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT, DISPLAY_REVERSED, DISPLAY_STAGE, DISPLAY_SUBJECT (+26 more)

### Community 70 - "features.ts"
Cohesion: 0.06
Nodes (60): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+52 more)

### Community 71 - "offices.ts"
Cohesion: 0.04
Nodes (63): reconcileConversation(), QuestionNotifications, connectInitiative(), leadershipContext(), expireLessons(), expiring(), graduateLessons(), graduating() (+55 more)

### Community 72 - "command.ts"
Cohesion: 0.10
Nodes (41): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Drive, recoveryStatus(), AgentPaths (+33 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (39): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+31 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (55): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+47 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 77 - "pre-tool-vendor-proof.ts"
Cohesion: 0.11
Nodes (32): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+24 more)

### Community 78 - "currentAssignment"
Cohesion: 0.04
Nodes (120): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+112 more)

### Community 79 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (29): initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), completedRepairCoverage() (+21 more)

### Community 80 - "indeterminate"
Cohesion: 0.11
Nodes (35): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+27 more)

### Community 81 - "OfficeProject"
Cohesion: 0.10
Nodes (34): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR (+26 more)

### Community 82 - "MaintenanceRun"
Cohesion: 0.08
Nodes (47): CheckpointEligibility, vendorRetrospective(), Outcome, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold() (+39 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.13
Nodes (21): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS (+13 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (33): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+25 more)

### Community 85 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 86 - "original-git.ts"
Cohesion: 0.17
Nodes (28): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, hasCommit(), isSha(), Options (+20 more)

### Community 87 - "control-store.ts"
Cohesion: 0.06
Nodes (31): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.04
Nodes (72): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boardReadFailure(), add(), addSource(), busiest() (+64 more)

### Community 89 - "shared.ts"
Cohesion: 0.04
Nodes (67): ConversationRetry, NOT_AT_TARGET, readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), readBackSavedDraftUpdates(), closure(), comment() (+59 more)

### Community 90 - "audit.ts"
Cohesion: 0.12
Nodes (30): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+22 more)

### Community 91 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 92 - "continue-ownership-read.ts"
Cohesion: 0.15
Nodes (20): OwnershipRead, continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource() (+12 more)

### Community 93 - ".transaction"
Cohesion: 0.10
Nodes (45): featureItemComplete(), reconcileFeatureCompletion(), document(), featureRoot(), manifestFromPlan(), readEvidence(), automaticIntakeWait(), helperTelemetry() (+37 more)

### Community 94 - "service-health.ts"
Cohesion: 0.12
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, ProviderStatusChecks, activeGitHubAccount() (+13 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (70): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource() (+62 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "remove-candidate.ts"
Cohesion: 0.07
Nodes (56): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+48 more)

### Community 98 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (26): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+18 more)

### Community 99 - "Outbox.tsx"
Cohesion: 0.07
Nodes (39): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+31 more)

### Community 100 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 101 - "githubIdentity"
Cohesion: 0.27
Nodes (12): githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+4 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), failPRInventory() (+43 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (75): PlanningOwner, planningOwner(), referInvestigation(), caseContext(), turnHistory(), investigationOwner, investigationStage, isInvestigationClaim() (+67 more)

### Community 104 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (40): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+32 more)

### Community 105 - "delivery-preflight.ts"
Cohesion: 0.35
Nodes (12): currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff(), sameBinding() (+4 more)

### Community 106 - "time-readback.ts"
Cohesion: 0.16
Nodes (16): Attempt, JiraAttempt, JiraWorklogExpected, Ledger, Read, dueReadback(), missedSinceVerified(), Readback (+8 more)

### Community 107 - "coordination.ts"
Cohesion: 0.07
Nodes (66): channelNoticeAuthorized(), clamp(), LIMITS, MergedPR, plainSlackText(), section(), shippedSummary(), MergeNotifications (+58 more)

### Community 108 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (20): atomicWrite(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery() (+12 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "projectPolicy"
Cohesion: 0.09
Nodes (34): file, run, runs, safeComparison(), sha, time, verifySuccessorRun(), publisherReviewEvidence() (+26 more)

### Community 113 - "OfficeSnapshot"
Cohesion: 0.11
Nodes (28): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), DailyCTOSummary, FeatureWorkspaceProps, deskBlockerSummary() (+20 more)

### Community 114 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (12): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+4 more)

### Community 115 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "effect.ts"
Cohesion: 0.05
Nodes (97): recheckBasePreflight(), cardStatus(), projectCards(), projectGraphql(), setCardStatus(), statusField(), coveredSubjects(), HarnessEffect (+89 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.12
Nodes (28): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "history-budget.ts"
Cohesion: 0.12
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.12
Nodes (27): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+19 more)

### Community 123 - "reader-attempts.ts"
Cohesion: 0.12
Nodes (23): DiscoverySchema, FreshDiscoverySchema, FreshPlanSchema, FreshQuestionSchema, HarnessCommand, identity, ManifestSchema, PlanSchema (+15 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (47): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome (+39 more)

### Community 126 - "authorization.ts"
Cohesion: 0.20
Nodes (20): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), gitRead(), verifiedReferences(), narrowScope(), safePath() (+12 more)

### Community 127 - "copy.ts"
Cohesion: 0.12
Nodes (23): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+15 more)

### Community 128 - "transport.ts"
Cohesion: 0.09
Nodes (26): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+18 more)

### Community 129 - "experience.ts"
Cohesion: 0.19
Nodes (22): directions, meetingBrief(), contradictedAssignments(), experiencePreview(), recall(), reconcileExperience(), specialties(), harperContext() (+14 more)

### Community 130 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 131 - "projects.ts"
Cohesion: 0.06
Nodes (57): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+49 more)

### Community 132 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (71): currentOutbox(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+63 more)

### Community 133 - "captureLearning"
Cohesion: 0.18
Nodes (18): captureLearning(), actions, advanceRecovery(), Commit, RecoveryActions, planningHold(), Route, teachPlanning() (+10 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.16
Nodes (19): Bound, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone() (+11 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (62): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+54 more)

### Community 139 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+16 more)

### Community 141 - "return-to-pickup.ts"
Cohesion: 0.18
Nodes (18): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+10 more)

### Community 142 - ".getEffect"
Cohesion: 0.10
Nodes (46): unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal() (+38 more)

### Community 143 - "Goals.tsx"
Cohesion: 0.11
Nodes (27): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+19 more)

### Community 144 - "it-request.ts"
Cohesion: 0.17
Nodes (34): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+26 more)

### Community 145 - "draft-provenance.ts"
Cohesion: 0.21
Nodes (17): maintenanceVerifiedDraft(), returnDraftToPromotion(), DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash() (+9 more)

### Community 146 - ".emit"
Cohesion: 0.06
Nodes (47): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput() (+39 more)

### Community 147 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 150 - "CommandFailure"
Cohesion: 0.07
Nodes (46): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+38 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.05
Nodes (114): reviewedImplementer(), RefusalPickupParkFailure, admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach() (+106 more)

### Community 152 - "cms-handoff/capture.ts"
Cohesion: 0.04
Nodes (88): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+80 more)

### Community 153 - "request.ts"
Cohesion: 0.06
Nodes (83): accountedWrite(), publishedHead(), sha(), commentId(), CommentIntent, conversation(), exact(), findProofComment() (+75 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.16
Nodes (21): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+13 more)

### Community 157 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 158 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 161 - "StageResult"
Cohesion: 0.11
Nodes (25): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+17 more)

### Community 162 - "repair-session-receipt.ts"
Cohesion: 0.10
Nodes (24): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS (+16 more)

### Community 163 - "routing.ts"
Cohesion: 0.11
Nodes (16): accountKey(), Subscription, QuotaAssignment, QuotaObservations, attachments, classifyRefusal(), confirmedRefusal(), loginRoute() (+8 more)

### Community 164 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (126): actionFacts(), displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpec(), digest(), fingerprint() (+118 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "accept-retrospective.ts"
Cohesion: 0.18
Nodes (19): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+11 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (31): fs, main(), path, { spawnSync }, slugify(), substantive(), fieldSpan(), frontmatterProblems() (+23 more)

### Community 172 - "resolve-recipient.ts"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES (+45 more)

### Community 174 - "initiative/candidate.ts"
Cohesion: 0.21
Nodes (17): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies(), major() (+9 more)

### Community 175 - "repair-tip.ts"
Cohesion: 0.20
Nodes (18): AS_COMMITTED, Execute, FloorReading, message(), readReleaseFloor(), RELEASE_FLOOR, repairHistory(), check() (+10 more)

### Community 176 - "HistoryRefusal"
Cohesion: 0.13
Nodes (33): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+25 more)

### Community 177 - "knowledge/routes.ts"
Cohesion: 0.08
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, common, problems, products, vocabulary (+20 more)

### Community 178 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (18): captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+10 more)

### Community 179 - "local-history.ts"
Cohesion: 0.24
Nodes (12): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), inheritedOverrides, inspectionEnv, inspectionOverrides() (+4 more)

### Community 180 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 181 - "plan-handoff.ts"
Cohesion: 0.14
Nodes (34): assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs(), planBinding(), planningCandidate(), planWorker(), readPlanBinding() (+26 more)

### Community 182 - "original-cache.ts"
Cohesion: 0.24
Nodes (10): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries() (+2 more)

### Community 183 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "applyCorrection"
Cohesion: 0.30
Nodes (12): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), applyCorrection() (+4 more)

### Community 187 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 188 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 189 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "wiki-observation.ts"
Cohesion: 0.10
Nodes (31): LessonBrainAudit, LessonBrainOverlap, recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation(), WorkerKnowledgeResult, wikiRepair (+23 more)

### Community 192 - "recover-source-scan.ts"
Cohesion: 0.17
Nodes (15): changed, Result, sourceScanBusy(), timeout, waiting, digest(), manifest, Owner (+7 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "scheduler.ts"
Cohesion: 0.10
Nodes (17): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+9 more)

### Community 195 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 196 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "project-settings-summary.ts"
Cohesion: 0.31
Nodes (8): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, projectSettingsSummary(), resolveProjectPolicy(), OfficeConfigProjectSettings

### Community 200 - "continue-access-only-plan.ts"
Cohesion: 0.44
Nodes (7): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists(), SKILLS

### Community 201 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 202 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 203 - "owner-merged-stopped.ts"
Cohesion: 0.11
Nodes (30): namedRepairIds(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), closeableIssue(), effectsSettled(), eligible(), ownerMerged() (+22 more)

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
Cohesion: 0.05
Nodes (70): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+62 more)

### Community 217 - "TeamMessage"
Cohesion: 0.05
Nodes (54): finishLegacyItReadback(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+46 more)

### Community 218 - "transition-readback.ts"
Cohesion: 0.09
Nodes (40): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+32 more)

### Community 225 - "server/cli.ts"
Cohesion: 0.16
Nodes (8): [cmd,...rawArgs], AppTrialCommandIO, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `scheduled-work.ts`, `project-graphql.ts`, `github-delivery.ts`, `digest`, `store/effects.ts`, `scan.ts`, `run-retrospective.ts`, `worker-runtime.ts`, `delivery-retry.ts`, `jiraBinding`, `conversations/conversations.ts`, `engine.ts`, `accessibility-sources.ts`, `retrospective-subject.ts`, `repair-activation.ts`, `owned-artifact.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `failed-native-archive.ts`, `accept-stage-result.ts`, `incidents.ts`, `action-facts.ts`, `judge-resumes.ts`, `file-lesson-issue.ts`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `agents.ts`, `ref_node_sqlite`, `TicketJob`, `ticket-stage-runner.ts`, `Ticket`, `sanitize`, `stopped-record.ts`, `ref_node_util`, `requireProof`, `process.ts`, `config.ts`, `read-only-stop.ts`, `identity-runtime.ts`, `outbox.ts`, `covered-alert/observe.ts`, `private-draft.ts`, `marker-correction.ts`, `observe-metadata-patch.ts`, `link-draft-issue.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `work.ts`, `features.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `pre-tool-vendor-proof.ts`, `currentAssignment`, `admit-improvement.ts`, `indeterminate`, `OfficeProject`, `MaintenanceRun`, `investigations/ledger.ts`, `run.ts`, `original-git.ts`, `control-store.ts`, `audit.ts`, `provider-observation.ts`, `continue-ownership-read.ts`, `.transaction`, `source-review-evidence.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `githubIdentity`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `readBoundedBytesNoFollowSync`, `delivery-preflight.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `projectPolicy`, `OfficeSnapshot`, `jira-azure/issue-publication.ts`, `effect.ts`, `session-bridge.ts`, `write-boundary.ts`, `reader-attempts.ts`, `authorization.ts`, `copy.ts`, `experience.ts`, `resume-after-sign-in.ts`, `assignment-poll.ts`, `captureLearning`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `return-to-pickup.ts`, `.getEffect`, `it-request.ts`, `draft-provenance.ts`, `.emit`, `CommandFailure`, `decide-review.ts`, `cms-handoff/capture.ts`, `request.ts`, `record-push.ts`, `StageResult`, `routing.ts`, `unsent-time.ts`, `follow-operations.ts`, `accept-retrospective.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `initiative/candidate.ts`, `HistoryRefusal`, `knowledge/routes.ts`, `plan-handoff.ts`, `time-scope.ts`, `wiki-observation.ts`, `recover-source-scan.ts`, `scheduler.ts`, `recover-read-only.ts`, `SessionBridge`, `continue-access-only-plan.ts`, `owner-merged-stopped.ts`, `TeamMessage`, `transition-readback.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `scheduled-work.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `scheduled-work.ts`, `project-graphql.ts`, `officeTime`, `github-delivery.ts`, `digest`, `assignment-poll.ts`, `scan.ts`, `run-retrospective.ts`, `delivery-retry.ts`, `ref_node_path`, `return-to-pickup.ts`, `.getEffect`, `cx`, `conversations/conversations.ts`, `draft-provenance.ts`, `decide-review.ts`, `retrospective-subject.ts`, `owned-artifact.ts`, `decide-review.ts`, `linked-pickup.ts`, `request.ts`, `observe-github-merges.ts`, `accept-stage-result.ts`, `record-push.ts`, `StageResult`, `resume-arrivals.ts`, `routing.ts`, `ref_node_sqlite`, `stopped-record.ts`, `initiative/candidate.ts`, `ref_node_util`, `HistoryRefusal`, `knowledge/routes.ts`, `config.ts`, `plan-handoff.ts`, `outbox.ts`, `covered-alert/observe.ts`, `marker-correction.ts`, `link-draft-issue.ts`, `metadata-recheck-cards.ts`, `scheduler.ts`, `work.ts`, `owner-merged-stopped.ts`, `currentAssignment`, `MaintenanceRun`, `original-git.ts`, `call-scope.ts`, `shared.ts`, `audit.ts`, `TeamMessage`, `remove-candidate.ts`, `readBoundedBytesNoFollowSync`, `coordination.ts`, `projectPolicy`, `OfficeSnapshot`, `effect.ts`, `recovery-read-scope.ts`, `authorization.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.1178743961352657 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `project-graphql.ts`, `github-delivery.ts`, `digest`, `assignment-poll.ts`, `store/effects.ts`, `maintenance/maintenance.ts`, `worker-runtime.ts`, `ref_node_path`, `jiraBinding`, `deploy-command.ts`, `engine.ts`, `.emit`, `accessibility-sources.ts`, `candidate-sandbox.ts`, `CommandFailure`, `index.ts`, `cms-handoff/capture.ts`, `request.ts`, `failed-native-archive.ts`, `action-facts.ts`, `file-lesson-issue.ts`, `record-push.ts`, `deploy.ts`, `StageResult`, `observed.ts`, `follow-operations.ts`, `agents.ts`, `ref_node_sqlite`, `TicketJob`, `ticket-stage-runner.ts`, `Ticket`, `poll-timings.ts`, `initiative/candidate.ts`, `ref_node_util`, `requireProof`, `knowledge/routes.ts`, `source-scan-archive.ts`, `config.ts`, `repair-tip.ts`, `command-registry.ts`, `identity-runtime.ts`, `marker-correction.ts`, `repair-session.ts`, `link-draft-issue.ts`, `wiki-observation.ts`, `recover-source-scan.ts`, `features.ts`, `offices.ts`, `continue-access-only-plan.ts`, `salvage-worktree.ts`, `hours-history.ts`, `SessionBridge`, `pre-tool-vendor-proof.ts`, `admit-improvement.ts`, `OfficeProject`, `MaintenanceRun`, `original-git.ts`, `shared.ts`, `transition-readback.ts`, `provider-observation.ts`, `continue-ownership-read.ts`, `.transaction`, `service-health.ts`, `source-review-evidence.ts`, `remove-candidate.ts`, `cost-ledger.ts`, `investigation/wake.ts`, `time-readback.ts`, `coordination.ts`, `jira-time.ts`, `projectPolicy`, `jira-azure/issue-publication.ts`, `effect.ts`, `session-bridge.ts`, `authorization.ts`, `copy.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `project-graphql.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.060717009916094584 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0629082774049217 - nodes in this community are weakly interconnected._