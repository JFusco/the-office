# Graph Report - the-office  (2026-12-29)

## Corpus Check
- 2022 files · ~921,889 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11148 nodes · 53116 edges · 214 communities (206 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1538 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `236fb4a8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shared.ts
- hasUncertainEffects
- InspectorContent.tsx
- officeTime
- GitHubDelivery
- digest
- retired-completion.ts
- run-retrospective.ts
- resume-arrivals.ts
- agents.ts
- decide-review.ts
- Store
- call-scope.ts
- index.ts
- metadata-recheck-cards.ts
- knowledge.ts
- sanitize
- scan.ts
- sanitizeObject
- display-check.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- worker-runtime.ts
- action-facts.ts
- .save
- review-dependencies.ts
- assignment-poll.ts
- EffectIntent
- PeoplePanel.tsx
- resume-arrivals.ts
- projects.ts
- engine.ts
- CommandFailure
- ref_node_sqlite
- indeterminate
- project-bindings.ts
- redactEvidence
- MapView.tsx
- write-boundary.ts
- covered-alert/observe.ts
- incidents.ts
- scheduled-captures.ts
- offices.ts
- checkpoint-completion.ts
- cx
- instruction-coverage.ts
- goal-reviews.ts
- .emit
- credential-spans.ts
- stopped-record.ts
- workflow-audit/audit.ts
- time-readback.ts
- store.ts
- maintenance/maintenance.ts
- Library.tsx
- producer.ts
- blocker-followups.ts
- remove-candidate.ts
- pilot-delivery.ts
- source-review-evidence.ts
- ticket-stage-runner.ts
- jira-time.ts
- sign-in-unpark.ts
- jira-stage.ts
- coordination-pump.ts
- pr-observation-graphql.ts
- knowledge/routes.ts
- delivery-retry.ts
- records.ts
- Role
- investigations/ledger.ts
- judge-resumes.ts
- retrospective-facts.ts
- release-marker-stop.ts
- scheduled-work.ts
- provider-observation.ts
- spawn-command.ts
- admit-improvement.ts
- historical-link-edit.ts
- promotion-pr.ts
- vendor-readback-action.ts
- qa/assignment.ts
- features/commands.ts
- retry-publication.ts
- TelemetryPanel.tsx
- on-merge-sync.cjs
- hours-history.ts
- activeEffectId
- replay.ts
- source-scan-archive.ts
- ref_node_child_process
- prewriter.ts
- cms-handoff/ledger.ts
- it-request.ts
- common.cjs
- original-writer.ts
- npm-inventory.ts
- cms-handoff/capture.ts
- useOfficePreferences.ts
- state-parts.ts
- linked-pickup.ts
- ref_node_fs
- ticket-evidence.ts
- source-comparison-packet.ts
- connectWith
- jira-attempts.ts
- snapshot-stores.ts
- failed-native-files.ts
- classify-marked-commits.ts
- run-accounting.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- LessonReviewState.tsx
- time-ledger.ts
- failed-native-provider.ts
- merge-wiki-sync.cjs
- daily-cto.ts
- owned-artifact.ts
- credential-spans.ts
- handover-cms.ts
- observe-github-merges.ts
- quota-writer-attribution.ts
- project-policy-config.ts
- recovery-read-scope.ts
- audit-plan-candidates.cjs
- Ticket
- scheduler.ts
- DeploymentFence
- work.ts
- workflow-log/capture.ts
- readiness/failed-check-diagnosis.ts
- failed-native-archive.ts
- session-context-client.ts
- continue-access-only-plan.ts
- original-cache.ts
- session-inventory-worker.ts
- session-bridge.ts
- server/cli.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- .transaction
- ITDeskBlockers.tsx
- time-scope.ts
- session-context-file.ts
- Agents
- accept-retrospective.ts
- pre-tool-vendor-readback.ts
- harness-baseline.ts
- github-delivery.ts
- upstream-window.ts
- recorded-gh-command.ts
- ref_zod
- routing.cjs
- provider-evidence.ts
- wiki-graph.cjs
- plans.cjs
- write-credential-scope.ts
- restoreInPlace
- session-context-file.ts
- refresh-issue-state.cjs
- intent.ts
- live-reach.ts
- session-scope.ts
- recorded-gh-command.ts
- record-push.ts
- session-scope.ts
- marker/recheck.ts
- normalize-question.ts
- .getEffect
- office-authors.ts
- conversations/conversations.ts
- outbox.ts
- notifications.ts
- schema-refusal.ts
- security.ts
- TicketJob
- history-budget.ts
- source-review-boundary.ts
- reconcile-merges.cjs
- release-marker-policy.ts
- observed.ts
- packed-consumer-pnpm.ts
- tracking-issue.ts
- resume-control.ts
- cms-source-coverage.ts
- detail-html.cjs
- retire-history.ts
- http/commands.ts
- retired-links.cjs
- transport.ts
- HistoryRefusal
- github-readiness.ts
- unit-test-scope.mjs
- compare-handoffs.ts
- validate_pr_body.cjs
- extract-worker.mjs
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- JiraWorklogTransport
- delivery-repairs.ts
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 793 edges
2. `TicketJob` - 482 edges
3. `digest()` - 428 edges
4. `GitHubDelivery` - 264 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 200 edges
8. `workKey()` - 172 edges
9. `StageResult` - 161 edges
10. `OfficeSnapshot` - 158 edges

## Surprising Connections (you probably didn't know these)
- `publish()` --indirect_call--> `title()`  [INFERRED]
  scripts/graphify/publish-refresh.cjs → src/knowledge/map/grouping.ts
- `BreakdownTable()` --indirect_call--> `cell()`  [INFERRED]
  src/telemetry/BreakdownTable.tsx → scripts/wiki/archive-plan.cjs
- `DeliveryAuthorityInput` --references--> `HarnessRequest`  [EXTRACTED]
  server/delivery/harness/delivery-authority.ts → src/contracts/work.ts
- `Write` --references--> `EffectIntent`  [EXTRACTED]
  server/delivery/publication/own-description.ts → src/contracts/work.ts
- `UnrecordedResult` --references--> `StageResult`  [EXTRACTED]
  server/jira-azure/unrecorded-result.ts → src/shared.ts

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
- 2-file cycle: `server/delivery/recovery/marker/recheck.ts -> server/scheduling/requests.ts -> server/delivery/recovery/marker/recheck.ts`
- 3-file cycle: `server/delivery/pipeline/github-delivery.ts -> server/delivery/readiness/publisher-target.ts -> server/delivery/readiness/track-adopted-review.ts -> server/delivery/pipeline/github-delivery.ts`
- 3-file cycle: `server/delivery/recovery/preparation/published-draft-conflict.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/repairs/conflict-chain.ts -> server/delivery/recovery/preparation/published-draft-conflict.ts`
- 3-file cycle: `server/delivery/readiness/automation-conflict.ts -> server/delivery/repairs/bot-redo/reconcile.ts -> server/delivery/readiness/automation-merge.ts -> server/delivery/readiness/automation-conflict.ts`
- 3-file cycle: `server/delivery/harness/run-harness-stage.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/harness/run-harness-stage.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/publication/metadata-context.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/recovery/implementation/saved-prerequisite-handoff.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/delivery/repairs/conflict-repair.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`
- 3-file cycle: `server/delivery/pipeline/accept-stage-result.ts -> server/scheduling/requests.ts -> server/delivery/pipeline/github-delivery.ts -> server/delivery/pipeline/accept-stage-result.ts`

## Communities (214 total, 8 thin omitted)

### Community 0 - "shared.ts"
Cohesion: 0.03
Nodes (136): currentBoundWorker(), OPEN_FINDINGS_STOP, metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed, withoutReviewAdvisories() (+128 more)

### Community 1 - "hasUncertainEffects"
Cohesion: 0.03
Nodes (118): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightClaim(), liveBasePreflightClaim(), basePreflightReads(), exhaustBasePreflight() (+110 more)

### Community 2 - "InspectorContent.tsx"
Cohesion: 0.07
Nodes (56): SendMessage, recover(), OutboxSavedImplementation(), apply(), review(), OutboxSavedPlan(), reconcile(), FeatureList() (+48 more)

### Community 3 - "officeTime"
Cohesion: 0.07
Nodes (105): clockOptions, day, Instant, milliseconds, minutes, officeDate(), officeTime(), seconds (+97 more)

### Community 4 - "GitHubDelivery"
Cohesion: 0.05
Nodes (106): hasOrdinaryLaneWrite(), assessDeliveryAuthority(), accounting, DeliverySubject, nonDelivery, originalReads, resolveDeliveryWork(), scheduledReconciliation() (+98 more)

### Community 5 - "digest"
Cohesion: 0.04
Nodes (148): checkCompetingCheckout(), assertParkDecision(), metadataParkRecheck(), Park, parkLease(), publishedMetadataRecheckCurrent(), reassessmentId(), requestPublishedMetadataRecheck() (+140 more)

### Community 6 - "retired-completion.ts"
Cohesion: 0.16
Nodes (16): brainCheckpointCompletion(), PublishedPR, publishedWorkCleanedUp(), completion, digest, file, followup, pr (+8 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.05
Nodes (116): bindLegacyRetries(), LEGACY_LIMIT, BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), learningDigest() (+108 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (98): writerOutbox(), jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), withoutPackageAgeDetail() (+90 more)

### Community 9 - "agents.ts"
Cohesion: 0.05
Nodes (60): slackSendPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, TRIAGE_CHAT, PrerequisitesSchema, declaredReviewInputSchema (+52 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.04
Nodes (125): pendingQuotaBaseRecovery(), reviewedImplementer(), scratchInstructions(), APPROACH_GUIDANCE, assertRecoveredImplementationApproach(), reviewInstructions(), deliveryTask(), DeliveryTaskInput (+117 more)

### Community 11 - "Store"
Cohesion: 0.03
Nodes (31): [id, job, ...extra], project, CorrectionStep, GitHubFeaturePublisher, verifyFeatureEnhance(), JiraFeaturePublisher, FeatureReviewRunner, FeatureWorkflow (+23 more)

### Community 12 - "call-scope.ts"
Cohesion: 0.05
Nodes (69): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, CallCounts (+61 more)

### Community 13 - "index.ts"
Cohesion: 0.05
Nodes (68): alertScanHealth(), Link, linkFeature(), assertQuestionVisibility(), featureRoute(), close(), config, itSpecialist (+60 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.08
Nodes (70): admittedOwners(), matchingOwner(), advanceMetadataPark(), Parked, releaseWords(), sentAnything(), CardResumeRoute, cardResumeRoute() (+62 more)

### Community 15 - "knowledge.ts"
Cohesion: 0.06
Nodes (51): brainMaintenance(), PUBLICATION_EVIDENCE, learningMetrics(), learningSignals(), recordAcceptedKnowledge(), recordCitations(), sameSubject(), knowledgeCitation() (+43 more)

### Community 16 - "sanitize"
Cohesion: 0.15
Nodes (28): directions, meetingBrief(), gitRead(), verifiedReferences(), acceptTurn(), Answer, assessor(), contribution (+20 more)

### Community 17 - "scan.ts"
Cohesion: 0.05
Nodes (89): checkProvenance(), carry(), RequestContext, Source, Checks, ChecksForHead, labels, Observation (+81 more)

### Community 18 - "sanitizeObject"
Cohesion: 0.10
Nodes (34): archiveOldReports(), RETAINED_REPORTS, az(), AzureMonitor, buildUrl(), prUrl(), readInPairs(), ProviderPR (+26 more)

### Community 19 - "display-check.ts"
Cohesion: 0.05
Nodes (80): displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS, comparison(), DeployedFixes, DeployedFixesInput (+72 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (73): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+65 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.07
Nodes (44): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+36 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.07
Nodes (57): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), recordDeployedFixes(), dismiss() (+49 more)

### Community 23 - "index.tsx"
Cohesion: 0.07
Nodes (71): lessonDecisionState(), OutboxLessonDecision(), authors, FeatureConversation(), QuestionRound(), MemoryRow(), save(), lessonIssueFeedback() (+63 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.07
Nodes (73): enumerateIntakeBoard(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), resolveBlockedTransition(), document() (+65 more)

### Community 25 - "deploy.ts"
Cohesion: 0.08
Nodes (56): Body, DeploymentFenceState, fenceTokenDigest(), StoreDatabase, ControllerEffects, controllerEffects(), DEPLOY_PROJECT, alive() (+48 more)

### Community 26 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (109): candidateWorkspaceEnvironment(), suppliedInstructionsCodexArguments(), concernsInvestigation(), AssignmentHints, assignmentQuery(), common, problems, products (+101 more)

### Community 27 - "action-facts.ts"
Cohesion: 0.17
Nodes (18): planningRejection(), rejectedDecision(), ActionFact, ActionStores, currentContract(), Finding, finding(), readback (+10 more)

### Community 28 - ".save"
Cohesion: 0.11
Nodes (28): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), installedNode() (+20 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (65): backupObserver(), identity(), privateHistory(), stat(), INVENTORY_FILE, acquireDeployLock(), DeployLock, DeployLockOwner (+57 more)

### Community 30 - "assignment-poll.ts"
Cohesion: 0.05
Nodes (73): currentOutbox(), noticeState(), queueMergeNotice(), rejectStalePromotions(), confirmedGone(), goneQuery(), STOPPED, stoppedReviewKeys() (+65 more)

### Community 31 - "EffectIntent"
Cohesion: 0.08
Nodes (39): PublicationReceipt, Assign, Board, Content, GitHubIssuePublisher, hasIssueBody(), number(), same() (+31 more)

### Community 32 - "PeoplePanel.tsx"
Cohesion: 0.11
Nodes (36): Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona, PERSONAS, DirectoryGroup (+28 more)

### Community 33 - "resume-arrivals.ts"
Cohesion: 0.09
Nodes (75): releaseFunds(), ReleasedBy, writerReleaseEvidence(), coveredAuthority(), canonical(), displayBySubject(), AWS_KEY_ID, JSON_WEB_TOKEN (+67 more)

### Community 34 - "projects.ts"
Cohesion: 0.05
Nodes (71): AUTO_ADOPT_BOTS, AutoAdoptBot, EffectiveAutoAdopt, effectiveAutoAdopt(), RETIRED_AUTO_ADOPT_BOTS, IntakeView, assertFeaturePlanningConfig(), escaped() (+63 more)

### Community 35 - "engine.ts"
Cohesion: 0.07
Nodes (21): savePickup(), noQuotaHold, applyIntakeObservation(), checkMail(), drainMail(), requestMail(), jiraIssueRows(), enableNightly() (+13 more)

### Community 36 - "CommandFailure"
Cohesion: 0.10
Nodes (23): CommandFailure, accountKey(), currentSubscription(), Subscription, Options, PickupSelectionWait, QuotaAssignment, recheckAccount() (+15 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.06
Nodes (66): assessmentSubject(), originalWriter(), privateInventory(), backupDependencies(), record(), RecoveryDependency, BackupEntry, BackupInput (+58 more)

### Community 38 - "indeterminate"
Cohesion: 0.19
Nodes (27): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), readSuffix(), withFinalLF(), fetchMissingTips() (+19 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.07
Nodes (43): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+35 more)

### Community 40 - "redactEvidence"
Cohesion: 0.11
Nodes (26): PacketInput, absent(), IncidentChange, IncidentLedger, isOpen(), Recorded, redactEvidence(), admitRepairWaits() (+18 more)

### Community 41 - "MapView.tsx"
Cohesion: 0.05
Nodes (61): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeNode, CameraPose, flightPose(), cameraTarget(), fitOverview() (+53 more)

### Community 42 - "write-boundary.ts"
Cohesion: 0.04
Nodes (140): commentId(), CommentIntent, CommentReceipt, conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment() (+132 more)

### Community 43 - "covered-alert/observe.ts"
Cohesion: 0.06
Nodes (75): accountedWrite(), OwnerCloseoutBoard, publishedHead(), sha(), assessOriginal(), privatePath(), coveredEffects(), matchesCoveredCloseIntent() (+67 more)

### Community 44 - "incidents.ts"
Cohesion: 0.08
Nodes (54): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), digest(), fingerprint() (+46 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.15
Nodes (42): automaticPickupStatus(), createFeature(), assertEnrollable(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequests() (+34 more)

### Community 46 - "offices.ts"
Cohesion: 0.07
Nodes (21): QuestionNotifications, connectInitiative(), attemptedFiling(), leadershipContext(), hasUnsavedOfficeMirror(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore() (+13 more)

### Community 47 - "checkpoint-completion.ts"
Cohesion: 0.22
Nodes (8): BrainStatusSchema, identity, acceptedBrainReadback(), coverageSchema, nativeReadbackOwner(), verified, dailyCheckpointRoute(), Project

### Community 48 - "cx"
Cohesion: 0.07
Nodes (65): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+57 more)

### Community 49 - "instruction-coverage.ts"
Cohesion: 0.18
Nodes (26): checkExistingWork(), completedRepairCoverage(), ExistingWork, improvementConflict(), knownImprovement(), distinct(), identity(), improvementIncident() (+18 more)

### Community 50 - "goal-reviews.ts"
Cohesion: 0.20
Nodes (16): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, applyGoalReview(), DeliveryJob, EvidenceRefSchema, hasCurrentGoalReview() (+8 more)

### Community 51 - ".emit"
Cohesion: 0.06
Nodes (70): approveFeature(), mutation(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), discoveryPrompt(), planPrompt(), artifactPath() (+62 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.07
Nodes (64): capabilityBlockedReviews(), latestReviews(), WriterEvidence, boundedEvidence(), expectedWait(), StopFacts, FailedMailCheck, lastFailedMailCheck() (+56 more)

### Community 54 - "workflow-audit/audit.ts"
Cohesion: 0.13
Nodes (26): attemptReads(), auditStoppedWorkflow(), input, number, Packet, RunRead, runRead(), graphifyDefinition() (+18 more)

### Community 55 - "time-readback.ts"
Cohesion: 0.18
Nodes (15): Attempt, correctionAttempted(), JiraAttempt, JiraWorklogExpected, Ledger, Read, dueReadback(), missedSinceVerified() (+7 more)

### Community 56 - "store.ts"
Cohesion: 0.03
Nodes (273): recoverCTOInput(), recordJobApproach(), closeoutReceipt(), checkAdoption(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership (+265 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.04
Nodes (69): qualify(), maintenancePolicies(), CheckpointEligibility, sourceReview(), sourceReviewFindings, completeNativeCheckpoint(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance (+61 more)

### Community 58 - "Library.tsx"
Cohesion: 0.09
Nodes (42): guidanceExcerpt(), ApprovalPreview(), loadPreview(), DeliveryProps, FeatureDelivery(), TicketPreview(), FeatureDocuments(), MarkdownBody (+34 more)

### Community 59 - "producer.ts"
Cohesion: 0.11
Nodes (26): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+18 more)

### Community 60 - "blocker-followups.ts"
Cohesion: 0.10
Nodes (54): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), followupRecord() (+46 more)

### Community 61 - "remove-candidate.ts"
Cohesion: 0.06
Nodes (68): initialBacklog(), initialManualStart(), recordCandidateCleanup(), candidateIdentity(), candidateSlug(), createCandidate(), Execute, readCandidate() (+60 more)

### Community 62 - "pilot-delivery.ts"
Cohesion: 0.15
Nodes (37): approvedDelivery(), bindDelivery(), featureDeliveryContext(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled() (+29 more)

### Community 63 - "source-review-evidence.ts"
Cohesion: 0.07
Nodes (68): original(), baseline, BaselineClaim, checkSourceComparison(), observeSourceComparison(), handoffFinding(), sourceHandoff(), readRetainedSource() (+60 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (72): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+64 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.13
Nodes (35): unresolvedAttempts(), bindingOf(), finishVerifiedEffects(), locks, matches(), publishJiraTime(), readBack(), readBackEntry() (+27 more)

### Community 66 - "sign-in-unpark.ts"
Cohesion: 0.19
Nodes (17): MAX_SIGN_IN_UNPARKS, hasPendingDelivery(), resumeAfterSignIn(), signInWait(), BrowserPage, browserPages(), ReadPages, SignInState (+9 more)

### Community 67 - "jira-stage.ts"
Cohesion: 0.05
Nodes (63): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, boundedDiagnostics(), Diagnostics (+55 more)

### Community 68 - "coordination-pump.ts"
Cohesion: 0.07
Nodes (62): reconcileNoticeConfirmations(), implementationLane(), admissionMarker(), conflictingAlertAdmissionClaim(), hasDispatchEvidence(), stampAlertAdmissionOnlyClaim(), verifiedAlertAdmissionOnlyClaim(), prepareWriterAdmission() (+54 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.06
Nodes (58): withGitHubOperation(), responseBody(), ISSUE_PAGE, isTimestamp(), ListedIssue, listedOpenIssues(), OPEN_ISSUES, ChildRequest (+50 more)

### Community 70 - "knowledge/routes.ts"
Cohesion: 0.07
Nodes (39): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), committedNotePage(), BrainGraph, BrainReader, CommittedBrain, GraphNode (+31 more)

### Community 71 - "delivery-retry.ts"
Cohesion: 0.09
Nodes (56): ATTEMPT_DELAYS_MS, decidedFor(), DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob() (+48 more)

### Community 72 - "records.ts"
Cohesion: 0.16
Nodes (28): changeTeam(), id, patch, revision, text, contradictedAssignments(), experiencePreview(), recall() (+20 more)

### Community 73 - "Role"
Cohesion: 0.16
Nodes (25): employeeTargetChanged, hasSource(), proposalDigest(), readEmployeeTarget(), narrowScope(), advanceProposal(), mergedCandidate(), assessed() (+17 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.06
Nodes (58): ctoInputIdentityMatches(), ctoInputRecovered(), acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), ctoReplacementResolution() (+50 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.06
Nodes (47): FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), boundaryCrossed(), Crossing (+39 more)

### Community 76 - "retrospective-facts.ts"
Cohesion: 0.08
Nodes (45): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), knowledgeChatPrompt(), chatRecords() (+37 more)

### Community 77 - "release-marker-stop.ts"
Cohesion: 0.14
Nodes (23): Classification, attachCheckout(), interruptCorrectionAtStartup(), interruptedCorrection(), observeCorrectionCheckout(), observeInterruptedCorrections(), pendingOf(), persistMarkerStop() (+15 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.06
Nodes (56): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), dueSlackReread(), rereadUncertainSlack() (+48 more)

### Community 79 - "provider-observation.ts"
Cohesion: 0.15
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.12
Nodes (24): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+16 more)

### Community 81 - "admit-improvement.ts"
Cohesion: 0.17
Nodes (23): checkEmployeeTarget(), initiativePolicy, permitted(), assertEmployeeBase(), checkEmployeeDraft(), deliveryBlock(), mergedCloseout(), teamFor() (+15 more)

### Community 82 - "historical-link-edit.ts"
Cohesion: 0.12
Nodes (18): account, answer, Binding, edit, event, id, oid, push (+10 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.11
Nodes (39): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+31 more)

### Community 84 - "vendor-readback-action.ts"
Cohesion: 0.14
Nodes (25): investigationEvidence(), InvestigationEvidenceRow, invocationSource(), officeSource(), vendorRetrospective(), hasUnsettledReadbackReceipt(), isHarperReadbackProofHold(), localReadActions (+17 more)

### Community 85 - "qa/assignment.ts"
Cohesion: 0.12
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+18 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.12
Nodes (58): commandFeature(), reviewQuestions(), featureItemComplete(), reconcileFeatureCompletion(), captureRequest(), automaticIntakeWait(), reserveReplacement(), stageBudget() (+50 more)

### Community 87 - "retry-publication.ts"
Cohesion: 0.17
Nodes (11): shaPattern, Attempt, commit, date, files, id, pull, ref (+3 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (37): TelemetryReport, AzureBuild, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens(), usd() (+29 more)

### Community 89 - "on-merge-sync.cjs"
Cohesion: 0.19
Nodes (22): fieldSpan(), keyPattern(), list(), parseListLiteral(), quote(), render(), scalar(), splitFrontmatter() (+14 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.19
Nodes (20): ticketNumber(), correctedPublication(), retainCorrectionHold(), settleHoursCorrection(), Attempt, boundHoursCorrection(), covers(), exactHoursReceipt() (+12 more)

### Community 91 - "activeEffectId"
Cohesion: 0.05
Nodes (136): basePreflightLane(), resumeBasePreflightBoard(), settledBasePreflightWrite(), NOT_AT_TARGET, recheckBasePreflight(), basePreflightLaneId(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite() (+128 more)

### Community 92 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.09
Nodes (24): CaptureRecipient, captureRecipient(), maximumSealedCapture, openCaptureEnvelope(), openSourceCapture(), payload, readPrivateKey(), recipientFingerprint() (+16 more)

### Community 94 - "ref_node_child_process"
Cohesion: 0.14
Nodes (12): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision(), file, folder, logs (+4 more)

### Community 95 - "prewriter.ts"
Cohesion: 0.25
Nodes (13): CoveringPull, landedFix(), MergeAfterAlertFix, verifyLanding(), fixingDelta(), NoSurvivingFix, resolvedVersions(), vulnerableVersion() (+5 more)

### Community 96 - "cms-handoff/ledger.ts"
Cohesion: 0.21
Nodes (17): captureEvidence, cmsHandoffHistory(), CmsHandoffObservation, cmsHandoffSubject(), cmsIssueBinding(), decode(), instant, observation (+9 more)

### Community 97 - "it-request.ts"
Cohesion: 0.17
Nodes (33): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+25 more)

### Community 98 - "common.cjs"
Cohesion: 0.20
Nodes (12): fs, main(), parse(), path, atomicWrite(), crypto, { execFileSync }, fs (+4 more)

### Community 99 - "original-writer.ts"
Cohesion: 0.21
Nodes (13): actionInventory(), NativeAction, passiveEvents, passiveItems, passiveRecords, originalWriterPull(), readOriginalWriter(), inventory() (+5 more)

### Community 100 - "npm-inventory.ts"
Cohesion: 0.24
Nodes (13): assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack(), relative() (+5 more)

### Community 101 - "cms-handoff/capture.ts"
Cohesion: 0.23
Nodes (12): cmsCaptureContext(), CmsCaptureRefusal, CmsCaptureWitness, originShape, payloadShape, proofStage(), responseShape, verifyCmsCapture() (+4 more)

### Community 102 - "useOfficePreferences.ts"
Cohesion: 0.07
Nodes (23): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, acceptPreferences(), PreferenceCandidate (+15 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (22): systemClock, applyConnectionSettings(), closeConnection(), optimizeOnOpen(), CTOConfiguration, PartRow, partSize(), StateParts (+14 more)

### Community 104 - "linked-pickup.ts"
Cohesion: 0.04
Nodes (121): refreshBacklogPromotionOutbox(), deliveryIntakeBlocker(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+113 more)

### Community 105 - "ref_node_fs"
Cohesion: 0.09
Nodes (49): runningRevision(), runningRevision(), releaseIdentity(), runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease() (+41 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.12
Nodes (27): assetDownloader(), attachmentKind(), evidenceDirectory(), storeEvidence(), CoverageState, EVIDENCE_LIMITS, EvidenceAttachment, EvidenceReadContext (+19 more)

### Community 107 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 108 - "connectWith"
Cohesion: 0.33
Nodes (6): twgProfile(), connectWith(), data(), envelope(), JiraWorklogs, WorklogSave

### Community 109 - "jira-attempts.ts"
Cohesion: 0.33
Nodes (9): attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open(), provenNeverSent() (+1 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.13
Nodes (30): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+22 more)

### Community 111 - "failed-native-files.ts"
Cohesion: 0.10
Nodes (20): author, card, checkout, comment, commit, failedNativeFiles(), failure, final (+12 more)

### Community 112 - "classify-marked-commits.ts"
Cohesion: 0.15
Nodes (21): ClassifyInput, classifyMarkedCommits(), WalkedCommit, Change, commitChanges(), Impact, Inventories, namedEntries() (+13 more)

### Community 113 - "run-accounting.ts"
Cohesion: 0.05
Nodes (62): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), backfillClaudeCost(), CompletionReader, add(), CodexRequest (+54 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.09
Nodes (57): readControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), DeployCommandOptions, report(), status(), deploy() (+49 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.13
Nodes (20): changedPaths(), { execFileSync }, files, isMapInput(), mapOnly(), { execFileSync }, git(), publish() (+12 more)

### Community 116 - "service-health.ts"
Cohesion: 0.05
Nodes (59): replacedReadback(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), args, expired, historical, historicalSlackDisplay (+51 more)

### Community 117 - "LessonReviewState.tsx"
Cohesion: 0.33
Nodes (9): Context, keyOf(), LessonReviewAction, LessonReviewProvider(), finish(), start(), LessonReviewState, sendingKey() (+1 more)

### Community 118 - "time-ledger.ts"
Cohesion: 0.22
Nodes (13): publishableEntry(), settlementPending(), superseded(), ticketUnresolved(), syncing, TimeLedger, dueUnsent(), markUnsent() (+5 more)

### Community 119 - "failed-native-provider.ts"
Cohesion: 0.36
Nodes (7): projectById(), checkout(), FailedCatalog, page(), positive(), sha(), verifyFailedCatalog()

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.13
Nodes (28): absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh, FAILING, hasWikiIdentity(), isId() (+20 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.06
Nodes (43): deliveryMetrics(), median(), RollupResult, lastFriday(), ROLLUP_HISTORY, rollupDue(), RollupHooks, rollupPrompt() (+35 more)

### Community 122 - "owned-artifact.ts"
Cohesion: 0.21
Nodes (15): read(), BoundedBytes, byteIdentity(), done(), readBoundedNoFollow(), readBoundedNoFollowSync(), readOwnedSessionArtifact(), reasonOf() (+7 more)

### Community 123 - "credential-spans.ts"
Cohesion: 0.05
Nodes (69): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+61 more)

### Community 124 - "handover-cms.ts"
Cohesion: 0.22
Nodes (6): project, [projectId, jobId, ...extra], file, project, root, projectData()

### Community 125 - "observe-github-merges.ts"
Cohesion: 0.13
Nodes (22): clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, Candidate, Detail (+14 more)

### Community 126 - "quota-writer-attribution.ts"
Cohesion: 0.16
Nodes (18): attributedThread(), codexHome(), createdAt(), dayDirs(), readCodexRollout(), ROLLOUT_MAX_BYTES, rolloutHeader(), RolloutScan (+10 more)

### Community 127 - "project-policy-config.ts"
Cohesion: 0.28
Nodes (7): cmsSourceHandoffPolicy, CmsSourceHandoffPolicy, githubNodeId, githubObjectId, positiveId, parseHolds(), policySchema

### Community 128 - "recovery-read-scope.ts"
Cohesion: 0.07
Nodes (46): openPullInventory(), checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue(), gitHubSourcePinned(), PollOutcome, ReadVerdict (+38 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "Ticket"
Cohesion: 0.06
Nodes (50): nextAttemptAt(), classifyStop(), carriedNotRepeated(), changeScopeNote(), Scoped, JiraOperations, Carried, findingsOwedToRetest() (+42 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.08
Nodes (22): helperTelemetry(), Clock, OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork() (+14 more)

### Community 132 - "DeploymentFence"
Cohesion: 0.38
Nodes (3): assertToken(), DeploymentFence, DeploymentFenceRouteContext

### Community 133 - "work.ts"
Cohesion: 0.13
Nodes (20): effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness, AssignmentResult (+12 more)

### Community 134 - "workflow-log/capture.ts"
Cohesion: 0.11
Nodes (27): supportedGh, checkPrivateLogFile(), FileIdentity, logDestination(), directories(), sameFile(), UnsafeLogDirectory, aclRecordHasGrant() (+19 more)

### Community 135 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.07
Nodes (49): actionsRunId(), CheckJobAgreement, checkJobAgreement(), isKnownCheckStatus(), positive(), STATE, UNFINISHED, commitStatusFailed() (+41 more)

### Community 136 - "failed-native-archive.ts"
Cohesion: 0.44
Nodes (8): checkFailedNative(), completedClaim(), failedNativeScope(), historicalHold, inventory(), priorCase(), requireArchive(), SessionOwnership

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (18): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, packContextFailure(), PackedContextFailure, ContextThread, contextThread() (+10 more)

### Community 138 - "continue-access-only-plan.ts"
Cohesion: 0.54
Nodes (6): Document, document(), isAccessOnlyPlan(), settledAccessOnlyState(), continueAccessOnlyPlan(), entryExists()

### Community 139 - "original-cache.ts"
Cohesion: 0.22
Nodes (11): attemptArchive(), Original, originalCacheObservation(), attemptTimestamp(), logArchiveLimit, WorkflowAuditTransport, descriptorEnd(), validExtraFields() (+3 more)

### Community 140 - "session-inventory-worker.ts"
Cohesion: 0.32
Nodes (6): InventoryScan, postedProjects(), inventoryWorker(), Request, Result, unavailable()

### Community 141 - "session-bridge.ts"
Cohesion: 0.11
Nodes (31): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+23 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.17
Nodes (24): NOT_LANDED_SETTLE_MS, costLedger(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId(), OutsideEdit (+16 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.12
Nodes (32): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+24 more)

### Community 146 - ".transaction"
Cohesion: 0.09
Nodes (24): ConversationRetry, reconcileConversation(), featureById(), FeaturePublisher, publishFeature(), reconcilePublication(), uncertainPublications(), reserveIdentity() (+16 more)

### Community 147 - "ITDeskBlockers.tsx"
Cohesion: 0.16
Nodes (20): assignmentDiagnostics(), diagnosticContext(), diagnosticSnapshot(), followUpPicture(), publishITReport(), deskBlockerSummary(), DeskRecord, reason() (+12 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.18
Nodes (19): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), nextQuestion(), orderedQuestions() (+11 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "Agents"
Cohesion: 0.17
Nodes (9): ConversationResultSchema, followupReadOnly(), slackVerifyPrompt(), canFileGithubIssue(), followupAction(), githubFollowupPrompt(), harperHandoff(), goalReportContext() (+1 more)

### Community 151 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (19): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+11 more)

### Community 152 - "pre-tool-vendor-readback.ts"
Cohesion: 0.09
Nodes (41): ProducedIssue, historicalApprovals, HistoricalCommandPair, HistoricalParserScope, historicalWriter, inspectHistoricalCommands(), knownRecordCounts, literalOptions() (+33 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "github-delivery.ts"
Cohesion: 0.03
Nodes (128): BasePreflightBoardRetry, findingsBlock(), conflictRefreshInstruction(), dependabotReviewGuidance(), nextJobStage(), Execute, readSuppliedInstructions(), runsInPrimaryCheckout() (+120 more)

### Community 155 - "upstream-window.ts"
Cohesion: 0.33
Nodes (6): ConfirmedWindows, CheckResult, checkUpstreamWindow(), commit, comparison, sha

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "ref_zod"
Cohesion: 0.10
Nodes (14): assessmentDomain, hash, payload, row, Fetch, NpmPublication, statementSchema, commit (+6 more)

### Community 158 - "routing.cjs"
Cohesion: 0.12
Nodes (29): fs, main(), path, digest(), frontmatterProblems(), adjacency(), edgeCost(), edgeKey() (+21 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.10
Nodes (24): attemptObservation(), resolveRetainedJobs(), checkoutObservation(), contents, inspectedGraphifyCheckout(), within(), workflow, attemptJobs() (+16 more)

### Community 160 - "wiki-graph.cjs"
Cohesion: 0.23
Nodes (17): slash(), substantive(), wikiPath(), collect(), add(), frontmatterTarget(), fs, kind() (+9 more)

### Community 161 - "plans.cjs"
Cohesion: 0.20
Nodes (18): walk(), association(), auditedDigests(), candidate(), collapseByTitle(), discover(), fromMarkdown(), fs (+10 more)

### Community 162 - "write-credential-scope.ts"
Cohesion: 0.25
Nodes (13): assertPushCredential(), Execute, assertBoundPushDestination(), digest(), Execute, file(), PUSH_HOOKS, pushHookChain() (+5 more)

### Community 163 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 164 - "session-context-file.ts"
Cohesion: 0.21
Nodes (14): unpackContextFailure(), ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile() (+6 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.19
Nodes (21): ensureInside(), hasSymlinkComponent(), advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository() (+13 more)

### Community 166 - "intent.ts"
Cohesion: 0.07
Nodes (45): GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles(), ContinuationIO (+37 more)

### Community 167 - "live-reach.ts"
Cohesion: 0.47
Nodes (5): GIT_NETWORK, LIVE_PROVIDERS, liveReach(), networkUrl(), remoteUrls()

### Community 168 - "session-scope.ts"
Cohesion: 0.25
Nodes (14): TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares(), pricedAmount(), ranked() (+6 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "record-push.ts"
Cohesion: 0.19
Nodes (14): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+6 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "marker/recheck.ts"
Cohesion: 0.08
Nodes (53): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+45 more)

### Community 173 - "normalize-question.ts"
Cohesion: 0.29
Nodes (9): FeatureHarnessOption, FeatureOption, FeatureQuestion, FeatureRoundAuthor, folded(), normalizeQuestion(), optionId(), RawQuestion (+1 more)

### Community 174 - ".getEffect"
Cohesion: 0.05
Nodes (73): defaultPickupStatus(), published(), pushUnread(), diagnosticProof(), recoverDiscovery(), scopeNote(), officeMergeProvenance(), GitHubOperations (+65 more)

### Community 175 - "office-authors.ts"
Cohesion: 0.04
Nodes (99): harnessMergeAttempted(), mergeEffects(), officeMerge(), ActiveEntry, effectId(), entry(), fail(), GitHubAppConfig (+91 more)

### Community 176 - "conversations/conversations.ts"
Cohesion: 0.05
Nodes (58): assertConversationReadback(), Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+50 more)

### Community 177 - "outbox.ts"
Cohesion: 0.07
Nodes (41): finishLegacyItReadback(), githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved() (+33 more)

### Community 178 - "notifications.ts"
Cohesion: 0.04
Nodes (60): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), clamp(), LIMITS, MergedPR (+52 more)

### Community 179 - "schema-refusal.ts"
Cohesion: 0.60
Nodes (5): claudeError(), ErrorMetadata, schemaErrorMetadata(), schemaPath(), schemaRefusal()

### Community 181 - "security.ts"
Cohesion: 0.13
Nodes (16): redactUnquoted(), AFTER_JSON_ESCAPE, BEARER_CREDENTIAL, escapedAt(), HEADER_CREDENTIAL, HEADER_OPERAND, HEADER_PREFIX, isJsonText() (+8 more)

### Community 182 - "TicketJob"
Cohesion: 0.03
Nodes (191): readBoundRecovery(), readBoundResult(), inspect(), draftStoppedByInvestigation(), isInvestigationClaim(), readQuotaCandidate(), quotaEffects(), readQuotaEffects() (+183 more)

### Community 183 - "history-budget.ts"
Cohesion: 0.12
Nodes (16): boundedOutput(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, statusForms, assertCompleteStatusTrace(), passive (+8 more)

### Community 186 - "source-review-boundary.ts"
Cohesion: 0.17
Nodes (19): sourceGap, coverage, sourceMarker, priorComparisons(), savedSourceEvidence(), assertSourceReviewCommand(), contains(), identity (+11 more)

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.21
Nodes (15): remoteSlug(), collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull() (+7 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.19
Nodes (12): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+4 more)

### Community 191 - "observed.ts"
Cohesion: 0.05
Nodes (89): commit(), positiveProviderId(), workflowComparison(), assessments(), forLesson(), confirmedBy(), coverageGuidance(), coverageInputs() (+81 more)

### Community 195 - "tracking-issue.ts"
Cohesion: 0.09
Nodes (45): readBackOrThrow(), retryRead(), closesIssue(), linkedBody(), linkPR(), DependabotPR, dependabotPR(), inPickupLane() (+37 more)

### Community 196 - "resume-control.ts"
Cohesion: 0.24
Nodes (9): ResumeArrivalsInput, absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext (+1 more)

### Community 197 - "cms-source-coverage.ts"
Cohesion: 0.26
Nodes (12): canonicalObservationTime(), cmsSourceCoverageView(), countBy(), emptyArray(), publicMaintenance(), publicMaintenanceRun(), CMS_COVERAGE_SOURCE, CmsSourceCoverageMode (+4 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 200 - "retire-history.ts"
Cohesion: 0.23
Nodes (11): FailedNativeOwnership, readHistoryScope(), applyDisposition(), hash, historicalRecordDigest(), Intent, records(), retireIncompleteHistory() (+3 more)

### Community 203 - "http/commands.ts"
Cohesion: 0.06
Nodes (57): configureNotices(), retryRecipientLookup(), bindDiscoveryResume(), DiscoveryResumeInput, requeueWaitedImplement(), enqueueMarkerReview(), enqueueMetadataRecovery(), laneRefusal (+49 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "transport.ts"
Cohesion: 0.19
Nodes (12): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, captureWorkflowLog(), writerGap(), config(), ghLaunchProfile() (+4 more)

### Community 207 - "HistoryRefusal"
Cohesion: 0.11
Nodes (37): assertNoCheckoutFilters(), records(), unreadable(), protectedCheckoutStatus(), classifyCommitProbe(), assertReadAcquisition(), historyEnvironment(), scratchHistory() (+29 more)

### Community 208 - "github-readiness.ts"
Cohesion: 0.05
Nodes (121): majorBranch(), majorIdentityRefusal(), majorTurn(), MISSING_NATIVE_LINK, botAccount(), LABEL, readBotClosure(), retirable() (+113 more)

### Community 209 - "unit-test-scope.mjs"
Cohesion: 0.60
Nodes (4): full(), pathsFromDiff(), selectPaths(), selectUnitTests()

### Community 210 - "compare-handoffs.ts"
Cohesion: 0.31
Nodes (7): compareHandoffs(), FixtureRunner, measured(), Observation, RecordedReview, Settings, Verdict

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 221 - "delivery-repairs.ts"
Cohesion: 0.09
Nodes (37): CheckoutMismatch, Execute, installDependencies(), major(), removeAdoptedClone(), withHarnessWork(), Check, harnessChecks() (+29 more)

### Community 223 - "session-snapshot-cleanup.ts"
Cohesion: 0.40
Nodes (5): SNAPSHOT_PREFIX, removeStaleSessionSnapshots(), SNAPSHOT_SWEEP_MS, STALE_SNAPSHOT_MS, sweepStaleSessionSnapshots()

### Community 226 - "qa-plan-retry.ts"
Cohesion: 0.67
Nodes (3): QAPlanRetry, QAPlanRetryProof, QAPlanRetryRequest

### Community 227 - "slack-supersession.ts"
Cohesion: 0.50
Nodes (3): SlackReplacementRequest, SlackSupersession, SlackSupersessionView

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `Store` to `shared.ts`, `hasUncertainEffects`, `GitHubDelivery`, `digest`, `retired-completion.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `agents.ts`, `decide-review.ts`, `index.ts`, `metadata-recheck-cards.ts`, `knowledge.ts`, `sanitize`, `sanitizeObject`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `worker-runtime.ts`, `action-facts.ts`, `.save`, `assignment-poll.ts`, `EffectIntent`, `resume-arrivals.ts`, `engine.ts`, `CommandFailure`, `ref_node_sqlite`, `project-bindings.ts`, `redactEvidence`, `write-boundary.ts`, `covered-alert/observe.ts`, `scheduled-captures.ts`, `offices.ts`, `checkpoint-completion.ts`, `instruction-coverage.ts`, `goal-reviews.ts`, `.emit`, `stopped-record.ts`, `workflow-audit/audit.ts`, `time-readback.ts`, `store.ts`, `maintenance/maintenance.ts`, `blocker-followups.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `source-review-evidence.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `sign-in-unpark.ts`, `jira-stage.ts`, `coordination-pump.ts`, `pr-observation-graphql.ts`, `knowledge/routes.ts`, `delivery-retry.ts`, `records.ts`, `Role`, `investigations/ledger.ts`, `judge-resumes.ts`, `retrospective-facts.ts`, `release-marker-stop.ts`, `scheduled-work.ts`, `provider-observation.ts`, `admit-improvement.ts`, `historical-link-edit.ts`, `promotion-pr.ts`, `vendor-readback-action.ts`, `features/commands.ts`, `hours-history.ts`, `activeEffectId`, `prewriter.ts`, `cms-handoff/ledger.ts`, `it-request.ts`, `original-writer.ts`, `cms-handoff/capture.ts`, `state-parts.ts`, `linked-pickup.ts`, `ticket-evidence.ts`, `source-comparison-packet.ts`, `jira-attempts.ts`, `classify-marked-commits.ts`, `run-accounting.ts`, `service-health.ts`, `time-ledger.ts`, `failed-native-provider.ts`, `daily-cto.ts`, `owned-artifact.ts`, `observe-github-merges.ts`, `quota-writer-attribution.ts`, `Ticket`, `scheduler.ts`, `workflow-log/capture.ts`, `failed-native-archive.ts`, `continue-access-only-plan.ts`, `session-bridge.ts`, `time-scope.ts`, `cost-ledger.ts`, `.transaction`, `ITDeskBlockers.tsx`, `Agents`, `accept-retrospective.ts`, `pre-tool-vendor-readback.ts`, `github-delivery.ts`, `ref_zod`, `write-credential-scope.ts`, `intent.ts`, `record-push.ts`, `marker/recheck.ts`, `.getEffect`, `office-authors.ts`, `conversations/conversations.ts`, `outbox.ts`, `notifications.ts`, `TicketJob`, `source-review-boundary.ts`, `observed.ts`, `tracking-issue.ts`, `resume-control.ts`, `retire-history.ts`, `http/commands.ts`, `HistoryRefusal`, `github-readiness.ts`, `delivery-repairs.ts`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `shared.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03434816549570648 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `recovery-read-scope.ts`, `hasUncertainEffects`, `shared.ts`, `scheduler.ts`, `GitHubDelivery`, `digest`, `workflow-log/capture.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `readiness/failed-check-diagnosis.ts`, `decide-review.ts`, `officeTime`, `call-scope.ts`, `InspectorContent.tsx`, `metadata-recheck-cards.ts`, `scan.ts`, `App.tsx`, `Outbox.tsx`, `github-delivery.ts`, `action-facts.ts`, `ref_zod`, `assignment-poll.ts`, `resume-arrivals.ts`, `write-boundary.ts`, `covered-alert/observe.ts`, `marker/recheck.ts`, `record-push.ts`, `.getEffect`, `office-authors.ts`, `conversations/conversations.ts`, `outbox.ts`, `notifications.ts`, `stopped-record.ts`, `workflow-audit/audit.ts`, `store.ts`, `maintenance/maintenance.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `sign-in-unpark.ts`, `tracking-issue.ts`, `coordination-pump.ts`, `delivery-retry.ts`, `Role`, `release-marker-stop.ts`, `scheduled-work.ts`, `github-readiness.ts`, `admit-improvement.ts`, `activeEffectId`, `delivery-repairs.ts`, `prewriter.ts`, `original-writer.ts`, `linked-pickup.ts`, `service-health.ts`, `observe-github-merges.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `hasUncertainEffects` be split into smaller, more focused modules?**
  _Cohesion score 0.034101382488479264 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `Store` to `hasUncertainEffects`, `GitHubDelivery`, `digest`, `retired-completion.ts`, `failed-native-archive.ts`, `agents.ts`, `continue-access-only-plan.ts`, `call-scope.ts`, `index.ts`, `session-bridge.ts`, `cost-ledger.ts`, `sanitizeObject`, `display-check.ts`, `incidents/routes.ts`, `ref_node_fs`, `pre-tool-vendor-readback.ts`, `github-delivery.ts`, `deploy.ts`, `.save`, `worker-runtime.ts`, `assignment-poll.ts`, `EffectIntent`, `engine.ts`, `CommandFailure`, `ref_node_sqlite`, `indeterminate`, `intent.ts`, `project-bindings.ts`, `redactEvidence`, `record-push.ts`, `marker/recheck.ts`, `incidents.ts`, `.getEffect`, `office-authors.ts`, `checkpoint-completion.ts`, `notifications.ts`, `.emit`, `TicketJob`, `time-readback.ts`, `store.ts`, `maintenance/maintenance.ts`, `producer.ts`, `remove-candidate.ts`, `pilot-delivery.ts`, `observed.ts`, `ticket-stage-runner.ts`, `source-review-evidence.ts`, `jira-time.ts`, `tracking-issue.ts`, `coordination-pump.ts`, `resume-control.ts`, `knowledge/routes.ts`, `retire-history.ts`, `Role`, `http/commands.ts`, `provider-observation.ts`, `github-readiness.ts`, `admit-improvement.ts`, `historical-link-edit.ts`, `hours-history.ts`, `activeEffectId`, `delivery-repairs.ts`, `source-scan-archive.ts`, `cms-handoff/ledger.ts`, `cms-handoff/capture.ts`, `ref_node_fs`, `ticket-evidence.ts`, `connectWith`, `deploy-command.ts`, `service-health.ts`, `time-ledger.ts`, `failed-native-provider.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `InspectorContent.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07042253521126761 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06580077286389008 - nodes in this community are weakly interconnected._