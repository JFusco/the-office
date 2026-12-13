# Graph Report - the-office  (2026-12-13)

## Corpus Check
- 1876 files · ~850,334 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10498 nodes · 48655 edges · 211 communities (203 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e50892d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- covered-alert/observe.ts
- worker-runtime.ts
- metadata-admission.ts
- store.ts
- repair-session.ts
- HistoryRefusal
- coordination.ts
- workKey
- OfficeSnapshot
- write-boundary.ts
- MapView.tsx
- LoadingState
- github-delivery.ts
- sign-in-unpark.ts
- deliveryInputSha256
- currentAssignment
- App.tsx
- outbox.ts
- resume-arrivals.ts
- resume-control.ts
- investigations/ledger.ts
- work.ts
- stopped-record.ts
- follow-operations.ts
- hasUncertainEffects
- metadata-recheck-cards.ts
- TelemetryPanel.tsx
- conversations/conversations.ts
- features/workflow.ts
- service-health.ts
- index.ts
- deploy.ts
- OfficeScene.tsx
- board-preflight.ts
- incidents.ts
- scheduled-work.ts
- activeEffectId
- stopped-record.ts
- engine.ts
- owned-artifact.ts
- stage-result-schema.ts
- pr-observation-graphql.ts
- ref_node_sqlite
- ticket-stage-runner.ts
- knowledge-snapshot.ts
- maintenance/maintenance.ts
- follow-deploy.ts
- cms-handoff/capture.ts
- trial-proof.ts
- holdReason
- incidents.ts
- read-only-stop.ts
- cost-ledger.ts
- readBoundedNoFollowSync
- marker-correction.ts
- restart-writer.ts
- follow-checkpoint.ts
- MaintenanceRun
- .getEffect
- repair-activation.ts
- tracking-issue.ts
- display-check.ts
- run-retrospective.ts
- bound-writer.ts
- scheduled-captures.ts
- Role
- retrospective-subject.ts
- blocker-followups.ts
- run-accounting.ts
- time-scope.ts
- officeTime
- reconcileGitHubWrite
- brain-maintenance.ts
- link-draft-issue.ts
- projects.ts
- unsent-time.ts
- daily-cto.ts
- trial-comment.ts
- jira-time.ts
- github-check-selection.ts
- failed-native-archive.ts
- backup-stores.ts
- recovery-read-scope.ts
- recover-it-handoff.ts
- requireProof
- readBoundedBytesNoFollowSync
- enrollment-gate.ts
- candidate-build.ts
- call-outcome.ts
- time-readback.ts
- index.tsx
- classify-marked-commits.ts
- jiraBinding
- common.cjs
- validate-stage.ts
- security.ts
- merge-wiki-sync.cjs
- knowledge.ts
- request-contract.ts
- ref_node_crypto
- observe-github-merges.ts
- pr-observation-shape.ts
- useLiveTiming.ts
- QuestionStepper.tsx
- draft-provenance.ts
- validate_wiki_pr_body.cjs
- GitHubOperations
- backup-stores.ts
- audit-plan-candidates.cjs
- agents.ts
- assignment-poll.ts
- session-bridge.ts
- state-parts.ts
- routing.cjs
- Offices
- source-review-boundary.ts
- shared.ts
- on-merge-sync.cjs
- accessibility-sources.ts
- observed.ts
- original-git.ts
- archive-plan.cjs
- .emit
- lesson-selection.ts
- credential-spans.ts
- server/cli.ts
- EffectIntent
- ref_zod
- Execute
- poll-timings.ts
- digest
- session-bridge.ts
- harness-baseline.ts
- follow-production.ts
- call-ledger.ts
- launch-profile.ts
- team-conversation-pump.ts
- publish-pr.ts
- Store
- project-bindings.ts
- github-readiness.ts
- recovery-ledger.ts
- session-context-file.ts
- TicketJob
- command
- repair-tip.ts
- session-scope.ts
- JiraIssuePublisher
- recorded-gh-command.ts
- preferences-store.ts
- plans.cjs
- transport.ts
- telemetry/report.ts
- refresh-issue-state.cjs
- audit.ts
- repair-publisher.ts
- command-registry.ts
- wiki-check.ts
- push-credentials.ts
- ServiceHealthPanel.tsx
- ref_node_child_process
- pre-tool-vendor-readback.ts
- process.ts
- source-scan-archive.ts
- workflow-log/assignment.ts
- retire-backlogged.ts
- claude-session-inventory.ts
- ticket-evidence.ts
- serve-graph.cjs
- jira-attempts.ts
- reconcile-merges.cjs
- connectWith
- model-routes.ts
- installation-token.ts
- RecoveryReadEvidence
- release-marker-policy.ts
- admit-improvement.ts
- LiveSession
- ref_node_path
- excerpts.ts
- genuineGap
- unit-test-scope.mjs
- rate-limit-samples.ts
- JiraWorklogTransport
- json-layers.ts
- intent.ts
- workflow-log/capture.ts
- validate_pr_body.cjs
- judge-resumes.ts
- recover-source-scan.ts
- evidence-text.ts
- call-scope.ts
- extract-worker.mjs
- wait-idle.ts
- bare-value.ts
- marker-correction-task.ts
- defaultPickupStatus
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
- closeout-recovery.ts
- reuse-quality.mjs
- schema-refusal.ts
- session-snapshot-cleanup.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 721 edges
2. `TicketJob` - 404 edges
3. `digest()` - 315 edges
4. `command()` - 223 edges
5. `GitHubDelivery` - 217 edges
6. `holdReason()` - 185 edges
7. `currentAssignment()` - 168 edges
8. `workKey()` - 157 edges
9. `OfficeSnapshot` - 154 edges
10. `StageResult` - 145 edges

## Surprising Connections (you probably didn't know these)
- `verifyCandidate()` --indirect_call--> `full()`  [INFERRED]
  server/overlord/candidate-check.ts → scripts/ci/unit-test-scope.mjs
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `inspect()` --indirect_call--> `result()`  [INFERRED]
  server/delivery/attempts/bound-result.ts → src/work/timeline/ticket-history.ts
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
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

## Communities (211 total, 8 thin omitted)

### Community 0 - "covered-alert/observe.ts"
Cohesion: 0.10
Nodes (44): [id, job, ...extra], project, coveredAuthority(), matchesCoveredCloseIntent(), trackingIdentity(), coveredIssueReadback(), closure(), comment() (+36 more)

### Community 1 - "worker-runtime.ts"
Cohesion: 0.08
Nodes (40): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), contextPacket(), resolveModelRoute() (+32 more)

### Community 2 - "metadata-admission.ts"
Cohesion: 0.06
Nodes (93): Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof(), assertAttestedSelection(), attestedPredecessor() (+85 more)

### Community 3 - "store.ts"
Cohesion: 0.05
Nodes (45): ConversationRetry, reconcileConversation(), accounting, DeliverySubject, nonDelivery, originalReads, scheduledReconciliation(), leadershipContext() (+37 more)

### Community 4 - "repair-session.ts"
Cohesion: 0.08
Nodes (43): workerPolicy, exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+35 more)

### Community 5 - "HistoryRefusal"
Cohesion: 0.07
Nodes (63): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+55 more)

### Community 6 - "coordination.ts"
Cohesion: 0.04
Nodes (81): reconcileNoticeConfirmations(), implementationLane(), conflictingAlertAdmissionClaim(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState() (+73 more)

### Community 7 - "workKey"
Cohesion: 0.05
Nodes (130): currentBoundWorker(), acceptStageResult(), openFindingsStop(), quotaWriterReview(), verifyQuotaWriterReview(), revalidateWriterAdoption(), assertMappedCheckout(), resumeReviewedMerge() (+122 more)

### Community 8 - "OfficeSnapshot"
Cohesion: 0.06
Nodes (80): stageRole(), deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+72 more)

### Community 9 - "write-boundary.ts"
Cohesion: 0.11
Nodes (32): harnessMergeAttempted(), mergeEffects(), officeMerge(), AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), appCredential() (+24 more)

### Community 10 - "MapView.tsx"
Cohesion: 0.04
Nodes (79): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+71 more)

### Community 11 - "LoadingState"
Cohesion: 0.09
Nodes (36): ChatMarkdown(), ChatMarkdown, MessageText(), ApprovalPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments() (+28 more)

### Community 12 - "github-delivery.ts"
Cohesion: 0.03
Nodes (110): queueMergeNotice(), BasePreflightBoardRetry, readQuotaEffects(), pendingQuotaWriter(), writerRestartInstruction(), originalBoardWrite(), settleOriginalBoard(), findingsBlock() (+102 more)

### Community 13 - "sign-in-unpark.ts"
Cohesion: 0.10
Nodes (32): MAX_SIGN_IN_UNPARKS, waitingStep(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery(), resumeAfterSignIn() (+24 more)

### Community 14 - "deliveryInputSha256"
Cohesion: 0.05
Nodes (104): needsDecision(), RefusalPickupParkFailure, assertRecoveredImplementationApproach(), recordJobApproach(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions, DISCOVERY_GUIDANCE (+96 more)

### Community 15 - "currentAssignment"
Cohesion: 0.06
Nodes (55): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories(), accountQuotaWait(), observePrerequisites() (+47 more)

### Community 16 - "App.tsx"
Cohesion: 0.04
Nodes (86): createConversationDrafts(), BrainDrawer(), keyOf(), LessonReviewProvider(), finish(), start(), sendingKey(), lessonsView() (+78 more)

### Community 17 - "outbox.ts"
Cohesion: 0.10
Nodes (30): capabilityBlockedReviews(), latestReviews(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields() (+22 more)

### Community 18 - "resume-arrivals.ts"
Cohesion: 0.12
Nodes (59): canonical(), DISPLAY_SUBJECT, assessResumes(), Standing, checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume() (+51 more)

### Community 19 - "resume-control.ts"
Cohesion: 0.26
Nodes (8): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), ResumeSwitch

### Community 20 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (53): failureOutranks(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), investigationEvidence(), investigationEvidenceDigests() (+45 more)

### Community 21 - "work.ts"
Cohesion: 0.08
Nodes (38): admitRepairWaits(), Covered, COVERING, expiryEvent(), expiryId(), lastProgress(), progressOf(), RepairWaitEntry (+30 more)

### Community 22 - "stopped-record.ts"
Cohesion: 0.09
Nodes (50): boundedEvidence(), expectedWait(), StopFacts, normalizeCause(), IncidentCollector, LANES, improvements(), itInvestigations() (+42 more)

### Community 23 - "follow-operations.ts"
Cohesion: 0.08
Nodes (60): AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential(), PROMPTS, currentWriteCredential(), scope (+52 more)

### Community 24 - "hasUncertainEffects"
Cohesion: 0.08
Nodes (72): ATTEMPT_DELAYS_MS, basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim() (+64 more)

### Community 25 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (102): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+94 more)

### Community 26 - "TelemetryPanel.tsx"
Cohesion: 0.22
Nodes (18): TelemetryReport, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd(), KpiTiles() (+10 more)

### Community 27 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (23): Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals(), pumpKnowledge() (+15 more)

### Community 28 - "features/workflow.ts"
Cohesion: 0.07
Nodes (58): approveFeature(), featureById(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt() (+50 more)

### Community 29 - "service-health.ts"
Cohesion: 0.07
Nodes (38): replacedReadback(), heldFor(), ITContext, recoveryHeld(), recoveryWait(), informationalRecovery(), ITSpecialist, ownAzureCheck() (+30 more)

### Community 30 - "index.ts"
Cohesion: 0.04
Nodes (73): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+65 more)

### Community 31 - "deploy.ts"
Cohesion: 0.06
Nodes (90): fenceTokenDigest(), projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive(), ControllerMachine (+82 more)

### Community 32 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (59): displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask(), text() (+51 more)

### Community 33 - "board-preflight.ts"
Cohesion: 0.11
Nodes (47): hasOrdinaryLaneWrite(), resolveDeliveryWork(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+39 more)

### Community 34 - "incidents.ts"
Cohesion: 0.08
Nodes (41): deliveryRetryDecisions(), WriterEvidence, attributedRecords(), foldsItsRun(), groupCandidates(), displayFailure(), DisplayReading, clip() (+33 more)

### Community 35 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (53): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), recoverReadOnly(), Recovery, report() (+45 more)

### Community 36 - "activeEffectId"
Cohesion: 0.05
Nodes (132): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+124 more)

### Community 37 - "stopped-record.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 38 - "engine.ts"
Cohesion: 0.05
Nodes (35): noQuotaHold, ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest() (+27 more)

### Community 39 - "owned-artifact.ts"
Cohesion: 0.08
Nodes (44): originalQuotaReceipts(), readWriterReceipts(), read(), requireAssignedCandidate(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection (+36 more)

### Community 40 - "stage-result-schema.ts"
Cohesion: 0.07
Nodes (40): ApproachSchema, declaredReviewInputSchema, latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested (+32 more)

### Community 41 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (37): withGitHubOperation(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest, headCheckRuns() (+29 more)

### Community 42 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (58): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+50 more)

### Community 43 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (73): afterDraft(), APPROACH_GUIDANCE, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+65 more)

### Community 44 - "knowledge-snapshot.ts"
Cohesion: 0.10
Nodes (25): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainNote, BrainReader, CommittedBrain (+17 more)

### Community 45 - "maintenance/maintenance.ts"
Cohesion: 0.07
Nodes (36): sourceReview(), sourceReviewFindings, CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern, canonicalObservationTime() (+28 more)

### Community 46 - "follow-deploy.ts"
Cohesion: 0.06
Nodes (80): runningRevision(), runningRevision(), runtimeRevision(), activatedFollow(), buildRunner(), deployFollow(), Input, supportsGeneratedUpdates() (+72 more)

### Community 47 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (56): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+48 more)

### Community 48 - "trial-proof.ts"
Cohesion: 0.11
Nodes (46): keychainKeySource(), fetchTransport(), InstallationTokens, canonicalDigest(), changeDigest(), appTrial(), preview(), qualify() (+38 more)

### Community 49 - "holdReason"
Cohesion: 0.07
Nodes (71): partialLocalCleanupCandidate(), continuationNativeReview(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft() (+63 more)

### Community 50 - "incidents.ts"
Cohesion: 0.10
Nodes (39): ObservedIncident, ObservedSubject, digest(), fingerprint(), incidentId(), details(), planSync(), Provenance (+31 more)

### Community 51 - "read-only-stop.ts"
Cohesion: 0.05
Nodes (60): nextAttemptAt(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), officeRefusedQA(), QA_STAGES, REFUSED_RECEIPT, Run (+52 more)

### Community 52 - "cost-ledger.ts"
Cohesion: 0.15
Nodes (28): costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+20 more)

### Community 53 - "readBoundedNoFollowSync"
Cohesion: 0.07
Nodes (40): checkpoint(), remember(), exists(), observerCommand(), ObserverIO, recoveryKey(), Drive, driveOffice() (+32 more)

### Community 54 - "marker-correction.ts"
Cohesion: 0.13
Nodes (36): classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF() (+28 more)

### Community 55 - "restart-writer.ts"
Cohesion: 0.12
Nodes (35): quotaEffects(), outputs, quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer(), QuotaRestartAuthorization, quotaRestartGuard() (+27 more)

### Community 56 - "follow-checkpoint.ts"
Cohesion: 0.05
Nodes (72): DISPLAY_PROBE, displayEnabled(), stat(), SubjectFixSchema, repairPairWait, checkIncidents(), ledger, Owners (+64 more)

### Community 57 - "MaintenanceRun"
Cohesion: 0.11
Nodes (29): CheckpointEligibility, checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), repeatedVendorReviewBlock(), stoppedInVendorReview(), leftToNextRun(), NEXT_RUN_DUE_MS (+21 more)

### Community 58 - ".getEffect"
Cohesion: 0.10
Nodes (29): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+21 more)

### Community 59 - "repair-activation.ts"
Cohesion: 0.06
Nodes (83): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+75 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.08
Nodes (51): readBackOrThrow(), AdmissionOwners, AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), ensureAlertIssue(), findAlertIssue() (+43 more)

### Community 61 - "display-check.ts"
Cohesion: 0.06
Nodes (55): ActionFact, ActionFactSchema, actionFacts(), currentContract(), Finding, finding(), readback, Source (+47 more)

### Community 62 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (83): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), BrainOverlap, brainOverlap(), brainOverlapQuery(), clip() (+75 more)

### Community 63 - "bound-writer.ts"
Cohesion: 0.11
Nodes (20): LOCAL_BINDINGS, checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription() (+12 more)

### Community 64 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+44 more)

### Community 65 - "Role"
Cohesion: 0.12
Nodes (38): Department, DEPARTMENTS, EMPLOYEE_IDS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS (+30 more)

### Community 66 - "retrospective-subject.ts"
Cohesion: 0.06
Nodes (52): bindLegacyRetries(), LEGACY_LIMIT, deliveryMetrics(), median(), LEARNING_BASELINES, ownerDecision(), ARTIFACT_LIMIT, clip() (+44 more)

### Community 67 - "blocker-followups.ts"
Cohesion: 0.09
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+46 more)

### Community 68 - "run-accounting.ts"
Cohesion: 0.05
Nodes (72): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+64 more)

### Community 69 - "time-scope.ts"
Cohesion: 0.16
Nodes (25): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+17 more)

### Community 70 - "officeTime"
Cohesion: 0.06
Nodes (125): clockOptions, day, Instant, milliseconds, minutes, officeTime(), seconds, Conversation() (+117 more)

### Community 71 - "reconcileGitHubWrite"
Cohesion: 0.04
Nodes (125): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), NOT_LANDED_SETTLE_MS, Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls() (+117 more)

### Community 72 - "brain-maintenance.ts"
Cohesion: 0.11
Nodes (21): maintenancePolicies(), completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark() (+13 more)

### Community 73 - "link-draft-issue.ts"
Cohesion: 0.11
Nodes (33): NOT_AT_TARGET, readBackSavedDraftUpdates(), AttestedCloseoutWait, harnessCloseout(), PASSING, verifyMergeActions(), runHarnessStage(), harnessStageResult() (+25 more)

### Community 74 - "projects.ts"
Cohesion: 0.05
Nodes (64): project, [projectId, jobId, ...extra], assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation() (+56 more)

### Community 75 - "unsent-time.ts"
Cohesion: 0.14
Nodes (18): JiraWorklogAttempt, publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), TimeLedger, ScopeRow, clearUnsent() (+10 more)

### Community 76 - "daily-cto.ts"
Cohesion: 0.05
Nodes (59): learningMetrics(), RollupResult, harperFolder(), RETROSPECTIVE_TIMEOUT, retryDelay(), lastFriday(), ROLLUP_HISTORY, rollupDue() (+51 more)

### Community 77 - "trial-comment.ts"
Cohesion: 0.09
Nodes (55): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+47 more)

### Community 78 - "jira-time.ts"
Cohesion: 0.15
Nodes (31): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+23 more)

### Community 79 - "github-check-selection.ts"
Cohesion: 0.07
Nodes (66): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+58 more)

### Community 80 - "failed-native-archive.ts"
Cohesion: 0.05
Nodes (70): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+62 more)

### Community 81 - "backup-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 82 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (40): quotaLinkedPR(), openPullInventory(), CallCounts, PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+32 more)

### Community 83 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 84 - "requireProof"
Cohesion: 0.10
Nodes (52): OPERATOR_LOGIN, OFFICE_REPOSITORY, BranchQuality, branchQuality(), Candidate, completedJobs(), latest(), observedCreation() (+44 more)

### Community 85 - "readBoundedBytesNoFollowSync"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), approvedReview(), approvedTargets(), checked(), digest, document (+49 more)

### Community 86 - "enrollment-gate.ts"
Cohesion: 0.21
Nodes (22): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), featureGate(), predecessorComplete() (+14 more)

### Community 87 - "candidate-build.ts"
Cohesion: 0.09
Nodes (35): assertionTitle(), requireShape(), buildCandidate(), CandidateInput, assertionReport(), regression(), verifyCandidate(), checkedFiles() (+27 more)

### Community 88 - "call-outcome.ts"
Cohesion: 0.18
Nodes (17): boardReadFailure(), failed(), githubAuthError(), noCalls(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+9 more)

### Community 89 - "time-readback.ts"
Cohesion: 0.15
Nodes (17): Attempt, JiraAttempt, JiraWorklogExpected, JiraWorklogReconcile, Ledger, Read, dueReadback(), missedSinceVerified() (+9 more)

### Community 90 - "index.tsx"
Cohesion: 0.06
Nodes (86): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), QuestionRound(), LearningCoverage(), lessonIssueFeedback(), Evidence() (+78 more)

### Community 91 - "classify-marked-commits.ts"
Cohesion: 0.12
Nodes (25): ClassifyInput, assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+17 more)

### Community 92 - "jiraBinding"
Cohesion: 0.08
Nodes (70): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), applyIntakeObservation(), resolveBlockedTransition() (+62 more)

### Community 93 - "common.cjs"
Cohesion: 0.18
Nodes (23): connections(), fs, main(), path, atomicWrite(), crypto, ensureInside(), { execFileSync } (+15 more)

### Community 94 - "validate-stage.ts"
Cohesion: 0.17
Nodes (16): candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), repositoryOf(), Execute, installDependencies() (+8 more)

### Community 95 - "security.ts"
Cohesion: 0.13
Nodes (17): redactCredentials(), redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX (+9 more)

### Community 96 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 97 - "knowledge.ts"
Cohesion: 0.06
Nodes (46): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+38 more)

### Community 98 - "request-contract.ts"
Cohesion: 0.19
Nodes (14): contractCli(), Category, enabled(), Provider, sha(), workerContract(), assertCodexFormats(), assertStrictOutputSchema() (+6 more)

### Community 99 - "ref_node_crypto"
Cohesion: 0.05
Nodes (84): packedConsumerPnpmRepair(), sha256(), commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), assertEnrollable(), evidenceDirectory() (+76 more)

### Community 100 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 101 - "pr-observation-shape.ts"
Cohesion: 0.18
Nodes (20): githubPRDescription(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), ObservedPR, enumValue(), graphqlPR() (+12 more)

### Community 102 - "useLiveTiming.ts"
Cohesion: 0.24
Nodes (13): AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming(), liveTiming() (+5 more)

### Community 103 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 104 - "draft-provenance.ts"
Cohesion: 0.12
Nodes (24): DraftProvenance, draftStep(), draftWorker(), MaintenanceDraft, maintenanceDraftProvenance(), nativeBash(), need(), output() (+16 more)

### Community 105 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 106 - "GitHubOperations"
Cohesion: 0.29
Nodes (5): GitHubOperations, validateGitHubIssue(), Assessment, closeNativeRefresh(), fingerprint()

### Community 107 - "backup-stores.ts"
Cohesion: 0.11
Nodes (19): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextThread (+11 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 109 - "agents.ts"
Cohesion: 0.03
Nodes (90): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), READABLE_REPLY, slackSendPrompt(), slackVerifyPrompt() (+82 more)

### Community 110 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (67): currentOutbox(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys(), adoptDependabot(), adoptDependencyBot() (+59 more)

### Community 111 - "session-bridge.ts"
Cohesion: 0.14
Nodes (21): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK, BARE (+13 more)

### Community 112 - "state-parts.ts"
Cohesion: 0.18
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 113 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 114 - "Offices"
Cohesion: 0.13
Nodes (3): QuestionNotifications, InFlightOperations, Offices

### Community 115 - "source-review-boundary.ts"
Cohesion: 0.29
Nodes (13): assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext, overlaps(), parseInput(), physicalDirectory() (+5 more)

### Community 116 - "shared.ts"
Cohesion: 0.07
Nodes (48): placedAfter(), requeueSpentPreflight(), spentPreflightRefusal(), OwnerCloseoutBoard, coveredEffects(), originalWriterPull(), pendingCoveredBinding(), protectedAlertOriginal() (+40 more)

### Community 117 - "on-merge-sync.cjs"
Cohesion: 0.14
Nodes (29): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+21 more)

### Community 118 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (86): BaselineClaim, actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected(), Finding, findingFields, handoffFinding() (+78 more)

### Community 119 - "observed.ts"
Cohesion: 0.05
Nodes (78): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), officeKnowledgeSnapshot(), lessonForProject(), lessonInProject(), decideOfficeProposal() (+70 more)

### Community 120 - "original-git.ts"
Cohesion: 0.14
Nodes (35): Classification, fetchMissingTips(), Candidate, checkAdoption(), checkContinuationAdoption(), checkWriterAdoption(), Owner, admitMarkedPush() (+27 more)

### Community 121 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 122 - ".emit"
Cohesion: 0.05
Nodes (67): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+59 more)

### Community 123 - "lesson-selection.ts"
Cohesion: 0.08
Nodes (56): guidanceExcerpt(), digest(), LessonBrainAudit, LessonBrainOverlap, checkedProjectKey(), INSTALLED, installedLesson(), appliesAtStage() (+48 more)

### Community 124 - "credential-spans.ts"
Cohesion: 0.08
Nodes (33): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+25 more)

### Community 125 - "server/cli.ts"
Cohesion: 0.16
Nodes (8): [cmd,...rawArgs], AppTrialCommandIO, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 126 - "EffectIntent"
Cohesion: 0.06
Nodes (57): Write, GitHubFeaturePublisher, FeaturePublisher, PublicationReceipt, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+49 more)

### Community 127 - "ref_zod"
Cohesion: 0.14
Nodes (25): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+17 more)

### Community 128 - "Execute"
Cohesion: 0.29
Nodes (3): boundedOutput(), HistoryBudget, Execute

### Community 129 - "poll-timings.ts"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 130 - "digest"
Cohesion: 0.04
Nodes (80): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), inspect(), actionInventory(), NativeAction, passiveEvents (+72 more)

### Community 131 - "session-bridge.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 132 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 133 - "follow-production.ts"
Cohesion: 0.18
Nodes (20): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+12 more)

### Community 134 - "call-ledger.ts"
Cohesion: 0.27
Nodes (8): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, GitHubSource

### Community 135 - "launch-profile.ts"
Cohesion: 0.32
Nodes (8): captureWorkflowLog(), writerGap(), config(), ghLaunchProfile(), verify(), image(), ProfileGap, ReceiptReason

### Community 136 - "team-conversation-pump.ts"
Cohesion: 0.12
Nodes (32): assertConversationReadback(), finishLegacyItReadback(), finishSupersededReadback(), pump(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+24 more)

### Community 137 - "publish-pr.ts"
Cohesion: 0.08
Nodes (37): retryRead(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), pushArguments(), createdContentSha256(), MarkerObservation, commitlintRejection() (+29 more)

### Community 138 - "Store"
Cohesion: 0.06
Nodes (41): queueAttestedMetadataReview(), helperTelemetry(), nativeDeliveryReadbackCandidate(), reconcileNativeDelivery(), OfficeCapacity, actions, advanceRecovery(), Commit (+33 more)

### Community 139 - "project-bindings.ts"
Cohesion: 0.07
Nodes (47): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+39 more)

### Community 140 - "github-readiness.ts"
Cohesion: 0.06
Nodes (86): accountedWrite(), publishedHead(), sha(), assessDeliveryEligibility(), assertDeliveryMayMutate(), botAccount(), LABEL, readBotClosure() (+78 more)

### Community 141 - "recovery-ledger.ts"
Cohesion: 0.29
Nodes (9): completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), nativeDeliveryResolved(), reconcileRecoveryLedger(), commands(), SIGN_IN_SERVICE_TROUBLE, signInSteps() (+1 more)

### Community 142 - "session-context-file.ts"
Cohesion: 0.22
Nodes (13): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+5 more)

### Community 143 - "TicketJob"
Cohesion: 0.06
Nodes (47): namedRepairIds(), StageContext, dispatchLeadAssessment(), unadmitted(), mergedByOfficeBot(), acceptedConflictUpdate(), readAttestedLeadResult(), attestedMetadataAdvisories() (+39 more)

### Community 144 - "command"
Cohesion: 0.06
Nodes (75): ActionStores, citationFault(), CitationSchema, SourceVersions, sourceVersions(), inHistoryOf(), CompareMemory, compareMemory() (+67 more)

### Community 145 - "repair-tip.ts"
Cohesion: 0.36
Nodes (11): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+3 more)

### Community 146 - "session-scope.ts"
Cohesion: 0.19
Nodes (17): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+9 more)

### Community 147 - "JiraIssuePublisher"
Cohesion: 0.14
Nodes (7): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 148 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 149 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 150 - "plans.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, repoRoot(), walk(), association(), auditedDigests() (+19 more)

### Community 151 - "transport.ts"
Cohesion: 0.20
Nodes (7): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, supportedGh, DocumentMetadata, KnowledgeDocumentText

### Community 152 - "telemetry/report.ts"
Cohesion: 0.22
Nodes (15): telemetryRoute(), TelemetryRow, TelemetrySync, Acc, bump(), EASTERN, easternDay(), modelShares() (+7 more)

### Community 153 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 154 - "audit.ts"
Cohesion: 0.08
Nodes (44): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+36 more)

### Community 155 - "repair-publisher.ts"
Cohesion: 0.12
Nodes (8): TrialProvider, FollowIO, followRepair(), RepairAction, Access, repairPublisher(), RepairTransport, Request

### Community 156 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 157 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 158 - "push-credentials.ts"
Cohesion: 0.33
Nodes (10): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+2 more)

### Community 159 - "ServiceHealthPanel.tsx"
Cohesion: 0.16
Nodes (21): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), blockedSummary(), itAgent(), itDiagnostics() (+13 more)

### Community 160 - "ref_node_child_process"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 161 - "pre-tool-vendor-readback.ts"
Cohesion: 0.11
Nodes (39): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+31 more)

### Community 162 - "process.ts"
Cohesion: 0.10
Nodes (29): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch() (+21 more)

### Community 163 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (22): recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload (+14 more)

### Community 164 - "workflow-log/assignment.ts"
Cohesion: 0.44
Nodes (8): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt()

### Community 165 - "retire-backlogged.ts"
Cohesion: 0.14
Nodes (24): initialManualStart(), recordCandidateCleanup(), interruptedRemoval(), maintenanceCandidate(), moveAside(), moveBack(), purgeRemoved(), purging (+16 more)

### Community 166 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 167 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (28): assetDownloader(), attachmentKind(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+20 more)

### Community 168 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 169 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 170 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 171 - "connectWith"
Cohesion: 0.38
Nodes (5): connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 172 - "model-routes.ts"
Cohesion: 0.17
Nodes (14): CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL, CODEX_EFFORTS, CODEX_ROLES, qaPolicyRoute(), validModelSetting(), claudeArguments(), claudeRepairArguments() (+6 more)

### Community 173 - "installation-token.ts"
Cohesion: 0.11
Nodes (19): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, AppReadiness, serviceIdentity (+11 more)

### Community 175 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 176 - "admit-improvement.ts"
Cohesion: 0.09
Nodes (53): writerRefused(), writerSuccessor(), admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), fileLessonIssue() (+45 more)

### Community 177 - "LiveSession"
Cohesion: 0.31
Nodes (8): DesktopSessions, LiveSession, completeSessionCoverage(), desktopCoverageGap(), knownActivity(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 178 - "ref_node_path"
Cohesion: 0.06
Nodes (57): file, folder, logs, root, qualify(), readQuotaCandidate(), removeAdoptedClone(), Execute (+49 more)

### Community 179 - "excerpts.ts"
Cohesion: 0.33
Nodes (6): attemptArchive(), logArchiveLimit, descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory()

### Community 180 - "genuineGap"
Cohesion: 0.21
Nodes (12): apostropheEnd(), credentialSpans(), genuineGap(), labelBefore(), nameEnd(), nextAssignmentAt(), nonStringSpans(), ordered() (+4 more)

### Community 181 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 182 - "rate-limit-samples.ts"
Cohesion: 0.16
Nodes (9): credentialOptions(), iso(), of(), RateLimitSamples, Reading, reading(), readRateLimitHeaders(), Sample (+1 more)

### Community 184 - "json-layers.ts"
Cohesion: 0.25
Nodes (10): unitsFrom(), decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE (+2 more)

### Community 185 - "intent.ts"
Cohesion: 0.09
Nodes (32): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+24 more)

### Community 186 - "workflow-log/capture.ts"
Cohesion: 0.12
Nodes (26): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+18 more)

### Community 187 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 188 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (55): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, boundaryCrossed(), Crossing (+47 more)

### Community 189 - "recover-source-scan.ts"
Cohesion: 0.12
Nodes (24): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, digest(), manifest (+16 more)

### Community 190 - "evidence-text.ts"
Cohesion: 0.80
Nodes (4): evidenceText(), field(), jsonString(), opening()

### Community 191 - "call-scope.ts"
Cohesion: 0.08
Nodes (34): graphqlCounts(), bindGitHubRunner(), boundGitHubRunner(), currentGitHubOperation(), currentGitHubProject(), currentGitHubSource(), githubCli(), GitHubOperation (+26 more)

### Community 192 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 193 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 197 - "bare-value.ts"
Cohesion: 0.25
Nodes (13): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+5 more)

### Community 198 - "marker-correction-task.ts"
Cohesion: 0.09
Nodes (41): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), assertCorrectionCheckout(), bindCorrectionClaim(), correctionInstruction() (+33 more)

### Community 199 - "defaultPickupStatus"
Cohesion: 0.13
Nodes (22): defaultPickupStatus(), closingPull(), assignProducedIssue(), ProducedIssue, Result, Handoff, independentBrainIssueHandoff(), unrelatedStoppedNightly() (+14 more)

### Community 200 - "repair-session-receipt.ts"
Cohesion: 0.35
Nodes (6): files(), invalid(), priorSessions(), rollouts(), sessionReceipt(), ClaudeStream

### Community 201 - "Outbox.tsx"
Cohesion: 0.06
Nodes (51): knowledgeOutbox(), officeDate(), checkpointWorkHistory(), runStatusLabels, SendMessage, DAYS, dueLessonDecisions(), easternWeek() (+43 more)

### Community 203 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 204 - "routing.js"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 212 - "closeout-recovery.ts"
Cohesion: 0.08
Nodes (51): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+43 more)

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
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `covered-alert/observe.ts`, `worker-runtime.ts`, `metadata-admission.ts`, `store.ts`, `HistoryRefusal`, `coordination.ts`, `workKey`, `OfficeSnapshot`, `write-boundary.ts`, `github-delivery.ts`, `sign-in-unpark.ts`, `deliveryInputSha256`, `currentAssignment`, `outbox.ts`, `resume-arrivals.ts`, `investigations/ledger.ts`, `work.ts`, `follow-operations.ts`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `conversations/conversations.ts`, `features/workflow.ts`, `service-health.ts`, `deploy.ts`, `board-preflight.ts`, `incidents.ts`, `scheduled-work.ts`, `activeEffectId`, `engine.ts`, `owned-artifact.ts`, `pr-observation-graphql.ts`, `ref_node_sqlite`, `ticket-stage-runner.ts`, `knowledge-snapshot.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `trial-proof.ts`, `holdReason`, `read-only-stop.ts`, `cost-ledger.ts`, `readBoundedNoFollowSync`, `marker-correction.ts`, `restart-writer.ts`, `follow-checkpoint.ts`, `.getEffect`, `repair-activation.ts`, `tracking-issue.ts`, `display-check.ts`, `run-retrospective.ts`, `bound-writer.ts`, `scheduled-captures.ts`, `retrospective-subject.ts`, `blocker-followups.ts`, `run-accounting.ts`, `time-scope.ts`, `reconcileGitHubWrite`, `brain-maintenance.ts`, `link-draft-issue.ts`, `projects.ts`, `unsent-time.ts`, `daily-cto.ts`, `trial-comment.ts`, `jira-time.ts`, `github-check-selection.ts`, `failed-native-archive.ts`, `recover-it-handoff.ts`, `requireProof`, `enrollment-gate.ts`, `time-readback.ts`, `classify-marked-commits.ts`, `jiraBinding`, `validate-stage.ts`, `knowledge.ts`, `request-contract.ts`, `ref_node_crypto`, `observe-github-merges.ts`, `draft-provenance.ts`, `GitHubOperations`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `state-parts.ts`, `Offices`, `source-review-boundary.ts`, `shared.ts`, `accessibility-sources.ts`, `observed.ts`, `original-git.ts`, `.emit`, `lesson-selection.ts`, `EffectIntent`, `ref_zod`, `digest`, `session-bridge.ts`, `follow-production.ts`, `team-conversation-pump.ts`, `publish-pr.ts`, `project-bindings.ts`, `github-readiness.ts`, `recovery-ledger.ts`, `TicketJob`, `command`, `JiraIssuePublisher`, `telemetry/report.ts`, `repair-publisher.ts`, `push-credentials.ts`, `ServiceHealthPanel.tsx`, `pre-tool-vendor-readback.ts`, `workflow-log/assignment.ts`, `retire-backlogged.ts`, `ticket-evidence.ts`, `jira-attempts.ts`, `admit-improvement.ts`, `ref_node_path`, `intent.ts`, `workflow-log/capture.ts`, `judge-resumes.ts`, `recover-source-scan.ts`, `marker-correction-task.ts`, `defaultPickupStatus`, `closeout-recovery.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `covered-alert/observe.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09783368273934312 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `command` to `covered-alert/observe.ts`, `worker-runtime.ts`, `digest`, `session-bridge.ts`, `repair-session.ts`, `coordination.ts`, `workKey`, `publish-pr.ts`, `Store`, `project-bindings.ts`, `github-delivery.ts`, `github-readiness.ts`, `currentAssignment`, `repair-tip.ts`, `JiraIssuePublisher`, `follow-operations.ts`, `features/workflow.ts`, `wiki-check.ts`, `index.ts`, `service-health.ts`, `deploy.ts`, `pre-tool-vendor-readback.ts`, `command-registry.ts`, `source-scan-archive.ts`, `activeEffectId`, `retire-backlogged.ts`, `engine.ts`, `ticket-evidence.ts`, `process.ts`, `ticket-stage-runner.ts`, `knowledge-snapshot.ts`, `maintenance/maintenance.ts`, `follow-deploy.ts`, `cms-handoff/capture.ts`, `admit-improvement.ts`, `trial-proof.ts`, `ref_node_path`, `connectWith`, `cost-ledger.ts`, `readBoundedNoFollowSync`, `marker-correction.ts`, `restart-writer.ts`, `follow-checkpoint.ts`, `intent.ts`, `.getEffect`, `repair-activation.ts`, `rate-limit-samples.ts`, `recover-source-scan.ts`, `display-check.ts`, `bound-writer.ts`, `call-scope.ts`, `defaultPickupStatus`, `brain-maintenance.ts`, `link-draft-issue.ts`, `unsent-time.ts`, `jira-time.ts`, `failed-native-archive.ts`, `closeout-recovery.ts`, `requireProof`, `candidate-build.ts`, `time-readback.ts`, `jiraBinding`, `validate-stage.ts`, `knowledge.ts`, `GitHubOperations`, `agents.ts`, `assignment-poll.ts`, `session-bridge.ts`, `accessibility-sources.ts`, `observed.ts`, `original-git.ts`, `.emit`, `EffectIntent`, `ref_zod`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `worker-runtime.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07896575821104122 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `covered-alert/observe.ts`, `digest`, `store.ts`, `metadata-admission.ts`, `HistoryRefusal`, `coordination.ts`, `workKey`, `OfficeSnapshot`, `write-boundary.ts`, `publish-pr.ts`, `team-conversation-pump.ts`, `github-delivery.ts`, `github-readiness.ts`, `deliveryInputSha256`, `currentAssignment`, `sign-in-unpark.ts`, `outbox.ts`, `resume-arrivals.ts`, `Store`, `App.tsx`, `stopped-record.ts`, `hasUncertainEffects`, `metadata-recheck-cards.ts`, `service-health.ts`, `board-preflight.ts`, `incidents.ts`, `scheduled-work.ts`, `activeEffectId`, `retire-backlogged.ts`, `workflow-log/assignment.ts`, `owned-artifact.ts`, `ticket-stage-runner.ts`, `holdReason`, `ref_node_path`, `marker-correction.ts`, `restart-writer.ts`, `MaintenanceRun`, `workflow-log/capture.ts`, `tracking-issue.ts`, `run-retrospective.ts`, `call-scope.ts`, `bound-writer.ts`, `retrospective-subject.ts`, `marker-correction-task.ts`, `reconcileGitHubWrite`, `officeTime`, `link-draft-issue.ts`, `Outbox.tsx`, `trial-comment.ts`, `github-check-selection.ts`, `recovery-read-scope.ts`, `closeout-recovery.ts`, `enrollment-gate.ts`, `validate-stage.ts`, `observe-github-merges.ts`, `draft-provenance.ts`, `agents.ts`, `assignment-poll.ts`, `shared.ts`, `original-git.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `metadata-admission.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06309642501068224 - nodes in this community are weakly interconnected._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0528169014084507 - nodes in this community are weakly interconnected._