# Graph Report - the-office  (2026-12-14)

## Corpus Check
- 1942 files · ~879,827 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 10826 nodes · 50681 edges · 227 communities (220 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1545 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a22e6f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- queue-repairs.ts
- ownedPath
- GitHubDelivery
- TicketJob
- decide-review.ts
- digest
- followRepair
- Store
- index.tsx
- holdReason
- run-retrospective.ts
- metadata-recheck-cards.ts
- deploy.ts
- shared.ts
- App.tsx
- weekly-rollup.ts
- offices.ts
- observed.ts
- decide-review.ts
- workKey
- MapView.tsx
- repair-activation.ts
- features/workflow.ts
- ref_zod
- linked-pickup.ts
- authorization.ts
- knowledge.ts
- coordination-pump.ts
- EffectIntent
- marker-correction.ts
- artifact
- instruction-coverage.ts
- read-inventory.ts
- recover-native.ts
- resume-arrivals.ts
- assignment-poll.ts
- lesson-selection.ts
- local-config.ts
- accessibility-sources.ts
- ref_node_sqlite
- agents.ts
- Ticket
- trial-proof.ts
- delivery-repairs.ts
- records.ts
- incidents.ts
- credential-spans.ts
- requireProof
- remove-candidate.ts
- wait-idle.ts
- report-evidence.ts
- enrollment-gate.ts
- stopped-record.ts
- icons.tsx
- projects.ts
- pr-observation-graphql.ts
- scheduled-work.ts
- service-health.ts
- project-bindings-config.ts
- assignments.ts
- tracking-issue.ts
- repair-session.ts
- command-registry.ts
- cms-handoff/capture.ts
- alert-issue.ts
- ref_node_crypto
- process.ts
- OfficeScene.tsx
- github-calls.ts
- audit.ts
- api-routes.ts
- coordination.ts
- readBoundedBytesNoFollowSync
- hours-history.ts
- blocker-followups.ts
- publish-pr.ts
- saved-prerequisite-handoff.ts
- metered-runner.ts
- http/commands.ts
- redactEvidence
- original-git.ts
- release-marker-stop.ts
- telemetry.ts
- trial-github.ts
- incidents/routes.ts
- delivery-retry.ts
- github.ts
- pre-tool-vendor-readback.ts
- workflow-log/capture.ts
- features/publication.ts
- source-review-evidence.ts
- sanitize
- scheduler.ts
- outbox.ts
- goal-reviews.ts
- source-scan-archive.ts
- own-work.ts
- projectPolicy
- state-parts.ts
- classify-marked-commits.ts
- command
- .emit
- pr-observation-graphql.ts
- snapshot-stores.ts
- work.ts
- jira-stage.ts
- run-accounting.ts
- observe-github-merges.ts
- audit-plan-candidates.cjs
- jira-time.ts
- common.cjs
- routing.cjs
- HistoryRefusal
- JiraIssuePublisher
- Outbox.tsx
- ref_node_child_process
- audit-plan-candidates.cjs
- original-writer.ts
- session-context-client.ts
- session-bridge.ts
- session-context-client.ts
- control-store.ts
- engine.ts
- service-plist.ts
- publish-refresh.cjs
- judge-resumes.ts
- QuestionStepper.tsx
- enrollment-gate.ts
- transport.ts
- request.ts
- supersedingDelivery
- dependency-bots/adopt.ts
- index.ts
- ref_node_path
- digest
- harness-baseline.ts
- session-context-file.ts
- viewer.js
- maintenance/maintenance.ts
- turn.ts
- archive-plan.cjs
- run.ts
- conversations/slack.ts
- source-review-boundary.ts
- failed-native-archive.ts
- .getEffect
- it-specialist.ts
- preferences-store.ts
- spawn-command.ts
- prewriter.ts
- features.ts
- initiative/candidate.ts
- Execute
- session-scope.ts
- run-retrospective.ts
- session-scope.ts
- recorded-gh-command.ts
- recover-source-scan.ts
- controller-runtime.ts
- recovery-route.ts
- pnpm-age-violation.ts
- installation-token.ts
- ref_node_crypto
- telemetry/report.ts
- timed-statements.ts
- excerpts.ts
- reconcile-merges.cjs
- RecoveryReadEvidence
- classify-marked-commits.ts
- poll-timings.ts
- TicketJob
- on-merge-sync.cjs
- ITDeskBlockers.tsx
- review-run.ts
- move-aside.ts
- draft-provenance.ts
- follow-production.ts
- vendor-readback-action.ts
- recover-it-handoff.ts
- bareSpans
- admit-improvement.ts
- http/context.ts
- serve-graph.cjs
- DeploymentFence
- release-marker-policy.ts
- validate_pr_body.cjs
- compare-handoffs.ts
- record-push.ts
- deploy-command.ts
- claude-session-inventory.ts
- original-evidence.ts
- json-layers.ts
- sign-in-unpark.ts
- serve-graph.cjs
- trial-checkpoint.ts
- unit-test-scope.mjs
- quota-writer-attribution.ts
- restoreInPlace
- it-report.ts
- dates.cjs
- LoadingState
- dependabot-tracker-timeline.ts
- interrupted-work-recovery.ts
- repair-session-receipt.ts
- repair-tip.ts
- recover-read-only.ts
- candidate-sandbox.ts
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- checkout-status.ts
- acl_record
- routing.js
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- bare-value.ts
- LessonCard.tsx
- RepairAction
- candidate-workspace.ts
- lesson-issue-ready.ts
- context-failure-transport.ts
- validate_wiki_pr_body.cjs
- reuse-quality.mjs
- incident-command.ts
- workflow-recovery-audit.ts
- codex.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 755 edges
2. `TicketJob` - 417 edges
3. `digest()` - 332 edges
4. `command()` - 236 edges
5. `GitHubDelivery` - 218 edges
6. `holdReason()` - 195 edges
7. `currentAssignment()` - 170 edges
8. `workKey()` - 159 edges
9. `OfficeSnapshot` - 157 edges
10. `StageResult` - 147 edges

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

## Communities (227 total, 7 thin omitted)

### Community 0 - "queue-repairs.ts"
Cohesion: 0.09
Nodes (41): assertDeliveryMayMutate(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+33 more)

### Community 1 - "ownedPath"
Cohesion: 0.08
Nodes (60): activationAuditResponseSchema(), ActivationAuditSchema, applySourceConfiguration(), assertSourceConfiguration(), cancelUnusedSourceReservation(), Hash, Proposal, reconcileActivation() (+52 more)

### Community 2 - "GitHubDelivery"
Cohesion: 0.05
Nodes (84): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+76 more)

### Community 3 - "TicketJob"
Cohesion: 0.08
Nodes (102): officeDate(), officeTime(), FeatureList(), itFollowUpView(), sessionVisibilityCopy(), date(), ITFollowUps(), reportHistory() (+94 more)

### Community 4 - "decide-review.ts"
Cohesion: 0.05
Nodes (99): scratchInstructions(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), recordJobApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput, SuppliedInstructions (+91 more)

### Community 5 - "digest"
Cohesion: 0.05
Nodes (112): runHarnessStage(), acceptedConflictUpdate(), Binding, Content, matchesAttestedRevision(), matchesAttestedWrite(), verifyAttestedPostWrite(), attestedDescriptionProof() (+104 more)

### Community 6 - "followRepair"
Cohesion: 0.13
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), FollowIO, followRepair() (+1 more)

### Community 7 - "Store"
Cohesion: 0.04
Nodes (154): ConversationRetry, resumeBasePreflightBoard(), recheckBasePreflight(), requeueSpentPreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove() (+146 more)

### Community 8 - "index.tsx"
Cohesion: 0.06
Nodes (81): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), FeatureOverview(), FeatureWorkspace(), FeatureWorkspaceProps, phases (+73 more)

### Community 9 - "holdReason"
Cohesion: 0.06
Nodes (83): readBoundRecovery(), readBoundResult(), inspect(), pendingQuotaWriter(), hasOrdinaryLaneWrite(), coveredAuthority(), coveringOwner(), deliveryAdmission() (+75 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.07
Nodes (74): bindLegacyRetries(), LEGACY_LIMIT, learningDigest(), captureLearning(), recordLearningOpportunity(), baselined(), baselineLearning(), expireLearningPackets() (+66 more)

### Community 11 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (103): effectIdGuard(), AdmissionOwners, admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything() (+95 more)

### Community 12 - "deploy.ts"
Cohesion: 0.08
Nodes (70): runningRevision(), runningRevision(), Body, DeploymentFenceState, fenceTokenDigest(), runtimeRevision(), abandon(), advance() (+62 more)

### Community 13 - "shared.ts"
Cohesion: 0.06
Nodes (59): readQuotaCandidate(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), outputs, quotaObserver(), quotaOriginal(), originalQuotaReceipts() (+51 more)

### Community 14 - "App.tsx"
Cohesion: 0.04
Nodes (77): createConversationDrafts(), BrainDrawer(), Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start() (+69 more)

### Community 15 - "weekly-rollup.ts"
Cohesion: 0.10
Nodes (34): expireLessons(), expiring(), graduateLessons(), graduating(), queueLessonIssueCheck(), retire(), retainLesson(), Kind (+26 more)

### Community 16 - "offices.ts"
Cohesion: 0.06
Nodes (33): QuestionNotifications, connectInitiative(), knowledgeSnapshot(), officeKnowledgeSnapshot(), visibleHeldLesson(), leadershipContext(), checkedProjectKey(), lessonForProject() (+25 more)

### Community 17 - "observed.ts"
Cohesion: 0.05
Nodes (90): DeclaredReviewInput, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), knowledgeChatPrompt(), chatRecords() (+82 more)

### Community 18 - "decide-review.ts"
Cohesion: 0.05
Nodes (105): jiraQueueProgress(), clockOptions, day, Instant, milliseconds, minutes, seconds, deliveryRoles (+97 more)

### Community 19 - "workKey"
Cohesion: 0.09
Nodes (57): savedActivationFailure(), assertPostConflictFiles(), assertPostConflictOwnership(), completedConflictDraftCandidate(), postConflictPreparationEvidence(), readPostConflictPreparationFacts(), reconcileCompletedConflictDraft(), routeReadyPostConflictPublication() (+49 more)

### Community 20 - "MapView.tsx"
Cohesion: 0.04
Nodes (83): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, Activity(), ActivityTimeline(), BrainWorkspace() (+75 more)

### Community 21 - "repair-activation.ts"
Cohesion: 0.06
Nodes (82): harnessMergeAttempted(), mergeEffects(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject (+74 more)

### Community 22 - "features/workflow.ts"
Cohesion: 0.07
Nodes (56): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+48 more)

### Community 23 - "ref_zod"
Cohesion: 0.04
Nodes (140): actionFacts(), displayBinding(), displayBySubject(), displayFailure(), displayIncident(), isDisplayRecovery(), parseUniqueJson(), incidentId() (+132 more)

### Community 24 - "linked-pickup.ts"
Cohesion: 0.08
Nodes (76): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+68 more)

### Community 25 - "authorization.ts"
Cohesion: 0.16
Nodes (24): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), gitRead(), verifiedReferences(), narrowScope(), safePath() (+16 more)

### Community 26 - "knowledge.ts"
Cohesion: 0.07
Nodes (50): assignmentQuery(), clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes() (+42 more)

### Community 27 - "coordination-pump.ts"
Cohesion: 0.09
Nodes (53): MergeNotifications, reconcileNoticeConfirmations(), ATTEMPT_DELAYS_MS, implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim() (+45 more)

### Community 28 - "EffectIntent"
Cohesion: 0.07
Nodes (44): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, number(), same(), closingPull() (+36 more)

### Community 29 - "marker-correction.ts"
Cohesion: 0.11
Nodes (39): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), correctionChecks() (+31 more)

### Community 30 - "artifact"
Cohesion: 0.09
Nodes (49): effectId, input, sha256, verifyOriginalLead(), completedPreparation(), allowed, continuationNativeReview(), continuationReviewArtifacts() (+41 more)

### Community 31 - "instruction-coverage.ts"
Cohesion: 0.22
Nodes (21): checkExistingWork(), completedRepairCoverage(), ExistingWork, improvementConflict(), knownImprovement(), instructionConflict(), lessonIssueInRepository(), lessonIssueIntent() (+13 more)

### Community 32 - "read-inventory.ts"
Cohesion: 0.08
Nodes (57): INVENTORY_FILE, deployLockPath(), writeDurableIfAbsent(), releasePaths(), restoreInventory(), approvedReview(), approvedTargets(), checked() (+49 more)

### Community 33 - "recover-native.ts"
Cohesion: 0.09
Nodes (33): BrainStatusSchema, identity, acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, nativeReadbackOwner(), verified, PublishedPR (+25 more)

### Community 34 - "resume-arrivals.ts"
Cohesion: 0.10
Nodes (69): ReleasedBy, DeliveryAuthorityInput, canonical(), assessResumes(), Standing, CheckpointEligibility, checkpointEligibility(), admitAssignmentResume() (+61 more)

### Community 35 - "assignment-poll.ts"
Cohesion: 0.06
Nodes (57): currentOutbox(), cleanupDue(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+49 more)

### Community 36 - "lesson-selection.ts"
Cohesion: 0.09
Nodes (52): AssignmentHints, common, problems, products, relevantNote(), tokens(), vocabulary, BrainNote (+44 more)

### Community 37 - "local-config.ts"
Cohesion: 0.06
Nodes (56): assertFeaturePlanningConfig(), escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), intakeMembership(), projectListScope() (+48 more)

### Community 38 - "accessibility-sources.ts"
Cohesion: 0.10
Nodes (41): disqualifiedPlacements, initialBacklogStatus(), boardStatusIdentity(), original(), actionable(), affectedScopes, assertActionableFinding(), assignedAsExpected() (+33 more)

### Community 39 - "ref_node_sqlite"
Cohesion: 0.09
Nodes (55): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+47 more)

### Community 40 - "agents.ts"
Cohesion: 0.06
Nodes (49): HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, ApproachSchema, declaredReviewInputSchema, featureDeliveryContext(), implementationWorkerContext(), RefusedQAResult, savedStageCompletion() (+41 more)

### Community 41 - "Ticket"
Cohesion: 0.05
Nodes (91): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+83 more)

### Community 42 - "trial-proof.ts"
Cohesion: 0.16
Nodes (32): canonicalDigest(), changeDigest(), appTrial(), preview(), qualify(), reconcile(), verify(), checked() (+24 more)

### Community 43 - "delivery-repairs.ts"
Cohesion: 0.08
Nodes (46): Execute, installDependencies(), major(), removeAdoptedClone(), namedRepairIds(), HarnessControl, withHarnessWork(), Check (+38 more)

### Community 44 - "records.ts"
Cohesion: 0.18
Nodes (25): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+17 more)

### Community 45 - "incidents.ts"
Cohesion: 0.05
Nodes (90): WriterEvidence, currentContract(), Finding, finding(), readback, Source, stoppedAction(), unknown (+82 more)

### Community 46 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 47 - "requireProof"
Cohesion: 0.07
Nodes (61): OPERATOR_LOGIN, BranchQuality, branchQuality(), Candidate, completedJobs(), latest(), observedCreation(), PublicationWindow (+53 more)

### Community 48 - "remove-candidate.ts"
Cohesion: 0.10
Nodes (33): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+25 more)

### Community 49 - "wait-idle.ts"
Cohesion: 0.40
Nodes (4): Health, IdleObservation, IdleResult, WaitIdleInput

### Community 50 - "report-evidence.ts"
Cohesion: 0.18
Nodes (20): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+12 more)

### Community 51 - "enrollment-gate.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest() (+44 more)

### Community 52 - "stopped-record.ts"
Cohesion: 0.09
Nodes (47): capabilityBlockedReviews(), latestReviews(), decidedFor(), boundedEvidence(), normalizeCause(), IncidentCollector, COLLECTORS, SOURCE_OF (+39 more)

### Community 53 - "icons.tsx"
Cohesion: 0.08
Nodes (47): TelemetryReport, LiveAnchor, activity, modes, TeamSettings(), TrialSummary(), AzureBuild, BreakdownTable() (+39 more)

### Community 54 - "projects.ts"
Cohesion: 0.05
Nodes (65): [id, job, ...extra], project, ctoChatPrompt(), READABLE_REPLY, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, followupAction() (+57 more)

### Community 55 - "pr-observation-graphql.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 56 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (44): readOnlyHistory(), vendorReadbackConversationHistory(), deliverySlot(), Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, withAmendmentOwnership() (+36 more)

### Community 57 - "service-health.ts"
Cohesion: 0.10
Nodes (26): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+18 more)

### Community 58 - "project-bindings-config.ts"
Cohesion: 0.07
Nodes (81): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text() (+73 more)

### Community 59 - "assignments.ts"
Cohesion: 0.08
Nodes (28): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+20 more)

### Community 60 - "tracking-issue.ts"
Cohesion: 0.10
Nodes (39): ensureTrackingIssue(), findTrackingIssue(), issueTarget(), ownTracking(), receipt(), TrackingIssue, trackingIssueAuthor(), trackingIssueBody() (+31 more)

### Community 61 - "repair-session.ts"
Cohesion: 0.09
Nodes (38): workerPolicy, exclusive, held(), codexLogin(), evidence(), repairAvailability(), RepairQualification, repairSession() (+30 more)

### Community 62 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 63 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (57): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+49 more)

### Community 64 - "alert-issue.ts"
Cohesion: 0.09
Nodes (44): coveredIssueReadback(), closure(), comment(), AlertIssue, alertIssueBody(), alertIssueTitle(), alertMarker(), closeAlertIssue() (+36 more)

### Community 65 - "ref_node_crypto"
Cohesion: 0.09
Nodes (51): commentId(), CommentIntent, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), ProofComment (+43 more)

### Community 66 - "process.ts"
Cohesion: 0.04
Nodes (62): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation() (+54 more)

### Community 67 - "OfficeScene.tsx"
Cohesion: 0.08
Nodes (62): displayAgentTask(), githubStageLabels, withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+54 more)

### Community 68 - "github-calls.ts"
Cohesion: 0.11
Nodes (10): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, serviceAppPrincipals, QuotaGovernor, iso(), of() (+2 more)

### Community 69 - "audit.ts"
Cohesion: 0.20
Nodes (18): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+10 more)

### Community 70 - "api-routes.ts"
Cohesion: 0.14
Nodes (22): assertQuestionVisibility(), featureRoute(), implementationPreview(), implementationContinuationRoute(), goalHistory(), apiRoute(), codeGraphBlob(), exec (+14 more)

### Community 71 - "coordination.ts"
Cohesion: 0.06
Nodes (20): savePickup(), completeNativeCheckpoint(), queueCheckpointRetry(), readBackCheckpoint(), resumeRepairedMaintenance(), retryCheckpoint(), validateNativeContinuation(), checkpointWindow() (+12 more)

### Community 72 - "readBoundedBytesNoFollowSync"
Cohesion: 0.06
Nodes (55): ActionFact, ActionFactSchema, incident, ledger, ObservedIncident, Owners, RecoveryTarget, subject (+47 more)

### Community 73 - "hours-history.ts"
Cohesion: 0.10
Nodes (38): Attempt, correctHours(), HoursGrant, HoursResult, matches(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+30 more)

### Community 74 - "blocker-followups.ts"
Cohesion: 0.08
Nodes (61): acceptedCompletionResolution(), investigationCandidates(), investigationId(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE, followUpSourceResolution(), investigatesFollowUp(), investigationFollowUps() (+53 more)

### Community 75 - "publish-pr.ts"
Cohesion: 0.08
Nodes (44): retryRead(), harnessStageResult(), receipt(), publishedClosingIssues(), commentAuthor(), creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit() (+36 more)

### Community 76 - "saved-prerequisite-handoff.ts"
Cohesion: 0.11
Nodes (32): checkAdoption(), blob(), Execute, inspectPartialWorktree(), partialLocalCleanupCandidate(), partialLocalCleanupKey(), requireProof(), statIdentity() (+24 more)

### Community 77 - "metered-runner.ts"
Cohesion: 0.08
Nodes (48): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+40 more)

### Community 78 - "http/commands.ts"
Cohesion: 0.08
Nodes (40): ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+32 more)

### Community 79 - "redactEvidence"
Cohesion: 0.07
Nodes (44): citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS, DISMISSAL_REASON, DismissalFacts (+36 more)

### Community 80 - "original-git.ts"
Cohesion: 0.16
Nodes (34): Classification, fetchMissingTips(), admitMarkedPush(), Candidate, MarkerObservation, hasCommit(), isSha(), Options (+26 more)

### Community 81 - "release-marker-stop.ts"
Cohesion: 0.13
Nodes (28): attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop(), recordReturn() (+20 more)

### Community 82 - "telemetry.ts"
Cohesion: 0.09
Nodes (30): CodexRollout, CacheWriteDuration, CODEX_ROWS, codexPriceRef(), ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL (+22 more)

### Community 83 - "trial-github.ts"
Cohesion: 0.08
Nodes (43): KeychainKeySource, Execute, keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, operatorRollbackCredential() (+35 more)

### Community 84 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (93): ActionStores, displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes (+85 more)

### Community 85 - "delivery-retry.ts"
Cohesion: 0.07
Nodes (78): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightClaim(), liveBasePreflightClaim() (+70 more)

### Community 86 - "github.ts"
Cohesion: 0.07
Nodes (38): boardReadFailure(), withGitHubOperation(), GitHubMonitor, responseBody(), Field, issueBoardValue(), Option, Project (+30 more)

### Community 87 - "pre-tool-vendor-readback.ts"
Cohesion: 0.07
Nodes (50): Hash, MaintenanceReadback, names, prepareMaintenanceReadback(), Receipt, Text, historicalApprovals, HistoricalCommandPair (+42 more)

### Community 88 - "workflow-log/capture.ts"
Cohesion: 0.09
Nodes (33): auditGhOptions, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+25 more)

### Community 89 - "features/publication.ts"
Cohesion: 0.14
Nodes (11): featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity(), FeatureReviewRunner, FeatureWorkflow (+3 more)

### Community 90 - "source-review-evidence.ts"
Cohesion: 0.12
Nodes (32): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+24 more)

### Community 91 - "sanitize"
Cohesion: 0.05
Nodes (71): assertConversationReadback(), ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff() (+63 more)

### Community 92 - "scheduler.ts"
Cohesion: 0.17
Nodes (13): PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied() (+5 more)

### Community 93 - "outbox.ts"
Cohesion: 0.07
Nodes (40): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), projectOutbox(), item() (+32 more)

### Community 94 - "goal-reviews.ts"
Cohesion: 0.10
Nodes (25): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DailyResultSchema, DeliveryJob, EvidenceRefSchema (+17 more)

### Community 95 - "source-scan-archive.ts"
Cohesion: 0.06
Nodes (66): readRetainedSource(), recoverSourceScan(), CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture() (+58 more)

### Community 96 - "own-work.ts"
Cohesion: 0.12
Nodes (24): nextAttemptAt(), consecutiveReadOnlyStops(), readOnlyStop(), dueRetry(), leftToPerson, miss(), misses(), retryReadOnlyStops() (+16 more)

### Community 97 - "projectPolicy"
Cohesion: 0.09
Nodes (37): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, captureEvidence, cmsHandoffHistory(), CmsHandoffObservation (+29 more)

### Community 98 - "state-parts.ts"
Cohesion: 0.19
Nodes (10): redactedText(), LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize() (+2 more)

### Community 99 - "classify-marked-commits.ts"
Cohesion: 0.10
Nodes (44): boundGitHubRunner(), currentGitHubProject(), currentGitHubSource(), githubCli(), gitHubSourcePinned(), scopes, STAGES, PollOutcome (+36 more)

### Community 100 - "command"
Cohesion: 0.05
Nodes (67): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+59 more)

### Community 101 - ".emit"
Cohesion: 0.05
Nodes (69): reconcileConversation(), recoverCTOInput(), closeoutReceipt(), queueAttestedMetadataReview(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+61 more)

### Community 102 - "pr-observation-graphql.ts"
Cohesion: 0.09
Nodes (46): ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, ObservedPR, readOpenPRs(), commitOf() (+38 more)

### Community 103 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 104 - "work.ts"
Cohesion: 0.10
Nodes (24): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+16 more)

### Community 105 - "jira-stage.ts"
Cohesion: 0.05
Nodes (63): jiraChatPrompt(), movedHeadNote(), jiraReadbackPrompt(), jiraReconcilePrompt(), plainResume(), jiraStagePrompt(), resolvedDecisionNote(), stageInstructions (+55 more)

### Community 106 - "run-accounting.ts"
Cohesion: 0.12
Nodes (24): BoundedRead, readBoundedNoFollow(), comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, codexHome() (+16 more)

### Community 107 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 108 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+23 more)

### Community 109 - "jira-time.ts"
Cohesion: 0.07
Nodes (48): health(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+40 more)

### Community 110 - "common.cjs"
Cohesion: 0.11
Nodes (36): connections(), fs, main(), path, crypto, ensureInside(), { execFileSync }, fs (+28 more)

### Community 111 - "routing.cjs"
Cohesion: 0.14
Nodes (27): main(), parseArgs(), usage(), adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY (+19 more)

### Community 112 - "HistoryRefusal"
Cohesion: 0.10
Nodes (46): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+38 more)

### Community 113 - "JiraIssuePublisher"
Cohesion: 0.15
Nodes (7): JiraFeaturePublisher, contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 114 - "Outbox.tsx"
Cohesion: 0.04
Nodes (76): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, SendMessage, DAYS (+68 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.12
Nodes (37): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), measureHours(), publishableEntry() (+29 more)

### Community 116 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 117 - "original-writer.ts"
Cohesion: 0.11
Nodes (23): project, [projectId, jobId, ...extra], actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, assessmentDomain (+15 more)

### Community 118 - "session-context-client.ts"
Cohesion: 0.12
Nodes (22): readTranscript, claudeScopeParser(), claudeSessionScope(), codexSessionContext(), readRollout, unpackContextFailure(), ContextThread, contextThread() (+14 more)

### Community 119 - "session-bridge.ts"
Cohesion: 0.11
Nodes (28): claudeSessionContext(), codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata() (+20 more)

### Community 120 - "session-context-client.ts"
Cohesion: 0.12
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), { execFileSync }, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "control-store.ts"
Cohesion: 0.06
Nodes (26): DailyCTO, EvidenceRequestConflict, dailyReviewPrompt(), reviewWeekday(), Briefing, saveReviewBriefing(), SeenReports, WAITING (+18 more)

### Community 122 - "engine.ts"
Cohesion: 0.06
Nodes (33): ResumeProject, AzureMonitor, correlatedBuild(), enableNightly(), Assessment, drainMaintenance(), reconcileMaintenance(), requestMaintenance() (+25 more)

### Community 123 - "service-plist.ts"
Cohesion: 0.13
Nodes (23): BUILD_ENV, buildRelease(), BuildReleaseOptions, Execute, pinnedVersions(), compare(), parts(), satisfiesRange() (+15 more)

### Community 124 - "publish-refresh.cjs"
Cohesion: 0.10
Nodes (25): detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex(), changedPaths(), { execFileSync }, files (+17 more)

### Community 125 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (61): FixIdentity, absent(), IncidentLedger, isOpen(), bound, Boundary, Payload, Recorded (+53 more)

### Community 126 - "QuestionStepper.tsx"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 127 - "enrollment-gate.ts"
Cohesion: 0.36
Nodes (15): currentApproval(), featureGate(), predecessorComplete(), automaticIntakeWait(), recoveryHeld(), DeliveryPreflight, deliveryPreflight(), handoffBinding() (+7 more)

### Community 128 - "transport.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, Original, attemptTimestamp(), graphifyPath, id (+14 more)

### Community 129 - "request.ts"
Cohesion: 0.09
Nodes (64): accountedWrite(), publishedHead(), sha(), readRepo(), observeAutomationConflict(), assertAutomationEffects(), automationMergePolicy(), observeAutomationMerge() (+56 more)

### Community 130 - "supersedingDelivery"
Cohesion: 0.15
Nodes (17): finishLegacyItReadback(), finishSupersededReadback(), projectSlackDeliveries(), Input, supersedeSlackDelivery(), replacementContext(), slackFingerprint(), supersedingDelivery() (+9 more)

### Community 131 - "dependency-bots/adopt.ts"
Cohesion: 0.11
Nodes (33): readBackOrThrow(), adoptDependabot(), closesIssue(), linkedBody(), linkPR(), DEPENDABOT, DependabotPR, dependabotPR() (+25 more)

### Community 132 - "index.ts"
Cohesion: 0.09
Nodes (31): close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond(), server (+23 more)

### Community 133 - "ref_node_path"
Cohesion: 0.05
Nodes (51): file, folder, logs, root, ctoInputIdentityMatches(), ctoInputRecovered(), Execute, keptWork() (+43 more)

### Community 134 - "digest"
Cohesion: 0.12
Nodes (30): cleanupDeliveryScratch(), historicalPrLink(), validDraftBody(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead() (+22 more)

### Community 135 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 136 - "session-context-file.ts"
Cohesion: 0.25
Nodes (13): Bound, ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), sessionContextFile(), ContextReadChanged, MAX_CONTEXT_READ_MS (+5 more)

### Community 137 - "viewer.js"
Cohesion: 0.19
Nodes (25): addMetaLink(), addMetaRow(), addRelationship(), applyView(), buildIndexes(), buildLegend(), buildModel(), buildRenderer() (+17 more)

### Community 138 - "maintenance/maintenance.ts"
Cohesion: 0.05
Nodes (49): qualify(), maintenancePolicies(), sourceReview(), sourceReviewFindings, BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop() (+41 more)

### Community 139 - "turn.ts"
Cohesion: 0.17
Nodes (20): directions, meetingBrief(), acceptTurn(), Answer, assessor(), contribution, contributionFor(), finish() (+12 more)

### Community 140 - "archive-plan.cjs"
Cohesion: 0.13
Nodes (27): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+19 more)

### Community 141 - "run.ts"
Cohesion: 0.11
Nodes (29): failureOutranks(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, finishedSubjectResolution(), investigationHeld() (+21 more)

### Community 142 - "conversations/slack.ts"
Cohesion: 0.09
Nodes (22): channelNoticeAuthorized(), slackSendPrompt(), slackVerifyPrompt(), comparableSlackText(), labelIsUrl(), dueSlackReread(), rereadUncertainSlack(), runningRevision() (+14 more)

### Community 143 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 144 - "failed-native-archive.ts"
Cohesion: 0.09
Nodes (34): dailyCheckpointRoute(), projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), inventory(), requireArchive(), SessionOwnership (+26 more)

### Community 145 - ".getEffect"
Cohesion: 0.07
Nodes (44): CommentReceipt, GitHubOperations, AppOnly, executeAppOnly(), OriginalApp, requireIssuer(), AppTrialResult, appCredential() (+36 more)

### Community 146 - "it-specialist.ts"
Cohesion: 0.13
Nodes (26): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), replacedReadback(), uncertainConversations(), completedConflictDraftUnresolved() (+18 more)

### Community 147 - "preferences-store.ts"
Cohesion: 0.14
Nodes (9): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, SoundPlayer, OFFICE_PREFERENCE_DEFAULTS (+1 more)

### Community 148 - "spawn-command.ts"
Cohesion: 0.09
Nodes (34): NOTIFY_HELPER, observeBinaryWrite(), childEnvironment(), exitAwareDeadline(), exitFailure(), inactivityWatch(), At, Errno (+26 more)

### Community 149 - "prewriter.ts"
Cohesion: 0.18
Nodes (23): matchesCoveredCloseIntent(), landedFix(), observeOriginal(), assertOriginalClaims(), ClaimStore, originalClaimEvidence(), originalClaimIds(), originalClaims() (+15 more)

### Community 150 - "features.ts"
Cohesion: 0.10
Nodes (39): commandFeature(), reviewQuestions(), assertEnrollable(), FeaturePlanningBindings, applyHarnessAction(), HarnessActionInput, recoveryPreconditions(), recoveryTarget() (+31 more)

### Community 151 - "initiative/candidate.ts"
Cohesion: 0.23
Nodes (19): checkEmployeeTarget(), permitted(), assertCandidateScope(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), maintainTeam() (+11 more)

### Community 152 - "Execute"
Cohesion: 0.26
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 153 - "session-scope.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 154 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (78): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking() (+70 more)

### Community 155 - "session-scope.ts"
Cohesion: 0.26
Nodes (9): retainSessionMessage(), SessionConversation, escaped(), jiraCommandIssues(), scopeParser(), ScopeParserState, ScopeProject, SessionScope (+1 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.12
Nodes (24): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+16 more)

### Community 157 - "recover-source-scan.ts"
Cohesion: 0.10
Nodes (29): changed, eligibleSourceStop(), Result, sourceScanBusy(), timeout, waiting, receipt, recheckProof() (+21 more)

### Community 158 - "controller-runtime.ts"
Cohesion: 0.09
Nodes (20): [cmd,...rawArgs], AppTrialCommandIO, projectData(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+12 more)

### Community 159 - "recovery-route.ts"
Cohesion: 0.15
Nodes (19): approval, binding, commit, entry, hash, hoursApproval(), HoursReport, hoursReports (+11 more)

### Community 160 - "pnpm-age-violation.ts"
Cohesion: 0.08
Nodes (51): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED (+43 more)

### Community 161 - "installation-token.ts"
Cohesion: 0.13
Nodes (18): appJwt(), base64url(), signingKey(), AppKeySource, AppReadiness, serviceIdentity, API_VERSION, AuthenticationCounters (+10 more)

### Community 162 - "ref_node_crypto"
Cohesion: 0.07
Nodes (38): HistoryLimits, historyLimits, MiB, ghLogCacheEvidence(), packedConsumerPnpmRepair(), sha256(), invocationSource(), sections (+30 more)

### Community 163 - "telemetry/report.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 164 - "timed-statements.ts"
Cohesion: 0.17
Nodes (14): StoreTiming, StoreTimings, storeTimings(), NAMED, rowsText(), rowText(), SQL_TOKEN, statementName() (+6 more)

### Community 165 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 166 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 168 - "classify-marked-commits.ts"
Cohesion: 0.11
Nodes (32): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+24 more)

### Community 169 - "poll-timings.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 170 - "TicketJob"
Cohesion: 0.03
Nodes (137): BasePreflightBoardRetry, currentBoundWorker(), placedAfter(), spentPreflightRefusal(), writerRestartInstruction(), findingsBlock(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds() (+129 more)

### Community 171 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (34): fs, main(), path, { spawnSync }, substantive(), fieldSpan(), frontmatterProblems(), keyPattern() (+26 more)

### Community 172 - "ITDeskBlockers.tsx"
Cohesion: 0.36
Nodes (9): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), itAgent(), itDiagnostics(), ITDeskBlockers(), followUpStatus(), needsFollowUpOwner() (+1 more)

### Community 173 - "review-run.ts"
Cohesion: 0.11
Nodes (33): featureItemComplete(), reconcileFeatureCompletion(), readEvidence(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS, reserveReplacement() (+25 more)

### Community 174 - "move-aside.ts"
Cohesion: 0.26
Nodes (16): protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval() (+8 more)

### Community 175 - "draft-provenance.ts"
Cohesion: 0.11
Nodes (29): readRejection(), closeoutRequestResolved(), verifiedCloseoutCleanupRequest(), Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan() (+21 more)

### Community 176 - "follow-production.ts"
Cohesion: 0.18
Nodes (19): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+11 more)

### Community 177 - "vendor-readback-action.ts"
Cohesion: 0.11
Nodes (36): vendorRetrospective(), checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock() (+28 more)

### Community 178 - "recover-it-handoff.ts"
Cohesion: 0.29
Nodes (18): pumpIT(), queuedITMessage(), conversationResolved(), priorConversationResolution(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts() (+10 more)

### Community 179 - "bareSpans"
Cohesion: 0.16
Nodes (17): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+9 more)

### Community 180 - "admit-improvement.ts"
Cohesion: 0.18
Nodes (20): initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), distinct(), identity() (+12 more)

### Community 181 - "http/context.ts"
Cohesion: 0.19
Nodes (8): PORT, RequestContext, ServiceContext, DelayHistogram, LOOP_SAMPLE_MS, LoopDelay, loopDelay(), LoopDelayReport

### Community 182 - "serve-graph.cjs"
Cohesion: 0.24
Nodes (9): createServer(), fs, http, listen(), attempt(), main(), path, resolveRequest() (+1 more)

### Community 183 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 184 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 185 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 186 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 187 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 188 - "deploy-command.ts"
Cohesion: 0.08
Nodes (51): activatedFollow(), deployFollow(), checkRepairTarget(), health, CONTROLLER_ENTRY, ControllerPin, Pin, pinnedController() (+43 more)

### Community 189 - "claude-session-inventory.ts"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 190 - "original-evidence.ts"
Cohesion: 0.22
Nodes (12): decode(), Native, NativeRead, nativeReads(), earliestWorkers(), missing(), NativeRoots, OriginalGap (+4 more)

### Community 191 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 192 - "sign-in-unpark.ts"
Cohesion: 0.18
Nodes (18): MAX_SIGN_IN_UNPARKS, waitingStep(), hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages (+10 more)

### Community 193 - "serve-graph.cjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 194 - "trial-checkpoint.ts"
Cohesion: 0.24
Nodes (11): cloneCheckpoint(), stat(), TrialMode, TrialSession, verifyCheckpoint(), withTrialCheckpoint(), acquireDeployLock(), DeployLock (+3 more)

### Community 195 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 196 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (15): attributedThread(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+7 more)

### Community 197 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 198 - "it-report.ts"
Cohesion: 0.27
Nodes (10): followUpPicture(), publishITReport(), archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail() (+2 more)

### Community 199 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 200 - "LoadingState"
Cohesion: 0.11
Nodes (29): ChatMarkdown(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+21 more)

### Community 201 - "dependabot-tracker-timeline.ts"
Cohesion: 0.24
Nodes (11): dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects, verifiedEffect(), completeNodes(), dependabotTrackerTimeline(), writerMatches(), LinkEffect (+3 more)

### Community 202 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 203 - "repair-session-receipt.ts"
Cohesion: 0.18
Nodes (14): files(), invalid(), priorSessions(), rollouts(), add(), CodexRequest, CodexTokens, FIELDS (+6 more)

### Community 204 - "repair-tip.ts"
Cohesion: 0.42
Nodes (10): check(), commit(), delta(), generated(), Git, maps, pull(), repairTip() (+2 more)

### Community 205 - "recover-read-only.ts"
Cohesion: 0.18
Nodes (19): currentResolution(), hasReaderRecoveryEvidence(), isFailedITReport(), isInternalReportMessage(), recoverReadOnly(), Recovery, report(), resolution() (+11 more)

### Community 206 - "candidate-sandbox.ts"
Cohesion: 0.38
Nodes (8): assertionReport(), regression(), ancestors(), candidateCheck(), literal(), testArgs(), Tool, tree()

### Community 208 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 209 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 210 - "checkout-status.ts"
Cohesion: 0.20
Nodes (10): candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive, TraceEvent (+2 more)

### Community 216 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 217 - "LessonCard.tsx"
Cohesion: 0.57
Nodes (5): evidenceText(), field(), jsonString(), opening(), Evidence()

### Community 218 - "RepairAction"
Cohesion: 0.26
Nodes (4): TrialProvider, RepairAction, RepairTransport, Request

### Community 219 - "candidate-workspace.ts"
Cohesion: 0.26
Nodes (11): candidateWorkspace(), clean, commitIdentity(), hooks(), local(), origin(), systemPath, buildRunner() (+3 more)

### Community 220 - "lesson-issue-ready.ts"
Cohesion: 0.35
Nodes (9): firstLane(), instruction(), LaneMove, move(), readyLessonIssue(), readyPendingLessonIssues(), settle(), tryReadyLessonIssue() (+1 more)

### Community 221 - "context-failure-transport.ts"
Cohesion: 0.31
Nodes (5): packContextFailure(), PackedContextFailure, ContextReadPhase, SessionContextDeadline, sessionInventoryFailureDetail()

### Community 222 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 223 - "reuse-quality.mjs"
Cohesion: 0.48
Nodes (6): command(), equivalentInputs(), findPassingRun(), generators, hasTree(), testedRevision()

### Community 224 - "incident-command.ts"
Cohesion: 0.38
Nodes (6): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole()

### Community 225 - "workflow-recovery-audit.ts"
Cohesion: 0.33
Nodes (6): Archive, AttemptEvidence, AuditEvidence, CacheInventory, NativeWitness, WorkflowRecoveryAudit

### Community 226 - "codex.ts"
Cohesion: 0.70
Nodes (4): codexArguments(), codexDiscussionArguments(), codexRepairArguments(), invocation()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `queue-repairs.ts`, `ownedPath`, `GitHubDelivery`, `decide-review.ts`, `digest`, `holdReason`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `shared.ts`, `weekly-rollup.ts`, `offices.ts`, `observed.ts`, `decide-review.ts`, `workKey`, `repair-activation.ts`, `features/workflow.ts`, `ref_zod`, `linked-pickup.ts`, `authorization.ts`, `knowledge.ts`, `coordination-pump.ts`, `EffectIntent`, `marker-correction.ts`, `artifact`, `instruction-coverage.ts`, `recover-native.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `lesson-selection.ts`, `accessibility-sources.ts`, `ref_node_sqlite`, `agents.ts`, `Ticket`, `trial-proof.ts`, `delivery-repairs.ts`, `records.ts`, `incidents.ts`, `requireProof`, `remove-candidate.ts`, `enrollment-gate.ts`, `projects.ts`, `scheduled-work.ts`, `project-bindings-config.ts`, `assignments.ts`, `tracking-issue.ts`, `cms-handoff/capture.ts`, `alert-issue.ts`, `ref_node_crypto`, `process.ts`, `api-routes.ts`, `coordination.ts`, `readBoundedBytesNoFollowSync`, `hours-history.ts`, `blocker-followups.ts`, `publish-pr.ts`, `saved-prerequisite-handoff.ts`, `http/commands.ts`, `redactEvidence`, `original-git.ts`, `release-marker-stop.ts`, `trial-github.ts`, `incidents/routes.ts`, `delivery-retry.ts`, `github.ts`, `pre-tool-vendor-readback.ts`, `features/publication.ts`, `sanitize`, `scheduler.ts`, `outbox.ts`, `goal-reviews.ts`, `source-scan-archive.ts`, `own-work.ts`, `projectPolicy`, `state-parts.ts`, `command`, `.emit`, `pr-observation-graphql.ts`, `jira-stage.ts`, `run-accounting.ts`, `observe-github-merges.ts`, `audit-plan-candidates.cjs`, `jira-time.ts`, `HistoryRefusal`, `JiraIssuePublisher`, `ref_node_child_process`, `original-writer.ts`, `session-bridge.ts`, `control-store.ts`, `engine.ts`, `judge-resumes.ts`, `enrollment-gate.ts`, `request.ts`, `supersedingDelivery`, `dependency-bots/adopt.ts`, `index.ts`, `ref_node_path`, `digest`, `maintenance/maintenance.ts`, `turn.ts`, `run.ts`, `conversations/slack.ts`, `source-review-boundary.ts`, `failed-native-archive.ts`, `.getEffect`, `it-specialist.ts`, `spawn-command.ts`, `prewriter.ts`, `features.ts`, `initiative/candidate.ts`, `Execute`, `run-retrospective.ts`, `recover-source-scan.ts`, `controller-runtime.ts`, `recovery-route.ts`, `pnpm-age-violation.ts`, `ref_node_crypto`, `classify-marked-commits.ts`, `poll-timings.ts`, `TicketJob`, `ITDeskBlockers.tsx`, `review-run.ts`, `draft-provenance.ts`, `follow-production.ts`, `vendor-readback-action.ts`, `recover-it-handoff.ts`, `admit-improvement.ts`, `record-push.ts`, `original-evidence.ts`, `sign-in-unpark.ts`, `trial-checkpoint.ts`, `dependabot-tracker-timeline.ts`, `interrupted-work-recovery.ts`, `recover-read-only.ts`, `lesson-issue-ready.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `queue-repairs.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09025974025974026 - nodes in this community are weakly interconnected._
- **Why does `GitHubDelivery` connect `GitHubDelivery` to `queue-repairs.ts`, `ownedPath`, `request.ts`, `dependency-bots/adopt.ts`, `decide-review.ts`, `digest`, `transport.ts`, `Store`, `holdReason`, `metadata-recheck-cards.ts`, `shared.ts`, `workKey`, `prewriter.ts`, `linked-pickup.ts`, `coordination-pump.ts`, `marker-correction.ts`, `artifact`, `pnpm-age-violation.ts`, `assignment-poll.ts`, `TicketJob`, `delivery-repairs.ts`, `remove-candidate.ts`, `tracking-issue.ts`, `audit.ts`, `publish-pr.ts`, `saved-prerequisite-handoff.ts`, `http/commands.ts`, `original-git.ts`, `delivery-retry.ts`, `workflow-log/capture.ts`, `.emit`, `observe-github-merges.ts`, `HistoryRefusal`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `ownedPath` be split into smaller, more focused modules?**
  _Cohesion score 0.08411580594679187 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `queue-repairs.ts`, `ownedPath`, `GitHubDelivery`, `dependency-bots/adopt.ts`, `decide-review.ts`, `ref_node_path`, `digest`, `Store`, `request.ts`, `holdReason`, `run-retrospective.ts`, `metadata-recheck-cards.ts`, `digest`, `shared.ts`, `App.tsx`, `TicketJob`, `observed.ts`, `it-specialist.ts`, `workKey`, `decide-review.ts`, `prewriter.ts`, `repair-activation.ts`, `initiative/candidate.ts`, `linked-pickup.ts`, `authorization.ts`, `run-retrospective.ts`, `coordination-pump.ts`, `marker-correction.ts`, `artifact`, `pnpm-age-violation.ts`, `resume-arrivals.ts`, `assignment-poll.ts`, `ref_node_crypto`, `Ticket`, `delivery-repairs.ts`, `incidents.ts`, `draft-provenance.ts`, `remove-candidate.ts`, `scheduled-work.ts`, `record-push.ts`, `original-evidence.ts`, `alert-issue.ts`, `ref_node_crypto`, `sign-in-unpark.ts`, `interrupted-work-recovery.ts`, `publish-pr.ts`, `saved-prerequisite-handoff.ts`, `original-git.ts`, `release-marker-stop.ts`, `delivery-retry.ts`, `sanitize`, `scheduler.ts`, `outbox.ts`, `classify-marked-commits.ts`, `.emit`, `observe-github-merges.ts`, `HistoryRefusal`, `original-writer.ts`, `enrollment-gate.ts`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `GitHubDelivery` be split into smaller, more focused modules?**
  _Cohesion score 0.04751557293930175 - nodes in this community are weakly interconnected._
- **Should `TicketJob` be split into smaller, more focused modules?**
  _Cohesion score 0.07691417996761508 - nodes in this community are weakly interconnected._