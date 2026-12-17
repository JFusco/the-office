# Graph Report - the-office  (2026-12-17)

## Corpus Check
- 2024 files · ~923,900 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11361 nodes · 53306 edges · 221 communities (212 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1618 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `41245f0f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- .transaction
- Role
- shared.ts
- officeTime
- incidents/routes.ts
- completedExecution
- agents.ts
- work-results.ts
- index.tsx
- run-retrospective.ts
- resume-control.ts
- harnessDelivers
- deploy-plan.ts
- currentAssignment
- App.tsx
- incidents.ts
- conversations/conversations.ts
- coordination.ts
- decide-review.ts
- recover-source-scan.ts
- constellation-runtime.ts
- repair-activation.ts
- jira-azure/issue-publication.ts
- index.ts
- linked-pickup.ts
- observe-github-merges.ts
- offices.ts
- display-check.ts
- .getEffect
- retrospective-subject.ts
- judge-resumes.ts
- instruction-coverage.ts
- read-inventory.ts
- deploy.ts
- ref_node_crypto
- accept-retrospective.ts
- knowledge.ts
- github-calls.ts
- ITDeskBlockers.tsx
- ref_node_sqlite
- supersedingDelivery
- ticket-stage-runner.ts
- report-evidence.ts
- service-health.ts
- authorization.ts
- stopped-record.ts
- repair.ts
- requireProof
- projects.ts
- MapView.tsx
- postProofComment
- enrollment-gate.ts
- source-scan-archive.ts
- read-only-stop.ts
- GitHubOperations
- pr-observation-graphql.ts
- scheduled-work.ts
- bounded-session-refresh.ts
- DrawerTopic.tsx
- covered-alert/observe.ts
- Execute
- repair-session.ts
- requests.ts
- cms-handoff/ledger.ts
- assertDeliveryMayMutate
- trial-packet.ts
- it-request.ts
- OfficeScene.tsx
- plan-handoff.ts
- original-git.ts
- features/workflow.ts
- Offices
- follow-office.ts
- hours-history.ts
- blocker-followups.ts
- credential-spans.ts
- failed-native-archive.ts
- indeterminate
- deploy-command.ts
- refresh-issue-state.cjs
- marker-correction.ts
- azure.ts
- packed-consumer-pnpm.ts
- reconcile-publication.ts
- commit-object.ts
- cms-handoff/capture.ts
- jiraBinding
- ref_node_path
- call-scope.ts
- quota-governor.ts
- notifications.ts
- time-readback.ts
- scheduler.ts
- config.ts
- it-specialist.ts
- source-review-evidence.ts
- resume-after-sign-in.ts
- github-readiness.ts
- snapshot-stores.ts
- Goals.tsx
- OfficeProject
- knowledge/routes.ts
- github.ts
- investigation/wake.ts
- initiative/commands.ts
- pilot-delivery.ts
- run.ts
- publish-pr.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- Ticket
- TimeBook.tsx
- sanitize
- provider-observation.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- publication-identity.ts
- .emit
- publish-refresh.cjs
- RecoveryReadEvidence
- features.ts
- admit-improvement.ts
- audit.ts
- candidate-build.ts
- owned-artifact.ts
- quota-writer-attribution.ts
- Coordinator
- assignment-prompt.ts
- project-bindings-config.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- trial-proof.ts
- archive-plan.cjs
- trial-pr-edit.ts
- replay.ts
- trial-comment.ts
- outbox.ts
- intent.ts
- edit-qualification.ts
- security.ts
- preferences-store.ts
- move-aside.ts
- scoped-reads.ts
- decide-review.ts
- time-ledger.ts
- session-scope.ts
- serve-graph.cjs
- session-scope.ts
- recorded-gh-command.ts
- repair-tip.ts
- work.ts
- claude-session-inventory.ts
- recovery-route.ts
- session-inventory-worker.ts
- HistoryRefusal
- worker-runtime.ts
- state-parts.ts
- follow-operations.ts
- reconcile-merges.cjs
- cms-source-coverage.ts
- SessionBridge
- poll-timings.ts
- source-review-boundary.ts
- on-merge-sync.cjs
- wiki-check.ts
- run-accounting.ts
- DeploymentFence
- process.ts
- scan.ts
- reuse-quality.mjs
- conflict-refresh-budget.ts
- OfficeConfigView.tsx
- release-marker-policy.ts
- github-delivery.ts
- transport.ts
- pre-tool-vendor-readback.ts
- telemetry/report.ts
- validate_pr_body.cjs
- windowFor
- cost-ledger.ts
- project-policy-config.ts
- digest
- session-snapshot-cleanup.ts
- pr-conversation-comment.ts
- deploy-lock.ts
- serve-graph.cjs
- StageResult
- RepairAction
- accept-stage-result.ts
- trial-target.ts
- remove-candidate.ts
- incident-command.ts
- readBoundedBytesNoFollowSync
- spawn-command.ts
- restoreInPlace
- github-check-selection.ts
- trial-result.ts
- metadata-park-words.ts
- unit-test-scope.mjs
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- OfficeSnapshot
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- JiraWorklogTransport
- sealed-source-capture.ts
- transition-readback.ts
- validate_wiki_pr_body.cjs
- wait-idle.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 788 edges
2. `TicketJob` - 432 edges
3. `digest()` - 355 edges
4. `command()` - 240 edges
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
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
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

## Communities (221 total, 9 thin omitted)

### Community 0 - ".transaction"
Cohesion: 0.11
Nodes (25): featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+17 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+29 more)

### Community 2 - "shared.ts"
Cohesion: 0.03
Nodes (180): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), outputs, originalQuotaReceipts(), requireAssignedCandidate(), unreplayableQuotaWriter(), placedAfter() (+172 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+117 more)

### Community 4 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (53): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+45 more)

### Community 5 - "completedExecution"
Cohesion: 0.05
Nodes (110): acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), readAttestedLeadResult() (+102 more)

### Community 6 - "agents.ts"
Cohesion: 0.03
Nodes (88): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), DISCUSSION_OWNERSHIP, READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE (+80 more)

### Community 7 - "work-results.ts"
Cohesion: 0.09
Nodes (42): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+34 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (70): lessonDecisionState(), OutboxLessonDecision(), lessonIssueFeedback(), LABELS, LessonReviewActions(), submit(), Context, keyOf() (+62 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (98): bindLegacyRetries(), LEGACY_LIMIT, harperReviewed(), maintenanceAction(), BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+90 more)

### Community 10 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, ResumeSwitch

### Community 11 - "harnessDelivers"
Cohesion: 0.03
Nodes (149): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightClaim(), liveBasePreflightClaim() (+141 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): runningRevision(), runningRevision(), runtimeRevision(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+32 more)

### Community 13 - "currentAssignment"
Cohesion: 0.05
Nodes (145): readBoundResult(), inspect(), activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash (+137 more)

### Community 14 - "App.tsx"
Cohesion: 0.05
Nodes (55): activity, modes, TeamSettings(), TrialSummary(), releaseSoundEvents, themeColor, App(), BrainWorkspace (+47 more)

### Community 15 - "incidents.ts"
Cohesion: 0.09
Nodes (40): ObservedIncident, ObservedSubject, incidentId(), details(), planSync(), Provenance, retainedSubjectKeys(), setProvenance() (+32 more)

### Community 16 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (38): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+30 more)

### Community 17 - "coordination.ts"
Cohesion: 0.06
Nodes (73): reconcileNoticeConfirmations(), coveredAuthority(), coveringOwner(), deliveryAdmission(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop() (+65 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): writerOutbox(), jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease (+82 more)

### Community 19 - "recover-source-scan.ts"
Cohesion: 0.15
Nodes (17): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, origin (+9 more)

### Community 20 - "constellation-runtime.ts"
Cohesion: 0.07
Nodes (40): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationView (+32 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (94): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+86 more)

### Community 22 - "jira-azure/issue-publication.ts"
Cohesion: 0.13
Nodes (11): Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode(), Transition (+3 more)

### Community 23 - "index.ts"
Cohesion: 0.05
Nodes (63): followupAction(), githubFollowupPrompt(), resumeSwitch(), close(), config, itSpecialist, loadedRevision, offices (+55 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.04
Nodes (163): currentOutbox(), refreshBacklogPromotionOutbox(), cleanupDeliveryScratch(), cleanupDue(), retryCandidateCleanup(), deliveryIntakeBlocker(), assertMayMutate(), handsOff() (+155 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "offices.ts"
Cohesion: 0.04
Nodes (90): ConversationRetry, reconcileConversation(), assignmentKnowledge(), digest(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext() (+82 more)

### Community 27 - "display-check.ts"
Cohesion: 0.06
Nodes (73): CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes(), sameRelease() (+65 more)

### Community 28 - ".getEffect"
Cohesion: 0.02
Nodes (262): recheckBasePreflight(), resolveLane(), cardsAtStatus(), cardStatus(), cardStatusFrom(), Execute, ProjectCard, projectCards() (+254 more)

### Community 29 - "retrospective-subject.ts"
Cohesion: 0.08
Nodes (48): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), clip(), DEMAND_LIMIT (+40 more)

### Community 30 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (55): dismissalLapse(), invalidateDismissals(), PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded (+47 more)

### Community 31 - "instruction-coverage.ts"
Cohesion: 0.15
Nodes (30): find(), fresh(), verify(), verifyIdentity(), checkExistingWork(), completedRepairCoverage(), ExistingWork, improvementConflict() (+22 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (56): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, restoreInventory(), approvedReview(), approvedTargets(), checked(), digest (+48 more)

### Community 33 - "deploy.ts"
Cohesion: 0.06
Nodes (81): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+73 more)

### Community 34 - "ref_node_crypto"
Cohesion: 0.09
Nodes (77): quotaReplayBlocker(), ordinaryWriterRestart(), releaseFunds(), stoppedWriter(), stoppedWriterRun(), writerRestartCandidate(), WriterEvidence, writerRecoveryView() (+69 more)

### Community 35 - "accept-retrospective.ts"
Cohesion: 0.05
Nodes (61): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+53 more)

### Community 36 - "knowledge.ts"
Cohesion: 0.04
Nodes (107): DeclaredReviewInput, WriterHandoff, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt() (+99 more)

### Community 37 - "github-calls.ts"
Cohesion: 0.09
Nodes (18): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+10 more)

### Community 38 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (18): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), itFollowUpView(), sessionVisibilityCopy(), ITDeskBlockers() (+10 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (63): assessmentSubject(), privateInventory(), artifactStatus(), inspectTechnicalReviews(), decode(), listReviewAttempts(), RawAttempt, recordReviewRecovery() (+55 more)

### Community 40 - "supersedingDelivery"
Cohesion: 0.13
Nodes (23): decisionHistory(), HISTORY_RULE, projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), settledSlackReadback() (+15 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (63): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+55 more)

### Community 42 - "report-evidence.ts"
Cohesion: 0.20
Nodes (18): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeValidation() (+10 more)

### Community 43 - "service-health.ts"
Cohesion: 0.13
Nodes (20): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+12 more)

### Community 44 - "authorization.ts"
Cohesion: 0.15
Nodes (25): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), directions, reviewed, narrowScope(), advanceProposal() (+17 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.06
Nodes (81): capabilityBlockedReviews(), latestReviews(), decidedFor(), attributedRecords(), foldsItsRun(), boundedEvidence(), groupCandidates(), displayFailure() (+73 more)

### Community 46 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (81): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, credentialOptions() (+73 more)

### Community 48 - "projects.ts"
Cohesion: 0.05
Nodes (67): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, assertFeaturePlanningConfig(), escaped(), IntakeBinding (+59 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.05
Nodes (64): guidanceExcerpt(), KnowledgeActivity, KnowledgeEdge, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText(), Activity() (+56 more)

### Community 50 - "postProofComment"
Cohesion: 0.53
Nodes (9): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+1 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.17
Nodes (40): createFeature(), assertEnrollable(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+32 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.13
Nodes (12): CaptureRecipient, ArchiveBinding, ScanOrigin, sourceManifest, sourceScan, artifact, attemptResponse, events (+4 more)

### Community 53 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (65): nextAttemptAt(), finishedSubjectResolution(), historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies() (+57 more)

### Community 54 - "GitHubOperations"
Cohesion: 0.25
Nodes (7): GitHubOperations, validateGitHubIssue(), writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint()

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (57): conversationResolved(), currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery (+49 more)

### Community 57 - "bounded-session-refresh.ts"
Cohesion: 0.50
Nodes (4): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT

### Community 58 - "DrawerTopic.tsx"
Cohesion: 0.14
Nodes (26): createConversationDrafts(), SendMessage, BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage(), InspectorProps, breadcrumb() (+18 more)

### Community 59 - "covered-alert/observe.ts"
Cohesion: 0.16
Nodes (29): assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore (+21 more)

### Community 60 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 61 - "repair-session.ts"
Cohesion: 0.08
Nodes (43): accountHeld(), reviewTask(), workerPolicy, repairPairReady(), exclusive, held(), codexLogin(), evidence() (+35 more)

### Community 62 - "requests.ts"
Cohesion: 0.05
Nodes (63): DeliveryAuthorityInput, closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2 (+55 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.20
Nodes (17): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+9 more)

### Community 64 - "assertDeliveryMayMutate"
Cohesion: 0.06
Nodes (112): BLOCK, laneName(), movableLane(), moveLane(), effectIdGuard(), assertDeliveryMayMutate(), AdmissionOwners, admittedOwners() (+104 more)

### Community 65 - "trial-packet.ts"
Cohesion: 0.12
Nodes (22): ProofComment, QualifyEntry, BoundEditTrial, positive, Revision, AppTrialPacket, BoundTrial, common (+14 more)

### Community 66 - "it-request.ts"
Cohesion: 0.15
Nodes (36): finishLegacyItReadback(), pumpIT(), queuedITMessage(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+28 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.07
Nodes (64): labels, toolActivity(), workerActivity(), displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark() (+56 more)

### Community 68 - "plan-handoff.ts"
Cohesion: 0.14
Nodes (32): eligibleForPlanRecovery(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), assertPlanIssue(), assertPlanOwner(), canProposePlan() (+24 more)

### Community 69 - "original-git.ts"
Cohesion: 0.12
Nodes (40): readQuotaCandidate(), classifyMarkedCommits(), fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner (+32 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (60): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest() (+52 more)

### Community 71 - "Offices"
Cohesion: 0.11
Nodes (6): QuestionNotifications, connectInitiative(), InFlightOperations, recoveryReadProject(), Offices, markCaptureStart()

### Community 72 - "follow-office.ts"
Cohesion: 0.05
Nodes (75): ActionFact, ActionFactSchema, checkIncidents(), incident, ledger, ObservedIncident, Owners, RecoveryTarget (+67 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (35): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+27 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.06
Nodes (76): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), acceptedCompletionResolution() (+68 more)

### Community 75 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 76 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (55): project, [projectId, jobId, ...extra], nativeReadbackOwner(), changed(), duringOriginalWork(), held(), isNativeRecoveryStage(), matchesNativeCompletion() (+47 more)

### Community 77 - "indeterminate"
Cohesion: 0.10
Nodes (35): Classification, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+27 more)

### Community 78 - "deploy-command.ts"
Cohesion: 0.08
Nodes (42): checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController(), readControllerPin(), writeControllerPin() (+34 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.08
Nodes (57): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+49 more)

### Community 81 - "azure.ts"
Cohesion: 0.10
Nodes (33): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+25 more)

### Community 83 - "reconcile-publication.ts"
Cohesion: 0.24
Nodes (6): reconcilePublication(), uncertainPublications(), reserveIdentity(), EffectUncertainError, verification(), WriterRefused

### Community 84 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), verifyReword() (+1 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.09
Nodes (37): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+29 more)

### Community 86 - "jiraBinding"
Cohesion: 0.10
Nodes (59): enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection(), JiraCredential, jiraCredential() (+51 more)

### Community 87 - "ref_node_path"
Cohesion: 0.04
Nodes (79): file, folder, logs, root, qualify(), recoverCTOInput(), assessmentDomain, hash (+71 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.09
Nodes (40): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+32 more)

### Community 89 - "quota-governor.ts"
Cohesion: 0.09
Nodes (25): GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, backgroundHold(), CORE_RESERVE (+17 more)

### Community 90 - "notifications.ts"
Cohesion: 0.06
Nodes (41): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+33 more)

### Community 91 - "time-readback.ts"
Cohesion: 0.11
Nodes (27): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+19 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.08
Nodes (21): Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork() (+13 more)

### Community 93 - "config.ts"
Cohesion: 0.14
Nodes (41): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), planningContext(), FeaturePlanningBindings, FeaturePlanningConfig (+33 more)

### Community 94 - "it-specialist.ts"
Cohesion: 0.09
Nodes (31): replacedReadback(), boardPreflightCandidate(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), recoverBoardPreflights(), ITContext (+23 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (76): disqualifiedPlacements, initialBacklogStatus(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding() (+68 more)

### Community 96 - "resume-after-sign-in.ts"
Cohesion: 0.10
Nodes (30): parksInJira(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), confirmSetupStopCap(), consecutiveSetupStops() (+22 more)

### Community 97 - "github-readiness.ts"
Cohesion: 0.07
Nodes (81): maintenanceCandidate(), accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), findingsBlock(), publishedClosingIssues(), MISSING_NATIVE_LINK (+73 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 99 - "Goals.tsx"
Cohesion: 0.11
Nodes (26): CTOReview(), goalState, DailyCTO(), GoalHistory(), load(), reviewStatus, goalKey(), GoalList() (+18 more)

### Community 100 - "OfficeProject"
Cohesion: 0.08
Nodes (45): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+37 more)

### Community 101 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (33): knowledgeActivity(), knowledgeActivityPage(), AssignmentHints, assignmentQuery(), common, problems, products, relevantNote() (+25 more)

### Community 102 - "github.ts"
Cohesion: 0.07
Nodes (59): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+51 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.06
Nodes (66): planningOwner(), investigatedRecord(), NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), caseContext(), turnHistory() (+58 more)

### Community 104 - "initiative/commands.ts"
Cohesion: 0.15
Nodes (27): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+19 more)

### Community 105 - "pilot-delivery.ts"
Cohesion: 0.13
Nodes (40): compatible(), issueKey(), validatePrerequisites(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature() (+32 more)

### Community 106 - "run.ts"
Cohesion: 0.13
Nodes (25): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+17 more)

### Community 107 - "publish-pr.ts"
Cohesion: 0.08
Nodes (52): CARD_STATUS_QUERY, AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), retryRead(), runHarnessStage(), harnessStageResult() (+44 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.17
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (38): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+30 more)

### Community 110 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "Ticket"
Cohesion: 0.05
Nodes (36): noQuotaHold, ResumeProject, AzureMonitor, carriedNotRepeated(), changeScopeNote(), Scoped, enumerateIntakeList(), inPickupOrder() (+28 more)

### Community 113 - "TimeBook.tsx"
Cohesion: 0.11
Nodes (34): LiveAnchor, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+26 more)

### Community 114 - "sanitize"
Cohesion: 0.16
Nodes (26): meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor() (+18 more)

### Community 115 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.08
Nodes (58): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization (+50 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.04
Nodes (62): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts (+54 more)

### Community 122 - "publication-identity.ts"
Cohesion: 0.10
Nodes (25): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), AppReadiness (+17 more)

### Community 123 - ".emit"
Cohesion: 0.10
Nodes (33): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), requeueWaitedImplement(), laneRefusal, retryCaseLaneReadback(), commit (+25 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (39): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureEvidenceRef, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+31 more)

### Community 127 - "admit-improvement.ts"
Cohesion: 0.18
Nodes (21): checkEmployeeTarget(), initiativePolicy, permitted(), teamFor(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject() (+13 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "candidate-build.ts"
Cohesion: 0.08
Nodes (42): Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain(), inspect() (+34 more)

### Community 130 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (24): readWriterReceipts(), read(), savedStageCompletion(), acceptedCheckpointResult(), unassigned(), BoundedBytes, done(), readBoundedNoFollow() (+16 more)

### Community 131 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (22): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+14 more)

### Community 132 - "Coordinator"
Cohesion: 0.09
Nodes (3): savePickup(), coordination(), Coordinator

### Community 133 - "assignment-prompt.ts"
Cohesion: 0.15
Nodes (18): concernsInvestigation(), assignmentSubject(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief, unblockBrief(), contextPacket() (+10 more)

### Community 134 - "project-bindings-config.ts"
Cohesion: 0.09
Nodes (44): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+36 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (46): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+38 more)

### Community 139 - "trial-proof.ts"
Cohesion: 0.12
Nodes (40): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+32 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 141 - "trial-pr-edit.ts"
Cohesion: 0.19
Nodes (22): bindEditPacket(), editPatchTarget(), EditPayload, editPreState(), EditTrialPacket, describeReads(), scopedReadShortfall(), admitBound() (+14 more)

### Community 142 - "replay.ts"
Cohesion: 0.14
Nodes (20): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+12 more)

### Community 143 - "trial-comment.ts"
Cohesion: 0.23
Nodes (19): conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState() (+11 more)

### Community 144 - "outbox.ts"
Cohesion: 0.07
Nodes (52): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+44 more)

### Community 145 - "intent.ts"
Cohesion: 0.12
Nodes (27): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+19 more)

### Community 146 - "edit-qualification.ts"
Cohesion: 0.49
Nodes (7): botEditor(), comparePatchHistory(), matchesPatchTarget(), editQualification(), isFirstAppEdit(), PatchObservation, PatchSnapshot

### Community 147 - "security.ts"
Cohesion: 0.13
Nodes (16): redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText() (+8 more)

### Community 148 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 149 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 150 - "scoped-reads.ts"
Cohesion: 0.21
Nodes (11): PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure() (+3 more)

### Community 151 - "decide-review.ts"
Cohesion: 0.06
Nodes (90): assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin(), readReviewBytes(), REVIEW_ARTIFACT_LIMIT (+82 more)

### Community 152 - "time-ledger.ts"
Cohesion: 0.20
Nodes (14): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, readBackTime(), dueUnsent() (+6 more)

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

### Community 157 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 158 - "work.ts"
Cohesion: 0.08
Nodes (40): admitRepairWaits(), COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry, RepairWaitPass (+32 more)

### Community 159 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 160 - "recovery-route.ts"
Cohesion: 0.08
Nodes (46): independentPlan(), planningRejection(), ActionStores, currentContract(), Finding, finding(), readback, Source (+38 more)

### Community 161 - "session-inventory-worker.ts"
Cohesion: 0.29
Nodes (5): InventoryScan, inventoryWorker(), Request, Result, unavailable()

### Community 162 - "HistoryRefusal"
Cohesion: 0.07
Nodes (59): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+51 more)

### Community 163 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (80): Execute, installDependencies(), major(), candidateWorkspaceEnvironment(), withHarnessWork(), Check, harnessChecks(), harnessValidate() (+72 more)

### Community 164 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 165 - "follow-operations.ts"
Cohesion: 0.05
Nodes (105): displaySpecs, displayEnabled(), parseUniqueJson(), regression(), SubjectFixSchema, authorizeRepair(), Check, diagnosisOnly() (+97 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "cms-source-coverage.ts"
Cohesion: 0.27
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, cmsSourceCoverageMode() (+4 more)

### Community 168 - "SessionBridge"
Cohesion: 0.20
Nodes (8): scanSessions(), SessionBridge, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 169 - "poll-timings.ts"
Cohesion: 0.11
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 170 - "source-review-boundary.ts"
Cohesion: 0.23
Nodes (15): sourceGap, coverage, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps() (+7 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 172 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 173 - "run-accounting.ts"
Cohesion: 0.06
Nodes (53): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, CodexRollout, codexHome() (+45 more)

### Community 174 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 175 - "process.ts"
Cohesion: 0.05
Nodes (50): [id, job, ...extra], project, Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree() (+42 more)

### Community 176 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 177 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 178 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 179 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 180 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 181 - "github-delivery.ts"
Cohesion: 0.03
Nodes (150): restartStoppedWriters(), unchangedSinceAccepted(), scratchInstructions(), removeAdoptedClone(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction() (+142 more)

### Community 182 - "transport.ts"
Cohesion: 0.09
Nodes (39): auditGhOptions, logArchiveLimit, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+31 more)

### Community 183 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (22): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+14 more)

### Community 184 - "telemetry/report.ts"
Cohesion: 0.21
Nodes (15): TelemetryReport, TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 187 - "cost-ledger.ts"
Cohesion: 0.18
Nodes (25): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+17 more)

### Community 188 - "project-policy-config.ts"
Cohesion: 0.31
Nodes (7): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubObjectId, positiveId, parseHolds(), policySchema, ProjectPolicyInput

### Community 189 - "digest"
Cohesion: 0.07
Nodes (49): ctoInputIdentityMatches(), ctoInputRecovered(), createdContentSha256(), readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), claimSchema, eventSchema (+41 more)

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "pr-conversation-comment.ts"
Cohesion: 0.39
Nodes (7): Execute, postPrComment(), prCommentArgs(), PrCommentReceipt, prCommentUrl(), readPrComment(), sendPrComment()

### Community 192 - "deploy-lock.ts"
Cohesion: 0.32
Nodes (5): acquireDeployLock(), DeployLock, DeployLockOwner, exists(), readOwner()

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "StageResult"
Cohesion: 0.06
Nodes (45): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, readOriginalWriter(), inventory(), readArtifact() (+37 more)

### Community 195 - "RepairAction"
Cohesion: 0.14
Nodes (6): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request

### Community 196 - "accept-stage-result.ts"
Cohesion: 0.05
Nodes (75): currentBoundWorker(), readBoundRecovery(), metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+67 more)

### Community 197 - "trial-target.ts"
Cohesion: 0.48
Nodes (6): approvedEntry(), isPullPacket(), PullTarget, observePull(), observeTarget(), reader()

### Community 198 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (37): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+29 more)

### Community 199 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 200 - "readBoundedBytesNoFollowSync"
Cohesion: 0.15
Nodes (16): ghConfigIsCurrent(), digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject() (+8 more)

### Community 201 - "spawn-command.ts"
Cohesion: 0.06
Nodes (46): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+38 more)

### Community 202 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 203 - "github-check-selection.ts"
Cohesion: 0.05
Nodes (78): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+70 more)

### Community 204 - "trial-result.ts"
Cohesion: 0.60
Nodes (4): CommentReceipt, AppTrialResult, nextStep(), trialResult()

### Community 205 - "metadata-park-words.ts"
Cohesion: 0.44
Nodes (8): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence()

### Community 206 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (70): OwnerStepItem, knowledgeOutbox(), TeamView, DailyCTOSummary, OwnerSteps, checkpointWorkHistory(), runStatusLabels, DAYS (+62 more)

### Community 217 - "sealed-source-capture.ts"
Cohesion: 0.19
Nodes (12): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture() (+4 more)

### Community 218 - "transition-readback.ts"
Cohesion: 0.12
Nodes (30): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+22 more)

### Community 220 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 225 - "wait-idle.ts"
Cohesion: 0.33
Nodes (5): Health, IdleObservation, IdleResult, waitIdle(), WaitIdleInput

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `.transaction`, `incidents/routes.ts`, `completedExecution`, `agents.ts`, `run-retrospective.ts`, `resume-control.ts`, `harnessDelivers`, `currentAssignment`, `conversations/conversations.ts`, `coordination.ts`, `decide-review.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `jira-azure/issue-publication.ts`, `index.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `offices.ts`, `.getEffect`, `retrospective-subject.ts`, `judge-resumes.ts`, `instruction-coverage.ts`, `deploy.ts`, `ref_node_crypto`, `accept-retrospective.ts`, `knowledge.ts`, `ITDeskBlockers.tsx`, `ref_node_sqlite`, `supersedingDelivery`, `ticket-stage-runner.ts`, `authorization.ts`, `stopped-record.ts`, `requireProof`, `projects.ts`, `enrollment-gate.ts`, `read-only-stop.ts`, `GitHubOperations`, `scheduled-work.ts`, `covered-alert/observe.ts`, `Execute`, `requests.ts`, `cms-handoff/ledger.ts`, `assertDeliveryMayMutate`, `trial-packet.ts`, `it-request.ts`, `plan-handoff.ts`, `original-git.ts`, `features/workflow.ts`, `Offices`, `follow-office.ts`, `hours-history.ts`, `blocker-followups.ts`, `failed-native-archive.ts`, `indeterminate`, `marker-correction.ts`, `azure.ts`, `reconcile-publication.ts`, `cms-handoff/capture.ts`, `jiraBinding`, `ref_node_path`, `quota-governor.ts`, `notifications.ts`, `time-readback.ts`, `scheduler.ts`, `config.ts`, `it-specialist.ts`, `source-review-evidence.ts`, `resume-after-sign-in.ts`, `github-readiness.ts`, `OfficeProject`, `knowledge/routes.ts`, `github.ts`, `investigation/wake.ts`, `initiative/commands.ts`, `pilot-delivery.ts`, `run.ts`, `publish-pr.ts`, `time-scope.ts`, `jira-time.ts`, `Ticket`, `sanitize`, `provider-observation.ts`, `session-bridge.ts`, `daily-cto.ts`, `publication-identity.ts`, `.emit`, `features.ts`, `admit-improvement.ts`, `candidate-build.ts`, `owned-artifact.ts`, `assignment-prompt.ts`, `project-bindings-config.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `trial-pr-edit.ts`, `trial-comment.ts`, `outbox.ts`, `intent.ts`, `scoped-reads.ts`, `decide-review.ts`, `time-ledger.ts`, `work.ts`, `recovery-route.ts`, `HistoryRefusal`, `worker-runtime.ts`, `state-parts.ts`, `follow-operations.ts`, `SessionBridge`, `poll-timings.ts`, `source-review-boundary.ts`, `run-accounting.ts`, `process.ts`, `github-delivery.ts`, `transport.ts`, `pre-tool-vendor-readback.ts`, `telemetry/report.ts`, `cost-ledger.ts`, `digest`, `pr-conversation-comment.ts`, `StageResult`, `accept-stage-result.ts`, `trial-target.ts`, `remove-candidate.ts`, `readBoundedBytesNoFollowSync`, `spawn-command.ts`, `github-check-selection.ts`, `OfficeSnapshot`, `transition-readback.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `.transaction` be split into smaller, more focused modules?**
  _Cohesion score 0.11100832562442182 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `.transaction`, `shared.ts`, `incidents/routes.ts`, `agents.ts`, `resume-control.ts`, `harnessDelivers`, `deploy-plan.ts`, `currentAssignment`, `coordination.ts`, `recover-source-scan.ts`, `repair-activation.ts`, `jira-azure/issue-publication.ts`, `index.ts`, `linked-pickup.ts`, `display-check.ts`, `.getEffect`, `deploy.ts`, `accept-retrospective.ts`, `knowledge.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `authorization.ts`, `requireProof`, `source-scan-archive.ts`, `GitHubOperations`, `repair-session.ts`, `requests.ts`, `cms-handoff/ledger.ts`, `original-git.ts`, `features/workflow.ts`, `hours-history.ts`, `failed-native-archive.ts`, `deploy-command.ts`, `azure.ts`, `cms-handoff/capture.ts`, `jiraBinding`, `ref_node_path`, `call-scope.ts`, `quota-governor.ts`, `notifications.ts`, `time-readback.ts`, `scheduler.ts`, `source-review-evidence.ts`, `github-readiness.ts`, `OfficeProject`, `knowledge/routes.ts`, `github.ts`, `investigation/wake.ts`, `pilot-delivery.ts`, `publish-pr.ts`, `jira-time.ts`, `Ticket`, `provider-observation.ts`, `session-bridge.ts`, `publication-identity.ts`, `.emit`, `features.ts`, `admit-improvement.ts`, `candidate-build.ts`, `maintenance/maintenance.ts`, `trial-proof.ts`, `intent.ts`, `move-aside.ts`, `time-ledger.ts`, `repair-tip.ts`, `worker-runtime.ts`, `follow-operations.ts`, `SessionBridge`, `poll-timings.ts`, `wiki-check.ts`, `github-delivery.ts`, `pre-tool-vendor-readback.ts`, `cost-ledger.ts`, `digest`, `pr-conversation-comment.ts`, `StageResult`, `remove-candidate.ts`, `spawn-command.ts`, `transition-readback.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11884057971014493 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `officeTime`, `completedExecution`, `run-retrospective.ts`, `harnessDelivers`, `currentAssignment`, `App.tsx`, `outbox.ts`, `coordination.ts`, `decide-review.ts`, `decide-review.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `.getEffect`, `retrospective-subject.ts`, `recovery-route.ts`, `ref_node_crypto`, `HistoryRefusal`, `worker-runtime.ts`, `knowledge.ts`, `supersedingDelivery`, `ticket-stage-runner.ts`, `authorization.ts`, `stopped-record.ts`, `scan.ts`, `conflict-refresh-budget.ts`, `github-delivery.ts`, `transport.ts`, `scheduled-work.ts`, `covered-alert/observe.ts`, `digest`, `requests.ts`, `assertDeliveryMayMutate`, `StageResult`, `accept-stage-result.ts`, `original-git.ts`, `remove-candidate.ts`, `plan-handoff.ts`, `spawn-command.ts`, `github-check-selection.ts`, `marker-correction.ts`, `OfficeSnapshot`, `ref_node_path`, `call-scope.ts`, `scheduler.ts`, `it-specialist.ts`, `github-readiness.ts`, `knowledge/routes.ts`, `pilot-delivery.ts`, `publish-pr.ts`, `recovery-read-scope.ts`, `daily-cto.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.029986824769433464 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.05998636673483299 - nodes in this community are weakly interconnected._