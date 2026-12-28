# Graph Report - the-office  (2026-12-28)

## Corpus Check
- 2014 files · ~914,565 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .tsv 1)

## Summary
- 11088 nodes · 52603 edges · 224 communities (217 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 1523 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2571be29`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- github-delivery.ts
- activeEffectId
- it-specialist.ts
- officeTime
- ownedPath
- GitHubDelivery
- engine.ts
- run-retrospective.ts
- resume-arrivals.ts
- knowledge.ts
- decide-review.ts
- holdReason
- rate-limit-samples.ts
- index.ts
- metadata-recheck-cards.ts
- office-lessons.ts
- sanitize
- work-results.ts
- workKey
- process.ts
- App.tsx
- Outbox.tsx
- incidents/routes.ts
- index.tsx
- ref_node_fs
- deploy.ts
- checkedProjectKey
- action-facts.ts
- .save
- review-dependencies.ts
- .emit
- features.ts
- OrgChart.tsx
- ref_node_crypto
- intent.ts
- review-advisories.ts
- jira-stage.ts
- ref_node_sqlite
- original-git.ts
- project-bindings.ts
- record-trigger.ts
- constellation-runtime.ts
- trial-comment.ts
- covered-alert/observe.ts
- incidents.ts
- scheduled-captures.ts
- ref_zod
- admit-improvement.ts
- cx
- file-lesson-issue.ts
- goal-reporting.ts
- features.ts
- credential-spans.ts
- stopped-record.ts
- readBoundedBytesNoFollowSync
- pilot-delivery.ts
- worker-runtime.ts
- maintenance/maintenance.ts
- Button
- cms-handoff/capture.ts
- scheduled-captures.ts
- runRequest
- .transaction
- accessibility-sources.ts
- ticket-stage-runner.ts
- jira-time.ts
- metered-runner.ts
- sign-in-unpark.ts
- coordination.ts
- pr-observation-graphql.ts
- weekly-rollup.ts
- pr-observation-graphql.ts
- marker-correction.ts
- RecoveryReadEvidence
- investigations/ledger.ts
- judge-resumes.ts
- retrospective-subject.ts
- assignment-poll-interval.ts
- scheduled-work.ts
- azure.ts
- spawn-command.ts
- recovery-read-scope.ts
- github-readiness.ts
- promotion-pr.ts
- outbox.ts
- agents.ts
- features/commands.ts
- retry-publication.ts
- TelemetryPanel.tsx
- commit-object.ts
- hours-history.ts
- restart-writer.ts
- hasUncertainEffects
- source-scan-archive.ts
- currentAssignment
- office-time.ts
- OfficeProject
- it-request.ts
- backlog-promotion.ts
- deliveryInputSha256
- readiness/failed-check-diagnosis.ts
- Offices
- preferences-store.ts
- state-parts.ts
- handsOff
- service-plist.ts
- ticket-evidence.ts
- writer-admission.ts
- qa/assignment.ts
- vendor-readback-action.ts
- snapshot-stores.ts
- failed-native-archive.ts
- indeterminate
- route-activation.ts
- deploy-command.ts
- ref_node_child_process
- service-health.ts
- SessionBridge
- trial-pr-edit.ts
- .getEffect
- merge-wiki-sync.cjs
- daily-cto.ts
- executeGitHubWrite
- security.ts
- notifications.ts
- Coordinator
- run-accounting.ts
- scan.ts
- contracts/write-identity.ts
- audit-plan-candidates.cjs
- read-only-stop.ts
- scheduler.ts
- provider-observation.ts
- work.ts
- display-check.ts
- pnpm-age-violation.ts
- shared.ts
- session-context-client.ts
- trial-packet.ts
- workflow-log/capture.ts
- owner-merged-stopped.ts
- session-bridge.ts
- identity-runtime.ts
- time-scope.ts
- cost-ledger.ts
- archive-plan.cjs
- stage-result-schema.ts
- ServiceHealthPanel.tsx
- time-scope.ts
- session-context-file.ts
- accept-retrospective.ts
- JiraIssuePublisher
- ref_node_path
- harness-baseline.ts
- on-merge-sync.cjs
- move-aside.ts
- recorded-gh-command.ts
- demand-facts.ts
- routing.cjs
- provider-evidence.ts
- common.cjs
- plans.cjs
- accept-stage-result.ts
- replay.ts
- session-context-file.ts
- refresh-issue-state.cjs
- digest
- failed-invocation.ts
- session-scope.ts
- recorded-gh-command.ts
- record-push.ts
- session-scope.ts
- unpublished-candidate.ts
- resolve-recipient.ts
- legacy-recovery.ts
- app-config.ts
- conversations/conversations.ts
- source-review-boundary.ts
- brain-suggestion.ts
- GitHubOperations
- packed-consumer-pnpm.ts
- dates.cjs
- stale-base-update.ts
- Execute
- OfficeConfigView.tsx
- retrospective-prompt.ts
- seeded-office-lessons.ts
- salvage-worktree.ts
- reconcile-merges.cjs
- release-marker-policy.ts
- observed.ts
- excerpts.ts
- controller-runtime.ts
- transport.ts
- detail-html.cjs
- windowFor
- repair.ts
- claude-session-context.ts
- http/commands.ts
- source-comparison-packet.ts
- retired-links.cjs
- session-coverage.ts
- HistoryRefusal
- ref_node_util
- reuse-quality.mjs
- DeploymentFence
- evidence-artifacts.ts
- validate_pr_body.cjs
- extract-worker.mjs
- restoreInPlace
- extract-worker.mjs
- validate_wiki_pr_body.cjs
- projects.ts
- plan-competition.ts
- TicketJob
- highestStableAtLeast
- session-snapshot-cleanup.ts
- qa-plan-retry.ts
- slack-supersession.ts
- acl_record
- qa-case-attestation.ts
- production.ts
- qa-plan-retry.ts
- slack-supersession.ts

## God Nodes (most connected - your core abstractions)
1. `Store` - 787 edges
2. `TicketJob` - 478 edges
3. `digest()` - 413 edges
4. `GitHubDelivery` - 260 edges
5. `command()` - 219 edges
6. `holdReason()` - 207 edges
7. `currentAssignment()` - 193 edges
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
- `chatRecords()` --indirect_call--> `lessonKey()`  [INFERRED]
  server/knowledge/chat-records.ts → src/knowledge/lesson-groups.ts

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

## Communities (224 total, 7 thin omitted)

### Community 0 - "github-delivery.ts"
Cohesion: 0.04
Nodes (96): BasePreflightBoardRetry, assertNoModelFallback(), findingsBlock(), BOARD_RULE, conflictRefreshInstruction(), DECISION_RULE, implementInstruction(), dependabotReviewGuidance() (+88 more)

### Community 1 - "activeEffectId"
Cohesion: 0.05
Nodes (129): resumeBasePreflightBoard(), recheckBasePreflight(), ordinaryLaneWrite(), reconcileOrdinaryLaneWrite(), BLOCK, harnessBlockMove(), harnessParkedCard(), noted() (+121 more)

### Community 2 - "it-specialist.ts"
Cohesion: 0.08
Nodes (38): replacedReadback(), OwnerStepItem, ownerStepItems(), signIn(), completedConflictDraftUnresolved(), publishedDraftConflictUnresolved(), repeatConflictRepairUnresolved(), recoverBoardPreflights() (+30 more)

### Community 3 - "officeTime"
Cohesion: 0.06
Nodes (115): officeTime(), SendMessage, FeatureList(), followUp(), labels, ServiceHealthRow(), EmployeeJournal(), BlockerFollowups() (+107 more)

### Community 4 - "ownedPath"
Cohesion: 0.06
Nodes (72): assessmentDomain, assessmentSubject(), assessOriginal(), privatePath(), hash, payload, row, originalWriter() (+64 more)

### Community 5 - "GitHubDelivery"
Cohesion: 0.04
Nodes (154): harnessDelivers(), legacyRecovery(), field(), FIELDS, MetadataField, metadataFields(), metadataParkWords(), metadataStopWords() (+146 more)

### Community 6 - "engine.ts"
Cohesion: 0.04
Nodes (54): scopes, STAGES, withGitHubOperation(), GitHubMonitor, boardStatusIdentity(), Field, issueBoardValue(), Option (+46 more)

### Community 7 - "run-retrospective.ts"
Cohesion: 0.15
Nodes (43): BLOCKING, BlockingTrigger, blockingTrigger(), isBlocking(), suggestionInstruction(), recordLearningOpportunity(), busyMaintenanceIds(), pairedResultSchema() (+35 more)

### Community 8 - "resume-arrivals.ts"
Cohesion: 0.05
Nodes (105): jiraQueueProgress(), nextStage(), failedCheckUrl(), legacyPackageAgeDetail(), packageAgeCause(), packageAgeDetail(), PackageAgeFailure, withoutPackageAgeDetail() (+97 more)

### Community 9 - "knowledge.ts"
Cohesion: 0.08
Nodes (45): AssignmentHints, lessonRank(), priority(), normal(), words(), Bucket, LESSON_LIMIT, lessonPurpose() (+37 more)

### Community 10 - "decide-review.ts"
Cohesion: 0.06
Nodes (101): recoverCompletedQuota(), reviewedImplementer(), assertRecoveredImplementationApproach(), recordJobApproach(), quotaWriterReview(), verifyQuotaWriterReview(), byteDigest(), pathWithin() (+93 more)

### Community 11 - "holdReason"
Cohesion: 0.05
Nodes (121): partialLocalCleanupCandidate(), completedPreparation(), savedActivationFailure(), assertContinuationWorker(), continuationNativeReview(), continuationWorktree(), dependencyVersion(), handoffSavedPrerequisites() (+113 more)

### Community 12 - "rate-limit-samples.ts"
Cohesion: 0.08
Nodes (24): add(), addSource(), busiest(), CallLedger, Entry, sourceRows(), Sources, noCalls() (+16 more)

### Community 13 - "index.ts"
Cohesion: 0.06
Nodes (56): Link, linkFeature(), featureRoute(), close(), config, itSpecialist, loadedRevision, offices (+48 more)

### Community 14 - "metadata-recheck-cards.ts"
Cohesion: 0.07
Nodes (91): advanceMetadataPark(), Parked, releaseWords(), sentAnything(), effectiveParkPickup(), decisionMarker(), activeMetadataPark(), finishMetadataPark() (+83 more)

### Community 15 - "office-lessons.ts"
Cohesion: 0.09
Nodes (48): assessments(), forLesson(), knowledgeChatPrompt(), chatRecords(), confirmedBy(), lessonInProject(), decideOfficeProposal(), mirrorOfficeKnowledge() (+40 more)

### Community 16 - "sanitize"
Cohesion: 0.07
Nodes (94): creditedTechnicalReview(), laterRepairStep(), usesTechnicalReviewCredit(), checkEmployeeTarget(), employeeTargetChanged, hasSource(), permitted(), proposalDigest() (+86 more)

### Community 17 - "work-results.ts"
Cohesion: 0.10
Nodes (39): Source, Checks, ChecksForHead, labels, Observation, observations(), terminal, check (+31 more)

### Community 18 - "workKey"
Cohesion: 0.10
Nodes (62): assertOriginal(), hasOrdinaryLaneWrite(), resolveDeliveryWork(), retiredStageClaim(), restoreBlockedDecision(), BlockReadPhase, intent(), assertBoardAdmissionBinding() (+54 more)

### Community 19 - "process.ts"
Cohesion: 0.06
Nodes (55): [id, job, ...extra], project, boundGitHubRunner(), displayDescendant(), inHistoryOf(), CompareMemory, compareMemory(), COMPARES_PER_PASS (+47 more)

### Community 20 - "App.tsx"
Cohesion: 0.05
Nodes (66): createConversationDrafts(), activity, modes, TeamSettings(), TrialSummary(), BrainDrawer(), releaseSoundEvents, themeColor (+58 more)

### Community 21 - "Outbox.tsx"
Cohesion: 0.05
Nodes (55): knowledgeOutbox(), ChatMarkdown(), checkpointWorkHistory(), runStatusLabels, Conversation(), ConversationDraft, handoffStatusLabel, DAYS (+47 more)

### Community 22 - "incidents/routes.ts"
Cohesion: 0.05
Nodes (90): actionFacts(), planningOwner(), citationFault(), CitationSchema, SourceVersions, sourceVersions(), dismiss(), DISMISSAL_CITATIONS (+82 more)

### Community 23 - "index.tsx"
Cohesion: 0.05
Nodes (80): lessonDecisionState(), OutboxLessonDecision(), OutboxLessonDigest(), BrainSuggestions(), save(), Page, ratings, lessonIssueFeedback() (+72 more)

### Community 24 - "ref_node_fs"
Cohesion: 0.10
Nodes (57): assignableUsers(), saveHumanAssignee(), enumerateIntakeBoard(), resolveBlockedTransition(), document(), transitionWithComment(), jiraAccount(), jiraCollection() (+49 more)

### Community 25 - "deploy.ts"
Cohesion: 0.09
Nodes (54): Body, DeploymentFenceState, fenceTokenDigest(), ControllerEffects, DEPLOY_PROJECT, abandon(), advance(), DeployContext (+46 more)

### Community 26 - "checkedProjectKey"
Cohesion: 0.05
Nodes (66): knowledgeActivity(), knowledgeActivityPage(), assignmentKnowledge(), assignmentQuery(), common, problems, products, relevantNote() (+58 more)

### Community 27 - "action-facts.ts"
Cohesion: 0.08
Nodes (37): independentPlan(), planningRejection(), ActionFact, ActionStores, currentContract(), finding(), readback, Source (+29 more)

### Community 28 - ".save"
Cohesion: 0.10
Nodes (41): authorityPath(), grantDirectory(), deliverRequest(), grant, harperGrant(), ownerConfig(), ownerFile(), harperProfile() (+33 more)

### Community 29 - "review-dependencies.ts"
Cohesion: 0.07
Nodes (57): [cmd,...rawArgs], AppTrialCommandIO, INVENTORY_FILE, deployLockPath(), approvedReview(), approvedTargets(), checked(), digest (+49 more)

### Community 30 - ".emit"
Cohesion: 0.07
Nodes (58): currentOutbox(), clearCooldown(), coolDown(), coolingDown(), MERGE_NOTICE_RECHECK_MS, waitKey(), waits, isMergeCommit() (+50 more)

### Community 31 - "features.ts"
Cohesion: 0.08
Nodes (30): assertEnrollable(), FeaturePublisher, PublicationReceipt, publishFeature(), reserveIdentity(), GitHubIssuePublisher, hasIssueBody(), number() (+22 more)

### Community 32 - "OrgChart.tsx"
Cohesion: 0.12
Nodes (33): label(), personaContext(), Department, DEPARTMENTS, EmployeeId, ManagerId, OWNER, Persona (+25 more)

### Community 33 - "ref_node_crypto"
Cohesion: 0.09
Nodes (71): restartStoppedWriters(), unchangedSinceAccepted(), DeliveryAuthorityInput, canonical(), displayBySubject(), Standing, CheckpointEligibility, checkpointEligibility() (+63 more)

### Community 34 - "intent.ts"
Cohesion: 0.11
Nodes (29): implementationReplacementResolution(), GitRead, nativeGitRead(), patchArgs, savedImplementation(), sha(), sourceCopyMatches(), sourceFiles() (+21 more)

### Community 35 - "review-advisories.ts"
Cohesion: 0.53
Nodes (5): metadataCarriedAdvisoryIds(), ownedBefore(), QA_STAGES, reviewAdvisoryIds(), Reviewed

### Community 36 - "jira-stage.ts"
Cohesion: 0.07
Nodes (40): ctoChatPrompt(), itChatPrompt(), jiraChatPrompt(), decisionHistory(), HISTORY_RULE, DISCUSSION_OWNERSHIP, READABLE_REPLY, TRIAGE_CHAT (+32 more)

### Community 37 - "ref_node_sqlite"
Cohesion: 0.07
Nodes (65): privateInventory(), backupDependencies(), record(), RecoveryDependency, backupObserver(), identity(), privateHistory(), stat() (+57 more)

### Community 38 - "original-git.ts"
Cohesion: 0.16
Nodes (31): Classification, readSuffix(), fetchMissingTips(), MarkerObservation, hasCommit(), isSha(), Options, originalGit() (+23 more)

### Community 39 - "project-bindings.ts"
Cohesion: 0.12
Nodes (30): plainWords(), tidy(), blocks(), commentMarkdown(), commentWords(), markdownWords(), ReadableComment, storedWords() (+22 more)

### Community 40 - "record-trigger.ts"
Cohesion: 0.11
Nodes (41): bindLegacyRetries(), LEGACY_LIMIT, baselined(), baselineLearning(), currentTerminalCandidates(), expireLearningPackets(), LEARNING_BASELINES, maintainLearning() (+33 more)

### Community 41 - "constellation-runtime.ts"
Cohesion: 0.08
Nodes (26): CameraPose, flightPose(), cameraTarget(), fitOverview(), focusDistance, overviewDistance, Point, ConstellationRuntime (+18 more)

### Community 42 - "trial-comment.ts"
Cohesion: 0.14
Nodes (35): commentId(), conversation(), exact(), findProofComment(), matchesProofComment(), postProofComment(), readCommentId(), readProofComment() (+27 more)

### Community 43 - "covered-alert/observe.ts"
Cohesion: 0.04
Nodes (111): OwnerCloseoutBoard, coveredAuthority(), coveredEffects(), matchesCoveredCloseIntent(), coveredIssueReadback(), closure(), comment(), landedFix() (+103 more)

### Community 44 - "incidents.ts"
Cohesion: 0.05
Nodes (77): attributedRecords(), foldsItsRun(), groupCandidates(), ObservedIncident, ObservedSubject, displayFailure(), clip(), clipLapse() (+69 more)

### Community 45 - "scheduled-captures.ts"
Cohesion: 0.16
Nodes (43): automaticPickupStatus(), createFeature(), assessmentSignal(), AssessmentSignals, failEvidenceCapture(), CaptureRequest, captureRequest(), captureRequests() (+35 more)

### Community 46 - "ref_zod"
Cohesion: 0.07
Nodes (53): assertFeaturePlanningConfig(), enumerateIntakeList(), inPickupOrder(), Intake, IntakeMatch, text(), escaped(), IntakeBinding (+45 more)

### Community 47 - "admit-improvement.ts"
Cohesion: 0.14
Nodes (29): initiativePolicy, admitImprovement(), destinationMatches(), improvementEligible(), manifestMatchesProject(), receiptMatches(), checkExistingWork(), completedRepairCoverage() (+21 more)

### Community 48 - "cx"
Cohesion: 0.07
Nodes (64): outboxSummary(), displayAgentTask(), withoutElapsed(), CameraBookmark, restoreBookmark(), LiveAgentTask(), Props, RunningTask() (+56 more)

### Community 49 - "file-lesson-issue.ts"
Cohesion: 0.09
Nodes (52): writerRefused(), writerSuccessor(), proposalIssue(), assessLessonGap(), assessment, sentence, attemptedFiling(), checkExistingWork() (+44 more)

### Community 50 - "goal-reporting.ts"
Cohesion: 0.11
Nodes (32): leadershipContext(), knowledgeEntries(), knowledgeOfficeState(), knowledgePromptStore(), collectCTOFacts(), boundedIntake(), boundedJobs(), boundedMaintenance() (+24 more)

### Community 51 - "features.ts"
Cohesion: 0.05
Nodes (68): approveFeature(), assertFeatureDependencyOrder(), featureDependencyEdges(), key(), artifactPath(), digest(), document(), featureRoot() (+60 more)

### Community 52 - "credential-spans.ts"
Cohesion: 0.05
Nodes (19): capture(), contains_projection(), probe(), Responses, direct_commands(), inspect(), literal_shape(), parse_heredoc() (+11 more)

### Community 53 - "stopped-record.ts"
Cohesion: 0.09
Nodes (49): capabilityBlockedReviews(), latestReviews(), boundedEvidence(), expectedWait(), StopFacts, fingerprint(), normalizeCause(), IncidentCollector (+41 more)

### Community 54 - "readBoundedBytesNoFollowSync"
Cohesion: 0.06
Nodes (36): decode(), Native, NativeRead, nativeReads(), Original, originalCacheObservation(), earliestWorkers(), missing() (+28 more)

### Community 55 - "pilot-delivery.ts"
Cohesion: 0.17
Nodes (31): approvedDelivery(), bindDelivery(), featureEffectGate(), assertFeatureGate(), bindFeature(), currentApproval(), enrolled(), featureGate() (+23 more)

### Community 56 - "worker-runtime.ts"
Cohesion: 0.04
Nodes (87): candidateWorkspaceEnvironment(), concernsInvestigation(), assignmentSubject(), dispatchExposure(), prepareExposure(), LessonSelection, contextPacket(), BoundedBytes (+79 more)

### Community 57 - "maintenance/maintenance.ts"
Cohesion: 0.06
Nodes (47): maintenancePolicies(), captureMaintenanceStep(), sourceReview(), sourceReviewFindings, reconcileNativeDelivery(), BRAIN_DEPENDENCY_MERGES, BrainMaintenance, BrainResult (+39 more)

### Community 58 - "Button"
Cohesion: 0.05
Nodes (86): KnowledgeActivity, KnowledgeActivityPage, KnowledgeEdge, KnowledgeMap, KnowledgeNode, authors, FeatureConversation(), ApprovalPreview() (+78 more)

### Community 59 - "cms-handoff/capture.ts"
Cohesion: 0.05
Nodes (70): artifactMetadata, ArtifactMetadata, assertMetadata(), cmsCaptureArtifactName(), cmsCaptureEntry, metadataListing, readCmsArchive(), sealedLimit (+62 more)

### Community 60 - "scheduled-captures.ts"
Cohesion: 0.10
Nodes (52): conversationReadbackReady(), followupOf(), pendingReadback(), queueConversationReadback(), readbackEnding(), uncertainConversations(), readBackConversations(), handoff() (+44 more)

### Community 61 - "runRequest"
Cohesion: 0.09
Nodes (44): closeoutReceipt(), assertCoreCloseoutCoverage(), Assessment, closeoutClaim(), CloseoutOwnership, CoreAssessment, CoreAssessmentV2, closeoutCheckpoint() (+36 more)

### Community 62 - ".transaction"
Cohesion: 0.09
Nodes (48): ConversationRetry, reconcileConversation(), featureById(), featureItemComplete(), reconcileFeatureCompletion(), GitHubFeaturePublisher, automaticIntakeWait(), helperTelemetry() (+40 more)

### Community 63 - "accessibility-sources.ts"
Cohesion: 0.06
Nodes (85): original(), baseline, BaselineClaim, checkSourceComparison(), actionable(), affectedScopes, assignedAsExpected(), Finding (+77 more)

### Community 64 - "ticket-stage-runner.ts"
Cohesion: 0.06
Nodes (68): afterDraft(), ApproachSchema, firstBuildStage(), missingApproachStage(), plannedNext(), recordApproach(), reroute(), stageNeeded() (+60 more)

### Community 65 - "jira-time.ts"
Cohesion: 0.07
Nodes (51): twgProfile(), attempted(), attemptState(), bound(), covers(), jiraAttempts(), JiraAttemptState, open() (+43 more)

### Community 66 - "metered-runner.ts"
Cohesion: 0.11
Nodes (32): boardReadFailure(), failed(), githubAuthError(), graphqlCounts(), refusedByRateLimit(), revalidated, slurpedPages(), succeeded() (+24 more)

### Community 67 - "sign-in-unpark.ts"
Cohesion: 0.06
Nodes (54): MAX_SIGN_IN_UNPARKS, waitingStep(), parksInJira(), readbackDispatchGuidance(), currentEnvironmentWait(), environmentWait(), waitText(), rerunsInterruptedQA() (+46 more)

### Community 68 - "coordination.ts"
Cohesion: 0.08
Nodes (47): MergeNotifications, reconcileNoticeConfirmations(), compatible(), dependencyCompletionKey(), issueKey(), observePrerequisites(), validatePrerequisites(), captureDeliveryFailures() (+39 more)

### Community 69 - "pr-observation-graphql.ts"
Cohesion: 0.08
Nodes (50): githubPRDescription(), ChildRequest, headCheckRuns(), failPRInventory(), legacyPRInventoryCountError, PRInventoryError, closingDirectives(), includeBody() (+42 more)

### Community 70 - "weekly-rollup.ts"
Cohesion: 0.15
Nodes (22): deliveryMetrics(), median(), learningMetrics(), RollupResult, lastFriday(), ROLLUP_HISTORY, rollupDue(), RollupHooks (+14 more)

### Community 71 - "pr-observation-graphql.ts"
Cohesion: 0.10
Nodes (51): ATTEMPT_DELAYS_MS, DeliveryRetryDecision, deliveryRetryDecision(), deliveryRetryDecisions(), harnessCloseoutStop(), preWriterImplement(), readOnlyStageJob(), retryable() (+43 more)

### Community 72 - "marker-correction.ts"
Cohesion: 0.08
Nodes (51): correctionChecks(), HISTORY_SENSITIVE, HISTORY_UNRUNNABLE, REQUIRED_HISTORY_CHECKS, requiredScripts(), applyCorrection(), moveBranch(), CorrectionInput (+43 more)

### Community 74 - "investigations/ledger.ts"
Cohesion: 0.07
Nodes (59): acceptedCompletionResolution(), INVESTIGATION_ATTEMPTS, INVESTIGATION_TIMEOUT, investigationCandidates(), investigationId(), droppedRetrospectiveSource(), investigationEvidence(), investigationEvidenceDigests() (+51 more)

### Community 75 - "judge-resumes.ts"
Cohesion: 0.05
Nodes (64): PacketInput, FLAGS, incidentCommand(), IncidentCommandIO, option(), USAGE, whole(), absent() (+56 more)

### Community 76 - "retrospective-subject.ts"
Cohesion: 0.10
Nodes (38): BrainOverlap, brainOverlap(), brainOverlapQuery(), clip(), fits(), withBrainOverlap(), withDemand(), appendLearningFacts() (+30 more)

### Community 77 - "assignment-poll-interval.ts"
Cohesion: 0.09
Nodes (28): cleanupDue(), defaultPickupStatus(), alertScanHealth(), Attempt, History, observations, Phase, alertScanWindow() (+20 more)

### Community 78 - "scheduled-work.ts"
Cohesion: 0.08
Nodes (48): isFailedITReport(), isInternalReportMessage(), readOnlyHistory(), report(), resolution(), single(), stoppedDeliveryTitle(), vendorReadbackConversationHistory() (+40 more)

### Community 79 - "azure.ts"
Cohesion: 0.09
Nodes (38): az(), buildUrl(), prUrl(), readInPairs(), ProviderPR, readAzurePRs(), fullActivePRs(), observation() (+30 more)

### Community 80 - "spawn-command.ts"
Cohesion: 0.08
Nodes (37): BinaryFileIdentity, ObserveBinaryWrite, observeBinaryWrite(), WriteObservation, childEnvironment(), forWorker(), serviceOnly, exitAwareDeadline() (+29 more)

### Community 81 - "recovery-read-scope.ts"
Cohesion: 0.11
Nodes (42): openPullInventory(), CallCounts, gitHubSourcePinned(), PollOutcome, ReadVerdict, Record, RecoveryReadGap, RecoveryReadPoll (+34 more)

### Community 82 - "github-readiness.ts"
Cohesion: 0.05
Nodes (118): assessDeliveryEligibility(), assertDeliveryMayMutate(), majorBranch(), majorIdentityRefusal(), majorTurn(), botAccount(), LABEL, readBotClosure() (+110 more)

### Community 83 - "promotion-pr.ts"
Cohesion: 0.09
Nodes (47): awaitingJiraStatus(), awaitingProduction(), FOLLOW_DAYS, followed(), isFollowed(), withinFollowWindow(), Azure, AzureRead (+39 more)

### Community 84 - "outbox.ts"
Cohesion: 0.09
Nodes (37): githubProgressAction(), resolveGitHubInventoryAction(), metadataParkAction(), ADOPTION_STALLED_MS, BacklogPromotionAction, backlogPromotionActionFields(), conversationResolved(), priorConversationResolution() (+29 more)

### Community 85 - "agents.ts"
Cohesion: 0.06
Nodes (47): followupReadOnly(), slackSendPrompt(), slackVerifyPrompt(), HANDS_OFF_RESOLUTION_GUIDANCE, RESOLUTION_GUIDANCE, PICKUP_CHAT, PickupSchema, canFileGithubIssue() (+39 more)

### Community 86 - "features/commands.ts"
Cohesion: 0.12
Nodes (39): commandFeature(), mutation(), reviewQuestions(), discoveryPrompt(), planPrompt(), planningContext(), FeaturePlanningBindings, FeaturePlanningConfig (+31 more)

### Community 87 - "retry-publication.ts"
Cohesion: 0.15
Nodes (12): shaPattern, Attempt, commit, date, files, id, pull, ref (+4 more)

### Community 88 - "TelemetryPanel.tsx"
Cohesion: 0.10
Nodes (39): TelemetryReport, AzureBuild, ROLE_NAMES, BreakdownTable(), CostBar(), coverage(), pricedLabel(), tokens() (+31 more)

### Community 89 - "commit-object.ts"
Cohesion: 0.38
Nodes (9): CommitObject, commitOid(), MAX_SUFFIX, parseCommit(), readCommit(), withFinalLF(), Git, verifyReword() (+1 more)

### Community 90 - "hours-history.ts"
Cohesion: 0.09
Nodes (40): operatorRollbackCredential(), Finding, Attempt, spentHours(), ticketNumber(), correctedPublication(), correctionAttempted(), retainCorrectionHold() (+32 more)

### Community 91 - "restart-writer.ts"
Cohesion: 0.11
Nodes (34): quotaEffects(), readQuotaEffects(), outputs, quotaObserver(), quotaOriginal(), requireEmptyWriter(), sameQuotaOriginal(), writer() (+26 more)

### Community 92 - "hasUncertainEffects"
Cohesion: 0.06
Nodes (55): basePreflightBlock(), basePreflightIdentity(), basePreflightProofIdentity(), ordinaryBaseUpdate(), basePreflightLane(), settledBasePreflightWrite(), basePreflightReads(), DraftAdmission (+47 more)

### Community 93 - "source-scan-archive.ts"
Cohesion: 0.11
Nodes (19): CaptureRecipient, maximumSealedCapture, openSourceCapture(), payload, readPrivateKey(), recipientFingerprint(), sealed, ArchiveBinding (+11 more)

### Community 94 - "currentAssignment"
Cohesion: 0.12
Nodes (27): inspect(), withoutReviewAdvisories(), casePacket(), originalCase(), refusal, assessment, caseAssessment, commit (+19 more)

### Community 95 - "office-time.ts"
Cohesion: 0.12
Nodes (24): clockOptions, day, Instant, milliseconds, minutes, officeDate(), seconds, evidenceText() (+16 more)

### Community 96 - "OfficeProject"
Cohesion: 0.06
Nodes (47): file, run, runs, safeComparison(), sha, time, AUTO_ADOPT_BOTS, AutoAdoptBot (+39 more)

### Community 97 - "it-request.ts"
Cohesion: 0.16
Nodes (35): pumpIT(), queuedITMessage(), existingItHandoff(), queueItHandoff(), recoverItHandoff(), certainReceipts(), ConversationState, isEllisReplyInThread() (+27 more)

### Community 98 - "backlog-promotion.ts"
Cohesion: 0.15
Nodes (26): refreshBacklogPromotionOutbox(), BACKLOG_PROMOTION, markObservedPromotions(), markTriageReadyObservations(), matchingPromotion(), Promotion, promotionBase(), PromotionBefore (+18 more)

### Community 99 - "deliveryInputSha256"
Cohesion: 0.16
Nodes (19): scratchInstructions(), APPROACH_GUIDANCE, reviewInstructions(), deliveryTask(), DISCOVERY_GUIDANCE, recoveredFindingsGuidance(), compactSteps(), reviewInstructionsSnapshot() (+11 more)

### Community 100 - "readiness/failed-check-diagnosis.ts"
Cohesion: 0.14
Nodes (25): actionsRunId(), CheckJobAgreement, checkJobAgreement(), positive(), STATE, UNFINISHED, commitStatusFailed(), completedCheckFailed() (+17 more)

### Community 101 - "Offices"
Cohesion: 0.13
Nodes (7): bindGitHubRunner(), GitHubCalls, connectInitiative(), hasUnsavedOfficeMirror(), recoveryReadProject(), Offices, markCaptureStart()

### Community 102 - "preferences-store.ts"
Cohesion: 0.13
Nodes (10): PreferencesRouteContext, fields, PreferencesPatch, PreferencesStore, soundFields, StoredBody, PreferenceState, SoundPlayer (+2 more)

### Community 103 - "state-parts.ts"
Cohesion: 0.09
Nodes (23): LARGE_KEY_CHARS, plain(), RedactedEntries, RedactedEntry, redactEntries(), PartRow, partSize(), StateParts (+15 more)

### Community 104 - "handsOff"
Cohesion: 0.07
Nodes (83): deliveryIntakeBlocker(), handsOff(), Admission, admit(), admitReadyCards(), admissionBlocker(), intakeControls(), IntakeContext (+75 more)

### Community 105 - "service-plist.ts"
Cohesion: 0.10
Nodes (45): runningRevision(), ROOT, runtimeRevision(), ActiveRelease, readActiveRelease(), BUILD_ENV, buildRelease(), BuildReleaseOptions (+37 more)

### Community 106 - "ticket-evidence.ts"
Cohesion: 0.09
Nodes (33): address, github, issue, jira, parse(), providerEmail(), runIdentityCommand(), user (+25 more)

### Community 107 - "writer-admission.ts"
Cohesion: 0.14
Nodes (30): implementationLane(), prepareWriterAdmission(), stop(), writerAdmission(), alertIssueHasActiveOwner(), alertState(), captureWriterBinding(), coveringDeliveryOwnsAlert() (+22 more)

### Community 108 - "qa/assignment.ts"
Cohesion: 0.13
Nodes (26): latestQA(), notPassedInLatestQA(), QACoverage, qaCoverage(), same(), Tested, safeWebUrl(), officeQAGuidance() (+18 more)

### Community 109 - "vendor-readback-action.ts"
Cohesion: 0.24
Nodes (13): ActionState, vendorReadbackInvestigation(), vendorReadbackInvestigationAlias(), vendorReadbackRoute(), isCmsVendorStop(), refusals, strictVendorRejectionHint(), VENDOR_READBACK_DONE (+5 more)

### Community 110 - "snapshot-stores.ts"
Cohesion: 0.11
Nodes (32): absentAdmission(), AdmissionComparison, AdmissionSnapshot, compareAdmissions(), snapshotAdmissions(), storeMissing(), APPENDED_TABLE, comparableOrder() (+24 more)

### Community 111 - "failed-native-archive.ts"
Cohesion: 0.14
Nodes (24): coveredMaintenanceStop(), nativeRecoveryAuthority(), accessibilitySources(), dailyCheckpointRoute(), Project, projectById(), checkFailedNative(), completedClaim() (+16 more)

### Community 112 - "indeterminate"
Cohesion: 0.12
Nodes (33): classifyMarkedCommits(), assertSingleRoot(), Inventory, npmEnvironment(), NpmTool, PACK_FLAGS, packInventory(), parsePack() (+25 more)

### Community 113 - "route-activation.ts"
Cohesion: 0.14
Nodes (30): ActiveEntry, RollbackEntry, RouteEntry, appHistory(), bindingMatches(), configuredBinding(), held(), promoteRoute() (+22 more)

### Community 114 - "deploy-command.ts"
Cohesion: 0.07
Nodes (57): readControllerPin(), writeControllerPin(), controllerStartFailure(), controllerOf(), deployCommand(), report(), status(), deploy() (+49 more)

### Community 115 - "ref_node_child_process"
Cohesion: 0.11
Nodes (24): full(), pathsFromDiff(), selectPaths(), selectUnitTests(), changedPaths(), { execFileSync }, files, isMapInput() (+16 more)

### Community 116 - "service-health.ts"
Cohesion: 0.11
Nodes (22): ClaudeLoginRefusal, claudeLoginRefusal(), claudeRefusalWords(), RECORDED_REFUSALS, refusedClaudeRow(), credentialFailure, providers, ProviderStatusChecks (+14 more)

### Community 117 - "SessionBridge"
Cohesion: 0.15
Nodes (9): absent(), NEVER_ENABLED, ResumeControl, stated(), Stored, unreadable(), IncidentsRouteContext, SessionBridge (+1 more)

### Community 118 - "trial-pr-edit.ts"
Cohesion: 0.12
Nodes (29): PIN_COURIER_PR_QUERY, editPatchTarget(), prEditProofRefusal(), describeReads(), SCOPED_READS, ScopedRead, ScopedReadName, ScopedReadOutcome (+21 more)

### Community 119 - ".getEffect"
Cohesion: 0.04
Nodes (74): NOT_LANDED_SETTLE_MS, settleNotLanded(), account, answer, Binding, edit, event, id (+66 more)

### Community 120 - "merge-wiki-sync.cjs"
Cohesion: 0.11
Nodes (31): { execFileSync }, mergeGh(), repositoryRead(), absentChecks(), ACTIONS_BOT, actionsCommits(), checkState(), defaultGh (+23 more)

### Community 121 - "daily-cto.ts"
Cohesion: 0.05
Nodes (50): currentCitations(), Fact, NOT_CURRENT, PROVIDER_ERROR, DailyCTO, EvidenceRequestConflict, evidenceRequestConflicts, dailyGoalCoverage() (+42 more)

### Community 122 - "executeGitHubWrite"
Cohesion: 0.09
Nodes (25): appJwt(), base64url(), signingKey(), AppKeySource, GitHubIdentityRuntime, API_VERSION, fetchTransport(), HttpsTransport (+17 more)

### Community 123 - "security.ts"
Cohesion: 0.04
Nodes (85): BareValue, bareValue(), deeperValueEnd(), ENDS, isSeparator(), plainEscape(), queryValue(), separatorEscapeAt() (+77 more)

### Community 124 - "notifications.ts"
Cohesion: 0.06
Nodes (37): channelNoticeAuthorized(), ChannelSettings, configureChannelNotices(), notices(), queueChannelNotice(), assertConversationReadback(), consultDeliveryTeam(), clamp() (+29 more)

### Community 125 - "Coordinator"
Cohesion: 0.06
Nodes (11): Candidate, Detail, Entry, Inventory, MergeNoticeEvidence, Outcome, Scope, Stage (+3 more)

### Community 126 - "run-accounting.ts"
Cohesion: 0.05
Nodes (75): BoundedRead, comparable(), EvidenceOutcome, recordRunEvidence(), attributedThread(), backfillClaudeCost(), CompletionReader, add() (+67 more)

### Community 127 - "scan.ts"
Cohesion: 0.38
Nodes (11): alternatingIndex(), cursor(), walk(), delivery(), DeliveryStep, isRow(), maintenance(), prInventory() (+3 more)

### Community 128 - "contracts/write-identity.ts"
Cohesion: 0.18
Nodes (20): CommentReceipt, conversationUrl(), dispatchSecond(), proofCommentQualification(), qualifyingOperation(), botEditor(), comparePatchHistory(), matchesPatchTarget() (+12 more)

### Community 129 - "audit-plan-candidates.cjs"
Cohesion: 0.14
Nodes (31): audit(), branchIssueNumbers(), classify(), distinctiveTitleWords(), { execFileSync }, extractPaths(), findPrForMergeSubject(), fmtCommit() (+23 more)

### Community 130 - "read-only-stop.ts"
Cohesion: 0.08
Nodes (39): nextAttemptAt(), finishedSubjectResolution(), consecutiveReadOnlyStops(), NO_RESULT_RECEIPT, applies(), readOnlyStopNote(), readOnlyStopReadback(), Stopped (+31 more)

### Community 131 - "scheduler.ts"
Cohesion: 0.14
Nodes (16): OfficeCapacity, PROJECT_LOCAL, fifo(), ScheduledWork, Scheduler, selectWork(), admitsWork(), canDispatch() (+8 more)

### Community 132 - "provider-observation.ts"
Cohesion: 0.14
Nodes (23): Azure, azurePipelines(), outcome(), Read, RUNS_PER_PIPELINE, Api, githubWorkflows(), outcome() (+15 more)

### Community 133 - "work.ts"
Cohesion: 0.11
Nodes (23): retryableMarkerStop(), effectiveCause(), REPLACED, BLOCKED_CAUSES, blockedCauses(), NONE, projectReadiness(), ProjectReadiness (+15 more)

### Community 134 - "display-check.ts"
Cohesion: 0.11
Nodes (22): args, build, buildDisplay, confirmed, DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE (+14 more)

### Community 135 - "pnpm-age-violation.ts"
Cohesion: 0.24
Nodes (15): completedPredecessors(), decodeYaml(), nativePredecessors(), overrides(), pnpmDefaultEligibility(), pnpmPreInstallFingerprint(), record(), safePredecessors() (+7 more)

### Community 136 - "shared.ts"
Cohesion: 0.03
Nodes (119): draftStoppedByInvestigation(), isInvestigationClaim(), expiredRefusal(), originalQuotaReceipts(), readWriterReceipts(), requireAssignedCandidate(), pendingQuotaWriter(), unreplayableQuotaWriter() (+111 more)

### Community 137 - "session-context-client.ts"
Cohesion: 0.11
Nodes (19): packContextFailure(), PackedContextFailure, unpackContextFailure(), InventoryScan, ContextThread, contextThread(), postedProjects(), THREAD_ANSWER_MS (+11 more)

### Community 138 - "trial-packet.ts"
Cohesion: 0.10
Nodes (29): ProofComment, QualifyEntry, bindEditPacket(), BoundEditTrial, EditPayload, editPreState(), EditTrialPacket, positive (+21 more)

### Community 139 - "workflow-log/capture.ts"
Cohesion: 0.10
Nodes (29): logArchiveLimit, supportedGh, captureWorkflowLog(), writerGap(), checkPrivateLogFile(), FileIdentity, logDestination(), directories() (+21 more)

### Community 140 - "owner-merged-stopped.ts"
Cohesion: 0.17
Nodes (21): mergedByOwner(), harnessMergeAttempted(), mergedByOfficeBot(), mergeEffects(), officeMerge(), closeableIssue(), effectsSettled(), eligible() (+13 more)

### Community 141 - "session-bridge.ts"
Cohesion: 0.14
Nodes (22): codexDaemonProcesses(), accountCodexProcesses(), CodexProcessInventory, codexProcessInventory(), DesktopSessions, unaccountedProcesses(), codexThreadMetadata(), METADATA_CHUNK (+14 more)

### Community 142 - "identity-runtime.ts"
Cohesion: 0.09
Nodes (26): KeychainKeySource, Execute, keychainKeySource(), AMBIENT_TOKENS, ChildCredential, CREDENTIAL_TRACING, GIT_HELPER, PROMPTS (+18 more)

### Community 143 - "time-scope.ts"
Cohesion: 0.14
Nodes (28): CURRENT_SCOPE_POLICY, isLegacyTicketWork(), isModelWork(), isTicketModelWork(), ScopePolicy, scopeSelector(), awaitingEvidence(), CaptureContext (+20 more)

### Community 144 - "cost-ledger.ts"
Cohesion: 0.10
Nodes (38): captureCost(), costLedger(), summary(), COST_FIELD, COST_OPERATION, costPublishingEnabled(), costPublishingInProgress(), effectId() (+30 more)

### Community 145 - "archive-plan.cjs"
Cohesion: 0.14
Nodes (25): fs, main(), parse(), path, archive(), cell(), ensureIndex(), fromArgs() (+17 more)

### Community 146 - "stage-result-schema.ts"
Cohesion: 0.09
Nodes (21): declaredReviewInputSchema, knowledgeCitationGuidance, KnowledgeCitationsSchema, ReleaseWaitSchema, citationFields, correctionFields, CurrentResultSchema, EvidenceSchema (+13 more)

### Community 147 - "ServiceHealthPanel.tsx"
Cohesion: 0.10
Nodes (31): args, expired, historical, historicalSlackDisplay, reading(), receipt, slackDisplay, assignmentDiagnostics() (+23 more)

### Community 148 - "time-scope.ts"
Cohesion: 0.17
Nodes (20): FeatureQuestionProjection, OutboxQuestionRound(), send(), draftKey(), readDraft(), saveDraft(), QuestionRound(), nextQuestion() (+12 more)

### Community 149 - "session-context-file.ts"
Cohesion: 0.12
Nodes (21): discover(), index(), remember(), visit(), withSelection(), fingerprint(), ordinary, Site (+13 more)

### Community 150 - "accept-retrospective.ts"
Cohesion: 0.17
Nodes (19): Accepted, acceptRetrospective(), RETROSPECTIVE_HISTORY, Shared, curateLesson(), Curation, CurationAction, curationTarget() (+11 more)

### Community 151 - "JiraIssuePublisher"
Cohesion: 0.13
Nodes (13): FeatureError, Assignment, contentSchema(), coverageFields, coverageNode, JiraIssuePublisher, jiraText(), readableCoverageNode() (+5 more)

### Community 152 - "ref_node_path"
Cohesion: 0.04
Nodes (82): file, folder, logs, root, qualify(), Fetch, NpmPublication, statementSchema (+74 more)

### Community 153 - "harness-baseline.ts"
Cohesion: 0.15
Nodes (23): BaselineReport, baselineReport(), BaselineSource, baselineText(), millions(), row(), share(), add() (+15 more)

### Community 154 - "on-merge-sync.cjs"
Cohesion: 0.13
Nodes (32): fs, main(), path, hasSymlinkComponent(), slugify(), substantive(), fieldSpan(), frontmatterProblems() (+24 more)

### Community 155 - "move-aside.ts"
Cohesion: 0.38
Nodes (12): assertCandidateDirectory(), directory(), moveAside(), moveBack(), purgeConfirmedRemoval(), purgeDisposal(), purgeRemoved(), purging (+4 more)

### Community 156 - "recorded-gh-command.ts"
Cohesion: 0.14
Nodes (12): PollCadence, PollCadenceHistory, duration(), effectiveSource(), latest(), maxGap(), maximum(), Outcome (+4 more)

### Community 157 - "demand-facts.ts"
Cohesion: 0.17
Nodes (15): clip(), DEMAND_LIMIT, demandFacts(), DemandSection, key(), LessonKey, notes(), MISSED_QUERY_LIMIT (+7 more)

### Community 158 - "routing.cjs"
Cohesion: 0.15
Nodes (23): adjacency(), edgeCost(), edgeKey(), edgeType(), EVIDENCE_TYPE_PRIORITY, formatBytes(), formatGithubRef(), formatRoute() (+15 more)

### Community 159 - "provider-evidence.ts"
Cohesion: 0.09
Nodes (38): attemptObservation(), attemptReads(), auditStoppedWorkflow(), input, number, Packet, resolveRetainedJobs(), RunRead (+30 more)

### Community 160 - "common.cjs"
Cohesion: 0.19
Nodes (20): crypto, ensureInside(), { execFileSync }, fs, path, slash(), wikiPath(), collect() (+12 more)

### Community 161 - "plans.cjs"
Cohesion: 0.17
Nodes (21): remoteSlug(), walk(), association(), auditedDigests(), candidate(), cleanCursor(), collapseByTitle(), discover() (+13 more)

### Community 162 - "accept-stage-result.ts"
Cohesion: 0.06
Nodes (74): currentBoundWorker(), OPEN_FINDINGS_STOP, draftNoteIds(), Job, lastBefore(), leadOpenIds(), unownedFinding(), acceptStageResult() (+66 more)

### Community 163 - "replay.ts"
Cohesion: 0.14
Nodes (19): blobJson(), cmsComparisonUrl, cmsScannerBlob, directory(), documentNodes(), entry(), extractionShape, gitTree (+11 more)

### Community 164 - "session-context-file.ts"
Cohesion: 0.23
Nodes (12): ContextFoldPrefix, contextFoldPrefix(), SessionContextCheckpoint, captureSessionContextClone(), ContextReadPhase, SessionContextDeadline, sessionContextFile(), ContextReadChanged (+4 more)

### Community 165 - "refresh-issue-state.cjs"
Cohesion: 0.20
Nodes (19): advanceFence(), closingIssues(), githubRefs(), key(), normalizeGithubQuery(), normalizeRepository(), parseGithubQuery(), ref() (+11 more)

### Community 166 - "digest"
Cohesion: 0.11
Nodes (32): recoverCTOInput(), failedWorker(), requeueImplement(), OwnershipRead, continueOwnershipRead(), continueUnsealedQA(), entry(), expiredOwnershipRead() (+24 more)

### Community 167 - "failed-invocation.ts"
Cohesion: 0.15
Nodes (11): Ownership, ownershipContext, refreshDeliveryOwnership(), RefreshOwnership, steps, QuotaGovernor, Resource, CapturedFailure (+3 more)

### Community 168 - "session-scope.ts"
Cohesion: 0.21
Nodes (16): TelemetryRow, TelemetrySync, TimeLedgerState, Acc, bump(), EASTERN, easternDay(), modelShares() (+8 more)

### Community 169 - "recorded-gh-command.ts"
Cohesion: 0.19
Nodes (20): assignments(), changeDirectory(), closing(), CREATE, createGuard(), flags(), named(), read() (+12 more)

### Community 170 - "record-push.ts"
Cohesion: 0.18
Nodes (15): pushArguments(), Event, exactCommand(), Invocation, localHookCommand(), one(), prePushRejection(), PushIdentity (+7 more)

### Community 171 - "session-scope.ts"
Cohesion: 0.20
Nodes (16): Bound, claudeScopeParser(), claudeSessionScope(), CODEX_ROLLOUTS, contextReaders(), retainSessionMessage(), SessionConversation, escaped() (+8 more)

### Community 172 - "unpublished-candidate.ts"
Cohesion: 0.12
Nodes (25): readQuotaCandidate(), quotaLinkedPR(), clearOwnership(), identity, input, publishedConflict(), quotaRestartDecision(), CheckoutMismatch (+17 more)

### Community 173 - "resolve-recipient.ts"
Cohesion: 0.21
Nodes (13): DirectoryReads, labels, normalize(), profile, readProfile(), search, searchIds(), teams (+5 more)

### Community 174 - "legacy-recovery.ts"
Cohesion: 0.24
Nodes (15): coveredRecovery(), ownerDecision(), DirectReview, legacyRecoveryReport(), matchingPacket(), ReviewEntry, separateDecision(), clip() (+7 more)

### Community 175 - "app-config.ts"
Cohesion: 0.11
Nodes (31): effectId(), entry(), fail(), GitHubAppConfig, KnownProject, only(), parseGitHubApp(), positive() (+23 more)

### Community 176 - "conversations/conversations.ts"
Cohesion: 0.07
Nodes (34): ConversationResultSchema, Conversations, GoalChangeSchema, MessageInput, ReplySchema, pumpCTO(), queueCTOHandoff(), saveGoals() (+26 more)

### Community 177 - "source-review-boundary.ts"
Cohesion: 0.21
Nodes (16): sourceGap, coverage, sourceMarker, assertSourceReviewCommand(), contains(), identity, inventory, LaunchContext (+8 more)

### Community 178 - "brain-suggestion.ts"
Cohesion: 0.16
Nodes (14): Origin, prepareSuggestion(), previewResult, PrivatePreview, safe(), suggestion, text, PreviewStore (+6 more)

### Community 179 - "GitHubOperations"
Cohesion: 0.31
Nodes (5): GitHubOperations, Assessment, closeNativeRefresh(), fingerprint(), readCmsIssueOwner()

### Community 181 - "dates.cjs"
Cohesion: 0.31
Nodes (12): today(), dateFromPlanBasename(), dateFromSessionPath(), evidenceDates(), fileMtimeDate(), fs, gitCommitDate(), inferPlanDate() (+4 more)

### Community 182 - "stale-base-update.ts"
Cohesion: 0.07
Nodes (61): assertQuotaEffectsSettled(), pendingQuotaBaseRecovery(), inheritedOverrides, inspectionOverrides(), namedRepairIds(), Pull, verifyConflictTarget(), clearHandoffOwner() (+53 more)

### Community 183 - "Execute"
Cohesion: 0.29
Nodes (4): boundedOutput(), HistoryBudget, ClassifyInput, Execute

### Community 184 - "OfficeConfigView.tsx"
Cohesion: 0.33
Nodes (9): loadOfficeConfig(), OfficeConfigSection(), autoAdoptText(), BOT_NAMES, OfficeConfigState, OfficeConfigView(), policyText(), releaseMarkerText() (+1 more)

### Community 185 - "retrospective-prompt.ts"
Cohesion: 0.39
Nodes (6): brainMaintenance(), PUBLICATION_EVIDENCE, BRAIN_SCOPE, retired(), retrospectivePrompt(), SUBJECT

### Community 186 - "seeded-office-lessons.ts"
Cohesion: 0.32
Nodes (5): CONSOLIDATED, CONSOLIDATED_AT, SEEDS, seedOfficeLessons(), SEEDS

### Community 187 - "salvage-worktree.ts"
Cohesion: 0.48
Nodes (6): Execute, keptWork(), Read, refObject(), SalvageRetry, salvageWorktree()

### Community 188 - "reconcile-merges.cjs"
Cohesion: 0.22
Nodes (14): collectPulls(), copyWikiForDryRun(), { execFileSync }, flattenPages(), fs, githubRequest(), isWikiBotPull(), main() (+6 more)

### Community 190 - "release-marker-policy.ts"
Cohesion: 0.20
Nodes (11): active(), ACTIVE_ANALYZER, ACTIVE_FILTER, count(), readReleasePolicy(), ReleasePolicy, SELECTS_ANALYZER, RELEASE_MARKER (+3 more)

### Community 191 - "observed.ts"
Cohesion: 0.05
Nodes (70): read(), DeclaredReviewInput, WriterHandoff, writerHandoffSchema, commit(), positiveProviderId(), workflowComparison(), recordAcceptedKnowledge() (+62 more)

### Community 192 - "excerpts.ts"
Cohesion: 0.43
Nodes (5): descriptorEnd(), validExtraFields(), workflowZipEntries(), zipInventory(), workflowLogExcerpts()

### Community 196 - "controller-runtime.ts"
Cohesion: 0.12
Nodes (16): project, [projectId, jobId, ...extra], DATA, projectData(), StoreDatabase, controllerEffects(), alive(), ControllerMachine (+8 more)

### Community 197 - "transport.ts"
Cohesion: 0.17
Nodes (13): auditGhOptions, ghConfigIsCurrent(), ProviderRead, ReadGap, WorkflowAuditTransport, config(), ghLaunchProfile(), verify() (+5 more)

### Community 198 - "detail-html.cjs"
Cohesion: 0.24
Nodes (6): detailData(), detailHtml(), { readFileSync, writeFileSync }, replaceOnce(), writeDetailHtml(), createDetailIndex()

### Community 200 - "windowFor"
Cohesion: 0.27
Nodes (9): checkProvenance(), carry(), instant(), windowFor(), date(), index(), invalid(), take() (+1 more)

### Community 201 - "repair.ts"
Cohesion: 0.14
Nodes (30): jobTimes(), JobTimes, event(), undated(), acceptedWriter(), completedAfter(), commit, interval() (+22 more)

### Community 202 - "claude-session-context.ts"
Cohesion: 0.22
Nodes (8): claudeSessionContext(), readTranscript, codexSessionContext(), readRollout, LiveSession, ContextReader, CLAUDE_TRANSCRIPTS, SessionContext

### Community 203 - "http/commands.ts"
Cohesion: 0.09
Nodes (38): boardPreflightCandidate(), requeueWaitedImplement(), enqueueMetadataRecovery(), laneRefusal, retryCaseLaneReadback(), commit, enqueueCaseReadback(), evidence (+30 more)

### Community 204 - "source-comparison-packet.ts"
Cohesion: 0.26
Nodes (10): digest(), manifest, Owner, Part, partName(), readComparisonPacket(), readObject(), UnreadableComparisonPart (+2 more)

### Community 205 - "retired-links.cjs"
Cohesion: 0.25
Nodes (7): collectTokens(), markdown, obsidianCommentBlock(), parseParagraph, propertyLinks(), retiredLinkCandidates(), startsCommentInParagraph()

### Community 206 - "session-coverage.ts"
Cohesion: 0.42
Nodes (8): scanSessions(), completeSessionCoverage(), desktopCoverageGap(), knownActivity(), missingProcessIds(), Report, unexplained(), sessionInventoryFailureDetail()

### Community 207 - "HistoryRefusal"
Cohesion: 0.07
Nodes (56): assertNoCheckoutFilters(), records(), unreadable(), candidateStatusAvailable(), candidateStatusGit, candidateStatusProfile, candidateStatusSandbox, protectedCheckoutStatus() (+48 more)

### Community 208 - "ref_node_util"
Cohesion: 0.06
Nodes (54): ctoInputIdentityMatches(), ctoInputRecovered(), readBoundRecovery(), readBoundResult(), actionInventory(), NativeAction, passiveEvents, passiveItems (+46 more)

### Community 209 - "reuse-quality.mjs"
Cohesion: 0.60
Nodes (5): command(), equivalentInputs(), findPassingRun(), hasTree(), testedRevision()

### Community 210 - "DeploymentFence"
Cohesion: 0.18
Nodes (10): assertToken(), DeploymentFence, declaredWithin(), deploymentFenceGate(), DeploymentFenceGateContext, STOPPING_COMMANDS, stoppingCommand(), Action (+2 more)

### Community 212 - "evidence-artifacts.ts"
Cohesion: 0.32
Nodes (10): readEvidence(), ProviderEvidence, canonical(), evidenceDigest(), evidenceHash(), semantic(), stableUrl(), refreshFeatureEvidence() (+2 more)

### Community 213 - "validate_pr_body.cjs"
Cohesion: 0.36
Nodes (8): fs, main(), readableText(), REQUIRED_CHECKS, REQUIRED_SECTIONS, sections(), validatePullRequestBody(), withoutComments()

### Community 214 - "extract-worker.mjs"
Cohesion: 0.47
Nodes (8): activity(), claudeSessions(), Inventory, legacyClient(), nativeId(), NativeRow, sessionId(), unavailable()

### Community 215 - "restoreInPlace"
Cohesion: 0.60
Nodes (5): identity(), Json, plain(), restorable(), restoreInPlace()

### Community 217 - "extract-worker.mjs"
Cohesion: 0.31
Nodes (4): bounded(), extract(), fail(), [path,kind]

### Community 218 - "validate_wiki_pr_body.cjs"
Cohesion: 0.33
Nodes (5): { execFileSync }, hasCanonicalWikiBody(), maintenanceBodies, matchesMaintenanceBody(), { readFileSync }

### Community 219 - "projects.ts"
Cohesion: 0.12
Nodes (16): LEGACY_JIRA_CONNECTION, file, project, root, ProjectInput, ownProjectBindings(), explicitBindings(), configuredProjects() (+8 more)

### Community 220 - "plan-competition.ts"
Cohesion: 0.80
Nodes (4): checkBranchListing(), checkPlanCompetition(), CompetingPlanWork, referencesIssue()

### Community 221 - "TicketJob"
Cohesion: 0.04
Nodes (122): basePreflightClaim(), liveBasePreflightClaim(), exhaustBasePreflight(), activeRetry(), enterBoundRetry(), parentPrerequisite(), initialManualStart(), readBackSavedDraftUpdates() (+114 more)

### Community 222 - "highestStableAtLeast"
Cohesion: 0.83
Nodes (3): compare(), highestStableAtLeast(), parts()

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
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Store` connect `shared.ts` to `github-delivery.ts`, `activeEffectId`, `it-specialist.ts`, `ownedPath`, `GitHubDelivery`, `engine.ts`, `run-retrospective.ts`, `resume-arrivals.ts`, `knowledge.ts`, `decide-review.ts`, `holdReason`, `index.ts`, `metadata-recheck-cards.ts`, `office-lessons.ts`, `sanitize`, `workKey`, `process.ts`, `incidents/routes.ts`, `ref_node_fs`, `deploy.ts`, `checkedProjectKey`, `action-facts.ts`, `.save`, `.emit`, `features.ts`, `ref_node_crypto`, `intent.ts`, `review-advisories.ts`, `jira-stage.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `record-trigger.ts`, `trial-comment.ts`, `covered-alert/observe.ts`, `incidents.ts`, `scheduled-captures.ts`, `admit-improvement.ts`, `file-lesson-issue.ts`, `goal-reporting.ts`, `features.ts`, `readBoundedBytesNoFollowSync`, `pilot-delivery.ts`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `cms-handoff/capture.ts`, `scheduled-captures.ts`, `runRequest`, `.transaction`, `accessibility-sources.ts`, `ticket-stage-runner.ts`, `jira-time.ts`, `sign-in-unpark.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `weekly-rollup.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `investigations/ledger.ts`, `judge-resumes.ts`, `retrospective-subject.ts`, `assignment-poll-interval.ts`, `scheduled-work.ts`, `azure.ts`, `github-readiness.ts`, `promotion-pr.ts`, `outbox.ts`, `agents.ts`, `features/commands.ts`, `hours-history.ts`, `restart-writer.ts`, `hasUncertainEffects`, `currentAssignment`, `it-request.ts`, `backlog-promotion.ts`, `deliveryInputSha256`, `readiness/failed-check-diagnosis.ts`, `Offices`, `state-parts.ts`, `handsOff`, `ticket-evidence.ts`, `writer-admission.ts`, `failed-native-archive.ts`, `indeterminate`, `route-activation.ts`, `SessionBridge`, `trial-pr-edit.ts`, `.getEffect`, `daily-cto.ts`, `notifications.ts`, `Coordinator`, `run-accounting.ts`, `contracts/write-identity.ts`, `read-only-stop.ts`, `scheduler.ts`, `provider-observation.ts`, `workflow-log/capture.ts`, `owner-merged-stopped.ts`, `session-bridge.ts`, `identity-runtime.ts`, `time-scope.ts`, `cost-ledger.ts`, `ServiceHealthPanel.tsx`, `accept-retrospective.ts`, `JiraIssuePublisher`, `ref_node_path`, `demand-facts.ts`, `accept-stage-result.ts`, `digest`, `record-push.ts`, `unpublished-candidate.ts`, `legacy-recovery.ts`, `app-config.ts`, `conversations/conversations.ts`, `source-review-boundary.ts`, `brain-suggestion.ts`, `GitHubOperations`, `stale-base-update.ts`, `Execute`, `observed.ts`, `controller-runtime.ts`, `http/commands.ts`, `source-comparison-packet.ts`, `HistoryRefusal`, `ref_node_util`, `evidence-artifacts.ts`, `TicketJob`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `github-delivery.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04190891472868217 - nodes in this community are weakly interconnected._
- **Why does `TicketJob` connect `TicketJob` to `github-delivery.ts`, `activeEffectId`, `it-specialist.ts`, `scheduler.ts`, `ownedPath`, `GitHubDelivery`, `engine.ts`, `officeTime`, `shared.ts`, `resume-arrivals.ts`, `decide-review.ts`, `holdReason`, `owner-merged-stopped.ts`, `workflow-log/capture.ts`, `metadata-recheck-cards.ts`, `sanitize`, `workKey`, `ref_node_path`, `action-facts.ts`, `.emit`, `ref_node_crypto`, `accept-stage-result.ts`, `review-advisories.ts`, `original-git.ts`, `failed-invocation.ts`, `record-trigger.ts`, `record-push.ts`, `covered-alert/observe.ts`, `unpublished-candidate.ts`, `incidents.ts`, `goal-reporting.ts`, `stopped-record.ts`, `stale-base-update.ts`, `readBoundedBytesNoFollowSync`, `pilot-delivery.ts`, `worker-runtime.ts`, `runRequest`, `observed.ts`, `ticket-stage-runner.ts`, `sign-in-unpark.ts`, `coordination.ts`, `pr-observation-graphql.ts`, `marker-correction.ts`, `retrospective-subject.ts`, `assignment-poll-interval.ts`, `scheduled-work.ts`, `HistoryRefusal`, `ref_node_util`, `recovery-read-scope.ts`, `github-readiness.ts`, `outbox.ts`, `agents.ts`, `restart-writer.ts`, `hasUncertainEffects`, `plan-competition.ts`, `currentAssignment`, `OfficeProject`, `deliveryInputSha256`, `readiness/failed-check-diagnosis.ts`, `handsOff`, `writer-admission.ts`, `.getEffect`, `Coordinator`, `scan.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Should `activeEffectId` be split into smaller, more focused modules?**
  _Cohesion score 0.0470935960591133 - nodes in this community are weakly interconnected._
- **Why does `command()` connect `process.ts` to `github-delivery.ts`, `activeEffectId`, `scheduler.ts`, `ownedPath`, `GitHubDelivery`, `engine.ts`, `provider-observation.ts`, `shared.ts`, `index.ts`, `identity-runtime.ts`, `session-bridge.ts`, `sanitize`, `cost-ledger.ts`, `incidents/routes.ts`, `JiraIssuePublisher`, `ref_node_fs`, `ref_node_path`, `checkedProjectKey`, `move-aside.ts`, `.save`, `action-facts.ts`, `deploy.ts`, `features.ts`, `intent.ts`, `ref_node_sqlite`, `original-git.ts`, `project-bindings.ts`, `digest`, `record-push.ts`, `admit-improvement.ts`, `file-lesson-issue.ts`, `features.ts`, `GitHubOperations`, `worker-runtime.ts`, `maintenance/maintenance.ts`, `salvage-worktree.ts`, `cms-handoff/capture.ts`, `runRequest`, `.transaction`, `observed.ts`, `ticket-stage-runner.ts`, `accessibility-sources.ts`, `jira-time.ts`, `coordination.ts`, `controller-runtime.ts`, `http/commands.ts`, `assignment-poll-interval.ts`, `azure.ts`, `ref_node_util`, `github-readiness.ts`, `agents.ts`, `hours-history.ts`, `hasUncertainEffects`, `TicketJob`, `source-scan-archive.ts`, `currentAssignment`, `OfficeProject`, `deliveryInputSha256`, `service-plist.ts`, `ticket-evidence.ts`, `failed-native-archive.ts`, `deploy-command.ts`, `service-health.ts`, `SessionBridge`, `notifications.ts`, `Coordinator`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Should `it-specialist.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07894736842105263 - nodes in this community are weakly interconnected._
- **Should `officeTime` be split into smaller, more focused modules?**
  _Cohesion score 0.06375838926174497 - nodes in this community are weakly interconnected._