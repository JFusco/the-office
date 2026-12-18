# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2025 files · ~924,392 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11364 nodes · 53322 edges · 212 communities (205 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1618 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6166ca7d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- Role
- .getEffect
- officeTime
- incidents/routes.ts
- digest
- agents.ts
- scan.ts
- Button
- run-retrospective.ts
- resume-control.ts
- delivery-retry.ts
- follow-deploy.ts
- holdReason
- App.tsx
- incidents.ts
- conversations/conversations.ts
- coordination.ts
- decide-review.ts
- github/issue-publication.ts
- DrawerTopic.tsx
- repair-activation.ts
- restart-writer.ts
- index.ts
- handsOff
- observe-github-merges.ts
- observe-prs.ts
- display-check.ts
- tracking-issue.ts
- recover-native.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- weekly-rollup.ts
- knowledge.ts
- rate-limit-samples.ts
- ServiceHealthPanel.tsx
- ref_node_sqlite
- Ticket
- ticket-stage-runner.ts
- change-scope.ts
- service-health.ts
- authorization.ts
- stopped-record.ts
- recovery-route.ts
- requireProof
- local-config.ts
- MapView.tsx
- github-readiness.ts
- pilot-delivery.ts
- source-scan-archive.ts
- own-work.ts
- accessibility-sources.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- goal-reviews.ts
- readiness/failed-check-diagnosis.ts
- verify-retirement.ts
- Execute
- .run
- hasUncertainEffects
- pnpm-age-violation.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- plan-handoff.ts
- indeterminate
- features/workflow.ts
- offices.ts
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- classify-marked-commits.ts
- audit.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- pre-tool-vendor-readback.ts
- spawn-command.ts
- bot-redo/ledger.ts
- cms-handoff/capture.ts
- .save
- shared.ts
- call-scope.ts
- assignment-poll.ts
- .emit
- time-readback.ts
- scheduler.ts
- features/commands.ts
- it-specialist.ts
- source-review-evidence.ts
- jira-reads.ts
- request.ts
- snapshot-stores.ts
- Goals.tsx
- ref_node_crypto
- cto-collector.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- launch-profile.ts
- scheduled-features.ts
- Store
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- TelemetryPanel.tsx
- goal-evidence.ts
- it-report.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- cms-handoff/selection.ts
- publish-refresh.cjs
- RecoveryReadEvidence
- features.ts
- pre-tool-vendor-proof.ts
- provider-evidence.ts
- push-credentials.ts
- follow-office.ts
- lifecycle/contract.ts
- call-ledger.ts
- OfficeProject
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- WorkerRuntime
- timed-statements.ts
- checkout-status.ts
- outbox.ts
- copy.ts
- store/effects.ts
- publisher-wait.ts
- preferences-store.ts
- recover-read-only.ts
- scoped-reads.ts
- github-context.ts
- time-ledger.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- project-settings-summary.ts
- work.ts
- claude-session-inventory.ts
- recover-source-scan.ts
- session-inventory-worker.ts
- covered-alert/observe.ts
- CommandFailure
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- SessionBridge
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- wiki-check.ts
- telemetry.ts
- DeploymentFence
- ref_node_path
- jira-plan-gate.ts
- reuse-quality.mjs
- delivery-repairs.ts
- schema-refusal.ts
- release-marker-policy.ts
- TicketJob
- workflow-log/capture.ts
- pre-tool-command-inventory.ts
- telemetry/report.ts
- validate_pr_body.cjs
- windowFor
- cost-ledger.ts
- office-qa-handoff.ts
- continue-ownership-read.ts
- metadataCarriedAdvisoryIds
- pr-conversation-comment.ts
- serve-graph.cjs
- currentAssignment
- accept-stage-result.ts
- remove-candidate.ts
- incident-command.ts
- source-comparison-packet.ts
- record-push.ts
- restoreInPlace
- github-check-selection.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- index.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- transport.ts
- jiraBinding

## God Nodes (most connected - your core abstractions)
1. `Store` - 788 edges
2. `TicketJob` - 432 edges
3. `digest()` - 355 edges
4. `command()` - 243 edges
5. `GitHubDelivery` - 228 edges
6. `holdReason()` - 201 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 169 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 150 edges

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

## Communities (212 total, 7 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.09
Nodes (50): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), AssessmentSignals, readEvidence(), helperTelemetry(), planningContext() (+42 more)

### Community 1 - "Role"
Cohesion: 0.11
Nodes (39): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+31 more)

### Community 2 - ".getEffect"
Cohesion: 0.05
Nodes (133): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+125 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (115): clockOptions, day, Instant, milliseconds, minutes, OFFICE_TIME_ZONE, officeTime(), seconds (+107 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (54): CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+46 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (124): assertParkDecision(), assertParkLocal(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), verifyPublishedMetadataComment() (+116 more)

### Community 6 - "agents.ts"
Cohesion: 0.03
Nodes (100): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt() (+92 more)

### Community 7 - "scan.ts"
Cohesion: 0.06
Nodes (83): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+75 more)

### Community 8 - "Button"
Cohesion: 0.04
Nodes (100): TeamView, lessonDecisionState(), ctoInputFailure(), OutboxCTOInput(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply() (+92 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (159): bindLegacyRetries(), LEGACY_LIMIT, Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger (+151 more)

### Community 10 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 11 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (51): decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+43 more)

### Community 12 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (76): runningRevision(), runningRevision(), DATA, runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input (+68 more)

### Community 13 - "holdReason"
Cohesion: 0.03
Nodes (231): readOriginalWriter(), inventory(), readArtifact(), requireProof(), PrerequisitesSchema, closeoutReceipt(), resumeReviewedMerge(), refreshMergeReview() (+223 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (62): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+54 more)

### Community 15 - "incidents.ts"
Cohesion: 0.05
Nodes (90): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+82 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (33): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+25 more)

### Community 17 - "coordination.ts"
Cohesion: 0.04
Nodes (78): MergeNotifications, ATTEMPT_DELAYS_MS, coveredAuthority(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission() (+70 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (95): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles (+87 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (42): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+34 more)

### Community 20 - "DrawerTopic.tsx"
Cohesion: 0.06
Nodes (49): createConversationDrafts(), BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+41 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (88): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+80 more)

### Community 22 - "restart-writer.ts"
Cohesion: 0.08
Nodes (40): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+32 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (69): Link, linkFeature(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices (+61 more)

### Community 24 - "handsOff"
Cohesion: 0.06
Nodes (85): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext, IntakeRequest (+77 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "observe-prs.ts"
Cohesion: 0.08
Nodes (44): queueMergeNotice(), notOwned(), resumeProviderReviews(), mergedByOwner(), observe(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects() (+36 more)

### Community 27 - "display-check.ts"
Cohesion: 0.05
Nodes (74): sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+66 more)

### Community 28 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (79): observeCoveredAlert(), fixedPrewriter(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+71 more)

### Community 29 - "recover-native.ts"
Cohesion: 0.10
Nodes (34): BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR, publishedWorkCleanedUp() (+26 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (43): absent(), IncidentLedger, isOpen(), boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress() (+35 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (59): initiativePolicy, proposalIssue(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+51 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (107): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+99 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (83): restartStoppedWriters(), unchangedSinceAccepted(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), WRITER_STAGES, writerRestartCandidate() (+75 more)

### Community 35 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (42): curateLesson(), Curation, CurationAction, curationTarget(), mergeEvidence(), normalizeStatement(), preservesLesson(), deliveryMetrics() (+34 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.02
Nodes (222): DeclaredReviewInput, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), knowledgeActivity(), knowledgeActivityPage(), assessments() (+214 more)

### Community 37 - "rate-limit-samples.ts"
Cohesion: 0.10
Nodes (14): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+6 more)

### Community 38 - "ServiceHealthPanel.tsx"
Cohesion: 0.15
Nodes (23): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), DailyCTOSummary, officeDate(), Investigations(), itAgent(), itDiagnostics() (+15 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): assessmentSubject(), originalWriter(), privateInventory(), project, backupDependencies(), record(), RecoveryDependency, backupObserver() (+55 more)

### Community 40 - "Ticket"
Cohesion: 0.13
Nodes (15): carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Document, document(), isAccessOnlyPlan(), settledAccessOnlyState() (+7 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (54): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+46 more)

### Community 42 - "change-scope.ts"
Cohesion: 0.11
Nodes (33): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+25 more)

### Community 43 - "service-health.ts"
Cohesion: 0.14
Nodes (19): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, ProviderStatusChecks, claudeSignedOut() (+11 more)

### Community 44 - "authorization.ts"
Cohesion: 0.06
Nodes (93): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), checkEmployeeTarget(), employeeTargetChanged, hasSource() (+85 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.05
Nodes (82): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait() (+74 more)

### Community 46 - "recovery-route.ts"
Cohesion: 0.13
Nodes (22): planningOwner(), recoveryKey(), approval, binding, commit, entry, hash, hoursApproval() (+14 more)

### Community 47 - "requireProof"
Cohesion: 0.06
Nodes (88): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, fetchTransport(), OPERATOR_LOGIN (+80 more)

### Community 48 - "local-config.ts"
Cohesion: 0.07
Nodes (54): assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeMembership(), projectListScope() (+46 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.04
Nodes (81): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+73 more)

### Community 50 - "github-readiness.ts"
Cohesion: 0.21
Nodes (18): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), finishLeadReview() (+10 more)

### Community 51 - "pilot-delivery.ts"
Cohesion: 0.10
Nodes (66): admissionBlocker(), automaticPickupStatus(), promotionWait(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate() (+58 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 53 - "own-work.ts"
Cohesion: 0.10
Nodes (30): nextAttemptAt(), consecutiveReadOnlyStops(), applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop(), readOnlyStop() (+22 more)

### Community 54 - "accessibility-sources.ts"
Cohesion: 0.11
Nodes (31): GitHubOperations, writerRefused(), writerSuccessor(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding (+23 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 57 - "goal-reviews.ts"
Cohesion: 0.14
Nodes (20): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+12 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.19
Nodes (17): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+9 more)

### Community 59 - "verify-retirement.ts"
Cohesion: 0.16
Nodes (21): OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), assertOriginalClaims(), ClaimStore (+13 more)

### Community 60 - "Execute"
Cohesion: 0.27
Nodes (4): boundedOutput(), HistoryBudget, moveBranch(), Execute

### Community 61 - ".run"
Cohesion: 0.04
Nodes (74): dispatchExposure(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, files() (+66 more)

### Community 62 - "hasUncertainEffects"
Cohesion: 0.09
Nodes (44): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+36 more)

### Community 63 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (70): StatusWriteReceipt, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, advanceHistoricalPark(), inspectMetadataPark() (+62 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (88): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+80 more)

### Community 66 - "it-request.ts"
Cohesion: 0.16
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+55 more)

### Community 68 - "plan-handoff.ts"
Cohesion: 0.08
Nodes (52): cleanupRetiredCheckouts(), scheduleRetiredCheckout(), deliveryHumanHeld(), eligibleForPlanRecovery(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs() (+44 more)

### Community 69 - "indeterminate"
Cohesion: 0.10
Nodes (58): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+50 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.09
Nodes (47): approveFeature(), createFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+39 more)

### Community 71 - "offices.ts"
Cohesion: 0.05
Nodes (34): ConversationRetry, reconcileConversation(), QuestionNotifications, connectInitiative(), CommittedBrain, leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries() (+26 more)

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.07
Nodes (57): displayEnabled(), Loaded, parseUniqueJson(), selectedDisplay(), stat(), checkpoint(), remember(), exists() (+49 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.17
Nodes (28): Finding, spentHours(), ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication() (+20 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.05
Nodes (77): followupReadOnly(), vendorReadbackConversationHistory(), MOVED_ON_HANDOFF, movedOnHandoffResolution(), nativeDeliveryResolved(), handoff(), harperHandoff(), ordinaryHandoff() (+69 more)

### Community 75 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 77 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (27): Classification, ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory() (+19 more)

### Community 78 - "audit.ts"
Cohesion: 0.20
Nodes (17): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+9 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (52): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput, CorrectionOutcome (+44 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.06
Nodes (55): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+47 more)

### Community 82 - "pre-tool-vendor-readback.ts"
Cohesion: 0.23
Nodes (14): bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), finishVendorReadbackAlias(), localReply() (+6 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.20
Nodes (13): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), probeProcessGroup(), GIT_NETWORK, LIVE_PROVIDERS, liveReach() (+5 more)

### Community 84 - "bot-redo/ledger.ts"
Cohesion: 0.25
Nodes (14): MISSING_NATIVE_LINK, assertAutomationEffects(), belongsTo(), prefix(), redoBase(), redoEffects(), redoFor(), redoOf() (+6 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (63): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+55 more)

### Community 86 - ".save"
Cohesion: 0.07
Nodes (74): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+66 more)

### Community 87 - "shared.ts"
Cohesion: 0.03
Nodes (114): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, SessionRoots, WriterStore, DeliveryAuthorityInput (+106 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.09
Nodes (40): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+32 more)

### Community 89 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (97): currentOutbox(), refreshBacklogPromotionOutbox(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+89 more)

### Community 90 - ".emit"
Cohesion: 0.05
Nodes (59): channelNoticeAuthorized(), configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+51 more)

### Community 91 - "time-readback.ts"
Cohesion: 0.11
Nodes (27): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+19 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.15
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.22
Nodes (28): commandFeature(), reviewQuestions(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), PRIVATE_DRAFT_READY (+20 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.13
Nodes (27): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+19 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (69): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+61 more)

### Community 96 - "jira-reads.ts"
Cohesion: 0.07
Nodes (51): MAX_SIGN_IN_UNPARKS, waitingStep(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait() (+43 more)

### Community 97 - "request.ts"
Cohesion: 0.14
Nodes (35): accountedWrite(), publishedHead(), sha(), rebaseComment(), matchesRedo(), RedoPayload, retirePreparation(), checkboxArgs() (+27 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.18
Nodes (22): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+14 more)

### Community 99 - "Goals.tsx"
Cohesion: 0.13
Nodes (22): SendMessage, CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey() (+14 more)

### Community 100 - "ref_node_crypto"
Cohesion: 0.06
Nodes (50): assessmentDomain, hash, payload, row, ghLogCacheEvidence(), packedConsumerPnpmRepair(), sha256(), assetDownloader() (+42 more)

### Community 101 - "cto-collector.ts"
Cohesion: 0.26
Nodes (14): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+6 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (52): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns() (+44 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (70): investigatedRecord(), NO_RECORD, recoveryRecord(), followupRecord(), referInvestigation(), withoutProviderOccurrence(), workerPolicy, caseContext() (+62 more)

### Community 104 - "launch-profile.ts"
Cohesion: 0.23
Nodes (10): aclRecordHasGrant(), executableAclsExcludeGrants(), Inode, reader, config(), ghLaunchProfile(), verify(), image() (+2 more)

### Community 105 - "scheduled-features.ts"
Cohesion: 0.16
Nodes (21): featureById(), currentApproval(), featureGate(), predecessorComplete(), recoveryHeld(), FeaturePublisher, publishFeature(), DeliveryPreflight (+13 more)

### Community 106 - "Store"
Cohesion: 0.03
Nodes (107): ChannelSettings, ctoInputIdentityMatches(), ctoInputRecovered(), conversationResolved(), comparableSlackText(), labelIsUrl(), projectSlackDeliveries(), coherentSendReceipt() (+99 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.10
Nodes (36): retryRead(), publicationClosingQuery, publishedClosingIssues(), CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), createdContentSha256() (+28 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.16
Nodes (26): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+18 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (27): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+19 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (28): fs, main(), path, { spawnSync }, frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+20 more)

### Community 112 - "engine.ts"
Cohesion: 0.06
Nodes (20): noQuotaHold, ResumeProject, checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), assignProducedIssue() (+12 more)

### Community 113 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (41): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+33 more)

### Community 114 - "goal-evidence.ts"
Cohesion: 0.25
Nodes (11): githubPRDescription(), closingDirectives(), restPR(), azureGoalFacts(), azurePRDescription(), boundedEvidence(), collectAzureGoalDocuments(), EvidenceStore (+3 more)

### Community 115 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.16
Nodes (29): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned() (+21 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (20): readTranscript, readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession, ContextThread, contextThread() (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.10
Nodes (31): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexSessionContext() (+23 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.09
Nodes (23): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), queueGoalEvidenceRequest() (+15 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.07
Nodes (46): appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp, requireIssuer() (+38 more)

### Community 123 - "cms-handoff/selection.ts"
Cohesion: 0.31
Nodes (7): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId(), CMS_COVERAGE_SOURCE

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "RecoveryReadEvidence"
Cohesion: 0.10
Nodes (20): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+12 more)

### Community 126 - "features.ts"
Cohesion: 0.08
Nodes (41): normalizeRound(), FeatureApproval, FeatureAuthority, FeatureBaseline, FeatureDocument, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction (+33 more)

### Community 127 - "pre-tool-vendor-proof.ts"
Cohesion: 0.30
Nodes (13): bindOriginalMaintenanceWorkers(), assignment(), inOrder(), must(), nonExecutingVendorRecord(), OriginalMaintenanceWorker, proveOriginalVendorRejection(), recordTime() (+5 more)

### Community 128 - "provider-evidence.ts"
Cohesion: 0.12
Nodes (21): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+13 more)

### Community 129 - "push-credentials.ts"
Cohesion: 0.21
Nodes (13): KeychainKeySource, Execute, assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+5 more)

### Community 130 - "follow-office.ts"
Cohesion: 0.09
Nodes (34): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+26 more)

### Community 131 - "lifecycle/contract.ts"
Cohesion: 0.29
Nodes (10): At, Errno, errno(), GroupInventory, GroupProbe, Phase, Pid, groupInventory() (+2 more)

### Community 132 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 133 - "OfficeProject"
Cohesion: 0.18
Nodes (17): IntakeView, concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief() (+9 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.25
Nodes (11): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, sameContextFile() (+3 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (75): maintenancePolicies(), captureLearning(), captureMaintenanceStep(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark (+67 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.10
Nodes (43): keychainKeySource(), canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+35 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "WorkerRuntime"
Cohesion: 0.21
Nodes (3): FeatureReviewRunner, FeatureWorkflow, WorkerRuntime

### Community 142 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 143 - "checkout-status.ts"
Cohesion: 0.21
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace(), passive (+2 more)

### Community 144 - "outbox.ts"
Cohesion: 0.08
Nodes (42): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+34 more)

### Community 145 - "copy.ts"
Cohesion: 0.13
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 146 - "store/effects.ts"
Cohesion: 0.12
Nodes (19): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), TrialProvider, RepairAction, RepairTransport (+11 more)

### Community 147 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 150 - "scoped-reads.ts"
Cohesion: 0.22
Nodes (10): PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure() (+2 more)

### Community 151 - "github-context.ts"
Cohesion: 0.05
Nodes (111): cleanupDeliveryScratch(), scratchInstructions(), assertMayMutate(), assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions (+103 more)

### Community 152 - "time-ledger.ts"
Cohesion: 0.20
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, dueUnsent(), markUnsent() (+5 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): claudeScopeParser(), claudeSessionScope(), CLAUDE_TRANSCRIPTS, CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.15
Nodes (23): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+15 more)

### Community 157 - "project-settings-summary.ts"
Cohesion: 0.27
Nodes (9): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, officeConfigSummary(), projectSettingsSummary(), resolveProjectPolicy() (+1 more)

### Community 158 - "work.ts"
Cohesion: 0.09
Nodes (25): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+17 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (30): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+22 more)

### Community 161 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (60): assessOriginal(), privatePath(), assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+52 more)

### Community 163 - "CommandFailure"
Cohesion: 0.06
Nodes (41): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+33 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.10
Nodes (21): snapshot(), snapshotText(), redactedText(), comparableRow(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), withoutStartValues() (+13 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (105): displayBinding(), displayBySubject(), displayFailure(), displaySpec(), displaySpecs, authorizeRepair(), Check, diagnosisOnly() (+97 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.20
Nodes (16): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, isSourceReviewTarget(), LaunchContext, OpenSourceReview (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.18
Nodes (23): substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar() (+15 more)

### Community 172 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.07
Nodes (39): add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, readCodexRollout(), parseCodexRollout(), same() (+31 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 175 - "ref_node_path"
Cohesion: 0.03
Nodes (67): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), project, [projectId, jobId, ...extra], file, folder (+59 more)

### Community 176 - "jira-plan-gate.ts"
Cohesion: 0.53
Nodes (3): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.19
Nodes (11): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), { execFileSync }, hasCanonicalWikiBody() (+3 more)

### Community 178 - "delivery-repairs.ts"
Cohesion: 0.13
Nodes (30): removeAdoptedClone(), namedRepairIds(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure, assertCIRepairCurrent() (+22 more)

### Community 179 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "TicketJob"
Cohesion: 0.03
Nodes (132): BasePreflightBoardRetry, writerRestartInstruction(), writerRestartCounts(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), file (+124 more)

### Community 182 - "workflow-log/capture.ts"
Cohesion: 0.13
Nodes (25): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+17 more)

### Community 183 - "pre-tool-command-inventory.ts"
Cohesion: 0.23
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+6 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (28): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+20 more)

### Community 188 - "office-qa-handoff.ts"
Cohesion: 0.60
Nodes (4): OfficeQAHandoff, OfficeQAHandoffInput, OfficeQAHandoffRequest, QAOwnershipProof

### Community 189 - "continue-ownership-read.ts"
Cohesion: 0.21
Nodes (15): continueOwnershipRead(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState(), ownershipReadHistory(), ownershipReadSource() (+7 more)

### Community 190 - "metadataCarriedAdvisoryIds"
Cohesion: 1.00
Nodes (3): metadataCarriedAdvisoryIds(), ownedBefore(), reviewAdvisoryIds()

### Community 191 - "pr-conversation-comment.ts"
Cohesion: 0.31
Nodes (9): REBASE, rebaseArgs(), Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "currentAssignment"
Cohesion: 0.05
Nodes (96): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), candidateWorkspaceEnvironment(), deliveryAdmission(), adoptedQuotaWriter() (+88 more)

### Community 196 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (94): currentBoundWorker(), AlertContext, findingsBlock(), OPEN_FINDINGS_STOP, QA_STAGES, Reviewed, withoutReviewAdvisories(), draftNoteIds() (+86 more)

### Community 198 - "remove-candidate.ts"
Cohesion: 0.11
Nodes (36): initialManualStart(), recordCandidateCleanup(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), maintenanceCandidate(), assertCandidateDirectory(), candidateDirectoryIdentity() (+28 more)

### Community 199 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 200 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 201 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 202 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 203 - "github-check-selection.ts"
Cohesion: 0.16
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+19 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "index.tsx"
Cohesion: 0.06
Nodes (38): checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision (+30 more)

### Community 217 - "transport.ts"
Cohesion: 0.13
Nodes (17): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, auditGhOptions, ghConfigIsCurrent(), logArchiveLimit (+9 more)

### Community 218 - "jiraBinding"
Cohesion: 0.06
Nodes (47): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+39 more)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.transaction`, `.getEffect`, `incidents/routes.ts`, `digest`, `agents.ts`, `run-retrospective.ts`, `resume-control.ts`, `delivery-retry.ts`, `holdReason`, `incidents.ts`, `conversations/conversations.ts`, `coordination.ts`, `decide-review.ts`, `github/issue-publication.ts`, `repair-activation.ts`, `restart-writer.ts`, `index.ts`, `handsOff`, `observe-github-merges.ts`, `observe-prs.ts`, `tracking-issue.ts`, `recover-native.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `resume-arrivals.ts`, `weekly-rollup.ts`, `knowledge.ts`, `ServiceHealthPanel.tsx`, `ref_node_sqlite`, `Ticket`, `ticket-stage-runner.ts`, `authorization.ts`, `stopped-record.ts`, `recovery-route.ts`, `requireProof`, `github-readiness.ts`, `pilot-delivery.ts`, `own-work.ts`, `accessibility-sources.ts`, `scheduled-work.ts`, `goal-reviews.ts`, `readiness/failed-check-diagnosis.ts`, `verify-retirement.ts`, `.run`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `it-request.ts`, `plan-handoff.ts`, `indeterminate`, `features/workflow.ts`, `offices.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `classify-marked-commits.ts`, `marker-correction.ts`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `bot-redo/ledger.ts`, `cms-handoff/capture.ts`, `.save`, `shared.ts`, `assignment-poll.ts`, `.emit`, `time-readback.ts`, `scheduler.ts`, `features/commands.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `jira-reads.ts`, `request.ts`, `ref_node_crypto`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `scheduled-features.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `goal-evidence.ts`, `session-bridge.ts`, `write-boundary.ts`, `pre-tool-vendor-proof.ts`, `push-credentials.ts`, `OfficeProject`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `WorkerRuntime`, `outbox.ts`, `copy.ts`, `store/effects.ts`, `recover-read-only.ts`, `scoped-reads.ts`, `github-context.ts`, `time-ledger.ts`, `recover-source-scan.ts`, `covered-alert/observe.ts`, `CommandFailure`, `state-parts.ts`, `follow-operations.ts`, `SessionBridge`, `poll-timings.ts`, `source-review-boundary.ts`, `ref_node_path`, `jira-plan-gate.ts`, `delivery-repairs.ts`, `TicketJob`, `workflow-log/capture.ts`, `telemetry/report.ts`, `cost-ledger.ts`, `continue-ownership-read.ts`, `pr-conversation-comment.ts`, `currentAssignment`, `accept-stage-result.ts`, `remove-candidate.ts`, `source-comparison-packet.ts`, `record-push.ts`, `jiraBinding`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.0856140350877193 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `ref_node_path` to `.transaction`, `.getEffect`, `incidents/routes.ts`, `OfficeProject`, `agents.ts`, `resume-control.ts`, `maintenance/maintenance.ts`, `follow-deploy.ts`, `holdReason`, `WorkerRuntime`, `trial-proof.ts`, `coordination.ts`, `copy.ts`, `github/issue-publication.ts`, `repair-activation.ts`, `index.ts`, `time-ledger.ts`, `display-check.ts`, `recover-native.ts`, `admit-improvement.ts`, `recover-source-scan.ts`, `deploy.ts`, `CommandFailure`, `knowledge.ts`, `weekly-rollup.ts`, `follow-operations.ts`, `ref_node_sqlite`, `Ticket`, `ticket-stage-runner.ts`, `change-scope.ts`, `service-health.ts`, `authorization.ts`, `wiki-check.ts`, `poll-timings.ts`, `requireProof`, `jira-plan-gate.ts`, `SessionBridge`, `delivery-repairs.ts`, `github-readiness.ts`, `source-scan-archive.ts`, `TicketJob`, `accessibility-sources.ts`, `pre-tool-command-inventory.ts`, `cost-ledger.ts`, `continue-ownership-read.ts`, `hasUncertainEffects`, `pr-conversation-comment.ts`, `.run`, `currentAssignment`, `accept-stage-result.ts`, `indeterminate`, `remove-candidate.ts`, `features/workflow.ts`, `record-push.ts`, `blocker-followups.ts`, `hours-history.ts`, `marker-correction.ts`, `project-bindings.ts`, `pre-tool-vendor-readback.ts`, `cms-handoff/capture.ts`, `.save`, `shared.ts`, `call-scope.ts`, `assignment-poll.ts`, `.emit`, `jiraBinding`, `time-readback.ts`, `scheduler.ts`, `source-review-evidence.ts`, `ref_node_crypto`, `investigation/wake.ts`, `publish-pr.ts`, `jira-time.ts`, `engine.ts`, `session-bridge.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11436170212765957 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `.getEffect`, `officeTime`, `digest`, `scan.ts`, `Button`, `run-retrospective.ts`, `delivery-retry.ts`, `holdReason`, `App.tsx`, `outbox.ts`, `coordination.ts`, `decide-review.ts`, `repair-activation.ts`, `restart-writer.ts`, `github-context.ts`, `handsOff`, `observe-github-merges.ts`, `observe-prs.ts`, `tracking-issue.ts`, `resume-arrivals.ts`, `covered-alert/observe.ts`, `CommandFailure`, `knowledge.ts`, `authorization.ts`, `stopped-record.ts`, `delivery-repairs.ts`, `github-readiness.ts`, `pilot-delivery.ts`, `workflow-log/capture.ts`, `scheduled-work.ts`, `readiness/failed-check-diagnosis.ts`, `verify-retirement.ts`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `currentAssignment`, `plan-handoff.ts`, `accept-stage-result.ts`, `remove-candidate.ts`, `indeterminate`, `record-push.ts`, `github-check-selection.ts`, `marker-correction.ts`, `bot-redo/ledger.ts`, `shared.ts`, `call-scope.ts`, `assignment-poll.ts`, `scheduler.ts`, `it-specialist.ts`, `jira-reads.ts`, `request.ts`, `ref_node_crypto`, `cto-collector.ts`, `Store`, `publish-pr.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.0473559589581689 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06049217002237137 - nodes in this community are weakly interconnected._