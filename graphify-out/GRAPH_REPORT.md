# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1976 files · ~900,233 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11047 nodes · 51951 edges · 224 communities (216 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1574 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc1187c3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- workflow-log/capture.ts
- Role
- delivery-retry.ts
- officeTime
- Store
- digest
- redactEvidence
- holdReason
- index.tsx
- record-trigger.ts
- run-retrospective.ts
- metadata-recheck-cards.ts
- deploy-plan.ts
- artifact
- App.tsx
- recovery-cases.ts
- cto-collector.ts
- backlog-promotion.ts
- decide-review.ts
- source-comparison-packet.ts
- MapView.tsx
- repair-activation.ts
- knowledge/routes.ts
- incidents/routes.ts
- linked-pickup.ts
- observe-github-merges.ts
- writer-admission.ts
- indeterminate
- github/issue-publication.ts
- jira-azure/issue-publication.ts
- shared.ts
- admit-improvement.ts
- read-inventory.ts
- coordination.ts
- .emit
- jira-stage.ts
- observed.ts
- activeEffectId
- incidents.ts
- ref_node_sqlite
- agents.ts
- ticket-stage-runner.ts
- qa/assignment.ts
- service-health.ts
- sanitize
- stopped-record.ts
- security.ts
- requireProof
- projects.ts
- AssignmentKnowledge.tsx
- team-conversation-pump.ts
- enrollment-gate.ts
- source-scan-archive.ts
- TelemetryPanel.tsx
- pilot-delivery.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- index.ts
- original-git.ts
- lesson-selection.ts
- classify-marked-commits.ts
- repair-session.ts
- deploy.ts
- project-policy.ts
- readRepo
- trial-pr-edit.ts
- worker-runtime.ts
- OfficeScene.tsx
- run.ts
- owned-artifact.ts
- features/workflow.ts
- offices.ts
- command.ts
- hours-history.ts
- handoff-admission.ts
- delivery-repairs.ts
- trial-proof.ts
- rate-limit-samples.ts
- deploy-command.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- quota-writer-attribution.ts
- judge-resumes.ts
- ref_zod
- cms-handoff/capture.ts
- .save
- pre-tool-vendor-readback.ts
- call-scope.ts
- MaintenanceRun
- ServiceHealthPanel.tsx
- coordination-pump.ts
- scheduler.ts
- .transaction
- .activeClaims
- source-review-evidence.ts
- jira-reads.ts
- weekly-rollup.ts
- snapshot-stores.ts
- RecoveryReadEvidence
- ticket-evidence.ts
- knowledge.ts
- github.ts
- investigation/wake.ts
- work.ts
- sign-in-unpark.ts
- features/commands.ts
- effect.ts
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- features/publication.ts
- project-graphql.ts
- repair-routes.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- ControlStore
- write-boundary.ts
- http/commands.ts
- publish-refresh.cjs
- provider-observation.ts
- features.ts
- assignment-poll.ts
- audit.ts
- GitHubOperations
- verify-retirement.ts
- readBoundedNoFollowSync
- failed-native-archive.ts
- release-marker-policy.ts
- follow-production.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- pnpm-age-violation.ts
- archive-plan.cjs
- investigations/ledger.ts
- useLiveTiming.ts
- telemetry.ts
- recover-it-handoff.ts
- workKey
- supersedingDelivery
- useOfficePreferences.ts
- spawn-command.ts
- release-marker-stop.ts
- Ticket
- accept-stage-result.ts
- time-readback.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- advance-recovery.ts
- .getEffect
- state-parts.ts
- control-store.ts
- validate_wiki_pr_body.cjs
- covered-alert/observe.ts
- CommandFailure
- request.ts
- RepairAction
- reconcile-merges.cjs
- blocker-followups.ts
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- plan-handoff.ts
- on-merge-sync.cjs
- unsent-time.ts
- telemetry/report.ts
- conversations/conversations.ts
- publish-pr.ts
- publisher-wait.ts
- daily-cto.ts
- dependabot-tracker-timeline.ts
- repair-session-receipt.ts
- restart-writer.ts
- accessibility-sources.ts
- npm-inventory.ts
- DeploymentFence
- read-only-stop.ts
- validate_pr_body.cjs
- draft-provenance.ts
- cost-ledger.ts
- incident-command.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- session-coverage.ts
- pr-body.ts
- serve-graph.cjs
- candidate-workspace.ts
- restoreInPlace
- .now
- currentOutbox
- park-unadmitted-metadata.ts
- call-ledger.ts
- recover-read-only.ts
- pre-push-boundary.ts
- session-inventory-worker.ts
- TicketJob
- goal-reporting.ts
- process.ts
- lesson-issue-ready.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- OfficeProject
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- quota/reconcile.ts
- excerpts.ts
- compare-handoffs.ts
- seeded-office-lessons.ts
- unit-test-scope.mjs
- install-service.mjs
- qa-case/selection.ts
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 774 edges
2. `TicketJob` - 425 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
5. `GitHubDelivery` - 226 edges
6. `holdReason()` - 199 edges
7. `currentAssignment()` - 177 edges
8. `workKey()` - 167 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 148 edges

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

## Communities (224 total, 8 thin omitted)

### Community 0 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (33): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+25 more)

### Community 1 - "Role"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+29 more)

### Community 2 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (75): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads() (+67 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+117 more)

### Community 4 - "Store"
Cohesion: 0.03
Nodes (130): ConversationRetry, outputs, actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+122 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (118): metadataParkRecheck(), Park, parkLease(), requestPublishedMetadataRecheck(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision() (+110 more)

### Community 6 - "redactEvidence"
Cohesion: 0.06
Nodes (50): WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), displayFailure(), clip(), clipLapse(), evidencePacket() (+42 more)

### Community 7 - "holdReason"
Cohesion: 0.04
Nodes (127): readBoundRecovery(), readBoundResult(), inspect(), unsettledFor(), pendingQuotaWriter(), unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight() (+119 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (115): TeamView, lessonDecisionState(), recover(), OutboxLessonDecision(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan() (+107 more)

### Community 9 - "record-trigger.ts"
Cohesion: 0.07
Nodes (89): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), learningDigest(), recordLearningOpportunity() (+81 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.08
Nodes (44): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), KnowledgeContext, withDemand() (+36 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (97): laneName(), movableLane(), cardsAtStatus(), effectIdGuard(), assertMayMutate(), admittedOwners(), advanceMetadataPark(), Parked (+89 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.09
Nodes (46): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+38 more)

### Community 13 - "artifact"
Cohesion: 0.03
Nodes (230): deliveryIntakeBlocker(), matchingOwner(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+222 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (80): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), Context, keyOf() (+72 more)

### Community 15 - "recovery-cases.ts"
Cohesion: 0.07
Nodes (43): planningRejection(), rejectedDecision(), ActionFact, ActionFactSchema, admitRepairWaits(), Covered, COVERING, expiryEvent() (+35 more)

### Community 16 - "cto-collector.ts"
Cohesion: 0.21
Nodes (17): collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip(), FINISHED_JOB, goalReferences() (+9 more)

### Community 17 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (39): refreshBacklogPromotionOutbox(), backlogPromotionActionFields(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase() (+31 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (96): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), deliveryRoles, JiraQueueProgress, TicketProgress (+88 more)

### Community 19 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (83): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+75 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.05
Nodes (96): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+88 more)

### Community 22 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (29): knowledgeActivity(), knowledgeActivityPage(), AssignmentHints, common, problems, products, relevantNote(), tokens() (+21 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (118): actionFacts(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), displayDescendant(), inHistoryOf(), CompareMemory (+110 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.07
Nodes (74): Admission, admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+66 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 26 - "writer-admission.ts"
Cohesion: 0.13
Nodes (34): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+26 more)

### Community 27 - "indeterminate"
Cohesion: 0.22
Nodes (18): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), Git (+10 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.09
Nodes (37): PublicationReceipt, humanDefaultAssignee(), Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+29 more)

### Community 29 - "jira-azure/issue-publication.ts"
Cohesion: 0.11
Nodes (14): externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher (+6 more)

### Community 30 - "shared.ts"
Cohesion: 0.04
Nodes (90): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+82 more)

### Community 31 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (67): initiativePolicy, proposalIssue(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+59 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.07
Nodes (53): [cmd,...rawArgs], AppTrialCommandIO, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+45 more)

### Community 33 - "coordination.ts"
Cohesion: 0.10
Nodes (27): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+19 more)

### Community 34 - ".emit"
Cohesion: 0.08
Nodes (81): coveredAuthority(), retryCaseLaneReadback(), enqueueCaseReadback(), canonical(), displayBySubject(), assessResumes(), Standing, CheckpointEligibility (+73 more)

### Community 35 - "jira-stage.ts"
Cohesion: 0.12
Nodes (25): carriedNotRepeated(), changeScopeNote(), Scoped, movedHeadNote(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions, stageInstructionsFor() (+17 more)

### Community 36 - "observed.ts"
Cohesion: 0.04
Nodes (104): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), commit(), positiveProviderId(), workflowComparison(), assessments() (+96 more)

### Community 37 - "activeEffectId"
Cohesion: 0.16
Nodes (27): hasLaneEffect(), readBackLegacyLane(), Route, activeEffectId(), protectedPlanning(), settledOriginalBoard(), settledStoppedCard(), readReviewStopComment() (+19 more)

### Community 38 - "incidents.ts"
Cohesion: 0.08
Nodes (49): ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown, harperReviewed() (+41 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (53): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+45 more)

### Community 40 - "agents.ts"
Cohesion: 0.03
Nodes (78): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+70 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.08
Nodes (57): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), enqueueRepairDiagnosis() (+49 more)

### Community 42 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (27): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officePreviewGuidance (+19 more)

### Community 43 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), ProviderStatusChecks (+13 more)

### Community 44 - "sanitize"
Cohesion: 0.07
Nodes (87): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+79 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.10
Nodes (46): decidedFor(), boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, improvements(), itInvestigations() (+38 more)

### Community 46 - "security.ts"
Cohesion: 0.05
Nodes (81): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+73 more)

### Community 47 - "requireProof"
Cohesion: 0.08
Nodes (68): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+60 more)

### Community 48 - "projects.ts"
Cohesion: 0.06
Nodes (59): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+51 more)

### Community 49 - "AssignmentKnowledge.tsx"
Cohesion: 0.12
Nodes (22): ChatMarkdown(), ChatMarkdown, MessageText(), AssignmentKnowledge(), Lookup(), documentText(), DocumentPreview(), empty (+14 more)

### Community 50 - "team-conversation-pump.ts"
Cohesion: 0.08
Nodes (13): savePickup(), applyIntakeObservation(), jiraIssueRows(), coordination(), Coordinator, configureTriage(), jiraId(), readJiraTriageMatch() (+5 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (44): automaticPickupStatus(), promotionWait(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+36 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (24): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+16 more)

### Community 53 - "TelemetryPanel.tsx"
Cohesion: 0.23
Nodes (17): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+9 more)

### Community 54 - "pilot-delivery.ts"
Cohesion: 0.14
Nodes (40): admissionBlocker(), intakeControls(), approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval() (+32 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (47): settledSlackReadback(), slackRequestSettled(), stoppedDeliveryTitle(), deliverySlot(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext, refreshDeliveryOwnership() (+39 more)

### Community 57 - "index.ts"
Cohesion: 0.05
Nodes (64): planningOwner(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+56 more)

### Community 58 - "original-git.ts"
Cohesion: 0.18
Nodes (27): fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, hasCommit(), isSha(), Options, originalGit() (+19 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (46): guidanceExcerpt(), INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage() (+38 more)

### Community 60 - "classify-marked-commits.ts"
Cohesion: 0.19
Nodes (16): Classification, ClassifyInput, classifyMarkedCommits(), WalkedCommit, Change, commitChanges(), Impact, Inventories (+8 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (30): exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession(), RepairSessionInput (+22 more)

### Community 62 - "deploy.ts"
Cohesion: 0.08
Nodes (60): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+52 more)

### Community 63 - "project-policy.ts"
Cohesion: 0.08
Nodes (41): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+33 more)

### Community 64 - "readRepo"
Cohesion: 0.06
Nodes (73): AlertContext, coveredSubjects(), readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+65 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (102): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+94 more)

### Community 66 - "worker-runtime.ts"
Cohesion: 0.07
Nodes (32): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), assignmentSubject(), prepareExposure(), clearUnblockBrief(), key(), saveUnblockBrief(), UnblockBrief (+24 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+53 more)

### Community 68 - "run.ts"
Cohesion: 0.13
Nodes (24): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+16 more)

### Community 69 - "owned-artifact.ts"
Cohesion: 0.10
Nodes (32): BoundedBytes, BoundedRead, byteIdentity(), done(), readBoundedNoFollow(), reasonOf(), comparable(), EvidenceOutcome (+24 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.08
Nodes (56): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+48 more)

### Community 71 - "offices.ts"
Cohesion: 0.09
Nodes (14): reconcileConversation(), QuestionNotifications, connectInitiative(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+6 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (44): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+36 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.12
Nodes (35): Finding, spentHours(), ticketNumber(), approval, binding, commit, entry, hash (+27 more)

### Community 74 - "handoff-admission.ts"
Cohesion: 0.12
Nodes (32): actionKey(), bindings(), bound(), CATEGORIZED, claimed(), Entry, episodeAt(), executing() (+24 more)

### Community 75 - "delivery-repairs.ts"
Cohesion: 0.08
Nodes (45): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork(), runHarnessStage() (+37 more)

### Community 76 - "trial-proof.ts"
Cohesion: 0.10
Nodes (45): keychainKeySource(), fetchTransport(), canonicalDigest(), appTrial(), preview(), qualify(), reconcile(), verify() (+37 more)

### Community 77 - "rate-limit-samples.ts"
Cohesion: 0.11
Nodes (15): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+7 more)

### Community 78 - "deploy-command.ts"
Cohesion: 0.06
Nodes (60): DATA, projectData(), StoreDatabase, checkRepairTarget(), health, controllerEffects(), CONTROLLER_ENTRY, ControllerPin (+52 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.11
Nodes (26): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), CorrectionInput, CorrectionOutcome (+18 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.08
Nodes (45): archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs() (+37 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.19
Nodes (14): createdAt(), dayDirs(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts(), attributedCliVersions, nativeThread() (+6 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (42): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+34 more)

### Community 84 - "ref_zod"
Cohesion: 0.04
Nodes (129): displaySpecs, displayEnabled(), parseUniqueJson(), regression(), authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes() (+121 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 86 - ".save"
Cohesion: 0.08
Nodes (67): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+59 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (46): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+38 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.09
Nodes (38): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+30 more)

### Community 89 - "MaintenanceRun"
Cohesion: 0.08
Nodes (39): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+31 more)

### Community 90 - "ServiceHealthPanel.tsx"
Cohesion: 0.10
Nodes (33): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+25 more)

### Community 91 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (48): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+40 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.16
Nodes (15): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+7 more)

### Community 93 - ".transaction"
Cohesion: 0.10
Nodes (33): packedConsumerPnpmRepair(), sha256(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+25 more)

### Community 94 - ".activeClaims"
Cohesion: 0.07
Nodes (51): recoverCTOInput(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+43 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.08
Nodes (63): BaselineClaim, checkSourceComparison(), readRetainedSource(), IssueEvidence, matchesScannerObservation(), readBinding(), scannerIssueEvidence(), SourceIssue (+55 more)

### Community 96 - "jira-reads.ts"
Cohesion: 0.10
Nodes (32): jiraReadbackPrompt(), plainResume(), readbackDispatchGuidance(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), confirmSetupStopCap() (+24 more)

### Community 97 - "weekly-rollup.ts"
Cohesion: 0.07
Nodes (41): deliveryMetrics(), median(), expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire() (+33 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 100 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (32): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+24 more)

### Community 101 - "knowledge.ts"
Cohesion: 0.06
Nodes (54): assignmentKnowledge(), assignmentQuery(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey (+46 more)

### Community 102 - "github.ts"
Cohesion: 0.06
Nodes (61): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, githubPRDescription(), ChildRequest (+53 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.07
Nodes (53): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), PlanningOwner, heldFor(), ITContext, recoveryHeld() (+45 more)

### Community 104 - "work.ts"
Cohesion: 0.12
Nodes (21): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+13 more)

### Community 105 - "sign-in-unpark.ts"
Cohesion: 0.14
Nodes (24): returnSelection(), assertCurrent(), MAX_SIGN_IN_UNPARKS, unparkSignedIn(), waitingStep(), currentEnvironmentWait(), environmentWait(), hasPendingDelivery() (+16 more)

### Community 106 - "features/commands.ts"
Cohesion: 0.18
Nodes (20): commandFeature(), reviewQuestions(), assertEnrollable(), GitHubFeaturePublisher, FeaturePlanningBindings, assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput (+12 more)

### Community 107 - "effect.ts"
Cohesion: 0.08
Nodes (63): BLOCK, harnessBlockMove(), harnessParkedCard(), noted(), initialBacklog(), Lane, MOVABLE, moveLane() (+55 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.08
Nodes (53): twgProfile(), health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState (+45 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "engine.ts"
Cohesion: 0.06
Nodes (16): GitHubMonitor, noQuotaHold, QuotaGate, ResumeProject, AzureMonitor, checkMail(), drainMail(), requestMail() (+8 more)

### Community 113 - "features/publication.ts"
Cohesion: 0.12
Nodes (11): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow (+3 more)

### Community 114 - "project-graphql.ts"
Cohesion: 0.07
Nodes (62): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey() (+54 more)

### Community 115 - "repair-routes.ts"
Cohesion: 0.12
Nodes (24): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), effort (+16 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (48): quotaLinkedPR(), openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, currentGitHubProject() (+40 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.11
Nodes (20): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), LiveSession (+12 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.13
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "ControlStore"
Cohesion: 0.12
Nodes (11): DailyCTO, EvidenceRequestConflict, reviewWeekday(), queueGoalEvidenceRequest(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+3 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.06
Nodes (58): CommentReceipt, appJwt(), base64url(), signingKey(), AppKeySource, AppOnly, executeAppOnly(), OriginalApp (+50 more)

### Community 123 - "http/commands.ts"
Cohesion: 0.16
Nodes (20): configureNotices(), DiscoveryResumeInput, requeueWaitedImplement(), decideImplementation(), closeOfficeImprovement(), declineLessonIssue(), reactivateLesson(), retireLesson() (+12 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (40): normalizeRound(), FeatureApproval, FeatureAttempt, FeatureAuthority, FeatureDocument, FeatureHandoff, FeatureHarnessAction, FeatureHarnessOption (+32 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (65): recordCandidateCleanup(), cleanupDeliveryScratch(), maintenanceCandidate(), CandidateRemoval, removeCandidate(), cleanupRetiredCheckouts(), cleanupDue(), retryCandidateCleanup() (+57 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (47): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+39 more)

### Community 129 - "GitHubOperations"
Cohesion: 0.16
Nodes (14): GitHubOperations, writerRefused(), writerSuccessor(), Assessment, closeNativeRefresh(), fingerprint(), Handoff, independentBrainIssueHandoff() (+6 more)

### Community 130 - "verify-retirement.ts"
Cohesion: 0.08
Nodes (41): project, [projectId, jobId, ...extra], [id, job, ...extra], project, accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha() (+33 more)

### Community 131 - "readBoundedNoFollowSync"
Cohesion: 0.13
Nodes (25): sourceGap, coverage, sourceMarker, unassigned(), readBoundedNoFollowSync(), contractCli(), Category, enabled() (+17 more)

### Community 132 - "failed-native-archive.ts"
Cohesion: 0.06
Nodes (45): harperRequests(), nativeRecoveryAuthority(), file, project, root, projectById(), readHistoryScope(), applyDisposition() (+37 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+6 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (39): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema (+31 more)

### Community 139 - "pnpm-age-violation.ts"
Cohesion: 0.17
Nodes (17): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+9 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.13
Nodes (26): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution() (+18 more)

### Community 142 - "useLiveTiming.ts"
Cohesion: 0.16
Nodes (18): args, build, buildDisplay, confirmed, LiveAnchor, AzureBuild, lastWall, sample() (+10 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.10
Nodes (27): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+19 more)

### Community 144 - "recover-it-handoff.ts"
Cohesion: 0.30
Nodes (16): finishLegacyItReadback(), pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState (+8 more)

### Community 145 - "workKey"
Cohesion: 0.06
Nodes (53): initialManualStart(), notOwned(), needsReconciliation(), pickupLane(), placedSince(), retireBacklogged(), STOPPED, mergedByOwner() (+45 more)

### Community 146 - "supersedingDelivery"
Cohesion: 0.23
Nodes (13): finishSupersededReadback(), projectSlackDeliveries(), dueSlackReread(), rereadUncertainSlack(), runningRevision(), settleRequestedSlackReplacement(), Input, supersedeSlackDelivery() (+5 more)

### Community 147 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (31): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), inactivityWatch(), At (+23 more)

### Community 149 - "release-marker-stop.ts"
Cohesion: 0.24
Nodes (14): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), correctionIdentity() (+6 more)

### Community 150 - "Ticket"
Cohesion: 0.09
Nodes (37): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+29 more)

### Community 151 - "accept-stage-result.ts"
Cohesion: 0.04
Nodes (139): currentBoundWorker(), readQuotaCandidate(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds() (+131 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.15
Nodes (15): Attempt, JiraAttempt, JiraWorklogExpected, Ledger, Read, TimeLedger, missedSinceVerified(), Readback (+7 more)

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

### Community 157 - "advance-recovery.ts"
Cohesion: 0.20
Nodes (14): actions, advanceRecovery(), Commit, RecoveryActions, planningHold(), RecoveryCase, due(), finishCases() (+6 more)

### Community 158 - ".getEffect"
Cohesion: 0.09
Nodes (20): assertConversationReadback(), comparableSlackText(), labelIsUrl(), coherentSendReceipt(), Receipt, SlackMessages, SlackRequestSchema, SlackResultSchema (+12 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.09
Nodes (24): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+16 more)

### Community 160 - "control-store.ts"
Cohesion: 0.19
Nodes (8): checkpointLabel(), applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, statementCache(), initialSnapshot(), initializeStoreSchema()

### Community 161 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 162 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (75): assessOriginal(), privatePath(), boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit (+67 more)

### Community 163 - "CommandFailure"
Cohesion: 0.11
Nodes (21): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+13 more)

### Community 164 - "request.ts"
Cohesion: 0.06
Nodes (75): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), protectIgnoredFiles(), interruptedRemoval() (+67 more)

### Community 165 - "RepairAction"
Cohesion: 0.14
Nodes (6): TrialProvider, FollowIO, followRepair(), RepairAction, RepairTransport, Request

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "blocker-followups.ts"
Cohesion: 0.18
Nodes (25): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), BacklogPromotionAction, WriterReads (+17 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.13
Nodes (27): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+19 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "plan-handoff.ts"
Cohesion: 0.07
Nodes (52): scheduleRetiredCheckout(), pendingCoveredBinding(), implementInstruction(), assertPlanIssue(), assertPlanOwner(), canProposePlan(), issueInputs(), planBinding() (+44 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.24
Nodes (14): TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount() (+6 more)

### Community 174 - "conversations/conversations.ts"
Cohesion: 0.11
Nodes (16): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+8 more)

### Community 175 - "publish-pr.ts"
Cohesion: 0.27
Nodes (12): retryRead(), createdContentSha256(), publicationRefs(), pullRequestObservation(), assertCandidate(), Candidate, Execute, Publication (+4 more)

### Community 176 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 177 - "daily-cto.ts"
Cohesion: 0.12
Nodes (23): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, evidenceRequestConflicts, dailyReviewPrompt(), applyGoalReview(), DailyResultSchema (+15 more)

### Community 178 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 179 - "repair-session-receipt.ts"
Cohesion: 0.17
Nodes (17): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), attributedThread(), add(), CodexRequest (+9 more)

### Community 180 - "restart-writer.ts"
Cohesion: 0.14
Nodes (26): restartStoppedWriters(), unchangedSinceAccepted(), latestWriterRun(), NOT_RETRYABLE, ordinaryWriterRestart(), releaseFunds(), StoppedWriter, stoppedWriter() (+18 more)

### Community 181 - "accessibility-sources.ts"
Cohesion: 0.13
Nodes (32): defaultPickupStatus(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+24 more)

### Community 182 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.33
Nodes (4): assertToken(), DeploymentFence, DeploymentFenceGateContext, DeploymentFenceRouteContext

### Community 184 - "read-only-stop.ts"
Cohesion: 0.10
Nodes (33): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, readOnlyFailure(), readOnlyStop(), Run, stoppedReadFailure() (+25 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "draft-provenance.ts"
Cohesion: 0.29
Nodes (13): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+5 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (29): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+21 more)

### Community 188 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 191 - "session-coverage.ts"
Cohesion: 0.52
Nodes (6): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained()

### Community 192 - "pr-body.ts"
Cohesion: 0.29
Nodes (11): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), commitlintRejection(), developerPRContent(), Execute, officePRContent(), parseDeveloperPR() (+3 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-workspace.ts"
Cohesion: 0.11
Nodes (25): KeychainKeySource, Execute, githubIdentity(), discoveryAuthors(), assertPushCredential(), Execute, assertBoundPushDestination(), digest() (+17 more)

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - ".now"
Cohesion: 0.18
Nodes (6): Clock, checkpointMeasurement(), HEARTBEAT_GAP_MS, HEARTBEAT_MS, startMeasurement(), WorkOutcome

### Community 197 - "currentOutbox"
Cohesion: 0.32
Nodes (9): currentOutbox(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, bindVendorReadbackOwner(), check(), vendorConversationClaim(), message() (+1 more)

### Community 198 - "park-unadmitted-metadata.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 199 - "call-ledger.ts"
Cohesion: 0.26
Nodes (9): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+1 more)

### Community 200 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 201 - "pre-push-boundary.ts"
Cohesion: 0.29
Nodes (10): Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity, retirementBoundary() (+2 more)

### Community 202 - "session-inventory-worker.ts"
Cohesion: 0.28
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 203 - "TicketJob"
Cohesion: 0.03
Nodes (160): BasePreflightBoardRetry, writerRestartInstruction(), scratchInstructions(), assertDeliveryMayMutate(), harnessDelivers(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE (+152 more)

### Community 204 - "goal-reporting.ts"
Cohesion: 0.36
Nodes (9): answersGoalEvidenceRequest(), acceptedGoalReport(), GOAL_REPORT_GUIDANCE, GoalReport, GoalReportSchema, isCompletedPMAnswerTo(), permitsGoalEvidenceReturn(), queueCompletedGoalEvidenceReport() (+1 more)

### Community 205 - "process.ts"
Cohesion: 0.05
Nodes (60): credentialOptions(), PULL, OFFICE_REPOSITORY, readGitHub(), completed(), intent, pending(), PublishedPR (+52 more)

### Community 206 - "lesson-issue-ready.ts"
Cohesion: 0.40
Nodes (8): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "OfficeProject"
Cohesion: 0.09
Nodes (22): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, ITSpecialist, ownAzureCheck() (+14 more)

### Community 216 - "quota/reconcile.ts"
Cohesion: 0.32
Nodes (11): quotaEffects(), readQuotaEffects(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+3 more)

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 219 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 220 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 221 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 222 - "qa-case/selection.ts"
Cohesion: 0.33
Nodes (5): laneRefusal, commit, evidence, selection, sha

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `delivery-retry.ts`, `digest`, `redactEvidence`, `holdReason`, `record-trigger.ts`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `artifact`, `recovery-cases.ts`, `backlog-promotion.ts`, `decide-review.ts`, `source-comparison-packet.ts`, `repair-activation.ts`, `knowledge/routes.ts`, `incidents/routes.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `writer-admission.ts`, `indeterminate`, `github/issue-publication.ts`, `jira-azure/issue-publication.ts`, `shared.ts`, `admit-improvement.ts`, `coordination.ts`, `.emit`, `jira-stage.ts`, `observed.ts`, `activeEffectId`, `incidents.ts`, `ref_node_sqlite`, `agents.ts`, `ticket-stage-runner.ts`, `sanitize`, `requireProof`, `enrollment-gate.ts`, `pilot-delivery.ts`, `scheduled-work.ts`, `index.ts`, `original-git.ts`, `lesson-selection.ts`, `classify-marked-commits.ts`, `deploy.ts`, `project-policy.ts`, `readRepo`, `trial-pr-edit.ts`, `worker-runtime.ts`, `OfficeScene.tsx`, `run.ts`, `owned-artifact.ts`, `features/workflow.ts`, `offices.ts`, `command.ts`, `hours-history.ts`, `delivery-repairs.ts`, `trial-proof.ts`, `deploy-command.ts`, `marker-correction.ts`, `project-bindings.ts`, `judge-resumes.ts`, `ref_zod`, `cms-handoff/capture.ts`, `.save`, `pre-tool-vendor-readback.ts`, `MaintenanceRun`, `ServiceHealthPanel.tsx`, `coordination-pump.ts`, `scheduler.ts`, `.transaction`, `.activeClaims`, `source-review-evidence.ts`, `jira-reads.ts`, `weekly-rollup.ts`, `ticket-evidence.ts`, `knowledge.ts`, `github.ts`, `investigation/wake.ts`, `sign-in-unpark.ts`, `features/commands.ts`, `effect.ts`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `features/publication.ts`, `project-graphql.ts`, `session-bridge.ts`, `write-boundary.ts`, `http/commands.ts`, `provider-observation.ts`, `assignment-poll.ts`, `GitHubOperations`, `verify-retirement.ts`, `readBoundedNoFollowSync`, `failed-native-archive.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `investigations/ledger.ts`, `recover-it-handoff.ts`, `workKey`, `supersedingDelivery`, `release-marker-stop.ts`, `Ticket`, `accept-stage-result.ts`, `time-readback.ts`, `advance-recovery.ts`, `.getEffect`, `state-parts.ts`, `control-store.ts`, `covered-alert/observe.ts`, `CommandFailure`, `request.ts`, `blocker-followups.ts`, `readiness/failed-check-diagnosis.ts`, `poll-timings.ts`, `plan-handoff.ts`, `unsent-time.ts`, `conversations/conversations.ts`, `publish-pr.ts`, `daily-cto.ts`, `dependabot-tracker-timeline.ts`, `restart-writer.ts`, `accessibility-sources.ts`, `read-only-stop.ts`, `draft-provenance.ts`, `cost-ledger.ts`, `pr-body.ts`, `candidate-workspace.ts`, `.now`, `currentOutbox`, `recover-read-only.ts`, `TicketJob`, `goal-reporting.ts`, `process.ts`, `lesson-issue-ready.ts`, `quota/reconcile.ts`, `qa-case/selection.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `workflow-log/capture.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09302325581395349 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `delivery-retry.ts`, `Store`, `holdReason`, `deploy-plan.ts`, `artifact`, `knowledge/routes.ts`, `incidents/routes.ts`, `github/issue-publication.ts`, `jira-azure/issue-publication.ts`, `admit-improvement.ts`, `coordination.ts`, `observed.ts`, `agents.ts`, `ticket-stage-runner.ts`, `service-health.ts`, `sanitize`, `requireProof`, `source-scan-archive.ts`, `index.ts`, `original-git.ts`, `repair-session.ts`, `deploy.ts`, `project-policy.ts`, `worker-runtime.ts`, `features/workflow.ts`, `hours-history.ts`, `delivery-repairs.ts`, `trial-proof.ts`, `deploy-command.ts`, `marker-correction.ts`, `project-bindings.ts`, `ref_zod`, `cms-handoff/capture.ts`, `.save`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `MaintenanceRun`, `coordination-pump.ts`, `.activeClaims`, `source-review-evidence.ts`, `weekly-rollup.ts`, `ticket-evidence.ts`, `github.ts`, `investigation/wake.ts`, `features/commands.ts`, `effect.ts`, `jira-time.ts`, `engine.ts`, `features/publication.ts`, `project-graphql.ts`, `session-bridge.ts`, `write-boundary.ts`, `http/commands.ts`, `provider-observation.ts`, `assignment-poll.ts`, `GitHubOperations`, `verify-retirement.ts`, `failed-native-archive.ts`, `maintenance/maintenance.ts`, `workKey`, `Ticket`, `accept-stage-result.ts`, `time-readback.ts`, `CommandFailure`, `request.ts`, `poll-timings.ts`, `plan-handoff.ts`, `publish-pr.ts`, `repair-session-receipt.ts`, `restart-writer.ts`, `accessibility-sources.ts`, `cost-ledger.ts`, `pr-body.ts`, `candidate-workspace.ts`, `TicketJob`, `lesson-issue-ready.ts`, `OfficeProject`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Role` be split into smaller, more focused modules?**
  _Cohesion score 0.11980676328502415 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `officeTime` to `GitHubOperations`, `delivery-retry.ts`, `Store`, `index.tsx`, `artifact`, `App.tsx`, `decide-review.ts`, `MapView.tsx`, `.getEffect`, `coordination.ts`, `.emit`, `request.ts`, `daily-cto.ts`, `team-conversation-pump.ts`, `AssignmentKnowledge.tsx`, `restart-writer.ts`, `TelemetryPanel.tsx`, `cost-ledger.ts`, `deploy.ts`, `judge-resumes.ts`, `ServiceHealthPanel.tsx`, `coordination-pump.ts`, `investigation/wake.ts`, `effect.ts`, `ControlStore`, `assignment-poll.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `delivery-retry.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06965871902758299 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.058124376964956675 - nodes in this community are weakly interconnected._