# Graph Report - the-office  (2026-12-25)

## Corpus Check
- 2017 files · ~910,786 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11103 nodes · 52277 edges · 221 communities (215 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1509 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5adaa607`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- run-retrospective.ts
- Ticket
- sanitize
- trial-pr-edit.ts
- metadata-admission.ts
- StageResult
- index.tsx
- write-boundary.ts
- MapView.tsx
- digest
- github-delivery.ts
- officeTime
- call-scope.ts
- project-graphql.ts
- OfficeSnapshot
- handsOff
- assignment-poll.ts
- agents.ts
- currentAssignment
- ownedPath
- completedExecution
- shared.ts
- resume-arrivals.ts
- assertDeliveryMayMutate
- ticket-evidence.ts
- MapView.tsx
- it-specialist.ts
- App.tsx
- run-accounting.ts
- ref_node_sqlite
- Effects
- process.ts
- deploy.ts
- judge-resumes.ts
- review-dependencies.ts
- reconcileGitHubWrite
- github.ts
- stopped-record.ts
- conversations/conversations.ts
- repair.ts
- dependency-bots/adopt.ts
- readOwnedSessionArtifact
- hasUncertainEffects
- cto-collector.ts
- telemetry/subscription/boundary.ts
- accept-stage-result.ts
- OfficeScene.tsx
- work.ts
- incidents/routes.ts
- .transaction
- notifications.ts
- checkedProjectKey
- credential-spans.ts
- backlog-status.ts
- store/effects.ts
- observe-metadata-patch.ts
- holdReason
- retrospective-subject.ts
- local-config.ts
- track-alerts.ts
- scheduled-captures.ts
- JiraIssuePublisher
- pre-tool-command-inventory.py
- provider-observation.ts
- result.ts
- covered-alert/observe.ts
- incidents.ts
- OfficeScene.tsx
- ref_zod
- cms-handoff/capture.ts
- Goals.tsx
- stale-base-update.ts
- qa/assignment.ts
- read-only-stop.ts
- jira-time.ts
- verify-retirement.ts
- unpublished-candidate.ts
- source-review-evidence.ts
- archive-plan.cjs
- Offices
- publish-pr.ts
- Outbox.tsx
- replay.ts
- source-comparison-packet.ts
- model-launches/inventory.ts
- scheduled-work.ts
- TelemetryPanel.tsx
- proof-comment.ts
- assignment-prompt.ts
- QuestionStepper.tsx
- admit-improvement.ts
- investigations/ledger.ts
- maintenance/maintenance.ts
- hours-history.ts
- ref_node_path
- move-aside.ts
- owned-artifact.ts
- service-ticks.ts
- restart-writer.ts
- sign-in-unpark.ts
- command-registry.ts
- marker-correction.ts
- cms-source-coverage.ts
- PeoplePanel.tsx
- coordination-pump.ts
- github-readiness.ts
- promotion-pr.ts
- metadata-park-recheck.ts
- store.ts
- source-scan-archive.ts
- spawn-command.ts
- routing.cjs
- identity-runtime.ts
- original-git.ts
- on-merge-sync.cjs
- jira-stage.ts
- weekly-rollup.ts
- admit.ts
- assign-unowned-issue.ts
- cms-handoff/ledger.ts
- blocker-followups.ts
- knowledge.ts
- goal-reviews.ts
- project-binding-blocks.ts
- run.ts
- merge-wiki-sync.cjs
- outbox.ts
- index.ts
- publish-refresh.cjs
- retired-completion.ts
- snapshot-stores.ts
- deploy-command.ts
- pre-tool-command-inventory.ts
- observe-github-merges.ts
- service-health.ts
- harness-baseline.ts
- useLiveTiming.ts
- time-scope.ts
- cost-ledger.ts
- publisher-wait.ts
- session-context-client.ts
- conversations/conversations.ts
- action-facts.ts
- link-draft-issue.ts
- display-check.ts
- session-bridge.ts
- routing.cjs
- exercise.cjs
- Store
- azure.ts
- workflow-log/capture.ts
- poll-timings.ts
- daily-cto.ts
- wiki-graph.cjs
- indeterminate
- scoped-reads.ts
- recorded-gh-command.ts
- checkout-status.ts
- record-push.ts
- .emit
- accessibility-sources.ts
- session-context-file.ts
- preferences-store.ts
- recorded-gh-command.ts
- session-scope.ts
- DeploymentFence
- scan.ts
- dependabot-tracker-timeline.ts
- pnpm-age-violation.ts
- claude-session-context.ts
- OfficeConfigView.tsx
- source-review-boundary.ts
- validTicket
- implementation-recovery.ts
- controller-runtime.ts
- reconcile-merges.cjs
- expired-refusal.ts
- scheduled-features.ts
- .getEffect
- security.ts
- provider-email.ts
- detail-html.cjs
- leadership.ts
- retired-links.cjs
- windowFor
- session-coverage.ts
- QuestionNotifications
- validate_pr_body.cjs
- excerpts.ts
- claude-session-inventory.ts
- highestStableAtLeast
- on-merge-sync.cjs
- ControlStore
- serve-graph.cjs
- validate_wiki_pr_body.cjs
- queue-repairs.ts
- unit-test-scope.mjs
- reuse-quality.mjs
- session-snapshot-cleanup.ts
- recovery-read-scope.ts
- qa-plan-retry.ts
- slack-supersession.ts
- plans.cjs
- acl_record
- qa-case-attestation.ts
- qa-plan-retry.ts
- slack-supersession.ts
- qa-plan-continuation.ts
- resolve-recipient.ts
- contracts/failed-check-diagnosis.ts
- ref_node_child_process
- common.cjs
- wiki-observation.ts
- Execute
- resume-control.ts
- OfficeProject
- release-marker-policy.ts
- coordination-tick.ts
- routing.ts
- quota-writer-attribution.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 467 edges
3. `digest()` - 403 edges
4. `GitHubDelivery` - 251 edges
5. `command()` - 219 edges
6. `holdReason()` - 200 edges
7. `currentAssignment()` - 189 edges
8. `workKey()` - 168 edges
9. `StageResult` - 158 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (221 total, 6 thin omitted)

### Community 0 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (100): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+92 more)

### Community 1 - "Ticket"
Cohesion: 0.06
Nodes (76): namedRepairIds(), afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute() (+68 more)

### Community 2 - "sanitize"
Cohesion: 0.07
Nodes (91): checkEmployeeTarget(), employeeTargetChanged, permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief(), assertCandidateScope() (+83 more)

### Community 3 - "trial-pr-edit.ts"
Cohesion: 0.07
Nodes (79): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, bindEditPacket() (+71 more)

### Community 4 - "metadata-admission.ts"
Cohesion: 0.07
Nodes (66): metadataParkRecheck(), reviewedDescription(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), verifyAttestedPostWrite(), attestedDescriptionProof() (+58 more)

### Community 5 - "StageResult"
Cohesion: 0.05
Nodes (100): reviewedImplementer(), needsDecision(), APPROACH_GUARD_REJECTION, APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview() (+92 more)

### Community 6 - "index.tsx"
Cohesion: 0.05
Nodes (107): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxLessonDigest(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+99 more)

### Community 7 - "write-boundary.ts"
Cohesion: 0.06
Nodes (76): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+68 more)

### Community 8 - "MapView.tsx"
Cohesion: 0.06
Nodes (66): guidanceExcerpt(), KnowledgeNode, ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+58 more)

### Community 9 - "digest"
Cohesion: 0.03
Nodes (109): recoverCTOInput(), readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate() (+101 more)

### Community 10 - "github-delivery.ts"
Cohesion: 0.03
Nodes (144): restartStoppedWriters(), unchangedSinceAccepted(), scratchInstructions(), OPEN_FINDINGS_STOP, BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+136 more)

### Community 11 - "officeTime"
Cohesion: 0.07
Nodes (113): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+105 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.04
Nodes (77): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+69 more)

### Community 13 - "project-graphql.ts"
Cohesion: 0.05
Nodes (115): unreplayableQuotaWriter(), harnessBlockMove(), harnessParkedCard(), noted(), LaneOperation, hasLaneEffect(), readBackLegacyLane(), Route (+107 more)

### Community 14 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (101): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+93 more)

### Community 15 - "handsOff"
Cohesion: 0.09
Nodes (70): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+62 more)

### Community 16 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (75): currentOutbox(), cleanupDeliveryScratch(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+67 more)

### Community 17 - "agents.ts"
Cohesion: 0.05
Nodes (49): slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, REPAIR_DIAGNOSIS, featureDeliveryContext(), implementationWorkerContext() (+41 more)

### Community 18 - "currentAssignment"
Cohesion: 0.08
Nodes (53): readBoundRecovery(), readBoundResult(), inspect(), assertOriginal(), pendingQuotaBaseRecovery(), recoverCompletedQuota(), withoutReviewAdvisories(), assessDeliveryAuthority() (+45 more)

### Community 19 - "ownedPath"
Cohesion: 0.06
Nodes (49): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), actionInventory(), NativeAction (+41 more)

### Community 20 - "completedExecution"
Cohesion: 0.09
Nodes (36): effectId, input, queueAttestedMetadataReview(), sha256, verifyOriginalLead(), continuationWorkerProof(), enqueueMetadataRecovery(), hash (+28 more)

### Community 21 - "shared.ts"
Cohesion: 0.05
Nodes (82): initialBacklog(), initialManualStart(), recordCandidateCleanup(), checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute (+74 more)

### Community 22 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (68): canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+60 more)

### Community 23 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (107): BLOCK, laneName(), movableLane(), moveLane(), cardsAtStatus(), effectIdGuard(), assertDeliveryMayMutate(), assertMayMutate() (+99 more)

### Community 24 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (39): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+31 more)

### Community 25 - "MapView.tsx"
Cohesion: 0.07
Nodes (37): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+29 more)

### Community 26 - "it-specialist.ts"
Cohesion: 0.08
Nodes (40): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), assignmentDiagnostics(), ITContext, diagnosticContext(), diagnosticSnapshot() (+32 more)

### Community 27 - "App.tsx"
Cohesion: 0.05
Nodes (55): keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), releaseSoundEvents, themeColor, App() (+47 more)

### Community 28 - "run-accounting.ts"
Cohesion: 0.07
Nodes (46): BoundedRead, CodexRollout, codexHome(), CacheWriteDuration, CODEX_ROWS, codexPricedModels(), codexPriceRef(), ModelRow (+38 more)

### Community 29 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 30 - "Effects"
Cohesion: 0.08
Nodes (67): enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document(), transitionWithComment() (+59 more)

### Community 31 - "process.ts"
Cohesion: 0.05
Nodes (90): approveFeature(), createFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+82 more)

### Community 32 - "deploy.ts"
Cohesion: 0.08
Nodes (70): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), abandon(), advance() (+62 more)

### Community 33 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (57): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+49 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (54): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+46 more)

### Community 35 - "reconcileGitHubWrite"
Cohesion: 0.09
Nodes (60): hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), laneWrite(), moveCardOnce(), originalBoardWrite(), settleOriginalBoard() (+52 more)

### Community 36 - "github.ts"
Cohesion: 0.06
Nodes (67): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+59 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.06
Nodes (73): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck(), lastMailCheckOutcome() (+65 more)

### Community 38 - "conversations/conversations.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+27 more)

### Community 39 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 40 - "dependency-bots/adopt.ts"
Cohesion: 0.09
Nodes (37): readBackOrThrow(), closesByDirective(), closesIssue(), linkedBody(), linkPR(), dependabotPR(), openDependabotPulls(), findTrackingIssue() (+29 more)

### Community 41 - "readOwnedSessionArtifact"
Cohesion: 0.04
Nodes (59): read(), knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain (+51 more)

### Community 42 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (119): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), resumeBasePreflightBoard() (+111 more)

### Community 43 - "cto-collector.ts"
Cohesion: 0.18
Nodes (19): leadershipContext(), knowledgeEntries(), collectCTOFacts(), dailyGoalCoverage(), repeats(), boundedIntake(), boundedJobs(), boundedMaintenance() (+11 more)

### Community 44 - "telemetry/subscription/boundary.ts"
Cohesion: 0.07
Nodes (47): examples(), rehearsal(), replayTime, CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute (+39 more)

### Community 45 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (93): currentBoundWorker(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult(), openFindingsStop() (+85 more)

### Community 46 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (65): labels, outboxSummary(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask() (+57 more)

### Community 47 - "work.ts"
Cohesion: 0.11
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 48 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (69): actionFacts(), planningOwner(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS (+61 more)

### Community 49 - ".transaction"
Cohesion: 0.08
Nodes (63): commandFeature(), featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), helperTelemetry(), planningContext() (+55 more)

### Community 50 - "notifications.ts"
Cohesion: 0.08
Nodes (29): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+21 more)

### Community 51 - "checkedProjectKey"
Cohesion: 0.05
Nodes (108): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, assessLessonGap(), assessment, sentence, assessments() (+100 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 53 - "backlog-status.ts"
Cohesion: 0.13
Nodes (18): disqualifiedPlacements, initialBacklogStatus(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project (+10 more)

### Community 54 - "store/effects.ts"
Cohesion: 0.27
Nodes (6): EffectReadback, EffectUncertainError, EffectVerification, verification(), WriterRefused, EffectVerificationReason

### Community 55 - "observe-metadata-patch.ts"
Cohesion: 0.18
Nodes (20): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+12 more)

### Community 56 - "holdReason"
Cohesion: 0.04
Nodes (134): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+126 more)

### Community 57 - "retrospective-subject.ts"
Cohesion: 0.09
Nodes (45): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+37 more)

### Community 58 - "local-config.ts"
Cohesion: 0.16
Nodes (21): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+13 more)

### Community 59 - "track-alerts.ts"
Cohesion: 0.13
Nodes (24): AlertContext, observeCoveredAlert(), fixedPrewriter(), closeAlertIssue(), Attempt, beginAlertScan(), History, observations (+16 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (68): automaticPickupStatus(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), enrolled(), assessmentSignal() (+60 more)

### Community 61 - "JiraIssuePublisher"
Cohesion: 0.12
Nodes (10): FeaturePublisher, publishFeature(), contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription() (+2 more)

### Community 62 - "pre-tool-command-inventory.py"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 63 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 64 - "result.ts"
Cohesion: 0.14
Nodes (18): exercise(), claudeRefusalAssistant(), claudeResult(), codexRefusal(), Event, outcome(), overageFlags, paidStatuses (+10 more)

### Community 65 - "covered-alert/observe.ts"
Cohesion: 0.09
Nodes (57): coveredAuthority(), assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+49 more)

### Community 66 - "incidents.ts"
Cohesion: 0.10
Nodes (44): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId() (+36 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (42): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+34 more)

### Community 68 - "ref_zod"
Cohesion: 0.11
Nodes (29): DATA, ROOT, ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+21 more)

### Community 69 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (38): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+30 more)

### Community 70 - "Goals.tsx"
Cohesion: 0.12
Nodes (23): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+15 more)

### Community 71 - "stale-base-update.ts"
Cohesion: 0.09
Nodes (57): assertQuotaEffectsSettled(), inheritedOverrides, inspectionOverrides(), retiredStageClaim(), intent(), receipt(), completedBaseRequestClaim(), verifyConflictTarget() (+49 more)

### Community 72 - "qa/assignment.ts"
Cohesion: 0.09
Nodes (36): stagePrompt(), StagePromptInput, METADATA_FINDING_GUIDANCE, delegatedAcceptanceNote(), mergeAuthorityNote(), latestQA(), notPassedInLatestQA(), QACoverage (+28 more)

### Community 73 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (43): nextAttemptAt(), classifyStop(), finishedSubjectResolution(), officeRefusedQA(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop() (+35 more)

### Community 74 - "jira-time.ts"
Cohesion: 0.07
Nodes (50): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+42 more)

### Community 75 - "verify-retirement.ts"
Cohesion: 0.21
Nodes (18): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+10 more)

### Community 76 - "unpublished-candidate.ts"
Cohesion: 0.16
Nodes (17): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), Execute (+9 more)

### Community 77 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (68): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff() (+60 more)

### Community 78 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 79 - "Offices"
Cohesion: 0.13
Nodes (5): GitHubCalls, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, Offices

### Community 80 - "publish-pr.ts"
Cohesion: 0.10
Nodes (58): retryRead(), assertMetadataRecheckCardsCurrent(), recoverMetadataPark(), assertDescriptionScope(), matchesAttestedWrite(), CLOSING_LINK_QUERY, queueCorrectedMetadata(), readCorrection() (+50 more)

### Community 81 - "Outbox.tsx"
Cohesion: 0.05
Nodes (64): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel (+56 more)

### Community 82 - "replay.ts"
Cohesion: 0.15
Nodes (19): blobJson(), cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree, hasExpectedHeading() (+11 more)

### Community 83 - "source-comparison-packet.ts"
Cohesion: 0.31
Nodes (9): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), writeComparisonPacket() (+1 more)

### Community 84 - "model-launches/inventory.ts"
Cohesion: 0.11
Nodes (25): compare(), samples, discover(), index(), remember(), visit(), withSelection(), fingerprint() (+17 more)

### Community 85 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (49): conversationResolved(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), vendorReadbackConversationHistory(), gateRegisteredDelivery(), deliverySlot() (+41 more)

### Community 86 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 87 - "proof-comment.ts"
Cohesion: 0.25
Nodes (17): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+9 more)

### Community 88 - "assignment-prompt.ts"
Cohesion: 0.22
Nodes (15): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+7 more)

### Community 89 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 90 - "admit-improvement.ts"
Cohesion: 0.10
Nodes (44): hasSource(), initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), find() (+36 more)

### Community 91 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (36): acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp() (+28 more)

### Community 92 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (55): maintenancePolicies(), sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+47 more)

### Community 93 - "hours-history.ts"
Cohesion: 0.09
Nodes (38): Attempt, ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+30 more)

### Community 94 - "ref_node_path"
Cohesion: 0.04
Nodes (75): qualify(), candidateWorkspaceEnvironment(), Fetch, NpmPublication, statementSchema, suppliedInstructionsCodexArguments(), ghLogCacheEvidence(), followupAction() (+67 more)

### Community 95 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 96 - "owned-artifact.ts"
Cohesion: 0.19
Nodes (18): BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), reasonOf(), contractCli(), Category, enabled() (+10 more)

### Community 97 - "service-ticks.ts"
Cohesion: 0.10
Nodes (26): citationFault(), sourceVersions(), dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger (+18 more)

### Community 98 - "restart-writer.ts"
Cohesion: 0.21
Nodes (18): writerRestartInstruction(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter(), stoppedWriterRun() (+10 more)

### Community 99 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (52): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+44 more)

### Community 100 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 101 - "marker-correction.ts"
Cohesion: 0.07
Nodes (68): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+60 more)

### Community 102 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 103 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (38): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+30 more)

### Community 104 - "coordination-pump.ts"
Cohesion: 0.11
Nodes (42): pendingCoveredBinding(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+34 more)

### Community 105 - "github-readiness.ts"
Cohesion: 0.06
Nodes (88): accountedWrite(), publishedHead(), sha(), findingsBlock(), appendPage(), boundQuery, ClosingIssuePull, publishedClosingIssues() (+80 more)

### Community 106 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (40): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+32 more)

### Community 107 - "metadata-park-recheck.ts"
Cohesion: 0.18
Nodes (14): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, Park, parkLease(), publishedMetadataRecheckCurrent() (+6 more)

### Community 108 - "store.ts"
Cohesion: 0.03
Nodes (89): project, [projectId, jobId, ...extra], [id, job, ...extra], project, ConversationRetry, reconcileConversation(), accounting, DeliverySubject (+81 more)

### Community 109 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+13 more)

### Community 110 - "spawn-command.ts"
Cohesion: 0.10
Nodes (30): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+22 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 112 - "identity-runtime.ts"
Cohesion: 0.06
Nodes (40): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+32 more)

### Community 113 - "original-git.ts"
Cohesion: 0.14
Nodes (36): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+28 more)

### Community 114 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 115 - "jira-stage.ts"
Cohesion: 0.06
Nodes (60): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT (+52 more)

### Community 116 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (41): brainMaintenance(), PUBLICATION_EVIDENCE, deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating() (+33 more)

### Community 117 - "admit.ts"
Cohesion: 0.11
Nodes (33): controller, messages, Provider, codexNotifyArguments(), account(), codexRevision(), emailAddress, expiration() (+25 more)

### Community 118 - "assign-unowned-issue.ts"
Cohesion: 0.20
Nodes (18): boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard() (+10 more)

### Community 119 - "cms-handoff/ledger.ts"
Cohesion: 0.13
Nodes (26): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+18 more)

### Community 120 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), followupReadOnly(), canFileGithubIssue() (+48 more)

### Community 121 - "knowledge.ts"
Cohesion: 0.05
Nodes (88): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+80 more)

### Community 122 - "goal-reviews.ts"
Cohesion: 0.21
Nodes (15): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, jobAccepted() (+7 more)

### Community 123 - "project-binding-blocks.ts"
Cohesion: 0.16
Nodes (22): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+14 more)

### Community 124 - "run.ts"
Cohesion: 0.11
Nodes (28): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, investigationHeld(), INVOCATION_SOURCE_REFS (+20 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 126 - "outbox.ts"
Cohesion: 0.05
Nodes (67): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+59 more)

### Community 127 - "index.ts"
Cohesion: 0.05
Nodes (60): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+52 more)

### Community 128 - "publish-refresh.cjs"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 129 - "retired-completion.ts"
Cohesion: 0.11
Nodes (24): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR, publishedWorkCleanedUp() (+16 more)

### Community 130 - "snapshot-stores.ts"
Cohesion: 0.08
Nodes (39): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+31 more)

### Community 131 - "deploy-command.ts"
Cohesion: 0.07
Nodes (54): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+46 more)

### Community 132 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 133 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 134 - "service-health.ts"
Cohesion: 0.08
Nodes (32): cleanupDue(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+24 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 136 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 137 - "time-scope.ts"
Cohesion: 0.18
Nodes (23): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+15 more)

### Community 138 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (37): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+29 more)

### Community 139 - "publisher-wait.ts"
Cohesion: 0.19
Nodes (12): ReviewStart, covered(), inventory(), Mode, page, Publisher, publisherWait(), Read (+4 more)

### Community 140 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 141 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (47): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+39 more)

### Community 142 - "action-facts.ts"
Cohesion: 0.17
Nodes (18): planningRejection(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback, Source (+10 more)

### Community 143 - "link-draft-issue.ts"
Cohesion: 0.09
Nodes (42): CARD_STATUS_QUERY, cardStatusFrom(), coveredSubjects(), withHarnessWork(), runHarnessStage(), harnessStageResult(), receipt(), Check (+34 more)

### Community 144 - "display-check.ts"
Cohesion: 0.06
Nodes (74): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+66 more)

### Community 145 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 146 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.08
Nodes (16): assert, { execFileSync }, exercise(), launch(), assert, { connect }, { readFileSync }, socket (+8 more)

### Community 148 - "Store"
Cohesion: 0.03
Nodes (51): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), GitHubFeaturePublisher, verifyFeatureEnhance() (+43 more)

### Community 149 - "azure.ts"
Cohesion: 0.10
Nodes (33): archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+25 more)

### Community 150 - "workflow-log/capture.ts"
Cohesion: 0.07
Nodes (45): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+37 more)

### Community 151 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 152 - "daily-cto.ts"
Cohesion: 0.21
Nodes (9): evidenceRequestConflicts, dailyReviewPrompt(), reviewWeekday(), DailyResultSchema, FreshDailyResultSchema, GoalEvidenceRequestSchema, SeenReports, WAITING (+1 more)

### Community 153 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 154 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 155 - "scoped-reads.ts"
Cohesion: 0.24
Nodes (10): PIN_COURIER_PR_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+2 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 157 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

### Community 158 - "record-push.ts"
Cohesion: 0.12
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 159 - ".emit"
Cohesion: 0.08
Nodes (37): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), boardPreflightCandidate(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal (+29 more)

### Community 160 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (63): defaultPickupStatus(), ensurePickupCard(), PublicationReceipt, GitHubIssuePublisher, hasIssueBody(), number(), same(), actionable() (+55 more)

### Community 161 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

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
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 166 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 167 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 168 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 169 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 170 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 171 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 172 - "validTicket"
Cohesion: 0.24
Nodes (14): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 173 - "implementation-recovery.ts"
Cohesion: 0.08
Nodes (54): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+46 more)

### Community 174 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+9 more)

### Community 175 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 176 - "expired-refusal.ts"
Cohesion: 0.08
Nodes (42): quotaEffects(), readQuotaEffects(), expiredRefusal(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+34 more)

### Community 177 - "scheduled-features.ts"
Cohesion: 0.38
Nodes (14): currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding(), readHandoff() (+6 more)

### Community 178 - ".getEffect"
Cohesion: 0.04
Nodes (89): coveredIssueReadback(), closure(), comment(), activeEffectId(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+81 more)

### Community 179 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 180 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 181 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 182 - "leadership.ts"
Cohesion: 0.22
Nodes (7): DailyCTOBriefing, DailyCTOResult, DailyCTOSummary, GoalEvidenceRequest, GoalProgress, GoalStatus, HealthReport

### Community 183 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 184 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 185 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

### Community 191 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 192 - "ControlStore"
Cohesion: 0.15
Nodes (7): DailyCTO, EvidenceRequestConflict, queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), ControlStore, DailyCTOReport

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "queue-repairs.ts"
Cohesion: 0.09
Nodes (41): Execute, installDependencies(), major(), removeAdoptedClone(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks() (+33 more)

### Community 196 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 197 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 199 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 201 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+38 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 205 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 211 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 212 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 213 - "ref_node_child_process"
Cohesion: 0.13
Nodes (10): file, folder, logs, root, { basename }, result, { spawnSync }, { execFileSync } (+2 more)

### Community 216 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 217 - "wiki-observation.ts"
Cohesion: 0.07
Nodes (40): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), recordAcceptedKnowledge(), checkInput() (+32 more)

### Community 219 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 220 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 224 - "OfficeProject"
Cohesion: 0.18
Nodes (13): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, projectSettingsSummary(), BEFORE_POLICY (+5 more)

### Community 225 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 227 - "coordination-tick.ts"
Cohesion: 0.11
Nodes (25): reconcileNoticeConfirmations(), interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome() (+17 more)

### Community 230 - "routing.ts"
Cohesion: 0.11
Nodes (21): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+13 more)

### Community 237 - "quota-writer-attribution.ts"
Cohesion: 0.10
Nodes (30): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+22 more)

### Community 238 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `run-retrospective.ts`, `Ticket`, `sanitize`, `trial-pr-edit.ts`, `metadata-admission.ts`, `StageResult`, `write-boundary.ts`, `digest`, `github-delivery.ts`, `project-graphql.ts`, `OfficeSnapshot`, `handsOff`, `assignment-poll.ts`, `agents.ts`, `currentAssignment`, `ownedPath`, `completedExecution`, `shared.ts`, `resume-arrivals.ts`, `assertDeliveryMayMutate`, `ticket-evidence.ts`, `it-specialist.ts`, `run-accounting.ts`, `ref_node_sqlite`, `Effects`, `process.ts`, `judge-resumes.ts`, `reconcileGitHubWrite`, `github.ts`, `stopped-record.ts`, `conversations/conversations.ts`, `dependency-bots/adopt.ts`, `readOwnedSessionArtifact`, `hasUncertainEffects`, `accept-stage-result.ts`, `incidents/routes.ts`, `.transaction`, `notifications.ts`, `checkedProjectKey`, `backlog-status.ts`, `store/effects.ts`, `observe-metadata-patch.ts`, `holdReason`, `retrospective-subject.ts`, `track-alerts.ts`, `scheduled-captures.ts`, `provider-observation.ts`, `covered-alert/observe.ts`, `cms-handoff/capture.ts`, `stale-base-update.ts`, `qa/assignment.ts`, `read-only-stop.ts`, `jira-time.ts`, `verify-retirement.ts`, `unpublished-candidate.ts`, `source-review-evidence.ts`, `Offices`, `publish-pr.ts`, `source-comparison-packet.ts`, `scheduled-work.ts`, `proof-comment.ts`, `assignment-prompt.ts`, `admit-improvement.ts`, `investigations/ledger.ts`, `maintenance/maintenance.ts`, `hours-history.ts`, `ref_node_path`, `owned-artifact.ts`, `service-ticks.ts`, `restart-writer.ts`, `sign-in-unpark.ts`, `marker-correction.ts`, `coordination-pump.ts`, `github-readiness.ts`, `promotion-pr.ts`, `metadata-park-recheck.ts`, `store.ts`, `identity-runtime.ts`, `original-git.ts`, `jira-stage.ts`, `weekly-rollup.ts`, `assign-unowned-issue.ts`, `cms-handoff/ledger.ts`, `blocker-followups.ts`, `knowledge.ts`, `goal-reviews.ts`, `run.ts`, `outbox.ts`, `retired-completion.ts`, `snapshot-stores.ts`, `observe-github-merges.ts`, `service-health.ts`, `time-scope.ts`, `cost-ledger.ts`, `conversations/conversations.ts`, `action-facts.ts`, `link-draft-issue.ts`, `session-bridge.ts`, `azure.ts`, `workflow-log/capture.ts`, `indeterminate`, `scoped-reads.ts`, `record-push.ts`, `.emit`, `accessibility-sources.ts`, `dependabot-tracker-timeline.ts`, `source-review-boundary.ts`, `validTicket`, `implementation-recovery.ts`, `controller-runtime.ts`, `expired-refusal.ts`, `scheduled-features.ts`, `.getEffect`, `QuestionNotifications`, `queue-repairs.ts`, `wiki-observation.ts`, `Execute`, `resume-control.ts`, `coordination-tick.ts`, `routing.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `run-retrospective.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06345067362016514 - nodes in this community are weakly interconnected._
- **Why does `RecoveryReadEvidence` connect `recovery-read-scope.ts` to `assignment-poll.ts`, `Store`, `call-scope.ts`, `Offices`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Ticket` be split into smaller, more focused modules?**
  _Cohesion score 0.05673758865248227 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `run-retrospective.ts`, `Ticket`, `sanitize`, `metadata-admission.ts`, `observe-github-merges.ts`, `StageResult`, `service-health.ts`, `digest`, `github-delivery.ts`, `officeTime`, `call-scope.ts`, `project-graphql.ts`, `action-facts.ts`, `link-draft-issue.ts`, `handsOff`, `assignment-poll.ts`, `currentAssignment`, `ownedPath`, `completedExecution`, `Store`, `workflow-log/capture.ts`, `assertDeliveryMayMutate`, `resume-arrivals.ts`, `it-specialist.ts`, `App.tsx`, `record-push.ts`, `process.ts`, `reconcileGitHubWrite`, `stopped-record.ts`, `scan.ts`, `dependency-bots/adopt.ts`, `hasUncertainEffects`, `cto-collector.ts`, `accept-stage-result.ts`, `implementation-recovery.ts`, `expired-refusal.ts`, `.getEffect`, `holdReason`, `retrospective-subject.ts`, `track-alerts.ts`, `scheduled-captures.ts`, `covered-alert/observe.ts`, `queue-repairs.ts`, `stale-base-update.ts`, `qa/assignment.ts`, `recovery-read-scope.ts`, `OfficeSnapshot`, `verify-retirement.ts`, `unpublished-candidate.ts`, `publish-pr.ts`, `contracts/failed-check-diagnosis.ts`, `scheduled-work.ts`, `proof-comment.ts`, `wiki-observation.ts`, `ref_node_path`, `restart-writer.ts`, `sign-in-unpark.ts`, `coordination-tick.ts`, `marker-correction.ts`, `routing.ts`, `coordination-pump.ts`, `github-readiness.ts`, `metadata-park-recheck.ts`, `store.ts`, `original-git.ts`, `outbox.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `sanitize` be split into smaller, more focused modules?**
  _Cohesion score 0.0680018630647415 - nodes in this community are weakly interconnected._
- **Should `trial-pr-edit.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06642246642246642 - nodes in this community are weakly interconnected._