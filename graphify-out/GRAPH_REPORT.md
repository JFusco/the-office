# Graph Report - the-office  (2026-12-15)

## Corpus Check
- 1982 files · ~902,659 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 11079 nodes · 52086 edges · 226 communities (216 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1580 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5b1eb40f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- inspect.ts
- PeoplePanel.tsx
- project-holds.ts
- officeTime
- compare-handoffs.ts
- metadata-admission.ts
- redact-evidence.ts
- workKey
- index.tsx
- run-retrospective.ts
- vendor-review-readback.ts
- delivery-retry.ts
- deploy-plan.ts
- ref_node_path
- App.tsx
- incidents.ts
- team-conversation-pump.ts
- github.ts
- decide-review.ts
- source-comparison-packet.ts
- constellation-runtime.ts
- office-authors.ts
- sanitize
- incidents/routes.ts
- linked-pickup.ts
- observe-github-merges.ts
- writer-admission.ts
- indeterminate
- github/issue-publication.ts
- admit-improvement.ts
- ITDeskBlockers.tsx
- file-lesson-issue.ts
- read-inventory.ts
- deploy.ts
- resume-arrivals.ts
- knowledge.ts
- observed.ts
- evidence-text.ts
- check-incidents.ts
- ref_node_sqlite
- worker-runtime.ts
- ticket-stage-runner.ts
- Ticket
- service-health.ts
- initiative.ts
- stopped-record.ts
- credential-spans.ts
- requireProof
- local-config.ts
- MapView.tsx
- tracking-issue.ts
- enrollment-gate.ts
- source-scan-archive.ts
- useLiveTiming.ts
- scheduled-features.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- api-routes.ts
- stage-result-schema.ts
- lesson-selection.ts
- history-budget.ts
- repair-session.ts
- controller-runtime.ts
- cms-handoff/ledger.ts
- activeEffectId
- trial-pr-edit.ts
- it-specialist.ts
- OfficeScene.tsx
- index.ts
- run-accounting.ts
- features/workflow.ts
- Offices
- command.ts
- hours-correction.ts
- blocker-followups.ts
- security.ts
- repair-activation.ts
- installation-token.ts
- follow-deploy.ts
- refresh-issue-state.cjs
- marker-correction.ts
- project-bindings.ts
- quota-writer-attribution.ts
- judge-resumes.ts
- display-check.ts
- cms-handoff/capture.ts
- .getEffect
- pre-tool-vendor-readback.ts
- call-scope.ts
- MaintenanceRun
- readRepo
- coordination.ts
- scheduler.ts
- .transaction
- continue-ownership-read.ts
- source-review-evidence.ts
- sign-in-unpark.ts
- request.ts
- snapshot-stores.ts
- QuestionStepper.tsx
- ref_node_crypto
- worker-result.ts
- pr-observation-graphql.ts
- investigation/wake.ts
- observe-metadata-patch.ts
- jira-to-do.ts
- timed-statements.ts
- verifyRepairCandidate
- time-scope.ts
- jira-time.ts
- common.cjs
- routing.cjs
- engine.ts
- SyncStatus.tsx
- move-aside.ts
- codex.ts
- audit-plan-candidates.cjs
- recovery-read-scope.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- daily-cto.ts
- write-boundary.ts
- .emit
- publish-refresh.cjs
- provider-observation.ts
- features.ts
- assignment-poll.ts
- audit.ts
- process.ts
- covered-alert/observe.ts
- owned-artifact.ts
- pnpm-age-violation.ts
- release-marker-policy.ts
- follow-production.ts
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- bot-redo/reconcile.ts
- archive-plan.cjs
- investigations/ledger.ts
- source-review-boundary.ts
- telemetry.ts
- recover-it-handoff.ts
- intent.ts
- outbox.ts
- preferences-store.ts
- live-reach.ts
- authorization.ts
- transition-readback.ts
- github-delivery.ts
- time-readback.ts
- session-scope.ts
- repoRoot
- session-scope.ts
- recorded-gh-command.ts
- work.ts
- notifications.ts
- state-parts.ts
- supersedingDelivery
- validate_wiki_pr_body.cjs
- HistoryRefusal
- refusal.ts
- bot-redo/ledger.ts
- ref_zod
- reconcile-merges.cjs
- ref_node_os
- readiness/failed-check-diagnosis.ts
- poll-timings.ts
- discovery-recovery.ts
- on-merge-sync.cjs
- spawn-command.ts
- telemetry/report.ts
- agents.ts
- scoped-reads.ts
- local-history.ts
- vendor-issue-operator.ts
- original-evidence.ts
- repair-session-receipt.ts
- shared.ts
- accessibility-sources.ts
- transport.ts
- DeploymentFence
- landed-fix.ts
- validate_pr_body.cjs
- failed-check-execution.ts
- cost-ledger.ts
- publisher-wait.ts
- claude-session-inventory.ts
- session-snapshot-cleanup.ts
- wiki-check.ts
- record-quota-writer-settings.ts
- serve-graph.cjs
- candidate-workspace.ts
- restoreInPlace
- continueAccessOnlyPlan
- unsent-time.ts
- recover-read-only.ts
- dependabot-tracker-timeline.ts
- lesson-digest.ts
- record-push.ts
- lesson-issue-ready.ts
- GitHubDelivery
- server/cli.ts
- repair-tip.ts
- OfficeConfigView.tsx
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- http/context.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- conflict-refresh-budget.ts
- excerpts.ts
- history-archive.ts
- schema-refusal.ts
- incident-command.ts
- SessionBridge
- unit-test-scope.mjs
- install-service.mjs
- Boundary
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 776 edges
2. `TicketJob` - 428 edges
3. `digest()` - 351 edges
4. `command()` - 239 edges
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

## Communities (226 total, 10 thin omitted)

### Community 0 - "inspect.ts"
Cohesion: 0.14
Nodes (18): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+10 more)

### Community 1 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (37): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+29 more)

### Community 2 - "project-holds.ts"
Cohesion: 0.05
Nodes (98): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+90 more)

### Community 3 - "officeTime"
Cohesion: 0.05
Nodes (150): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+142 more)

### Community 4 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 5 - "metadata-admission.ts"
Cohesion: 0.04
Nodes (137): AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), verifiedSuccessorForCloseout(), retryRead(), runHarnessStage(), harnessStageResult() (+129 more)

### Community 6 - "redact-evidence.ts"
Cohesion: 0.15
Nodes (15): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+7 more)

### Community 7 - "workKey"
Cohesion: 0.06
Nodes (76): hasOrdinaryLaneWrite(), actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, ClaimStore, originalClaimIds() (+68 more)

### Community 8 - "index.tsx"
Cohesion: 0.04
Nodes (111): checkpointWorkHistory(), runStatusLabels, lessonDecisionState(), outboxStop(), groups, ctoInputFailure(), OutboxCTOInput(), recover() (+103 more)

### Community 9 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (122): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), DemandSection (+114 more)

### Community 10 - "vendor-review-readback.ts"
Cohesion: 0.11
Nodes (30): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, OFFICE_FIX_PROMPT, OfficeFixResult (+22 more)

### Community 11 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+44 more)

### Community 12 - "deploy-plan.ts"
Cohesion: 0.20
Nodes (20): operationPaths(), planDeployment(), createDeployToken(), publishDurable(), writeDurable(), prepareTargetPlist(), stable(), Execute (+12 more)

### Community 13 - "ref_node_path"
Cohesion: 0.02
Nodes (288): protectIgnoredFiles(), resumeParked(), closeoutReceipt(), quotaProposal(), readRejection(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim() (+280 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (66): activity, modes, TeamSettings(), TrialSummary(), keyOf(), LessonReviewProvider(), finish(), start() (+58 more)

### Community 15 - "incidents.ts"
Cohesion: 0.07
Nodes (51): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, clip(), clipLapse(), evidencePacket() (+43 more)

### Community 16 - "team-conversation-pump.ts"
Cohesion: 0.11
Nodes (35): assertConversationReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+27 more)

### Community 17 - "github.ts"
Cohesion: 0.09
Nodes (29): GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE, isTimestamp() (+21 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (101): writerOutbox(), jiraQueueProgress(), nextStage(), DailyCTOSummary, deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView (+93 more)

### Community 19 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 20 - "constellation-runtime.ts"
Cohesion: 0.05
Nodes (58): BrainDrawer(), CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point (+50 more)

### Community 21 - "office-authors.ts"
Cohesion: 0.06
Nodes (67): harnessMergeAttempted(), mergeEffects(), ActiveEntry, effectId(), entry(), fail(), KnownProject, only() (+59 more)

### Community 22 - "sanitize"
Cohesion: 0.15
Nodes (28): gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish() (+20 more)

### Community 23 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (72): planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON (+64 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.06
Nodes (88): refreshBacklogPromotionOutbox(), admit(), admitReadyCards(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane(), firstBacklog() (+80 more)

### Community 25 - "observe-github-merges.ts"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 26 - "writer-admission.ts"
Cohesion: 0.13
Nodes (34): cleanupDue(), implementationLane(), BACKLOG_PROMOTION, conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner() (+26 more)

### Community 27 - "indeterminate"
Cohesion: 0.08
Nodes (59): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), fetchMissingTips() (+51 more)

### Community 28 - "github/issue-publication.ts"
Cohesion: 0.06
Nodes (35): FeaturePublisher, PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number() (+27 more)

### Community 29 - "admit-improvement.ts"
Cohesion: 0.15
Nodes (27): checkEmployeeTarget(), initiativePolicy, permitted(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor() (+19 more)

### Community 30 - "ITDeskBlockers.tsx"
Cohesion: 0.17
Nodes (19): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), itAgent(), itDiagnostics(), itFollowUpView() (+11 more)

### Community 31 - "file-lesson-issue.ts"
Cohesion: 0.13
Nodes (36): writerRefused(), writerSuccessor(), proposalIssue(), fileLessonIssue(), find(), fresh(), verify(), verifyIdentity() (+28 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (55): INVENTORY_FILE, writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document, evidence (+47 more)

### Community 33 - "deploy.ts"
Cohesion: 0.09
Nodes (47): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, abandon(), advance(), DeployContext, DeployTimings (+39 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (77): currentOutbox(), releaseFunds(), ReleasedBy, writerReleaseEvidence(), canonical(), assessResumes(), Standing, CheckpointEligibility (+69 more)

### Community 35 - "knowledge.ts"
Cohesion: 0.05
Nodes (62): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+54 more)

### Community 36 - "observed.ts"
Cohesion: 0.05
Nodes (93): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), chatRecords(), confirmedBy() (+85 more)

### Community 37 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 38 - "check-incidents.ts"
Cohesion: 0.12
Nodes (20): ActionFact, ActionFactSchema, harperReviewed(), maintenanceAction(), incident, ledger, ObservedIncident, Owners (+12 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (61): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity() (+53 more)

### Community 40 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (63): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), savedStageCompletion() (+55 more)

### Community 41 - "ticket-stage-runner.ts"
Cohesion: 0.04
Nodes (105): nextAttemptAt(), afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+97 more)

### Community 42 - "Ticket"
Cohesion: 0.05
Nodes (72): heldApproachLevels(), LEVELS, carriedNotRepeated(), applyChangeScope(), levels(), MAX_CHECKS, changeScopeNote(), Scoped (+64 more)

### Community 43 - "service-health.ts"
Cohesion: 0.13
Nodes (21): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), providers, ProviderStatusChecks, summary (+13 more)

### Community 44 - "initiative.ts"
Cohesion: 0.12
Nodes (37): directions, meetingBrief(), changeTeam(), id, patch, revision, text, contradictedAssignments() (+29 more)

### Community 45 - "stopped-record.ts"
Cohesion: 0.05
Nodes (82): deliveryRetryDecisions(), WriterEvidence, ActionStores, currentContract(), Finding, finding(), readback, Source (+74 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (68): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+60 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (79): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, WriteCredential, OPERATOR_LOGIN (+71 more)

### Community 48 - "local-config.ts"
Cohesion: 0.09
Nodes (42): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, azureSchema, deploymentSchema, jiraSchema (+34 more)

### Community 49 - "MapView.tsx"
Cohesion: 0.06
Nodes (64): guidanceExcerpt(), KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown (+56 more)

### Community 50 - "tracking-issue.ts"
Cohesion: 0.07
Nodes (56): readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+48 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.11
Nodes (66): admissionBlocker(), automaticPickupStatus(), promotionWait(), createFeature(), approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate() (+58 more)

### Community 52 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (20): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+12 more)

### Community 53 - "useLiveTiming.ts"
Cohesion: 0.18
Nodes (17): args, build, buildDisplay, confirmed, AzureBuild, lastWall, sample(), subscribe() (+9 more)

### Community 54 - "scheduled-features.ts"
Cohesion: 0.19
Nodes (23): intakeControls(), compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet(), featureById(), currentApproval(), featureGate() (+15 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (45): dueSlackReread(), rereadUncertainSlack(), runningRevision(), deliverySlot(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Ownership, ownershipContext (+37 more)

### Community 57 - "api-routes.ts"
Cohesion: 0.12
Nodes (30): followupAction(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), RequestContext, officeConfigRoute(), officeConfigSummary() (+22 more)

### Community 58 - "stage-result-schema.ts"
Cohesion: 0.08
Nodes (26): ApproachSchema, declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, CurrentOfficeQAReportSchema, LegacyOfficeQAReportSchema, OfficeQAReportSchema, text (+18 more)

### Community 59 - "lesson-selection.ts"
Cohesion: 0.10
Nodes (42): INSTALLED, installedLesson(), lessonRank(), priority(), normal(), words(), appliesAtStage(), appliesToProject() (+34 more)

### Community 60 - "history-budget.ts"
Cohesion: 0.19
Nodes (9): boundedOutput(), HistoryBudget, HistoryLimits, historyLimits, MiB, closure(), comment(), ClassifyInput (+1 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.11
Nodes (39): reviewTask(), repairPairReady(), exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification (+31 more)

### Community 62 - "controller-runtime.ts"
Cohesion: 0.07
Nodes (53): project, [projectId, jobId, ...extra], projectData(), StoreDatabase, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+45 more)

### Community 63 - "cms-handoff/ledger.ts"
Cohesion: 0.08
Nodes (42): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+34 more)

### Community 64 - "activeEffectId"
Cohesion: 0.03
Nodes (205): resumeBasePreflightBoard(), NOT_AT_TARGET, recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard() (+197 more)

### Community 65 - "trial-pr-edit.ts"
Cohesion: 0.06
Nodes (88): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+80 more)

### Community 66 - "it-specialist.ts"
Cohesion: 0.18
Nodes (16): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), heldFor(), ITContext, recoveryHeld(), recoveryWait() (+8 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (61): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+53 more)

### Community 68 - "index.ts"
Cohesion: 0.09
Nodes (22): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+14 more)

### Community 69 - "run-accounting.ts"
Cohesion: 0.14
Nodes (23): BoundedRead, backfillClaudeCost(), CompletionReader, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), codexAccounting() (+15 more)

### Community 70 - "features/workflow.ts"
Cohesion: 0.07
Nodes (54): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+46 more)

### Community 71 - "Offices"
Cohesion: 0.09
Nodes (10): connectInitiative(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, InFlightOperations, recoveryReadProject() (+2 more)

### Community 72 - "command.ts"
Cohesion: 0.08
Nodes (43): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+35 more)

### Community 73 - "hours-correction.ts"
Cohesion: 0.13
Nodes (32): ticketNumber(), approval, binding, commit, entry, hash, HoursReport, hoursReports (+24 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), vendorReadbackConversationHistory(), readBackConversations() (+46 more)

### Community 75 - "security.ts"
Cohesion: 0.15
Nodes (13): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+5 more)

### Community 76 - "repair-activation.ts"
Cohesion: 0.07
Nodes (79): GitHubAppConfig, keychainKeySource(), bindCheckpointPublisher(), checkpointPublisher(), checkpointRoutes, owners, bindGitHubIdentity(), bound (+71 more)

### Community 77 - "installation-token.ts"
Cohesion: 0.13
Nodes (17): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+9 more)

### Community 78 - "follow-deploy.ts"
Cohesion: 0.07
Nodes (58): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), binding(), buildRunner(), deployFollow(), Input (+50 more)

### Community 79 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 80 - "marker-correction.ts"
Cohesion: 0.06
Nodes (80): readQuotaCandidate(), Classification, readSuffix(), correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts() (+72 more)

### Community 81 - "project-bindings.ts"
Cohesion: 0.08
Nodes (40): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, AzureMonitor, buildUrl() (+32 more)

### Community 82 - "quota-writer-attribution.ts"
Cohesion: 0.16
Nodes (16): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+8 more)

### Community 83 - "judge-resumes.ts"
Cohesion: 0.07
Nodes (43): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+35 more)

### Community 84 - "display-check.ts"
Cohesion: 0.05
Nodes (75): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+67 more)

### Community 85 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 86 - ".getEffect"
Cohesion: 0.06
Nodes (76): settleNotLanded(), settleReceiptlessPromotion(), assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), inPickupOrder(), Intake, IntakeMatch (+68 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.10
Nodes (40): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+32 more)

### Community 88 - "call-scope.ts"
Cohesion: 0.05
Nodes (65): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+57 more)

### Community 89 - "MaintenanceRun"
Cohesion: 0.04
Nodes (82): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, Handoff (+74 more)

### Community 90 - "readRepo"
Cohesion: 0.14
Nodes (29): AlertContext, observeCoveredAlert(), coveredSubjects(), fixedPrewriter(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker() (+21 more)

### Community 91 - "coordination.ts"
Cohesion: 0.05
Nodes (49): Admission, savePickup(), admitQueuedReview(), reviewAdmission(), dependencyCompletionKey(), issueKey(), observePrerequisites(), withGitHubSource() (+41 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.06
Nodes (32): Clock, EASTERN, easternDayFormatter, easternPartsFormatter, systemClock, PROJECT_LOCAL, fifo(), ScheduledWork (+24 more)

### Community 93 - ".transaction"
Cohesion: 0.10
Nodes (39): ConversationRetry, reconcileConversation(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+31 more)

### Community 94 - "continue-ownership-read.ts"
Cohesion: 0.16
Nodes (20): continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision, ownershipReadGate(), ownershipReadState() (+12 more)

### Community 95 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (74): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), readRetainedSource() (+66 more)

### Community 96 - "sign-in-unpark.ts"
Cohesion: 0.07
Nodes (50): plainWords(), tidy(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+42 more)

### Community 97 - "request.ts"
Cohesion: 0.15
Nodes (25): assertAutomationAuthority(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload, checkboxArgs(), checkedBox(), renovateControl() (+17 more)

### Community 98 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 99 - "QuestionStepper.tsx"
Cohesion: 0.20
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+10 more)

### Community 100 - "ref_node_crypto"
Cohesion: 0.10
Nodes (35): packedConsumerPnpmRepair(), sha256(), assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence() (+27 more)

### Community 101 - "worker-result.ts"
Cohesion: 0.04
Nodes (84): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, assignmentQuery(), common, problems, products (+76 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (56): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+48 more)

### Community 103 - "investigation/wake.ts"
Cohesion: 0.08
Nodes (46): NO_RECORD, recoveryRecord(), referInvestigation(), withoutProviderOccurrence(), accountHeld(), workerPolicy, investigationOwner, investigationStage (+38 more)

### Community 104 - "observe-metadata-patch.ts"
Cohesion: 0.19
Nodes (18): botEditor(), comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), PatchRead (+10 more)

### Community 105 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (17): deliveryIntakeBlocker(), HISTORICAL_ASSIGNEE, enumerateIntakeList(), applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows() (+9 more)

### Community 106 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 107 - "verifyRepairCandidate"
Cohesion: 0.07
Nodes (51): Execute, installDependencies(), major(), removeAdoptedClone(), HarnessControl, withHarnessWork(), Check, harnessChecks() (+43 more)

### Community 108 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.11
Nodes (39): twgProfile(), health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects() (+31 more)

### Community 110 - "common.cjs"
Cohesion: 0.15
Nodes (26): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+18 more)

### Community 111 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, { spawnSync }, digest(), frontmatterProblems(), adjacency(), edgeCost() (+21 more)

### Community 112 - "engine.ts"
Cohesion: 0.06
Nodes (10): FeatureReviewRunner, FeatureWorkflow, noQuotaHold, ResumeProject, enableNightly(), drainMaintenance(), reconcileMaintenance(), requestMaintenance() (+2 more)

### Community 113 - "SyncStatus.tsx"
Cohesion: 0.22
Nodes (15): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+7 more)

### Community 114 - "move-aside.ts"
Cohesion: 0.28
Nodes (15): interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal() (+7 more)

### Community 115 - "codex.ts"
Cohesion: 0.53
Nodes (5): ModelRoute, codexArguments(), codexDiscussionArguments(), codexRepairArguments(), invocation()

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), CallCounts, gitHubSourcePinned(), PollOutcome (+37 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.10
Nodes (30): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+22 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.07
Nodes (35): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+27 more)

### Community 122 - "write-boundary.ts"
Cohesion: 0.07
Nodes (41): Write, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), GitHubIdentityRuntime, appToken() (+33 more)

### Community 123 - ".emit"
Cohesion: 0.10
Nodes (38): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), recoverCTOInput(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement() (+30 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.08
Nodes (31): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision(), detailHtml(), { readFileSync, writeFileSync } (+23 more)

### Community 125 - "provider-observation.ts"
Cohesion: 0.13
Nodes (25): az(), correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api (+17 more)

### Community 126 - "features.ts"
Cohesion: 0.09
Nodes (42): commandFeature(), reviewQuestions(), assertEnrollable(), automaticIntakeWait(), assertQuestionVisibility(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions() (+34 more)

### Community 127 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (37): retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), SettleInputs, settleStoppedReviews() (+29 more)

### Community 128 - "audit.ts"
Cohesion: 0.08
Nodes (45): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+37 more)

### Community 129 - "process.ts"
Cohesion: 0.07
Nodes (23): GitHubFeaturePublisher, JiraFeaturePublisher, GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner(), assertionReport() (+15 more)

### Community 130 - "covered-alert/observe.ts"
Cohesion: 0.15
Nodes (27): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), matchesCoveredCloseIntent(), coveredIssueReadback(), observeOriginal() (+19 more)

### Community 131 - "owned-artifact.ts"
Cohesion: 0.12
Nodes (24): DISPLAY_INPUT, Loaded, parseUniqueJson(), readDisplay(), selectedDisplay(), stat(), installedPins(), SubjectFixSchema (+16 more)

### Community 132 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 133 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 134 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.17
Nodes (18): Bound, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone() (+10 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (42): qualify(), maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+34 more)

### Community 139 - "bot-redo/reconcile.ts"
Cohesion: 0.27
Nodes (16): retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo(), executorActive(), observeRedos(), OVERDUE, readBackRequests() (+8 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.11
Nodes (33): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+25 more)

### Community 141 - "investigations/ledger.ts"
Cohesion: 0.13
Nodes (26): failureOutranks(), acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), concernsInvestigation(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+18 more)

### Community 142 - "source-review-boundary.ts"
Cohesion: 0.11
Nodes (30): changed, eligibleSourceStop(), recoverSourceScan(), Result, sourceScanBusy(), timeout, waiting, sourceGap (+22 more)

### Community 143 - "telemetry.ts"
Cohesion: 0.09
Nodes (28): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+20 more)

### Community 144 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 145 - "intent.ts"
Cohesion: 0.16
Nodes (13): savedImplementation(), sha(), sourceFiles(), ContinuationIO, nativeIO, ImplementationDecision, OwnershipRead, assertCandidateIdle() (+5 more)

### Community 146 - "outbox.ts"
Cohesion: 0.06
Nodes (47): capabilityBlockedReviews(), latestReviews(), ctoInputIdentityMatches(), ctoInputRecovered(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS (+39 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.12
Nodes (12): preferencesRoute(), PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState (+4 more)

### Community 148 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 149 - "authorization.ts"
Cohesion: 0.31
Nodes (13): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), narrowScope(), advanceProposal(), mergedCandidate(), assessed() (+5 more)

### Community 150 - "transition-readback.ts"
Cohesion: 0.15
Nodes (24): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), CommentPage, commentReadback() (+16 more)

### Community 151 - "github-delivery.ts"
Cohesion: 0.03
Nodes (231): BasePreflightBoardRetry, currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), writerRestartInstruction(), scratchInstructions(), findingsBlock() (+223 more)

### Community 152 - "time-readback.ts"
Cohesion: 0.12
Nodes (23): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+15 more)

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "repoRoot"
Cohesion: 0.17
Nodes (13): repoRoot(), main(), path, { spawnSync }, createServer(), fs, http, listen() (+5 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.20
Nodes (15): claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues() (+7 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (24): fs, main(), parse(), path, atomicWrite(), remoteSlug(), walk(), association() (+16 more)

### Community 157 - "work.ts"
Cohesion: 0.06
Nodes (56): retryableMarkerStop(), PlanningOwner, effectiveCause(), REPLACED, repairWaitFor(), BLOCKED_CAUSES, blockedCauses(), NONE (+48 more)

### Community 158 - "notifications.ts"
Cohesion: 0.06
Nodes (39): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+31 more)

### Community 159 - "state-parts.ts"
Cohesion: 0.19
Nodes (9): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+1 more)

### Community 160 - "supersedingDelivery"
Cohesion: 0.29
Nodes (9): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+1 more)

### Community 161 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 162 - "HistoryRefusal"
Cohesion: 0.15
Nodes (27): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget() (+19 more)

### Community 163 - "refusal.ts"
Cohesion: 0.12
Nodes (13): accountKey(), currentSubscription(), Subscription, QuotaAssignment, QuotaObservations, attachments, classifyRefusal(), confirmedRefusal() (+5 more)

### Community 164 - "bot-redo/ledger.ts"
Cohesion: 0.21
Nodes (22): MISSING_NATIVE_LINK, observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), belongsTo(), botOf() (+14 more)

### Community 165 - "ref_zod"
Cohesion: 0.04
Nodes (125): actionFacts(), displayBinding(), displayBySubject(), displayFailure(), displayIncident(), displaySpec(), isDisplayRecovery(), displayEnabled() (+117 more)

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 167 - "ref_node_os"
Cohesion: 0.19
Nodes (9): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree(), Fetch, NpmPublication (+1 more)

### Community 168 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.15
Nodes (24): observeFailedMergeChecks(), commitStatusFailed(), completedCheckFailed(), CurrentChecksFailed, safeName(), selectedFailureSummary(), Selection, describe() (+16 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "discovery-recovery.ts"
Cohesion: 0.31
Nodes (8): Assessment, diagnosticProof(), discoveryRecoveryCandidate(), ownedArtifact(), Ownership, rawHash(), recoverDiscovery(), scopeNote()

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.20
Nodes (22): slugify(), substantive(), fieldSpan(), keyPattern(), list(), parseListLiteral(), scalar(), splitFrontmatter() (+14 more)

### Community 172 - "spawn-command.ts"
Cohesion: 0.14
Nodes (21): observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno, errno() (+13 more)

### Community 173 - "telemetry/report.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 174 - "agents.ts"
Cohesion: 0.04
Nodes (77): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+69 more)

### Community 175 - "scoped-reads.ts"
Cohesion: 0.22
Nodes (10): PIN_COURIER_PR_QUERY, CLOSING_LINK_QUERY, SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome, ScopedReadReport, failure() (+2 more)

### Community 176 - "local-history.ts"
Cohesion: 0.12
Nodes (22): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+14 more)

### Community 177 - "vendor-issue-operator.ts"
Cohesion: 0.26
Nodes (13): hasMarker(), issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode, Reads (+5 more)

### Community 178 - "original-evidence.ts"
Cohesion: 0.27
Nodes (10): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+2 more)

### Community 179 - "repair-session-receipt.ts"
Cohesion: 0.24
Nodes (12): files(), invalid(), priorSessions(), rollouts(), add(), CodexRequest, CodexTokens, FIELDS (+4 more)

### Community 180 - "shared.ts"
Cohesion: 0.03
Nodes (179): quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts(), readWriterReceipts() (+171 more)

### Community 181 - "accessibility-sources.ts"
Cohesion: 0.15
Nodes (28): ensurePickupCard(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), closingPull(), Finding, findingFields (+20 more)

### Community 182 - "transport.ts"
Cohesion: 0.11
Nodes (25): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, WorkflowAuditTransport, captureWorkflowLog(), writerGap() (+17 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.25
Nodes (6): assertToken(), DeploymentFence, deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand()

### Community 184 - "landed-fix.ts"
Cohesion: 0.32
Nodes (8): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion()

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "failed-check-execution.ts"
Cohesion: 0.29
Nodes (11): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, bindFailedCheck() (+3 more)

### Community 187 - "cost-ledger.ts"
Cohesion: 0.13
Nodes (29): costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit, publishCost() (+21 more)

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

### Community 192 - "record-quota-writer-settings.ts"
Cohesion: 0.27
Nodes (5): comparable(), EvidenceOutcome, recordRunEvidence(), recordQuotaWriterSettings(), RunAccounting

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "candidate-workspace.ts"
Cohesion: 0.14
Nodes (20): KeychainKeySource, Execute, assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file() (+12 more)

### Community 195 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 196 - "continueAccessOnlyPlan"
Cohesion: 0.48
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 197 - "unsent-time.ts"
Cohesion: 0.29
Nodes (10): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), dueUnsent(), releaseUnsent(), UNSENT_RETRY_MAX_MS, UNSENT_RETRY_MS (+2 more)

### Community 198 - "recover-read-only.ts"
Cohesion: 0.38
Nodes (10): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+2 more)

### Community 199 - "dependabot-tracker-timeline.ts"
Cohesion: 0.29
Nodes (9): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), projectAutomationActor() (+1 more)

### Community 200 - "lesson-digest.ts"
Cohesion: 0.27
Nodes (9): knowledgeOutbox(), DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST, LessonDecision, PARTS (+1 more)

### Community 201 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 202 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 203 - "GitHubDelivery"
Cohesion: 0.03
Nodes (110): publishedClosingIssues(), resumeProviderReviews(), dispatchLeadAssessment(), unadmitted(), GitHubDelivery, mergedByOwner(), observe(), mergedByOfficeBot() (+102 more)

### Community 205 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 206 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "http/context.ts"
Cohesion: 0.21
Nodes (7): ServiceContext, OfficeConfigInputs, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 216 - "conflict-refresh-budget.ts"
Cohesion: 0.36
Nodes (8): namedRepairIds(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished(), writerStages

### Community 217 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 218 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 219 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 220 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 222 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 223 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `inspect.ts`, `project-holds.ts`, `metadata-admission.ts`, `redact-evidence.ts`, `workKey`, `run-retrospective.ts`, `vendor-review-readback.ts`, `delivery-retry.ts`, `ref_node_path`, `team-conversation-pump.ts`, `github.ts`, `decide-review.ts`, `source-comparison-packet.ts`, `office-authors.ts`, `sanitize`, `incidents/routes.ts`, `linked-pickup.ts`, `observe-github-merges.ts`, `writer-admission.ts`, `indeterminate`, `github/issue-publication.ts`, `admit-improvement.ts`, `ITDeskBlockers.tsx`, `file-lesson-issue.ts`, `resume-arrivals.ts`, `knowledge.ts`, `observed.ts`, `ref_node_sqlite`, `worker-runtime.ts`, `ticket-stage-runner.ts`, `Ticket`, `initiative.ts`, `stopped-record.ts`, `requireProof`, `tracking-issue.ts`, `enrollment-gate.ts`, `scheduled-features.ts`, `scheduled-work.ts`, `api-routes.ts`, `lesson-selection.ts`, `history-budget.ts`, `controller-runtime.ts`, `cms-handoff/ledger.ts`, `activeEffectId`, `trial-pr-edit.ts`, `it-specialist.ts`, `run-accounting.ts`, `features/workflow.ts`, `Offices`, `command.ts`, `hours-correction.ts`, `blocker-followups.ts`, `repair-activation.ts`, `marker-correction.ts`, `project-bindings.ts`, `judge-resumes.ts`, `display-check.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `MaintenanceRun`, `readRepo`, `coordination.ts`, `scheduler.ts`, `.transaction`, `continue-ownership-read.ts`, `source-review-evidence.ts`, `sign-in-unpark.ts`, `request.ts`, `ref_node_crypto`, `worker-result.ts`, `pr-observation-graphql.ts`, `investigation/wake.ts`, `observe-metadata-patch.ts`, `jira-to-do.ts`, `verifyRepairCandidate`, `time-scope.ts`, `jira-time.ts`, `engine.ts`, `session-bridge.ts`, `daily-cto.ts`, `write-boundary.ts`, `.emit`, `provider-observation.ts`, `features.ts`, `assignment-poll.ts`, `process.ts`, `covered-alert/observe.ts`, `follow-production.ts`, `maintenance/maintenance.ts`, `bot-redo/reconcile.ts`, `investigations/ledger.ts`, `source-review-boundary.ts`, `recover-it-handoff.ts`, `intent.ts`, `authorization.ts`, `transition-readback.ts`, `github-delivery.ts`, `time-readback.ts`, `work.ts`, `notifications.ts`, `state-parts.ts`, `supersedingDelivery`, `HistoryRefusal`, `refusal.ts`, `bot-redo/ledger.ts`, `ref_zod`, `readiness/failed-check-diagnosis.ts`, `discovery-recovery.ts`, `agents.ts`, `scoped-reads.ts`, `original-evidence.ts`, `accessibility-sources.ts`, `cost-ledger.ts`, `record-quota-writer-settings.ts`, `candidate-workspace.ts`, `unsent-time.ts`, `recover-read-only.ts`, `dependabot-tracker-timeline.ts`, `record-push.ts`, `lesson-issue-ready.ts`, `GitHubDelivery`, `SessionBridge`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `inspect.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `covered-alert/observe.ts`, `metadata-admission.ts`, `redact-evidence.ts`, `maintenance/maintenance.ts`, `deploy-plan.ts`, `ref_node_path`, `source-review-boundary.ts`, `github.ts`, `authorization.ts`, `transition-readback.ts`, `github-delivery.ts`, `incidents/routes.ts`, `observe-github-merges.ts`, `time-readback.ts`, `indeterminate`, `github/issue-publication.ts`, `admit-improvement.ts`, `notifications.ts`, `file-lesson-issue.ts`, `deploy.ts`, `observed.ts`, `ref_zod`, `ref_node_os`, `worker-runtime.ts`, `ticket-stage-runner.ts`, `Ticket`, `service-health.ts`, `initiative.ts`, `agents.ts`, `requireProof`, `shared.ts`, `accessibility-sources.ts`, `source-scan-archive.ts`, `api-routes.ts`, `cost-ledger.ts`, `repair-session.ts`, `controller-runtime.ts`, `wiki-check.ts`, `activeEffectId`, `cms-handoff/ledger.ts`, `candidate-workspace.ts`, `index.ts`, `features/workflow.ts`, `record-push.ts`, `lesson-issue-ready.ts`, `GitHubDelivery`, `repair-activation.ts`, `repair-tip.ts`, `follow-deploy.ts`, `hours-correction.ts`, `project-bindings.ts`, `display-check.ts`, `cms-handoff/capture.ts`, `.getEffect`, `pre-tool-vendor-readback.ts`, `call-scope.ts`, `MaintenanceRun`, `coordination.ts`, `.transaction`, `continue-ownership-read.ts`, `source-review-evidence.ts`, `SessionBridge`, `request.ts`, `ref_node_crypto`, `worker-result.ts`, `investigation/wake.ts`, `verifyRepairCandidate`, `jira-time.ts`, `engine.ts`, `move-aside.ts`, `session-bridge.ts`, `write-boundary.ts`, `.emit`, `provider-observation.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `PeoplePanel.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11400966183574879 - nodes in this community are weakly interconnected._
- **Why does `officeTime()` connect `officeTime` to `process.ts`, `index.tsx`, `delivery-retry.ts`, `bot-redo/reconcile.ts`, `ref_node_path`, `App.tsx`, `team-conversation-pump.ts`, `github.ts`, `decide-review.ts`, `ITDeskBlockers.tsx`, `deploy.ts`, `evidence-text.ts`, `readiness/failed-check-diagnosis.ts`, `MapView.tsx`, `shared.ts`, `cost-ledger.ts`, `activeEffectId`, `it-specialist.ts`, `judge-resumes.ts`, `coordination.ts`, `daily-cto.ts`, `.emit`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `project-holds.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04613681102362205 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.0474076964346681 - nodes in this community are weakly interconnected._