# Graph Report - the-office  (2026-12-28)

## Corpus Check
- 2007 files · ~910,450 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11042 nodes · 52304 edges · 238 communities (229 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1517 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `39041cbf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- assertDeliveryMayMutate
- statusField
- officeTime
- hasUncertainEffects
- MapView.tsx
- shared.ts
- run-retrospective.ts
- resume-arrivals.ts
- ref_node_util
- run-retrospective.ts
- requests.ts
- checkedProjectKey
- index.ts
- metadata-recheck-cards.ts
- observed.ts
- sanitize
- work-results.ts
- activeEffectId
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- linked-pickup.ts
- retired-completion.ts
- .save
- review-dependencies.ts
- assignment-poll.ts
- features.ts
- draft-provenance.ts
- ref_node_crypto
- review-dependencies.ts
- ref_node_path
- retrospective-facts.ts
- ref_node_sqlite
- HistoryRefusal
- project-bindings.ts
- GitHubDelivery
- route-activation.ts
- trial-pr-edit.ts
- tracking-issue.ts
- incidents.ts
- scheduled-captures.ts
- projects.ts
- StageResult
- cx
- draft-provenance.ts
- coordination.ts
- authorize.ts
- credential-spans.ts
- stopped-record.ts
- failed-native-files.ts
- config.ts
- worker-runtime.ts
- maintenance/maintenance.ts
- admit-repair-waits.ts
- cms-handoff/capture.ts
- scheduled-captures.ts
- digest
- .transaction
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- DrawerTopic.tsx
- run-accounting.ts
- conversations/conversations.ts
- pr-observation-graphql.ts
- checkpoint-completion.ts
- pr-observation-graphql.ts
- marker-correction.ts
- recovery-read-scope.ts
- investigations/ledger.ts
- quota-governor.ts
- accept-retrospective.ts
- assign-unowned-issue.ts
- scheduled-work.ts
- azure.ts
- spawn-command.ts
- call-scope.ts
- request.ts
- promotion-pr.ts
- outbox.ts
- agents.ts
- features/commands.ts
- Role
- index.tsx
- jira-to-do.ts
- hours-history.ts
- restart-writer.ts
- repair.ts
- source-scan-archive.ts
- readBoundedNoFollowSync
- brain/brain-maintenance.ts
- promotion-pr.ts
- it-request.ts
- quota-writer-attribution.ts
- bot-redo/ledger.ts
- run-inventory-agreement.ts
- Offices
- useOfficePreferences.ts
- state-parts.ts
- backlog-promotion.ts
- service-plist.ts
- ticket-evidence.ts
- writer-admission.ts
- change-scope.ts
- Store
- snapshot-stores.ts
- continue-unsealed-qa.ts
- package-impact.ts
- office-authors.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- redact-evidence.ts
- run.ts
- on-merge-sync.cjs
- merge-wiki-sync.cjs
- it-specialist.ts
- effect.ts
- credential-spans.ts
- notifications.ts
- merge-wiki-sync.cjs
- telemetry.ts
- write-boundary.ts
- http/context.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- engine.ts
- work.ts
- track-alerts.ts
- readiness/failed-check-diagnosis.ts
- failed-native-archive.ts
- session-context-client.ts
- accounted-write.ts
- transport.ts
- featureById
- session-bridge.ts
- write-credential-scope.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- routing.cjs
- exercise.cjs
- time-scope.ts
- session-context-file.ts
- jira-attempts.ts
- JiraIssuePublisher
- vendor-readback-action.ts
- harness-baseline.ts
- .pump
- remove-candidate.ts
- recorded-gh-command.ts
- transport.ts
- routing.cjs
- provider-evidence.ts
- common.cjs
- plans.cjs
- plan-handoff.ts
- local-config.ts
- session-context-file.ts
- refresh-issue-state.cjs
- assignment-poll-interval.ts
- prewriter.ts
- session-scope.ts
- recorded-gh-command.ts
- controller-runtime.ts
- session-scope.ts
- workflow-audit/audit.ts
- RecoveryReadEvidence
- daily-cto.ts
- time-ledger.ts
- goal-reporting.ts
- useLiveTiming.ts
- fetch-history.ts
- pnpm-age-violation.ts
- common.cjs
- source-review-boundary.ts
- workflow-log/assignment.ts
- retire-history.ts
- inspect.ts
- bareSpans
- interrupted-work-recovery.ts
- covered-alert/observe.ts
- reconcile-merges.cjs
- Execute
- release-marker-policy.ts
- wiki-check.ts
- json-layers.ts
- scan.ts
- compare-handoffs.ts
- request-contract.ts
- codex-rollout.ts
- .getEffect
- detail-html.cjs
- OfficeConfigView.tsx
- windowFor
- publisher-wait.ts
- history-archive.ts
- bare-value.ts
- source-comparison-packet.ts
- retired-links.cjs
- price-table.ts
- history-budget.ts
- pre-push-boundary.ts
- github.ts
- DeploymentFence
- command-registry.ts
- evidence-digest.ts
- validate_pr_body.cjs
- extract-worker.mjs
- contracts/failed-check-diagnosis.ts
- continue-access-only-plan.ts
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- requeue-returned.ts
- reuse-quality.mjs
- restoreInPlace
- SessionBridge
- session-snapshot-cleanup.ts
- unit-test-scope.mjs
- install-service.mjs
- qa-plan-retry.ts
- slack-supersession.ts
- action-maintenance.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts
- handover-cms.ts
- merge-reads.cjs
- codexAccounting
- JiraWorklogTransport

## God Nodes (most connected - your core abstractions)
1. `Store` - 785 edges
2. `TicketJob` - 473 edges
3. `digest()` - 409 edges
4. `GitHubDelivery` - 255 edges
5. `command()` - 219 edges
6. `holdReason()` - 205 edges
7. `currentAssignment()` - 191 edges
8. `workKey()` - 170 edges
9. `StageResult` - 159 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `ReleasablePilot` --references--> `Ticket`  [EXTRACTED]
  server/jira-azure/taken-back/release-pilots.ts → src/shared.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts
- `LessonBrainOverlap` --references--> `Lesson`  [EXTRACTED]
  server/knowledge/lesson-brain-audit.ts → src/contracts/knowledge.ts

## Import Cycles
- 2-file cycle: `server/scheduling/coordination-pump.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-pump.ts`
- 2-file cycle: `server/scheduling/coordination-tick.ts -> server/scheduling/coordination.ts -> server/scheduling/coordination-tick.ts`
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
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (238 total, 9 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.03
Nodes (157): BasePreflightBoardRetry, StoppedWriter, file, run, runs, safeComparison(), sha, time (+149 more)

### Community 1 - "assertDeliveryMayMutate"
Cohesion: 0.05
Nodes (77): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), assertNoModelFallback(), enterBoundRetry(), parentPrerequisite(), Lane (+69 more)

### Community 2 - "statusField"
Cohesion: 0.11
Nodes (43): recheckBasePreflight(), BLOCK, harnessBlockMove(), noted(), cardStatus(), projectCards(), setCardStatus(), StatusField (+35 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (116): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+108 more)

### Community 4 - "hasUncertainEffects"
Cohesion: 0.04
Nodes (155): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+147 more)

### Community 5 - "MapView.tsx"
Cohesion: 0.04
Nodes (102): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, ChatMarkdown(), ChatMarkdown, MessageText() (+94 more)

### Community 6 - "shared.ts"
Cohesion: 0.03
Nodes (195): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightReads(), draftStoppedByInvestigation(), isInvestigationClaim(), DraftAdmission (+187 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.04
Nodes (134): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), prepareSuggestion(), suggestionInstruction() (+126 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.06
Nodes (86): writerOutbox(), deliveryRoles, TicketProgress, WriterRecoveryView, WriterRepairRelease, WriterRestart, ActionItem, ActionSnapshot (+78 more)

### Community 9 - "ref_node_util"
Cohesion: 0.11
Nodes (54): hasOrdinaryLaneWrite(), harnessParkedCard(), resolveDeliveryWork(), restoreBlockedDecision(), BlockReadPhase, assertBoardAdmissionBinding(), assertBoardAdmissionClaim(), assertBoardContinuation() (+46 more)

### Community 10 - "run-retrospective.ts"
Cohesion: 0.06
Nodes (95): reviewedImplementer(), admitTechnicalReviewPark(), publishTechnicalReviewPark(), StaleTechnicalReviewPark, reviewParkInstruction(), reviewParkSuperseded(), assertRecoveredImplementationApproach(), quotaWriterReview() (+87 more)

### Community 11 - "requests.ts"
Cohesion: 0.03
Nodes (239): recoverCTOInput(), cleanupDeliveryScratch(), closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment (+231 more)

### Community 12 - "checkedProjectKey"
Cohesion: 0.05
Nodes (100): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), chatRecords() (+92 more)

### Community 13 - "index.ts"
Cohesion: 0.07
Nodes (48): alertScanHealth(), close(), config, itSpecialist, loadedRevision, offices, releaseLock, respond() (+40 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.06
Nodes (97): effectIdGuard(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), REVIEWABLE, decisionMarker() (+89 more)

### Community 15 - "observed.ts"
Cohesion: 0.04
Nodes (132): DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson() (+124 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (90): checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest(), readEmployeeTarget(), directions, meetingBrief() (+82 more)

### Community 17 - "work-results.ts"
Cohesion: 0.09
Nodes (42): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+34 more)

### Community 18 - "activeEffectId"
Cohesion: 0.06
Nodes (79): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), laneEffectKey(), LaneOperation (+71 more)

### Community 19 - "display-check.ts"
Cohesion: 0.05
Nodes (90): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+82 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (61): activity, modes, TeamSettings(), TrialSummary(), Context, keyOf(), LessonReviewAction, LessonReviewProvider() (+53 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.05
Nodes (58): knowledgeOutbox(), checkpointWorkHistory(), runStatusLabels, DAYS, dueLessonDecisions(), easternWeek(), isLessonDecision(), LESSON_DIGEST (+50 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.06
Nodes (64): actionFacts(), ActionStores, currentContract(), finding(), readback, Source, stoppedAction(), unknown (+56 more)

### Community 23 - "index.tsx"
Cohesion: 0.07
Nodes (72): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), DeliveryProps, FeatureOverview(), FeatureWorkspace(), FeatureWorkspaceProps (+64 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.08
Nodes (65): enumerateIntakeBoard(), Intake, IntakeMatch, resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+57 more)

### Community 25 - "deploy.ts"
Cohesion: 0.07
Nodes (84): Body, DeploymentFenceState, fenceTokenDigest(), controllerStartFailure(), abandon(), advance(), DeployContext, DeployTimings (+76 more)

### Community 26 - "linked-pickup.ts"
Cohesion: 0.14
Nodes (29): appendPage(), boundQuery, closesByDirective(), closingCandidates(), ClosingIssuePull, closingIssues(), DEPENDABOT, refusal() (+21 more)

### Community 27 - "retired-completion.ts"
Cohesion: 0.14
Nodes (12): CheckpointEligibility, BrainStatusSchema, identity, completion, digest, file, followup, pr (+4 more)

### Community 28 - ".save"
Cohesion: 0.06
Nodes (65): commitChanges(), authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile() (+57 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.06
Nodes (66): [cmd,...rawArgs], ghConfigIsCurrent(), AppTrialCommandIO, INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner, deployLockPath() (+58 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.07
Nodes (48): currentOutbox(), refreshBacklogPromotionOutbox(), retryCandidateCleanup(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+40 more)

### Community 31 - "features.ts"
Cohesion: 0.07
Nodes (51): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+43 more)

### Community 32 - "draft-provenance.ts"
Cohesion: 0.11
Nodes (29): assessMajor(), Candidate, majorEvidence(), majorNext(), majorSeal(), Step, pairedTests(), regressionCases() (+21 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.12
Nodes (61): canonical(), checkpointEligibility(), admitAssignmentResume(), forAssignment(), admitCheckpointResume(), forCheckpoint(), admitResume(), ResumeAdmission (+53 more)

### Community 34 - "review-dependencies.ts"
Cohesion: 0.08
Nodes (44): configureChannelNotices(), configureNotices(), noticeState(), retryRecipientLookup(), lookupSentNothing(), clearOwnership(), quotaRestartDecision(), bindDiscoveryResume() (+36 more)

### Community 35 - "ref_node_path"
Cohesion: 0.04
Nodes (117): currentBoundWorker(), readBoundRecovery(), readBoundResult(), inspect(), readQuotaCandidate(), identity, input, publishedConflict() (+109 more)

### Community 36 - "retrospective-facts.ts"
Cohesion: 0.04
Nodes (80): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), AssignmentHints, common, problems, products, relevantNote() (+72 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.08
Nodes (63): backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat(), BackupEntry (+55 more)

### Community 38 - "HistoryRefusal"
Cohesion: 0.24
Nodes (18): HistoryRefusal, assertHistoryIdentity(), compareFixedAlert(), compareHistoryTarget(), historyOid(), historyProject(), pinHistory(), readFixedAlert() (+10 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.09
Nodes (35): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+27 more)

### Community 40 - "GitHubDelivery"
Cohesion: 0.06
Nodes (46): checkCompetingCheckout(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate(), Execute, installDependencies() (+38 more)

### Community 41 - "route-activation.ts"
Cohesion: 0.07
Nodes (48): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+40 more)

### Community 42 - "trial-pr-edit.ts"
Cohesion: 0.05
Nodes (100): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+92 more)

### Community 43 - "tracking-issue.ts"
Cohesion: 0.06
Nodes (67): coveredIssueReadback(), closure(), comment(), coveredSubjects(), readBackOrThrow(), AlertIssue, alertIssueBody(), alertIssueTitle() (+59 more)

### Community 44 - "incidents.ts"
Cohesion: 0.06
Nodes (62): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+54 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.14
Nodes (52): automaticPickupStatus(), createFeature(), bindFeature(), currentApproval(), enrolled(), assessmentSignal(), AssessmentSignals, failEvidenceCapture() (+44 more)

### Community 46 - "projects.ts"
Cohesion: 0.09
Nodes (39): escaped(), IntakeBinding, intakeEnumeration(), intakeJql(), intakeLocation(), projectListScope(), azureSchema, deploymentSchema (+31 more)

### Community 47 - "StageResult"
Cohesion: 0.05
Nodes (51): namedRepairIds(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords(), needed() (+43 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (67): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+59 more)

### Community 49 - "draft-provenance.ts"
Cohesion: 0.11
Nodes (37): historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions(), pairError() (+29 more)

### Community 50 - "coordination.ts"
Cohesion: 0.06
Nodes (32): savePickup(), dependencyCompletionKey(), assignProducedIssue(), BrainFollowup, Result, repairInPickupLane(), reconcileContinuations(), pruneCompletedReads() (+24 more)

### Community 51 - "authorize.ts"
Cohesion: 0.07
Nodes (49): packedConsumerPnpmRepair(), sha256(), approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath() (+41 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (67): capabilityBlockedReviews(), latestReviews(), deliveryRetryDecisions(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, fingerprint() (+59 more)

### Community 54 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 55 - "config.ts"
Cohesion: 0.15
Nodes (35): discoveryPrompt(), planPrompt(), featureGate(), predecessorComplete(), readEvidence(), planningContext(), confirmBrief(), classifyFeatureFailure() (+27 more)

### Community 56 - "worker-runtime.ts"
Cohesion: 0.05
Nodes (49): candidateWorkspaceEnvironment(), boundedDiagnostics(), Diagnostics, DIAGNOSTICS_CHARACTER_LIMIT, FollowUp, shortened(), concernsInvestigation(), assignmentSubject() (+41 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (38): qualify(), maintenancePolicies(), sourceReview(), CmsFollowUpContext, cmsFollowUpInstructions(), CMS_SOURCE_COVERAGE_INSTRUCTIONS, cmsSourceCoverageSchema, releaseIdentityPattern (+30 more)

### Community 58 - "admit-repair-waits.ts"
Cohesion: 0.10
Nodes (26): absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, admitRepairWaits(), Covered, COVERING (+18 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.06
Nodes (59): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+51 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (53): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+45 more)

### Community 61 - "digest"
Cohesion: 0.09
Nodes (32): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+24 more)

### Community 62 - ".transaction"
Cohesion: 0.09
Nodes (25): reconcileConversation(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), helperTelemetry(), DELAYS, MAX_EXECUTIONS, MAX_REPLANS (+17 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.06
Nodes (84): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), actionable(), affectedScopes, assignedAsExpected() (+76 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.07
Nodes (69): afterDraft(), firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded(), unresolvedVerification() (+61 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.11
Nodes (37): unresolvedAttempts(), bindingOf(), connectWith(), data(), envelope(), finishVerifiedEffects(), JiraWorklogs, locks (+29 more)

### Community 66 - "DrawerTopic.tsx"
Cohesion: 0.12
Nodes (30): jiraQueueProgress(), nextStage(), JiraQueueProgress, createConversationDrafts(), BrainDrawer(), DrawerHeading(), DrawerNavigation, DrawerPage() (+22 more)

### Community 67 - "run-accounting.ts"
Cohesion: 0.17
Nodes (17): BoundedRead, backfillClaudeCost(), CompletionReader, HELPER_STDOUT_MAX_BYTES, helperAccounting(), claudeAccounting(), COMPLETION_MAX_BYTES, completionAccounting() (+9 more)

### Community 68 - "conversations/conversations.ts"
Cohesion: 0.08
Nodes (28): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+20 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (51): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), PRInventoryError, closingDirectives(), includeBody(), ObservedPR (+43 more)

### Community 70 - "checkpoint-completion.ts"
Cohesion: 0.22
Nodes (12): acceptedBrainReadback(), brainCheckpointCompletion(), coverageSchema, verified, PublishedPR, publishedWorkCleanedUp(), publishedBrainCompletion(), retiredBrainCompletion() (+4 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (52): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+44 more)

### Community 72 - "marker-correction.ts"
Cohesion: 0.04
Nodes (127): StageContext, Classification, ClassifyInput, classifyMarkedCommits(), CommitObject, commitOid(), MAX_SUFFIX, parseCommit() (+119 more)

### Community 73 - "recovery-read-scope.ts"
Cohesion: 0.10
Nodes (45): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+37 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.10
Nodes (40): acceptedCompletionResolution(), investigationCandidates(), investigationId(), ctoReplacementResolution(), droppedRetrospectiveSource(), finishedSubjectResolution(), investigationFollowUpRequest(), FOLLOW_UP_SOURCE (+32 more)

### Community 75 - "quota-governor.ts"
Cohesion: 0.08
Nodes (23): bindGitHubRunner(), Runner, GitHubCalls, AppPrincipals, AppReadiness, serviceAppPrincipals, AMBIENT_TOKENS, ChildCredential (+15 more)

### Community 76 - "accept-retrospective.ts"
Cohesion: 0.12
Nodes (33): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+25 more)

### Community 77 - "assign-unowned-issue.ts"
Cohesion: 0.13
Nodes (24): DependencyBot, boundDashboard(), dashboardBindings, dashboardBlock(), DashboardDisposition, dashboardDisposition(), dashboardReasons, ProviderIssue (+16 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.07
Nodes (52): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+44 more)

### Community 79 - "azure.ts"
Cohesion: 0.07
Nodes (45): az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs() (+37 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.08
Nodes (35): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+27 more)

### Community 81 - "call-scope.ts"
Cohesion: 0.06
Nodes (57): boardReadFailure(), add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources (+49 more)

### Community 82 - "request.ts"
Cohesion: 0.17
Nodes (32): observeAutomationConflict(), automationMergePolicy(), observeAutomationMerge(), adoptionFor(), retirePreparation(), awaitOutcome(), BOT_LOGIN, closedWithRedo() (+24 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (44): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+36 more)

### Community 84 - "outbox.ts"
Cohesion: 0.07
Nodes (41): ctoInputIdentityMatches(), ctoInputRecovered(), finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction (+33 more)

### Community 85 - "agents.ts"
Cohesion: 0.04
Nodes (88): ConversationResultSchema, followupReadOnly(), ctoChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY (+80 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.12
Nodes (43): commandFeature(), assertEnrollable(), automaticIntakeWait(), draftAccessWait(), draftCaptureRetryOption(), draftScopeWait(), failedDraftCapture(), DRAFT_CAPTURE_WAIT (+35 more)

### Community 87 - "Role"
Cohesion: 0.12
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, Directory() (+28 more)

### Community 88 - "index.tsx"
Cohesion: 0.08
Nodes (44): TelemetryReport, SendMessage, goalInput, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+36 more)

### Community 89 - "jira-to-do.ts"
Cohesion: 0.19
Nodes (22): deliveryIntakeBlocker(), intakeControls(), compatible(), dependencyEligibility(), validatePrerequisites(), prerequisitesMet(), DeliveryPreflight, deliveryPreflight() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.18
Nodes (21): Finding, spentHours(), ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection() (+13 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.09
Nodes (41): nextAttemptAt(), quotaEffects(), readQuotaEffects(), quotaLinkedPR(), quotaObserver(), quotaOriginal(), sameQuotaOriginal(), writer() (+33 more)

### Community 92 - "repair.ts"
Cohesion: 0.16
Nodes (27): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, distinct() (+19 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.10
Nodes (21): CaptureRecipient, captureRecipient(), cmsCaptureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey() (+13 more)

### Community 94 - "readBoundedNoFollowSync"
Cohesion: 0.08
Nodes (33): checkDirectory(), BoundWriter, boundWriter(), checkBoundWriter(), Options, accountKey(), currentSubscription(), Subscription (+25 more)

### Community 95 - "brain/brain-maintenance.ts"
Cohesion: 0.12
Nodes (21): completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult, brainResultStop(), GateMark, gateMark(), MAX_START_RETRIES (+13 more)

### Community 96 - "promotion-pr.ts"
Cohesion: 0.08
Nodes (39): cmsHandoffCommand(), captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant (+31 more)

### Community 97 - "it-request.ts"
Cohesion: 0.17
Nodes (33): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+25 more)

### Community 98 - "quota-writer-attribution.ts"
Cohesion: 0.18
Nodes (17): codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan, scanCodexRollouts() (+9 more)

### Community 99 - "bot-redo/ledger.ts"
Cohesion: 0.22
Nodes (19): botAccount(), LABEL, readBotClosure(), retirable(), retire(), retireBotClosedPRs(), STAGES, STATUSES (+11 more)

### Community 100 - "run-inventory-agreement.ts"
Cohesion: 0.31
Nodes (8): isKnownCheckStatus(), PROVIDER_CLOCK_SKEW_MS, sameProviderInstant(), clocksAgree(), conclusions, hasKnownRunState(), runInventoryAgreement(), RunRead

### Community 101 - "Offices"
Cohesion: 0.12
Nodes (10): connectInitiative(), hasUnsavedOfficeMirror(), CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS, recoveryReadProject() (+2 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "backlog-promotion.ts"
Cohesion: 0.09
Nodes (52): Admission, admit(), admitReadyCards(), admissionBlocker(), IntakeContext, IntakeRequest, WAIT_STATUSES, automaticLane() (+44 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.07
Nodes (44): runningRevision(), runningRevision(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+36 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.14
Nodes (22): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), blankEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment (+14 more)

### Community 107 - "writer-admission.ts"
Cohesion: 0.19
Nodes (26): implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission(), stop() (+18 more)

### Community 108 - "change-scope.ts"
Cohesion: 0.09
Nodes (36): heldApproachLevels(), LEVELS, applyChangeScope(), levels(), MAX_CHECKS, owedUnderScope(), scopeBase(), settled() (+28 more)

### Community 109 - "Store"
Cohesion: 0.04
Nodes (37): ConversationRetry, CorrectionStep, Execute, Candidate, GitHubFeaturePublisher, JiraFeaturePublisher, Assignment, coverageFields (+29 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "continue-unsealed-qa.ts"
Cohesion: 0.14
Nodes (23): itChatPrompt(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead(), handoffOwnership(), ReadbackOwnerDecision (+15 more)

### Community 112 - "package-impact.ts"
Cohesion: 0.29
Nodes (8): Change, Impact, Inventories, namedEntries(), packageImpact(), listed(), PackagePaths, PATHS

### Community 113 - "office-authors.ts"
Cohesion: 0.06
Nodes (70): ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp() (+62 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.18
Nodes (20): readControllerPin(), writeControllerPin(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deployPaths() (+12 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.11
Nodes (24): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), listenerHealth(), providers, ProviderStatusChecks (+16 more)

### Community 117 - "redact-evidence.ts"
Cohesion: 0.14
Nodes (16): AWS_KEY_ID, JSON_WEB_TOKEN, PROVIDER_TOKEN, redactCredentials(), redactUnquoted(), absent(), NEVER_ENABLED, ResumeControl (+8 more)

### Community 118 - "run.ts"
Cohesion: 0.12
Nodes (26): INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationEvidence(), investigationEvidenceDigests(), InvestigationEvidenceRow, INVOCATION_SOURCE_REFS, invocationSource(), sections (+18 more)

### Community 119 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "it-specialist.ts"
Cohesion: 0.13
Nodes (22): replacedReadback(), partialLocalCleanupKey(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), ITContext, recoveryHeld(), recoveryWait() (+14 more)

### Community 122 - "effect.ts"
Cohesion: 0.09
Nodes (36): HarnessEffect, NEEDS_EFFECT_ID, runGuard(), NOT_LANDED_SETTLE_MS, settleNotLanded(), dependabotTrackerEffects(), TRACKER_WRITE_WINDOW_MS, TrackerEffects (+28 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.06
Nodes (39): AFTER_LABEL, BARE_CREDENTIAL, BARE_LABEL, BARE_UNIT, BARE_VALUE, CAMEL_START, CONTROL_ESCAPE, CREDENTIAL_NAME (+31 more)

### Community 124 - "notifications.ts"
Cohesion: 0.06
Nodes (43): channelNoticeAuthorized(), ChannelSettings, notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR, plainSlackText() (+35 more)

### Community 125 - "merge-wiki-sync.cjs"
Cohesion: 0.12
Nodes (23): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+15 more)

### Community 126 - "telemetry.ts"
Cohesion: 0.14
Nodes (18): CodexRollout, basisOf(), claudeCost(), toMicroUsd(), claudeCrashZero(), claudeUsage(), count(), CostCompleteness (+10 more)

### Community 127 - "write-boundary.ts"
Cohesion: 0.06
Nodes (49): KeychainKeySource, appJwt(), base64url(), signingKey(), AppKeySource, Execute, keychainKeySource(), appCredential() (+41 more)

### Community 128 - "http/context.ts"
Cohesion: 0.11
Nodes (21): autoAdopts(), AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, ServiceContext, OfficeConfigInputs (+13 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.06
Nodes (62): historicalQAInterruptions(), ticketHistory(), capacityInterruptedRun(), providerSaid(), rerunsInterruptedQA(), applies(), interruptedRunNote(), placeholder() (+54 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.19
Nodes (12): fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch(), deliveryOccupied(), foreignWork() (+4 more)

### Community 132 - "engine.ts"
Cohesion: 0.06
Nodes (35): ResumeProject, correlatedBuild(), checkMail(), drainMail(), requestMail(), enableNightly(), ingest(), drainMaintenance() (+27 more)

### Community 133 - "work.ts"
Cohesion: 0.09
Nodes (26): retryableMarkerStop(), effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+18 more)

### Community 134 - "track-alerts.ts"
Cohesion: 0.15
Nodes (20): AlertContext, Attempt, beginAlertScan(), History, observations, Phase, ALERT_SCAN_INTERVAL_MS, alertScanDue() (+12 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (26): observeFailedMergeChecks(), actionsRunId(), CheckJobAgreement, checkJobAgreement(), positive(), STATE, UNFINISHED, commitStatusFailed() (+18 more)

### Community 136 - "failed-native-archive.ts"
Cohesion: 0.22
Nodes (17): dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory() (+9 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.10
Nodes (21): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, InventoryScan, ContextThread, contextThread(), postedProjects() (+13 more)

### Community 138 - "accounted-write.ts"
Cohesion: 0.15
Nodes (20): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), REBASE, rebaseArgs(), rebaseComment(), RedoPayload (+12 more)

### Community 139 - "transport.ts"
Cohesion: 0.15
Nodes (19): auditGhOptions, ProviderRead, ReadGap, supportedGh, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+11 more)

### Community 140 - "featureById"
Cohesion: 0.14
Nodes (9): featureById(), Link, linkFeature(), FeaturePublisher, publishFeature(), FeatureReviewRunner, featureRoute(), FeatureWorkflow (+1 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 142 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (27): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+19 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.16
Nodes (26): comparable(), recordRunEvidence(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress() (+18 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - "routing.cjs"
Cohesion: 0.10
Nodes (34): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), hasPendingDelivery() (+26 more)

### Community 147 - "exercise.cjs"
Cohesion: 0.14
Nodes (22): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+14 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.13
Nodes (26): normalizeRound(), FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey() (+18 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "jira-attempts.ts"
Cohesion: 0.13
Nodes (21): Attempt, attempted(), attemptState(), bound(), covers(), JiraAttempt, jiraAttempts(), JiraAttemptState (+13 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.17
Nodes (6): contentSchema(), JiraIssuePublisher, jiraText(), descriptionPreimage(), plain(), publicationDescription()

### Community 152 - "vendor-readback-action.ts"
Cohesion: 0.10
Nodes (32): checkpointHasMaintenanceAlert(), maintenanceNeedsFollowup(), maintenanceNeedsHumanFollowup(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions, repeatedVendorReviewBlock(), stoppedInVendorReview() (+24 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (22): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+14 more)

### Community 154 - ".pump"
Cohesion: 0.17
Nodes (14): DirectoryReads, withSlackDirectory(), labels, normalize(), profile, readProfile(), search, searchIds() (+6 more)

### Community 155 - "remove-candidate.ts"
Cohesion: 0.19
Nodes (21): repositoryOf(), protectIgnoredFiles(), interruptedRemoval(), assertCandidateDirectory(), candidateDirectoryIdentity(), directory(), moveAside(), moveBack() (+13 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "transport.ts"
Cohesion: 0.21
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), Run, logArchiveLimit, WorkflowAuditTransport, descriptorEnd() (+3 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.11
Nodes (22): contents, inspectedGraphifyCheckout(), within(), workflow, graphifyPath, id, job, pageSchema (+14 more)

### Community 160 - "common.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "plan-handoff.ts"
Cohesion: 0.16
Nodes (27): assertPlanIssue(), assertPlanOwner(), issueInputs(), planBinding(), planningCandidate(), planWorker(), readPlanBinding(), requireClearOwner() (+19 more)

### Community 163 - "local-config.ts"
Cohesion: 0.18
Nodes (19): assertFeaturePlanningConfig(), goalEvidencePath(), AlertAssessor, assertAlertAssessors(), authority, assertUniqueProjectKeys(), Entry, LocalBindings (+11 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.18
Nodes (17): packContextFailure(), PackedContextFailure, unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase (+9 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "assignment-poll-interval.ts"
Cohesion: 0.16
Nodes (16): maintenanceCandidate(), cleanupDue(), BACKLOG_PROMOTION, promotionBase(), promotionEffects(), unsettledAlert(), BOTS, settledTrackerLink() (+8 more)

### Community 167 - "prewriter.ts"
Cohesion: 0.23
Nodes (14): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+6 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.26
Nodes (13): Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked(), row() (+5 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "controller-runtime.ts"
Cohesion: 0.08
Nodes (25): project, [projectId, jobId, ...extra], assessmentDomain, assessmentSubject(), hash, payload, row, originalWriter() (+17 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "workflow-audit/audit.ts"
Cohesion: 0.18
Nodes (19): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+11 more)

### Community 174 - "daily-cto.ts"
Cohesion: 0.08
Nodes (25): DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage(), repeats(), dailyReviewPrompt(), dailyReviewDate(), reviewWeekday() (+17 more)

### Community 175 - "time-ledger.ts"
Cohesion: 0.17
Nodes (21): correctionAttempted(), publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), timeLedger(), syncing, TimeLedger (+13 more)

### Community 176 - "goal-reporting.ts"
Cohesion: 0.08
Nodes (45): collectCTOFacts(), currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, boundedIntake(), boundedJobs(), boundedMaintenance() (+37 more)

### Community 177 - "useLiveTiming.ts"
Cohesion: 0.22
Nodes (14): LiveAnchor, AzureBuild, lastWall, sample(), subscribe(), subscribers, useLiveClock(), liveBuildTiming() (+6 more)

### Community 178 - "fetch-history.ts"
Cohesion: 0.27
Nodes (10): assertReadAcquisition(), historyEnvironment(), scratchHistory(), fetch(), HistoryPin, HistorySource, Pull, commitPresent() (+2 more)

### Community 179 - "pnpm-age-violation.ts"
Cohesion: 0.22
Nodes (16): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+8 more)

### Community 180 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 181 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 182 - "workflow-log/assignment.ts"
Cohesion: 0.27
Nodes (12): recoverMergeCI(), firstDiagnosticAssignment(), watchCurrentMergeActions(), workflowLogExcerpts(), exactMergePushRuns(), LogSelection, Selection, selectLogAttempt() (+4 more)

### Community 183 - "retire-history.ts"
Cohesion: 0.22
Nodes (12): FailedNativeOwnership, readHistoryScope(), applyDisposition(), enqueueHistoryRetirement(), hash, historicalRecordDigest(), Intent, records() (+4 more)

### Community 184 - "inspect.ts"
Cohesion: 0.20
Nodes (15): checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant(), executableAclsExcludeGrants() (+7 more)

### Community 185 - "bareSpans"
Cohesion: 0.19
Nodes (15): apostropheEnd(), bareSpans(), credentialSpans(), genuineGap(), headerValueEnd(), isQueryLabel(), labelBefore(), nameEnd() (+7 more)

### Community 186 - "interrupted-work-recovery.ts"
Cohesion: 0.27
Nodes (9): interruptAdoptions(), legacy(), REMOVED_FIELDS, retireLegacyRecovery(), goalNoticeNeverDispatched(), maintenanceNoticeNeverDispatched(), checkpointOutcome(), Outcome (+1 more)

### Community 187 - "covered-alert/observe.ts"
Cohesion: 0.18
Nodes (24): [id, job, ...extra], project, assessOriginal(), privatePath(), coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), observeCoveredAlert() (+16 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "wiki-check.ts"
Cohesion: 0.20
Nodes (11): checks, checkWikiMerge(), earlierChecker, Failure, markdown(), outputs, Tree, tree() (+3 more)

### Community 192 - "json-layers.ts"
Cohesion: 0.26
Nodes (9): decode(), decodedIndex(), evenRunBefore(), JsonLayers, LayerString, opensValue(), SIMPLE, strings() (+1 more)

### Community 193 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 194 - "compare-handoffs.ts"
Cohesion: 0.25
Nodes (9): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict, document() (+1 more)

### Community 195 - "request-contract.ts"
Cohesion: 0.15
Nodes (21): read(), acceptedCheckpointResult(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact() (+13 more)

### Community 196 - "codex-rollout.ts"
Cohesion: 0.29
Nodes (9): attributedThread(), add(), CodexRequest, CodexTokens, FIELDS, parseCodexRollout(), same(), tokens() (+1 more)

### Community 197 - ".getEffect"
Cohesion: 0.15
Nodes (14): reconcileBacklogPromotions(), settleReceiptlessPromotion(), harnessMergeAttempted(), mergeEffects(), officeMerge(), published(), Write, officeMergeProvenance() (+6 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 199 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 200 - "windowFor"
Cohesion: 0.31
Nodes (8): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take()

### Community 201 - "publisher-wait.ts"
Cohesion: 0.21
Nodes (11): covered(), inventory(), Mode, page, Publisher, publisherWait(), Read, releaseTarget() (+3 more)

### Community 202 - "history-archive.ts"
Cohesion: 0.40
Nodes (7): archiveOldReports(), RETAINED_REPORTS, archiveByMonth(), archiveHistory(), archiveMonth(), archiveOldTaskDetail(), TASK_DETAIL_DAYS

### Community 203 - "bare-value.ts"
Cohesion: 0.30
Nodes (11): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+3 more)

### Community 204 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "price-table.ts"
Cohesion: 0.20
Nodes (8): CacheWriteDuration, CODEX_ROWS, ModelRow, OPENAI_LONG_CONTEXT_INPUT_TOKENS, OPENAI_PRICING_AS_OF, OPENAI_PRICING_URL, Rates, PriceRef

### Community 207 - "history-budget.ts"
Cohesion: 0.10
Nodes (24): boundedOutput(), assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox (+16 more)

### Community 208 - "pre-push-boundary.ts"
Cohesion: 0.20
Nodes (13): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+5 more)

### Community 209 - "github.ts"
Cohesion: 0.12
Nodes (23): withGitHubOperation(), GitHubMonitor, ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, Api (+15 more)

### Community 210 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): resumeSwitch(), assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand() (+2 more)

### Community 211 - "command-registry.ts"
Cohesion: 0.29
Nodes (4): CommandRegistry, CommandScope, inside(), RegisteredCommand

### Community 212 - "evidence-digest.ts"
Cohesion: 0.44
Nodes (7): ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), RequirementPostimage

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "contracts/failed-check-diagnosis.ts"
Cohesion: 0.53
Nodes (7): failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail(), failedCheckDetail(), failedCheckLink()

### Community 216 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 219 - "requeue-returned.ts"
Cohesion: 0.48
Nodes (6): requeueSpentPreflight(), busy(), placedAfterStop(), requeueReturned(), recheckCandidate(), requeueCandidateReview()

### Community 220 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 221 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 224 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 225 - "install-service.mjs"
Cohesion: 0.33
Nodes (4): file, folder, logs, root

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

### Community 228 - "action-maintenance.ts"
Cohesion: 0.53
Nodes (4): ActionFact, harperReviewed(), maintenanceAction(), nativeReadbackOwner()

### Community 234 - "handover-cms.ts"
Cohesion: 0.40
Nodes (3): file, project, root

### Community 235 - "merge-reads.cjs"
Cohesion: 0.50
Nodes (3): { execFileSync }, mergeGh(), repositoryRead()

### Community 236 - "codexAccounting"
Cohesion: 0.50
Nodes (5): codexPriceRef(), codexAccounting(), merge(), codexCost(), unpriced()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `github-delivery.ts`, `assertDeliveryMayMutate`, `statusField`, `hasUncertainEffects`, `shared.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `ref_node_util`, `run-retrospective.ts`, `requests.ts`, `checkedProjectKey`, `index.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `sanitize`, `activeEffectId`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `linked-pickup.ts`, `retired-completion.ts`, `.save`, `assignment-poll.ts`, `features.ts`, `draft-provenance.ts`, `ref_node_crypto`, `review-dependencies.ts`, `ref_node_path`, `retrospective-facts.ts`, `ref_node_sqlite`, `HistoryRefusal`, `project-bindings.ts`, `GitHubDelivery`, `route-activation.ts`, `trial-pr-edit.ts`, `tracking-issue.ts`, `scheduled-captures.ts`, `StageResult`, `draft-provenance.ts`, `coordination.ts`, `authorize.ts`, `stopped-record.ts`, `config.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `admit-repair-waits.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `digest`, `.transaction`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `run-accounting.ts`, `conversations/conversations.ts`, `pr-observation-graphql.ts`, `checkpoint-completion.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `accept-retrospective.ts`, `assign-unowned-issue.ts`, `scheduled-work.ts`, `azure.ts`, `request.ts`, `promotion-pr.ts`, `outbox.ts`, `agents.ts`, `features/commands.ts`, `jira-to-do.ts`, `hours-history.ts`, `restart-writer.ts`, `readBoundedNoFollowSync`, `brain/brain-maintenance.ts`, `promotion-pr.ts`, `it-request.ts`, `bot-redo/ledger.ts`, `Offices`, `state-parts.ts`, `backlog-promotion.ts`, `ticket-evidence.ts`, `writer-admission.ts`, `continue-unsealed-qa.ts`, `office-authors.ts`, `redact-evidence.ts`, `run.ts`, `it-specialist.ts`, `effect.ts`, `notifications.ts`, `merge-wiki-sync.cjs`, `write-boundary.ts`, `read-only-stop.ts`, `scheduler.ts`, `engine.ts`, `track-alerts.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `accounted-write.ts`, `featureById`, `session-bridge.ts`, `write-credential-scope.ts`, `time-scope.ts`, `cost-ledger.ts`, `routing.cjs`, `exercise.cjs`, `jira-attempts.ts`, `vendor-readback-action.ts`, `remove-candidate.ts`, `plan-handoff.ts`, `assignment-poll-interval.ts`, `prewriter.ts`, `controller-runtime.ts`, `workflow-audit/audit.ts`, `daily-cto.ts`, `time-ledger.ts`, `goal-reporting.ts`, `source-review-boundary.ts`, `workflow-log/assignment.ts`, `retire-history.ts`, `inspect.ts`, `interrupted-work-recovery.ts`, `covered-alert/observe.ts`, `request-contract.ts`, `.getEffect`, `source-comparison-packet.ts`, `github.ts`, `continue-access-only-plan.ts`, `requeue-returned.ts`, `SessionBridge`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03153512268580034 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `shared.ts` to `github-delivery.ts`, `assertDeliveryMayMutate`, `statusField`, `scheduler.ts`, `hasUncertainEffects`, `officeTime`, `track-alerts.ts`, `run-retrospective.ts`, `readiness/failed-check-diagnosis.ts`, `ref_node_util`, `run-retrospective.ts`, `accounted-write.ts`, `requests.ts`, `resume-arrivals.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `sanitize`, `activeEffectId`, `routing.cjs`, `App.tsx`, `linked-pickup.ts`, `remove-candidate.ts`, `retired-completion.ts`, `assignment-poll.ts`, `draft-provenance.ts`, `ref_node_crypto`, `plan-handoff.ts`, `ref_node_path`, `assignment-poll-interval.ts`, `prewriter.ts`, `GitHubDelivery`, `controller-runtime.ts`, `tracking-issue.ts`, `trial-pr-edit.ts`, `workflow-audit/audit.ts`, `StageResult`, `goal-reporting.ts`, `coordination.ts`, `stopped-record.ts`, `workflow-log/assignment.ts`, `inspect.ts`, `interrupted-work-recovery.ts`, `covered-alert/observe.ts`, `ticket-stage-runner.ts`, `scan.ts`, `.getEffect`, `pr-observation-graphql.ts`, `marker-correction.ts`, `recovery-read-scope.ts`, `assign-unowned-issue.ts`, `scheduled-work.ts`, `call-scope.ts`, `request.ts`, `outbox.ts`, `features/commands.ts`, `contracts/failed-check-diagnosis.ts`, `restart-writer.ts`, `requeue-returned.ts`, `readBoundedNoFollowSync`, `bot-redo/ledger.ts`, `backlog-promotion.ts`, `writer-admission.ts`, `Store`, `it-specialist.ts`, `effect.ts`, `notifications.ts`, `merge-wiki-sync.cjs`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `assertDeliveryMayMutate` be split into smaller, more focused modules?**
  _Cohesion score 0.053606065949567974 - nodes in this community are weakly interconnected._
- **Why does `digest()` connect `hasUncertainEffects` to `github-delivery.ts`, `assertDeliveryMayMutate`, `shared.ts`, `readiness/failed-check-diagnosis.ts`, `failed-native-archive.ts`, `ref_node_util`, `run-retrospective.ts`, `requests.ts`, `metadata-recheck-cards.ts`, `observed.ts`, `sanitize`, `vendor-readback-action.ts`, `assignment-poll.ts`, `draft-provenance.ts`, `review-dependencies.ts`, `ref_node_path`, `plan-handoff.ts`, `GitHubDelivery`, `controller-runtime.ts`, `tracking-issue.ts`, `workflow-audit/audit.ts`, `trial-pr-edit.ts`, `StageResult`, `draft-provenance.ts`, `workflow-log/assignment.ts`, `failed-native-files.ts`, `retire-history.ts`, `maintenance/maintenance.ts`, `worker-runtime.ts`, `covered-alert/observe.ts`, `digest`, `release-marker-policy.ts`, `source-review-evidence.ts`, `wiki-check.ts`, `marker-correction.ts`, `scheduled-work.ts`, `pre-push-boundary.ts`, `request.ts`, `outbox.ts`, `promotion-pr.ts`, `quota-writer-attribution.ts`, `Store`, `continue-unsealed-qa.ts`, `it-specialist.ts`, `effect.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `statusField` be split into smaller, more focused modules?**
  _Cohesion score 0.11248185776487664 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.060927152317880796 - nodes in this community are weakly interconnected._