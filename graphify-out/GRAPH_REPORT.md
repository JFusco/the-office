# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1934 files · ~875,933 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10794 nodes · 50407 edges · 210 communities (199 shown, 11 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1540 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2e266f4a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- currentAssignment
- holdReason
- github-delivery.ts
- TicketJob
- decide-review.ts
- digest
- redact-evidence.ts
- statusField
- index.tsx
- board-preflight.ts
- run-retrospective.ts
- park-writes.ts
- deploy.ts
- workKey
- App.tsx
- accept-retrospective.ts
- offices.ts
- observed.ts
- decide-review.ts
- project-graphql.ts
- LiveSession
- write-boundary.ts
- features/workflow.ts
- follow-operations.ts
- linked-pickup.ts
- sanitize
- knowledge.ts
- coordination-pump.ts
- EffectIntent
- marker-correction.ts
- accept-stage-result.ts
- admit-improvement.ts
- read-inventory.ts
- ref_zod
- ref_node_sqlite
- assignment-poll.ts
- lesson-selection.ts
- projects.ts
- source-review-evidence.ts
- ref_node_sqlite
- agents.ts
- Ticket
- closeout-supervision-proof.ts
- investigations/ledger.ts
- goal-reporting.ts
- subjectKey
- security.ts
- requireProof
- retire-backlogged.ts
- wait-idle.ts
- stage-result-schema.ts
- enrollment-gate.ts
- stopped-record.ts
- TelemetryPanel.tsx
- OfficeProject
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- run-retrospective.ts
- Library.tsx
- repair-session.ts
- process.ts
- cms-handoff/capture.ts
- tracking-issue.ts
- ref_node_crypto
- worker-runtime.ts
- OfficeScene.tsx
- QuotaGovernor
- audit.ts
- http/commands.ts
- readiness/failed-check-diagnosis.ts
- readBoundedBytesNoFollowSync
- hours-history.ts
- blocker-followups.ts
- publish-pr.ts
- CommandFailure
- metered-runner.ts
- server/cli.ts
- TicketJob
- original-git.ts
- admit-improvement.ts
- run-accounting.ts
- candidate-workspace.ts
- incidents.ts
- delivery-retry.ts
- engine.ts
- pre-tool-vendor-readback.ts
- transport.ts
- features.ts
- source-review-evidence.ts
- outbox.ts
- Store
- MaintenanceRun
- shared.ts
- source-scan-archive.ts
- time-readback.ts
- projectPolicy
- file-lesson-issue.ts
- classify-marked-commits.ts
- project-bindings.ts
- .getEffect
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- turn.ts
- copy.ts
- poll-timings.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- Goals.tsx
- ref_node_child_process
- audit-plan-candidates.cjs
- brain-maintenance.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- github-workflows.ts
- bare-value.ts
- publish-refresh.cjs
- judge-resumes.ts
- repoRoot
- enrollment-gate.ts
- provider-evidence.ts
- request.ts
- restart-writer.ts
- automation-merge.ts
- useLiveTiming.ts
- store.ts
- time-ledger.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- destination.ts
- archive-plan.cjs
- return-to-pickup.ts
- notifications.ts
- source-review-boundary.ts
- failed-native-files.ts
- GitHubOperations
- it-specialist.ts
- useOfficePreferences.ts
- spawn-command.ts
- covered-alert/observe.ts
- QuestionStepper.tsx
- pr-conversation-comment.ts
- bareSpans
- session-scope.ts
- accessibility-sources.ts
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- bot-redo/ledger.ts
- source-comparison-packet.ts
- pnpm-age-violation.ts
- ref_node_sqlite
- owned-artifact.ts
- plans.cjs
- pre-tool-command-inventory.ts
- excerpts.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- classify-marked-commits.ts
- release-marker-policy.ts
- ref_node_path
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- WorkerRuntime
- wiki-check.ts
- dates.cjs
- OfficeConfigView.tsx
- retrospective-subject.ts
- metadata-park-words.ts
- call-ledger.ts
- LessonReviewState.tsx
- retire-bot-closed-pr.ts
- serve-graph.cjs
- DeploymentFence
- detail-html.cjs
- validate_pr_body.cjs
- compare-handoffs.ts
- pre-push-boundary.ts
- deploy-command.ts
- claude-session-inventory.ts
- reuse-quality.mjs
- call-scope.ts
- connectWith
- serve-graph.cjs
- SoundPlayer
- unit-test-scope.mjs
- quota-writer-attribution.ts
- restoreInPlace
- JiraWorklogTransport
- session-snapshot-cleanup.ts
- document.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- ref_node_child_process

## God Nodes (most connected - your core abstractions)
1. `Store` - 752 edges
2. `TicketJob` - 414 edges
3. `digest()` - 332 edges
4. `command()` - 233 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 195 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 2-file cycle: `server/workers/claude-session-inventory.ts -> server/workers/session-bridge.ts -> server/workers/claude-session-inventory.ts`
- 2-file cycle: `server/conversations/notifications.ts -> server/conversations/slack.ts -> server/conversations/notifications.ts`
- 2-file cycle: `src/contracts/people.ts -> src/shared.ts -> src/contracts/people.ts`
- 2-file cycle: `src/contracts/timing.ts -> src/shared.ts -> src/contracts/timing.ts`
- 2-file cycle: `src/contracts/work.ts -> src/shared.ts -> src/contracts/work.ts`
- 2-file cycle: `server/workers/process.ts -> server/workers/spawn-command.ts -> server/workers/process.ts`

## Communities (210 total, 11 thin omitted)

### Community 0 - "currentAssignment"
Cohesion: 0.05
Nodes (80): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), enterBoundRetry() (+72 more)

### Community 1 - "holdReason"
Cohesion: 0.03
Nodes (227): PrerequisitesSchema, closeoutReceipt(), verifyOriginalLead(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+219 more)

### Community 2 - "github-delivery.ts"
Cohesion: 0.04
Nodes (102): BasePreflightBoardRetry, writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+94 more)

### Community 3 - "TicketJob"
Cohesion: 0.07
Nodes (110): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+102 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (112): DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, assertRecoveredImplementationApproach(), recordJobApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput (+104 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (128): runHarnessStage(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), assertMetadataRecheckCardsCurrent(), recoverMetadataPark() (+120 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.16
Nodes (14): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+6 more)

### Community 7 - "statusField"
Cohesion: 0.09
Nodes (49): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), laneWrite(), Lane (+41 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (109): FeatureRound, KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), authors, FeatureConversation() (+101 more)

### Community 9 - "board-preflight.ts"
Cohesion: 0.10
Nodes (56): hasOrdinaryLaneWrite(), laneEffectKey(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding() (+48 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (93): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+85 more)

### Community 11 - "park-writes.ts"
Cohesion: 0.09
Nodes (72): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+64 more)

### Community 12 - "deploy.ts"
Cohesion: 0.05
Nodes (107): Body, DeploymentFenceState, fenceTokenDigest(), file, project, root, projectData(), readActiveRelease() (+99 more)

### Community 13 - "workKey"
Cohesion: 0.09
Nodes (36): observePrerequisites(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+28 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (69): TeamView, createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents (+61 more)

### Community 15 - "accept-retrospective.ts"
Cohesion: 0.05
Nodes (59): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+51 more)

### Community 16 - "offices.ts"
Cohesion: 0.06
Nodes (22): QuestionNotifications, bindGitHubRunner(), GitHubCalls, LANES, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror() (+14 more)

### Community 17 - "observed.ts"
Cohesion: 0.06
Nodes (78): positiveProviderId(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+70 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (89): writerOutbox(), packageAgeDetail(), withoutPackageAgeDetail(), WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+81 more)

### Community 19 - "project-graphql.ts"
Cohesion: 0.10
Nodes (50): resumeBasePreflightBoard(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation, moveCardOnce(), originalBoardWrite(), settleOriginalBoard(), CARD_STATUS_QUERY (+42 more)

### Community 20 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 21 - "write-boundary.ts"
Cohesion: 0.03
Nodes (190): CommentReceipt, Write, ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource (+182 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.06
Nodes (74): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+66 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.04
Nodes (90): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+82 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (113): refreshBacklogPromotionOutbox(), handsOff(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+105 more)

### Community 25 - "sanitize"
Cohesion: 0.14
Nodes (28): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), gitRead(), reviewed, narrowScope(), safePath() (+20 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.08
Nodes (49): assignmentQuery(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+41 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (51): MergeNotifications, reconcileNoticeConfirmations(), pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence() (+43 more)

### Community 28 - "EffectIntent"
Cohesion: 0.05
Nodes (54): FeaturePublisher, PublicationReceipt, publishFeature(), reserveIdentity(), Assign, Board, Content, GitHubIssuePublisher (+46 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.08
Nodes (66): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+58 more)

### Community 30 - "accept-stage-result.ts"
Cohesion: 0.08
Nodes (46): currentBoundWorker(), AlertContext, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), assertRefusalInputs() (+38 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (33): proposalIssue(), fileLessonIssue(), find(), fresh(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker() (+25 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+46 more)

### Community 33 - "ref_zod"
Cohesion: 0.08
Nodes (39): hasReaderRecoveryEvidence(), harperReviewed(), maintenanceAction(), BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+31 more)

### Community 34 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (99): coveredAuthority(), deliveryAdmission(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), live() (+91 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (77): assertConversationReadback(), currentOutbox(), pump(), BACKLOG_PROMOTION, promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery() (+69 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (44): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+36 more)

### Community 37 - "projects.ts"
Cohesion: 0.05
Nodes (72): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped() (+64 more)

### Community 38 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (71): disqualifiedPlacements, initialBacklogStatus(), baseline, BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines() (+63 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (68): project, [projectId, jobId, ...extra], assessmentSubject(), privateInventory(), cloneCheckpoint(), stat(), TrialMode, TrialSession (+60 more)

### Community 40 - "agents.ts"
Cohesion: 0.04
Nodes (87): followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE (+79 more)

### Community 41 - "Ticket"
Cohesion: 0.03
Nodes (123): nextAttemptAt(), waitingStep(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+115 more)

### Community 42 - "closeout-supervision-proof.ts"
Cohesion: 0.23
Nodes (11): CloseoutSupervisionProofRef, Envelope, hash, head, identity, instant(), known, pid (+3 more)

### Community 43 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (38): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidenceDigests(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+30 more)

### Community 44 - "goal-reporting.ts"
Cohesion: 0.13
Nodes (28): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+20 more)

### Community 45 - "subjectKey"
Cohesion: 0.10
Nodes (41): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), ProjectObservation, OfficeObservation (+33 more)

### Community 46 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 47 - "requireProof"
Cohesion: 0.05
Nodes (93): Runner, AppPrincipals, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+85 more)

### Community 48 - "retire-backlogged.ts"
Cohesion: 0.08
Nodes (43): requeueSpentPreflight(), initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved() (+35 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "stage-result-schema.ts"
Cohesion: 0.04
Nodes (63): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+55 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.10
Nodes (69): admissionBlocker(), automaticPickupStatus(), promotionWait(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest (+61 more)

### Community 52 - "stopped-record.ts"
Cohesion: 0.09
Nodes (52): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, redactEvidence(), jobsOf(), routeHeadFault() (+44 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 54 - "OfficeProject"
Cohesion: 0.08
Nodes (43): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs() (+35 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): readOnlyHistory(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), vendorReadbackConversationHistory(), deliverySlot(), withAmendmentOwnership(), metadataRequestResolved() (+37 more)

### Community 57 - "service-health.ts"
Cohesion: 0.11
Nodes (23): githubAuthError(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers (+15 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.06
Nodes (90): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+82 more)

### Community 59 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (51): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, common, problems, products, relevantNote() (+43 more)

### Community 60 - "Library.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (43): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+35 more)

### Community 62 - "process.ts"
Cohesion: 0.06
Nodes (42): [id, job, ...extra], project, inHistoryOf(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub() (+34 more)

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 64 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (52): coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue() (+44 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (52): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+44 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (54): itChatPrompt(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened() (+46 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+54 more)

### Community 69 - "audit.ts"
Cohesion: 0.14
Nodes (24): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+16 more)

### Community 70 - "http/commands.ts"
Cohesion: 0.03
Nodes (103): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), runningRevision(), runningRevision(), close() (+95 more)

### Community 71 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (31): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+23 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.05
Nodes (68): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+60 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+21 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (59): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), nativeDeliveryResolved() (+51 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.11
Nodes (36): activeRetry(), retryRead(), harnessStageResult(), receipt(), publicationClosingQuery, publishedClosingIssues(), BoardRecoveryConflict, boardRecoveryDraft() (+28 more)

### Community 76 - "CommandFailure"
Cohesion: 0.09
Nodes (30): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, CommandFailure, accountKey() (+22 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.10
Nodes (36): boardReadFailure(), failed(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), currentGitHubOperation() (+28 more)

### Community 78 - "server/cli.ts"
Cohesion: 0.16
Nodes (9): [cmd,...rawArgs], AppTrialCommandIO, cmsHandoffCommand(), cmsHandoffAction, cmsHandoffSelection(), flatCommand, jsonString, maximumId (+1 more)

### Community 79 - "TicketJob"
Cohesion: 0.06
Nodes (41): outputs, namedRepairIds(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+33 more)

### Community 80 - "original-git.ts"
Cohesion: 0.12
Nodes (40): readQuotaCandidate(), Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+32 more)

### Community 81 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (27): checkEmployeeTarget(), initiativePolicy, permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout() (+19 more)

### Community 82 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, HELPER_STDOUT_MAX_BYTES (+45 more)

### Community 83 - "candidate-workspace.ts"
Cohesion: 0.16
Nodes (20): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+12 more)

### Community 84 - "incidents.ts"
Cohesion: 0.03
Nodes (183): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+175 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (76): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads() (+68 more)

### Community 86 - "engine.ts"
Cohesion: 0.05
Nodes (28): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+20 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.16
Nodes (26): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+18 more)

### Community 88 - "transport.ts"
Cohesion: 0.15
Nodes (20): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config() (+12 more)

### Community 89 - "features.ts"
Cohesion: 0.10
Nodes (49): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), reserveReplacement(), confirmBrief() (+41 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.10
Nodes (42): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+34 more)

### Community 91 - "outbox.ts"
Cohesion: 0.05
Nodes (71): capabilityBlockedReviews(), latestReviews(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO() (+63 more)

### Community 92 - "Store"
Cohesion: 0.06
Nodes (39): ConversationRetry, reconcileConversation(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection (+31 more)

### Community 93 - "MaintenanceRun"
Cohesion: 0.09
Nodes (35): CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock() (+27 more)

### Community 94 - "shared.ts"
Cohesion: 0.04
Nodes (87): OwnerStepItem, coherentSendReceipt(), Receipt, commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, jiraQueueProgress() (+79 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 96 - "time-readback.ts"
Cohesion: 0.11
Nodes (27): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+19 more)

### Community 97 - "projectPolicy"
Cohesion: 0.12
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 98 - "file-lesson-issue.ts"
Cohesion: 0.07
Nodes (31): redactedText(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+23 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 100 - "project-bindings.ts"
Cohesion: 0.06
Nodes (58): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+50 more)

### Community 101 - ".getEffect"
Cohesion: 0.09
Nodes (48): hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), recognized, activeEffectId(), HarnessEffect, harnessEffect() (+40 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (47): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, includeBody(), ObservedPR, readOpenPRs() (+39 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "work.ts"
Cohesion: 0.10
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 105 - "turn.ts"
Cohesion: 0.17
Nodes (24): directions, meetingBrief(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor() (+16 more)

### Community 106 - "copy.ts"
Cohesion: 0.16
Nodes (20): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+12 more)

### Community 107 - "poll-timings.ts"
Cohesion: 0.07
Nodes (35): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+27 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.15
Nodes (32): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+24 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.06
Nodes (55): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+47 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.11
Nodes (13): JiraFeaturePublisher, intakeLocation(), Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText() (+5 more)

### Community 114 - "Goals.tsx"
Cohesion: 0.09
Nodes (35): GoalProgress, recover(), OutboxSavedImplementation(), apply(), review(), reconcile(), loadPreview(), Briefing() (+27 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (37): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+29 more)

### Community 122 - "github-workflows.ts"
Cohesion: 0.14
Nodes (22): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+14 more)

### Community 123 - "bare-value.ts"
Cohesion: 0.16
Nodes (20): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+12 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (42): absent(), IncidentLedger, isOpen(), replayed(), boundaryCrossed(), Crossing, Progress, CheckpointProgress (+34 more)

### Community 126 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.24
Nodes (18): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+10 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 129 - "request.ts"
Cohesion: 0.20
Nodes (21): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+13 more)

### Community 130 - "restart-writer.ts"
Cohesion: 0.10
Nodes (38): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+30 more)

### Community 131 - "automation-merge.ts"
Cohesion: 0.23
Nodes (17): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), merge() (+9 more)

### Community 132 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 133 - "store.ts"
Cohesion: 0.04
Nodes (100): recoverCTOInput(), currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution() (+92 more)

### Community 134 - "time-ledger.ts"
Cohesion: 0.20
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), dueUnsent() (+6 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (24): maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+16 more)

### Community 139 - "destination.ts"
Cohesion: 0.15
Nodes (16): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "return-to-pickup.ts"
Cohesion: 0.18
Nodes (20): readParkComment(), assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking (+12 more)

### Community 142 - "notifications.ts"
Cohesion: 0.07
Nodes (35): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+27 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 144 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 145 - "GitHubOperations"
Cohesion: 0.23
Nodes (8): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 146 - "it-specialist.ts"
Cohesion: 0.21
Nodes (12): replacedReadback(), heldFor(), recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays (+4 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.11
Nodes (19): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+11 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 149 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (56): assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject() (+48 more)

### Community 150 - "QuestionStepper.tsx"
Cohesion: 0.13
Nodes (27): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, FeatureRoundAuthor, OutboxQuestionRound(), send() (+19 more)

### Community 151 - "pr-conversation-comment.ts"
Cohesion: 0.20
Nodes (14): REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkedBox(), readBackRedo(), Execute, postPrComment() (+6 more)

### Community 152 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "accessibility-sources.ts"
Cohesion: 0.18
Nodes (22): readRepo(), checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding (+14 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (28): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+20 more)

### Community 158 - "bot-redo/ledger.ts"
Cohesion: 0.30
Nodes (12): belongsTo(), matchesRedo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf(), restoreRedo() (+4 more)

### Community 159 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 161 - "ref_node_sqlite"
Cohesion: 0.17
Nodes (26): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+18 more)

### Community 162 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (35): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource() (+27 more)

### Community 163 - "plans.cjs"
Cohesion: 0.29
Nodes (12): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+4 more)

### Community 164 - "pre-tool-command-inventory.ts"
Cohesion: 0.22
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+6 more)

### Community 165 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (34): ClassifyInput, classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+26 more)

### Community 169 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 170 - "ref_node_path"
Cohesion: 0.04
Nodes (75): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+67 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.12
Nodes (24): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+16 more)

### Community 173 - "WorkerRuntime"
Cohesion: 0.21
Nodes (3): FeatureReviewRunner, FeatureWorkflow, WorkerRuntime

### Community 174 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 175 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 176 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 177 - "retrospective-subject.ts"
Cohesion: 0.10
Nodes (29): deliveryMetrics(), median(), freezeLearningPacket(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts() (+21 more)

### Community 178 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 179 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 180 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 181 - "retire-bot-closed-pr.ts"
Cohesion: 0.36
Nodes (8): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 184 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 187 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 188 - "deploy-command.ts"
Cohesion: 0.08
Nodes (53): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), CONTROLLER_ENTRY, ControllerPin, Pin (+45 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 191 - "call-scope.ts"
Cohesion: 0.13
Nodes (16): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, boundGitHubRunner(), githubCli(), scopes, STAGES (+8 more)

### Community 192 - "connectWith"
Cohesion: 0.44
Nodes (4): connectWith(), data(), envelope(), JiraWorklogs

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "quota-writer-attribution.ts"
Cohesion: 0.12
Nodes (27): files(), invalid(), priorSessions(), rollouts(), attributedThread(), add(), CodexRequest, CodexTokens (+19 more)

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 222 - "ref_node_child_process"
Cohesion: 0.11
Nodes (11): file, folder, logs, root, qualify(), { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies (+3 more)

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `currentAssignment`, `holdReason`, `github-delivery.ts`, `decide-review.ts`, `digest`, `statusField`, `board-preflight.ts`, `run-retrospective.ts`, `park-writes.ts`, `deploy.ts`, `workKey`, `accept-retrospective.ts`, `offices.ts`, `observed.ts`, `decide-review.ts`, `project-graphql.ts`, `write-boundary.ts`, `features/workflow.ts`, `follow-operations.ts`, `linked-pickup.ts`, `sanitize`, `knowledge.ts`, `coordination-pump.ts`, `EffectIntent`, `marker-correction.ts`, `accept-stage-result.ts`, `admit-improvement.ts`, `ref_zod`, `ref_node_sqlite`, `assignment-poll.ts`, `lesson-selection.ts`, `source-review-evidence.ts`, `ref_node_sqlite`, `agents.ts`, `Ticket`, `closeout-supervision-proof.ts`, `investigations/ledger.ts`, `goal-reporting.ts`, `requireProof`, `retire-backlogged.ts`, `stage-result-schema.ts`, `enrollment-gate.ts`, `OfficeProject`, `scheduled-work.ts`, `project-bindings-config.ts`, `run-retrospective.ts`, `process.ts`, `cms-handoff/capture.ts`, `tracking-issue.ts`, `ref_node_crypto`, `worker-runtime.ts`, `http/commands.ts`, `readiness/failed-check-diagnosis.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `publish-pr.ts`, `CommandFailure`, `TicketJob`, `original-git.ts`, `admit-improvement.ts`, `run-accounting.ts`, `candidate-workspace.ts`, `incidents.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `features.ts`, `outbox.ts`, `MaintenanceRun`, `shared.ts`, `time-readback.ts`, `projectPolicy`, `file-lesson-issue.ts`, `project-bindings.ts`, `.getEffect`, `pr-observation-graphql.ts`, `turn.ts`, `copy.ts`, `poll-timings.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `JiraIssuePublisher`, `ref_node_child_process`, `brain-maintenance.ts`, `session-bridge.ts`, `daily-cto.ts`, `github-workflows.ts`, `judge-resumes.ts`, `enrollment-gate.ts`, `request.ts`, `restart-writer.ts`, `automation-merge.ts`, `store.ts`, `time-ledger.ts`, `maintenance/maintenance.ts`, `return-to-pickup.ts`, `notifications.ts`, `source-review-boundary.ts`, `GitHubOperations`, `covered-alert/observe.ts`, `pr-conversation-comment.ts`, `accessibility-sources.ts`, `recover-source-scan.ts`, `bot-redo/ledger.ts`, `source-comparison-packet.ts`, `ref_node_sqlite`, `owned-artifact.ts`, `classify-marked-commits.ts`, `ref_node_path`, `ITDeskBlockers.tsx`, `WorkerRuntime`, `retrospective-subject.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `currentAssignment` be split into smaller, more focused modules?**
  _Cohesion score 0.05083996463306808 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `currentAssignment`, `holdReason`, `restart-writer.ts`, `github-delivery.ts`, `store.ts`, `time-ledger.ts`, `statusField`, `maintenance/maintenance.ts`, `deploy.ts`, `notifications.ts`, `accept-retrospective.ts`, `GitHubOperations`, `observed.ts`, `project-graphql.ts`, `write-boundary.ts`, `features/workflow.ts`, `pr-conversation-comment.ts`, `linked-pickup.ts`, `sanitize`, `accessibility-sources.ts`, `coordination-pump.ts`, `EffectIntent`, `recover-source-scan.ts`, `follow-operations.ts`, `admit-improvement.ts`, `ref_zod`, `ref_node_sqlite`, `assignment-poll.ts`, `pre-tool-command-inventory.ts`, `source-review-evidence.ts`, `agents.ts`, `Ticket`, `ref_node_path`, `WorkerRuntime`, `wiki-check.ts`, `requireProof`, `retire-backlogged.ts`, `OfficeProject`, `service-health.ts`, `project-bindings-config.ts`, `run-retrospective.ts`, `deploy-command.ts`, `repair-session.ts`, `cms-handoff/capture.ts`, `connectWith`, `call-scope.ts`, `worker-runtime.ts`, `http/commands.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `publish-pr.ts`, `CommandFailure`, `original-git.ts`, `admit-improvement.ts`, `candidate-workspace.ts`, `incidents.ts`, `delivery-retry.ts`, `engine.ts`, `pre-tool-vendor-readback.ts`, `features.ts`, `Store`, `source-scan-archive.ts`, `time-readback.ts`, `projectPolicy`, `project-bindings.ts`, `copy.ts`, `poll-timings.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `JiraIssuePublisher`, `brain-maintenance.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `holdReason` be split into smaller, more focused modules?**
  _Cohesion score 0.03028533510285335 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `currentAssignment`, `holdReason`, `restart-writer.ts`, `github-delivery.ts`, `decide-review.ts`, `store.ts`, `digest`, `statusField`, `automation-merge.ts`, `board-preflight.ts`, `run-retrospective.ts`, `park-writes.ts`, `request.ts`, `return-to-pickup.ts`, `workKey`, `notifications.ts`, `App.tsx`, `TicketJob`, `decide-review.ts`, `project-graphql.ts`, `covered-alert/observe.ts`, `linked-pickup.ts`, `sanitize`, `coordination-pump.ts`, `marker-correction.ts`, `accept-stage-result.ts`, `bot-redo/ledger.ts`, `ref_node_sqlite`, `assignment-poll.ts`, `ref_node_path`, `closeout-supervision-proof.ts`, `goal-reporting.ts`, `subjectKey`, `retire-backlogged.ts`, `retrospective-subject.ts`, `stopped-record.ts`, `retire-bot-closed-pr.ts`, `scheduled-work.ts`, `run-retrospective.ts`, `call-scope.ts`, `tracking-issue.ts`, `ref_node_crypto`, `readiness/failed-check-diagnosis.ts`, `publish-pr.ts`, `CommandFailure`, `original-git.ts`, `admit-improvement.ts`, `delivery-retry.ts`, `outbox.ts`, `Store`, `MaintenanceRun`, `shared.ts`, `classify-marked-commits.ts`, `.getEffect`, `poll-timings.ts`, `HistoryRefusal`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03921226908330429 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.06947584789311408 - nodes in this community are weakly interconnected._