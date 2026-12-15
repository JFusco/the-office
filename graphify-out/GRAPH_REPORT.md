# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1988 files · ~905,962 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11124 nodes · 52255 edges · 219 communities (209 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1586 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d3b1a467`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- PeoplePanel.tsx
- Store
- officeTime
- compare-handoffs.ts
- metadata-admission.ts
- redact-evidence.ts
- app-config.ts
- index.tsx
- run-retrospective.ts
- judge-resumes.ts
- delivery-retry.ts
- ref_node_fs
- digest
- App.tsx
- incidents.ts
- .emit
- assignment-poll.ts
- decide-review.ts
- sha
- MapView.tsx
- repair-activation.ts
- github-delivery.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- interrupted-work-recovery.ts
- incidents/routes.ts
- process.ts
- learning-packet.ts
- accessibility-sources.ts
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- weekly-rollup.ts
- knowledge.ts
- quota-governor.ts
- display-check.ts
- ref_node_sqlite
- jira-azure/issue-publication.ts
- Ticket
- jira-stage.ts
- shared.ts
- authorization.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- local-config.ts
- Library.tsx
- Execute
- enrollment-gate.ts
- readBoundedNoFollowSync
- own-work.ts
- .transaction
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- stage-result-schema.ts
- alert-issue.ts
- history-budget.ts
- ref_node_os
- controller-runtime.ts
- cms-handoff/ledger.ts
- assertDeliveryMayMutate
- trial-pr-edit.ts
- enrollment-gate.ts
- OfficeScene.tsx
- action-facts.ts
- projectGraphql
- features/workflow.ts
- Offices
- follow-checkpoint.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- failed-native-files.ts
- plan-competition.ts
- follow-deploy.ts
- refresh-issue-state.cjs
- marker-correction.ts
- azure.ts
- quota-writer-attribution.ts
- verify-incident.ts
- display-recheck.ts
- ref_zod
- jiraBinding
- pre-tool-vendor-readback.ts
- call-scope.ts
- checkpoint-completion.ts
- resolve-recipient.ts
- coordination.ts
- offices.ts
- config.ts
- continue-unsealed-qa.ts
- source-review-evidence.ts
- sign-in-unpark.ts
- request.ts
- store-fingerprint.ts
- Coordinator
- OfficeProject
- worker-result.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- jira-to-do.ts
- failed-native-archive.ts
- vendor-readback-action.ts
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- Engine
- TelemetryPanel.tsx
- remove-candidate.ts
- replay.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- .getEffect
- http/commands.ts
- publish-refresh.cjs
- RecoveryReadEvidence
- features.ts
- refusal-capture.ts
- audit.ts
- write-credential-scope.ts
- covered-alert/observe.ts
- owned-artifact.ts
- pnpm-age-violation.ts
- notifications.ts
- follow-production.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- investigations/ledger.ts
- advance-recovery.ts
- telemetry.ts
- outbox.ts
- intent.ts
- github.ts
- useOfficePreferences.ts
- transition-readback.ts
- queueMergeNotice
- call-ledger.ts
- decide-review.ts
- WorkTime
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- discovery-recovery.ts
- state-parts.ts
- recovery-cases.ts
- recover-native.ts
- HistoryRefusal
- routing.ts
- timed-statements.ts
- follow-operations.ts
- reconcile-merges.cjs
- salvage-worktree.ts
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- source-observation.ts
- on-merge-sync.cjs
- spawn-command.ts
- telemetry/report.ts
- worker-runtime.ts
- retired-completion.ts
- local-history.ts
- repair-tip.ts
- native-reads.ts
- repair-session-receipt.ts
- original-claims.ts
- tracking-issue.ts
- launch-profile.ts
- DeploymentFence
- OfficeConfigView.tsx
- validate_pr_body.cjs
- landed-fix.ts
- cost-ledger.ts
- project-policy.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- MergeNoticeEvidence
- history-pin.ts
- serve-graph.cjs
- merge-notice-evidence.ts
- restoreInPlace
- continue-access-only-plan.ts
- npm-proof.ts
- save-report.ts
- jira-attempts.ts
- OfficeSnapshot
- pre-push-boundary.ts
- activeEffectId
- GitHubDelivery
- SessionBridge
- display-proposal.ts
- schema-refusal.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- evidence-text.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- excerpts.ts
- packed-consumer-pnpm.ts
- ref_node_url

## God Nodes (most connected - your core abstractions)
1. `Store` - 777 edges
2. `TicketJob` - 428 edges
3. `digest()` - 351 edges
4. `command()` - 240 edges
5. `GitHubDelivery` - 228 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 169 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `WriterEvidence` --references--> `WorkEligibility`  [EXTRACTED]
  server/delivery/attempts/writer-recovery-view.ts → src/contracts/work.ts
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

## Communities (219 total, 10 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile() (+21 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.10
Nodes (42): label(), personaContext(), Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER (+34 more)

### Community 2 - "Store"
Cohesion: 0.03
Nodes (196): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+188 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (122): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+114 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (109): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), attestedMetadataAdvisories() (+101 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.09
Nodes (24): clip(), clipLapse(), evidencePacket(), ordered(), PACKET_BYTES, PACKET_EVENTS, PACKET_RECORDS, PACKET_SUBJECTS (+16 more)

### Community 7 - "app-config.ts"
Cohesion: 0.06
Nodes (52): effectId(), entry(), fail(), KeychainKeySource, KnownProject, only(), parseGitHubApp(), positive() (+44 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (88): employeeDecision(), TeamView, lessonDecisionState(), OutboxLessonDecision(), authors, Briefing(), MemoryRow(), ReviewTable() (+80 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (99): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), recordLearningOpportunity(), baselined() (+91 more)

### Community 10 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (35): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, Covered, judgeResumes() (+27 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+44 more)

### Community 12 - "ref_node_fs"
Cohesion: 0.12
Nodes (40): Body, DeploymentFenceState, fenceTokenDigest(), controllerStartFailure(), deploy(), exclusively(), unfinishedDeployments(), DeployOutcome (+32 more)

### Community 13 - "digest"
Cohesion: 0.02
Nodes (309): recoverCTOInput(), readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents, passiveItems (+301 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (67): Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, slackMessageStatus(), SlackDeliveryCard(), BrainDrawer(), keyOf() (+59 more)

### Community 15 - "incidents.ts"
Cohesion: 0.09
Nodes (48): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, digest(), fingerprint(), mailboxFreeze() (+40 more)

### Community 16 - ".emit"
Cohesion: 0.04
Nodes (70): channelNoticeAuthorized(), assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+62 more)

### Community 17 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (65): maintenanceCandidate(), cleanupDue(), retryCandidateCleanup(), promotionEffects(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED (+57 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (99): jiraQueueProgress(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+91 more)

### Community 19 - "sha"
Cohesion: 0.11
Nodes (30): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, digest() (+22 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.05
Nodes (63): KnowledgeEdge, KnowledgeMap, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance (+55 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (80): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, GitHubAppConfig, RollbackEntry, RouteEntry, bindCheckpointPublisher() (+72 more)

### Community 22 - "github-delivery.ts"
Cohesion: 0.03
Nodes (145): BasePreflightBoardRetry, currentBoundWorker(), writerRestartInstruction(), assertNoModelFallback(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+137 more)

### Community 23 - "index.ts"
Cohesion: 0.06
Nodes (40): resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+32 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (75): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), writeStatusWithReceipt(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker() (+67 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.30
Nodes (14): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit(), issueOf() (+6 more)

### Community 26 - "interrupted-work-recovery.ts"
Cohesion: 0.36
Nodes (7): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), recover()

### Community 27 - "incidents/routes.ts"
Cohesion: 0.08
Nodes (39): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+31 more)

### Community 28 - "process.ts"
Cohesion: 0.05
Nodes (50): GitHubFeaturePublisher, JiraFeaturePublisher, FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher (+42 more)

### Community 29 - "learning-packet.ts"
Cohesion: 0.10
Nodes (37): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+29 more)

### Community 30 - "accessibility-sources.ts"
Cohesion: 0.09
Nodes (36): CheckResult, baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), commit, comparison, sha (+28 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (70): writerRefused(), writerSuccessor(), hasIssueBody(), initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY (+62 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (59): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+51 more)

### Community 33 - "deploy.ts"
Cohesion: 0.07
Nodes (65): absentAdmission(), compareAdmissions(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings, DEPLOY_STEPS (+57 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.12
Nodes (59): canonical(), redactEvidence(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+51 more)

### Community 35 - "weekly-rollup.ts"
Cohesion: 0.06
Nodes (46): deliveryMetrics(), median(), expireLearningPackets(), packetReferences(), expireLessons(), expiring(), graduateLessons(), graduating() (+38 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (126): assessments(), forLesson(), AssignmentHints, chatRecords(), confirmedBy(), guidanceExcerpt(), knowledgeSnapshot(), officeKnowledgeSnapshot() (+118 more)

### Community 37 - "quota-governor.ts"
Cohesion: 0.10
Nodes (20): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, credentialOptions(), CORE_RESERVE, noQuotaHold (+12 more)

### Community 38 - "display-check.ts"
Cohesion: 0.06
Nodes (67): actionFacts(), args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED (+59 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (59): assessmentSubject(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory() (+51 more)

### Community 40 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 41 - "Ticket"
Cohesion: 0.04
Nodes (120): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+112 more)

### Community 42 - "jira-stage.ts"
Cohesion: 0.05
Nodes (65): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+57 more)

### Community 43 - "shared.ts"
Cohesion: 0.04
Nodes (71): replacedReadback(), OwnerStepItem, completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args, expired, historical (+63 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (81): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+73 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (76): currentOutbox(), decidedFor(), deliveryRetryDecisions(), followupAction(), boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck (+68 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.10
Nodes (49): OPERATOR_LOGIN, assertPushCredential(), currentWriteCredential(), OFFICE_REPOSITORY, branchQuality(), Candidate, completedJobs(), latest() (+41 more)

### Community 48 - "local-config.ts"
Cohesion: 0.06
Nodes (59): AlertContext, assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope() (+51 more)

### Community 49 - "Library.tsx"
Cohesion: 0.07
Nodes (47): KnowledgeActivity, KnowledgeActivityPage, ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), loadPreview(), DeliveryProps (+39 more)

### Community 50 - "Execute"
Cohesion: 0.08
Nodes (49): Execute, readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR() (+41 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.14
Nodes (50): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+42 more)

### Community 52 - "readBoundedNoFollowSync"
Cohesion: 0.09
Nodes (25): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+17 more)

### Community 53 - "own-work.ts"
Cohesion: 0.11
Nodes (26): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses() (+18 more)

### Community 54 - ".transaction"
Cohesion: 0.13
Nodes (14): helperTelemetry(), helperInstallation(), observeHelperGroups(), stopHelperGroups(), FeatureReviewRunner, importReview(), stopReview(), FeatureWorkflow (+6 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.05
Nodes (64): stoppedDeliveryTitle(), vendorReadbackConversationHistory(), deliverySlot(), closeoutRequestResolved(), withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved(), effectiveCause() (+56 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.12
Nodes (25): implementationPreview(), implementationContinuationRoute(), knowledgeRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec, Git (+17 more)

### Community 58 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): PrerequisitesSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 59 - "alert-issue.ts"
Cohesion: 0.13
Nodes (29): AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue(), ensureAlertIssue(), ensurePickupCard(), findAlertIssue() (+21 more)

### Community 60 - "history-budget.ts"
Cohesion: 0.19
Nodes (7): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, closure(), comment()

### Community 61 - "ref_node_os"
Cohesion: 0.07
Nodes (46): repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+38 more)

### Community 62 - "controller-runtime.ts"
Cohesion: 0.11
Nodes (19): project, [projectId, jobId, ...extra], file, project, root, projectData(), StoreDatabase, controllerEffects() (+11 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (35): cmsCaptureContext(), CmsCaptureRefusal, proofStage(), verifyCmsCapture(), verifyResponse(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+27 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.07
Nodes (92): assertDeliveryMayMutate(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark() (+84 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (107): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+99 more)

### Community 66 - "enrollment-gate.ts"
Cohesion: 0.22
Nodes (20): featureById(), assertEnrollable(), currentApproval(), featureGate(), predecessorComplete(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+12 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (63): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+55 more)

### Community 68 - "action-facts.ts"
Cohesion: 0.13
Nodes (21): ActionFact, ActionFactSchema, ActionStores, currentContract(), finding(), readback, Source, stoppedAction() (+13 more)

### Community 69 - "projectGraphql"
Cohesion: 0.13
Nodes (20): projectGraphql(), disqualifiedPlacements, initialBacklogStatus(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes() (+12 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (54): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+46 more)

### Community 71 - "Offices"
Cohesion: 0.09
Nodes (11): QuestionNotifications, connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations (+3 more)

### Community 72 - "follow-checkpoint.ts"
Cohesion: 0.06
Nodes (66): ledger, ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand() (+58 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.16
Nodes (29): Finding, spentHours(), ticketNumber(), githubGraphql(), correctHours(), HoursGrant, HoursResult, matches() (+21 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (63): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+55 more)

### Community 75 - "security.ts"
Cohesion: 0.15
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 76 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 77 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 78 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (65): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+57 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.22
Nodes (13): atomicWrite(), advanceFence(), key(), { execFileSync }, fs, issueRefs(), main(), markClosed() (+5 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.04
Nodes (152): readQuotaCandidate(), Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+144 more)

### Community 81 - "azure.ts"
Cohesion: 0.08
Nodes (41): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+33 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.13
Nodes (19): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+11 more)

### Community 83 - "verify-incident.ts"
Cohesion: 0.10
Nodes (29): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+21 more)

### Community 84 - "display-recheck.ts"
Cohesion: 0.11
Nodes (43): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+35 more)

### Community 85 - "ref_zod"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 86 - "jiraBinding"
Cohesion: 0.09
Nodes (63): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+55 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.10
Nodes (39): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+31 more)

### Community 89 - "checkpoint-completion.ts"
Cohesion: 0.23
Nodes (12): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp(), retiredBrainCompletion(), nativeChecks (+4 more)

### Community 90 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 91 - "coordination.ts"
Cohesion: 0.07
Nodes (65): MergeNotifications, implementationLane(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding() (+57 more)

### Community 92 - "offices.ts"
Cohesion: 0.12
Nodes (19): ConversationRetry, reconcileConversation(), writerOutbox(), publicMaintenance(), systemClock, deliveryTeamQueue(), officeDiagnostics(), fifo() (+11 more)

### Community 93 - "config.ts"
Cohesion: 0.11
Nodes (43): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), automaticIntakeWait(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+35 more)

### Community 94 - "continue-unsealed-qa.ts"
Cohesion: 0.14
Nodes (22): OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate() (+14 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.11
Nodes (39): assertActionableFinding(), readRetainedSource(), matchesScannerObservation(), checkedScope, compareSource(), comparison, descriptor(), immutablePublisherEdition() (+31 more)

### Community 96 - "sign-in-unpark.ts"
Cohesion: 0.15
Nodes (22): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait() (+14 more)

### Community 97 - "request.ts"
Cohesion: 0.08
Nodes (66): accountedWrite(), publishedHead(), sha(), observeFailedMergeChecks(), assertAutomationAuthority(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy() (+58 more)

### Community 98 - "store-fingerprint.ts"
Cohesion: 0.14
Nodes (22): AdmissionComparison, AdmissionSnapshot, snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder(), comparableRow(), START_EVENT_KINDS (+14 more)

### Community 100 - "OfficeProject"
Cohesion: 0.07
Nodes (47): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+39 more)

### Community 101 - "worker-result.ts"
Cohesion: 0.05
Nodes (62): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), assignmentQuery(), common, problems, products, relevantNote() (+54 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (34): responseBody(), ChildRequest, headCheckRuns(), includeBody(), ObservedPR, readOpenPRs(), commitOf(), ConnectionPages (+26 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.08
Nodes (51): currentResolution(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report(), resolution() (+43 more)

### Community 104 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (18): enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), checkMail(), drainMail() (+10 more)

### Community 105 - "failed-native-archive.ts"
Cohesion: 0.18
Nodes (20): nativeRecoveryAuthority(), projectById(), readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent (+12 more)

### Community 106 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (30): maintenanceSubject(), MaintenanceSubjectFacts, azurePrUrl(), SubjectStepResult, ticketSubject(), vendorRetrospective(), ActionState, requiresVendorReadback() (+22 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.06
Nodes (64): activeRetry(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), withHarnessWork(), retryRead() (+56 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.13
Nodes (33): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), boardItem(), numberField() (+25 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.09
Nodes (38): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.26
Nodes (15): connections(), fs, main(), path, remoteSlug(), slash(), collect(), add() (+7 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "Engine"
Cohesion: 0.04
Nodes (50): commit(), positiveProviderId(), workflowComparison(), ResumeProject, correlatedBuild(), corroborationSource(), eligible(), observeDeliveryMethods() (+42 more)

### Community 113 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (40): TelemetryReport, LiveAnchor, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel() (+32 more)

### Community 114 - "remove-candidate.ts"
Cohesion: 0.15
Nodes (26): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+18 more)

### Community 115 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (41): readQuotaEffects(), originalBoardWrite(), settleOriginalBoard(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict (+33 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.09
Nodes (25): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan (+17 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (46): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+38 more)

### Community 122 - ".getEffect"
Cohesion: 0.07
Nodes (44): errorDetail(), observeMetadataPatch(), Write, publishFeature(), GitHubOperations, AppOnly, executeAppOnly(), OriginalApp (+36 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.08
Nodes (37): requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence, selection, sha (+29 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (30): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+22 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (41): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+33 more)

### Community 127 - "refusal-capture.ts"
Cohesion: 0.18
Nodes (9): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, QuotaGovernor, Resource, CapturedFailure, captures (+1 more)

### Community 128 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 129 - "write-credential-scope.ts"
Cohesion: 0.08
Nodes (38): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+30 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.14
Nodes (30): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), coveredIssueReadback(), landedFix() (+22 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.09
Nodes (35): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), BoundedBytes, BoundedRead, done() (+27 more)

### Community 132 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 133 - "notifications.ts"
Cohesion: 0.21
Nodes (9): configureNotices(), NoticeSettings, noticeState(), retryRecipientLookup(), lookupSentNothing(), DirectoryConnection, withSlackDirectory(), configureGoalNotices() (+1 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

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
Cohesion: 0.04
Nodes (82): ApproachSchema, maintenancePolicies(), captureMaintenanceStep(), sourceReview(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+74 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.07
Nodes (58): operatorRollbackCredential(), canonicalDigest(), changeDigest(), withWriteCredential(), appTrial(), preview(), qualify(), reconcile() (+50 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.10
Nodes (40): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+32 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (53): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+45 more)

### Community 142 - "advance-recovery.ts"
Cohesion: 0.20
Nodes (15): advanceRecovery(), Commit, RecoveryActions, planningHold(), teachPlanning(), RecoveryCase, due(), finishCases() (+7 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.10
Nodes (24): CodexRollout, CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates (+16 more)

### Community 144 - "outbox.ts"
Cohesion: 0.08
Nodes (49): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), pumpIT(), queuedITMessage(), metadataParkAction(), ADOPTION_STALLED_MS (+41 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (26): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+18 more)

### Community 146 - "github.ts"
Cohesion: 0.13
Nodes (27): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), failPRInventory() (+19 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 148 - "transition-readback.ts"
Cohesion: 0.08
Nodes (39): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+31 more)

### Community 149 - "queueMergeNotice"
Cohesion: 0.20
Nodes (12): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+4 more)

### Community 150 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.04
Nodes (119): scratchInstructions(), requireDeliveryAuthority(), DECISION_KINDS, needsDecision(), APPROACH_GUARD_REJECTION, assertRecoveredImplementationApproach(), recordJobApproach(), reviewInstructions() (+111 more)

### Community 152 - "WorkTime"
Cohesion: 0.11
Nodes (22): Attempt, JiraWorklogAttempt, JiraWorklogReconcile, Ledger, Read, midnight(), TicketDay, TimeLedger (+14 more)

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
Cohesion: 0.13
Nodes (26): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+18 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.13
Nodes (22): planningOwner(), ROOT, actions, approval, binding, commit, entry, hash (+14 more)

### Community 158 - "discovery-recovery.ts"
Cohesion: 0.26
Nodes (11): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+3 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.11
Nodes (16): snapshot(), snapshotText(), redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+8 more)

### Community 160 - "recovery-cases.ts"
Cohesion: 0.17
Nodes (20): hasReaderRecoveryEvidence(), admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+12 more)

### Community 161 - "recover-native.ts"
Cohesion: 0.33
Nodes (12): changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion(), NativeCompletion, nativeRecoveryEvidence(), nightly() (+4 more)

### Community 162 - "HistoryRefusal"
Cohesion: 0.19
Nodes (19): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, historyOid(), HistoryPin, HistorySource (+11 more)

### Community 163 - "routing.ts"
Cohesion: 0.12
Nodes (19): Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota(), retainQuotaRefusal(), selectionWait() (+11 more)

### Community 164 - "timed-statements.ts"
Cohesion: 0.32
Nodes (11): NAMED, rowsText(), rowText(), SQL_TOKEN, statementName(), text(), timed(), timedRun() (+3 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.05
Nodes (77): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+69 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (29): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+21 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.12
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), observePollSource() (+5 more)

### Community 170 - "source-observation.ts"
Cohesion: 0.14
Nodes (22): coverage, ids, mode, passage, positive, ReviewedSource, revision, sha256 (+14 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (36): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+28 more)

### Community 172 - "spawn-command.ts"
Cohesion: 0.09
Nodes (30): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+22 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 174 - "worker-runtime.ts"
Cohesion: 0.03
Nodes (99): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+91 more)

### Community 175 - "retired-completion.ts"
Cohesion: 0.18
Nodes (9): BrainStatusSchema, identity, completion, digest, file, followup, pr, publicPath (+1 more)

### Community 176 - "local-history.ts"
Cohesion: 0.13
Nodes (20): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+12 more)

### Community 177 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 178 - "native-reads.ts"
Cohesion: 0.50
Nodes (4): decode(), Native, NativeRead, nativeReads()

### Community 179 - "repair-session-receipt.ts"
Cohesion: 0.17
Nodes (17): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), add(), CodexRequest, CodexTokens (+9 more)

### Community 180 - "original-claims.ts"
Cohesion: 0.20
Nodes (14): OwnerCloseoutBoard, coveredEffects(), ClaimStore, originalClaimIds(), originalClaims(), subjectEffects(), admissionMarker(), ClaimStore (+6 more)

### Community 181 - "tracking-issue.ts"
Cohesion: 0.10
Nodes (38): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+30 more)

### Community 182 - "launch-profile.ts"
Cohesion: 0.24
Nodes (9): auditGhOptions, config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason, DocumentMetadata (+1 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 184 - "OfficeConfigView.tsx"
Cohesion: 0.29
Nodes (10): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+2 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "landed-fix.ts"
Cohesion: 0.40
Nodes (7): CoveringPull, MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 187 - "cost-ledger.ts"
Cohesion: 0.12
Nodes (30): NOT_LANDED_SETTLE_MS, settleNotLanded(), likePrefix(), captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION (+22 more)

### Community 188 - "project-policy.ts"
Cohesion: 0.08
Nodes (25): file, run, runs, safeComparison(), sha, time, covered(), inventory() (+17 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 192 - "history-pin.ts"
Cohesion: 0.50
Nodes (8): assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyProject(), pinHistory(), readFixedAlert(), targetOid(), trackingIdentity()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "merge-notice-evidence.ts"
Cohesion: 0.25
Nodes (7): Candidate, Detail, Entry, Inventory, Outcome, Scope, Stage

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 197 - "npm-proof.ts"
Cohesion: 0.33
Nodes (3): Fetch, NpmPublication, statementSchema

### Community 198 - "save-report.ts"
Cohesion: 0.60
Nodes (5): contained(), officeReport(), parsed(), saveQAReport(), settled()

### Community 199 - "jira-attempts.ts"
Cohesion: 0.29
Nodes (10): attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState, open() (+2 more)

### Community 200 - "OfficeSnapshot"
Cohesion: 0.07
Nodes (47): checkpointWorkHistory(), isLessonDecision(), LESSON_DIGEST, ActionItem, ActionSnapshot, outboxAction(), outboxStop(), savedAction() (+39 more)

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.23
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 202 - "activeEffectId"
Cohesion: 0.05
Nodes (126): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK (+118 more)

### Community 203 - "GitHubDelivery"
Cohesion: 0.03
Nodes (139): Execute, installDependencies(), major(), removeAdoptedClone(), scheduleRetiredCheckout(), recoverSuccessorPublication(), namedRepairIds(), publishedClosingIssues() (+131 more)

### Community 204 - "SessionBridge"
Cohesion: 0.22
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 205 - "display-proposal.ts"
Cohesion: 0.16
Nodes (18): displayDescendant(), inHistoryOf(), FixIdentity, onMain(), PULL, readFix(), readGitHub(), closeOfficeImprovement() (+10 more)

### Community 206 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 217 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 223 - "ref_node_url"
Cohesion: 0.12
Nodes (15): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), full(), pathsFromDiff() (+7 more)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `workflow-log/capture.ts`, `metadata-admission.ts`, `redact-evidence.ts`, `app-config.ts`, `run-retrospective.ts`, `judge-resumes.ts`, `delivery-retry.ts`, `digest`, `.emit`, `assignment-poll.ts`, `sha`, `repair-activation.ts`, `github-delivery.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `interrupted-work-recovery.ts`, `incidents/routes.ts`, `process.ts`, `learning-packet.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `ref_node_crypto`, `weekly-rollup.ts`, `knowledge.ts`, `ref_node_sqlite`, `jira-azure/issue-publication.ts`, `Ticket`, `jira-stage.ts`, `shared.ts`, `authorization.ts`, `stopped-record.ts`, `requireProof`, `Execute`, `enrollment-gate.ts`, `own-work.ts`, `.transaction`, `scheduled-work.ts`, `api-routes.ts`, `alert-issue.ts`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `enrollment-gate.ts`, `action-facts.ts`, `projectGraphql`, `features/workflow.ts`, `Offices`, `follow-checkpoint.ts`, `hours-history.ts`, `blocker-followups.ts`, `marker-correction.ts`, `azure.ts`, `quota-writer-attribution.ts`, `ref_zod`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `checkpoint-completion.ts`, `coordination.ts`, `offices.ts`, `config.ts`, `continue-unsealed-qa.ts`, `source-review-evidence.ts`, `sign-in-unpark.ts`, `request.ts`, `OfficeProject`, `worker-result.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `failed-native-archive.ts`, `vendor-readback-action.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `Engine`, `remove-candidate.ts`, `session-bridge.ts`, `daily-cto.ts`, `.getEffect`, `http/commands.ts`, `audit.ts`, `write-credential-scope.ts`, `covered-alert/observe.ts`, `owned-artifact.ts`, `notifications.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `investigations/ledger.ts`, `advance-recovery.ts`, `outbox.ts`, `intent.ts`, `github.ts`, `transition-readback.ts`, `queueMergeNotice`, `decide-review.ts`, `WorkTime`, `recovery-route.ts`, `discovery-recovery.ts`, `state-parts.ts`, `recovery-cases.ts`, `recover-native.ts`, `routing.ts`, `follow-operations.ts`, `readiness/failed-check-diagnosis.ts`, `poll-timings.ts`, `source-observation.ts`, `worker-runtime.ts`, `retired-completion.ts`, `original-claims.ts`, `tracking-issue.ts`, `cost-ledger.ts`, `history-pin.ts`, `continue-access-only-plan.ts`, `jira-attempts.ts`, `OfficeSnapshot`, `activeEffectId`, `GitHubDelivery`, `SessionBridge`, `display-proposal.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1036036036036036 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `audit.ts`, `workflow-log/capture.ts`, `covered-alert/observe.ts`, `owned-artifact.ts`, `officeTime`, `metadata-admission.ts`, `run-retrospective.ts`, `maintenance/maintenance.ts`, `delivery-retry.ts`, `digest`, `outbox.ts`, `assignment-poll.ts`, `.emit`, `decide-review.ts`, `repair-activation.ts`, `github-delivery.ts`, `decide-review.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `interrupted-work-recovery.ts`, `discovery-recovery.ts`, `ref_node_crypto`, `routing.ts`, `readiness/failed-check-diagnosis.ts`, `Ticket`, `shared.ts`, `authorization.ts`, `stopped-record.ts`, `worker-runtime.ts`, `Execute`, `original-claims.ts`, `scheduled-work.ts`, `landed-fix.ts`, `alert-issue.ts`, `project-policy.ts`, `assertDeliveryMayMutate`, `trial-pr-edit.ts`, `merge-notice-evidence.ts`, `enrollment-gate.ts`, `OfficeSnapshot`, `activeEffectId`, `GitHubDelivery`, `plan-competition.ts`, `marker-correction.ts`, `call-scope.ts`, `coordination.ts`, `offices.ts`, `sign-in-unpark.ts`, `request.ts`, `vendor-readback-action.ts`, `publish-pr.ts`, `remove-candidate.ts`, `recovery-read-scope.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09502262443438914 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `Store`, `redact-evidence.ts`, `app-config.ts`, `ref_node_fs`, `digest`, `assignment-poll.ts`, `sha`, `repair-activation.ts`, `github-delivery.ts`, `index.ts`, `incidents/routes.ts`, `accessibility-sources.ts`, `admit-improvement.ts`, `deploy.ts`, `weekly-rollup.ts`, `quota-governor.ts`, `display-check.ts`, `jira-azure/issue-publication.ts`, `Ticket`, `jira-stage.ts`, `shared.ts`, `authorization.ts`, `requireProof`, `readBoundedNoFollowSync`, `.transaction`, `api-routes.ts`, `ref_node_os`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `features/workflow.ts`, `follow-checkpoint.ts`, `hours-history.ts`, `follow-deploy.ts`, `marker-correction.ts`, `azure.ts`, `display-recheck.ts`, `ref_zod`, `jiraBinding`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `checkpoint-completion.ts`, `coordination.ts`, `continue-unsealed-qa.ts`, `source-review-evidence.ts`, `request.ts`, `OfficeProject`, `worker-result.ts`, `investigation/wake.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `Engine`, `remove-candidate.ts`, `session-bridge.ts`, `.getEffect`, `http/commands.ts`, `write-credential-scope.ts`, `covered-alert/observe.ts`, `notifications.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `intent.ts`, `github.ts`, `transition-readback.ts`, `WorkTime`, `recover-native.ts`, `routing.ts`, `follow-operations.ts`, `salvage-worktree.ts`, `poll-timings.ts`, `worker-runtime.ts`, `retired-completion.ts`, `repair-tip.ts`, `repair-session-receipt.ts`, `tracking-issue.ts`, `cost-ledger.ts`, `continue-access-only-plan.ts`, `activeEffectId`, `GitHubDelivery`, `SessionBridge`, `display-proposal.ts`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `Store` be split into smaller, more focused modules?**
  _Cohesion score 0.029015079878564675 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.051847972467454734 - nodes in this community are weakly interconnected._