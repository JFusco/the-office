# Graph Report - the-office  (2026-12-16)

## Corpus Check
- 2000 files · ~912,568 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11188 nodes · 52570 edges · 214 communities (206 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1599 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `775d2837`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .emit
- OrgChart.tsx
- board-preflight.ts
- officeTime
- compare-handoffs.ts
- metadata-admission.ts
- jira-stage.ts
- project-holds.ts
- index.tsx
- run-retrospective.ts
- incidents/routes.ts
- delivery-retry.ts
- deploy-plan.ts
- holdReason
- App.tsx
- incidents.ts
- conversations/conversations.ts
- assignment-poll.ts
- decide-review.ts
- recover-source-scan.ts
- MapView.tsx
- repair-activation.ts
- refused-qa-result.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- lesson-selection.ts
- judge-resumes.ts
- github/issue-publication.ts
- learning-packet.ts
- accessibility-sources.ts
- accept-retrospective.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- quota-governor.ts
- display-check.ts
- ref_node_sqlite
- jiraBinding
- StageResult
- agents.ts
- service-health.ts
- sanitize
- stopped-record.ts
- bareSpans
- requireProof
- local-config.ts
- Library.tsx
- tracking-issue.ts
- enrollment-gate.ts
- source-scan-archive.ts
- read-only-stop.ts
- ref_zod
- pr-observation-graphql.ts
- scheduled-work.ts
- projects.ts
- cx
- track-alerts.ts
- history-budget.ts
- ref_node_path
- delivery-authority.ts
- projectPolicy
- park-writes.ts
- trial-pr-edit.ts
- TeamMessage
- OfficeScene.tsx
- plan-handoff.ts
- original-git.ts
- authorize.ts
- Offices
- command.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-files.ts
- indeterminate
- follow-deploy.ts
- repoRoot
- marker-correction.ts
- project-bindings.ts
- ref_node_crypto
- write-boundary.ts
- command
- cms-handoff/capture.ts
- .save
- ref_node_util
- call-scope.ts
- assignment-poll-interval.ts
- resolve-recipient.ts
- writer-admission.ts
- scheduler.ts
- offices.ts
- shared.ts
- source-review-evidence.ts
- sign-in-unpark.ts
- github-readiness.ts
- snapshot-stores.ts
- retire-backlogged.ts
- ticket-evidence.ts
- checkedProjectKey
- pr-observation-graphql.ts
- investigation/wake.ts
- draft-provenance.ts
- enrollment-gate.ts
- project-binding-blocks.ts
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- TimeBook.tsx
- remove-candidate.ts
- recovery-read-report.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- identity-runtime.ts
- http/commands.ts
- publish-refresh.cjs
- RecoveryReadEvidence
- QuestionStepper.tsx
- ITDeskBlockers.tsx
- readBoundedBytesNoFollowSync
- scoped-reads.ts
- verify-retirement.ts
- owned-artifact.ts
- retirement-hold.ts
- assignment-prompt.ts
- promotion-pr.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- Store
- pre-push-boundary.ts
- json-layers.ts
- outbox.ts
- copy.ts
- observe-metadata-patch.ts
- security.ts
- dates.cjs
- interrupted-work-recovery.ts
- bare-value.ts
- accept-stage-result.ts
- time-readback.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- repair-tip.ts
- work.ts
- claude-session-inventory.ts
- recovery-route.ts
- session-inventory-worker.ts
- covered-alert/observe.ts
- worker-runtime.ts
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- detail-html.cjs
- inventory-startup-wait.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- live-reach.ts
- telemetry.ts
- conversations/slack.ts
- unsettledEffects
- session-coverage.ts
- reuse-quality.mjs
- open-issue-list.ts
- schema-refusal.ts
- release-marker-policy.ts
- GitHubDelivery
- workflow-log/capture.ts
- validate_pr_body.cjs
- publisher-wait.ts
- cost-ledger.ts
- hasUncertainEffects
- digest
- session-snapshot-cleanup.ts
- serve-graph.cjs
- restoreInPlace
- TicketJob
- features.ts
- owner-merged-stopped.ts
- spawn-command.ts
- .getEffect
- github-check-selection.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- LessonsPanel.tsx
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- CommandRegistry
- excerpts.ts
- Effects
- validate_wiki_pr_body.cjs
- incident-command.ts
- unit-test-scope.mjs
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 786 edges
2. `TicketJob` - 431 edges
3. `digest()` - 355 edges
4. `command()` - 240 edges
5. `GitHubDelivery` - 228 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 169 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 149 edges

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

## Communities (214 total, 8 thin omitted)

### Community 0 - ".emit"
Cohesion: 0.04
Nodes (69): reconcileConversation(), recoverCTOInput(), cleanupDeliveryScratch(), observePrerequisites(), effectId, input, queueAttestedMetadataReview(), sha256 (+61 more)

### Community 1 - "OrgChart.tsx"
Cohesion: 0.13
Nodes (30): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+22 more)

### Community 2 - "board-preflight.ts"
Cohesion: 0.07
Nodes (91): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+83 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (113): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+105 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 5 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (97): assertMetadataRecheckCardsCurrent(), recoverMetadataPark(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite() (+89 more)

### Community 6 - "jira-stage.ts"
Cohesion: 0.06
Nodes (47): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+39 more)

### Community 7 - "project-holds.ts"
Cohesion: 0.08
Nodes (39): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), pendingCoveredBinding(), protectedAlertOriginal(), recognized, field(), FIELDS (+31 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (86): OutboxSavedPlan(), reconcile(), authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery() (+78 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (120): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), captureLearning() (+112 more)

### Community 10 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (74): planningOwner(), CitationSchema, SourceVersions, displayDescendant(), inHistoryOf(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+66 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (67): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+59 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (36): runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), planDeployment() (+28 more)

### Community 13 - "holdReason"
Cohesion: 0.04
Nodes (188): readBoundRecovery(), readBoundResult(), inspect(), deliveryIntakeBlocker(), quotaWriterReview(), verifyQuotaWriterReview(), verifyOriginalLead(), partialLocalCleanupCandidate() (+180 more)

### Community 14 - "App.tsx"
Cohesion: 0.03
Nodes (61): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, releaseSoundEvents, themeColor (+53 more)

### Community 15 - "incidents.ts"
Cohesion: 0.06
Nodes (58): ObservedIncident, ObservedSubject, details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance(), shared() (+50 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.06
Nodes (47): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+39 more)

### Community 17 - "assignment-poll.ts"
Cohesion: 0.04
Nodes (81): reconcileNoticeConfirmations(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+73 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.04
Nodes (125): deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, checkpointWorkHistory(), DAYS, dueLessonDecisions() (+117 more)

### Community 19 - "recover-source-scan.ts"
Cohesion: 0.11
Nodes (24): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+16 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (66): KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance (+58 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (97): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+89 more)

### Community 22 - "refused-qa-result.ts"
Cohesion: 0.29
Nodes (10): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), acceptableRefusedQA(), refusedByGate() (+2 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (46): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+38 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (117): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), handsOff(), Admission, admit(), admitReadyCards(), intakeControls(), IntakeContext (+109 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (46): guidanceExcerpt(), lessonForProject(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words() (+38 more)

### Community 27 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (72): citationFault(), sourceVersions(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+64 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.08
Nodes (42): GitHubFeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+34 more)

### Community 29 - "learning-packet.ts"
Cohesion: 0.06
Nodes (63): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+55 more)

### Community 30 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (27): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding (+19 more)

### Community 31 - "accept-retrospective.ts"
Cohesion: 0.09
Nodes (40): proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction (+32 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, deployLockPath(), writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (86): Body, DeploymentFenceState, fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT (+78 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.07
Nodes (96): restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter(), stoppedWriterRun() (+88 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.07
Nodes (42): deliveryMetrics(), median(), learningMetrics(), learningSignals(), Input, BRAIN_SCOPE, retired(), retrospectivePrompt() (+34 more)

### Community 36 - "observed.ts"
Cohesion: 0.07
Nodes (69): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+61 more)

### Community 37 - "quota-governor.ts"
Cohesion: 0.07
Nodes (27): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, bindGitHubRunner() (+19 more)

### Community 38 - "display-check.ts"
Cohesion: 0.06
Nodes (71): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+63 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): project, backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+50 more)

### Community 40 - "jiraBinding"
Cohesion: 0.10
Nodes (25): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope(), Assignment (+17 more)

### Community 41 - "StageResult"
Cohesion: 0.05
Nodes (93): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+85 more)

### Community 42 - "agents.ts"
Cohesion: 0.04
Nodes (78): ConversationResultSchema, followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PrerequisitesSchema, declaredReviewInputSchema, canFileGithubIssue(), githubFollowupPrompt() (+70 more)

### Community 43 - "service-health.ts"
Cohesion: 0.10
Nodes (26): quotaLow(), ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth() (+18 more)

### Community 44 - "sanitize"
Cohesion: 0.05
Nodes (125): checkEmployeeTarget(), employeeTargetChanged, hasSource(), initiativePolicy, permitted(), proposalDigest(), readEmployeeTarget(), directions (+117 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (82): attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+74 more)

### Community 46 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (75): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, scope (+67 more)

### Community 48 - "local-config.ts"
Cohesion: 0.10
Nodes (32): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), goalEvidencePath() (+24 more)

### Community 49 - "Library.tsx"
Cohesion: 0.08
Nodes (39): KnowledgeActivity, ChatMarkdown(), ChatMarkdown, MessageText(), Activity(), ActivityTimeline(), AssignmentKnowledge(), Lookup() (+31 more)

### Community 50 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (52): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+44 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.14
Nodes (52): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+44 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+16 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (61): nextAttemptAt(), APPROACH_GUARD_REJECTION, Evidence, PlanningRefusal, rejectedDecision(), classifyStop(), Counts, planningCheck (+53 more)

### Community 54 - "ref_zod"
Cohesion: 0.20
Nodes (9): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), cmsIssueOwner (+1 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): dueSlackReread(), rereadUncertainSlack(), runningRevision(), stoppedDeliveryTitle(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership() (+36 more)

### Community 57 - "projects.ts"
Cohesion: 0.07
Nodes (36): project, [projectId, jobId, ...extra], assertQuestionVisibility(), implementationContinuationRoute(), goalHistory(), DATA, LEGACY_JIRA_CONNECTION, file (+28 more)

### Community 58 - "cx"
Cohesion: 0.11
Nodes (36): Conversation(), send(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, SendMessage, slackMessageStatus(), SlackDeliveryCard() (+28 more)

### Community 59 - "track-alerts.ts"
Cohesion: 0.21
Nodes (14): AlertContext, ALERT_SCAN_INTERVAL_MS, alertScanDue(), recordAlertScan(), scanned, unsettledAlert(), ALERT_GRACE_MS, DependabotAlert (+6 more)

### Community 60 - "history-budget.ts"
Cohesion: 0.11
Nodes (18): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus(), statusForms, assertCompleteStatusTrace() (+10 more)

### Community 61 - "ref_node_path"
Cohesion: 0.04
Nodes (74): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), Fetch, NpmPublication (+66 more)

### Community 62 - "delivery-authority.ts"
Cohesion: 0.10
Nodes (33): pendingQuotaWriter(), deliveryAdmission(), adoptedQuotaWriter(), assess(), assessDeliveryAuthority(), assessDeliveryEligibility(), DeliveryAuthorityInput, deliveryHumanHeld() (+25 more)

### Community 63 - "projectPolicy"
Cohesion: 0.12
Nodes (31): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+23 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.08
Nodes (72): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), REVIEWABLE, decisionMarker(), activeMetadataPark(), finishMetadataPark() (+64 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (87): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+79 more)

### Community 66 - "TeamMessage"
Cohesion: 0.12
Nodes (32): ctoInputIdentityMatches(), ctoInputRecovered(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff() (+24 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): labels, displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props (+55 more)

### Community 68 - "plan-handoff.ts"
Cohesion: 0.15
Nodes (31): StageContext, checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), assertPlanIssue(), assertPlanOwner(), issueInputs() (+23 more)

### Community 69 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkWriterAdoption(), Owner, admitMarkedPush(), Candidate (+27 more)

### Community 70 - "authorize.ts"
Cohesion: 0.07
Nodes (52): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document() (+44 more)

### Community 71 - "Offices"
Cohesion: 0.10
Nodes (12): connectInitiative(), hasUnsavedOfficeMirror(), proposeOfficeLessons(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS (+4 more)

### Community 72 - "command.ts"
Cohesion: 0.07
Nodes (52): Owners, checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive (+44 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.11
Nodes (38): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+30 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.11
Nodes (48): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+40 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.11
Nodes (18): author, card, checkout, comment, commit, failure, final, initial (+10 more)

### Community 77 - "indeterminate"
Cohesion: 0.10
Nodes (44): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+36 more)

### Community 78 - "follow-deploy.ts"
Cohesion: 0.09
Nodes (48): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), read(), invalid(), pinnedPnpm() (+40 more)

### Community 79 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.07
Nodes (59): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), CorrectionInput, CorrectionOutcome, retain() (+51 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.10
Nodes (38): IntakeView, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+30 more)

### Community 82 - "ref_node_crypto"
Cohesion: 0.09
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 83 - "write-boundary.ts"
Cohesion: 0.10
Nodes (33): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppPrincipals, appCredential(), WriteCredential, GitHubIdentityRuntime (+25 more)

### Community 84 - "command"
Cohesion: 0.09
Nodes (18): featureById(), discoveryPrompt(), planPrompt(), JiraFeaturePublisher, planningContext(), FeaturePublisher, publishFeature(), beginReader() (+10 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 86 - ".save"
Cohesion: 0.08
Nodes (63): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition() (+55 more)

### Community 87 - "ref_node_util"
Cohesion: 0.11
Nodes (38): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+30 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.08
Nodes (41): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+33 more)

### Community 89 - "assignment-poll-interval.ts"
Cohesion: 0.11
Nodes (26): maintenanceCandidate(), cleanupDue(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), originalClaimIds() (+18 more)

### Community 90 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.13
Nodes (32): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+24 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.14
Nodes (15): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+7 more)

### Community 93 - "offices.ts"
Cohesion: 0.10
Nodes (49): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, requestReplan() (+41 more)

### Community 94 - "shared.ts"
Cohesion: 0.06
Nodes (53): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), Field (+45 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (63): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding() (+55 more)

### Community 96 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (33): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn() (+25 more)

### Community 97 - "github-readiness.ts"
Cohesion: 0.06
Nodes (81): publishedClosingIssues(), botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+73 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "retire-backlogged.ts"
Cohesion: 0.23
Nodes (12): recordCandidateCleanup(), CandidateRemoval, NOT_LANDED_SETTLE_MS, needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED (+4 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.08
Nodes (42): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+34 more)

### Community 101 - "checkedProjectKey"
Cohesion: 0.07
Nodes (35): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+27 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (53): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+45 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.07
Nodes (59): readOnlyHistory(), NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), followPolicy(), caseContext(), turnHistory() (+51 more)

### Community 104 - "draft-provenance.ts"
Cohesion: 0.13
Nodes (25): readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+17 more)

### Community 105 - "enrollment-gate.ts"
Cohesion: 0.22
Nodes (22): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+14 more)

### Community 106 - "project-binding-blocks.ts"
Cohesion: 0.19
Nodes (18): azureSchema, deploymentSchema, jiraSchema, ownJiraSchema, promptSchema, DEFAULT_STAGE_STATUSES, intakeStatus, resolvedStatuses() (+10 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.08
Nodes (50): exhaustBasePreflight(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), attestedCloseoutCards(), AttestedCloseoutWait, harnessCloseout() (+42 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.12
Nodes (28): EASTERN, easternDay(), easternDayFormatter, easternPartsFormatter, CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork() (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (53): health(), attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+45 more)

### Community 110 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 111 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 112 - "engine.ts"
Cohesion: 0.06
Nodes (35): ResumeProject, AzureMonitor, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+27 more)

### Community 113 - "TimeBook.tsx"
Cohesion: 0.10
Nodes (36): TelemetryReport, LiveAnchor, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel() (+28 more)

### Community 114 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (27): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), Execute (+19 more)

### Community 115 - "recovery-read-report.ts"
Cohesion: 0.16
Nodes (19): CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.13
Nodes (37): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+29 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (42): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+34 more)

### Community 122 - "identity-runtime.ts"
Cohesion: 0.07
Nodes (36): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+28 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.07
Nodes (40): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+32 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (24): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+16 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.16
Nodes (21): FeatureQuestionProjection, FeatureRound, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound() (+13 more)

### Community 127 - "ITDeskBlockers.tsx"
Cohesion: 0.28
Nodes (11): assignmentDiagnostics(), diagnosticContext(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner(), outstandingFollowUps() (+3 more)

### Community 128 - "readBoundedBytesNoFollowSync"
Cohesion: 0.05
Nodes (68): retainedCheckLog(), attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs() (+60 more)

### Community 129 - "scoped-reads.ts"
Cohesion: 0.11
Nodes (28): CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure(), ScopedReadFacts (+20 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.35
Nodes (11): [id, job, ...extra], project, matchesCoveredCloseIntent(), assertOriginalClaims(), originalClaimEvidence(), originalWorkers(), fixedHandoffObservation(), matchesFixedObservation() (+3 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.05
Nodes (61): outputs, originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), followupAction(), acceptedCheckpointResult(), captureWorkerKnowledge() (+53 more)

### Community 132 - "retirement-hold.ts"
Cohesion: 0.22
Nodes (16): notOwned(), removeCandidate(), cleanupRetiredCheckouts(), scheduleRetiredCheckout(), assertMayMutate(), originalAlertClaimRows(), clearPlanningOwner(), Candidate (+8 more)

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (17): concernsInvestigation(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket(), assignmentPrompt() (+9 more)

### Community 134 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (44): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+36 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (58): qualify(), maintenancePolicies(), CheckpointEligibility, captureMaintenanceStep(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+50 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.10
Nodes (32): appTrial(), preview(), qualify(), reconcile(), verify(), checked(), TrialProvider, RepairAction (+24 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 141 - "Store"
Cohesion: 0.05
Nodes (63): ConversationRetry, HandlerRules, acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+55 more)

### Community 142 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 143 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 144 - "outbox.ts"
Cohesion: 0.06
Nodes (62): capabilityBlockedReviews(), latestReviews(), currentOutbox(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+54 more)

### Community 145 - "copy.ts"
Cohesion: 0.15
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 146 - "observe-metadata-patch.ts"
Cohesion: 0.20
Nodes (18): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+10 more)

### Community 147 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 148 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 149 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 150 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 151 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (163): currentBoundWorker(), findingsBlock(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding() (+155 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.11
Nodes (26): Attempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), Ledger, Read, timeLedger() (+18 more)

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
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 157 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 158 - "work.ts"
Cohesion: 0.07
Nodes (46): hasReaderRecoveryEvidence(), independentPlan(), planningRejection(), ActionFact, ActionFactSchema, inspectRejectedPlan(), planningAction(), PlanningOwner (+38 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recovery-route.ts"
Cohesion: 0.12
Nodes (25): ROOT, actions, advanceRecovery(), Commit, RecoveryActions, HoursActions, planningHold(), teachPlanning() (+17 more)

### Community 161 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.08
Nodes (61): assertNoCheckoutFilters(), records(), unreadable(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch() (+53 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (89): candidateWorkspaceEnvironment(), withHarnessWork(), suppliedInstructionsCodexArguments(), quotaProposal(), assignmentSubject(), dispatchExposure(), prepareExposure(), Hash (+81 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.10
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.03
Nodes (127): SubjectFixSchema, authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive() (+119 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "detail-html.cjs"
Cohesion: 0.36
Nodes (5): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 168 - "inventory-startup-wait.ts"
Cohesion: 0.36
Nodes (7): ALWAYS, HEADED, inventoryStartupWait(), readsInventory(), STARTUP_WAIT_REASON, stoppedBaseRefresh(), stoppedReviewRepair()

### Community 169 - "poll-timings.ts"
Cohesion: 0.12
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 172 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 173 - "telemetry.ts"
Cohesion: 0.07
Nodes (44): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+36 more)

### Community 174 - "conversations/slack.ts"
Cohesion: 0.10
Nodes (16): MergeNotifications, comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+8 more)

### Community 175 - "unsettledEffects"
Cohesion: 0.06
Nodes (53): completed(), pending(), BrainStatusSchema, identity, parseBrainStatus(), acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema (+45 more)

### Community 176 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "open-issue-list.ts"
Cohesion: 0.40
Nodes (5): ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES

### Community 179 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "GitHubDelivery"
Cohesion: 0.05
Nodes (78): removeAdoptedClone(), file, run, runs, safeComparison(), sha, time, verifySuccessorRun() (+70 more)

### Community 182 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (33): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+25 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (24): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+16 more)

### Community 188 - "hasUncertainEffects"
Cohesion: 0.14
Nodes (26): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+18 more)

### Community 189 - "digest"
Cohesion: 0.04
Nodes (77): currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution(), single() (+69 more)

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "TicketJob"
Cohesion: 0.05
Nodes (64): BasePreflightBoardRetry, writerRestartInstruction(), scratchInstructions(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+56 more)

### Community 197 - "features.ts"
Cohesion: 0.11
Nodes (23): FeaturePlanningConfig, normalizeRound(), FeatureApproval, FeatureAuthority, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption, FeatureOption (+15 more)

### Community 198 - "owner-merged-stopped.ts"
Cohesion: 0.18
Nodes (20): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+12 more)

### Community 201 - "spawn-command.ts"
Cohesion: 0.17
Nodes (18): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), inactivityWatch(), At, Errno, errno(), GroupInventory (+10 more)

### Community 202 - ".getEffect"
Cohesion: 0.05
Nodes (101): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), hasLaneEffect(), readBackLegacyLane() (+93 more)

### Community 203 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (92): queueMergeNotice(), observeFailedMergeChecks(), observe(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive() (+84 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "LessonsPanel.tsx"
Cohesion: 0.08
Nodes (45): lessonDecisionState(), OutboxLessonDecision(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), followUp(), BlockerFollowups() (+37 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "Effects"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 220 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 223 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `.emit`, `board-preflight.ts`, `metadata-admission.ts`, `jira-stage.ts`, `project-holds.ts`, `run-retrospective.ts`, `incidents/routes.ts`, `delivery-retry.ts`, `holdReason`, `conversations/conversations.ts`, `assignment-poll.ts`, `decide-review.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `refused-qa-result.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `lesson-selection.ts`, `judge-resumes.ts`, `github/issue-publication.ts`, `learning-packet.ts`, `accessibility-sources.ts`, `accept-retrospective.ts`, `deploy.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `quota-governor.ts`, `display-check.ts`, `ref_node_sqlite`, `jiraBinding`, `StageResult`, `agents.ts`, `sanitize`, `stopped-record.ts`, `requireProof`, `tracking-issue.ts`, `enrollment-gate.ts`, `read-only-stop.ts`, `ref_zod`, `scheduled-work.ts`, `projects.ts`, `track-alerts.ts`, `history-budget.ts`, `ref_node_path`, `delivery-authority.ts`, `projectPolicy`, `park-writes.ts`, `trial-pr-edit.ts`, `TeamMessage`, `plan-handoff.ts`, `original-git.ts`, `authorize.ts`, `Offices`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `indeterminate`, `marker-correction.ts`, `project-bindings.ts`, `ref_node_crypto`, `write-boundary.ts`, `command`, `cms-handoff/capture.ts`, `.save`, `ref_node_util`, `assignment-poll-interval.ts`, `writer-admission.ts`, `scheduler.ts`, `offices.ts`, `shared.ts`, `source-review-evidence.ts`, `sign-in-unpark.ts`, `github-readiness.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `checkedProjectKey`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `draft-provenance.ts`, `enrollment-gate.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `remove-candidate.ts`, `recovery-read-scope.ts`, `session-bridge.ts`, `daily-cto.ts`, `identity-runtime.ts`, `http/commands.ts`, `ITDeskBlockers.tsx`, `readBoundedBytesNoFollowSync`, `scoped-reads.ts`, `verify-retirement.ts`, `owned-artifact.ts`, `retirement-hold.ts`, `assignment-prompt.ts`, `promotion-pr.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `outbox.ts`, `copy.ts`, `observe-metadata-patch.ts`, `interrupted-work-recovery.ts`, `accept-stage-result.ts`, `time-readback.ts`, `work.ts`, `recovery-route.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `state-parts.ts`, `follow-operations.ts`, `inventory-startup-wait.ts`, `poll-timings.ts`, `source-review-boundary.ts`, `conversations/slack.ts`, `unsettledEffects`, `GitHubDelivery`, `cost-ledger.ts`, `hasUncertainEffects`, `digest`, `TicketJob`, `owner-merged-stopped.ts`, `.getEffect`, `github-check-selection.ts`, `Effects`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `.emit` be split into smaller, more focused modules?**
  _Cohesion score 0.04249947401641069 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `digest` to `.emit`, `readBoundedBytesNoFollowSync`, `verify-retirement.ts`, `board-preflight.ts`, `owned-artifact.ts`, `metadata-admission.ts`, `project-holds.ts`, `holdReason`, `Store`, `outbox.ts`, `copy.ts`, `observe-metadata-patch.ts`, `recover-source-scan.ts`, `accept-stage-result.ts`, `recovery-route.ts`, `covered-alert/observe.ts`, `worker-runtime.ts`, `observed.ts`, `follow-operations.ts`, `sanitize`, `unsettledEffects`, `release-marker-policy.ts`, `GitHubDelivery`, `source-scan-archive.ts`, `hasUncertainEffects`, `ref_node_path`, `delivery-authority.ts`, `projectPolicy`, `park-writes.ts`, `trial-pr-edit.ts`, `TeamMessage`, `plan-handoff.ts`, `TicketJob`, `github-check-selection.ts`, `failed-native-files.ts`, `marker-correction.ts`, `ref_node_crypto`, `ref_node_util`, `source-review-evidence.ts`, `github-readiness.ts`, `draft-provenance.ts`, `publish-pr.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `OrgChart.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12550607287449392 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `readBoundedBytesNoFollowSync`, `.emit`, `board-preflight.ts`, `owned-artifact.ts`, `retirement-hold.ts`, `metadata-admission.ts`, `officeTime`, `project-holds.ts`, `index.tsx`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `delivery-retry.ts`, `holdReason`, `Store`, `App.tsx`, `outbox.ts`, `assignment-poll.ts`, `conversations/conversations.ts`, `decide-review.ts`, `interrupted-work-recovery.ts`, `refused-qa-result.ts`, `accept-stage-result.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `work.ts`, `resume-arrivals.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `StageResult`, `agents.ts`, `sanitize`, `stopped-record.ts`, `unsettledEffects`, `tracking-issue.ts`, `GitHubDelivery`, `read-only-stop.ts`, `scheduled-work.ts`, `track-alerts.ts`, `hasUncertainEffects`, `ref_node_path`, `delivery-authority.ts`, `digest`, `park-writes.ts`, `trial-pr-edit.ts`, `TeamMessage`, `plan-handoff.ts`, `original-git.ts`, `owner-merged-stopped.ts`, `.getEffect`, `github-check-selection.ts`, `marker-correction.ts`, `ref_node_crypto`, `call-scope.ts`, `assignment-poll-interval.ts`, `writer-admission.ts`, `shared.ts`, `sign-in-unpark.ts`, `github-readiness.ts`, `retire-backlogged.ts`, `draft-provenance.ts`, `enrollment-gate.ts`, `publish-pr.ts`, `remove-candidate.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `board-preflight.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06631299734748011 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05543298400441258 - nodes in this community are weakly interconnected._