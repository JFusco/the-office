# Graph Report - the-office  (2026-12-16)

## Corpus Check
- 1996 files · ~910,562 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11160 nodes · 52445 edges · 226 communities (218 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1591 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `20a8de43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- inspect.ts
- Role
- Execute
- cx
- compare-handoffs.ts
- metadata-admission.ts
- jira-stage.ts
- .getEffect
- index.tsx
- run-retrospective.ts
- RepairAction
- delivery-retry.ts
- deploy-plan.ts
- holdReason
- App.tsx
- incidents.ts
- sanitize
- .emit
- decide-review.ts
- recover-source-scan.ts
- constellation-runtime.ts
- repair-activation.ts
- accept-stage-result.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- lesson-selection.ts
- incidents/routes.ts
- store/effects.ts
- retrospective-subject.ts
- accessibility-sources.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- dependencies.ts
- knowledge.ts
- observed.ts
- call-scope.ts
- display-check.ts
- ref_node_sqlite
- jira-azure/issue-publication.ts
- ticket-stage-runner.ts
- qa/assignment.ts
- service-health.ts
- authorization.ts
- stopped-record.ts
- bare-value.ts
- requireProof
- projects.ts
- ref_react
- tracking-issue.ts
- enrollment-gate.ts
- source-scan-archive.ts
- read-only-stop.ts
- Store
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- stage-result-schema.ts
- track-alerts.ts
- Execute
- repair-session.ts
- controller-runtime.ts
- projectPolicy
- park-writes.ts
- trial-pr-edit.ts
- supersedingDelivery
- OfficeScene.tsx
- plan-handoff.ts
- original-git.ts
- ref_node_crypto
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- indeterminate
- follow-deploy.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- store.ts
- judge-resumes.ts
- deployPaths
- cms-handoff/capture.ts
- jiraBinding
- pre-tool-vendor-readback.ts
- metered-runner.ts
- checkpoint-completion.ts
- resolve-recipient.ts
- writer-admission.ts
- scheduler.ts
- features.ts
- it-specialist.ts
- source-review-evidence.ts
- resume-after-sign-in.ts
- request.ts
- snapshot-stores.ts
- retire-backlogged.ts
- ticket-evidence.ts
- json
- pr-observation-graphql.ts
- investigation/wake.ts
- brain-maintenance.ts
- failed-native-provider.ts
- readBoundedNoFollowSync
- link-draft-issue.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- github-workflows.ts
- TimeBook.tsx
- remove-candidate.ts
- replay.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- http/commands.ts
- publish-refresh.cjs
- RecoveryReadEvidence
- QuestionStepper.tsx
- ITDeskBlockers.tsx
- audit.ts
- candidate-workspace.ts
- verify-retirement.ts
- run-accounting.ts
- pnpm-age-violation.ts
- assignment-prompt.ts
- follow-production.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- investigations/ledger.ts
- source-observation.ts
- Ticket
- outbox.ts
- intent.ts
- pr-observation-shape.ts
- preferences-store.ts
- metadata-park-words.ts
- notifications.ts
- call-ledger.ts
- deliveryInputSha256
- time-readback.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- model-routes.ts
- work.ts
- .open
- recovery-route.ts
- recover-native.ts
- covered-alert/observe.ts
- bound-writer.ts
- timed-statements.ts
- ref_zod
- reconcile-merges.cjs
- unsettledEffects
- contracts/failed-check-diagnosis.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- spawn-command.ts
- telemetry.ts
- agents.ts
- retired-completion.ts
- checkout-status.ts
- state-parts.ts
- cms-source-coverage.ts
- worker-runtime.ts
- release-marker-policy.ts
- queue-repairs.ts
- transport.ts
- deployment-fence.ts
- pre-tool-command-inventory.ts
- validate_pr_body.cjs
- publisher-wait.ts
- cost-ledger.ts
- TicketJob
- wiki-check.ts
- session-snapshot-cleanup.ts
- unsent-time.ts
- commit-object.ts
- serve-graph.cjs
- merge-notice-evidence.ts
- restoreInPlace
- delivery-binding.ts
- normalize-question.ts
- shared.ts
- source-comparison-packet.ts
- Outbox.tsx
- record-push.ts
- project-graphql.ts
- github-delivery.ts
- connectWith
- provider-email.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- officeTime
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- command-registry.ts
- excerpts.ts
- qa-comment.ts
- packed-consumer-pnpm.ts
- validate_wiki_pr_body.cjs
- incident-command.ts
- install-service.mjs
- unit-test-scope.mjs
- handover-cms.ts
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 782 edges
2. `TicketJob` - 430 edges
3. `digest()` - 351 edges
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
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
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

## Communities (226 total, 8 thin omitted)

### Community 0 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 1 - "Role"
Cohesion: 0.10
Nodes (42): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+34 more)

### Community 2 - "Execute"
Cohesion: 0.07
Nodes (86): resumeBasePreflightBoard(), hasOrdinaryLaneWrite(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation, laneWrite(), moveCardOnce() (+78 more)

### Community 3 - "cx"
Cohesion: 0.06
Nodes (107): FeatureDocuments(), MarkdownBody, views, FeatureList(), FeatureOverview(), FeatureWorkspace(), phases, Investigations() (+99 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (135): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), retryRead(), runHarnessStage(), harnessStageResult() (+127 more)

### Community 6 - "jira-stage.ts"
Cohesion: 0.05
Nodes (70): intakeMembership(), movedHeadNote(), parksInJira(), jiraIntakePrompt(), jiraReadbackPrompt(), jiraReconcilePrompt(), jiraTransitionPrompt(), plainResume() (+62 more)

### Community 7 - ".getEffect"
Cohesion: 0.08
Nodes (57): unreplayableQuotaWriter(), latestWriterRun(), writerRestartPending(), protectedAlertOriginal(), recognized, deliveryAdmission(), activeEffectId(), HarnessEffect (+49 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (78): authors, FeatureConversation(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), SendFeatureAction (+70 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (108): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), recordLearningOpportunity(), baselined() (+100 more)

### Community 10 - "RepairAction"
Cohesion: 0.13
Nodes (6): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request

### Community 11 - "delivery-retry.ts"
Cohesion: 0.08
Nodes (62): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+54 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (36): runningRevision(), runningRevision(), ROOT, runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+28 more)

### Community 13 - "holdReason"
Cohesion: 0.03
Nodes (182): AdmissionOwners, matchingOwner(), recordJobApproach(), observePrerequisites(), checkAdoption(), partialLocalCleanupCandidate(), activationAuditResponseSchema(), ActivationAuditSchema (+174 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (53): activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App(), BrainWorkspace (+45 more)

### Community 15 - "incidents.ts"
Cohesion: 0.07
Nodes (59): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair(), displayFailure(), clip() (+51 more)

### Community 16 - "sanitize"
Cohesion: 0.06
Nodes (48): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+40 more)

### Community 17 - ".emit"
Cohesion: 0.02
Nodes (113): MergeNotifications, queueMergeNotice(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery() (+105 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (96): DailyCTOSummary, deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem (+88 more)

### Community 19 - "recover-source-scan.ts"
Cohesion: 0.15
Nodes (22): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, missingSourceKey() (+14 more)

### Community 20 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (59): BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+51 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (86): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KeychainKeySource, KnownProject, only() (+78 more)

### Community 22 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (74): currentBoundWorker(), readBoundRecovery(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+66 more)

### Community 23 - "index.ts"
Cohesion: 0.07
Nodes (29): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+21 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.05
Nodes (117): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+109 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.21
Nodes (15): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, MergeNoticeEvidence, isMergeCommit() (+7 more)

### Community 26 - "lesson-selection.ts"
Cohesion: 0.11
Nodes (43): INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage(), appliesToProject() (+35 more)

### Community 27 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (113): citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory() (+105 more)

### Community 28 - "store/effects.ts"
Cohesion: 0.06
Nodes (47): FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), Assign, Board (+39 more)

### Community 29 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (56): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), deliveryMetrics(), median() (+48 more)

### Community 30 - "accessibility-sources.ts"
Cohesion: 0.16
Nodes (25): actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields, handoffFinding(), handoffIssue() (+17 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (69): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+61 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (54): writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence, operation (+46 more)

### Community 33 - "deploy.ts"
Cohesion: 0.12
Nodes (47): fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext, DeployTimings, deploy() (+39 more)

### Community 34 - "dependencies.ts"
Cohesion: 0.10
Nodes (64): currentOutbox(), coveredAuthority(), compatible(), dependencyEligibility(), issueKey(), PrerequisiteSchema, validatePrerequisites(), prerequisitesMet() (+56 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.06
Nodes (53): AssignmentHints, assignmentQuery(), common, problems, products, relevantNote(), tokens(), vocabulary (+45 more)

### Community 36 - "observed.ts"
Cohesion: 0.07
Nodes (63): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy() (+55 more)

### Community 37 - "call-scope.ts"
Cohesion: 0.10
Nodes (17): bindGitHubRunner(), boundGitHubRunner(), githubCli(), Runner, scopes, STAGES, AppPrincipals, QuotaGovernor (+9 more)

### Community 38 - "display-check.ts"
Cohesion: 0.06
Nodes (59): recordDeployedFixes(), sameRelease(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256 (+51 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.10
Nodes (49): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+41 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (13): JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+5 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (72): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+64 more)

### Community 42 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+19 more)

### Community 43 - "service-health.ts"
Cohesion: 0.11
Nodes (23): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+15 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (81): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+73 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (66): capabilityBlockedReviews(), latestReviews(), ActionStores, currentContract(), Finding, finding(), readback, Source (+58 more)

### Community 46 - "bare-value.ts"
Cohesion: 0.10
Nodes (34): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+26 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (79): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, currentWriteCredential(), scope (+71 more)

### Community 48 - "projects.ts"
Cohesion: 0.05
Nodes (73): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+65 more)

### Community 49 - "ref_react"
Cohesion: 0.06
Nodes (63): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+55 more)

### Community 50 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (62): coveredIssueReadback(), closure(), comment(), readBackOrThrow(), alertClosureNotice(), AlertIssue, alertIssueBody(), alertIssueTitle() (+54 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.12
Nodes (59): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+51 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): CaptureRecipient, cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+12 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.09
Nodes (35): nextAttemptAt(), consecutiveReadOnlyStops(), localReadContractStop(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), readOnlyStopBlocker(), readOnlyStopReason() (+27 more)

### Community 54 - "Store"
Cohesion: 0.04
Nodes (38): GitHubFeaturePublisher, helperTelemetry(), GitHubOperations, credentialOptions(), writerRefused(), writerSuccessor(), HandlerRules, IncidentsRouteContext (+30 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (46): stoppedDeliveryTitle(), gateRegisteredDelivery(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+38 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.12
Nodes (20): implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git, git(), Project (+12 more)

### Community 58 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 59 - "track-alerts.ts"
Cohesion: 0.21
Nodes (12): ALERT_SCAN_INTERVAL_MS, alertScanDue(), recordAlertScan(), scanned, unsettledAlert(), ALERT_GRACE_MS, DependabotAlert, dependabotAlert() (+4 more)

### Community 60 - "Execute"
Cohesion: 0.24
Nodes (5): boundedOutput(), HistoryBudget, ClassifyInput, Execute, MarkerCheckInput

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (42): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+34 more)

### Community 62 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine, option() (+10 more)

### Community 63 - "projectPolicy"
Cohesion: 0.19
Nodes (19): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+11 more)

### Community 64 - "park-writes.ts"
Cohesion: 0.11
Nodes (48): ProjectCard, advanceMetadataPark(), Parked, releaseWords(), sentAnything(), advanceHistoricalPark(), assertParkAuthority(), assertParkCurrent() (+40 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.04
Nodes (115): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+107 more)

### Community 66 - "supersedingDelivery"
Cohesion: 0.13
Nodes (32): finishLegacyItReadback(), pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), HISTORY_RULE, existingItHandoff(), queueItHandoff() (+24 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (60): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+52 more)

### Community 68 - "plan-handoff.ts"
Cohesion: 0.09
Nodes (48): currentResolution(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution(), single() (+40 more)

### Community 69 - "original-git.ts"
Cohesion: 0.15
Nodes (33): Classification, fetchMissingTips(), Candidate, Owner, admitMarkedPush(), Candidate, MarkerObservation, publicationRefs() (+25 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.08
Nodes (62): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+54 more)

### Community 71 - "offices.ts"
Cohesion: 0.05
Nodes (38): ConversationRetry, reconcileConversation(), QuestionNotifications, GitHubCalls, suggestions(), connectInitiative(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+30 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (48): ObservedIncident, Owners, checkpoint(), exists(), observerCommand(), ObserverIO, recoveryStatus(), AgentPaths (+40 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.18
Nodes (27): OPERATOR_LOGIN, ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted() (+19 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.07
Nodes (69): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+61 more)

### Community 75 - "security.ts"
Cohesion: 0.06
Nodes (46): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+38 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.11
Nodes (18): author, card, checkout, comment, commit, failure, final, initial (+10 more)

### Community 77 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 78 - "follow-deploy.ts"
Cohesion: 0.10
Nodes (41): activatedFollow(), binding(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), readActiveRelease(), checkRepairTarget() (+33 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.07
Nodes (60): readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch() (+52 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.08
Nodes (43): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs() (+35 more)

### Community 82 - "store.ts"
Cohesion: 0.02
Nodes (213): recoverCTOInput(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject() (+205 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (40): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+32 more)

### Community 84 - "deployPaths"
Cohesion: 0.13
Nodes (28): controllerStartFailure(), status(), unfinishedDeployments(), DeployOutcome, append(), assertNext(), deployJournalPath(), DeployJournalView (+20 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.08
Nodes (39): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+31 more)

### Community 86 - "jiraBinding"
Cohesion: 0.07
Nodes (79): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+71 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (26): inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp(), bindOriginalMaintenanceWorkers() (+18 more)

### Community 88 - "metered-runner.ts"
Cohesion: 0.10
Nodes (36): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages() (+28 more)

### Community 89 - "checkpoint-completion.ts"
Cohesion: 0.25
Nodes (7): BrainStatusSchema, identity, acceptedBrainReadback(), coverageSchema, nativeReadbackOwner(), verified, DailyCheckpoint

### Community 90 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 91 - "writer-admission.ts"
Cohesion: 0.11
Nodes (39): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+31 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - "features.ts"
Cohesion: 0.07
Nodes (74): featureItemComplete(), reconcileFeatureCompletion(), discoveryPrompt(), planPrompt(), currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait() (+66 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.09
Nodes (49): BaselineClaim, assertActionableFinding(), readRetainedSource(), IssueEvidence, issueLines(), matchesScannerObservation(), readBinding(), scannerIssueEvidence() (+41 more)

### Community 96 - "resume-after-sign-in.ts"
Cohesion: 0.18
Nodes (16): hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState, signInState() (+8 more)

### Community 97 - "request.ts"
Cohesion: 0.09
Nodes (62): accountedWrite(), publishedHead(), sha(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), REBASE (+54 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.17
Nodes (24): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+16 more)

### Community 99 - "retire-backlogged.ts"
Cohesion: 0.11
Nodes (21): requeueSpentPreflight(), initialBacklog(), hasLaneEffect(), readBackLegacyLane(), Route, initialManualStart(), ProjectProgress, NOT_LANDED_SETTLE_MS (+13 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.07
Nodes (58): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), assetDownloader(), attachmentKind() (+50 more)

### Community 101 - "json"
Cohesion: 0.10
Nodes (23): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+15 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.11
Nodes (32): ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages, embeddedHead() (+24 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (69): readOnlyHistory(), draftStoppedByInvestigation(), planningOwner(), JsonLayers, AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials() (+61 more)

### Community 104 - "brain-maintenance.ts"
Cohesion: 0.13
Nodes (20): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+12 more)

### Community 105 - "failed-native-provider.ts"
Cohesion: 0.24
Nodes (9): project, [projectId, jobId, ...extra], dailyCheckpointRoute(), Project, projectById(), checkout(), FailedCatalog, page() (+1 more)

### Community 106 - "readBoundedNoFollowSync"
Cohesion: 0.23
Nodes (14): unassigned(), readBoundedNoFollowSync(), contractCli(), Category, enabled(), Provider, sha(), workerContract() (+6 more)

### Community 107 - "link-draft-issue.ts"
Cohesion: 0.15
Nodes (20): publicationClosingQuery, publishedClosingIssues(), MISSING_NATIVE_LINK, CARD_READ_ARGS, readSavedCard(), savedBoardUpdate(), validCardRead(), assertExistingPublication() (+12 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.19
Nodes (22): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), midnight() (+14 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (47): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+39 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "github-workflows.ts"
Cohesion: 0.15
Nodes (20): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+12 more)

### Community 113 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (33): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+25 more)

### Community 114 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (26): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+18 more)

### Community 115 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.09
Nodes (49): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubProject() (+41 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.09
Nodes (38): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable() (+30 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.04
Nodes (67): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson(), RollupResult (+59 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.05
Nodes (62): Write, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppOnly (+54 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.10
Nodes (30): configureNotices(), noticeState(), retryRecipientLookup(), admitPublisherRecovery(), DiscoveryResumeInput, requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback() (+22 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 127 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView() (+11 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "candidate-workspace.ts"
Cohesion: 0.15
Nodes (22): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+14 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.14
Nodes (25): [id, job, ...extra], project, OwnerCloseoutBoard, coveredEffects(), matchesCoveredCloseIntent(), assertOriginalClaims(), ClaimStore, originalClaimEvidence() (+17 more)

### Community 131 - "run-accounting.ts"
Cohesion: 0.05
Nodes (67): BoundedRead, done(), readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost() (+59 more)

### Community 132 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.11
Nodes (23): boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject(), clearUnblockBrief() (+15 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.08
Nodes (28): qualify(), sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), easternDate(), MaintenanceSchema, MAINTENANCE_NATIVE_GUIDANCE (+20 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.12
Nodes (42): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+34 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (49): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+41 more)

### Community 142 - "source-observation.ts"
Cohesion: 0.20
Nodes (11): ids, mode, origin, passage, positive, revision, sha256, receipt (+3 more)

### Community 143 - "Ticket"
Cohesion: 0.13
Nodes (15): carriedNotRepeated(), changeScopeNote(), Scoped, implementationWorkerContext(), JiraOperations, RefusedQAResult, assertContinuableWorktree(), CONTINUABLE (+7 more)

### Community 144 - "outbox.ts"
Cohesion: 0.08
Nodes (39): ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+31 more)

### Community 145 - "intent.ts"
Cohesion: 0.06
Nodes (56): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+48 more)

### Community 146 - "pr-observation-shape.ts"
Cohesion: 0.15
Nodes (23): withGitHubOperation(), githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), enumValue(), graphqlPR() (+15 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (11): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+3 more)

### Community 148 - "metadata-park-words.ts"
Cohesion: 0.42
Nodes (9): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+1 more)

### Community 149 - "notifications.ts"
Cohesion: 0.15
Nodes (15): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+7 more)

### Community 150 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 151 - "deliveryInputSha256"
Cohesion: 0.06
Nodes (105): DECISION_KINDS, needsDecision(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach() (+97 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.15
Nodes (16): Attempt, JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+8 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "model-routes.ts"
Cohesion: 0.13
Nodes (21): assertModelOverrides(), CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, qaPolicyRoute() (+13 more)

### Community 158 - "work.ts"
Cohesion: 0.13
Nodes (18): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, ProjectReadiness, AssignmentResult, CompletionCondition (+10 more)

### Community 159 - ".open"
Cohesion: 0.21
Nodes (5): PartRow, partSize(), StateParts, initialSnapshot(), initializeStoreSchema()

### Community 160 - "recovery-route.ts"
Cohesion: 0.04
Nodes (78): hasReaderRecoveryEvidence(), ActionFact, ActionFactSchema, actionFacts(), admitRepairWaits(), Covered, COVERING, expiryEvent() (+70 more)

### Community 161 - "recover-native.ts"
Cohesion: 0.33
Nodes (12): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryEvidence(), nightly() (+4 more)

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.07
Nodes (64): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), assertCompleteStatusTrace(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment() (+56 more)

### Community 163 - "bound-writer.ts"
Cohesion: 0.09
Nodes (31): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+23 more)

### Community 164 - "timed-statements.ts"
Cohesion: 0.18
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 165 - "ref_zod"
Cohesion: 0.04
Nodes (126): displayIncident(), displaySpecs, displayEnabled(), parseUniqueJson(), SubjectFixSchema, authorizeRepair(), Check, diagnosisOnly() (+118 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "unsettledEffects"
Cohesion: 0.10
Nodes (36): deliveryRetryDecisions(), restartStoppedWriters(), unchangedSinceAccepted(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+28 more)

### Community 168 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "spawn-command.ts"
Cohesion: 0.11
Nodes (23): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+15 more)

### Community 173 - "telemetry.ts"
Cohesion: 0.14
Nodes (22): telemetryRoute(), CostCompleteness, CostEntry, CostLedgerState, ISSUE_KEY, TelemetryRow, TelemetrySync, UsageCompleteness (+14 more)

### Community 174 - "agents.ts"
Cohesion: 0.05
Nodes (48): channelNoticeAuthorized(), ConversationResultSchema, followupReadOnly(), reconcileNoticeConfirmations(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory() (+40 more)

### Community 175 - "retired-completion.ts"
Cohesion: 0.15
Nodes (15): brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), completion, digest, file, followup, pr (+7 more)

### Community 176 - "checkout-status.ts"
Cohesion: 0.22
Nodes (8): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, passive, TraceEvent, trustedInstallation()

### Community 177 - "state-parts.ts"
Cohesion: 0.17
Nodes (15): snapshot(), snapshotText(), redactedText(), START_EVENT_KINDS, START_STATE_SHAPES, withoutStartValue(), LARGE_KEY_CHARS, plain() (+7 more)

### Community 178 - "cms-source-coverage.ts"
Cohesion: 0.20
Nodes (14): CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance() (+6 more)

### Community 179 - "worker-runtime.ts"
Cohesion: 0.10
Nodes (26): candidateWorkspaceEnvironment(), files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), labels, toolActivity() (+18 more)

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "queue-repairs.ts"
Cohesion: 0.08
Nodes (48): readQuotaCandidate(), Execute, installDependencies(), major(), removeAdoptedClone(), recoverSuccessorPublication(), Check, harnessChecks() (+40 more)

### Community 182 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog(), writerGap() (+17 more)

### Community 183 - "deployment-fence.ts"
Cohesion: 0.17
Nodes (10): assertToken(), Body, DeploymentFence, DeploymentFenceState, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 184 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (31): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+23 more)

### Community 188 - "TicketJob"
Cohesion: 0.03
Nodes (128): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+120 more)

### Community 189 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 192 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "delivery-binding.ts"
Cohesion: 0.36
Nodes (9): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), deliveryHints(), safe() (+1 more)

### Community 197 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 198 - "shared.ts"
Cohesion: 0.04
Nodes (77): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts(), read() (+69 more)

### Community 199 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 200 - "Outbox.tsx"
Cohesion: 0.06
Nodes (50): knowledgeOutbox(), TeamView, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision() (+42 more)

### Community 201 - "record-push.ts"
Cohesion: 0.12
Nodes (25): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+17 more)

### Community 202 - "project-graphql.ts"
Cohesion: 0.07
Nodes (73): recheckBasePreflight(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), Lane, laneName(), MOVABLE (+65 more)

### Community 203 - "github-delivery.ts"
Cohesion: 0.03
Nodes (121): writerRestartInstruction(), scratchInstructions(), dependabotReviewGuidance(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, DependencyStores, Execute (+113 more)

### Community 204 - "connectWith"
Cohesion: 0.33
Nodes (6): health(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 205 - "provider-email.ts"
Cohesion: 0.24
Nodes (9): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+1 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "officeTime"
Cohesion: 0.07
Nodes (57): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+49 more)

### Community 216 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 217 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "qa-comment.ts"
Cohesion: 0.39
Nodes (6): plainWords(), tidy(), OUTCOME, qaComment(), remote(), STAGE

### Community 220 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 222 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 223 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 224 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 225 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `inspect.ts`, `Execute`, `metadata-admission.ts`, `jira-stage.ts`, `.getEffect`, `run-retrospective.ts`, `delivery-retry.ts`, `holdReason`, `sanitize`, `.emit`, `decide-review.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `accept-stage-result.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `lesson-selection.ts`, `incidents/routes.ts`, `store/effects.ts`, `retrospective-subject.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `deploy.ts`, `dependencies.ts`, `knowledge.ts`, `observed.ts`, `ref_node_sqlite`, `jira-azure/issue-publication.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `stopped-record.ts`, `requireProof`, `tracking-issue.ts`, `enrollment-gate.ts`, `read-only-stop.ts`, `scheduled-work.ts`, `api-routes.ts`, `track-alerts.ts`, `Execute`, `controller-runtime.ts`, `projectPolicy`, `park-writes.ts`, `trial-pr-edit.ts`, `supersedingDelivery`, `plan-handoff.ts`, `original-git.ts`, `ref_node_crypto`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `indeterminate`, `marker-correction.ts`, `project-bindings.ts`, `store.ts`, `judge-resumes.ts`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `checkpoint-completion.ts`, `writer-admission.ts`, `scheduler.ts`, `features.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `resume-after-sign-in.ts`, `request.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `json`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `brain-maintenance.ts`, `failed-native-provider.ts`, `readBoundedNoFollowSync`, `link-draft-issue.ts`, `time-scope.ts`, `jira-time.ts`, `github-workflows.ts`, `remove-candidate.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `http/commands.ts`, `ITDeskBlockers.tsx`, `audit.ts`, `candidate-workspace.ts`, `verify-retirement.ts`, `run-accounting.ts`, `assignment-prompt.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `investigations/ledger.ts`, `Ticket`, `outbox.ts`, `intent.ts`, `notifications.ts`, `deliveryInputSha256`, `time-readback.ts`, `.open`, `recovery-route.ts`, `recover-native.ts`, `covered-alert/observe.ts`, `bound-writer.ts`, `ref_zod`, `unsettledEffects`, `source-review-boundary.ts`, `telemetry.ts`, `agents.ts`, `retired-completion.ts`, `worker-runtime.ts`, `queue-repairs.ts`, `cost-ledger.ts`, `TicketJob`, `unsent-time.ts`, `delivery-binding.ts`, `shared.ts`, `source-comparison-packet.ts`, `record-push.ts`, `project-graphql.ts`, `github-delivery.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.10014513788098693 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `audit.ts`, `inspect.ts`, `Execute`, `verify-retirement.ts`, `cx`, `metadata-admission.ts`, `.getEffect`, `run-retrospective.ts`, `delivery-retry.ts`, `holdReason`, `App.tsx`, `outbox.ts`, `sanitize`, `.emit`, `decide-review.ts`, `accept-stage-result.ts`, `deliveryInputSha256`, `linked-pickup.ts`, `observe-github-merges.ts`, `retrospective-subject.ts`, `dependencies.ts`, `covered-alert/observe.ts`, `bound-writer.ts`, `call-scope.ts`, `unsettledEffects`, `contracts/failed-check-diagnosis.ts`, `ticket-stage-runner.ts`, `authorization.ts`, `stopped-record.ts`, `tracking-issue.ts`, `queue-repairs.ts`, `Store`, `scheduled-work.ts`, `track-alerts.ts`, `Execute`, `park-writes.ts`, `trial-pr-edit.ts`, `merge-notice-evidence.ts`, `supersedingDelivery`, `plan-handoff.ts`, `original-git.ts`, `shared.ts`, `delivery-binding.ts`, `record-push.ts`, `project-graphql.ts`, `github-delivery.ts`, `marker-correction.ts`, `store.ts`, `writer-admission.ts`, `scheduler.ts`, `features.ts`, `it-specialist.ts`, `request.ts`, `retire-backlogged.ts`, `investigation/wake.ts`, `link-draft-issue.ts`, `remove-candidate.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Execute` be split into smaller, more focused modules?**
  _Cohesion score 0.07026652821045344 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `Execute`, `metadata-admission.ts`, `run-retrospective.ts`, `delivery-retry.ts`, `deploy-plan.ts`, `holdReason`, `.emit`, `recover-source-scan.ts`, `accept-stage-result.ts`, `index.ts`, `incidents/routes.ts`, `store/effects.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `deploy.ts`, `dependencies.ts`, `observed.ts`, `call-scope.ts`, `display-check.ts`, `jira-azure/issue-publication.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `authorization.ts`, `requireProof`, `projects.ts`, `source-scan-archive.ts`, `api-routes.ts`, `repair-session.ts`, `controller-runtime.ts`, `projectPolicy`, `original-git.ts`, `ref_node_crypto`, `command.ts`, `hours-history.ts`, `follow-deploy.ts`, `marker-correction.ts`, `project-bindings.ts`, `store.ts`, `deployPaths`, `cms-handoff/capture.ts`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `checkpoint-completion.ts`, `source-review-evidence.ts`, `request.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `json`, `investigation/wake.ts`, `brain-maintenance.ts`, `failed-native-provider.ts`, `link-draft-issue.ts`, `jira-time.ts`, `remove-candidate.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `http/commands.ts`, `candidate-workspace.ts`, `verify-retirement.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `Ticket`, `intent.ts`, `notifications.ts`, `time-readback.ts`, `recover-native.ts`, `bound-writer.ts`, `ref_zod`, `unsettledEffects`, `agents.ts`, `retired-completion.ts`, `worker-runtime.ts`, `queue-repairs.ts`, `pre-tool-command-inventory.ts`, `cost-ledger.ts`, `wiki-check.ts`, `delivery-binding.ts`, `shared.ts`, `record-push.ts`, `project-graphql.ts`, `github-delivery.ts`, `connectWith`, `provider-email.ts`, `candidate-sandbox.ts`, `command-registry.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `cx` be split into smaller, more focused modules?**
  _Cohesion score 0.06323044650884027 - nodes in this community are weakly interconnected._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.041930826690101064 - nodes in this community are weakly interconnected._