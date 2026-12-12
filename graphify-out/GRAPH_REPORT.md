# Graph Report - the-office  (2026-12-12)

## Corpus Check
- 1763 files · ~782,084 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 9644 nodes · 44286 edges · 215 communities (206 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1363 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f2938c69`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- config.ts
- worker-runtime.ts
- digest
- board-preflight.ts
- repair-selection.ts
- HistoryRefusal
- report-evidence.ts
- ref_zod
- OfficeSnapshot
- run-retrospective.ts
- github-delivery.ts
- Library.tsx
- Goals.tsx
- intent.ts
- decide-review.ts
- provider-observation.ts
- App.tsx
- MapView.tsx
- resume-arrivals.ts
- Execute
- investigations/ledger.ts
- judge-resumes.ts
- stopped-record.ts
- assignments.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- team-conversation-pump.ts
- ref_node_crypto
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- owner-merged-stopped.ts
- incidents.ts
- scheduled-work.ts
- blocker-followups.ts
- stopped-record.ts
- Store
- source-review-evidence.ts
- Outbox.tsx
- pr-observation-graphql.ts
- restore-artifacts.ts
- ticket-stage-runner.ts
- reconcileGitHubWrite
- projectPolicy
- deploy-command.ts
- cms-handoff/capture.ts
- run.ts
- telemetry.ts
- github/issue-publication.ts
- assignment-poll.ts
- coordination.ts
- command.ts
- MaintenanceRun
- EffectIntent
- setup-stop-cap.ts
- call-scope.ts
- shared.ts
- repair-activation.ts
- project-graphql.ts
- deploy-plan.ts
- follow-production.ts
- activeEffectId
- scheduled-captures.ts
- record-trigger.ts
- accessibility-sources.ts
- writer-admission.ts
- record-trigger.ts
- weekly-rollup.ts
- officeTime
- sign-in-unpark.ts
- maintenance/maintenance.ts
- jira-azure/issue-publication.ts
- projects.ts
- readiness/failed-check-diagnosis.ts
- recovery-read-scope.ts
- trial-comment.ts
- jira-time.ts
- publish-pr.ts
- brain-maintenance.ts
- backup-stores.ts
- jira-stage.ts
- read-only-stop.ts
- .getEffect
- controller-runtime.ts
- run-accounting.ts
- covered-alert/observe.ts
- daily-cto.ts
- store.ts
- index.tsx
- indeterminate
- jira-to-do.ts
- common.cjs
- write-boundary.ts
- quota/reconcile.ts
- merge-wiki-sync.cjs
- draft-provenance.ts
- time-scope.ts
- QuestionStepper.tsx
- observe-github-merges.ts
- identity-runtime.ts
- linked-pickup.ts
- interrupted-work-recovery.ts
- credential-spans.ts
- github.ts
- coordination-pump.ts
- backup-stores.ts
- audit-plan-candidates.cjs
- continue-ownership-read.ts
- HistoryBudget
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- knowledge.ts
- work.ts
- on-merge-sync.cjs
- source-review-boundary.ts
- lesson-selection.ts
- original-git.ts
- archive-plan.cjs
- .emit
- stage-result-schema.ts
- readable-jira-comment.ts
- feature-handoff.ts
- json-layers.ts
- TicketJob
- cost-ledger.ts
- poll-timings.ts
- backlog-promotion.ts
- session-bridge.ts
- harness-baseline.ts
- app-config.ts
- replay.ts
- sanitize
- retire-backlogged.ts
- resume-control.ts
- currentAssignment
- preflight-pr-read.ts
- request.ts
- pre-push-boundary.ts
- session-context-file.ts
- transport.ts
- source-scan-archive.ts
- CommandFailure
- session-scope.ts
- Ticket
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- release-marker-policy.ts
- telemetry/report.ts
- prompts/conversations.ts
- cms-source-coverage.ts
- inspect.ts
- compare-handoffs.ts
- return-to-pickup.ts
- excerpts.ts
- pre-tool-command-inventory.ts
- ref_node_child_process
- pre-tool-vendor-readback.ts
- retired-completion.ts
- repair-publisher.ts
- RecoveryReadEvidence
- push-credentials.ts
- claude-session-inventory.ts
- control-store.ts
- repoRoot
- audit.ts
- reconcile-merges.cjs
- ServiceHealthPanel.tsx
- refresh-issue-state.cjs
- deployment-fence.ts
- bare-value.ts
- pnpm-age-violation.ts
- admit-improvement.ts
- spawn-command.ts
- workKey
- readBoundedNoFollowSync
- accept-stage-result.ts
- wait-idle.ts
- security.ts
- unblock-brief.ts
- remove-candidate.ts
- proof-comment.ts
- call-ledger.ts
- validate_pr_body.cjs
- unsent-time.ts
- command-registry.ts
- LessonReviewState.tsx
- connectWith
- extract-worker.mjs
- interrupted-run-note.ts
- validate_wiki_pr_body.cjs
- salvage-worktree.ts
- install-service.mjs
- metadata-park-words.ts
- marker-correction.ts
- ticket-evidence.ts
- save-report.ts
- JiraWorklogTransport
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- history-archive.ts
- SessionBridge
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- agents.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 676 edges
2. `TicketJob` - 403 edges
3. `digest()` - 279 edges
4. `GitHubDelivery` - 217 edges
5. `command()` - 190 edges
6. `holdReason()` - 183 edges
7. `currentAssignment()` - 168 edges
8. `OfficeSnapshot` - 150 edges
9. `StageResult` - 145 edges
10. `workKey()` - 139 edges

## Surprising Connections (you probably didn't know these)
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `apply()` --indirect_call--> `note()`  [INFERRED]
  src/conversations/OutboxSavedImplementation.tsx → server/jira-azure/parking/resume-parked.ts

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

## Communities (215 total, 9 thin omitted)

### Community 0 - "config.ts"
Cohesion: 0.10
Nodes (46): featureItemComplete(), reconcileFeatureCompletion(), currentApproval(), featureGate(), predecessorComplete(), helperTelemetry(), DELAYS, MAX_EXECUTIONS (+38 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (44): SlackResultSchema, SlackVerificationSchema, pendingQuotaWriter(), candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT (+36 more)

### Community 2 - "digest"
Cohesion: 0.05
Nodes (119): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+111 more)

### Community 3 - "board-preflight.ts"
Cohesion: 0.11
Nodes (51): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), restoreBlockedDecision(), assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation(), blockedBoardEpisodeId(), blockedBoardHistory() (+43 more)

### Community 4 - "repair-selection.ts"
Cohesion: 0.07
Nodes (42): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+34 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (58): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+50 more)

### Community 6 - "report-evidence.ts"
Cohesion: 0.18
Nodes (19): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+11 more)

### Community 7 - "ref_zod"
Cohesion: 0.04
Nodes (103): citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+95 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (98): jiraQueueProgress(), nextStage(), failedCheckUrl(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+90 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (70): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+62 more)

### Community 10 - "github-delivery.ts"
Cohesion: 0.05
Nodes (97): writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, runHarnessStage(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+89 more)

### Community 11 - "Library.tsx"
Cohesion: 0.10
Nodes (34): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+26 more)

### Community 12 - "Goals.tsx"
Cohesion: 0.13
Nodes (23): officeDate(), SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus (+15 more)

### Community 13 - "intent.ts"
Cohesion: 0.10
Nodes (29): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+21 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (103): effectiveParkPickup(), assertRefusalInputs(), candidateMatches(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded() (+95 more)

### Community 15 - "provider-observation.ts"
Cohesion: 0.13
Nodes (27): az(), resumeAfterSignIn(), retryReadOnlyStops(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE (+19 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (85): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), releaseSoundEvents (+77 more)

### Community 17 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (93): unreplayableQuotaWriter(), restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter (+85 more)

### Community 19 - "Execute"
Cohesion: 0.10
Nodes (38): Execute, readBackOrThrow(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+30 more)

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.12
Nodes (29): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), finishedSubjectResolution(), concernsInvestigation() (+21 more)

### Community 21 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (49): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+41 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.05
Nodes (81): capabilityBlockedReviews(), latestReviews(), decidedFor(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, digest() (+73 more)

### Community 23 - "assignments.ts"
Cohesion: 0.08
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+21 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (70): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+62 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (78): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, activeMetadataPark(), finishMetadataPark(), startMetadataParkReadBack() (+70 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.09
Nodes (40): TelemetryReport, displayAgentTask(), githubStageLabels, LiveAgentTask(), Props, RunningTask(), text(), Agent (+32 more)

### Community 27 - "team-conversation-pump.ts"
Cohesion: 0.10
Nodes (38): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+30 more)

### Community 28 - "ref_node_crypto"
Cohesion: 0.04
Nodes (106): packedConsumerPnpmRepair(), sha256(), approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder() (+98 more)

### Community 29 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+16 more)

### Community 30 - "index.ts"
Cohesion: 0.05
Nodes (53): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+45 more)

### Community 31 - "deploy.ts"
Cohesion: 0.09
Nodes (60): absentAdmission(), compareAdmissions(), abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS, append() (+52 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.09
Nodes (54): withoutElapsed(), CameraBookmark, restoreBookmark(), Avatar(), AzureWall(), Box(), Chair(), Coworker() (+46 more)

### Community 33 - "owner-merged-stopped.ts"
Cohesion: 0.15
Nodes (22): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+14 more)

### Community 34 - "incidents.ts"
Cohesion: 0.09
Nodes (45): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, incidentId(), details(), frozenKey() (+37 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.04
Nodes (97): currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+89 more)

### Community 36 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (72): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+64 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "Store"
Cohesion: 0.04
Nodes (40): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate() (+32 more)

### Community 39 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (55): original(), assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+47 more)

### Community 40 - "Outbox.tsx"
Cohesion: 0.08
Nodes (33): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+25 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+47 more)

### Community 42 - "restore-artifacts.ts"
Cohesion: 0.07
Nodes (65): project, [projectId, jobId, ...extra], privateInventory(), project, backupDependencies(), record(), RecoveryDependency, backupObserver() (+57 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (57): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), jiraRepairable() (+49 more)

### Community 44 - "reconcileGitHubWrite"
Cohesion: 0.14
Nodes (31): BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), NOT_AT_TARGET, basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+23 more)

### Community 45 - "projectPolicy"
Cohesion: 0.11
Nodes (30): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+22 more)

### Community 46 - "deploy-command.ts"
Cohesion: 0.09
Nodes (44): CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf() (+36 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.10
Nodes (31): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+23 more)

### Community 48 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 49 - "telemetry.ts"
Cohesion: 0.11
Nodes (24): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+16 more)

### Community 50 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (48): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same() (+40 more)

### Community 51 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (44): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), dashboardBindings (+36 more)

### Community 52 - "coordination.ts"
Cohesion: 0.06
Nodes (28): requeueSpentPreflight(), savePickup(), busy(), placedAfterStop(), requeueReturned(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint() (+20 more)

### Community 53 - "command.ts"
Cohesion: 0.09
Nodes (37): checkIncidents(), incident, ledger, ObservedIncident, Owners, subject, checkpoint(), remember() (+29 more)

### Community 54 - "MaintenanceRun"
Cohesion: 0.10
Nodes (35): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview() (+27 more)

### Community 55 - "EffectIntent"
Cohesion: 0.07
Nodes (67): coveredIssueReadback(), closure(), comment(), observeCoveredAlert(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+59 more)

### Community 56 - "setup-stop-cap.ts"
Cohesion: 0.11
Nodes (28): readbackDispatchGuidance(), waitText(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run, SAVE_REFUSALS (+20 more)

### Community 57 - "call-scope.ts"
Cohesion: 0.06
Nodes (53): failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded(), bindGitHubRunner() (+45 more)

### Community 58 - "shared.ts"
Cohesion: 0.03
Nodes (104): readBoundRecovery(), readBoundResult(), inspect(), outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate() (+96 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.13
Nodes (39): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+31 more)

### Community 60 - "project-graphql.ts"
Cohesion: 0.07
Nodes (72): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+64 more)

### Community 61 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (41): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+33 more)

### Community 62 - "follow-production.ts"
Cohesion: 0.16
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 63 - "activeEffectId"
Cohesion: 0.08
Nodes (49): hasLaneEffect(), readBackLegacyLane(), Route, protectedAlertOriginal(), recognized, deliveryHumanHeld(), activeEffectId(), HarnessEffect (+41 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (54): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+46 more)

### Community 65 - "record-trigger.ts"
Cohesion: 0.10
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 66 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (24): previouslyAssigned(), actionable(), affectedScopes, assignedAsExpected(), Finding, findingFields, handoffFinding(), handoffIssue() (+16 more)

### Community 67 - "writer-admission.ts"
Cohesion: 0.16
Nodes (30): pendingCoveredBinding(), implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim() (+22 more)

### Community 68 - "record-trigger.ts"
Cohesion: 0.09
Nodes (37): bindLegacyRetries(), LEGACY_LIMIT, LEARNING_BASELINES, clip(), maintenanceBlockedId(), MaintenanceCandidate, maintenanceCandidates(), maintenanceCompletedId() (+29 more)

### Community 69 - "weekly-rollup.ts"
Cohesion: 0.11
Nodes (31): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck() (+23 more)

### Community 70 - "officeTime"
Cohesion: 0.07
Nodes (106): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, FeatureList() (+98 more)

### Community 71 - "sign-in-unpark.ts"
Cohesion: 0.16
Nodes (20): MAX_SIGN_IN_UNPARKS, waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), signInWait(), isSetupStop(), BrowserPage (+12 more)

### Community 72 - "maintenance/maintenance.ts"
Cohesion: 0.09
Nodes (25): qualify(), maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+17 more)

### Community 73 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (10): JiraFeaturePublisher, Assignment, contentSchema(), JiraIssuePublisher, jiraText(), Transition, jiraRecord(), descriptionPreimage() (+2 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (79): AlertContext, AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig() (+71 more)

### Community 75 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+21 more)

### Community 76 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (49): CommentReceipt, ProofComment, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), QualifyEntry, assertSavedTrial() (+41 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.09
Nodes (52): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+44 more)

### Community 79 - "publish-pr.ts"
Cohesion: 0.10
Nodes (33): retryRead(), publicationClosingQuery, pushArguments(), createdContentSha256(), assertExistingPublication(), ExistingPublicationConflict, assertDraftClaimHistory(), linkDraftIssue() (+25 more)

### Community 80 - "brain-maintenance.ts"
Cohesion: 0.17
Nodes (13): BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES, neverStarted() (+5 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 82 - "jira-stage.ts"
Cohesion: 0.10
Nodes (30): jiraChatPrompt(), intakeMembership(), movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructionsFor(), REVIEW_FINDINGS_RULE, reviewedPlanGuidance() (+22 more)

### Community 83 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (37): nextAttemptAt(), consecutiveReadOnlyStops(), localReadContractStop(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), recordedReadOnlyStop(), Run (+29 more)

### Community 84 - ".getEffect"
Cohesion: 0.12
Nodes (34): MergeNotifications, settleNotLanded(), resolveBlockedTransition(), findComment(), readIssue(), commentDecision(), commentRefused(), decisionComment() (+26 more)

### Community 85 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (17): [cmd,...rawArgs], AppTrialCommandIO, StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+9 more)

### Community 86 - "run-accounting.ts"
Cohesion: 0.07
Nodes (48): BoundedRead, readBoundedNoFollow(), attributedThread(), backfillClaudeCost(), CompletionReader, add(), CodexRequest, CodexTokens (+40 more)

### Community 87 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (32): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+24 more)

### Community 88 - "daily-cto.ts"
Cohesion: 0.06
Nodes (39): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+31 more)

### Community 89 - "store.ts"
Cohesion: 0.04
Nodes (55): [id, job, ...extra], project, ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads (+47 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (92): lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile() (+84 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - "jira-to-do.ts"
Cohesion: 0.09
Nodes (50): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail() (+42 more)

### Community 93 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 94 - "write-boundary.ts"
Cohesion: 0.14
Nodes (28): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), operatorRollbackCredential(), GitHubIdentityRuntime, privateIdentity() (+20 more)

### Community 95 - "quota/reconcile.ts"
Cohesion: 0.28
Nodes (13): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+5 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "draft-provenance.ts"
Cohesion: 0.12
Nodes (27): maintenanceVerifiedDraft(), readRejection(), closeoutRequestResolved(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+19 more)

### Community 98 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 101 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (30): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+22 more)

### Community 102 - "linked-pickup.ts"
Cohesion: 0.10
Nodes (50): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+42 more)

### Community 103 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 104 - "credential-spans.ts"
Cohesion: 0.07
Nodes (36): BareValue, AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE (+28 more)

### Community 105 - "github.ts"
Cohesion: 0.09
Nodes (29): boardReadFailure(), GitHubMonitor, issueBoardValue(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES (+21 more)

### Community 106 - "coordination-pump.ts"
Cohesion: 0.20
Nodes (17): admitQueuedReview(), dependencyCompletionKey(), observePrerequisites(), BrainFollowup, reconcileContinuations(), pruneCompletedReads(), READ_OPERATIONS, RETAINED_PER_ACTION (+9 more)

### Community 107 - "backup-stores.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+13 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "continue-ownership-read.ts"
Cohesion: 0.18
Nodes (18): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadSource(), ReadOwnershipCandidate (+10 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.10
Nodes (22): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+14 more)

### Community 113 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 114 - "Offices"
Cohesion: 0.12
Nodes (4): QuestionNotifications, InFlightOperations, deliveryTeamQueue(), Offices

### Community 115 - "knowledge.ts"
Cohesion: 0.06
Nodes (53): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), distinct() (+45 more)

### Community 116 - "work.ts"
Cohesion: 0.07
Nodes (39): compatible(), DependencyStores, issueKey(), PrerequisiteSchema, PrerequisitesSchema, validatePrerequisites(), completedClosure(), retirable() (+31 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 118 - "source-review-boundary.ts"
Cohesion: 0.19
Nodes (18): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+10 more)

### Community 119 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (43): guidanceExcerpt(), officeKnowledgeSnapshot(), lessonForProject(), INSTALLED, installedLesson(), Bucket, LESSON_LIMIT, lessonPurpose() (+35 more)

### Community 120 - "original-git.ts"
Cohesion: 0.11
Nodes (44): readQuotaCandidate(), boundedOutput(), Classification, ClassifyInput, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption() (+36 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 122 - ".emit"
Cohesion: 0.07
Nodes (49): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+41 more)

### Community 123 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 124 - "readable-jira-comment.ts"
Cohesion: 0.18
Nodes (17): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+9 more)

### Community 125 - "feature-handoff.ts"
Cohesion: 0.18
Nodes (19): deliveryIntakeBlocker(), intakeControls(), appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues() (+11 more)

### Community 126 - "json-layers.ts"
Cohesion: 0.14
Nodes (18): apostropheEnd(), credentialSpans(), labelBefore(), nameEnd(), nonStringSpans(), ordered(), quotedEnd(), quotedSpans() (+10 more)

### Community 127 - "TicketJob"
Cohesion: 0.04
Nodes (103): repositoryOf(), Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), assertDeliveryMayMutate(), HarnessControl (+95 more)

### Community 128 - "cost-ledger.ts"
Cohesion: 0.14
Nodes (30): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+22 more)

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "backlog-promotion.ts"
Cohesion: 0.20
Nodes (19): refreshBacklogPromotionOutbox(), markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore, promotionEffects() (+11 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "app-config.ts"
Cohesion: 0.10
Nodes (30): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+22 more)

### Community 134 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 135 - "sanitize"
Cohesion: 0.07
Nodes (33): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+25 more)

### Community 136 - "retire-backlogged.ts"
Cohesion: 0.14
Nodes (23): initialBacklog(), initialManualStart(), recordCandidateCleanup(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), harnessStageResult() (+15 more)

### Community 137 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 138 - "currentAssignment"
Cohesion: 0.07
Nodes (52): recoverCTOInput(), adoptedQuotaWriter(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, incompleteDeliveryWriters(), gateRegisteredDelivery(), resolveDeliveryWork() (+44 more)

### Community 139 - "preflight-pr-read.ts"
Cohesion: 0.12
Nodes (26): buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation(), PRRead (+18 more)

### Community 140 - "request.ts"
Cohesion: 0.08
Nodes (63): NOT_LANDED_SETTLE_MS, MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), harnessMayMerge() (+55 more)

### Community 141 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.27
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, MAX_CONTEXT_READ_MS, sameContextFile() (+4 more)

### Community 143 - "transport.ts"
Cohesion: 0.11
Nodes (23): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+15 more)

### Community 144 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+14 more)

### Community 145 - "CommandFailure"
Cohesion: 0.09
Nodes (26): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+18 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "Ticket"
Cohesion: 0.18
Nodes (15): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+7 more)

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 150 - "plans.cjs"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 151 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 153 - "prompts/conversations.ts"
Cohesion: 0.14
Nodes (14): ctoChatPrompt(), itChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, intakeEnumeration(), jiraIntakePrompt() (+6 more)

### Community 154 - "cms-source-coverage.ts"
Cohesion: 0.16
Nodes (17): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), canonicalObservationTime(), cmsSourceCoverageView() (+9 more)

### Community 155 - "inspect.ts"
Cohesion: 0.14
Nodes (19): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+11 more)

### Community 156 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 157 - "return-to-pickup.ts"
Cohesion: 0.20
Nodes (16): assertReturnEffect(), attemptedReturn(), readAttemptedReturn(), reconcileReturnComment(), reconcileReturnLane(), returnLaneTarget(), checking, MAX_RELEASE_UNPARKS (+8 more)

### Community 158 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 159 - "pre-tool-command-inventory.ts"
Cohesion: 0.20
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+6 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.17
Nodes (23): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+15 more)

### Community 162 - "retired-completion.ts"
Cohesion: 0.12
Nodes (19): BrainStatusSchema, identity, brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), completion (+11 more)

### Community 163 - "repair-publisher.ts"
Cohesion: 0.21
Nodes (7): InstallationTokens, RepairAction, Bot, Access, repairPublisher(), RepairTransport, Request

### Community 165 - "push-credentials.ts"
Cohesion: 0.31
Nodes (11): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+3 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "control-store.ts"
Cohesion: 0.19
Nodes (8): DATA, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 168 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 169 - "audit.ts"
Cohesion: 0.08
Nodes (43): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+35 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "ServiceHealthPanel.tsx"
Cohesion: 0.16
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+12 more)

### Community 172 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 173 - "deployment-fence.ts"
Cohesion: 0.26
Nodes (6): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceRouteContext

### Community 174 - "bare-value.ts"
Cohesion: 0.30
Nodes (14): bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt(), SIMPLE (+6 more)

### Community 175 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.30
Nodes (10): admitImprovement(), improvementEligible(), improvementManifest(), improvementMarker(), improvementProvider(), linkedRepairGap(), IMPROVEMENT_POLICY, queueImprovements() (+2 more)

### Community 177 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 178 - "workKey"
Cohesion: 0.03
Nodes (204): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+196 more)

### Community 179 - "readBoundedNoFollowSync"
Cohesion: 0.18
Nodes (17): savedStageCompletion(), done(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha() (+9 more)

### Community 180 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (82): currentBoundWorker(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), draftNoteIds() (+74 more)

### Community 181 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 182 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 183 - "unblock-brief.ts"
Cohesion: 0.53
Nodes (5): clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief()

### Community 184 - "remove-candidate.ts"
Cohesion: 0.20
Nodes (15): interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging, removedRoot(), CandidateRemoval (+7 more)

### Community 185 - "proof-comment.ts"
Cohesion: 0.47
Nodes (11): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId() (+3 more)

### Community 186 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 189 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 190 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 191 - "connectWith"
Cohesion: 0.44
Nodes (4): connectWith(), data(), envelope(), JiraWorklogs

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "interrupted-run-note.ts"
Cohesion: 0.46
Nodes (6): capacityInterruptedRun(), providerSaid(), applies(), interruptedRunNote(), placeholder(), withoutInterruptedResult()

### Community 194 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 195 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 196 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 197 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 198 - "marker-correction.ts"
Cohesion: 0.07
Nodes (66): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+58 more)

### Community 199 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (30): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+22 more)

### Community 200 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 212 - "SessionBridge"
Cohesion: 0.18
Nodes (11): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT, SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity() (+3 more)

### Community 213 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 215 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 217 - "agents.ts"
Cohesion: 0.07
Nodes (35): ConversationResultSchema, followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, defaultPickupStatus(), canFileGithubIssue() (+27 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `config.ts`, `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `ref_zod`, `OfficeSnapshot`, `run-retrospective.ts`, `github-delivery.ts`, `intent.ts`, `decide-review.ts`, `provider-observation.ts`, `resume-arrivals.ts`, `Execute`, `investigations/ledger.ts`, `judge-resumes.ts`, `stopped-record.ts`, `assignments.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `team-conversation-pump.ts`, `ref_node_crypto`, `owner-merged-stopped.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `source-review-evidence.ts`, `pr-observation-graphql.ts`, `restore-artifacts.ts`, `ticket-stage-runner.ts`, `reconcileGitHubWrite`, `projectPolicy`, `cms-handoff/capture.ts`, `run.ts`, `github/issue-publication.ts`, `assignment-poll.ts`, `coordination.ts`, `command.ts`, `MaintenanceRun`, `EffectIntent`, `setup-stop-cap.ts`, `shared.ts`, `repair-activation.ts`, `project-graphql.ts`, `follow-production.ts`, `activeEffectId`, `scheduled-captures.ts`, `accessibility-sources.ts`, `writer-admission.ts`, `record-trigger.ts`, `weekly-rollup.ts`, `sign-in-unpark.ts`, `maintenance/maintenance.ts`, `jira-azure/issue-publication.ts`, `trial-comment.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `jira-stage.ts`, `read-only-stop.ts`, `.getEffect`, `controller-runtime.ts`, `run-accounting.ts`, `covered-alert/observe.ts`, `daily-cto.ts`, `store.ts`, `indeterminate`, `jira-to-do.ts`, `write-boundary.ts`, `quota/reconcile.ts`, `draft-provenance.ts`, `time-scope.ts`, `observe-github-merges.ts`, `identity-runtime.ts`, `linked-pickup.ts`, `interrupted-work-recovery.ts`, `github.ts`, `continue-ownership-read.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `knowledge.ts`, `work.ts`, `source-review-boundary.ts`, `lesson-selection.ts`, `original-git.ts`, `.emit`, `readable-jira-comment.ts`, `feature-handoff.ts`, `TicketJob`, `cost-ledger.ts`, `backlog-promotion.ts`, `sanitize`, `retire-backlogged.ts`, `currentAssignment`, `preflight-pr-read.ts`, `request.ts`, `CommandFailure`, `Ticket`, `prompts/conversations.ts`, `inspect.ts`, `return-to-pickup.ts`, `pre-tool-vendor-readback.ts`, `retired-completion.ts`, `repair-publisher.ts`, `push-credentials.ts`, `control-store.ts`, `ServiceHealthPanel.tsx`, `admit-improvement.ts`, `workKey`, `readBoundedNoFollowSync`, `accept-stage-result.ts`, `remove-candidate.ts`, `proof-comment.ts`, `unsent-time.ts`, `interrupted-run-note.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `agents.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10491659350307288 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `worker-runtime.ts`, `digest`, `board-preflight.ts`, `HistoryRefusal`, `retire-backlogged.ts`, `run-retrospective.ts`, `github-delivery.ts`, `currentAssignment`, `request.ts`, `OfficeSnapshot`, `decide-review.ts`, `App.tsx`, `CommandFailure`, `resume-arrivals.ts`, `Execute`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `inspect.ts`, `team-conversation-pump.ts`, `return-to-pickup.ts`, `owner-merged-stopped.ts`, `scheduled-work.ts`, `blocker-followups.ts`, `Store`, `ticket-stage-runner.ts`, `reconcileGitHubWrite`, `workKey`, `accept-stage-result.ts`, `coordination.ts`, `MaintenanceRun`, `EffectIntent`, `remove-candidate.ts`, `proof-comment.ts`, `shared.ts`, `call-scope.ts`, `project-graphql.ts`, `activeEffectId`, `writer-admission.ts`, `record-trigger.ts`, `marker-correction.ts`, `sign-in-unpark.ts`, `officeTime`, `readiness/failed-check-diagnosis.ts`, `recovery-read-scope.ts`, `publish-pr.ts`, `covered-alert/observe.ts`, `store.ts`, `index.tsx`, `quota/reconcile.ts`, `draft-provenance.ts`, `observe-github-merges.ts`, `linked-pickup.ts`, `interrupted-work-recovery.ts`, `coordination-pump.ts`, `work.ts`, `original-git.ts`, `feature-handoff.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056314699792960665 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `config.ts`, `cost-ledger.ts`, `worker-runtime.ts`, `ref_zod`, `retire-backlogged.ts`, `resume-control.ts`, `github-delivery.ts`, `preflight-pr-read.ts`, `currentAssignment`, `intent.ts`, `provider-observation.ts`, `source-scan-archive.ts`, `CommandFailure`, `Ticket`, `assignments.ts`, `ref_node_crypto`, `service-health.ts`, `index.ts`, `pre-tool-command-inventory.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `retired-completion.ts`, `scheduled-work.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `reconcileGitHubWrite`, `projectPolicy`, `deploy-command.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `workKey`, `github/issue-publication.ts`, `accept-stage-result.ts`, `command.ts`, `coordination.ts`, `EffectIntent`, `remove-candidate.ts`, `call-scope.ts`, `shared.ts`, `project-graphql.ts`, `deploy-plan.ts`, `command-registry.ts`, `activeEffectId`, `connectWith`, `accessibility-sources.ts`, `salvage-worktree.ts`, `weekly-rollup.ts`, `marker-correction.ts`, `ticket-evidence.ts`, `maintenance/maintenance.ts`, `jira-azure/issue-publication.ts`, `jira-time.ts`, `publish-pr.ts`, `brain-maintenance.ts`, `controller-runtime.ts`, `store.ts`, `agents.ts`, `jira-to-do.ts`, `draft-provenance.ts`, `identity-runtime.ts`, `github.ts`, `continue-ownership-read.ts`, `session-bridge.ts`, `work.ts`, `original-git.ts`, `.emit`, `readable-jira-comment.ts`, `TicketJob`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `digest` be split into smaller, more focused modules?**
  _Cohesion score 0.04942352656615335 - nodes in this community are weakly interconnected._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11011904761904762 - nodes in this community are weakly interconnected._