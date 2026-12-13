# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1878 files · ~851,280 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10509 nodes · 48713 edges · 217 communities (208 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `541fa4bb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- follow-deploy.ts
- worker-runtime.ts
- metadata-admission.ts
- state-parts.ts
- follow-worker.ts
- HistoryRefusal
- coordination.ts
- workKey
- OfficeSnapshot
- write-boundary.ts
- MapView.tsx
- AssignmentKnowledge.tsx
- github-delivery.ts
- resume-after-sign-in.ts
- decide-review.ts
- accept-stage-result.ts
- App.tsx
- outbox.ts
- ref_node_crypto
- resume-control.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- follow-operations.ts
- delivery-retry.ts
- metadata-recheck-cards.ts
- conversations/slack.ts
- conversations/conversations.ts
- features.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- board-preflight.ts
- Engine
- scheduled-work.ts
- activeEffectId
- stopped-record.ts
- provider-observation.ts
- knowledge.ts
- qa/assignment.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- checkedProjectKey
- maintenance/maintenance.ts
- deploy-plan.ts
- ref_zod
- trial-proof.ts
- currentAssignment
- incidents.ts
- own-work.ts
- cost-ledger.ts
- follow-checkpoint.ts
- marker-correction.ts
- restart-writer.ts
- coordination-pump.ts
- Ticket
- jiraBinding
- repair-activation.ts
- EffectIntent
- incidents/routes.ts
- run-retrospective.ts
- quota/assignment.ts
- scheduled-captures.ts
- Role
- retrospective-subject.ts
- blocker-followups.ts
- run-accounting.ts
- time-scope.ts
- officeTime
- .getEffect
- publish-metadata.ts
- hasUncertainEffects
- projects.ts
- app-config.ts
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- readiness/failed-check-diagnosis.ts
- MaintenanceRun
- backup-stores.ts
- recovery-read-scope.ts
- quota-writer-attribution.ts
- requireProof
- review-dependencies.ts
- enrollment-gate.ts
- observe-metadata-patch.ts
- github.ts
- jira-attempts.ts
- index.tsx
- indeterminate
- .save
- common.cjs
- validate-stage.ts
- security.ts
- merge-wiki-sync.cjs
- weekly-rollup.ts
- owned-artifact.ts
- config.ts
- observe-github-merges.ts
- resume-reconciliation.ts
- useLiveTiming.ts
- QuestionStepper.tsx
- ref_node_path
- validate_wiki_pr_body.cjs
- GitHubOperations
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- holdReason
- session-bridge.ts
- features/routes.ts
- routing.cjs
- offices.ts
- source-review-boundary.ts
- Store
- on-merge-sync.cjs
- source-review-evidence.ts
- observed.ts
- original-git.ts
- archive-plan.cjs
- .emit
- lesson-selection.ts
- credential-spans.ts
- record-push.ts
- jira-azure/issue-publication.ts
- projectPolicy
- Execute
- poll-timings.ts
- digest
- session-bridge.ts
- harness-baseline.ts
- follow-production.ts
- failed-native-files.ts
- failed-native-archive.ts
- fact-bounds.ts
- publish-pr.ts
- scheduler.ts
- OfficeProject
- github-readiness.ts
- contract.ts
- session-context-file.ts
- metadata-context.ts
- redactEvidence
- process.ts
- session-scope.ts
- FeatureError
- draft-provenance.ts
- SoundPlayer
- plans.cjs
- vendor-issue-operator.ts
- telemetry/report.ts
- repoRoot
- audit.ts
- RepairAction
- pre-tool-command-inventory.ts
- dates.cjs
- candidate-workspace.ts
- ServiceHealthPanel.tsx
- ref_node_child_process
- pre-tool-vendor-readback.ts
- spawn-command.ts
- source-scan-archive.ts
- recover-metadata-park.ts
- retire-backlogged.ts
- claude-session-inventory.ts
- ticket-evidence.ts
- serve-graph.cjs
- discovery-recovery.ts
- reconcile-merges.cjs
- normalize-question.ts
- repair-routes.ts
- automated-publication.ts
- RecoveryReadEvidence
- release-marker-policy.ts
- admit-improvement.ts
- SessionBridge
- delivery-repairs.ts
- excerpts.ts
- deployment-fence.ts
- unit-test-scope.mjs
- conflict-refresh-budget.ts
- metadata-park-words.ts
- json-layers.ts
- copy.ts
- readBoundedBytesNoFollowSync
- validate_pr_body.cjs
- judge-resumes.ts
- recover-source-scan.ts
- harness-action.ts
- call-scope.ts
- extract-worker.mjs
- source-comparison-packet.ts
- LessonReviewState.tsx
- cms-handoff/selection.ts
- detail-html.cjs
- bare-value.ts
- marker-correction-task.ts
- shared.ts
- repair-session-receipt.ts
- Outbox.tsx
- routing.js
- qa-plan-retry.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- production.ts
- acl_record
- qa-case-attestation.ts
- restoreInPlace
- upstream-window.ts
- continuationWorkerProof
- packed-consumer-pnpm.ts
- reuse-quality.mjs
- schema-refusal.ts
- session-snapshot-cleanup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 722 edges
2. `TicketJob` - 405 edges
3. `digest()` - 315 edges
4. `command()` - 223 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 187 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 156 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `SettleInputs` --references--> `AssignedIssue`  [EXTRACTED]
  server/delivery/intake/settle-stopped-reviews.ts → src/shared.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts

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

## Communities (217 total, 9 thin omitted)

### Community 0 - "follow-deploy.ts"
Cohesion: 0.08
Nodes (52): buildRunner(), supportsGeneratedUpdates(), invalid(), pinnedPnpm(), directory(), checkRepairTarget(), health, CONTROLLER_ENTRY (+44 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.09
Nodes (27): candidateWorkspaceEnvironment(), assignmentSubject(), dispatchExposure(), prepareExposure(), EvidenceSelection, clearUnblockBrief(), key(), saveUnblockBrief() (+19 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.10
Nodes (43): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, Binding, Content, matchesAttestedRevision() (+35 more)

### Community 3 - "state-parts.ts"
Cohesion: 0.08
Nodes (28): snapshotText(), redactedText(), checkpointLabel(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries() (+20 more)

### Community 4 - "follow-worker.ts"
Cohesion: 0.07
Nodes (47): approvedDisplayProposal(), DISPLAY_TEST, displayProposalPrompt(), pinned(), accountHeld(), diagnosis, DiagnosisEvidence, evidenceIdentity (+39 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (64): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+56 more)

### Community 6 - "coordination.ts"
Cohesion: 0.05
Nodes (35): reconcileNoticeConfirmations(), savePickup(), dependencyCompletionKey(), completeNativeCheckpoint(), BrainFollowup, queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance() (+27 more)

### Community 7 - "workKey"
Cohesion: 0.07
Nodes (89): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+81 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.05
Nodes (99): jiraQueueProgress(), nextStage(), deliveryRoles, JiraQueueProgress, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart (+91 more)

### Community 9 - "write-boundary.ts"
Cohesion: 0.11
Nodes (31): AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential(), WriteCredential, GitHubIdentityRuntime, appToken() (+23 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.04
Nodes (84): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+76 more)

### Community 11 - "AssignmentKnowledge.tsx"
Cohesion: 0.10
Nodes (28): ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview() (+20 more)

### Community 12 - "github-delivery.ts"
Cohesion: 0.04
Nodes (114): writerRestartInstruction(), originalBoardWrite(), settleOriginalBoard(), OPEN_FINDINGS_STOP, assertDeliveryMayMutate(), harnessDelivers(), legacyRecovery(), BOARD_RULE (+106 more)

### Community 13 - "resume-after-sign-in.ts"
Cohesion: 0.07
Nodes (39): plainWords(), tidy(), devUpdate(), HEADLINE, parksInJira(), readbackDispatchGuidance(), OUTCOME, qaComment() (+31 more)

### Community 14 - "decide-review.ts"
Cohesion: 0.05
Nodes (109): assertRecoveredImplementationApproach(), recordJobApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE, recoveredFindingsGuidance() (+101 more)

### Community 15 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (62): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), withoutReviewAdvisories(), draftNoteIds(), Job, lastBefore() (+54 more)

### Community 16 - "App.tsx"
Cohesion: 0.05
Nodes (67): createConversationDrafts(), BrainDrawer(), App(), BrainWorkspace, CONNECTION, CONNECTION_DOT, dockItemVariants, dockVariants (+59 more)

### Community 17 - "outbox.ts"
Cohesion: 0.06
Nodes (54): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, conversationResolved(), priorConversationResolution(), projectOutbox(), item() (+46 more)

### Community 18 - "ref_node_crypto"
Cohesion: 0.09
Nodes (77): DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume(), forAssignment() (+69 more)

### Community 19 - "resume-control.ts"
Cohesion: 0.26
Nodes (7): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (51): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow (+43 more)

### Community 21 - "work.ts"
Cohesion: 0.10
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.06
Nodes (72): capabilityBlockedReviews(), latestReviews(), currentOutbox(), decidedFor(), deliveryRetryDecisions(), WriterEvidence, followupAction(), boundedEvidence() (+64 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.06
Nodes (59): authorizeRepair(), Check, diagnosisOnly(), hasPublicationRoutes(), manual(), Merge, positive(), Publication (+51 more)

### Community 24 - "delivery-retry.ts"
Cohesion: 0.10
Nodes (51): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable(), RetryStore (+43 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (77): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+69 more)

### Community 26 - "conversations/slack.ts"
Cohesion: 0.07
Nodes (25): ConversationResultSchema, slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision() (+17 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (48): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+40 more)

### Community 28 - "features.ts"
Cohesion: 0.06
Nodes (67): featureItemComplete(), reconcileFeatureCompletion(), digest(), document(), featureRoot(), DiscoverySchema, FeatureCommandSchema, FreshDiscoverySchema (+59 more)

### Community 29 - "service-health.ts"
Cohesion: 0.09
Nodes (27): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, listenerHealth(), providers (+19 more)

### Community 30 - "index.ts"
Cohesion: 0.03
Nodes (88): assertQuestionVisibility(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+80 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (78): fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), alive(), ControllerMachine, option(), realMachine() (+70 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 33 - "board-preflight.ts"
Cohesion: 0.11
Nodes (52): hasOrdinaryLaneWrite(), laneEffectKey(), restoreBlockedDecision(), blockEffects(), BlockReadPhase, intent(), receipt(), assertBoardAdmissionBinding() (+44 more)

### Community 34 - "Engine"
Cohesion: 0.06
Nodes (21): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+13 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (61): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+53 more)

### Community 36 - "activeEffectId"
Cohesion: 0.05
Nodes (130): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+122 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "provider-observation.ts"
Cohesion: 0.14
Nodes (24): correlatedBuild(), Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows() (+16 more)

### Community 39 - "knowledge.ts"
Cohesion: 0.08
Nodes (44): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), clip() (+36 more)

### Community 40 - "qa/assignment.ts"
Cohesion: 0.10
Nodes (31): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), isQAStage() (+23 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.07
Nodes (55): withGitHubOperation(), githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives() (+47 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (62): project, [projectId, jobId, ...extra], privateInventory(), projectData(), backupDependencies(), record(), RecoveryDependency, backupObserver() (+54 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (78): afterDraft(), APPROACH_GUIDANCE, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+70 more)

### Community 44 - "checkedProjectKey"
Cohesion: 0.08
Nodes (32): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+24 more)

### Community 45 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (40): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+32 more)

### Community 46 - "deploy-plan.ts"
Cohesion: 0.11
Nodes (40): activatedFollow(), deployFollow(), readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions() (+32 more)

### Community 47 - "ref_zod"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.15
Nodes (33): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+25 more)

### Community 49 - "currentAssignment"
Cohesion: 0.05
Nodes (92): continuationNativeReview(), hasSavedPrerequisiteResult(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), completedConflictDraftUnresolved(), postConflictPreparationEvidence(), readPostConflictPreparationFacts() (+84 more)

### Community 50 - "incidents.ts"
Cohesion: 0.08
Nodes (55): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, FLAGS, incidentCommand(), IncidentCommandIO (+47 more)

### Community 51 - "own-work.ts"
Cohesion: 0.10
Nodes (30): nextAttemptAt(), consecutiveReadOnlyStops(), applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped, withoutReadOnlyStop(), readOnlyStop() (+22 more)

### Community 52 - "cost-ledger.ts"
Cohesion: 0.11
Nodes (38): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+30 more)

### Community 53 - "follow-checkpoint.ts"
Cohesion: 0.05
Nodes (75): repairPairWait, Owners, checkpoint(), exists(), observerCommand(), ObserverIO, displayPolicy(), recoveryKey() (+67 more)

### Community 54 - "marker-correction.ts"
Cohesion: 0.11
Nodes (35): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+27 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.12
Nodes (35): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+27 more)

### Community 56 - "coordination-pump.ts"
Cohesion: 0.14
Nodes (39): implementationLane(), admissionMarker(), ClaimStore, conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+31 more)

### Community 57 - "Ticket"
Cohesion: 0.10
Nodes (27): carriedNotRepeated(), changeScopeNote(), Scoped, enumerateIntakeList(), inPickupOrder(), text(), applyIntakeObservation(), JiraOperations (+19 more)

### Community 58 - "jiraBinding"
Cohesion: 0.06
Nodes (60): blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords(), ctoChatPrompt(), itChatPrompt() (+52 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.10
Nodes (49): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+41 more)

### Community 60 - "EffectIntent"
Cohesion: 0.04
Nodes (119): coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), AlertContext, observeCoveredAlert() (+111 more)

### Community 61 - "incidents/routes.ts"
Cohesion: 0.04
Nodes (106): ActionFact, ActionFactSchema, actionFacts(), ActionStores, currentContract(), Finding, finding(), readback (+98 more)

### Community 62 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (99): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), brainOverlapQuery(), withDemand() (+91 more)

### Community 63 - "quota/assignment.ts"
Cohesion: 0.11
Nodes (20): accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount(), requireCurrentQuota() (+12 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.17
Nodes (36): createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests(), failCapture() (+28 more)

### Community 65 - "Role"
Cohesion: 0.12
Nodes (37): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+29 more)

### Community 66 - "retrospective-subject.ts"
Cohesion: 0.11
Nodes (30): BrainOverlap, brainOverlap(), clip(), fits(), withBrainOverlap(), ARTIFACT_LIMIT, clip(), LEDGER_STEPS (+22 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+44 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.07
Nodes (49): BoundedRead, CompletionReader, CodexRollout, codexHome(), HELPER_STDOUT_MAX_BYTES, helperAccounting(), CacheWriteDuration, CODEX_ROWS (+41 more)

### Community 69 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), boardUsd() (+20 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (121): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+113 more)

### Community 71 - ".getEffect"
Cohesion: 0.05
Nodes (109): refreshBacklogPromotionOutbox(), BacklogPromotionAction, backlogPromotionActionFields(), WriterReads, deliveryIntakeBlocker(), handsOff(), admitReadyCards(), intakeControls() (+101 more)

### Community 72 - "publish-metadata.ts"
Cohesion: 0.20
Nodes (27): assessPRMetadata(), captureAssessment(), originalProposal(), PRMetadataAssessmentSchema, savedMetadataAssessment(), validateSaved(), metadataClaim(), assertMetadataBinding() (+19 more)

### Community 73 - "hasUncertainEffects"
Cohesion: 0.07
Nodes (53): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), BasePreflightBoardRetry, basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+45 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (70): assertFeaturePlanningConfig(), FeaturePlanningBindings, escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership() (+62 more)

### Community 75 - "app-config.ts"
Cohesion: 0.11
Nodes (30): effectId(), entry(), fail(), KnownProject, only(), parseGitHubApp(), positive(), record() (+22 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.05
Nodes (41): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyReviewPrompt() (+33 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.11
Nodes (40): CommentReceipt, ProofComment, QualifyEntry, assertSavedTrial(), isTrialWriter(), TRIAL_AUTHORIZATION, trialExpectedState(), trialWork() (+32 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.09
Nodes (39): health(), unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs (+31 more)

### Community 79 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.08
Nodes (52): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+44 more)

### Community 80 - "MaintenanceRun"
Cohesion: 0.08
Nodes (42): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, publishedWorkCleanedUp() (+34 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 82 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (43): quotaLinkedPR(), openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap (+35 more)

### Community 83 - "quota-writer-attribution.ts"
Cohesion: 0.15
Nodes (21): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, createdAt(), dayDirs(), readCodexRollout() (+13 more)

### Community 84 - "requireProof"
Cohesion: 0.07
Nodes (75): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, OPERATOR_LOGIN, currentWriteCredential() (+67 more)

### Community 85 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (58): [cmd,...rawArgs], AppTrialCommandIO, DEPLOY_PROJECT, writeDurableIfAbsent(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+50 more)

### Community 86 - "enrollment-gate.ts"
Cohesion: 0.15
Nodes (39): Admission, admit(), admissionBlocker(), IntakeRequest, WAIT_STATUSES, automaticPickupStatus(), promotionWait(), dashboardBlock() (+31 more)

### Community 87 - "observe-metadata-patch.ts"
Cohesion: 0.15
Nodes (20): comparePatchHistory(), matchesPatchTarget(), errorDetail(), matchingField(), observedResponse(), observeMetadataPatch(), ReadSource, refField() (+12 more)

### Community 88 - "github.ts"
Cohesion: 0.07
Nodes (30): boardReadFailure(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option, Project, ISSUE_PAGE (+22 more)

### Community 89 - "jira-attempts.ts"
Cohesion: 0.10
Nodes (28): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+20 more)

### Community 90 - "index.tsx"
Cohesion: 0.05
Nodes (82): FeatureRound, lessonDecisionState(), OutboxLessonDecision(), authors, LinkedFeatures(), QuestionRound(), lessonIssueFeedback(), LABELS (+74 more)

### Community 91 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 92 - ".save"
Cohesion: 0.09
Nodes (60): assignableUsers(), enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount() (+52 more)

### Community 93 - "common.cjs"
Cohesion: 0.14
Nodes (29): connections(), fs, main(), path, crypto, digest(), ensureInside(), { execFileSync } (+21 more)

### Community 94 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 95 - "security.ts"
Cohesion: 0.15
Nodes (14): AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, POSTGRES_URL, PROVIDER_TOKEN (+6 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (31): deliveryMetrics(), median(), learningMetrics(), expireLessons(), expiring(), graduateLessons(), graduating(), retire() (+23 more)

### Community 98 - "owned-artifact.ts"
Cohesion: 0.13
Nodes (25): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), acceptedCheckpointResult(), unassigned(), BoundedBytes, done() (+17 more)

### Community 99 - "config.ts"
Cohesion: 0.16
Nodes (31): commandFeature(), reviewQuestions(), discoveryPrompt(), planPrompt(), automaticIntakeWait(), confirmBrief(), classifyFeatureFailure(), FeatureErrorCode (+23 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "resume-reconciliation.ts"
Cohesion: 0.16
Nodes (20): capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote(), placeholder(), withoutInterruptedResult(), officeRefusedQA() (+12 more)

### Community 102 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.20
Nodes (18): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+10 more)

### Community 104 - "ref_node_path"
Cohesion: 0.06
Nodes (53): file, folder, logs, root, qualify(), ctoInputIdentityMatches(), ctoInputRecovered(), quotaProposal() (+45 more)

### Community 105 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 106 - "GitHubOperations"
Cohesion: 0.40
Nodes (3): GitHubOperations, closeNativeRefresh(), fingerprint()

### Community 107 - "backup-stores.ts"
Cohesion: 0.12
Nodes (17): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+9 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.06
Nodes (46): followupReadOnly(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, canFileGithubIssue(), GITHUB_ISSUE_SKILL, githubFollowupPrompt() (+38 more)

### Community 110 - "holdReason"
Cohesion: 0.06
Nodes (67): queueMergeNotice(), retryCandidateCleanup(), assertMayMutate(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot() (+59 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "features/routes.ts"
Cohesion: 0.12
Nodes (9): approveFeature(), mutation(), artifactPath(), Link, linkFeature(), FeatureReviewRunner, featureRoute(), FeatureWorkflow (+1 more)

### Community 113 - "routing.cjs"
Cohesion: 0.13
Nodes (31): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+23 more)

### Community 114 - "offices.ts"
Cohesion: 0.06
Nodes (27): replacedReadback(), QuestionNotifications, LANES, heldFor(), ITContext, diagnosticSnapshot(), recoveryHeld(), recoveryWait() (+19 more)

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 116 - "Store"
Cohesion: 0.04
Nodes (88): ConversationRetry, pendingQuotaWriter(), unreplayableQuotaWriter(), placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), latestWriterRun(), writerRestartPending() (+80 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.16
Nodes (26): fs, main(), path, { spawnSync }, fieldSpan(), frontmatterProblems(), keyPattern(), list() (+18 more)

### Community 118 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (70): baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), assertActionableFinding(), handoffFinding(), sourceHandoff(), readRetainedSource() (+62 more)

### Community 119 - "observed.ts"
Cohesion: 0.06
Nodes (76): commit(), positiveProviderId(), workflowComparison(), officeKnowledgeSnapshot(), lessonInProject(), lessonPurpose(), decideOfficeProposal(), mirrorOfficeKnowledge() (+68 more)

### Community 120 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.16
Nodes (22): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+14 more)

### Community 122 - ".emit"
Cohesion: 0.06
Nodes (58): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), reconcileConversation(), recoverCTOInput(), settleRequestedSlackReplacement(), Input (+50 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (53): guidanceExcerpt(), digest(), LessonBrainAudit, LessonBrainOverlap, appliesAtStage(), appliesToProject(), Bucket, LESSON_LIMIT (+45 more)

### Community 124 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 125 - "record-push.ts"
Cohesion: 0.16
Nodes (16): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+8 more)

### Community 126 - "jira-azure/issue-publication.ts"
Cohesion: 0.10
Nodes (21): featureById(), GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+13 more)

### Community 127 - "projectPolicy"
Cohesion: 0.07
Nodes (48): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+40 more)

### Community 128 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "digest"
Cohesion: 0.06
Nodes (54): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain, assessmentSubject(), assessOriginal() (+46 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.10
Nodes (13): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+5 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "follow-production.ts"
Cohesion: 0.18
Nodes (18): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+10 more)

### Community 134 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (21): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+13 more)

### Community 135 - "failed-native-archive.ts"
Cohesion: 0.20
Nodes (16): harperRequests(), nativeRecoveryAuthority(), projectById(), hash, historicalRecordDigest(), Intent, checkFailedNative(), completedClaim() (+8 more)

### Community 136 - "fact-bounds.ts"
Cohesion: 0.21
Nodes (17): leadershipContext(), knowledgeEntries(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance(), boundedTime(), clip() (+9 more)

### Community 137 - "publish-pr.ts"
Cohesion: 0.17
Nodes (19): retryRead(), createdContentSha256(), commitlintRejection(), developerPRContent(), Execute, lintPRContent(), officePRContent(), parseDeveloperPR() (+11 more)

### Community 138 - "scheduler.ts"
Cohesion: 0.18
Nodes (14): OfficeCapacity, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+6 more)

### Community 139 - "OfficeProject"
Cohesion: 0.09
Nodes (40): IntakeView, archiveOldReports(), RETAINED_REPORTS, az(), buildUrl(), prUrl(), readInPairs(), ProviderPR (+32 more)

### Community 140 - "github-readiness.ts"
Cohesion: 0.07
Nodes (78): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), findingsBlock(), currentAttestedRecheck(), approveMerge(), AdoptionBinding (+70 more)

### Community 141 - "contract.ts"
Cohesion: 0.22
Nodes (13): At, Errno, errno(), GroupInventory, GroupProbe, LifecycleDiagnostic, Phase, Pid (+5 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.19
Nodes (16): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+8 more)

### Community 143 - "metadata-context.ts"
Cohesion: 0.17
Nodes (22): acceptedConflictUpdate(), attestedMetadataAdvisories(), isAttestedMetadataFinding(), openAdvisory(), retainsMetadataAdvisories(), assertAttestedSelection(), attestedPredecessor(), conflictMetadataAdvisories() (+14 more)

### Community 144 - "redactEvidence"
Cohesion: 0.05
Nodes (75): inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput, recordDeployedFixes() (+67 more)

### Community 145 - "process.ts"
Cohesion: 0.08
Nodes (32): [id, job, ...extra], project, credentialOptions(), FixIdentity, PULL, readGitHub(), Assessment, PublishedPR (+24 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 147 - "FeatureError"
Cohesion: 0.11
Nodes (13): assertFeatureDependencyOrder(), featureDependencyEdges(), key(), externalPlanGap(), verifyFeatureEnhance(), JiraFeaturePublisher, FeatureError, contentSchema() (+5 more)

### Community 148 - "draft-provenance.ts"
Cohesion: 0.12
Nodes (33): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+25 more)

### Community 150 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 151 - "vendor-issue-operator.ts"
Cohesion: 0.22
Nodes (14): hasMarker(), IncompleteIssueInventory, issueNumber(), IssueRow, issueUrl(), knownIssue(), object(), ReadMode (+6 more)

### Community 152 - "telemetry/report.ts"
Cohesion: 0.27
Nodes (13): telemetryRoute(), Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+5 more)

### Community 153 - "repoRoot"
Cohesion: 0.13
Nodes (19): fs, main(), parse(), path, atomicWrite(), repoRoot(), main(), path (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.07
Nodes (56): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+48 more)

### Community 155 - "RepairAction"
Cohesion: 0.24
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 156 - "pre-tool-command-inventory.ts"
Cohesion: 0.24
Nodes (13): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, knownRecordCounts, literalOptions(), pairError(), readHistoricalWrapper() (+5 more)

### Community 157 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 158 - "candidate-workspace.ts"
Cohesion: 0.19
Nodes (17): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+9 more)

### Community 159 - "ServiceHealthPanel.tsx"
Cohesion: 0.08
Nodes (43): assignmentDiagnostics(), diagnosticContext(), followUpPicture(), publishITReport(), TelemetryReport, blockedSummary(), itAgent(), itDiagnostics() (+35 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.13
Nodes (21): writeDetailHtml(), changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git() (+13 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.15
Nodes (27): ProducedIssue, inspectHistoricalCommands(), bindOriginalComments(), comment, providerId, readOriginalComments(), must(), proveOriginalFollowUp() (+19 more)

### Community 162 - "spawn-command.ts"
Cohesion: 0.14
Nodes (17): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+9 more)

### Community 163 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (25): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+17 more)

### Community 164 - "recover-metadata-park.ts"
Cohesion: 0.33
Nodes (10): metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), requestPublishedMetadataRecheck(), verifyPublishedMetadataComment(), recoverMetadataPark(), METADATA_FINDING (+2 more)

### Community 165 - "retire-backlogged.ts"
Cohesion: 0.07
Nodes (45): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+37 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "ticket-evidence.ts"
Cohesion: 0.11
Nodes (29): assetDownloader(), attachmentKind(), evidenceDirectory(), readEvidence(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS (+21 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "discovery-recovery.ts"
Cohesion: 0.27
Nodes (10): Assessment, bindDiscoveryResume(), diagnosticProof(), discoveryRecoveryCandidate(), DiscoveryResumeInput, ownedArtifact(), Ownership, rawHash() (+2 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "normalize-question.ts"
Cohesion: 0.27
Nodes (10): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId() (+2 more)

### Community 172 - "repair-routes.ts"
Cohesion: 0.09
Nodes (27): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, ModelRoute, qaPolicyRoute(), resolveModelRoute(), validModelSetting() (+19 more)

### Community 173 - "automated-publication.ts"
Cohesion: 0.06
Nodes (49): GitHubAppConfig, KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource() (+41 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.07
Nodes (73): writerRefused(), writerSuccessor(), Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, admitImprovement(), destinationMatches() (+65 more)

### Community 177 - "SessionBridge"
Cohesion: 0.16
Nodes (13): refreshUntilComplete(), refreshWithin(), SESSION_COMPLETE_WAIT, SESSION_READ_WAIT, DesktopSessions, LiveSession, SessionBridge, completeSessionCoverage() (+5 more)

### Community 178 - "delivery-repairs.ts"
Cohesion: 0.15
Nodes (25): removeAdoptedClone(), adoptedReviewCandidate(), ciCheckout(), finishCISetup(), verifyCIHooks(), CIFailure, assertCIRepairCurrent(), guardCIRepair() (+17 more)

### Community 179 - "excerpts.ts"
Cohesion: 0.36
Nodes (6): logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 180 - "deployment-fence.ts"
Cohesion: 0.30
Nodes (4): assertToken(), Body, DeploymentFence, DeploymentFenceState

### Community 181 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 182 - "conflict-refresh-budget.ts"
Cohesion: 0.33
Nodes (9): namedRepairIds(), conflictRefreshesUsed(), publicationStages, requestedOnCandidate(), sourceRepair(), sourceRequest(), Step, unpublished() (+1 more)

### Community 183 - "metadata-park-words.ts"
Cohesion: 0.36
Nodes (10): field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed(), sentence() (+2 more)

### Community 184 - "json-layers.ts"
Cohesion: 0.15
Nodes (19): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nonStringSpans(), ordered(), quotedEnd() (+11 more)

### Community 185 - "copy.ts"
Cohesion: 0.13
Nodes (22): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+14 more)

### Community 186 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (41): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile() (+33 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.08
Nodes (38): boundaryCrossed(), Crossing, Progress, CheckpointProgress, checkpointProgress(), names(), nativeProof(), Step (+30 more)

### Community 189 - "recover-source-scan.ts"
Cohesion: 0.17
Nodes (16): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, origin, receipt (+8 more)

### Community 190 - "harness-action.ts"
Cohesion: 0.38
Nodes (9): assertEnrollable(), applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget(), canReleaseOrdinary(), offerOrdinaryRelease(), QuestionOwnership (+1 more)

### Community 191 - "call-scope.ts"
Cohesion: 0.06
Nodes (55): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, failed() (+47 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "source-comparison-packet.ts"
Cohesion: 0.29
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), SourceComparisonLimit (+2 more)

### Community 194 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 195 - "cms-handoff/selection.ts"
Cohesion: 0.36
Nodes (6): cmsHandoffCommand(), cmsHandoffAction, flatCommand, jsonString, maximumId, selectedGitHubId()

### Community 196 - "detail-html.cjs"
Cohesion: 0.38
Nodes (4): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), createDetailIndex()

### Community 197 - "bare-value.ts"
Cohesion: 0.21
Nodes (16): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+8 more)

### Community 198 - "marker-correction-task.ts"
Cohesion: 0.10
Nodes (37): assertCorrectionCheckout(), assertMappedCheckout(), bindCorrectionClaim(), correctionInstruction(), CorrectionRun, CorrectionStep, runMarkerCorrection(), attachCheckout() (+29 more)

### Community 199 - "shared.ts"
Cohesion: 0.06
Nodes (57): cleanupDue(), defaultPickupStatus(), actionable(), affectedScopes, assignedAsExpected(), closingPull(), Finding, findingFields (+49 more)

### Community 200 - "repair-session-receipt.ts"
Cohesion: 0.36
Nodes (8): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), boundCodexResult(), SLACK_DESKTOP_FEATURES, slackDesktopArguments()

### Community 201 - "Outbox.tsx"
Cohesion: 0.05
Nodes (55): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+47 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 211 - "upstream-window.ts"
Cohesion: 0.40
Nodes (4): CheckResult, commit, comparison, sha

### Community 212 - "continuationWorkerProof"
Cohesion: 0.07
Nodes (55): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+47 more)

### Community 214 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 217 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 218 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `worker-runtime.ts`, `metadata-admission.ts`, `state-parts.ts`, `HistoryRefusal`, `coordination.ts`, `workKey`, `OfficeSnapshot`, `write-boundary.ts`, `github-delivery.ts`, `resume-after-sign-in.ts`, `decide-review.ts`, `accept-stage-result.ts`, `outbox.ts`, `ref_node_crypto`, `investigations/ledger.ts`, `stopped-record.ts`, `follow-operations.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `conversations/slack.ts`, `conversations/conversations.ts`, `features.ts`, `index.ts`, `deploy.ts`, `board-preflight.ts`, `Engine`, `scheduled-work.ts`, `activeEffectId`, `provider-observation.ts`, `knowledge.ts`, `qa/assignment.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `checkedProjectKey`, `maintenance/maintenance.ts`, `ref_zod`, `trial-proof.ts`, `currentAssignment`, `own-work.ts`, `cost-ledger.ts`, `follow-checkpoint.ts`, `marker-correction.ts`, `restart-writer.ts`, `coordination-pump.ts`, `Ticket`, `jiraBinding`, `repair-activation.ts`, `EffectIntent`, `incidents/routes.ts`, `run-retrospective.ts`, `quota/assignment.ts`, `scheduled-captures.ts`, `retrospective-subject.ts`, `blocker-followups.ts`, `run-accounting.ts`, `time-scope.ts`, `.getEffect`, `hasUncertainEffects`, `projects.ts`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `readiness/failed-check-diagnosis.ts`, `MaintenanceRun`, `requireProof`, `enrollment-gate.ts`, `observe-metadata-patch.ts`, `github.ts`, `jira-attempts.ts`, `indeterminate`, `.save`, `validate-stage.ts`, `weekly-rollup.ts`, `owned-artifact.ts`, `config.ts`, `observe-github-merges.ts`, `resume-reconciliation.ts`, `ref_node_path`, `GitHubOperations`, `agents.ts`, `holdReason`, `session-bridge.ts`, `features/routes.ts`, `offices.ts`, `source-review-boundary.ts`, `source-review-evidence.ts`, `observed.ts`, `original-git.ts`, `.emit`, `lesson-selection.ts`, `record-push.ts`, `jira-azure/issue-publication.ts`, `projectPolicy`, `Execute`, `digest`, `session-bridge.ts`, `follow-production.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `scheduler.ts`, `OfficeProject`, `github-readiness.ts`, `metadata-context.ts`, `redactEvidence`, `process.ts`, `FeatureError`, `draft-provenance.ts`, `telemetry/report.ts`, `audit.ts`, `candidate-workspace.ts`, `ServiceHealthPanel.tsx`, `pre-tool-vendor-readback.ts`, `recover-metadata-park.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `discovery-recovery.ts`, `automated-publication.ts`, `admit-improvement.ts`, `SessionBridge`, `delivery-repairs.ts`, `copy.ts`, `readBoundedBytesNoFollowSync`, `judge-resumes.ts`, `recover-source-scan.ts`, `harness-action.ts`, `source-comparison-packet.ts`, `marker-correction-task.ts`, `shared.ts`, `continuationWorkerProof`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `follow-deploy.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0814111261872456 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `Store` to `digest`, `metadata-admission.ts`, `HistoryRefusal`, `workKey`, `fact-bounds.ts`, `publish-pr.ts`, `OfficeSnapshot`, `scheduler.ts`, `github-delivery.ts`, `github-readiness.ts`, `decide-review.ts`, `accept-stage-result.ts`, `metadata-context.ts`, `outbox.ts`, `ref_node_crypto`, `App.tsx`, `draft-provenance.ts`, `stopped-record.ts`, `delivery-retry.ts`, `metadata-recheck-cards.ts`, `audit.ts`, `board-preflight.ts`, `scheduled-work.ts`, `activeEffectId`, `retire-backlogged.ts`, `recover-metadata-park.ts`, `discovery-recovery.ts`, `ticket-stage-runner.ts`, `currentAssignment`, `delivery-repairs.ts`, `marker-correction.ts`, `restart-writer.ts`, `coordination-pump.ts`, `conflict-refresh-budget.ts`, `readBoundedBytesNoFollowSync`, `EffectIntent`, `run-retrospective.ts`, `call-scope.ts`, `retrospective-subject.ts`, `marker-correction-task.ts`, `.getEffect`, `publish-metadata.ts`, `hasUncertainEffects`, `shared.ts`, `officeTime`, `readiness/failed-check-diagnosis.ts`, `MaintenanceRun`, `recovery-read-scope.ts`, `continuationWorkerProof`, `enrollment-gate.ts`, `validate-stage.ts`, `owned-artifact.ts`, `observe-github-merges.ts`, `ref_node_path`, `holdReason`, `offices.ts`, `original-git.ts`, `record-push.ts`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09407665505226481 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `follow-deploy.ts`, `worker-runtime.ts`, `follow-worker.ts`, `coordination.ts`, `workKey`, `github-delivery.ts`, `accept-stage-result.ts`, `follow-operations.ts`, `features.ts`, `service-health.ts`, `index.ts`, `deploy.ts`, `Engine`, `scheduled-work.ts`, `activeEffectId`, `provider-observation.ts`, `ticket-stage-runner.ts`, `checkedProjectKey`, `maintenance/maintenance.ts`, `deploy-plan.ts`, `ref_zod`, `trial-proof.ts`, `currentAssignment`, `cost-ledger.ts`, `follow-checkpoint.ts`, `restart-writer.ts`, `coordination-pump.ts`, `Ticket`, `jiraBinding`, `incidents/routes.ts`, `quota/assignment.ts`, `hasUncertainEffects`, `jira-time.ts`, `MaintenanceRun`, `requireProof`, `github.ts`, `jira-attempts.ts`, `.save`, `validate-stage.ts`, `weekly-rollup.ts`, `config.ts`, `ref_node_path`, `GitHubOperations`, `agents.ts`, `session-bridge.ts`, `features/routes.ts`, `source-review-evidence.ts`, `observed.ts`, `original-git.ts`, `.emit`, `record-push.ts`, `jira-azure/issue-publication.ts`, `projectPolicy`, `digest`, `session-bridge.ts`, `failed-native-archive.ts`, `publish-pr.ts`, `OfficeProject`, `github-readiness.ts`, `redactEvidence`, `FeatureError`, `pre-tool-command-inventory.ts`, `candidate-workspace.ts`, `pre-tool-vendor-readback.ts`, `source-scan-archive.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `automated-publication.ts`, `admit-improvement.ts`, `SessionBridge`, `delivery-repairs.ts`, `copy.ts`, `recover-source-scan.ts`, `call-scope.ts`, `shared.ts`, `repair-session-receipt.ts`, `continuationWorkerProof`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10196078431372549 - nodes in this community are weakly interconnected._
- **Should `state-parts.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07993197278911565 - nodes in this community are weakly interconnected._