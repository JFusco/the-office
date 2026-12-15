# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1986 files · ~904,099 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11108 nodes · 52172 edges · 223 communities (214 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1584 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5e4776cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- Role
- shared.ts
- officeTime
- compare-handoffs.ts
- metadata-admission.ts
- SessionBridge
- assignment-context.ts
- index.tsx
- run-retrospective.ts
- vendor-review-readback.ts
- delivery-retry.ts
- deploy-plan.ts
- currentAssignment
- App.tsx
- incidents.ts
- conversations/conversations.ts
- assignment-poll.ts
- decide-review.ts
- source-comparison-packet.ts
- constellation-runtime.ts
- repair-activation.ts
- github-delivery.ts
- incidents/routes.ts
- linked-pickup.ts
- observe-github-merges.ts
- writer-admission.ts
- indeterminate
- github/issue-publication.ts
- guards.ts
- ITDeskBlockers.tsx
- admit-improvement.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- weekly-rollup.ts
- knowledge.ts
- artifact
- display-check.ts
- ref_node_sqlite
- worker-runtime.ts
- Ticket
- report-evidence.ts
- service-health.ts
- authorization.ts
- work.ts
- credential-spans.ts
- requireProof
- projects.ts
- Button
- project-graphql.ts
- enrollment-gate.ts
- source-scan-archive.ts
- read-only-stop.ts
- FeatureWorkflow
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- stage-result-schema.ts
- assignment-query.ts
- Execute
- repair-session.ts
- controller-runtime.ts
- cms-handoff/ledger.ts
- metadata-recheck-cards.ts
- trial-pr-edit.ts
- .check
- OfficeScene.tsx
- Conversation.tsx
- closeout-recovery.ts
- ref_node_crypto
- offices.ts
- command.ts
- hours-history.ts
- blocker-followups.ts
- security.ts
- ownedPath
- plan-handoff.ts
- follow-deploy.ts
- refresh-issue-state.cjs
- marker-correction.ts
- sanitize
- quota-writer-attribution.ts
- judge-resumes.ts
- Incident
- ref_zod
- jiraBinding
- draft-provenance.ts
- call-scope.ts
- command
- notifications.ts
- coordination.ts
- scheduler.ts
- process.ts
- digest
- accessibility-sources.ts
- sign-in-unpark.ts
- github-readiness.ts
- snapshot-stores.ts
- QuestionStepper.tsx
- ticket-evidence.ts
- LearningSubject
- pr-observation-graphql.ts
- workKey
- observe-metadata-patch.ts
- original-git.ts
- retrospective-subject.ts
- TicketJob
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- TelemetryPanel.tsx
- move-aside.ts
- model-routes.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- .emit
- publish-refresh.cjs
- Goals.tsx
- features.ts
- release-unpark.ts
- audit.ts
- candidate-build.ts
- covered-alert/observe.ts
- owned-artifact.ts
- pnpm-age-violation.ts
- release-marker-policy.ts
- follow-production.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- RepairAction
- archive-plan.cjs
- investigations/ledger.ts
- recover-source-scan.ts
- run-accounting.ts
- recover-it-handoff.ts
- intent.ts
- outbox.ts
- preferences-store.ts
- stopped-card/schedule.ts
- bound-writer.ts
- bareSpans
- completedExecution
- time-readback.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- recovery-route.ts
- conversations/slack.ts
- state-parts.ts
- repairWaitFor
- validate_wiki_pr_body.cjs
- HistoryRefusal
- CommandFailure
- evidence-artifacts.ts
- follow-operations.ts
- reconcile-merges.cjs
- salvage-worktree.ts
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- spawn-command.ts
- telemetry/report.ts
- agents.ts
- create-candidate.ts
- checkout-status.ts
- bare-value.ts
- original-evidence.ts
- repair-session-receipt.ts
- dependencies.ts
- assign-unowned-issue.ts
- transport.ts
- deployment-fence.ts
- json-layers.ts
- validate_pr_body.cjs
- owner-step-items.ts
- cost-ledger.ts
- publisher-wait.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- wiki-check.ts
- commit-object.ts
- serve-graph.cjs
- assignment-poll-interval.ts
- restoreInPlace
- claude-session-context.ts
- time-ledger.ts
- command-registry.ts
- jira-attempts.ts
- OfficeSnapshot
- pre-push-boundary.ts
- .getEffect
- holdReason
- session-coverage.ts
- OFFICE_REPOSITORY
- reuse-quality.mjs
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- wait-idle.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- conflict-refresh-budget.ts
- excerpts.ts
- history-archive.ts
- packed-consumer-pnpm.ts
- unit-test-scope.mjs
- ref_node_path
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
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

## Communities (223 total, 9 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (28): captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory (+20 more)

### Community 1 - "Role"
Cohesion: 0.09
Nodes (43): label(), personaContext(), Experience, Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId (+35 more)

### Community 2 - "shared.ts"
Cohesion: 0.04
Nodes (109): currentOutbox(), ConversationRetry, writerOutbox(), basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry (+101 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (111): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+103 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 5 - "metadata-admission.ts"
Cohesion: 0.05
Nodes (103): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+95 more)

### Community 6 - "SessionBridge"
Cohesion: 0.17
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 7 - "assignment-context.ts"
Cohesion: 0.11
Nodes (51): hasOrdinaryLaneWrite(), laneEffectKey(), resolveDeliveryWork(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt() (+43 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (71): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), lessonIssueFeedback(), LABELS, LessonReviewActions(), submit(), useLessonReviewState() (+63 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (128): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap() (+120 more)

### Community 10 - "vendor-review-readback.ts"
Cohesion: 0.13
Nodes (19): investigationEvidence(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections, OFFICE_SOURCE_PATHS, officeSource(), ROOT (+11 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (58): ATTEMPT_DELAYS_MS, basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop() (+50 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (38): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute (+30 more)

### Community 13 - "currentAssignment"
Cohesion: 0.05
Nodes (106): readBoundResult(), inspect(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+98 more)

### Community 14 - "App.tsx"
Cohesion: 0.06
Nodes (56): activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf(), LessonReviewAction (+48 more)

### Community 15 - "incidents.ts"
Cohesion: 0.06
Nodes (65): capabilityBlockedReviews(), latestReviews(), attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, activeDisplayRepair() (+57 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (46): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+38 more)

### Community 17 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (54): rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), dashboardBindings, SettleInputs, settleStoppedReviews() (+46 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (103): jiraQueueProgress(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+95 more)

### Community 19 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 20 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (39): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+31 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (87): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+79 more)

### Community 22 - "github-delivery.ts"
Cohesion: 0.04
Nodes (108): currentBoundWorker(), writerRestartInstruction(), cleanupDeliveryScratch(), scratchInstructions(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore() (+100 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (74): actionFacts(), CitationSchema, SourceVersions, sourceVersions(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts, DismissalRequest (+66 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (80): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), admitReadyCards(), intakeControls(), IntakeContext, automaticLane(), firstBacklog(), hasTriagePromotion() (+72 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (24): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+16 more)

### Community 26 - "writer-admission.ts"
Cohesion: 0.12
Nodes (36): implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+28 more)

### Community 27 - "indeterminate"
Cohesion: 0.12
Nodes (34): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+26 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.05
Nodes (50): FeaturePublisher, PublicationReceipt, publishFeature(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody() (+42 more)

### Community 29 - "guards.ts"
Cohesion: 0.06
Nodes (63): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), initialManualStart(), Lane, laneName() (+55 more)

### Community 30 - "ITDeskBlockers.tsx"
Cohesion: 0.16
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView() (+11 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (69): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+61 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): DEPLOY_PROJECT, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+49 more)

### Community 33 - "deploy.ts"
Cohesion: 0.08
Nodes (74): ControllerEffects, controllerStartFailure(), abandon(), advance(), DeployContext, DeployTimings, deploy(), exclusively() (+66 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.08
Nodes (82): canonical(), AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactEvidence(), redactUnquoted(), admitRepairWaits() (+74 more)

### Community 35 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (45): learningMetrics(), learningSignals(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+37 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (141): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), assignmentQuery(), chatRecords(), confirmedBy() (+133 more)

### Community 37 - "artifact"
Cohesion: 0.08
Nodes (65): continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), completedConflictDraftUnresolved(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft() (+57 more)

### Community 38 - "display-check.ts"
Cohesion: 0.05
Nodes (49): ActionFact, ActionFactSchema, args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256 (+41 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (57): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+49 more)

### Community 40 - "worker-runtime.ts"
Cohesion: 0.06
Nodes (43): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+35 more)

### Community 41 - "Ticket"
Cohesion: 0.05
Nodes (78): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+70 more)

### Community 42 - "report-evidence.ts"
Cohesion: 0.18
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+12 more)

### Community 43 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+18 more)

### Community 44 - "authorization.ts"
Cohesion: 0.07
Nodes (85): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest() (+77 more)

### Community 45 - "work.ts"
Cohesion: 0.05
Nodes (82): retryableMarkerStop(), WriterEvidence, ActionStores, currentContract(), Finding, finding(), readback, Source (+74 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 47 - "requireProof"
Cohesion: 0.04
Nodes (134): KeychainKeySource, Execute, keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+126 more)

### Community 48 - "projects.ts"
Cohesion: 0.06
Nodes (62): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+54 more)

### Community 49 - "Button"
Cohesion: 0.05
Nodes (88): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, authors, FeatureConversation(), ApprovalPreview() (+80 more)

### Community 50 - "project-graphql.ts"
Cohesion: 0.06
Nodes (92): Execute, projectCards(), SelectedFieldValue, StatusField, statusField(), attestedCloseoutCards(), coveredIssueReadback(), closure() (+84 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.09
Nodes (71): Admission, admit(), admissionBlocker(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), dashboardBlock(), createFeature() (+63 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+11 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (55): finishedSubjectResolution(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote(), placeholder(), withoutInterruptedResult() (+47 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (42): deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership(), metadataRequestResolved(), preparationRequestResolved() (+34 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.09
Nodes (29): Link, linkFeature(), assertQuestionVisibility(), pendingQuestions(), featureRoute(), implementationContinuationRoute(), goalHistory(), PORT (+21 more)

### Community 58 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (22): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema (+14 more)

### Community 59 - "assignment-query.ts"
Cohesion: 0.21
Nodes (12): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+4 more)

### Community 60 - "Execute"
Cohesion: 0.29
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (40): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+32 more)

### Community 62 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (18): project, [projectId, jobId, ...extra], [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, controllerEffects(), alive() (+10 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.09
Nodes (36): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+28 more)

### Community 64 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (87): ProjectCard, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute (+79 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (96): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+88 more)

### Community 66 - ".check"
Cohesion: 0.26
Nodes (7): replacedReadback(), recoveryHeld(), informationalRecovery(), ITSpecialist, ownAzureCheck(), delays, recoverAttempt()

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "Conversation.tsx"
Cohesion: 0.10
Nodes (34): ChatMarkdown(), Conversation(), ConversationDraft, createConversationDrafts(), handoffStatusLabel, ChatMarkdown, MessageText(), slackMessageStatus() (+26 more)

### Community 69 - "closeout-recovery.ts"
Cohesion: 0.10
Nodes (42): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+34 more)

### Community 70 - "ref_node_crypto"
Cohesion: 0.07
Nodes (74): approveFeature(), commandFeature(), featureById(), mutation(), reviewQuestions(), assertFeatureDependencyOrder(), featureDependencyEdges(), key() (+66 more)

### Community 71 - "offices.ts"
Cohesion: 0.10
Nodes (13): QuestionNotifications, connectInitiative(), employeeDecisionCount(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+5 more)

### Community 72 - "command.ts"
Cohesion: 0.06
Nodes (59): ObservedIncident, Owners, RecoveryTarget, checkpoint(), remember(), exists(), observerCommand(), ObserverIO (+51 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.18
Nodes (26): ticketNumber(), correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+18 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (56): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+48 more)

### Community 75 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 76 - "ownedPath"
Cohesion: 0.06
Nodes (42): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+34 more)

### Community 77 - "plan-handoff.ts"
Cohesion: 0.12
Nodes (37): eligibleForPlanRecovery(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), acceptPlanRequest(), assertPlanIssue(), assertPlanOwner() (+29 more)

### Community 78 - "follow-deploy.ts"
Cohesion: 0.10
Nodes (41): activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory() (+33 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (57): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+49 more)

### Community 81 - "sanitize"
Cohesion: 0.05
Nodes (69): az(), AzureMonitor, buildUrl(), correlatedBuild(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+61 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.17
Nodes (16): createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), attributedCliVersions (+8 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (44): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+36 more)

### Community 84 - "Incident"
Cohesion: 0.07
Nodes (56): citationFault(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+48 more)

### Community 85 - "ref_zod"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 86 - "jiraBinding"
Cohesion: 0.09
Nodes (61): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+53 more)

### Community 87 - "draft-provenance.ts"
Cohesion: 0.06
Nodes (61): ProducedIssue, DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need() (+53 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (70): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+62 more)

### Community 89 - "command"
Cohesion: 0.06
Nodes (41): harperReviewed(), maintenanceAction(), BrainStatusSchema, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified (+33 more)

### Community 90 - "notifications.ts"
Cohesion: 0.08
Nodes (29): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+21 more)

### Community 91 - "coordination.ts"
Cohesion: 0.04
Nodes (56): reconcileNoticeConfirmations(), savePickup(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), withGitHubSource(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES (+48 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.09
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 93 - "process.ts"
Cohesion: 0.13
Nodes (26): featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement(), stageBudget() (+18 more)

### Community 94 - "digest"
Cohesion: 0.06
Nodes (59): readBoundRecovery(), DeclaredReviewInput, WriterHandoff, Candidate, recordedPush(), readRejection(), settledPushBoundary(), closeoutRequestResolved() (+51 more)

### Community 95 - "accessibility-sources.ts"
Cohesion: 0.05
Nodes (95): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable() (+87 more)

### Community 96 - "sign-in-unpark.ts"
Cohesion: 0.11
Nodes (28): plainWords(), tidy(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), parksInJira(), OUTCOME, qaComment() (+20 more)

### Community 97 - "github-readiness.ts"
Cohesion: 0.06
Nodes (82): MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES (+74 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.06
Nodes (55): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), address, github (+47 more)

### Community 101 - "LearningSubject"
Cohesion: 0.06
Nodes (43): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+35 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (56): withGitHubOperation(), responseBody(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives() (+48 more)

### Community 103 - "workKey"
Cohesion: 0.07
Nodes (51): resumeLinkedDelivery(), mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled() (+43 more)

### Community 104 - "observe-metadata-patch.ts"
Cohesion: 0.13
Nodes (21): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource (+13 more)

### Community 105 - "original-git.ts"
Cohesion: 0.14
Nodes (37): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+29 more)

### Community 106 - "retrospective-subject.ts"
Cohesion: 0.10
Nodes (27): deliveryMetrics(), median(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS, MAINTENANCE_LIMIT, maintenanceFacts(), maintenanceSubject() (+19 more)

### Community 107 - "TicketJob"
Cohesion: 0.04
Nodes (99): readQuotaCandidate(), CARD_STATUS_QUERY, removeAdoptedClone(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), recoverSuccessorPublication() (+91 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.15
Nodes (24): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+16 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+29 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "engine.ts"
Cohesion: 0.07
Nodes (21): noQuotaHold, ResumeProject, enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), checkMail(), drainMail() (+13 more)

### Community 113 - "TelemetryPanel.tsx"
Cohesion: 0.11
Nodes (35): TelemetryReport, LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+27 more)

### Community 114 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 115 - "model-routes.ts"
Cohesion: 0.16
Nodes (16): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelOverrides, ModelRoute, claudeArguments(), claudeDiscussionArguments() (+8 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (39): gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal (+31 more)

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
Cohesion: 0.04
Nodes (57): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+49 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.05
Nodes (63): CARD_ADD_RETRY_MS, cardAdd(), finishedOwner(), lastRead, settleCardAdds(), GitHubOperations, appJwt(), base64url() (+55 more)

### Community 123 - ".emit"
Cohesion: 0.04
Nodes (87): configureNotices(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), DeliveryAuthorityInput, Assessment, bindDiscoveryResume(), diagnosticProof() (+79 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "Goals.tsx"
Cohesion: 0.15
Nodes (20): CTOReview(), goalState, DailyCTO(), reviewStatus, goalKey(), GoalList(), card(), blank() (+12 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (41): assertEnrollable(), currentApproval(), featureGate(), predecessorComplete(), FeaturePlanningConfig, DeliveryPreflight, deliveryPreflight(), handoffBinding() (+33 more)

### Community 127 - "release-unpark.ts"
Cohesion: 0.31
Nodes (8): checking, due(), MAX_RELEASE_UNPARKS, RELEASE_CHECK_MS, unparkReleasedWaits(), compare(), highestStableAtLeast(), parts()

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 129 - "candidate-build.ts"
Cohesion: 0.09
Nodes (36): RepairAdmission, assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate() (+28 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.13
Nodes (33): [id, job, ...extra], project, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), coveredEffects(), matchesCoveredCloseIntent() (+25 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.16
Nodes (20): readWriterReceipts(), read(), acceptedCheckpointResult(), BoundedBytes, done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+12 more)

### Community 132 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.15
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
Cohesion: 0.10
Nodes (23): maintenancePolicies(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, easternDate() (+15 more)

### Community 139 - "RepairAction"
Cohesion: 0.13
Nodes (6): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (37): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidenceDigests(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+29 more)

### Community 142 - "recover-source-scan.ts"
Cohesion: 0.20
Nodes (15): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, receipt (+7 more)

### Community 143 - "run-accounting.ts"
Cohesion: 0.05
Nodes (59): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+51 more)

### Community 144 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (28): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+20 more)

### Community 146 - "outbox.ts"
Cohesion: 0.09
Nodes (33): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+25 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 148 - "stopped-card/schedule.ts"
Cohesion: 0.21
Nodes (15): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), needed(), sentence(), shown() (+7 more)

### Community 149 - "bound-writer.ts"
Cohesion: 0.18
Nodes (14): qaPolicyRoute(), validModelSetting(), checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, QuotaRoute (+6 more)

### Community 150 - "bareSpans"
Cohesion: 0.21
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 151 - "completedExecution"
Cohesion: 0.06
Nodes (92): assertRecoveredImplementationApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT, reviewEvidenceProblem() (+84 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.14
Nodes (16): Attempt, spentHours(), JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified() (+8 more)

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
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 157 - "recovery-route.ts"
Cohesion: 0.07
Nodes (54): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+46 more)

### Community 158 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (27): channelNoticeAuthorized(), finishLegacyItReadback(), comparableSlackText(), finishSupersededReadback(), labelIsUrl(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack() (+19 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 160 - "repairWaitFor"
Cohesion: 0.22
Nodes (11): effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+3 more)

### Community 161 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 162 - "HistoryRefusal"
Cohesion: 0.08
Nodes (54): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+46 more)

### Community 163 - "CommandFailure"
Cohesion: 0.10
Nodes (22): withHarnessWork(), LOCAL_BINDINGS, CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait (+14 more)

### Community 164 - "evidence-artifacts.ts"
Cohesion: 0.31
Nodes (11): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+3 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.04
Nodes (119): DISPLAY_PROBE, displayBinding(), displayBySubject(), displayFailure(), displaySpec(), displaySpecs, displayEnabled(), Loaded (+111 more)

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
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.26
Nodes (14): sourceGap, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput() (+6 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+27 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.20
Nodes (16): CostEntry, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 174 - "agents.ts"
Cohesion: 0.04
Nodes (82): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+74 more)

### Community 175 - "create-candidate.ts"
Cohesion: 0.27
Nodes (10): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+2 more)

### Community 176 - "checkout-status.ts"
Cohesion: 0.22
Nodes (9): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+1 more)

### Community 177 - "bare-value.ts"
Cohesion: 0.31
Nodes (12): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+4 more)

### Community 178 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 179 - "repair-session-receipt.ts"
Cohesion: 0.32
Nodes (7): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), boundCodexResult(), ClaudeStream

### Community 180 - "dependencies.ts"
Cohesion: 0.05
Nodes (79): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), requireAssignedCandidate() (+71 more)

### Community 181 - "assign-unowned-issue.ts"
Cohesion: 0.08
Nodes (43): AdmissionOwners, boundDashboard(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue, observeDashboard(), pinCourierAccount() (+35 more)

### Community 182 - "transport.ts"
Cohesion: 0.17
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, config(), ghLaunchProfile(), verify() (+5 more)

### Community 183 - "deployment-fence.ts"
Cohesion: 0.24
Nodes (7): assertToken(), Body, DeploymentFence, DeploymentFenceState, fenceTokenDigest(), DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 184 - "json-layers.ts"
Cohesion: 0.24
Nodes (8): decode(), evenRunBefore(), JsonLayers, LayerString, opensValue(), quoteAt(), SIMPLE, strings()

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "owner-step-items.ts"
Cohesion: 0.27
Nodes (8): OwnerStepItem, ownerStepItems(), signIn(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps(), Step, OwnerSteps

### Community 187 - "cost-ledger.ts"
Cohesion: 0.19
Nodes (23): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+15 more)

### Community 188 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "assignment-poll-interval.ts"
Cohesion: 0.29
Nodes (8): BACKLOG_PROMOTION, IDLE_POLL_INTERVAL_MS, idleForPolling(), intakeWritePending(), nextPollDelay(), POLL_INTERVAL_MS, PollFacts, Saved

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (7): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS

### Community 197 - "time-ledger.ts"
Cohesion: 0.18
Nodes (18): JiraWorklogAttempt, JiraWorklogReconcile, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, ScopeRow (+10 more)

### Community 198 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 199 - "jira-attempts.ts"
Cohesion: 0.39
Nodes (8): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent()

### Community 200 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (47): knowledgeOutbox(), employeeDecision(), TeamView, checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek() (+39 more)

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.22
Nodes (11): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+3 more)

### Community 202 - ".getEffect"
Cohesion: 0.06
Nodes (96): ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), LaneOperation, laneWrite(), moveCardOnce(), resolveLane(), originalBoardWrite(), settleOriginalBoard() (+88 more)

### Community 203 - "holdReason"
Cohesion: 0.07
Nodes (65): nextAttemptAt(), idle(), intentState(), METADATA_PARKS_PER_OBSERVATION, observeMetadataParks(), sentState(), resume(), resumeProviderReviews() (+57 more)

### Community 204 - "session-coverage.ts"
Cohesion: 0.43
Nodes (7): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 205 - "OFFICE_REPOSITORY"
Cohesion: 0.12
Nodes (29): displayDescendant(), inHistoryOf(), onMain(), PULL, readFix(), OFFICE_REPOSITORY, readGitHub(), closeOfficeImprovement() (+21 more)

### Community 206 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 216 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 222 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 223 - "ref_node_path"
Cohesion: 0.06
Nodes (36): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), Fetch (+28 more)

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `workflow-log/capture.ts`, `metadata-admission.ts`, `SessionBridge`, `assignment-context.ts`, `run-retrospective.ts`, `vendor-review-readback.ts`, `delivery-retry.ts`, `currentAssignment`, `conversations/conversations.ts`, `assignment-poll.ts`, `source-comparison-packet.ts`, `repair-activation.ts`, `github-delivery.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `writer-admission.ts`, `indeterminate`, `github/issue-publication.ts`, `guards.ts`, `ITDeskBlockers.tsx`, `admit-improvement.ts`, `read-inventory.ts`, `resume-arrivals.ts`, `weekly-rollup.ts`, `knowledge.ts`, `artifact`, `ref_node_sqlite`, `worker-runtime.ts`, `Ticket`, `authorization.ts`, `work.ts`, `requireProof`, `project-graphql.ts`, `enrollment-gate.ts`, `read-only-stop.ts`, `FeatureWorkflow`, `scheduled-work.ts`, `api-routes.ts`, `Execute`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `OfficeScene.tsx`, `closeout-recovery.ts`, `ref_node_crypto`, `offices.ts`, `command.ts`, `hours-history.ts`, `blocker-followups.ts`, `ownedPath`, `plan-handoff.ts`, `marker-correction.ts`, `sanitize`, `quota-writer-attribution.ts`, `judge-resumes.ts`, `ref_zod`, `jiraBinding`, `draft-provenance.ts`, `command`, `notifications.ts`, `coordination.ts`, `scheduler.ts`, `process.ts`, `digest`, `accessibility-sources.ts`, `sign-in-unpark.ts`, `github-readiness.ts`, `ticket-evidence.ts`, `LearningSubject`, `pr-observation-graphql.ts`, `workKey`, `observe-metadata-patch.ts`, `original-git.ts`, `retrospective-subject.ts`, `TicketJob`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `.emit`, `features.ts`, `release-unpark.ts`, `covered-alert/observe.ts`, `owned-artifact.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `investigations/ledger.ts`, `recover-source-scan.ts`, `run-accounting.ts`, `recover-it-handoff.ts`, `intent.ts`, `stopped-card/schedule.ts`, `bound-writer.ts`, `completedExecution`, `time-readback.ts`, `recovery-route.ts`, `conversations/slack.ts`, `state-parts.ts`, `HistoryRefusal`, `CommandFailure`, `evidence-artifacts.ts`, `follow-operations.ts`, `readiness/failed-check-diagnosis.ts`, `source-review-boundary.ts`, `telemetry/report.ts`, `agents.ts`, `create-candidate.ts`, `original-evidence.ts`, `dependencies.ts`, `assign-unowned-issue.ts`, `cost-ledger.ts`, `assignment-poll-interval.ts`, `time-ledger.ts`, `jira-attempts.ts`, `OfficeSnapshot`, `.getEffect`, `holdReason`, `OFFICE_REPOSITORY`, `ref_node_path`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `workflow-log/capture.ts`, `shared.ts`, `covered-alert/observe.ts`, `officeTime`, `metadata-admission.ts`, `assignment-context.ts`, `run-retrospective.ts`, `delivery-retry.ts`, `currentAssignment`, `App.tsx`, `conversations/conversations.ts`, `outbox.ts`, `decide-review.ts`, `stopped-card/schedule.ts`, `github-delivery.ts`, `completedExecution`, `linked-pickup.ts`, `observe-github-merges.ts`, `writer-admission.ts`, `guards.ts`, `HistoryRefusal`, `resume-arrivals.ts`, `CommandFailure`, `artifact`, `worker-runtime.ts`, `readiness/failed-check-diagnosis.ts`, `authorization.ts`, `work.ts`, `create-candidate.ts`, `project-graphql.ts`, `original-evidence.ts`, `dependencies.ts`, `assign-unowned-issue.ts`, `enrollment-gate.ts`, `scheduled-work.ts`, `metadata-recheck-cards.ts`, `trial-pr-edit.ts`, `assignment-poll-interval.ts`, `closeout-recovery.ts`, `.getEffect`, `holdReason`, `ownedPath`, `plan-handoff.ts`, `marker-correction.ts`, `draft-provenance.ts`, `conflict-refresh-budget.ts`, `call-scope.ts`, `coordination.ts`, `scheduler.ts`, `digest`, `ref_node_path`, `sign-in-unpark.ts`, `github-readiness.ts`, `workKey`, `original-git.ts`, `retrospective-subject.ts`, `.emit`, `features.ts`, `release-unpark.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.09433962264150944 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `shared.ts`, `metadata-admission.ts`, `SessionBridge`, `run-retrospective.ts`, `deploy-plan.ts`, `currentAssignment`, `assignment-poll.ts`, `github-delivery.ts`, `incidents/routes.ts`, `observe-github-merges.ts`, `github/issue-publication.ts`, `guards.ts`, `admit-improvement.ts`, `deploy.ts`, `weekly-rollup.ts`, `knowledge.ts`, `worker-runtime.ts`, `Ticket`, `service-health.ts`, `authorization.ts`, `requireProof`, `project-graphql.ts`, `enrollment-gate.ts`, `source-scan-archive.ts`, `FeatureWorkflow`, `api-routes.ts`, `repair-session.ts`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `closeout-recovery.ts`, `ref_node_crypto`, `command.ts`, `hours-history.ts`, `follow-deploy.ts`, `marker-correction.ts`, `sanitize`, `Incident`, `ref_zod`, `jiraBinding`, `draft-provenance.ts`, `call-scope.ts`, `notifications.ts`, `coordination.ts`, `scheduler.ts`, `process.ts`, `digest`, `accessibility-sources.ts`, `github-readiness.ts`, `ticket-evidence.ts`, `LearningSubject`, `workKey`, `original-git.ts`, `TicketJob`, `jira-time.ts`, `engine.ts`, `move-aside.ts`, `session-bridge.ts`, `write-boundary.ts`, `.emit`, `candidate-build.ts`, `covered-alert/observe.ts`, `maintenance/maintenance.ts`, `recover-source-scan.ts`, `intent.ts`, `bound-writer.ts`, `completedExecution`, `time-readback.ts`, `CommandFailure`, `follow-operations.ts`, `salvage-worktree.ts`, `agents.ts`, `create-candidate.ts`, `dependencies.ts`, `assign-unowned-issue.ts`, `cost-ledger.ts`, `wiki-check.ts`, `time-ledger.ts`, `command-registry.ts`, `.getEffect`, `OFFICE_REPOSITORY`, `ref_node_path`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03735386370116909 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0675990675990676 - nodes in this community are weakly interconnected._