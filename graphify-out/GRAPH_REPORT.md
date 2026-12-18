# Graph Report - the-office  (2026-12-18)

## Corpus Check
- 2045 files · ~934,587 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11454 nodes · 54005 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1638 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5532ffbe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- offices.ts
- Role
- .getEffect
- officeTime
- incidents/routes.ts
- metadata-admission.ts
- agents.ts
- work-results.ts
- index.tsx
- run-retrospective.ts
- lesson-selection.ts
- hasUncertainEffects
- deploy-command.ts
- ownedPath
- App.tsx
- incidents.ts
- conversations/conversations.ts
- Engine
- decide-review.ts
- github/issue-publication.ts
- assignments.ts
- write-boundary.ts
- readBoundedNoFollowSync
- index.ts
- assignment-poll.ts
- observe-github-merges.ts
- owner-merged-stopped.ts
- display-recheck.ts
- effect.ts
- failed-native-archive.ts
- judge-resumes.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- knowledge.ts
- office-lessons.ts
- github.ts
- Ticket
- ref_node_sqlite
- work.ts
- ticket-stage-runner.ts
- qa/assignment.ts
- service-health.ts
- initiative.ts
- stopped-record.ts
- holdReason
- requireProof
- OfficeProject
- MapView.tsx
- github-readiness.ts
- scheduled-captures.ts
- source-scan-archive.ts
- read-only-stop.ts
- accessibility-sources.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- requests.ts
- readiness/failed-check-diagnosis.ts
- wait-idle.ts
- observed.ts
- repair-session.ts
- link-draft-issue.ts
- sanitize
- harnessDelivers
- trial-pr-edit.ts
- it-request.ts
- OfficeScene.tsx
- records.ts
- goal-reviews.ts
- features/workflow.ts
- Offices
- follow-checkpoint.ts
- hours-correction.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- call-outcome.ts
- observe-prs.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- draft-provenance.ts
- spawn-command.ts
- investigations/ledger.ts
- ref_zod
- jiraBinding
- quota-writer-attribution.ts
- metered-runner.ts
- file-lesson-issue.ts
- notifications.ts
- hours-history.ts
- retrospective-subject.ts
- features/commands.ts
- it-specialist.ts
- source-review-evidence.ts
- QuestionStepper.tsx
- request.ts
- snapshot-stores.ts
- Goals.tsx
- run-accounting.ts
- candidate-workspace.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- transport.ts
- pilot-delivery.ts
- run.ts
- brain-maintenance.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- queue-repairs.ts
- AgentDesk.tsx
- JiraIssuePublisher
- projects.ts
- audit-plan-candidates.cjs
- GitHubOperations
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- installation-token.ts
- http/commands.ts
- publish-refresh.cjs
- recovery-read-scope.ts
- features.ts
- provider-observation.ts
- audit.ts
- candidate-build.ts
- display-check.ts
- project-binding-blocks.ts
- jira-to-do.ts
- assignment-prompt.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- supersedingDelivery
- RecoveryReadEvidence
- model-routes.ts
- OfficeSnapshot
- digest
- resolve-recipient.ts
- publisher-wait.ts
- preferences-store.ts
- recovery-route.ts
- evidence-artifacts.ts
- decide-review.ts
- unsent-time.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- authorization.ts
- remove-candidate.ts
- claude-session-inventory.ts
- recover-source-scan.ts
- ref_node_path
- covered-alert/observe.ts
- worker-runtime.ts
- control-store.ts
- follow-operations.ts
- reconcile-merges.cjs
- compare-handoffs.ts
- resume-control.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- it-report.ts
- telemetry.ts
- DeploymentFence
- process.ts
- pre-tool-command-inventory.ts
- reuse-quality.mjs
- conflict-refresh-budget.ts
- RepairAction
- seeded-office-lessons.ts
- shared.ts
- inspect.ts
- cms-handoff/selection.ts
- telemetry/report.ts
- validate_pr_body.cjs
- repair.ts
- cost-ledger.ts
- repair-session-receipt.ts
- claude-session-context.ts
- detail-html.cjs
- session-coverage.ts
- scan.ts
- serve-graph.cjs
- Store
- connectWith
- currentAssignment
- validate_wiki_pr_body.cjs
- retire-backlogged.ts
- Boundary
- packed-consumer-pnpm.ts
- pre-push-boundary.ts
- restoreInPlace
- github-check-selection.ts
- unit-test-scope.mjs
- session-snapshot-cleanup.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- office-time.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- excerpts.ts
- jira-azure/issue-publication.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 796 edges
2. `TicketJob` - 442 edges
3. `digest()` - 374 edges
4. `command()` - 243 edges
5. `GitHubDelivery` - 236 edges
6. `holdReason()` - 203 edges
7. `currentAssignment()` - 179 edges
8. `workKey()` - 171 edges
9. `OfficeSnapshot` - 158 edges
10. `StageResult` - 152 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (217 total, 9 thin omitted)

### Community 0 - "offices.ts"
Cohesion: 0.11
Nodes (30): featureItemComplete(), reconcileFeatureCompletion(), JiraFeaturePublisher, DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+22 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (34): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+26 more)

### Community 2 - ".getEffect"
Cohesion: 0.03
Nodes (204): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+196 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (101): officeTime(), FeatureConversation(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+93 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (47): citationFault(), CitationSchema, SourceVersions, dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+39 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (137): assessDeliveryEligibility(), retryRead(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), acceptedConflictUpdate(), Binding, Content (+129 more)

### Community 6 - "agents.ts"
Cohesion: 0.05
Nodes (57): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, declaredReviewInputSchema, REPAIR_DIAGNOSIS, canFileGithubIssue() (+49 more)

### Community 7 - "work-results.ts"
Cohesion: 0.08
Nodes (48): jsonText(), Source, workResults(), safeOrigin(), Checks, ChecksForHead, labels, Observation (+40 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (74): Experience, authors, LinkedFeatures(), EmployeeJournal(), MemoryRow(), releaseSoundEvents, themeColor, SaveFeedback() (+66 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (103): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+95 more)

### Community 10 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (53): guidanceExcerpt(), digest(), leadershipContext(), checkedProjectKey(), lessonForProject(), INSTALLED, installedLesson(), lessonRank() (+45 more)

### Community 11 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (143): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+135 more)

### Community 12 - "deploy-command.ts"
Cohesion: 0.07
Nodes (63): Body, DeploymentFenceState, fenceTokenDigest(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+55 more)

### Community 13 - "ownedPath"
Cohesion: 0.06
Nodes (73): readOriginalWriter(), inventory(), readArtifact(), requireProof(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration() (+65 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (72): SendMessage, activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), App(), BrainWorkspace (+64 more)

### Community 15 - "incidents.ts"
Cohesion: 0.09
Nodes (47): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, mailboxFreeze(), details(), frozenKey() (+39 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.09
Nodes (19): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+11 more)

### Community 17 - "Engine"
Cohesion: 0.09
Nodes (3): ResumeProject, AzureMonitor, Engine

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (92): deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot, outboxAction() (+84 more)

### Community 19 - "github/issue-publication.ts"
Cohesion: 0.07
Nodes (44): GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign (+36 more)

### Community 20 - "assignments.ts"
Cohesion: 0.06
Nodes (37): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+29 more)

### Community 21 - "write-boundary.ts"
Cohesion: 0.04
Nodes (118): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+110 more)

### Community 22 - "readBoundedNoFollowSync"
Cohesion: 0.19
Nodes (16): savedStageCompletion(), unassigned(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha() (+8 more)

### Community 23 - "index.ts"
Cohesion: 0.06
Nodes (53): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+45 more)

### Community 24 - "assignment-poll.ts"
Cohesion: 0.03
Nodes (144): cleanupDeliveryScratch(), retryCandidateCleanup(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker() (+136 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 27 - "display-recheck.ts"
Cohesion: 0.07
Nodes (63): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+55 more)

### Community 28 - "effect.ts"
Cohesion: 0.05
Nodes (94): coveredIssueReadback(), closure(), comment(), coveredSubjects(), HarnessEffect, harnessEffect(), NEEDS_EFFECT_ID, runGuard() (+86 more)

### Community 29 - "failed-native-archive.ts"
Cohesion: 0.07
Nodes (47): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+39 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (62): sourceVersions(), dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen() (+54 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.14
Nodes (34): checkEmployeeTarget(), initiativePolicy, permitted(), deliveryBlock(), mergedCloseout(), teamFor(), admitImprovement(), destinationMatches() (+26 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.05
Nodes (93): projectData(), StoreDatabase, checkRepairTarget(), health, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+85 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.07
Nodes (86): currentOutbox(), refreshBacklogPromotionOutbox(), BacklogPromotionAction, WriterReads, vendorReadbackConversationHistory(), quotaReplayBlocker(), releaseFunds(), stoppedWriter() (+78 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.05
Nodes (71): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+63 more)

### Community 36 - "office-lessons.ts"
Cohesion: 0.08
Nodes (60): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+52 more)

### Community 37 - "github.ts"
Cohesion: 0.08
Nodes (33): disqualifiedPlacements, initialBacklogStatus(), withGitHubOperation(), GitHubMonitor, responseBody(), boardStatusIdentity(), Field, issueBoardValue() (+25 more)

### Community 38 - "Ticket"
Cohesion: 0.04
Nodes (86): ctoChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT (+78 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+51 more)

### Community 40 - "work.ts"
Cohesion: 0.05
Nodes (51): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+43 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (53): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+45 more)

### Community 42 - "qa/assignment.ts"
Cohesion: 0.15
Nodes (21): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+13 more)

### Community 43 - "service-health.ts"
Cohesion: 0.10
Nodes (24): legacyPRInventoryCountError, ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+16 more)

### Community 44 - "initiative.ts"
Cohesion: 0.13
Nodes (32): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+24 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (65): capabilityBlockedReviews(), latestReviews(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts (+57 more)

### Community 46 - "holdReason"
Cohesion: 0.04
Nodes (150): APPROACH_GUIDANCE, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+142 more)

### Community 47 - "requireProof"
Cohesion: 0.10
Nodes (50): BranchQuality, branchQuality(), Candidate, completedJobs(), latest(), PublicationWindow, QualityRefusal, QualityResult (+42 more)

### Community 48 - "OfficeProject"
Cohesion: 0.07
Nodes (43): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, runningRevision(), runningRevision(), IntakeView (+35 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.04
Nodes (93): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), Activity(), ActivityTimeline() (+85 more)

### Community 50 - "github-readiness.ts"
Cohesion: 0.17
Nodes (23): approveMerge(), AdoptionBinding, assertAutomationAuthority(), observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), routeAutomationMerge(), merge() (+15 more)

### Community 51 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (43): automaticPickupStatus(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+35 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (23): recoverSourceScan(), CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+15 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (37): finishedSubjectResolution(), jiraQueueProgress(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+29 more)

### Community 54 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (30): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+22 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (48): readOnlyHistory(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+40 more)

### Community 57 - "requests.ts"
Cohesion: 0.05
Nodes (57): assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+49 more)

### Community 58 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.12
Nodes (33): observeFailedMergeChecks(), safeName(), selectedFailureSummary(), describe(), diagnoseFailedCheck(), read(), Result, sameExecution() (+25 more)

### Community 59 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 60 - "observed.ts"
Cohesion: 0.08
Nodes (40): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+32 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.11
Nodes (37): repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+29 more)

### Community 62 - "link-draft-issue.ts"
Cohesion: 0.08
Nodes (43): activeRetry(), Execute, installDependencies(), major(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions() (+35 more)

### Community 63 - "sanitize"
Cohesion: 0.12
Nodes (26): assertConversationReadback(), consultDeliveryTeam(), validateDiscussionHelp(), finishLegacyItReadback(), SlackMessages, pump(), githubPRDescription(), answersGoalEvidenceRequest() (+18 more)

### Community 64 - "harnessDelivers"
Cohesion: 0.05
Nodes (115): requireDeliveryAuthority(), assertDeliveryMayMutate(), assertMayMutate(), harnessDelivers(), legacyRecovery(), admittedOwners(), advanceMetadataPark(), Parked (+107 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (110): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+102 more)

### Community 66 - "it-request.ts"
Cohesion: 0.15
Nodes (36): pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+28 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (64): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+56 more)

### Community 68 - "records.ts"
Cohesion: 0.15
Nodes (31): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+23 more)

### Community 69 - "goal-reviews.ts"
Cohesion: 0.12
Nodes (30): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+22 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (56): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+48 more)

### Community 71 - "Offices"
Cohesion: 0.11
Nodes (7): QuestionNotifications, connectInitiative(), hasUnsavedOfficeMirror(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.07
Nodes (53): RecoveryTarget, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, Confirmation, DisplayResult (+45 more)

### Community 73 - "hours-correction.ts"
Cohesion: 0.13
Nodes (32): ticketNumber(), approval, binding, commit, entry, hash, hoursApproval(), HoursReport (+24 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), readBackConversations() (+48 more)

### Community 75 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (19): author, card, checkout, comment, commit, failure, final, initial (+11 more)

### Community 77 - "call-outcome.ts"
Cohesion: 0.10
Nodes (26): boardReadFailure(), add(), addSource(), busiest(), Entry, sourceRows(), Sources, CallCounts (+18 more)

### Community 78 - "observe-prs.ts"
Cohesion: 0.16
Nodes (26): queueMergeNotice(), findingsBlock(), resumeProviderReviews(), observe(), checksReadAgain(), finishLeadReview(), applyReviewWait(), executing() (+18 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.04
Nodes (147): Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit() (+139 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.12
Nodes (30): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+22 more)

### Community 82 - "draft-provenance.ts"
Cohesion: 0.08
Nodes (48): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+40 more)

### Community 83 - "spawn-command.ts"
Cohesion: 0.08
Nodes (34): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+26 more)

### Community 84 - "investigations/ledger.ts"
Cohesion: 0.11
Nodes (27): diagnosticSnapshot(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+19 more)

### Community 85 - "ref_zod"
Cohesion: 0.04
Nodes (83): Fetch, NpmPublication, statementSchema, artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry (+75 more)

### Community 86 - "jiraBinding"
Cohesion: 0.07
Nodes (69): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+61 more)

### Community 87 - "quota-writer-attribution.ts"
Cohesion: 0.19
Nodes (16): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.08
Nodes (34): CallLedger, failed(), graphqlCounts(), bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), githubCli(), Runner (+26 more)

### Community 89 - "file-lesson-issue.ts"
Cohesion: 0.17
Nodes (25): proposalIssue(), fileLessonIssue(), find(), fresh(), verify(), verifyIdentity(), lessonIssueBody(), lessonIssueMarker() (+17 more)

### Community 90 - "notifications.ts"
Cohesion: 0.06
Nodes (39): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+31 more)

### Community 91 - "hours-history.ts"
Cohesion: 0.13
Nodes (20): Finding, Attempt, spentHours(), Attempt, HoursReceipt, matchesPublication(), total(), measureHours() (+12 more)

### Community 92 - "retrospective-subject.ts"
Cohesion: 0.07
Nodes (46): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+38 more)

### Community 93 - "features/commands.ts"
Cohesion: 0.17
Nodes (36): commandFeature(), reviewQuestions(), automaticIntakeWait(), confirmBrief(), FeaturePlanningBindings, privateDraftEnabled(), draftAccessWait(), draftCaptureRetryOption() (+28 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.15
Nodes (21): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery() (+13 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (69): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), readRetainedSource(), IssueEvidence, matchesScannerObservation() (+61 more)

### Community 96 - "QuestionStepper.tsx"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 97 - "request.ts"
Cohesion: 0.10
Nodes (50): assertAutomationEffects(), REBASE, rebaseArgs(), rebaseComment(), belongsTo(), matchesRedo(), prefix(), redoBase() (+42 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "Goals.tsx"
Cohesion: 0.08
Nodes (40): TeamView, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), loadPreview() (+32 more)

### Community 100 - "run-accounting.ts"
Cohesion: 0.13
Nodes (24): attributedThread(), add(), CodexRequest, CodexRollout, CodexTokens, FIELDS, parseCodexRollout(), same() (+16 more)

### Community 101 - "candidate-workspace.ts"
Cohesion: 0.15
Nodes (22): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+14 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns(), failPRInventory() (+43 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.07
Nodes (67): PlanningOwner, referInvestigation(), caseContext(), turnHistory(), investigationOwner, investigationStage, isInvestigationClaim(), due() (+59 more)

### Community 104 - "transport.ts"
Cohesion: 0.14
Nodes (21): auditGhOptions, ghConfigIsCurrent(), logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap() (+13 more)

### Community 105 - "pilot-delivery.ts"
Cohesion: 0.12
Nodes (40): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+32 more)

### Community 106 - "run.ts"
Cohesion: 0.12
Nodes (28): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+20 more)

### Community 107 - "brain-maintenance.ts"
Cohesion: 0.12
Nodes (20): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+12 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (47): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+39 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (21): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+13 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "queue-repairs.ts"
Cohesion: 0.16
Nodes (20): queueSourceRepair(), recoverMergeCI(), SourceRepairAdmission, firstDiagnosticAssignment(), watchCurrentMergeActions(), exactMergePushRuns(), LogSelection, Selection (+12 more)

### Community 113 - "AgentDesk.tsx"
Cohesion: 0.06
Nodes (62): itChatPrompt(), assignmentDiagnostics(), diagnosticContext(), TelemetryReport, deskBlockerSummary(), DeskRecord, reason(), itAgent() (+54 more)

### Community 114 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 115 - "projects.ts"
Cohesion: 0.10
Nodes (19): project, [projectId, jobId, ...extra], DATA, LEGACY_JIRA_CONNECTION, file, project, root, ownProjectBindings() (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.12
Nodes (35): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+27 more)

### Community 117 - "GitHubOperations"
Cohesion: 0.14
Nodes (16): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+8 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.08
Nodes (23): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), reviewWeekday(), DailyResultSchema (+15 more)

### Community 122 - "installation-token.ts"
Cohesion: 0.12
Nodes (17): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, API_VERSION, HttpsTransport (+9 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.20
Nodes (17): configureNotices(), noticeState(), retryRecipientLookup(), DiscoveryResumeInput, requeueWaitedImplement(), quotaCheck(), closeOfficeImprovement(), declineLessonIssue() (+9 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 125 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (42): currentGitHubProject(), currentGitHubSource(), gitHubSourcePinned(), scopes, STAGES, PollOutcome, ReadVerdict, Record (+34 more)

### Community 126 - "features.ts"
Cohesion: 0.10
Nodes (26): discoveryPrompt(), planPrompt(), planningContext(), normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument (+18 more)

### Community 127 - "provider-observation.ts"
Cohesion: 0.08
Nodes (40): correlatedBuild(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), Azure, azurePipelines(), outcome(), Read (+32 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "candidate-build.ts"
Cohesion: 0.15
Nodes (22): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+14 more)

### Community 130 - "display-check.ts"
Cohesion: 0.05
Nodes (67): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), finding(), readback, Source (+59 more)

### Community 131 - "project-binding-blocks.ts"
Cohesion: 0.18
Nodes (19): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+11 more)

### Community 132 - "jira-to-do.ts"
Cohesion: 0.11
Nodes (27): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+19 more)

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.12
Nodes (21): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+13 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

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
Cohesion: 0.06
Nodes (42): qualify(), ApproachSchema, sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+34 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.11
Nodes (46): keychainKeySource(), fetchTransport(), held(), routeRow(), routeState(), canonicalDigest(), changeDigest(), appTrial() (+38 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "supersedingDelivery"
Cohesion: 0.13
Nodes (24): conversationResolved(), decisionHistory(), finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement() (+16 more)

### Community 143 - "model-routes.ts"
Cohesion: 0.15
Nodes (17): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), claudeArguments() (+9 more)

### Community 144 - "OfficeSnapshot"
Cohesion: 0.04
Nodes (98): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, backlogPromotionActionFields(), projectOutbox(), item(), syncOutbox() (+90 more)

### Community 145 - "digest"
Cohesion: 0.03
Nodes (114): ctoInputIdentityMatches(), ctoInputRecovered(), recoverCTOInput(), pendingQuotaWriter(), actionInventory(), NativeAction, passiveEvents, passiveItems (+106 more)

### Community 146 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 147 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 149 - "recovery-route.ts"
Cohesion: 0.06
Nodes (56): hasReaderRecoveryEvidence(), planningRejection(), competingPlanWork(), inspectRejectedPlan(), planningAction(), planningOwner(), actions, advanceRecovery() (+48 more)

### Community 150 - "evidence-artifacts.ts"
Cohesion: 0.32
Nodes (10): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+2 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.06
Nodes (92): assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+84 more)

### Community 152 - "unsent-time.ts"
Cohesion: 0.18
Nodes (14): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, readBackTime(), dueUnsent() (+6 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), walk(), association(), auditedDigests() (+16 more)

### Community 157 - "authorization.ts"
Cohesion: 0.31
Nodes (12): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), maintainTeam(), reviewed, advanceProposal(), mergedCandidate() (+4 more)

### Community 158 - "remove-candidate.ts"
Cohesion: 0.13
Nodes (28): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+20 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (22): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+14 more)

### Community 161 - "ref_node_path"
Cohesion: 0.08
Nodes (43): removeAdoptedClone(), namedRepairIds(), unresolvedVerification(), Ownership, reconcileScopeRepairReadback(), scopeRepairRequestResolved(), assertScopeRepairResumeFindings(), certain() (+35 more)

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.05
Nodes (87): [id, job, ...extra], project, boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit (+79 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (46): candidateWorkspaceEnvironment(), sessionReceipt(), labels, toolActivity(), workerActivity(), checkDirectory(), boundCodexResult(), BoundWriter (+38 more)

### Community 164 - "control-store.ts"
Cohesion: 0.07
Nodes (30): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, LARGE_KEY_CHARS, plain(), RedactedEntries (+22 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (104): parseUniqueJson(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+96 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 167 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 168 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.13
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+20 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 175 - "process.ts"
Cohesion: 0.06
Nodes (52): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, credentialOptions(), scope (+44 more)

### Community 176 - "pre-tool-command-inventory.ts"
Cohesion: 0.23
Nodes (14): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+6 more)

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.39
Nodes (8): conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 179 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 180 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 181 - "shared.ts"
Cohesion: 0.02
Nodes (162): nextAttemptAt(), BasePreflightBoardRetry, exhaustBasePreflight(), readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), QuotaRestartAuthorization (+154 more)

### Community 182 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 183 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 184 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "repair.ts"
Cohesion: 0.13
Nodes (32): checkProvenance(), carry(), instant(), jobTimes(), JobTimes, event(), undated(), acceptedWriter() (+24 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 188 - "repair-session-receipt.ts"
Cohesion: 0.43
Nodes (5): files(), invalid(), priorSessions(), rollouts(), RepairAttempt

### Community 189 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 190 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 191 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 192 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "Store"
Cohesion: 0.02
Nodes (136): ConversationRetry, reconcileConversation(), currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report() (+128 more)

### Community 195 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 196 - "currentAssignment"
Cohesion: 0.04
Nodes (108): currentBoundWorker(), withoutReviewAdvisories(), draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), assessDeliveryAuthority() (+100 more)

### Community 197 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 198 - "retire-backlogged.ts"
Cohesion: 0.09
Nodes (35): initialBacklog(), initialManualStart(), recordCandidateCleanup(), maintenanceCandidate(), notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout() (+27 more)

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 202 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 203 - "github-check-selection.ts"
Cohesion: 0.11
Nodes (37): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+29 more)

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

### Community 210 - "office-time.ts"
Cohesion: 0.08
Nodes (44): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, lessonDecisionState() (+36 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "jira-azure/issue-publication.ts"
Cohesion: 0.06
Nodes (61): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+53 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `offices.ts`, `.getEffect`, `incidents/routes.ts`, `metadata-admission.ts`, `agents.ts`, `run-retrospective.ts`, `lesson-selection.ts`, `hasUncertainEffects`, `ownedPath`, `conversations/conversations.ts`, `Engine`, `github/issue-publication.ts`, `assignments.ts`, `write-boundary.ts`, `readBoundedNoFollowSync`, `index.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `display-recheck.ts`, `effect.ts`, `failed-native-archive.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `ref_node_crypto`, `knowledge.ts`, `office-lessons.ts`, `github.ts`, `Ticket`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `initiative.ts`, `stopped-record.ts`, `holdReason`, `requireProof`, `github-readiness.ts`, `scheduled-captures.ts`, `read-only-stop.ts`, `accessibility-sources.ts`, `scheduled-work.ts`, `requests.ts`, `observed.ts`, `link-draft-issue.ts`, `sanitize`, `harnessDelivers`, `trial-pr-edit.ts`, `it-request.ts`, `records.ts`, `goal-reviews.ts`, `features/workflow.ts`, `Offices`, `follow-checkpoint.ts`, `hours-correction.ts`, `blocker-followups.ts`, `observe-prs.ts`, `marker-correction.ts`, `project-bindings.ts`, `draft-provenance.ts`, `investigations/ledger.ts`, `ref_zod`, `jiraBinding`, `file-lesson-issue.ts`, `notifications.ts`, `hours-history.ts`, `retrospective-subject.ts`, `features/commands.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `request.ts`, `run-accounting.ts`, `candidate-workspace.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `pilot-delivery.ts`, `run.ts`, `brain-maintenance.ts`, `time-scope.ts`, `jira-time.ts`, `queue-repairs.ts`, `AgentDesk.tsx`, `JiraIssuePublisher`, `GitHubOperations`, `session-bridge.ts`, `daily-cto.ts`, `http/commands.ts`, `provider-observation.ts`, `display-check.ts`, `assignment-prompt.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `supersedingDelivery`, `OfficeSnapshot`, `digest`, `recovery-route.ts`, `evidence-artifacts.ts`, `decide-review.ts`, `unsent-time.ts`, `authorization.ts`, `remove-candidate.ts`, `recover-source-scan.ts`, `ref_node_path`, `covered-alert/observe.ts`, `worker-runtime.ts`, `control-store.ts`, `follow-operations.ts`, `resume-control.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `process.ts`, `shared.ts`, `inspect.ts`, `cost-ledger.ts`, `currentAssignment`, `retire-backlogged.ts`, `jira-azure/issue-publication.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `offices.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10938775510204081 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `offices.ts`, `.getEffect`, `incidents/routes.ts`, `metadata-admission.ts`, `agents.ts`, `hasUncertainEffects`, `deploy-command.ts`, `ownedPath`, `Engine`, `github/issue-publication.ts`, `assignments.ts`, `write-boundary.ts`, `index.ts`, `assignment-poll.ts`, `display-recheck.ts`, `effect.ts`, `failed-native-archive.ts`, `judge-resumes.ts`, `admit-improvement.ts`, `deploy.ts`, `knowledge.ts`, `office-lessons.ts`, `github.ts`, `Ticket`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `service-health.ts`, `initiative.ts`, `holdReason`, `requireProof`, `github-readiness.ts`, `source-scan-archive.ts`, `accessibility-sources.ts`, `requests.ts`, `observed.ts`, `repair-session.ts`, `link-draft-issue.ts`, `features/workflow.ts`, `follow-checkpoint.ts`, `hours-correction.ts`, `project-bindings.ts`, `draft-provenance.ts`, `ref_zod`, `jiraBinding`, `metered-runner.ts`, `file-lesson-issue.ts`, `notifications.ts`, `hours-history.ts`, `source-review-evidence.ts`, `request.ts`, `candidate-workspace.ts`, `investigation/wake.ts`, `pilot-delivery.ts`, `brain-maintenance.ts`, `jira-time.ts`, `queue-repairs.ts`, `JiraIssuePublisher`, `GitHubOperations`, `session-bridge.ts`, `http/commands.ts`, `provider-observation.ts`, `candidate-build.ts`, `jira-to-do.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `digest`, `unsent-time.ts`, `authorization.ts`, `remove-candidate.ts`, `recover-source-scan.ts`, `ref_node_path`, `covered-alert/observe.ts`, `worker-runtime.ts`, `follow-operations.ts`, `resume-control.ts`, `poll-timings.ts`, `pre-tool-command-inventory.ts`, `shared.ts`, `cost-ledger.ts`, `Store`, `connectWith`, `retire-backlogged.ts`, `jira-azure/issue-publication.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11962833914053426 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `.getEffect`, `officeTime`, `metadata-admission.ts`, `run-retrospective.ts`, `hasUncertainEffects`, `ownedPath`, `supersedingDelivery`, `App.tsx`, `OfficeSnapshot`, `digest`, `decide-review.ts`, `recovery-route.ts`, `decide-review.ts`, `assignment-poll.ts`, `observe-github-merges.ts`, `owner-merged-stopped.ts`, `effect.ts`, `authorization.ts`, `remove-candidate.ts`, `admit-improvement.ts`, `ref_node_path`, `ref_node_crypto`, `covered-alert/observe.ts`, `worker-runtime.ts`, `stopped-record.ts`, `holdReason`, `github-readiness.ts`, `conflict-refresh-budget.ts`, `inspect.ts`, `scheduled-work.ts`, `requests.ts`, `readiness/failed-check-diagnosis.ts`, `observed.ts`, `link-draft-issue.ts`, `harnessDelivers`, `trial-pr-edit.ts`, `Store`, `scan.ts`, `currentAssignment`, `goal-reviews.ts`, `retire-backlogged.ts`, `github-check-selection.ts`, `observe-prs.ts`, `marker-correction.ts`, `draft-provenance.ts`, `notifications.ts`, `retrospective-subject.ts`, `it-specialist.ts`, `request.ts`, `pilot-delivery.ts`, `queue-repairs.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `.getEffect` be split into smaller, more focused modules?**
  _Cohesion score 0.02930171277997365 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06845471888676916 - nodes in this community are weakly interconnected._